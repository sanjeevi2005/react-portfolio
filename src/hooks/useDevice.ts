// ═══════════════════════════════════════════
// useDevice.ts — Device capability detection
// Returns isMobile, isTablet, isDesktop,
// supportsHover, prefersReducedMotion
// Used to conditionally apply heavy animations
// ═══════════════════════════════════════════
import { useState, useEffect } from 'react'

interface DeviceInfo {
  isMobile: boolean
  isTablet: boolean
  isDesktop: boolean
  supportsHover: boolean
  prefersReducedMotion: boolean
}

export function useDevice(): DeviceInfo {
  const [device, setDevice] = useState<DeviceInfo>({
    isMobile: false,
    isTablet: false,
    isDesktop: true,
    supportsHover: true,
    prefersReducedMotion: false,
  })

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth
      const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      setDevice({
        isMobile: width < 768,
        isTablet: width >= 768 && width < 1024,
        isDesktop: width >= 1024,
        supportsHover,
        prefersReducedMotion,
      })
    }

    update()

    const mediaQuery = window.matchMedia('(max-width: 767px)')
    mediaQuery.addEventListener('change', update)
    window.addEventListener('resize', update, { passive: true })

    return () => {
      mediaQuery.removeEventListener('change', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return device
}
