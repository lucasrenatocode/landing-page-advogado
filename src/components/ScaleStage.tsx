import { useEffect, useRef, useState } from 'react'
import poster from '../assets/balanca-poster.webp'

/**
 * Palco da balança 3D.
 * - O poster (render do próprio modelo) aparece de imediato e serve de fallback.
 * - O Three.js é carregado sob demanda, depois da primeira pintura, sem bloquear o hero.
 */
export default function ScaleStage() {
  const ref = useRef<HTMLDivElement>(null)
  const [live, setLive] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let dispose: (() => void) | undefined
    let cancelled = false

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const boot = async () => {
      try {
        const probe = document.createElement('canvas')
        if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) return
        const { mountScale } = await import('../three/mountScale')
        if (cancelled) return
        const m = await mountScale(el, reduce)
        if (cancelled) {
          m.dispose()
          return
        }
        dispose = m.dispose
        ;(window as unknown as { __scaleCapture?: () => string }).__scaleCapture = m.capture
        requestAnimationFrame(() => !cancelled && setLive(true))
      } catch {
        /* mantém o poster */
      }
    }

    // Espera a animação de entrada do hero terminar (~1,8 s) e só então usa um momento ocioso.
    const idle = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number })
      .requestIdleCallback
    let idleHandle = 0
    const timer = window.setTimeout(() => {
      if (idle) idleHandle = idle(boot, { timeout: 1500 })
      else boot()
    }, 1900)
    return () => {
      cancelled = true
      clearTimeout(timer)
      if (idleHandle) (window as unknown as { cancelIdleCallback?: (h: number) => void }).cancelIdleCallback?.(idleHandle)
      dispose?.()
    }
  }, [])

  return (
    <div className={`scale3d${live ? ' is-live' : ''}`} ref={ref} role="img" aria-label="Balança da justiça em metal dourado envelhecido">
      <img className="scale3d__poster" src={poster} alt="" width="1012" height="928" fetchPriority="high" />
    </div>
  )
}
