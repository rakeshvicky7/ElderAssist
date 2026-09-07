import { useEffect, useRef, useState } from 'react'

/** Counts from 0 to `target` once the element enters the viewport. */
export function useCountUp(target: number, duration = 1400) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const [value, setValue] = useState(0)
  const done = useRef(false)

  useEffect(() => {
    const node = ref.current
    if (!node || done.current) return

    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reduced) {
      setValue(target)
      return
    }

    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting || done.current) return
      done.current = true
      observer.disconnect()

      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setValue(Math.round(target * eased))
        if (progress < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })

    observer.observe(node)
    return () => observer.disconnect()
  }, [target, duration])

  return { ref, value }
}
