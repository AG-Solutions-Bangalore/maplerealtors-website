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
    <dialog ref={dialog} data-lenis-prevent aria-labelledby="panel-title"
      onCancel={close} onClick={e => { if (e.target === e.currentTarget) close() }}
      onKeyDown={e => {
        if (e.key === 'ArrowRight') onStep?.(1)
        if (e.key === 'ArrowLeft') onStep?.(-1)
      }}>
      <div className="panel" ref={surface}>
        <button className="panel-close" aria-label="Close" onClick={close}><X /></button>
        {children}
      </div>
    </dialog>
  )
}
