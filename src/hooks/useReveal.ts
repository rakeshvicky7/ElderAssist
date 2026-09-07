import { useEffect } from 'react'

/**
 * Adds `.is-visible` to every `[data-reveal]` element as it enters the
 * viewport.
 *
 * A naive `isIntersecting` check is not enough: when the page is scrolled
 * quickly (or restored to a mid-page position) the observer coalesces
 * callbacks and reports elements that are already *above* the viewport as
 * simply "not intersecting", which leaves whole sections permanently
 * blank. So an element is revealed when it is intersecting OR when its
 * top edge has already passed the bottom of the viewport — i.e. it has
 * been reached, whether or not we caught the moment.
 *
 * A scroll-driven sweep backs the observer up on browsers that throttle
 * it, and the whole thing degrades to "everything visible" without
 * IntersectionObserver at all.
 */
export function useReveal(deps: unknown[] = []) {
  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]')
    )
    if (!nodes.length) return

    const show = (node: HTMLElement, useDelay: boolean) => {
      if (node.classList.contains('is-visible')) return
      const delay = useDelay ? Number(node.dataset.revealDelay ?? 0) : 0
      if (delay) {
        window.setTimeout(() => node.classList.add('is-visible'), delay)
      } else {
        node.classList.add('is-visible')
      }
    }

    if (!('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const node = entry.target as HTMLElement
          const reached =
            entry.isIntersecting ||
            entry.boundingClientRect.top < window.innerHeight
          if (!reached) return
          show(node, entry.isIntersecting)
          observer.unobserve(node)
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -48px 0px' }
    )

    nodes.forEach((node) => observer.observe(node))

    // Safety sweep: anything whose top has passed the fold is revealed even
    // if the observer never delivered a callback for it.
    let frame = 0
    const sweep = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        nodes.forEach((node) => {
          if (node.classList.contains('is-visible')) return
          if (node.getBoundingClientRect().top < window.innerHeight - 24) {
            show(node, false)
            observer.unobserve(node)
          }
        })
      })
    }

    window.addEventListener('scroll', sweep, { passive: true })
    window.addEventListener('resize', sweep, { passive: true })
    sweep()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', sweep)
      window.removeEventListener('resize', sweep)
      observer.disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/** Scrolls to the top on every route change. */
export function useScrollTop(key: string) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [key])
}
