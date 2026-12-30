import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router'
import { usePanelEntrance } from '../motion'

type DialogProps = {
  children: ReactNode
  name: string
  onStep?: (direction: number) => void
}

export function Dialog({ children, name, onStep }: DialogProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const surface = usePanelEntrance(name)
  const navigate = useNavigate()
  const { state } = useLocation()

  useLayoutEffect(() => {
    const node = dialog.current!
    if (node.open) node.close()
    node.showModal()
    return () => node.close()
  }, [])

  useLayoutEffect(() => {
    dialog.current?.scrollTo(0, 0)
    dialog.current?.querySelector('button')?.focus({ preventScroll: true })
  }, [name])

  function close() {
    if (state?.fromHome) navigate(-1)
    else navigate('/', { replace: true })
  }

  return (
    <dialog
      ref={dialog}
      open={typeof window === 'undefined' ? true : undefined}
      suppressHydrationWarning
      data-lenis-prevent
      aria-labelledby="panel-title"
      className="w-[min(92vw,620px)] max-h-[92dvh] overflow-y-auto overflow-x-hidden m-auto p-0 bg-[#0e1720] text-white rounded-[22px] shadow-[0_20px_80px_#0006] overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden backdrop:bg-[#030a14b8] backdrop:backdrop-blur-[6px]"
      onCancel={e => { e.preventDefault(); close() }}
      onClick={e => { if (e.target === e.currentTarget) close() }}
      onKeyDown={e => {
        if (e.key === 'ArrowRight') onStep?.(1)
        if (e.key === 'ArrowLeft') onStep?.(-1)
      }}
    >
      <div className="relative p-[clamp(16px,3vw,32px)] text-[clamp(14px,1vw,16px)] leading-[1.55] [overflow-wrap:anywhere]" ref={surface}>
        <button
          className="sticky top-[12px] z-10 -mb-[44px] ml-auto grid min-h-[44px] min-w-[44px] place-items-center rounded-[14px] bg-[#1e2730]/90 ring-1 ring-white/15 backdrop-blur-sm hover:bg-[#b1d83d] hover:text-ink"
          aria-label="Close"
          onClick={close}
        >
          <X />
        </button>
        {children}
      </div>
    </dialog>
  )
}
