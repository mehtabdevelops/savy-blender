"""
Postgres (Supabase) layer for Savy.
Stores user plan + daily usage so the free-tier cap survives restarts.

Env:
    DATABASE_URL=postgresql://postgres.xxxx:[PWD]@...pooler.supabase.com:6543/postgres
"""
import os
import datetime
import psycopg2
from psycopg2.extras import RealDictCursor
from psycopg2.pool import SimpleConnectionPool

DATABASE_URL = os.environ["DATABASE_URL"]

# Connection pool — reused across requests
_pool = SimpleConnectionPool(1, 10, dsn=DATABASE_URL)

FREE_DAILY_LIMIT = 10


def init_db():
    """Create tables if they don't exist. Call once on startup."""
    conn = _pool.getconn()
    try:
        with conn.cursor() as cur:
            cur.execute("""
                CREATE TABLE IF NOT EXISTS users (
                    clerk_user_id   TEXT PRIMARY KEY,
                    plan            TEXT NOT NULL DEFAULT 'free',
                    ls_customer_id  TEXT,
                    ls_subscription_id TEXT,
                    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
                    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
                );
            """)
            cur.execute("""
                CREATE TABLE IF NOT EXISTS usage (
                    clerk_user_id   TEXT NOT NULL,
                    day             DATE NOT NULL,
                    count           INTEGER NOT NULL DEFAULT 0,
                    PRIMARY KEY (clerk_user_id, day)
                );
            """)
        conn.commit()
    finally:
        _pool.putconn(conn)


def ensure_user(clerk_user_id: str):
    """Insert the user row if it's their first time."""
    conn = _pool.getconn()
    try:
        with conn.cursor() as cur:
            cur.execute(
                "INSERT INTO users (clerk_user_id) VALUES (%s) ON CONFLICT DO NOTHING;",
                (clerk_user_id,),
            )
        conn.commit()
    finally:
        _pool.putconn(conn)


def get_plan(clerk_user_id: str) -> str:
    conn = _pool.getconn()
    try:
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            cur.execute("SELECT plan FROM users WHERE clerk_user_id = %s;", (clerk_user_id,))
            row = cur.fetchone()
            return row["plan"] if row else "free"
    finally:
        _pool.putconn(conn)


def set_plan(clerk_user_id: str, plan: str, ls_customer_id=None, ls_subscription_id=None):
    """Used by the Lemon Squeezy webhook to flip free <-> pro."""
    conn = _pool.getconn()
    try:
        with conn.cursor() as cur:
            cur.execute("""
                INSERT INTO users (clerk_user_id, plan, ls_customer_id, ls_subscription_id, updated_at)
                VALUES (%s, %s, %s, %s, now())
                ON CONFLICT (clerk_user_id)
                DO UPDATE SET plan = EXCLUDED.plan,
                              ls_customer_id = COALESCE(EXCLUDED.ls_customer_id, users.ls_customer_id),
                              ls_subscription_id = COALESCE(EXCLUDED.ls_subscription_id, users.ls_subscription_id),
                              updated_at = now();
            """, (clerk_user_id, plan, ls_customer_id, ls_subscription_id))
        conn.commit()
    finally:
        _pool.putconn(conn)


def get_usage_today(clerk_user_id: str) -> int:
    today = datetime.date.today()
    conn = _pool.getconn()
    try:
        with conn.cursor(cursor_factory=RealDictCursor) as cur:
            cur.execute(
                "SELECT count FROM usage WHERE clerk_user_id = %s AND day = %s;",
                (clerk_user_id, today),
            )
            row = cur.fetchone()
            return row["count"] if row else 0
    finally:
        _pool.putconn(conn)


def increment_usage(clerk_user_id: str):
    today = datetime.date.today()
    conn = _pool.getconn()
    try:
        with conn.cursor() as cur:
            cur.execute("""
                INSERT INTO usage (clerk_user_id, day, count)
                VALUES (%s, %s, 1)
                ON CONFLICT (clerk_user_id, day)
                DO UPDATE SET count = usage.count + 1;
            """, (clerk_user_id, today))
        conn.commit()
    finally:
        _pool.putconn(conn)


def check_and_consume(clerk_user_id: str) -> dict:
    """
    Core gate. Returns dict:
      { allowed: bool, plan: str, used: int, limit: int|None, remaining: int|None }
    Pro = unlimited. Free = FREE_DAILY_LIMIT/day.
    Only increments when allowed.
    """
    ensure_user(clerk_user_id)
    plan = get_plan(clerk_user_id)

    if plan == "pro":
        increment_usage(clerk_user_id)
        used = get_usage_today(clerk_user_id)
        return {"allowed": True, "plan": "pro", "used": used, "limit": None, "remaining": None}

    used = get_usage_today(clerk_user_id)
    if used >= FREE_DAILY_LIMIT:
        return {"allowed": False, "plan": "free", "used": used,
                "limit": FREE_DAILY_LIMIT, "remaining": 0}

    increment_usage(clerk_user_id)
    used += 1
    return {"allowed": True, "plan": "free", "used": used,
            "limit": FREE_DAILY_LIMIT, "remaining": FREE_DAILY_LIMIT - used}


def get_status(clerk_user_id: str) -> dict:
    """Read-only snapshot for the dashboard."""
    ensure_user(clerk_user_id)
    plan = get_plan(clerk_user_id)
    used = get_usage_today(clerk_user_id)
    if plan == "pro":
        return {"plan": "pro", "used": used, "limit": None, "remaining": None}
    return {"plan": "free", "used": used, "limit": FREE_DAILY_LIMIT,
            "remaining": max(0, FREE_DAILY_LIMIT - used)}