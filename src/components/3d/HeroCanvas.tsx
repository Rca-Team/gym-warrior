import { Canvas } from '@react-three/fiber';
import { Environment, PerspectiveCamera, Stars } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import { Dumbbell, WeightPlate, Kettlebell, InteractiveDumbbell } from './GymObjects';
import * as THREE from 'three';

export function HeroCanvas() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-80 mix-blend-screen overflow-hidden">
      <Canvas dpr={[1, 2]}>
        {/* Adjusted field of view and z-position for better framing on mobile vs desktop */}
        <PerspectiveCamera makeDefault position={[0, 0, typeof window !== 'undefined' && window.innerWidth < 768 ? 13 : 8]} fov={50} />
        <color attach="background" args={['#000000']} />
        
        {/* Lighting */}
        <ambientLight intensity={0.2} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
        <directionalLight position={[-10, -10, -5]} intensity={2} color="#FF6B00" />
        <pointLight position={[0, 0, 0]} intensity={0.5} color="#FF3B30" />

        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />

        <Suspense fallback={null}>
          {/* Main interactive dumbbell, positioned higher on mobile to avoid text intersection */}
          <InteractiveDumbbell position={[typeof window !== 'undefined' && window.innerWidth < 768 ? 0 : 2.5, typeof window !== 'undefined' && window.innerWidth < 768 ? 2 : 0, -1]} rotation={[0.4, 0.2, 0]} scale={typeof window !== 'undefined' && window.innerWidth < 768 ? 1.5 : 2} />
          
          <Dumbbell position={[-3.5, 1.5, -4]} rotation={[-0.4, -0.6, 0]} scale={0.8} />
          <Dumbbell position={[-3, -1.5, -2]} rotation={[0.4, 0.2, 0]} scale={0.6} />
          
          <WeightPlate position={[2.5, 2.5, -3]} rotation={[0.5, 0.5, 0]} scale={1.2} />
          <WeightPlate position={[-4, -1, -5]} rotation={[-0.2, 0.8, 0]} scale={1.8} />
          
          <Kettlebell position={[-1.5, -3.5, -1]} rotation={[0, 0.5, 0]} scale={1.2} />
          <Kettlebell position={[1.5, 3.5, -2]} rotation={[0, -0.4, 0]} scale={0.9} />
          
          {/* Subtle reflections */}
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
