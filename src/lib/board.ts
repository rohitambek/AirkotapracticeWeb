/**
 * The exam paper as a board of numbered tiles, one per question.
 * drawBoard() depends only on the time it is given, so the same call draws
 * the empty paper (0), any moment of the build, and the finished one (BUILD_TIME).
 */
export type BoardName = 'neet' | 'jee-main' | 'pcm' | 'pcb'

type RGB = readonly [number, number, number]
type Tile = {
  x: number
  y: number
  w: number
  h: number
  n: number
  group: number
  tray: number
  /** When the tile starts to fall */
  drop: number
  /** When it is answered, or null if it is left blank */
  fill: number | null
  current: boolean
}
type Group = { label: string; x: number; y: number; tray: number; color: RGB; ink: string }
/** slide: distance and start time for a tray that glides in already loaded */
type Tray = { x: number; y: number; w: number; h: number; slide?: { from: number; at: number } }
export type Board = { w: number; h: number; tiles: Tile[]; groups: Group[]; trays: Tray[] }
export type Region = { x: number; y: number; w: number; h: number }

export const BUILD_TIME = 3.5
/** When the board has moved clear of the copy */
export const REVEAL_TIME = 1.35

const NIGHT: RGB = [5, 10, 36]
const EMPTY: RGB = [30, 43, 104]
const AMBER: RGB = [245, 158, 11]
const colors: { color: RGB; ink: string }[] = [
  { color: [63, 140, 255], ink: '#00094e' },
  { color: [0, 87, 245], ink: '#ffffff' },
  { color: [214, 232, 255], ink: '#00094e' },
]

const LABEL = 1.25
const PAD = 0.55
const THICK = 0.3

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const smooth = (v: number) => {
  const t = clamp(v)
  return t * t * (3 - 2 * t)
}
const outCubic = (v: number) => 1 - (1 - clamp(v)) ** 3
const mix = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
]
const css = (c: RGB) => `rgb(${c[0] | 0} ${c[1] | 0} ${c[2] | 0})`
/** Repeatable scatter: the same paper builds the same way every time */
const scatter = (n: number) => {
  const v = Math.sin(n * 127.1 + 3.7) * 43758.5453
  return v - Math.floor(v)
}

type Block = { label: string; x: number; y: number; cols: number; rows: number; tray?: number; rowHeight?: number; typed?: number }

function layout(w: number, h: number, blocks: Block[], trays: Tray[]): Board {
  const tiles: Tile[] = []
  const groups: Group[] = []
  let n = 0
  blocks.forEach((b, group) => {
    const tray = b.tray ?? 0
    const rh = b.rowHeight ?? 1
    groups.push({ label: b.label, x: b.x, y: b.y, tray, ...colors[group] })
    const add = (x: number, y: number, width: number) =>
      tiles.push({ x, y, w: width, h: rh, n: ++n, group, tray, drop: 0, fill: 0, current: false })
    for (let i = 0; i < b.cols * b.rows; i++) add(b.x + (i % b.cols), b.y + LABEL + Math.floor(i / b.cols) * rh, 1)
    // Numerical questions have an answer box to type in, so their tiles are wider
    if (b.typed) for (let i = 0; i < b.typed; i++) add(b.x + (i * b.cols) / b.typed, b.y + LABEL + b.rows * rh, b.cols / b.typed)
  })
  return { w, h, tiles, groups, trays }
}

/** NEET: subjects rain in one after another, then answers spread out from one question */
function neet(): Board {
  const h = 12 + LABEL * 3
  const board = layout(
    15,
    h,
    [
      { label: 'Physics', x: 0, y: 0, cols: 15, rows: 3 },
      { label: 'Chemistry', x: 0, y: 3 + LABEL, cols: 15, rows: 3 },
      { label: 'Biology', x: 0, y: 6 + LABEL * 2, cols: 15, rows: 6 },
    ],
    [{ x: 0, y: 0, w: 15, h }],
  )
  const start = board.tiles[127]
  board.tiles.forEach((t, i) => {
    t.drop = 0.1 + t.group * 0.38 + scatter(i) * 0.45
    const distance = Math.hypot(t.x - start.x, t.y - start.y)
    t.fill = scatter(i + 400) < 0.07 ? null : 1.75 + distance * 0.085
  })
  start.current = true
  return board
}

