// utils/planetData.ts

export interface PlanetType {
  name: string;
  color: string;
  texture?: string; // Path in public folder
  distance: number; // Distance from sun
  speed: number;    // Orbit speed
  size: number;     // Radius of the planet
  rotationSpeed: number; // Self-rotation speed
}

export const planetData: PlanetType[] = [
  {
    name: "HTML",
    color: "#E34F26",
    texture: "/textures/html.jpg",
    distance: 6,
    speed: 0.5,
    size: 0.6,
    rotationSpeed: 0.01,
  },
  {
    name: "CSS",
    color: "#1572B6",
    texture: "/textures/css.jpg",
    distance: 9,
    speed: 0.4,
    size: 0.7,
    rotationSpeed: 0.015,
  },
  {
    name: "JavaScript",
    color: "#F7DF1E",
    texture: "/textures/javascript.jpg",
    distance: 13,
    speed: 0.3,
    size: 1,
    rotationSpeed: 0.02,
  },
  {
    name: "React",
    color: "#61DAFB",
    texture: "/textures/react.jpg",
    distance: 18,
    speed: 0.2,
    size: 1.2,
    rotationSpeed: 0.025,
  },
  {
    name: "TypeScript",
    color: "#3178C6",
    texture: "/textures/typescript.jpg",
    distance: 24,
    speed: 0.15,
    size: 1.1,
    rotationSpeed: 0.02,
  },
  {
    name: "Python",
    color: "#3776AB",
    texture: "/textures/python.jpg",
    distance: 30,
    speed: 0.1,
    size: 1.5,
    rotationSpeed: 0.01,
  },
];