import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Float, Text, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

// Holographic panel component
function HolographicPanel({ position, rotation = [0, 0, 0], children, title, color = "#00ffff" }) {
  const panelRef = useRef();
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    if (panelRef.current) {
      panelRef.current.material.emissiveIntensity = hovered ? 0.3 : 0.1;
      panelRef.current.scale.setScalar(hovered ? 1.05 : 1);
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.2}>
      <group position={position} rotation={rotation}>
        {/* Panel background */}
        <RoundedBox
          ref={panelRef}
          args={[4, 3, 0.1]}
          radius={0.1}
          smoothness={4}
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
        >
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.1}
            transparent
            opacity={0.2}
            roughness={0.1}
            metalness={0.9}
          />
        </RoundedBox>
        
        {/* Panel border */}
        <mesh position={[0, 0, 0.06]}>
          <ringGeometry args={[1.8, 2, 32]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.5}
            transparent
            opacity={0.8}
          />
        </mesh>
        
        {/* Title text */}
        <Text
          position={[0, 1, 0.1]}
          fontSize={0.3}
          color={color}
          anchorX="center"
          anchorY="middle"
          font="/fonts/inter-bold.woff"
        >
          {title}
        </Text>
        
        {/* Content */}
        <Html
          position={[0, -0.2, 0.1]}
          transform
          occlude
          distanceFactor={8}
        >
          <div className="w-80 h-60 p-4 text-white text-center">
            {children}
          </div>
        </Html>
      </group>
    </Float>
  );
}

// Statistics display component
function StatsDisplay({ position, stat, value, description, color }) {
  const [hovered, setHovered] = useState(false);
  
  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
      <group 
        position={position}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        {/* Stat container */}
        <mesh>
          <cylinderGeometry args={[1.5, 1.5, 0.3, 8]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={hovered ? 0.3 : 0.1}
            transparent
            opacity={0.3}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
        
        {/* Stat value */}
        <Text
          position={[0, 0.5, 0.2]}
          fontSize={0.4}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          font="/fonts/inter-bold.woff"
        >
          {value}
        </Text>
        
        {/* Stat label */}
        <Text
          position={[0, 0, 0.2]}
          fontSize={0.2}
          color={color}
          anchorX="center"
          anchorY="middle"
          font="/fonts/inter-regular.woff"
        >
          {stat}
        </Text>
        
        {/* Description */}
        <Text
          position={[0, -0.4, 0.2]}
          fontSize={0.15}
          color="#cccccc"
          anchorX="center"
          anchorY="middle"
          font="/fonts/inter-regular.woff"
          maxWidth={3}
        >
          {description}
        </Text>
        
        {/* Glow effect */}
        <mesh position={[0, 0, -0.1]}>
          <cylinderGeometry args={[2, 2, 0.1, 16]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.2}
            transparent
            opacity={0.1}
          />
        </mesh>
      </group>
    </Float>
  );
}

