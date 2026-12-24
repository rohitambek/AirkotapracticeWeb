import { useCallback, useEffect, useRef, useState } from 'react'

export const SLIDE_MS = 800
const GAP_MS = 1100

/** Moves through full-screen sections one at a time, by wheel, swipe or keyboard */
export function useSections(count: number, { locked, instant }: { locked: boolean; instant: boolean }) {
  const [index, setIndex] = useState(0)
  /** Sections that have been arrived at. The first counts from the start. */
  const [landed, setLanded] = useState<readonly number[]>([0])
  const current = useRef(0)
  const busyUntil = useRef(0)
  const timer = useRef(0)

  const goTo = useCallback(
    (to: number) => {
      const next = Math.min(count - 1, Math.max(0, to))
      const now = performance.now()
      if (next === current.current || now < busyUntil.current) return
      const wait = instant ? 0 : SLIDE_MS
      busyUntil.current = now + wait
      current.current = next
      setIndex(next)
      timer.current = window.setTimeout(() => setLanded((l) => (l.includes(next) ? l : [...l, next])), wait)
    },
    [count, instant],
  )

  useEffect(() => () => window.clearTimeout(timer.current), [])

  useEffect(() => {
    if (!locked) return

    let lastStep = -Infinity
    let queued = 0
    const step = (dir: number) => {
      const next = current.current + dir
      if (next < 0 || next >= count) return
      window.clearTimeout(queued)
      const wait = lastStep + GAP_MS - performance.now()
      if (wait > 0) {
        queued = window.setTimeout(() => step(dir), wait)
        return
      }
      lastStep = performance.now()
      goTo(next)
    }

    // The open mobile menu sits in the header and keeps its own input
    const inHeader = (e: Event) => e.target instanceof Element && e.target.closest('header') !== null

    // Trackpads keep sending events after the fingers lift. A step needs a new
    // push (a jump above the recent average) or a scroll that is held up.
    let recent: number[] = []
    let lastWheel = -Infinity
    let armed = true
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || inHeader(e)) return // ctrl + wheel is browser zoom
      e.preventDefault()
      const unit = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? window.innerHeight : 1
      const raw = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      const delta = Math.abs(raw * unit)
      if (!delta) return
      const now = performance.now()
      if (now - lastWheel > 180) {
        recent = []
        armed = true
      }
      lastWheel = now
      const previous = recent.at(-1)
      if (previous !== undefined && delta < previous * 0.97) armed = true
      const four = recent.slice(-4)
      const average = four.reduce((sum, v) => sum + v, 0) / (four.length || 1)
      const push = armed && (previous === undefined || delta > average * 1.35 + 2)
      const held = recent.length >= 2 && delta >= average * 0.98 && delta >= 8 && now - lastStep >= GAP_MS
      recent = [...recent, delta].slice(-8)
      if (push || held) {
        armed = false
        step(Math.sign(raw))
      }
    }

    let start: { x: number; y: number } | null = null
    const onTouchStart = (e: TouchEvent) => {
      start = e.touches.length === 1 && !inHeader(e) ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null
    }
    const onTouchMove = (e: TouchEvent) => {
      if (!start || e.touches.length !== 1) return
      const dx = e.touches[0].clientX - start.x
      const dy = e.touches[0].clientY - start.y
      if (Math.abs(dy) > 40 && Math.abs(dy) > Math.abs(dx)) {
        start = null
        step(dy < 0 ? 1 : -1)
      }
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || inHeader(e)) return
      const target = e.target instanceof Element ? e.target : null
      if (target?.closest('input, textarea, select, [contenteditable]')) return
      let dir = 0
      if (e.key === 'ArrowDown' || e.key === 'PageDown') dir = 1
      else if (e.key === 'ArrowUp' || e.key === 'PageUp') dir = -1
      // Space still presses a focused button
      else if (e.key === ' ' && !target?.closest('a, button')) dir = e.shiftKey ? -1 : 1
      if (!dir) return
      e.preventDefault()
      if (!e.repeat) step(dir)
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(queued)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('keydown', onKey)
    }
  }, [count, goTo, locked])

  return { index, landed, goTo }
}
