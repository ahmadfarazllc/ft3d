import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Camera animation controller
export function CameraAnimations({ targetRef }) {
  const { camera } = useThree();
  const timelineRef = useRef();
  
  useEffect(() => {
    if (!camera || !targetRef.current) return;
    
    // Create main camera animation timeline
    const tl = gsap.timeline({ 
      repeat: -1, 
      yoyo: true, 
      duration: 20,
      ease: "power2.inOut"
    });
    
    // Cinematic camera movements
    tl.to(camera.position, {
      duration: 8,
      x: 15,
      y: 10,
      z: 20,
      ease: "power2.inOut"
    })
    .to(camera.position, {
      duration: 6,
      x: -10,
      y: 15,
      z: 25,
      ease: "power2.inOut"
    })
    .to(camera.position, {
      duration: 6,
      x: 0,
      y: 8,
      z: 15,
      ease: "power2.inOut"
    });
    
    // Camera look-at animations
    const lookAtTl = gsap.timeline({ repeat: -1, duration: 15 });
    lookAtTl.to({}, {
      duration: 5,
      onUpdate: function() {
        camera.lookAt(0, 0, 0);
      }
    })
    .to({}, {
      duration: 5,
      onUpdate: function() {
        camera.lookAt(5, 2, 0);
      }
    })
    .to({}, {
      duration: 5,
      onUpdate: function() {
        camera.lookAt(-5, -2, 0);
      }
    });
    
    timelineRef.current = tl;
    
    return () => {
      tl.kill();
      lookAtTl.kill();
    };
  }, [camera, targetRef]);
  
  return null;
}

// Arena entrance animation
export function ArenaEntranceAnimation({ arenaRef }) {
  useEffect(() => {
    if (!arenaRef.current) return;
    
    // Set initial state
    gsap.set(arenaRef.current.scale, { x: 0, y: 0, z: 0 });
    gsap.set(arenaRef.current.rotation, { x: Math.PI, y: Math.PI, z: 0 });
    
    // Entrance animation
    const tl = gsap.timeline({ delay: 1 });
    
    tl.to(arenaRef.current.scale, {
      duration: 3,
      x: 1,
      y: 1,
      z: 1,
      ease: "elastic.out(1, 0.5)"
    })
    .to(arenaRef.current.rotation, {
      duration: 2,
      x: 0,
      y: 0,
      z: 0,
      ease: "power2.out"
    }, "-=2");
    
    return () => tl.kill();
  }, [arenaRef]);
  
  return null;
}

// Particle animation controller
export function ParticleAnimations({ particleRefs }) {
  useEffect(() => {
    if (!particleRefs || particleRefs.length === 0) return;
    
    const timelines = [];
    
    particleRefs.forEach((ref, index) => {
      if (!ref.current) return;
      
      const tl = gsap.timeline({ repeat: -1 });
      
      // Staggered particle animations
      tl.to(ref.current.rotation, {
        duration: 10 + index * 2,
        x: Math.PI * 2,
        y: Math.PI * 2,
        z: Math.PI * 2,
        ease: "none"
      })
      .to(ref.current.position, {
        duration: 8,
        y: "+=5",
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1
      }, 0);
      
      timelines.push(tl);
    });
    
    return () => {
      timelines.forEach(tl => tl.kill());
    };
  }, [particleRefs]);
  
  return null;
}

// UI element animations
export function UIAnimations({ uiElements }) {
  useEffect(() => {
    if (!uiElements || Object.keys(uiElements).length === 0) return;
    
    const timelines = [];
    
    // Animate stats panels
    if (uiElements.stats) {
      uiElements.stats.forEach((statRef, index) => {
        if (!statRef.current) return;
        
        // Initial entrance
        gsap.set(statRef.current.position, { y: -20 });
        gsap.set(statRef.current.scale, { x: 0, y: 0, z: 0 });
        
        const tl = gsap.timeline({ delay: 2 + index * 0.3 });
        
        tl.to(statRef.current.position, {
          duration: 1.5,
          y: 0,
          ease: "back.out(1.7)"
        })
        .to(statRef.current.scale, {
          duration: 1,
          x: 1,
          y: 1,
          z: 1,
          ease: "elastic.out(1, 0.5)"
        }, "-=1");
        
        // Floating animation
        const floatTl = gsap.timeline({ repeat: -1, delay: 3 + index * 0.3 });
        floatTl.to(statRef.current.position, {
          duration: 3 + index * 0.5,
          y: "+=1",
          ease: "power2.inOut",
          yoyo: true,
          repeat: -1
        });
        
        timelines.push(tl, floatTl);
      });
    }
    
    // Animate feature orbs
    if (uiElements.features) {
      uiElements.features.forEach((featureRef, index) => {
        if (!featureRef.current) return;
        
        // Orbital motion
        const orbitTl = gsap.timeline({ repeat: -1 });
        orbitTl.to(featureRef.current.rotation, {
          duration: 15 + index * 3,
          y: Math.PI * 2,
          ease: "none"
        });
        
        // Pulsing effect
        const pulseTl = gsap.timeline({ repeat: -1 });
        pulseTl.to(featureRef.current.scale, {
          duration: 2,
          x: 1.2,
          y: 1.2,
          z: 1.2,
          ease: "power2.inOut",
          yoyo: true,
          repeat: -1
        });
        
        timelines.push(orbitTl, pulseTl);
      });
    }
    
    return () => {
      timelines.forEach(tl => tl.kill());
    };
  }, [uiElements]);
  
  return null;
}

