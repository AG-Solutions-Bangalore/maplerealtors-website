import { Outlet } from 'react-router'
import { About } from '../components/About'
import { Hero } from '../components/Hero'
import { Projects } from '../components/Projects'
import { Services } from '../components/Services'
import { Team } from '../components/Team'
import { WhyUs } from '../components/WhyUs'
import '../home.css'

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
