import { Outlet } from 'react-router'
import { Gallery } from '../../gallery'
import { About } from '../components/About'
import { Clients } from '../components/Clients'
import { Hero } from '../components/Hero'
import { Projects } from '../components/Projects'
import { Services } from '../components/Services'
import { Team } from '../components/Team'
import { WhyUs } from '../components/WhyUs'

export function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Projects />
      <WhyUs />

      <Team />
      <Clients />
      <Gallery id="gallery" embedded />

      <Outlet />
    </>
  )
}
