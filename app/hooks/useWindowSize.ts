"use client";

/**
 * Window size detection hook with responsive configuration
 * Provides real-time window dimensions and device categorization
 * @module hooks/useWindowSize
 */

import { useEffect, useState } from "react";
import {
  type WindowSize,
  type ResponsiveConfig,
  BREAKPOINTS,
  DEFAULT_CONFIGS,
} from "@/app/lib/constants";

/**
 * Default window size for SSR (Server-Side Rendering)
 * Used during initial render before client-side hydration
 */
const SSR_DEFAULT_WINDOW_SIZE: WindowSize = {
  width: 1920,
  height: 1080,
  isMobile: false,
  isTablet: false,
};

/**
 * Calculate device category based on window width
 *
 * @param width - Window width in pixels
 * @returns Device categorization flags
 */
const calculateDeviceType = (
  width: number,
): Pick<WindowSize, "isMobile" | "isTablet"> => {
  return {
    isMobile: width < BREAKPOINTS.MOBILE,
    isTablet: width >= BREAKPOINTS.MOBILE && width < BREAKPOINTS.TABLET,
  };
};

/**
 * React hook for responsive window size detection
 *
 * Starts with SSR_DEFAULT_WINDOW_SIZE so SSR and initial client render match,
 * then updates to actual viewport size in useEffect with RAF debouncing.
 */
export const useWindowSize = (): WindowSize => {
  const [windowSize, setWindowSize] = useState<WindowSize>(
    SSR_DEFAULT_WINDOW_SIZE,
  );

  useEffect(() => {
    // Skip if running on server
    if (typeof window === "undefined") {
      return;
    }

    let rafId: number | null = null;

    /**
     * Handle window resize with RAF debouncing
     * Prevents excessive re-renders during resize
     */
    const handleResize = (): void => {
      // Cancel previous RAF if exists
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }

      // Schedule update on next frame
      rafId = requestAnimationFrame(() => {
        const width = window.innerWidth;
        const height = window.innerHeight;
        const deviceType = calculateDeviceType(width);

        setWindowSize({
          width,
          height,
          ...deviceType,
        });
      });
    };

    // Set up event listener
    window.addEventListener("resize", handleResize);

    // Call once to ensure correct initial state after mount
    handleResize();

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return windowSize;
};

/**
 * Get responsive configuration based on window size
 *
 * Returns optimized settings for particle count, camera, and rendering
 * based on device category (mobile/tablet/desktop)
 *
 * @param windowSize - Current window size from useWindowSize hook
 * @returns ResponsiveConfig with optimized settings
 *
 * @example
 * ```
 * function ParticleSystem() {
 *   const windowSize = useWindowSize();
 *   const config = getResponsiveConfig(windowSize);
 *
 *   // config.particleCount: 4000 (mobile) | 6000 (tablet) | 8000 (desktop)
 *   // config.modelComplexity: 0 (mobile) | 1 (tablet/desktop)
 * }
 * ```
 */
export const getResponsiveConfig = (
  windowSize: WindowSize,
): ResponsiveConfig => {
  if (windowSize.isMobile) {
    return DEFAULT_CONFIGS.mobile;
  }

  if (windowSize.isTablet) {
    return DEFAULT_CONFIGS.tablet;
  }

  return DEFAULT_CONFIGS.desktop;
};

/**
 * Hook that returns both window size and responsive config
 * Convenience hook combining useWindowSize and getResponsiveConfig
 */
export const useResponsive = (): [WindowSize, ResponsiveConfig] => {
  const windowSize = useWindowSize();
  const config = getResponsiveConfig(windowSize);
  return [windowSize, config];
};
