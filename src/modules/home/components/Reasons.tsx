import { useRef, useState } from 'react'
import { FaQuoteLeft } from 'react-icons/fa6'
import { usePanelEntrance } from '../../../components/motion'
import { reasons } from '../data/content'
import { getSwipeDirection, wrapIndex } from '../functions'

export function Reasons() {
  const [index, setIndex] = useState(0)
  const card = usePanelEntrance(index)
  const reason = reasons[index]
  const touchStart = useRef(0)

  return (
    <div id="reasons" className="w-[26.9rem] compact:w-full" role="region" aria-label="Why choose us" aria-roledescription="carousel">
      <div
        className="relative bg-[#f9f9fb] rounded-[1.1rem] shadow-[inset_0_0_0_0.08rem_#fffc,0_0.5rem_1rem_#0810201c] pt-[3.1rem] px-[1.6rem] pb-[1.2rem] min-h-[13.4rem] touch-pan-y compact:pt-[3.6rem] compact:px-[2rem] compact:pb-[1.6rem] mob:pt-[4rem] mob:px-[2.4rem] mob:pb-[2rem] xs:px-[1.5rem]"
        ref={card}
        aria-live="polite"
        onTouchStart={e => { touchStart.current = e.touches[0].clientX }}
        onTouchEnd={e => {
          const direction = getSwipeDirection(touchStart.current, e.changedTouches[0].clientX)
          if (direction) setIndex(wrapIndex(index, direction, reasons.length))
        }}
      >
        <blockquote className="grid max-w-[23.7rem] text-[1.05rem] leading-[1.6rem] tracking-[-0.012rem] min-h-[4.8rem] compact:max-w-none compact:text-[1.4rem] compact:leading-[1.55] compact:min-h-[6.2em] mob:min-h-[4.65em]">
          <FaQuoteLeft className="absolute top-[1.1rem] left-[1.5rem] w-[1.9rem] h-[1.5rem] text-[#577a12] compact:left-[2rem] xs:left-[1.5rem]" aria-hidden="true" />
          {reasons.map(item => <span key={item.title} className={`col-start-1 row-start-1${item !== reason ? ' invisible' : ''}`}>{item.text}</span>)}
        </blockquote>
        <div className="flex gap-[0.7rem] items-center mt-[1.1rem] compact:gap-[1rem]">
          <strong className="block text-[1.05rem] leading-[1.3rem] tracking-[0.016rem] compact:text-[1.4rem] compact:leading-[1.6]">{reason.title}</strong>
        </div>
      </div>

      <div className="relative z-[1] flex justify-center mt-[0.35rem] mx-auto -mb-[0.55rem]">
        {reasons.map((reason, i) => (
          <button
            key={reason.title}
            aria-label={reason.title}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
            className="w-[max(26px,1.5rem)] h-[max(28px,2.4rem)] grid place-items-center after:content-[''] after:w-[0.6rem] after:h-[0.6rem] after:rounded-[2rem] after:bg-[#b4bac1] after:transition-[width,background] after:duration-200 aria-pressed:after:w-[0.8rem] aria-pressed:after:bg-[#789436] compact:w-[4.4rem] compact:h-[4.4rem] compact:after:w-[0.9rem] compact:after:h-[0.9rem] compact:aria-pressed:after:w-[1.8rem]"
          />
        ))}
      </div>
    </div>
  )
}