// Interactive hover animations
export function InteractiveAnimations() {
  const { scene, raycaster, camera } = useThree();
  const mouseRef = useRef(new THREE.Vector2());
  const intersectedRef = useRef(null);
  
  useEffect(() => {
    const handleMouseMove = (event) => {
      mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);
  
  useFrame(() => {
    if (!raycaster || !camera || !scene) return;
    
    raycaster.setFromCamera(mouseRef.current, camera);
    const intersects = raycaster.intersectObjects(scene.children, true);
    
    if (intersects.length > 0) {
      const intersected = intersects[0].object;
      
      if (intersectedRef.current !== intersected) {
        // Reset previous object
        if (intersectedRef.current) {
          gsap.to(intersectedRef.current.scale, {
            duration: 0.3,
            x: 1,
            y: 1,
            z: 1,
            ease: "power2.out"
          });
        }
        
        // Animate new object
        intersectedRef.current = intersected;
        gsap.to(intersected.scale, {
          duration: 0.3,
          x: 1.1,
          y: 1.1,
          z: 1.1,
          ease: "power2.out"
        });
      }
    } else {
      if (intersectedRef.current) {
        gsap.to(intersectedRef.current.scale, {
          duration: 0.3,
          x: 1,
          y: 1,
          z: 1,
          ease: "power2.out"
        });
        intersectedRef.current = null;
      }
    }
  });
  
  return null;
}

// Scene transition animations
export function SceneTransitions({ currentScene, targetScene }) {
  const { scene, camera } = useThree();
  
  useEffect(() => {
    if (currentScene === targetScene) return;
    
    // Fade out current scene
    const fadeOutTl = gsap.timeline();
    
    scene.children.forEach((child, index) => {
      if (child.material) {
        fadeOutTl.to(child.material, {
          duration: 1,
          opacity: 0,
          ease: "power2.out"
        }, index * 0.1);
      }
    });
    
    // Camera transition
    fadeOutTl.to(camera.position, {
      duration: 2,
      x: 0,
      y: 50,
      z: 0,
      ease: "power2.inOut"
    }, 0);
    
    // Fade in new scene
    fadeOutTl.call(() => {
      // Switch scene logic here
    }, null, 2);
    
    fadeOutTl.to(camera.position, {
      duration: 2,
      x: 0,
      y: 8,
      z: 15,
      ease: "power2.out"
    });
    
    scene.children.forEach((child, index) => {
      if (child.material) {
        fadeOutTl.to(child.material, {
          duration: 1,
          opacity: 1,
          ease: "power2.in"
        }, 4 + index * 0.1);
      }
    });
    
    return () => fadeOutTl.kill();
  }, [currentScene, targetScene, scene, camera]);
  
  return null;
}

// Main GSAP controller component
export default function GSAPController({ 
  arenaRef, 
  particleRefs = [], 
  uiElements = {},
  enableCameraAnimation = true,
  currentScene = 'main'
}) {
  return (
    <>
      {enableCameraAnimation && <CameraAnimations targetRef={arenaRef} />}
      <ArenaEntranceAnimation arenaRef={arenaRef} />
      <ParticleAnimations particleRefs={particleRefs} />
      <UIAnimations uiElements={uiElements} />
      <InteractiveAnimations />
      <SceneTransitions currentScene={currentScene} targetScene="main" />
    </>
  );
}
