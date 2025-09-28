import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Ambient particle field
function AmbientParticles() {
  const pointsRef = useRef();
  
  const particleCount = 2000;
  const positions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 100;
    }
    return positions;
  }, []);

  const colors = useMemo(() => {
    const colors = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const color = new THREE.Color();
      color.setHSL(0.5 + Math.random() * 0.3, 0.8, 0.5 + Math.random() * 0.3);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    return colors;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.x += 0.0005;
      pointsRef.current.rotation.y += 0.001;
      
      // Animate particle positions
      const positions = pointsRef.current.geometry.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3 + 1] += Math.sin(state.clock.elapsedTime + i * 0.01) * 0.01;
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particleCount}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Energy streams around the arena
function EnergyStreams() {
  const streamRef = useRef();
  
  const streamCount = 500;
  const positions = useMemo(() => {
    const positions = new Float32Array(streamCount * 3);
    for (let i = 0; i < streamCount; i++) {
      const angle = (i / streamCount) * Math.PI * 4;
      const radius = 8 + Math.sin(i * 0.1) * 2;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (i / streamCount) * 20 - 10;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (streamRef.current) {
      const positions = streamRef.current.geometry.attributes.position.array;
      for (let i = 0; i < streamCount; i++) {
        positions[i * 3 + 1] += 0.1;
        if (positions[i * 3 + 1] > 10) {
          positions[i * 3 + 1] = -10;
        }
      }
      streamRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={streamRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={streamCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.2}
        color="#00ffff"
        transparent
        opacity={0.9}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Data flow visualization
function DataFlow() {
  const dataRef = useRef();
  
  const dataCount = 300;
  const positions = useMemo(() => {
    const positions = new Float32Array(dataCount * 3);
    for (let i = 0; i < dataCount; i++) {
      const t = i / dataCount;
      const angle = t * Math.PI * 8;
      const radius = 12 + Math.sin(t * Math.PI * 4) * 3;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(t * Math.PI * 6) * 5;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return positions;
  }, []);

  const colors = useMemo(() => {
    const colors = new Float32Array(dataCount * 3);
    for (let i = 0; i < dataCount; i++) {
      const hue = (i / dataCount) * 0.3 + 0.4; // Blue to cyan range
      const color = new THREE.Color().setHSL(hue, 1, 0.6);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    return colors;
  }, []);

  useFrame((state) => {
    if (dataRef.current) {
      dataRef.current.rotation.y += 0.01;
      
      // Animate colors
      const colors = dataRef.current.geometry.attributes.color.array;
      for (let i = 0; i < dataCount; i++) {
        const hue = ((i / dataCount) * 0.3 + 0.4 + state.clock.elapsedTime * 0.1) % 1;
        const color = new THREE.Color().setHSL(hue, 1, 0.6);
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
      }
      dataRef.current.geometry.attributes.color.needsUpdate = true;
    }
  });

  return (
    <points ref={dataRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={dataCount}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={dataCount}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.25}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Quantum field effect
function QuantumField() {
  const quantumRef = useRef();
  
  const fieldCount = 1000;
  const positions = useMemo(() => {
    const positions = new Float32Array(fieldCount * 3);
    for (let i = 0; i < fieldCount; i++) {
      // Create a quantum field pattern
      const phi = Math.acos(1 - 2 * Math.random());
      const theta = 2 * Math.PI * Math.random();
      const radius = 25 + Math.random() * 15;
      
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (quantumRef.current) {
      const positions = quantumRef.current.geometry.attributes.position.array;
      for (let i = 0; i < fieldCount; i++) {
        const time = state.clock.elapsedTime;
        const scale = 1 + Math.sin(time + i * 0.01) * 0.1;
        positions[i * 3] *= scale;
        positions[i * 3 + 1] *= scale;
        positions[i * 3 + 2] *= scale;
      }
      quantumRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={quantumRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={fieldCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        color="#ff00ff"
        transparent
        opacity={0.3}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Main particle system component
export default function ParticleSystem() {
  return (
    <group>
      <AmbientParticles />
      <EnergyStreams />
      <DataFlow />
      <QuantumField />
    </group>
  );
}
