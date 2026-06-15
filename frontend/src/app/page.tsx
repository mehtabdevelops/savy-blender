import Nav from '@/src/components/Nav'
import Hero from '@/src/components/Hero'
import Widgets from '@/src/components/Widgets'
import Demo from '@/src/components/Demo'
import Features from '@/src/components/Features'
import Testimonials from '@/src/components/Testimonials'
import Pricing from '@/src/components/Pricing'
import Footer from '@/src/components/footer'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Widgets />
        <Demo />
        <div style={{ height: '1px', background: 'var(--border)', maxWidth: '1100px', margin: '0 auto' }} />
        <Features />
        <div style={{ height: '1px', background: 'var(--border)', maxWidth: '1100px', margin: '0 auto' }} />
        <Testimonials />
        <div style={{ height: '1px', background: 'var(--border)', maxWidth: '1100px', margin: '0 auto' }} />
        <Pricing />
        <Footer />
      </main>
    </>
  )
}