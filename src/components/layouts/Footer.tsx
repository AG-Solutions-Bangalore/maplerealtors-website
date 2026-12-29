import { Heart } from 'lucide-react'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa6'
import { company } from '../../constant/company'
import { links, social } from '../../constant/navigation'
import { ContactDetails } from '../ui/ContactDetails'
import { DetailLink } from '../ui/DetailLink'

const brandIcons = { Facebook: FaFacebookF, LinkedIn: FaLinkedinIn, Instagram: FaInstagram, YouTube: FaYoutube }

export function Footer() {
  return (
    <footer id="contact">
      <div className="footer-content">
        <div className="footer-identity">
          <a href="#home"><img src="/maple/maple-footer.png" alt={company.name} /></a>
          <p>Building Better Tomorrow Together</p>
        </div>
        {['Quick Links', 'Resources'].map((heading, index) => (
          <nav key={heading} aria-label={heading}>
            <h3>{heading}</h3>
            {links.slice(index * 4, index * 4 + 4).map(([name, id]) => <a key={id} href={'#' + id}>{name}</a>)}
            {index === 1 && <DetailLink to="/privacy">Privacy Policy</DetailLink>}
          </nav>
        ))}
        <div className="footer-contact">
          <h3>Get In Touch</h3>
          <ContactDetails />
        </div>
        <div className="socials">
          {social.map(network => {
            const Icon = brandIcons[network]
            return (
              <DetailLink key={network} className={network.toLowerCase() + ' glass-border liquid-glass'} aria-label={'Share via ' + network}
                to={'/share/' + network.toLowerCase()}>
                <Icon aria-hidden="true" />
              </DetailLink>
            )
          })}
        </div>
      </div>
      <div className="legal">
        <small>© 2026 Maple Realtors. All Rights Reserved.</small>
        <small>Designed with <Heart aria-label="love" /> for a better tomorrow</small>
      </div>
    </footer>
  )
}
