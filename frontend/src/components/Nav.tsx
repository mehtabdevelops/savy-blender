'use client'
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs'
import styles from './Nav.module.css'

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <a href="/" className={styles.logo}>Savy<span>.</span></a>
      <div className={styles.links}>
        <a href="/#features">Features</a>
        <a href="/#testimonials">Reviews</a>
        <a href="/#pricing">Pricing</a>
        <a href="/docs">Docs</a>
      </div>
      <div className={styles.right}>
        <SignedOut>
          <SignInButton mode="modal">
            <button className={styles.signin}>Sign in</button>
          </SignInButton>
          <a href="/#pricing" className={styles.cta}>Get started →</a>
        </SignedOut>
        <SignedIn>
          <a href="/dashboard" className={styles.dash}>Dashboard</a>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
      </div>
    </nav>
  )
}