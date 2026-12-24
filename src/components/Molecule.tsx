import type { ReactNode } from 'react'

const R = 21
const CX = 76
const CY = 46

const corner = (deg: number, r = R) => {
  const a = (deg * Math.PI) / 180
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)] as const
}

function Ring() {
  return (
    <>
      <polygon points={[0, 60, 120, 180, 240, 300].map((d) => corner(d).join()).join(' ')} />
      {[0, 120, 240].map((d) => {
        const [x1, y1] = corner(d + 6, R - 5)
        const [x2, y2] = corner(d + 54, R - 5)
        return <line key={d} x1={x1} y1={y1} x2={x2} y2={y2} />
      })}
    </>
  )
}

function Label({ x, y = CY, end, children }: { x: number; y?: number; end?: boolean; children: ReactNode }) {
  return (
    <text x={x} y={y + 6} textAnchor={end ? 'end' : 'start'} fill="currentColor" stroke="none" fontSize={17} fontWeight={600}>
      {children}
    </text>
  )
}

const Sub = ({ n }: { n: number }) => (
  <tspan dy={4} fontSize={11}>
    {n}
  </tspan>
)

const [topX, topY] = corner(300)
const right = CX + R

const shapes = {
  dimethylphenol: {
    width: 150,
    name: '2,4-dimethylphenol',
    parts: (
      <>
        <line x1={CX - R} y1={CY} x2={CX - R - 14} y2={CY} />
        <Label x={CX - R - 17} end>
          CH
          <Sub n={3} />
        </Label>
        <line x1={topX} y1={topY} x2={topX + 9} y2={topY - 13} />
        <Label x={topX + 11} y={topY - 17}>
          CH
          <Sub n={3} />
        </Label>
        <line x1={right} y1={CY} x2={right + 14} y2={CY} />
        <Label x={right + 17}>OH</Label>
      </>
    ),
  },
  methylbenzylAlcohol: {
    width: 206,
    name: '4-methylbenzyl alcohol',
    parts: (
      <>
        <line x1={CX - R} y1={CY} x2={CX - R - 14} y2={CY} />
        <Label x={CX - R - 17} end>
          H<Sub n={3} />
          <tspan dy={-4}>C</tspan>
        </Label>
        <line x1={right} y1={CY} x2={right + 14} y2={CY} />
        <Label x={right + 17}>
          CH
          <Sub n={2} />
        </Label>
        <line x1={right + 52} y1={CY} x2={right + 66} y2={CY} />
        <Label x={right + 69}>OH</Label>
      </>
    ),
  },
  phenylethanol: {
    width: 206,
    name: '1-phenylethanol',
    parts: (
      <>
        <line x1={right} y1={CY} x2={right + 14} y2={CY} />
        <Label x={right + 17}>CH</Label>
        <line x1={right + 45} y1={CY} x2={right + 59} y2={CY} />
        <Label x={right + 62}>
          CH
          <Sub n={3} />
        </Label>
        <line x1={right + 23} y1={CY + 10} x2={right + 23} y2={CY + 21} />
        <Label x={right + 16} y={CY + 30}>
          OH
        </Label>
      </>
    ),
  },
  phenethylAlcohol: {
    width: 250,
    name: '2-phenylethanol',
    parts: (
      <>
        <line x1={right} y1={CY} x2={right + 14} y2={CY} />
        <Label x={right + 17}>
          CH
          <Sub n={2} />
        </Label>
        <line x1={right + 52} y1={CY} x2={right + 66} y2={CY} />
        <Label x={right + 69}>
          CH
          <Sub n={2} />
        </Label>
        <line x1={right + 104} y1={CY} x2={right + 118} y2={CY} />
        <Label x={right + 121}>OH</Label>
      </>
    ),
  },
}

export type MoleculeName = keyof typeof shapes

export default function Molecule({ name }: { name: MoleculeName }) {
  const { width, name: label, parts } = shapes[name]
  // Structures with nothing to the left of the ring start at the ring itself
  const left = name === 'phenylethanol' || name === 'phenethylAlcohol' ? CX - R - 2 : 6
  const top = name === 'dimethylphenol' ? 0 : 20
  const bottom = name === 'phenylethanol' ? 86 : 72
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`${left} ${top} ${width - left} ${bottom - top}`}
      width={width - left}
      height={bottom - top}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-auto max-w-full shrink"
    >
      <Ring />
      {parts}
    </svg>
  )
}