// Feature showcase component
function FeatureOrb({ position, feature, icon, color }) {
  const orbRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  
  useFrame((state) => {
    if (orbRef.current) {
      orbRef.current.rotation.x += 0.01;
      orbRef.current.rotation.y += 0.02;
      orbRef.current.scale.setScalar(hovered ? 1.2 : clicked ? 1.5 : 1);
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.4}>
      <group 
        position={position}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onClick={() => setClicked(!clicked)}
      >
        {/* Main orb */}
        <mesh ref={orbRef}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={hovered ? 0.4 : 0.2}
            transparent
            opacity={0.8}
            roughness={0.1}
            metalness={0.9}
          />
        </mesh>
        
        {/* Feature icon */}
        <Text
          position={[0, 0, 1.2]}
          fontSize={0.5}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          font="/fonts/inter-bold.woff"
        >
          {icon}
        </Text>
        
        {/* Feature name */}
        <Text
          position={[0, -2, 0]}
          fontSize={0.25}
          color={color}
          anchorX="center"
          anchorY="middle"
          font="/fonts/inter-bold.woff"
        >
          {feature}
        </Text>
        
        {/* Orbital rings */}
        {[...Array(3)].map((_, i) => (
          <mesh key={i} rotation={[Math.PI / 2, 0, i * Math.PI / 3]}>
            <torusGeometry args={[1.5 + i * 0.3, 0.02, 8, 32]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.3}
              transparent
              opacity={0.6}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

// Navigation menu component
function NavigationMenu({ position }) {
  const menuItems = [
    { name: "Home", color: "#00ffff" },
    { name: "About", color: "#ff00ff" },
    { name: "Tokenomics", color: "#ffff00" },
    { name: "Community", color: "#00ff00" },
    { name: "Roadmap", color: "#ff8800" }
  ];

  return (
    <Float speed={1} rotationIntensity={0.1} floatIntensity={0.1}>
      <group position={position}>
        {menuItems.map((item, i) => {
          const angle = (i / menuItems.length) * Math.PI * 2;
          const radius = 3;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          
          return (
            <group key={item.name} position={[x, 0, z]}>
              <mesh>
                <boxGeometry args={[1, 0.5, 0.1]} />
                <meshStandardMaterial
                  color={item.color}
                  emissive={item.color}
                  emissiveIntensity={0.2}
                  transparent
                  opacity={0.7}
                />
              </mesh>
              
              <Text
                position={[0, 0, 0.1]}
                fontSize={0.15}
                color="#ffffff"
                anchorX="center"
                anchorY="middle"
                font="/fonts/inter-bold.woff"
              >
                {item.name}
              </Text>
            </group>
          );
        })}
      </group>
    </Float>
  );
}

// Main interactive UI component
export default function InteractiveUI() {
  return (
    <group>
      {/* Statistics displays */}
      <StatsDisplay
        position={[-8, 3, 2]}
        stat="Active Players"
        value="125K"
        description="Competitive gamers worldwide"
        color="#00ffff"
      />
      
      <StatsDisplay
        position={[8, 3, 2]}
        stat="Total Rewards"
        value="$15.0M"
        description="Distributed to players"
        color="#ff00ff"
      />
      
      <StatsDisplay
        position={[0, -4, 8]}
        stat="Tournaments"
        value="3K"
        description="Decentralized competitions"
        color="#00ff00"
      />
      
      <StatsDisplay
        position={[-6, -2, -5]}
        stat="Communities"
        value="850"
        description="Connected ecosystems"
        color="#ffff00"
      />
      
      {/* Feature orbs */}
      <FeatureOrb
        position={[-10, 0, -8]}
        feature="AI Matchmaking"
        icon="🤖"
        color="#00ffff"
      />
      
      <FeatureOrb
        position={[10, 0, -8]}
        feature="Blockchain Security"
        icon="🔒"
        color="#ff00ff"
      />
      
      <FeatureOrb
        position={[0, 6, -10]}
        feature="Play-to-Earn"
        icon="💰"
        color="#00ff00"
      />
      
      <FeatureOrb
        position={[0, -6, -10]}
        feature="DAO Governance"
        icon="🏛️"
        color="#ffff00"
      />
      
      {/* Navigation menu */}
      <NavigationMenu position={[0, 8, 0]} />
      
      {/* Information panels */}
      <HolographicPanel
        position={[-12, 0, 5]}
        rotation={[0, Math.PI / 4, 0]}
        title="Gaming Revolution"
        color="#00ffff"
      >
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-cyan-400">Join the Future</h3>
          <p className="text-sm">Experience next-generation gaming with blockchain technology, AI-powered matchmaking, and true ownership of digital assets.</p>
          <button className="bg-cyan-500 text-black px-4 py-2 rounded font-bold hover:bg-cyan-400 transition-colors">
            Get Started
          </button>
        </div>
      </HolographicPanel>
      
      <HolographicPanel
        position={[12, 0, 5]}
        rotation={[0, -Math.PI / 4, 0]}
        title="Community Hub"
        color="#ff00ff"
      >
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-purple-400">Connect & Compete</h3>
          <p className="text-sm">Join thousands of gamers in tournaments, earn rewards, and participate in governance decisions that shape the platform.</p>
          <button className="bg-purple-500 text-white px-4 py-2 rounded font-bold hover:bg-purple-400 transition-colors">
            Join Community
          </button>
        </div>
      </HolographicPanel>
    </group>
  );
}
