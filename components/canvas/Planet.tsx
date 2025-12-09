"use client";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture, Text } from "@react-three/drei";
import { Mesh, Group } from "three";
import { PlanetType } from "@/utils/planetData";

interface PlanetProps {
  planet: PlanetType;
}

export default function Planet({ planet }: PlanetProps) {
  // Use a group to handle the orbit rotation (pivoting around 0,0,0)
  const orbitRef = useRef<Group>(null);
  // Use a mesh ref to handle the planet's self-rotation
  const planetRef = useRef<Mesh>(null);

  // Load texture if it exists, otherwise catch error implicitly by R3F handling
  // Note: In a real app, ensure files exist or handle load errors.
  // We use a try-catch pattern visually by utilizing the color prop as fallback
  let texture = null;
  try {
     // If you don't have images yet, comment this line out to avoid console warnings
     // texture = useTexture(planet.texture || ""); 
  } catch (e) {
     console.warn("Texture not found", planet.name);
  }

  // Random starting position for orbit so they aren't all aligned
  const initialAngle = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state, delta) => {
    // 1. Orbit Rotation
    if (orbitRef.current) {
        orbitRef.current.rotation.y += planet.speed * 0.01;
    }
    // 2. Self Rotation
    if (planetRef.current) {
        planetRef.current.rotation.y += planet.rotationSpeed;
    }
  });

  return (
    <group ref={orbitRef} rotation={[0, initialAngle, 0]}>
      <group position={[planet.distance, 0, 0]}>
        {/* The Planet Sphere */}
        <mesh ref={planetRef}>
          <sphereGeometry args={[planet.size, 32, 32]} />
          <meshStandardMaterial 
            color={planet.color} 
            map={texture} 
            metalness={0.4}
            roughness={0.7}
          />
        </mesh>
        
        {/* Label above the planet */}
        <Text
          position={[0, planet.size + 0.5, 0]}
          fontSize={0.5}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          {planet.name}
        </Text>
      </group>
    </group>
  );
}