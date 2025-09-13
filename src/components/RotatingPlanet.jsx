import { useFrame, Canvas } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "@react-three/drei";

export function RotatingPlanet({ textureUrl = "https://threejs.org/examples/textures/mars_1k_color.jpg", size = 3 }) {
    const planetRef = useRef();

    // Her frame rotation uygula
    useFrame((state, delta) => {
        if (planetRef.current) {
            planetRef.current.rotation.y += delta * 0.1; // Döndürme hızı
        }
    });

    const texture = new THREE.TextureLoader().load(textureUrl);

    return (
        <mesh ref={planetRef} position={[0, 0, -10]}>
            <sphereGeometry args={[size, 64, 64]} />
            <meshStandardMaterial map={texture} />
        </mesh>
    );
}