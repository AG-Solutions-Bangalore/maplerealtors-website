import { useRef, useState } from 'react'
import { FaQuoteLeft, FaStar } from 'react-icons/fa6'
import { usePanelEntrance } from '../../../components/motion'
import { reviews } from '../data'
import { getSwipeDirection, wrapIndex } from '../functions'

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const card = usePanelEntrance(index)
  const review = reviews[index]
  const touchStart = useRef(0)

  return (
    <div id="testimonials" className="testimonials" role="region" aria-label="Testimonials" aria-roledescription="carousel">
      <div className="review" ref={card} aria-live="polite"
        onTouchStart={e => { touchStart.current = e.touches[0].clientX }}
        onTouchEnd={e => {
          const direction = getSwipeDirection(touchStart.current, e.changedTouches[0].clientX)
          if (direction) setIndex(wrapIndex(index, direction, reviews.length))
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
