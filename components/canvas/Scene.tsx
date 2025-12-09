"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, PerspectiveCamera } from "@react-three/drei";
import Sun from "./Sun";
import Planet from "./Planet";
import OrbitPath from "./OrbitPath";
import { planetData } from "@/utils/planetData";

export default function Scene() {
  return (
    <div className="w-full h-screen bg-black relative">
      <Canvas>
        {/* Camera setup to match the angled look of the reference image */}
        <PerspectiveCamera makeDefault position={[30, 20, 40]} fov={45} />
        
        {/* User Interaction */}
        <OrbitControls enableZoom={true} enablePan={true} />

        {/* Ambient Light for base visibility */}
        <ambientLight intensity={0.1} />

        {/* The Background Stars */}
        <Stars 
            radius={300} 
            depth={50} 
            count={5000} 
            factor={4} 
            saturation={0} 
            fade 
            speed={1} 
        />

        {/* The Solar System */}
        <Sun />
        
        {planetData.map((planet, index) => (
          <group key={index}>
             <OrbitPath radius={planet.distance} />
             <Planet planet={planet} />
          </group>
        ))}
      </Canvas>
      
      {/* HTML Overlay for UI */}
      <div className="absolute top-10 left-10 text-white z-10 pointer-events-none">
        <h1 className="text-4xl font-bold uppercase tracking-widest">Dev Universe</h1>
        <p className="text-sm opacity-70">Exploring the Tech Stack Galaxy</p>
      </div>
    </div>
  );
}