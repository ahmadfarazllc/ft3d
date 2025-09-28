import React, { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { 
  OrbitControls, 
  Environment, 
  Stars, 
  Html,
  useProgress,
  PerspectiveCamera
} from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';

// Import our custom components
import ArenaModel from './3d/ArenaModel';
import ParticleSystem from './3d/ParticleSystem';
import InteractiveUI from './3d/InteractiveUI';
import GSAPController from './animations/GSAPController';
import {
  AnimatedContainer,
  StaggeredText,
  AnimatedButton,
  AnimatedNavigation,
  AnimatedCounter,
  AnimatedCard,
  FloatingElement,
  LoadingAnimation,
  ParticleBurst
} from './animations/FramerMotionUI';

// Enhanced loading component with Framer Motion
function EnhancedLoader() {
  const { progress } = useProgress();
  
  return (
    <Html center>
      <LoadingAnimation progress={progress} />
    </Html>
  );
}

// Camera controller component
function CameraController() {
  const cameraRef = useRef();
  
  return (
    <PerspectiveCamera
      ref={cameraRef}
      makeDefault
      position={[0, 8, 15]}
      fov={75}
      near={0.1}
      far={1000}
    />
  );
}

// Enhanced lighting setup
function EnhancedLightingRig() {
  return (
    <>
      <ambientLight intensity={0.3} color="#4a90e2" />
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={1.5}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />
      <pointLight 
        position={[-15, 5, -10]} 
        color="#ff00ff" 
        intensity={0.8}
        distance={30}
      />
      <pointLight 
        position={[15, 5, -10]} 
        color="#00ffff" 
        intensity={0.8}
        distance={30}
      />
      <pointLight 
        position={[0, -10, 10]} 
        color="#ffff00" 
        intensity={0.6}
        distance={25}
      />
      <directionalLight
        position={[-10, 0, -10]}
        intensity={0.5}
        color="#00ffff"
      />
    </>
  );
}

// Main enhanced 3D Scene component
export default function EnhancedScene3D() {
  const arenaRef = useRef();
  const particleRefs = useRef([]);
  const [showParticleBurst, setShowParticleBurst] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  
  // Navigation items
  const navItems = ['Home', 'About', 'Tokenomics', 'Community', 'Creator Studio'];
  
  // Handle button clicks
  const handleJoinRevolution = () => {
    setShowParticleBurst(true);
    setTimeout(() => setShowParticleBurst(false), 100);
  };
  
  useEffect(() => {
    // Simulate loading completion
    const timer = setTimeout(() => setIsLoaded(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full h-screen bg-black relative overflow-hidden">
      <Canvas
        shadows
        gl={{ 
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
          shadowMap: true,
          shadowMapType: THREE.PCFSoftShadowMap
        }}
        dpr={[1, 2]}
      >
        <Suspense fallback={<EnhancedLoader />}>
          <CameraController />
          <EnhancedLightingRig />
          
          <Stars 
            radius={150} 
            depth={80} 
            count={8000} 
            factor={6} 
            saturation={0.2} 
            fade 
            speed={0.5}
          />
          <Environment preset="night" />
          
          {/* 3D Content with refs for GSAP */}
          <group ref={arenaRef}>
            <ArenaModel />
          </group>
          <ParticleSystem />
          <InteractiveUI />
          
          {/* GSAP Animation Controller */}
          <GSAPController 
            arenaRef={arenaRef}
            particleRefs={particleRefs.current}
            enableCameraAnimation={false}
          />
          
          <OrbitControls 
            enablePan={false}
            enableZoom={true}
            enableRotate={true}
            minDistance={8}
            maxDistance={30}
            minPolarAngle={Math.PI / 6}
            maxPolarAngle={Math.PI - Math.PI / 6}
            autoRotate={false}
            autoRotateSpeed={0.5}
            dampingFactor={0.05}
            enableDamping={true}
          />
          
          <EffectComposer>
            <Bloom 
              intensity={0.8}
              luminanceThreshold={0.8}
              luminanceSmoothing={0.9}
              height={300}
            />
            <ChromaticAberration 
              offset={[0.002, 0.002]}
            />
            <Vignette
              eskil={false}
              offset={0.1}
              darkness={0.5}
            />
          </EffectComposer>
        </Suspense>
      </Canvas>
      
      {/* Enhanced 2D UI Overlay with Framer Motion */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-10">
        {/* Animated Header */}
        <AnimatedContainer className="flex items-center justify-between p-6 pointer-events-auto">
          <div className="text-white">
            <StaggeredText 
              text="FortisArena"
              className="text-5xl font-bold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent neon-text"
            />
            <StaggeredText 
              text="The Future of Decentralized Gaming"
              className="text-lg opacity-75 mt-2"
              delay={0.5}
            />
          </div>
          
          <AnimatedNavigation items={navItems} />
        </AnimatedContainer>
        
        {/* Enhanced Hero Content */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-auto">
          <StaggeredText 
            text="Enter the Arena"
            className="text-4xl md:text-6xl font-bold text-white mb-4"
            delay={1}
          />
          <StaggeredText 
            text="Play on your terms. Earn real rewards. Govern the future."
            className="text-xl text-gray-300 mb-8 max-w-2xl"
            delay={1.5}
          />
          
          <div className="flex gap-4 justify-center relative">
            <AnimatedButton 
              variant="primary"
              onClick={handleJoinRevolution}
            >
              Join Revolution
            </AnimatedButton>
            <AnimatedButton variant="secondary">
              Live Tournaments
            </AnimatedButton>
            
            <ParticleBurst trigger={showParticleBurst} />
          </div>
        </div>
        
        {/* Animated Stats Panel */}
        <div className="absolute right-6 top-1/2 transform -translate-y-1/2 pointer-events-auto">
          <AnimatedCard delay={2}>
            <h3 className="text-cyan-400 font-bold mb-4 text-lg">Live Stats</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span>Online Players:</span>
                <AnimatedCounter 
                  value="12847"
                  className="text-green-400 font-bold"
                />
              </div>
              <div className="flex justify-between items-center">
                <span>Active Tournaments:</span>
                <AnimatedCounter 
                  value="23"
                  className="text-yellow-400 font-bold"
                />
              </div>
              <div className="flex justify-between items-center">
                <span>Rewards Pool:</span>
                <AnimatedCounter 
                  value="2300000"
                  suffix="M"
                  className="text-purple-400 font-bold"
                />
              </div>
              <div className="flex justify-between items-center">
                <span>Total Players:</span>
                <AnimatedCounter 
                  value="125000"
                  suffix="K"
                  className="text-cyan-400 font-bold"
                />
              </div>
            </div>
          </AnimatedCard>
        </div>
        
        {/* Floating Feature Cards */}
        <div className="absolute left-6 top-1/2 transform -translate-y-1/2 pointer-events-auto">
          <div className="space-y-4">
            <FloatingElement intensity={0.5} speed={1.2}>
              <AnimatedCard delay={2.5} className="w-64">
                <h4 className="text-cyan-400 font-bold mb-2">🤖 AI Matchmaking</h4>
                <p className="text-sm text-gray-300">
                  Advanced algorithms ensure fair competition based on skill level and performance.
                </p>
              </AnimatedCard>
            </FloatingElement>
            
            <FloatingElement intensity={0.7} speed={0.8}>
              <AnimatedCard delay={3} className="w-64">
                <h4 className="text-purple-400 font-bold mb-2">🔒 Blockchain Security</h4>
                <p className="text-sm text-gray-300">
                  Immutable tournament records and transparent reward distribution.
                </p>
              </AnimatedCard>
            </FloatingElement>
            
            <FloatingElement intensity={0.6} speed={1.5}>
              <AnimatedCard delay={3.5} className="w-64">
                <h4 className="text-green-400 font-bold mb-2">💰 Play-to-Earn</h4>
                <p className="text-sm text-gray-300">
                  Earn $FRT tokens through gameplay and tournament victories.
                </p>
              </AnimatedCard>
            </FloatingElement>
          </div>
        </div>
        
        {/* Enhanced Bottom UI */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 pointer-events-auto">
          <AnimatedContainer className="flex items-center space-x-6 text-white/60 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Live Data • Updated every 5 minutes</span>
            </div>
            <div>|</div>
            <div>Use mouse to explore the 3D environment</div>
            <div>|</div>
            <div>Scroll to zoom • Drag to rotate</div>
          </AnimatedContainer>
        </div>
        
        {/* Performance indicator */}
        <div className="absolute top-6 right-6 pointer-events-auto">
          <AnimatedCard className="text-xs">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>WebGL Active</span>
            </div>
          </AnimatedCard>
        </div>
      </div>
    </div>
  );
}