/** JEE Main: you choose the order, so tiles land and light up out of sequence */
function jee(): Board {
  const h = 9 + LABEL * 3
  const board = layout(
    10,
    h,
    ['Physics', 'Chemistry', 'Mathematics'].map((label, i) => ({ label, x: 0, y: i * (3 + LABEL), cols: 10, rows: 2, typed: 5 })),
    [{ x: 0, y: 0, w: 10, h }],
  )
  board.tiles.forEach((t, i) => {
    t.drop = 0.1 + scatter(i) * 1.15
    t.fill = scatter(i + 90) < 0.1 ? null : 1.75 + scatter(i + 200) * 1.2
  })
  board.tiles[41].current = true
  return board
}

/** MHT-CET: two timed halves that dock together, then every tile is answered in order */
function cet(last: string, cols: number): Board {
  const h = 10 + LABEL * 2
  const x = 10 + PAD * 2 + 0.35
  const board = layout(
    x + cols,
    h,
    [
      { label: 'Physics', x: 0, y: 0, cols: 10, rows: 5 },
      { label: 'Chemistry', x: 0, y: 5 + LABEL, cols: 10, rows: 5 },
      { label: last, x, y: 0, cols, rows: 10, tray: 1, rowHeight: (h - LABEL) / 10 },
    ],
    [
      { x: 0, y: 0, w: 10, h },
      { x, y: 0, w: cols, h, slide: { from: 22, at: 0.85 } },
    ],
  )
  board.tiles.forEach((t) => {
    t.drop = t.tray === 0 ? 0.05 + (t.x + t.y) * 0.035 : -1
    t.fill = 1.75 + (t.y / h) * 0.75 + (t.x / board.w) * 0.35
  })
  board.tiles[board.tiles.length - 1].current = true
  return board
}

const boards: Record<BoardName, Board> = {
  neet: neet(),
  'jee-main': jee(),
  pcm: cet('Mathematics', 5),
  pcb: cet('Biology', 10),
}

const START = { yaw: -0.72, tilt: 1.02 }
const END = { yaw: -0.24, tilt: 0.66 }
/** Lies flatter in a wide, low space, so the tiles can be larger */
const LOW_TILT = 0.92

// Furthest tiles first. The settled angle is close enough for the whole move.
for (const board of Object.values(boards)) {
  const depth = (t: Tile) => (t.x + t.w / 2) * Math.sin(END.yaw) + (t.y + t.h / 2) * Math.cos(END.yaw)
  board.tiles.sort((a, b) => depth(a) - depth(b))
}

