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
    <div id="testimonials" className="w-[26.9rem] mt-[2rem] tab:w-full tab:m-0" role="region" aria-label="Testimonials" aria-roledescription="carousel">
      <div
        className="relative bg-[#f9f9fb] rounded-[1.1rem] shadow-[inset_0_0_0_0.08rem_#fffc,0_0.5rem_1rem_#0810201c] pt-[3.1rem] px-[1.6rem] pb-[1.2rem] min-h-[13.4rem] touch-pan-y tab:pt-[3.6rem] tab:px-[2rem] tab:pb-[1.6rem] mob:pt-[4rem] mob:px-[2.4rem] mob:pb-[2rem] xs:px-[1.5rem]"
        ref={card}
        aria-live="polite"
        onTouchStart={e => { touchStart.current = e.touches[0].clientX }}
        onTouchEnd={e => {
          const direction = getSwipeDirection(touchStart.current, e.changedTouches[0].clientX)
          if (direction) setIndex(wrapIndex(index, direction, reviews.length))
        }}
      >
        <blockquote className="max-w-[20.2rem] text-[1.05rem] leading-[1.6rem] tracking-[-0.012rem] min-h-[4.8rem] tab:max-w-none tab:text-[1.4rem] tab:leading-[1.55] tab:min-h-[6.2em] mob:min-h-[4.65em]">
          <FaQuoteLeft className="absolute top-[1.1rem] left-[1.5rem] w-[1.9rem] h-[1.5rem] text-[#9cc827] tab:left-[2rem]" aria-hidden="true" />
          {review.quote}
        </blockquote>
        <div className="flex gap-[0.7rem] items-center mt-[1.1rem] tab:gap-[1rem]">
          {index === 0
            ? <img className="w-[3.3rem] h-[3.2rem] rounded-full bg-[#121923] object-cover" src="/maple/rohit.webp" alt="" />
            : <span className="w-[3.3rem] h-[3.2rem] rounded-full bg-[#121923] text-lime font-extrabold text-center leading-[3.2rem]" aria-hidden="true">M</span>}
          <div>
            <strong className="block text-[0.9rem] leading-[1.3rem] tracking-[0.016rem] tab:text-[1.25rem] tab:leading-[1.6]">{review.name}</strong>
            <p className="text-[0.76rem] leading-[1rem] mt-[0.1rem] tab:text-[1.1rem] tab:leading-[1.4]">{review.role}</p>
          </div>
          <span className="flex gap-[0.18rem] ml-auto text-[#f7b700] text-[1.05rem] tab:text-[1.28rem] xs:text-[1rem]" role="img" aria-label="5 out of 5 stars">
            {[1, 2, 3, 4, 5].map(star => <FaStar key={star} aria-hidden="true" />)}
          </span>
        </div>
      </div>

      <div className="relative z-[1] flex justify-center mt-[0.35rem] mx-auto -mb-[0.55rem]">
        {reviews.map((review, i) => (
          <button
            key={review.role}
            aria-label={'Review ' + (i + 1)}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
            className="w-[1.25rem] h-[2.4rem] grid place-items-center after:content-[''] after:w-[0.6rem] after:h-[0.6rem] after:rounded-[2rem] after:bg-[#b4bac1] after:transition-[width,background] after:duration-200 aria-pressed:after:w-[0.8rem] aria-pressed:after:bg-[#789436] tab:w-[3.4rem] tab:h-[3.8rem] tab:after:w-[0.9rem] tab:after:h-[0.9rem] tab:aria-pressed:after:w-[1.8rem]"
          />
        ))}
      </div>
    </div>
  )
}
