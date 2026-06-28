import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import heroImage from './assets/images/Home-page-image.png'
import './App.css'

function App() {
  const homeRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = homeRef.current

    if (!root) {
      return
    }

    const context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power4.out' } })

      timeline
        .from('.logo-mark, .nav-link, .talk-button', {
          y: -26,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
        })
        .from(
          '.hero-word',
          {
            yPercent: 115,
            rotate: 3,
            duration: 1.05,
            stagger: 0.08,
          },
          '-=0.35',
        )
        .from(
          '.hero-person',
          {
            y: 90,
            scale: 0.92,
            opacity: 0,
            duration: 1.1,
          },
          '-=0.75',
        )
        .from(
          '.yes-script',
          {
            x: 70,
            rotate: -8,
            opacity: 0,
            duration: 0.85,
          },
          '-=0.42',
        )
        .from(
          '.footer-note, .scroll-hint',
          {
            y: 20,
            opacity: 0,
            duration: 0.75,
            stagger: 0.12,
          },
          '-=0.3',
        )

      const onPointerMove = (event: PointerEvent) => {
        const x = (event.clientX / window.innerWidth - 0.5) * 2
        const y = (event.clientY / window.innerHeight - 0.5) * 2

        gsap.to('.hero-person', {
          x: x * 18,
          y: y * 10,
          rotate: x * 1.2,
          duration: 0.8,
          ease: 'power3.out',
        })

        gsap.to('.yes-script', {
          x: x * -12,
          y: y * -8,
          rotate: -4 + x * -1.5,
          duration: 0.8,
          ease: 'power3.out',
        })
      }

      window.addEventListener('pointermove', onPointerMove)

      return () => {
        window.removeEventListener('pointermove', onPointerMove)
      }
    }, root)

    return () => context.revert()
  }, [])

  return (
    <main className="home-page" ref={homeRef}>
      <header className="home-nav" aria-label="Portfolio header">
        <a href="#home" className="logo-mark" aria-label="zizi home">
          <span>zi</span>
          <span>zi</span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a className="nav-link" href="#portfolio">
            Portfolio
          </a>
          <a className="nav-link" href="#process">
            My process
          </a>
          <a className="nav-link" href="#about">
            About
          </a>
        </nav>

        <a className="talk-button" href="mailto:hello@zizi.dev">
          <span className="talk-avatar">
            <img src={heroImage} alt="" />
          </span>
          <span>Let's talk</span>
        </a>
      </header>

      <section id="home" className="hero-home" aria-label="Portfolio homepage">
        <h1 className="hero-title" aria-label='Websites that make clients say yes'>
          <span className="title-row row-one">
            <span className="word-mask word-websites">
              <span className="hero-word">Websites</span>
            </span>
            <span className="word-mask word-that">
              <span className="hero-word">that</span>
            </span>
            <span className="word-mask word-make">
              <span className="hero-word">make</span>
            </span>
          </span>
          <span className="title-row row-two">
            <span className="word-mask word-clients">
              <span className="hero-word">clients</span>
            </span>
            <span className="word-mask word-say">
              <span className="hero-word">say</span>
            </span>
            <span className="yes-script" aria-hidden="true">
              "YES!"
            </span>
          </span>
        </h1>

        <div className="person-wrap" aria-hidden="true">
          <img className="hero-person" src={heroImage} alt="" />
        </div>

        <div className="red-floor" aria-hidden="true" />

        <p className="footer-note">
          Your website sets your level before you speak. I build the kind that
          puts you a step above.
        </p>

        <p className="scroll-hint">(Scroll to see how)</p>
      </section>
    </main>
  )
}

export default App
