import { useRef } from 'react'
import { useInView, useReducedMotion } from 'motion/react'
import {
  AnimatedCounter,
  formatCounterValue,
  type AnimatedCounterProps,
} from './animated-counter'

type CountUpProps = Omit<AnimatedCounterProps, 'value'> & {
  value: number
  startOnView?: boolean
}

// Feeds the odometer from 0 once it enters the viewport, so numbers roll up like a counter.
export function CountUp({
  value,
  duration = 1.2,
  startOnView = true,
  padStart,
  decimals = 0,
  separator = ',',
  decimalSeparator = '.',
  grouping = 'western',
  prefix,
  suffix,
  ...props
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const reduced = useReducedMotion()
  const shown = !startOnView || inView || reduced ? value : 0
  const digits = Math.max(1, String(Math.trunc(Math.abs(value))).length)
  const pad = padStart ?? digits
  const leading = typeof prefix === 'string' || typeof prefix === 'number' ? prefix : ''
  const trailing = typeof suffix === 'string' || typeof suffix === 'number' ? suffix : ''
  const text = `${leading}${formatCounterValue(value, { decimals, separator, decimalSeparator, grouping })}${trailing}`

  return (
    <span className="inline-flex items-center">
      <span className="sr-only">{text}</span>
      <AnimatedCounter
        ref={ref}
        aria-hidden="true"
        value={shown}
        duration={duration}
        padStart={pad}
        decimals={decimals}
        separator={separator}
        decimalSeparator={decimalSeparator}
        grouping={grouping}
        prefix={prefix}
        suffix={suffix}
        {...props}
      />
    </span>
  )
}
