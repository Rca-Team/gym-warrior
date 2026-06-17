import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const darkMetalMaterial = new THREE.MeshStandardMaterial({
  color: '#1a1a1a',
  roughness: 0.2,
  metalness: 0.8,
});

const orangeMetalMaterial = new THREE.MeshStandardMaterial({
  color: '#FF6B00',
  roughness: 0.3,
  metalness: 0.6,
});

import gsap from 'gsap';
import { useEffect } from 'react';

export function InteractiveDumbbell(props: any) {
  const group = useRef<THREE.Group>(null);
  const floatRef = useRef<THREE.Group>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!group.current) return;
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      
      gsap.to(group.current.rotation, {
        x: y * 0.5,
        y: x * 0.5,
        duration: 1.5,
        ease: 'power3.out',
      });
      
      gsap.to(group.current.position, {
        x: x * 1.5,
        y: y * 1.5,
        duration: 2,
        ease: 'power2.out',
      });
    };

    const handleScroll = () => {
      if (!group.current || !floatRef.current) return;
      const scrollY = window.scrollY;
      
      gsap.to(floatRef.current.position, {
        y: -scrollY * 0.005,
        duration: 1,
        ease: 'power2.out',
      });
      
      gsap.to(group.current.rotation, {
        z: scrollY * 0.002,
        duration: 1,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // continuous slow rotation around y-axis
  useFrame(() => {
     if(group.current && props.autoRotate !== false) {
        // We can let GSAP handle interaction, but add a base rotation
        // Actually, mixing useFrame direct rotation with GSAP can conflict.
        // Let's just rely on GSAP for this interactive one.
     }
  });

  return (
    <group ref={floatRef} {...props}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1} floatingRange={[-0.1, 0.1]}>
        <group ref={group}>
          {/* Handle */}
          <mesh material={darkMetalMaterial} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.08, 0.08, 1.2, 32]} />
          </mesh>
          
          {/* Left Weights */}
          <mesh material={darkMetalMaterial} position={[-0.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.3, 0.3, 0.15, 32]} />
          </mesh>
          <mesh material={darkMetalMaterial} position={[-0.55, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.35, 0.35, 0.15, 32]} />
          </mesh>
          <mesh material={orangeMetalMaterial} position={[-0.65, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.36, 0.36, 0.05, 32]} />
          </mesh>

          {/* Right Weights */}
          <mesh material={darkMetalMaterial} position={[0.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.3, 0.3, 0.15, 32]} />
          </mesh>
          <mesh material={darkMetalMaterial} position={[0.55, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.35, 0.35, 0.15, 32]} />
          </mesh>
          <mesh material={orangeMetalMaterial} position={[0.65, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.36, 0.36, 0.05, 32]} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

export function Dumbbell(props: any) {
  const group = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (group.current && !props.fixed) {
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
      group.current.rotation.y += 0.01;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2} floatingRange={[-0.1, 0.1]}>
      <group ref={group} {...props}>
        {/* Handle */}
        <mesh material={darkMetalMaterial} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.08, 0.08, 1.2, 32]} />
        </mesh>
        
        {/* Left Weights */}
        <mesh material={darkMetalMaterial} position={[-0.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.3, 0.3, 0.15, 32]} />
        </mesh>
        <mesh material={darkMetalMaterial} position={[-0.55, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.35, 0.35, 0.15, 32]} />
        </mesh>
        <mesh material={orangeMetalMaterial} position={[-0.65, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.36, 0.36, 0.05, 32]} />
        </mesh>

        {/* Right Weights */}
        <mesh material={darkMetalMaterial} position={[0.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.3, 0.3, 0.15, 32]} />
        </mesh>
        <mesh material={darkMetalMaterial} position={[0.55, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.35, 0.35, 0.15, 32]} />
        </mesh>
        <mesh material={orangeMetalMaterial} position={[0.65, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.36, 0.36, 0.05, 32]} />
        </mesh>
      </group>
    </Float>
  );
}

export function WeightPlate(props: any) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current && !props.fixed) {
      group.current.rotation.z += 0.005;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1} floatingRange={[-0.1, 0.1]}>
      <group ref={group} {...props}>
        <mesh material={darkMetalMaterial}>
          <torusGeometry args={[0.6, 0.15, 16, 64]} />
        </mesh>
        <mesh material={orangeMetalMaterial} position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.6, 0.6, 0.05, 32]} />
        </mesh>
        {/* Inner hole */}
        <mesh position={[0, 0, 0]}>
           <cylinderGeometry args={[0.1, 0.1, 0.1, 32]} />
           <meshBasicMaterial color="#0A0A0A" />
        </mesh>
      </group>
    </Float>
  );
}

export function Kettlebell(props: any) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current && !props.fixed) {
      group.current.rotation.y += 0.008;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.8} floatIntensity={1.5} floatingRange={[-0.1, 0.1]}>
      <group ref={group} {...props}>
        {/* Body */}
        <mesh material={darkMetalMaterial} position={[0, 0, 0]}>
          <sphereGeometry args={[0.4, 32, 32]} />
        </mesh>
        {/* Handle */}
        <mesh material={darkMetalMaterial} position={[0, 0.45, 0]}>
          <torusGeometry args={[0.25, 0.06, 16, 32, Math.PI]} />
        </mesh>
        {/* Brand Accent */}
        <mesh material={orangeMetalMaterial} position={[0, 0.1, 0.38]} rotation={[Math.PI/2, 0, 0]}>
           <cylinderGeometry args={[0.1, 0.1, 0.05, 32]} />
        </mesh>
      </group>
    </Float>
  );
}
