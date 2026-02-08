import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import { Suspense, memo } from 'react';
import StarField from './StarField';
import GlowOrb from './GlowOrb';

/**
 * Persistent full-viewport Pixion-style 3D atmosphere.
 * Multi-layer depth: dust particles + volumetric glow orbs + ambient lighting.
 * Sits behind ALL content via fixed positioning.
 */
const SceneBackground = memo(({ dpr = 1.5 }) => (
  <div className="fixed inset-0 -z-10" aria-hidden="true">
    <Canvas
      dpr={Math.min(dpr, typeof window !== 'undefined' ? window.devicePixelRatio : 1.5)}
      performance={{ min: 0.5 }}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
    >
      <PerspectiveCamera makeDefault position={[0, 0, 16]} fov={50} />

      {/* Very dim green ambient — keeps scene from going pure black */}
      <ambientLight intensity={0.05} color="#2dd4a8" />

      <Suspense fallback={null}>
        {/* Multi-layer particle dust */}
        <StarField count={1800} />

        {/* Premium volumetric glow sources at increasing depth */}
        <GlowOrb position={[-6, 4, -8]}   color="#00ff88" size={3}   speed={0.18} intensity={1.5} />
        <GlowOrb position={[7, -2, -14]}   color="#2dd4a8" size={4}   speed={0.12} intensity={1.0} />
        <GlowOrb position={[-2, -5, -20]}  color="#5eead4" size={3.5} speed={0.22} intensity={0.8} />
        <GlowOrb position={[4, 3, -26]}    color="#00ff88" size={2.5} speed={0.28} intensity={0.6} />
        <GlowOrb position={[-8, -1, -30]}  color="#2dd4a8" size={2}   speed={0.15} intensity={0.5} />
      </Suspense>
    </Canvas>
  </div>
));

SceneBackground.displayName = 'SceneBackground';
export default SceneBackground;
