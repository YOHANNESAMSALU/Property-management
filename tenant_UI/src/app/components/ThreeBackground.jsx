'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function GridRoom() {
  const groupRef = useRef(null);
  const linesRef = useRef(null);

  const gridLines = useMemo(() => {
    const lines = [];
    const spacing = 3.5;
    const wallLength = 140;
    const halfWidth = 35;
    const halfHeight = 28;

    // LEFT WALL
    for (let i = -25; i <= 25; i++) {
      const y = i * spacing;
      const points = [new THREE.Vector3(-halfWidth, y, -wallLength), new THREE.Vector3(-halfWidth, y, wallLength)];
      lines.push(
        <line key={`left-v-${i}`} geometry={new THREE.BufferGeometry().setFromPoints(points)}>
          <lineBasicMaterial color="#ffffff" transparent opacity={0.85} />
        </line>
      );
    }

    // RIGHT WALL
    for (let i = -25; i <= 25; i++) {
      const y = i * spacing;
      const points = [new THREE.Vector3(halfWidth, y, -wallLength), new THREE.Vector3(halfWidth, y, wallLength)];
      lines.push(
        <line key={`right-v-${i}`} geometry={new THREE.BufferGeometry().setFromPoints(points)}>
          <lineBasicMaterial color="#ffffff" transparent opacity={0.85} />
        </line>
      );
    }

    // FLOOR
    for (let i = -30; i <= 30; i++) {
      const x = i * spacing;
      const points = [new THREE.Vector3(x, -halfHeight, -wallLength), new THREE.Vector3(x, -halfHeight, wallLength)];
      lines.push(
        <line key={`floor-${i}`} geometry={new THREE.BufferGeometry().setFromPoints(points)}>
          <lineBasicMaterial color="#ffffff" transparent opacity={0.8} />
        </line>
      );
    }

    // CEILING
    for (let i = -25; i <= 25; i++) {
      const x = i * spacing;
      const points = [new THREE.Vector3(x, halfHeight, -wallLength), new THREE.Vector3(x, halfHeight, wallLength)];
      lines.push(
        <line key={`ceiling-${i}`} geometry={new THREE.BufferGeometry().setFromPoints(points)}>
          <lineBasicMaterial color="#ffffff" transparent opacity={0.75} />
        </line>
      );
    }

    return lines;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(time * 0.12) * 0.06;
      groupRef.current.rotation.x = Math.sin(time * 0.08) * 0.03;
    }

    // === SMOOTH INFINITE FLOW ===
    if (linesRef.current) {
      linesRef.current.children.forEach((child) => {
        if (child instanceof THREE.Line) {
          // Move forward smoothly
          child.position.z += 0.15;        // ← control speed here (higher = faster)

          // Smooth reset instead of hard jump
          if (child.position.z > 65) {
            child.position.z -= 220;       // Move it back by a large distance smoothly
          }
        }
      });
    }

    // Gentle camera breathing
    state.camera.position.y = Math.sin(time * 0.5) * 1.2;
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={groupRef}>
      <group ref={linesRef}>
        {gridLines}
      </group>

      <fog attach="fog" args={['#000000', 25, 170]} />
    </group>
  );
}

export default function ThreeBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-zinc-700 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 48], fov: 52 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <GridRoom />
      </Canvas>
    </div>
  );
}