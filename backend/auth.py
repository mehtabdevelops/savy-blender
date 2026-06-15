"""
Clerk session-token verification for FastAPI.

Clerk issues a JWT to the signed-in web user. The frontend sends it as:
    Authorization: Bearer <token>
We verify the signature against Clerk's public JWKS and return the claims.

Env vars required (.env):
    CLERK_JWKS_URL   e.g. https://<your-subdomain>.clerk.accounts.dev/.well-known/jwks.json
    CLERK_ISSUER     e.g. https://<your-subdomain>.clerk.accounts.dev
"""
import os
import time
import urllib.request
import json
from fastapi import Header, HTTPException
from jose import jwt
from jose.utils import base64url_decode

CLERK_JWKS_URL = os.environ.get("CLERK_JWKS_URL", "")
CLERK_ISSUER = os.environ.get("CLERK_ISSUER", "")

# Simple in-memory cache of Clerk's signing keys (refreshed hourly)
_jwks_cache = {"keys": None, "fetched_at": 0}


def _get_jwks():
    now = time.time()
    if _jwks_cache["keys"] is None or now - _jwks_cache["fetched_at"] > 3600:
        if not CLERK_JWKS_URL:
            raise HTTPException(status_code=500, detail="CLERK_JWKS_URL not configured")
        with urllib.request.urlopen(CLERK_JWKS_URL, timeout=10) as r:
            _jwks_cache["keys"] = json.loads(r.read().decode())["keys"]
            _jwks_cache["fetched_at"] = now
    return _jwks_cache["keys"]


def verify_clerk_token(authorization: str = Header(default="")):
    if not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing bearer token")
    token = authorization.split(" ", 1)[1]

    try:
        # Find the right key by the token's "kid" header
        unverified_header = jwt.get_unverified_header(token)
        keys = _get_jwks()
        key = next((k for k in keys if k["kid"] == unverified_header["kid"]), None)
        if key is None:
            raise HTTPException(status_code=401, detail="Signing key not found")

        claims = jwt.decode(
            token,
            key,
            algorithms=["RS256"],
            issuer=CLERK_ISSUER if CLERK_ISSUER else None,
            options={"verify_aud": False},
        )
        return claims  # contains "sub" = Clerk user id
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=401, detail=f"Invalid token: {e}")