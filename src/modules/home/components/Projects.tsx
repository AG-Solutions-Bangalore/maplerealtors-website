import { ArrowRight } from 'lucide-react'
import { DetailLink } from '../../../components/ui/DetailLink'
import { FeatureList } from '../../../components/ui/FeatureList'
import { metrics, projects, projectsContent } from '../data'

export function Projects() {
  return (
    <section className="projects" id="projects" data-reveal>
      <div className="projects-copy">
        <p className="label">{projectsContent.label}</p>
        <h2>Our Prestigious<br /> Projects</h2>
        <p>A glimpse of our successful projects that<br className="desktop-break" /> reflect our commitment to excellence.</p>
        <DetailLink className="pill glass-border liquid-glass" to={projectsContent.cta.to}>{projectsContent.cta.label} <ArrowRight /></DetailLink>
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
