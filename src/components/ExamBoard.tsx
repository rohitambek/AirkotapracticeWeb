import { useEffect, useEffectEvent, useRef, type RefObject } from 'react'
import { BUILD_TIME, REVEAL_TIME, drawBoard, type BoardName } from '@/lib/board'

type Props = {
  board: BoardName
  label: string
  /** The space in the layout that the finished board settles into */
  region: RefObject<HTMLElement | null>
  /** Starts the build. Until then the empty paper is shown. */
  play: boolean
  /** Shows the finished board with no motion */
  instant: boolean
  onReveal: () => void
}

/** Fills its section, so tiles can fall and slide in from outside the board's own space */
export default function ExamBoard({ board, label, region, play, instant, onReveal }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reveal = useEffectEvent(onReveal)

  useEffect(() => {
    const canvas = ref.current
    const space = region.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !space || !ctx) {
      reveal()
      return
    }

    let time = instant ? BUILD_TIME : 0
    let last = 0
    let frame = 0
    let shown = false

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const box = canvas.getBoundingClientRect()
      const target = space.getBoundingClientRect()
      const w = Math.round(box.width * dpr)
      const h = Math.round(box.height * dpr)
      if (canvas.width !== w) canvas.width = w
      if (canvas.height !== h) canvas.height = h
      const place = { x: target.left - box.left, y: target.top - box.top, w: target.width, h: target.height }
      drawBoard(ctx, dpr, box.width, box.height, place, board, time)
    }

    const tick = (now: number) => {
      // A slow frame pauses the build instead of skipping part of it
      time = Math.min(BUILD_TIME, time + Math.min((now - (last || now)) / 1000, 0.05))
      last = now
      draw()
      if (!shown && time >= REVEAL_TIME) {
        shown = true
        reveal()
      }
      if (time < BUILD_TIME) frame = requestAnimationFrame(tick)
    }

    const resize = new ResizeObserver(draw)
    resize.observe(canvas)
    resize.observe(space)
    // Canvas text does not update by itself when the font arrives
    let live = true
    document.fonts.load("700 16px 'Plus Jakarta Sans Variable'").then(() => live && draw(), () => {})

    if (instant) reveal()
    else if (play) frame = requestAnimationFrame(tick)

    return () => {
      live = false
      cancelAnimationFrame(frame)
      resize.disconnect()
    }
  }, [board, region, play, instant])

  return <canvas ref={ref} role="img" aria-label={label} className="absolute inset-0 size-full" />
}
