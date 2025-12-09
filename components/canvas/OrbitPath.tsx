"use client";
import { Ring } from "@react-three/drei";
import { DoubleSide } from "three";

interface OrbitPathProps {
  radius: number;
}

export default function OrbitPath({ radius }: OrbitPathProps) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[radius - 0.05, radius + 0.05, 64]} />
      <meshBasicMaterial color="#ffffff" side={DoubleSide} opacity={0.1} transparent />
    </mesh>
  );
}