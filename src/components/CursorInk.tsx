import { lazy, Suspense, useSyncExternalStore } from 'react'

const SplashCursor = lazy(() => import('@/components/SplashCursor'))

// A mouse is present and the visitor has not asked for less motion
const query = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')

const subscribe = (onChange: () => void) => {
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

export default function CursorInk() {
  const enabled = useSyncExternalStore(subscribe, () => query.matches)
  if (!enabled) return null

  return (
    <Suspense fallback={null}>
      <SplashCursor
        rainbow={false}
        colors={['#2f7bff', '#8fc0ff', '#f59e0b']}
        intensity={1}
        size={0.7}
        force={0.8}
        swirl={3}
        trail={1}
        quality="medium"
        intro={false}
        clickSplash
      />
    </Suspense>
  )
}
