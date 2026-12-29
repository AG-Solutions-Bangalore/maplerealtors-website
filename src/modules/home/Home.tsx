import { useRef, useState } from 'react'
import { Outlet } from 'react-router'
import { ArrowRight, Mouse, Play, ShieldCheck, UsersRound } from 'lucide-react'
import { FaQuoteLeft, FaStar } from 'react-icons/fa6'
import { benefits, metrics, projects, reviews, services, team, values } from './data'
import { DetailLink } from '../../components/ui/DetailLink'
import { FeatureList } from '../../components/ui/FeatureList'
import { usePanelEntrance } from '../../components/motion'
import './home.css'

function Hero() {
  return (
    <section id="home" className="hero" aria-label="Maple Realtors">
      <div className="hero-art">
        <img className="villa" src="/maple/villa.png" alt="" fetchPriority="high" />
        <div className="trust-badge">
          <span><UsersRound aria-hidden="true" /></span>
          <p>Trusted by<br /><strong>500+</strong> <small>Clients</small></p>
        </div>
      </div>
      <div className="intro">
        <p className="eyebrow">Real Estate Redefined</p>
        <h1>Building Better<br />Tomorrow <span>Together</span></h1>
        <p className="headline-detail">Your Trusted Real Estate Partner for Commercial,<br className="desktop-break" /> Industrial and Land Investments.</p>
        <div className="hero-actions">
          <a href="#projects" className="pill glass-border liquid-glass">Explore Projects <ArrowRight /></a>
          <DetailLink className="watch" to="/video">
            <span className="play"><Play /></span>Watch Video
          </DetailLink>
        </div>
      </div>
      <a className="scroll-link" href="#about"><Mouse aria-hidden="true" />Scroll Down</a>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="about" data-reveal>
      <div className="office-photo">
        <img className="offices" src="/maple/offices.png" alt="Glass office towers" />
        <DetailLink className="film" aria-label="Play property showcase" to="/video">
          <span className="play"><Play /></span>
        </DetailLink>
        <div className="experience">
          <ShieldCheck aria-hidden="true" />
          <p><strong>15+</strong> Years<br /><span>of Experience</span></p>
        </div>
      </div>
      <div className="about-copy">
        <p className="label">About Maple Realtors</p>
        <h2>Your Vision, Our Expertise</h2>
        <p>Maple Realtors is a premier real estate consultancy, committed to<br className="desktop-break" /> delivering innovative and reliable solutions in commercial, industrial<br className="desktop-break" /> and land investments. With years of experience, we help you find the<br className="desktop-break" /> right space for a smarter future.</p>
        <DetailLink className="pill glass-border liquid-glass" to="/about">Know More <ArrowRight /></DetailLink>
      </div>
      <FeatureList items={benefits} className="benefits" />
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="services" data-reveal>
      <div className="services-copy">
        <p className="label">Our Services</p>
        <h2>Comprehensive<br /> Real Estate <span>Solutions</span></h2>
        <p>From commercial spaces to industrial facilities<br className="desktop-break" /> and premium lands, we offer tailored solutions<br className="desktop-break" /> for your diverse real estate needs.</p>
        <DetailLink className="pill glass-border liquid-glass" to="/services">Explore Services <ArrowRight /></DetailLink>
      </div>
      <div className="service-cards">
        {services.map(({ name, image, summary }) => (
          <DetailLink className="service" key={name} to={'/services/' + image}>
            <img src={'/maple/' + image + '.png'} alt="" />
            <strong>{name}</strong><span>{summary}</span>
            <span className="round-arrow"><ArrowRight /></span>
          </DetailLink>
        ))}
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="projects" id="projects" data-reveal>
      <div className="projects-copy">
        <p className="label">Our Projects</p>
        <h2>Our Prestigious<br /> Projects</h2>
        <p>A glimpse of our successful projects that<br className="desktop-break" /> reflect our commitment to excellence.</p>
        <DetailLink className="pill glass-border liquid-glass" to="/projects">View All Projects <ArrowRight /></DetailLink>
      </div>
      <div className="gallery">
        {projects.map(({ name, image }) => (
          <DetailLink key={image} to={'/projects/' + image} aria-label={'View ' + name}>
            <img src={'/maple/' + image + '.png'} alt={name} />
          </DetailLink>
        ))}
      </div>
      <FeatureList items={metrics} className="metrics" />
    </section>
  )
}

function Testimonials() {
  const [index, setIndex] = useState(0)
  const card = usePanelEntrance(index)
  const review = reviews[index]
  const touchStart = useRef(0)
  return (
    <div id="testimonials" className="testimonials" role="region" aria-label="Testimonials" aria-roledescription="carousel">
      <div className="review" ref={card} aria-live="polite"
        onTouchStart={e => { touchStart.current = e.touches[0].clientX }}
        onTouchEnd={e => {
          const distance = touchStart.current - e.changedTouches[0].clientX
          if (Math.abs(distance) > 45) setIndex((index + Math.sign(distance) + reviews.length) % reviews.length)
        }}>
        <blockquote><FaQuoteLeft aria-hidden="true" />{review.quote}</blockquote>
        <div className="reviewer">
          {index === 0 ? <img src="/maple/rohit.png" alt="" /> : <span aria-hidden="true">M</span>}
          <div><strong>{review.name}</strong><p>{review.role}</p></div>
          <span className="stars" role="img" aria-label="5 out of 5 stars">
            {[1, 2, 3, 4, 5].map(star => <FaStar key={star} aria-hidden="true" />)}
          </span>
        </div>
      </div>
      <div className="dots">
        {reviews.map((review, i) => <button key={review.role} aria-label={'Review ' + (i + 1)}
          aria-pressed={index === i} onClick={() => setIndex(i)} />)}
      </div>
    </div>
  )
}

function WhyUs() {
  return (
    <section id="why-us" className="why" data-reveal>
      <img className="model" src="/maple/model.png" alt="Architectural model of a commercial building" />
      <div className="why-copy">
        <p className="label">Why Choose Us</p>
        <h2>Your Trusted Real Estate Partner</h2>
        <p>We stand out for our commitment to quality, transparency<br className="desktop-break" /> and client satisfaction.</p>
        <FeatureList items={values} className="values" />
      </div>
      <Testimonials />
    </section>
  )
}

function Team() {
  return (
    <section className="team" id="team" data-reveal>
      <div className="team-copy">
        <p className="label">Our Team</p>
        <h2>Meet Our Experts</h2>
        <p>A dedicated team of real estate professionals<br className="desktop-break" /> working towards your success.</p>
        <DetailLink className="pill glass-border liquid-glass" to="/team">Our Team <ArrowRight /></DetailLink>
      </div>
      <div className="portraits">
        {team.map(({ name, image, role }) => (
          <figure key={image}>
            <img src={'/maple/' + image + '.png'} alt="" />
            <figcaption><strong>{name}</strong>{role}</figcaption>
          </figure>
        ))}
      </div>
      <div className="contact-banner">
        <h2>Let’s Find Your<br /> Perfect Space</h2>
        <p>Get in touch with us today for expert advice<br className="desktop-break" /> and personalized solutions.</p>
        <DetailLink className="pill glass-border liquid-glass" to="/contact">Contact Us <ArrowRight /></DetailLink>
      </div>
    </section>
  )
}

export function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Projects />
      <WhyUs />
      <Team />
      <Outlet />
    </>
  )
}
