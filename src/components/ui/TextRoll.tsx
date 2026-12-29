// From Uiverse.io by KINGFRESS - https://uiverse.io/KINGFRESS/giant-deer-25
// MIT License, Copyright (c) KINGFRESS (KING'FRESS)

type TextRollProps = {
  text: string
}

/**
 * Rolling label: on hover each letter drops out below while a duplicate set
 * rolls in from above, staggered per letter. The nearest `.group` ancestor
 * (the link) drives the hover state.
 */
export function TextRoll({ text }: TextRollProps) {
  const letters = Array.from(text)
  // Six letters reproduce the source button's per-letter timings exactly
  // (0.2s to 0.7s); longer labels stretch the same envelope across the wave.
  const wave = (index: number) =>
    (0.2 + 0.5 * (index / Math.max(letters.length - 1, 1))).toFixed(2)

  const renderLine = (incoming: boolean) => (
    <span
      aria-hidden="true"
      className={
        incoming
          ? 'absolute inset-0 flex overflow-hidden leading-[1.3]'
          : 'flex overflow-hidden leading-[1.3]'
      }
    >
      {letters.map((letter, index) => (
        <span
          key={`${letter}-${index}`}
          className={
            incoming
              ? '[transform:translateY(-1.5em)] group-hover:[transform:translateY(0)]'
              : 'group-hover:[transform:translateY(1.5em)]'
          }
          style={{ transition: `transform ${wave(index)}s` }}
        >
          {letter === ' ' ? '\u00A0' : letter}
        </span>
      ))}
    </span>
  )

  return (
    <span className="relative inline-flex">
      {renderLine(false)}
      {renderLine(true)}
      <span className="sr-only">{text}</span>
    </span>
  )
}
