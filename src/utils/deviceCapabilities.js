/**
 * Detect device capabilities to optimize 3D performance
 * Disables heavy effects on low-end devices
 */

export const getDeviceCapabilities = () => {
  // Check for mobile/tablet
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  const isTablet = /(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(navigator.userAgent);
  
  // Check GPU tier (basic heuristic)
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
  const renderer = gl ? gl.getParameter(gl.RENDERER) : '';
  
  // Basic performance tier estimation
  const isLowEnd = isMobile && !isTablet;
  const isMidEnd = isTablet || (isMobile && renderer.includes('Adreno'));
  const isHighEnd = !isMobile && !isTablet;

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return {
    isMobile,
    isTablet,
    isDesktop: !isMobile && !isTablet,
    isLowEnd,
    isMidEnd,
    isHighEnd,
    prefersReducedMotion,
    // Feature flags based on device
    enableHeavy3D: isHighEnd && !prefersReducedMotion,
    enableParticles: !isLowEnd && !prefersReducedMotion,
    enableShaders: isHighEnd && !prefersReducedMotion,
    pixelRatio: Math.min(window.devicePixelRatio, isHighEnd ? 2 : 1.5),
  };
};

export const capabilities = getDeviceCapabilities();
