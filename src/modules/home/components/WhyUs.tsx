import { FeatureList } from '../../../components/ui/FeatureList'
import { values, whyUsContent } from '../data'
import { Testimonials } from './Testimonials'

export function WhyUs() {
  return (
    <section id="why-us" className="why" data-reveal>
      <img className="model" src={whyUsContent.image.src} alt={whyUsContent.image.alt} />
      <div className="why-copy">
        <p className="label">{whyUsContent.label}</p>
        <h2>{whyUsContent.title}</h2>
        <p>We stand out for our commitment to quality, transparency<br className="desktop-break" /> and client satisfaction.</p>
        <FeatureList items={values} className="values" />
      </div>
      <Testimonials />
    </section>
  )
}
