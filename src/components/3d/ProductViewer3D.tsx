'use client';

import React, { Suspense } from 'react';
import { Canvas, useLoader } from '@react-three/fiber';
import { OrbitControls, Stage, PerspectiveCamera, Float, useTexture, Center } from '@react-three/drei';
import * as THREE from 'three';

interface ProductViewer3DProps {
  imageUrl?: string;
  autoRotate?: boolean;
}

function Loading() {
  return (
    <mesh>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color="#0077be" wireframe />
    </mesh>
  );
}

// Dynamically creates a 3D Box with the product image as a texture
function TexturedProduct({ imageUrl }: { imageUrl: string }) {
  // Fallback to a plain box if no image is provided
  const texture = useTexture(imageUrl || '/images/products/placeholder.jpg');
  
  return (
    <Center top>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh castShadow receiveShadow>
          {/* A wide, thin box typical of electronic appliance packaging or the unit itself */}
          <boxGeometry args={[4, 1.5, 0.8]} />
          
          {/* Front face gets the image, others get a sleek metallic finish */}
          <meshStandardMaterial attach="material-0" color="#222" metalness={0.8} roughness={0.2} /> {/* Right */}
          <meshStandardMaterial attach="material-1" color="#222" metalness={0.8} roughness={0.2} /> {/* Left */}
          <meshStandardMaterial attach="material-2" color="#222" metalness={0.8} roughness={0.2} /> {/* Top */}
          <meshStandardMaterial attach="material-3" color="#222" metalness={0.8} roughness={0.2} /> {/* Bottom */}
          <meshStandardMaterial attach="material-4" map={texture} /> {/* Front */}
          <meshStandardMaterial attach="material-5" color="#111" metalness={0.8} roughness={0.2} /> {/* Back */}
        </mesh>

        {/* Subtle Glow Effect behind the product */}
        <mesh position={[0, 0, -0.4]} scale={[1.1, 1.1, 1]}>
          <planeGeometry args={[4, 1.5]} />
          <meshBasicMaterial color="#0077be" transparent opacity={0.1} side={THREE.DoubleSide} />
        </mesh>
      </Float>
    </Center>
  );
}

export default function ProductViewer3D({ imageUrl, autoRotate = true }: ProductViewer3DProps) {
  return (
    <div style={{ width: '100%', height: '100%', minHeight: '400px', cursor: 'grab' }}>
      <Canvas shadows dpr={[1, 2]}>
        <Suspense fallback={<Loading />}>
          <Stage environment="city" intensity={0.5} shadows="contact">
            <TexturedProduct imageUrl={imageUrl || '/images/products/ac-image.jpg'} />
          </Stage>
          <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
          <OrbitControls 
            enablePan={false} 
            enableZoom={true} 
            autoRotate={autoRotate}
            autoRotateSpeed={2}
            maxPolarAngle={Math.PI / 1.5}
            minPolarAngle={Math.PI / 4}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
