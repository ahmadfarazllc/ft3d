import React, { Suspense, useRef } from 'react';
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

// Import our custom 3D components
import ArenaModel from './3d/ArenaModel';
import ParticleSystem from './3d/ParticleSystem';
import InteractiveUI from './3d/InteractiveUI';

// Enhanced loading component
function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center justify-center text-white">
        <div className="relative">
          <div className="w-32 h-32 border-4 border-cyan-500/30 rounded-full"></div>
          <div 
            className="absolute top-0 left-0 w-32 h-32 border-4 border-t-cyan-500 border-r-purple-500 border-b-transparent border-l-transparent rounded-full animate-spin"
            style={{ animationDuration: '2s' }}
          ></div>
          <div 
            className="absolute top-2 left-2 w-28 h-28 border-2 border-t-transparent border-r-transparent border-b-cyan-400 border-l-purple-400 rounded-full animate-spin"
            style={{ animationDuration: '1.5s', animationDirection: 'reverse' }}
          ></div>
        </div>
        <div className="mt-6 text-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
            Loading Arena
          </div>
          <div className="text-sm opacity-75 mt-2">
            Initializing 3D Environment... {progress.toFixed(0)}%
          </div>
          <div className="w-64 h-2 bg-gray-800 rounded-full mt-4 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-cyan-500 to-purple-600 transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>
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

// Lighting setup
function LightingRig() {
  return (
    <>
      {/* Ambient lighting */}
      <ambientLight intensity={0.3} color="#4a90e2" />
      
      {/* Main directional light */}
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
      
      {/* Accent lights */}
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
      
      {/* Rim lighting */}
      <directionalLight
        position={[-10, 0, -10]}
        intensity={0.5}
        color="#00ffff"
      />
    </>
  );
}

// Main 3D Scene component
export default function Scene3D() {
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
        <Suspense fallback={<Loader />}>
          {/* Camera */}
          <CameraController />
          
          {/* Lighting */}
          <LightingRig />
          
          {/* Environment */}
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
          
          {/* 3D Content */}
          <ArenaModel />
          <ParticleSystem />
          <InteractiveUI />
          
          {/* Controls */}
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
          
          {/* Post-processing effects */}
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
      
      {/* 2D UI Overlay */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-10">
        {/* Header */}
        <div className="flex items-center justify-between p-6 pointer-events-auto">
          <div className="text-white">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent neon-text">
              FortisArena
            </h1>
            <p className="text-lg opacity-75 mt-2">The Future of Decentralized Gaming</p>
          </div>
          
          <nav className="flex space-x-8">
            {['Home', 'About', 'Tokenomics', 'Community', 'Creator Studio'].map((item, i) => (
              <a 
                key={item}
                href="#" 
                className="text-white hover:text-cyan-400 transition-all duration-300 relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </nav>
        </div>
        
        {/* Hero Content */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-auto">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Enter the <span className="bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">Arena</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl">
            Play on your terms. Earn real rewards. Govern the future.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="gaming-gradient text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition-all duration-300 gaming-glow">
              Join Revolution
            </button>
            <button className="border-2 border-cyan-500 text-cyan-400 px-8 py-4 rounded-full font-bold hover:bg-cyan-500 hover:text-black transition-all duration-300">
              Live Tournaments
            </button>
          </div>
        </div>
        
        {/* Bottom UI */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 pointer-events-auto">
          <div className="flex items-center space-x-6 text-white/60 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Live Data • Updated every 5 minutes</span>
            </div>
            <div>|</div>
            <div>Use mouse to explore the 3D environment</div>
          </div>
        </div>
        
        {/* Side panels */}
        <div className="absolute right-6 top-1/2 transform -translate-y-1/2 pointer-events-auto">
          <div className="space-y-4">
            <div className="holographic p-4 rounded-lg">
              <h3 className="text-cyan-400 font-bold mb-2">Quick Stats</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Online Players:</span>
                  <span className="text-green-400">12,847</span>
                </div>
                <div className="flex justify-between">
                  <span>Active Tournaments:</span>
                  <span className="text-yellow-400">23</span>
                </div>
                <div className="flex justify-between">
                  <span>Rewards Pool:</span>
                  <span className="text-purple-400">$2.3M</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
