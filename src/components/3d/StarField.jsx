import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Premium multi-layer particle field with shooting stars.
 * Layer 1: Far background dust (small, dim, slow rotation)
 * Layer 2: Mid-field particles (larger, brighter mint, faster)
 * Layer 3: Shooting stars that streak across the viewport
 */
const StarField = ({ count = 4500 }) => {
  const farRef = useRef();
  const midRef = useRef();
  const shootRef = useRef();

  const farCount = Math.floor(count * 0.55);
  const midCount = Math.floor(count * 0.35);
  const shootCount = 120;

  const [farPositions] = useMemo(() => {
    const pos = new Float32Array(farCount * 3);
    for (let i = 0; i < farCount; i++) {
      const r = 25 + Math.random() * 65;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi) - 18;
    }
    return [pos];
  }, [farCount]);

  const [midPositions] = useMemo(() => {
    const pos = new Float32Array(midCount * 3);
    for (let i = 0; i < midCount; i++) {
      const r = 10 + Math.random() * 35;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi) - 8;
    }
    return [pos];
  }, [midCount]);

  /* Shooting stars — each has a random speed, direction, and reset offset */
  const shootData = useMemo(() => {
    const pos = new Float32Array(shootCount * 3);
    const velocities = [];
    for (let i = 0; i < shootCount; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 80;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 2] = -5 - Math.random() * 30;
      velocities.push({
        vx: (Math.random() - 0.5) * 0.15,
        vy: -0.04 - Math.random() * 0.08,
        vz: (Math.random() - 0.5) * 0.05,
        speed: 0.5 + Math.random() * 1.5,
      });
    }
    return { positions: pos, velocities };
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    /* Rotate far dust slowly */
    if (farRef.current) {
      farRef.current.rotation.y = t * 0.006;
      farRef.current.rotation.x = Math.sin(t * 0.003) * 0.04;
    }

    /* Rotate mid layer faster for parallax */
    if (midRef.current) {
      midRef.current.rotation.y = t * 0.014;
      midRef.current.rotation.x = Math.sin(t * 0.005) * 0.05;
      midRef.current.rotation.z = Math.sin(t * 0.002) * 0.02;
    }

    /* Animate shooting stars */
    if (shootRef.current) {
      const geo = shootRef.current.geometry;
      const posArr = geo.attributes.position.array;
      const { velocities } = shootData;
      for (let i = 0; i < shootCount; i++) {
        const v = velocities[i];
        posArr[i * 3]     += v.vx * v.speed;
        posArr[i * 3 + 1] += v.vy * v.speed;
        posArr[i * 3 + 2] += v.vz * v.speed;

        /* Reset when out of bounds */
        if (posArr[i * 3 + 1] < -40 || Math.abs(posArr[i * 3]) > 50) {
          posArr[i * 3]     = (Math.random() - 0.5) * 80;
          posArr[i * 3 + 1] = 30 + Math.random() * 20;
          posArr[i * 3 + 2] = -5 - Math.random() * 30;
        }
      }
      geo.attributes.position.needsUpdate = true;
    }
  });

  return (
    <>
      {/* Far background dust */}
      <points ref={farRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={farCount} array={farPositions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial
          size={0.1}
          color="#5eead4"
          transparent
          opacity={0.3}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Mid-field particles */}
      <points ref={midRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={midCount} array={midPositions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial
          size={0.15}
          color="#7dffc4"
          transparent
          opacity={0.45}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Shooting / drifting stars */}
      <points ref={shootRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={shootCount} array={shootData.positions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial
          size={0.22}
          color="#00ff88"
          transparent
          opacity={0.7}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </>
  );
};

export default StarField;