export function drawBoard(ctx: CanvasRenderingContext2D, dpr: number, width: number, height: number, region: Region, name: BoardName, t: number) {
  const board = boards[name]
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)

  // Scale so the settled board exactly fits its region
  const outerW = board.w + PAD * 2
  const outerH = board.h + PAD * 2
  const endTilt = region.w > region.h * 1.35 ? LOW_TILT : END.tilt
  const cosY = Math.cos(END.yaw)
  const sinY = Math.abs(Math.sin(END.yaw))
  const fit = Math.min(
    region.w / (outerW * cosY + outerH * sinY),
    region.h / ((outerW * sinY + outerH * cosY) * Math.cos(endTilt) + 1.4),
  )

  const move = smooth((t - 0.45) / 1.35)
  const yaw = START.yaw + (END.yaw - START.yaw) * move
  const tilt = START.tilt + (endTilt - START.tilt) * move
  const s = fit * (0.86 + 0.14 * move)
  const cx = width / 2 + (region.x + region.w / 2 - width / 2) * move
  const middle = Math.max(height / 2, region.y + region.h / 2)
  const cy = middle + (region.y + region.h / 2 - middle) * move

  const a = s * Math.cos(yaw)
  const b = s * Math.sin(yaw) * Math.cos(tilt)
  const c = -s * Math.sin(yaw)
  const d = s * Math.cos(yaw) * Math.cos(tilt)
  const lift = s * Math.sin(tilt)

  /** Puts the origin at a point on the board, with one unit equal to one tile */
  const place = (x: number, y: number, z: number) => {
    const px = x - board.w / 2
    const py = y - board.h / 2
    ctx.setTransform(dpr * a, dpr * b, dpr * c, dpr * d, dpr * (cx + a * px + c * py), dpr * (cy + b * px + d * py - lift * z))
  }
  const slab = (x: number, y: number, z: number, w: number, h: number, r: number, thick: number, top: string, side: string) => {
    const layers = Math.max(2, Math.ceil((thick * lift) / 1.5))
    ctx.fillStyle = side
    for (let i = 0; i <= layers; i++) {
      if (i === layers) ctx.fillStyle = top
      place(x, y, z + (thick * i) / layers)
      ctx.beginPath()
      ctx.roundRect(0, 0, w, h, r)
      ctx.fill()
    }
  }

  const offsets = board.trays.map(({ slide }) => (slide ? slide.from * (1 - outCubic((t - slide.at) / 0.85)) : 0))
  board.trays.forEach((tray, i) => {
    slab(tray.x - PAD + offsets[i], tray.y - PAD, -0.5, tray.w + PAD * 2, tray.h + PAD * 2, 0.5, 0.5, '#101a4c', '#070d2e')
  })

  // Empty sockets, so the paper reads as a paper before anything lands
  ctx.fillStyle = 'rgb(5 10 36 / 0.55)'
  for (const tile of board.tiles) {
    place(tile.x + offsets[tile.tray], tile.y, 0)
    ctx.beginPath()
    ctx.roundRect(0.09, 0.09, tile.w - 0.18, tile.h - 0.18, 0.18)
    ctx.fill()
  }

  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  ctx.font = "700 0.8px 'Plus Jakarta Sans Variable', sans-serif"
  ctx.fillStyle = '#ffffff'
  for (const g of board.groups) {
    place(g.x + offsets[g.tray], g.y, 0)
    ctx.fillText(g.label, 0.1, LABEL * 0.4)
  }

  const numbers = s > 17
  ctx.textAlign = 'center'
  for (const tile of board.tiles) {
    const fall = clamp((t - tile.drop) / 0.5)
    if (fall <= 0) continue
    const bounce = clamp((t - tile.drop - 0.5) / 0.22)
    let z = 12 * (1 - fall * fall) + Math.sin(bounce * Math.PI) * 0.35

    const group = board.groups[tile.group]
    const target = tile.current ? AMBER : group.color
    let lit = 0
    if (tile.fill !== null) {
      const f = (t - tile.fill) / 0.5
      lit = smooth(f * 2)
      z += Math.sin(clamp(f) * Math.PI) * 1.1
    }
    if (tile.current) z += 0.45 * lit

    const top = mix(EMPTY, target, lit)
    ctx.globalAlpha = clamp(fall * 3)
    slab(tile.x + 0.06 + offsets[tile.tray], tile.y + 0.06, z, tile.w - 0.12, tile.h - 0.12, 0.2, THICK, css(top), css(mix(top, NIGHT, 0.5)))
    if (numbers) {
      ctx.font = "700 0.38px 'Plus Jakarta Sans Variable', sans-serif"
      ctx.fillStyle = lit < 0.5 ? 'rgb(255 255 255 / 0.6)' : tile.current ? '#00094e' : group.ink
      ctx.fillText(String(tile.n), tile.w / 2 - 0.06, tile.h / 2 - 0.04)
    }
  }
  ctx.globalAlpha = 1
}
