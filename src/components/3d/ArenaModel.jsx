import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';

// Main arena structure
function ArenaStructure() {
  const groupRef = useRef();
  const ringRef = useRef();
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x += 0.01;
      ringRef.current.rotation.z += 0.005;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main arena ring */}
      <mesh position={[0, 0, 0]}>
        <torusGeometry args={[4, 0.8, 16, 100]} />
        <meshStandardMaterial 
          color="#00ffff"
          emissive="#001122"
          roughness={0.1}
          metalness={0.9}
          envMapIntensity={1}
        />
      </mesh>
      
      {/* Inner energy ring */}
      <mesh ref={ringRef} position={[0, 0, 0]}>
        <torusGeometry args={[2.5, 0.2, 8, 50]} />
        <meshStandardMaterial 
          color="#ff00ff"
          emissive="#220011"
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.8}
        />
      </mesh>
      
      {/* Outer support rings */}
      {[...Array(3)].map((_, i) => (
        <mesh key={i} position={[0, 0, 0]} rotation={[0, (i * Math.PI) / 3, 0]}>
          <torusGeometry args={[6 + i * 0.5, 0.1, 8, 32]} />
          <meshStandardMaterial 
            color="#0088ff"
            emissive="#001144"
            roughness={0.3}
            metalness={0.7}
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}
      
      {/* Central energy core */}
      <Float speed={2} rotationIntensity={1} floatIntensity={0.5}>
        <Sphere args={[0.8, 32, 32]} position={[0, 0, 0]}>
          <MeshDistortMaterial
            color="#ffffff"
            emissive="#4400ff"
            roughness={0}
            metalness={1}
            distort={0.3}
            speed={2}
            transparent
            opacity={0.9}
          />
        </Sphere>
      </Float>
    </group>
  );
}

// Holographic platforms around the arena
function HolographicPlatforms() {
  const platforms = useMemo(() => {
    const positions = [];
    const count = 8;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 10;
      positions.push([
        Math.cos(angle) * radius,
        Math.sin(i * 0.5) * 2,
        Math.sin(angle) * radius
      ]);
    }
    return positions;
  }, []);

  return (
    <group>
      {platforms.map((position, i) => (
        <Float key={i} speed={1 + i * 0.1} rotationIntensity={0.2} floatIntensity={0.3}>
          <mesh position={position}>
            <cylinderGeometry args={[1.5, 1.5, 0.2, 8]} />
            <meshStandardMaterial 
              color="#00ffaa"
              emissive="#002211"
              roughness={0.2}
              metalness={0.8}
              transparent
              opacity={0.7}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

// Energy beams connecting platforms
function EnergyBeams() {
  const beamRef = useRef();
  
  useFrame((state) => {
    if (beamRef.current) {
      beamRef.current.rotation.y += 0.02;
    }
  });

  const beamGeometry = useMemo(() => {
    const geometry = new THREE.CylinderGeometry(0.05, 0.05, 20, 8);
    return geometry;
  }, []);

  return (
    <group ref={beamRef}>
      {[...Array(4)].map((_, i) => (
        <mesh 
          key={i} 
          position={[0, 0, 0]} 
          rotation={[Math.PI / 2, 0, (i * Math.PI) / 2]}
          geometry={beamGeometry}
        >
          <meshStandardMaterial 
            color="#ffff00"
            emissive="#444400"
            roughness={0}
            metalness={1}
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}
    </group>
  );
}

// Floating data nodes
function DataNodes() {
  const nodesRef = useRef();
  
  useFrame((state) => {
    if (nodesRef.current) {
      nodesRef.current.children.forEach((child, i) => {
        child.position.y = Math.sin(state.clock.elapsedTime + i) * 0.5;
        child.rotation.x += 0.01;
        child.rotation.y += 0.02;
      });
    }
  });

  const nodePositions = useMemo(() => {
    const positions = [];
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const radius = 15 + Math.random() * 5;
      const height = (Math.random() - 0.5) * 10;
      positions.push([
        Math.cos(angle) * radius,
        height,
        Math.sin(angle) * radius
      ]);
    }
    return positions;
  }, []);

  return (
    <group ref={nodesRef}>
      {nodePositions.map((position, i) => (
        <mesh key={i} position={position}>
          <octahedronGeometry args={[0.3, 0]} />
          <meshStandardMaterial 
            color={`hsl(${180 + i * 15}, 80%, 60%)`}
            emissive={`hsl(${180 + i * 15}, 80%, 20%)`}
            roughness={0.1}
            metalness={0.9}
          />
        </mesh>
      ))}
    </group>
  );
}

// Main arena model component
export default function ArenaModel() {
  return (
    <group>
      <ArenaStructure />
      <HolographicPlatforms />
      <EnergyBeams />
      <DataNodes />
    </group>
  );
}
