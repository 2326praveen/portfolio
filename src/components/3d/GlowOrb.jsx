import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Premium volumetric glow orb with inner core + outer halo.
 * Creates real depth with layered transparency and animated light.
 */
const GlowOrb = ({ position = [0, 0, -6], color = '#00ff88', size = 2.5, speed = 0.3, intensity = 1.2 }) => {
  const groupRef = useRef();
  const lightRef = useRef();
  const coreRef = useRef();
  const haloRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(t * speed) * 0.6;
      groupRef.current.position.x = position[0] + Math.sin(t * speed * 0.6) * 0.35;
    }
    if (coreRef.current) {
      const s = 1 + Math.sin(t * speed * 1.8) * 0.12;
      coreRef.current.scale.setScalar(s);
    }
    if (haloRef.current) {
      haloRef.current.material.opacity = 0.025 + Math.sin(t * speed * 1.2) * 0.015;
    }
    if (lightRef.current) {
      lightRef.current.intensity = intensity + Math.sin(t * speed * 2) * 0.5;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Point light for real illumination */}
      <pointLight ref={lightRef} color={color} intensity={intensity} distance={35} decay={2} />

      {/* Inner bright core */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[size * 0.15, 24, 24]} />
        <meshBasicMaterial color={color} transparent opacity={0.3} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      {/* Mid glow layer */}
      <mesh>
        <sphereGeometry args={[size * 0.5, 32, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.06} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      {/* Outer halo */}
      <mesh ref={haloRef}>
        <sphereGeometry args={[size, 32, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.03} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
};

export default GlowOrb;
