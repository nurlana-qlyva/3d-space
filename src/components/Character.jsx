
import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import {
    Environment,
    Scroll,
    Float,
    Stars,
    Sparkles,
    useGLTF,
    useAnimations,
} from "@react-three/drei";

const Character = (props) => {
    const group = useRef()
    const { scene, animations } = useGLTF("/models/astronaut_wave.glb")
    const { actions } = useAnimations(animations, group)

    useEffect(() => {
        if (actions) {
            actions["wave"]?.play()
        }
    }, [actions])

    return (
        <group ref={group} {...props} dispose={null}>
            <primitive object={scene} scale={2} position={[0,-2, 3]} />
        </group>
    )
}

// Gezegen Komponenti
function Planet({ position, color, size = 1 }) {
    const ref = useRef();

    useFrame(() => {
        if (ref.current) {
            ref.current.rotation.y += 0.002;
            ref.current.rotation.x += 0.001;
        }
    });

    return (
        <Float speed={1.5} floatIntensity={0.3}>
            <mesh ref={ref} position={position}>
                <sphereGeometry args={[size, 32, 32]} />
                <meshStandardMaterial
                    color={color}
                    roughness={0.5}
                    metalness={0.3}
                />
            </mesh>
        </Float>
    );
}

// Asteroid Komponenti
function Asteroid({ position }) {
    const ref = useRef();

    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.x += delta * 0.5;
            ref.current.rotation.y += delta * 0.3;
        }
    });

    return (
        <mesh ref={ref} position={position}>
            <dodecahedronGeometry args={[0.5, 0]} />
            <meshStandardMaterial color="#8B7355" roughness={1} />
        </mesh>
    );
}

// Uzay İstasyonu
function SpaceStation({ position }) {
    const ref = useRef();
    const { scene } = useGLTF("/models/spaceship.glb")

    useFrame(() => {
        if (ref.current) {
            ref.current.rotation.y += 0.001;
        }
    });

    return (
        <group ref={ref} position={position}>
            <primitive object={scene} scale={2} position={position} />
        </group>
    );
}

// 3D Sahne
export function Scene() {
    return (
        <>
            {/* Işıklandırma */}
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
            <pointLight position={[-10, -10, -10]} color="#FF6B6B" intensity={0.5} />
            <pointLight position={[10, -10, 10]} color="#4169E1" intensity={0.5} />

            {/* Karakter */}
            <Character />

            {/* Gezegenler */}
            <Planet position={[1, 3, -4]} color="#FF6347" size={1.5} />
            <Planet position={[-7, 5, -10]} color="#4169E1" size={2} />
            <Planet position={[-5, -2, -4]} color="#90EE90" size={1} />
            <Planet position={[6, -6, -6]} color="#DDA0DD" size={1.8} />

            {/* Asteroidler */}
            <Asteroid position={[3, -3, -2]} />
            <Asteroid position={[-4, 7, -3]} />
            <Asteroid position={[8, -4, -2]} />
            <Asteroid position={[-4, 4, -3]} />

            {/* Uzay İstasyonu */}
            <SpaceStation position={[9, -1, -5]} />

            {/* Yıldızlar */}
            <Stars
                radius={100}
                depth={50}
                count={5000}
                factor={4}
                saturation={0}
                fade
                speed={1}
            />

            {/* Sparkles efekti */}
            <Sparkles
                count={100}
                scale={20}
                size={2}
                speed={0.5}
                color="#FFD700"
            />

            {/* Environment */}
            <Environment preset="night" />
        </>
    );
}

export function HtmlContent() {
    const [loaded, setLoaded] = useState(false);

    // Component mount olduğunda
    useState(() => {
        setLoaded(true);
    }, []);

    return (
        <Scroll html style={{ width: '100%' }}>
            {/* Hero Section - Scroll ile Aşağıdan Gelecek */}
            <div className="min-h-screen w-full flex items-center justify-center relative bg-gradient-to-b from-transparent via-black/50 to-black">
                <div className="relative z-10 text-center px-8 max-w-6xl mx-auto">
                    {/* Badge */}
                    <div className={`transform transition-all duration-1000 ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                        }`}>
                        <span className="inline-block px-4 py-2 mb-6 text-sm font-medium text-purple-400 
                           bg-purple-500/10 border border-purple-500/30 rounded-full
                           backdrop-blur-sm">
                            🚀 Sonsuzluğa Yolculuk Başlıyor
                        </span>
                    </div>

                    {/* Ana Başlık */}
                    <h1 className="mb-8">
                        <span className="block text-6xl md:text-8xl font-bold mb-4
                           bg-gradient-to-r from-white via-purple-200 to-blue-200 
                           bg-clip-text text-transparent">
                            COSMIC
                        </span>
                        <span className="block text-4xl md:text-6xl font-bold
                           bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 
                           bg-clip-text text-transparent">
                            VERSE 3D
                        </span>
                    </h1>

                    {/* Açıklama */}
                    <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
                        Galaksiler arası yolculukta yeni bir çağ başlıyor.
                        <span className="text-purple-400"> Uzayın derinliklerinde </span>
                        kaybolmaya hazır mısın?
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-8 mt-20">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-purple-400 mb-2">150K+</div>
                            <div className="text-sm text-gray-400">Aktif Kaşif</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-blue-400 mb-2">50+</div>
                            <div className="text-sm text-gray-400">Gezegen</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-cyan-400 mb-2">∞</div>
                            <div className="text-sm text-gray-400">Olasılık</div>
                        </div>
                    </div>
                </div>
            </div>
        </Scroll>
    );
}

// Scroll Indicator Component
export function ScrollIndicator() {
    const [isVisible, setIsVisible] = useState(true);

    // Scroll olduğunda gizle
    useState(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                setIsVisible(false);
            } else {
                setIsVisible(true);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 
                    transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className="flex flex-col items-center gap-2 text-white/50">
                <span className="text-xs uppercase tracking-widest">Scroll</span>
                <div className="w-6 h-10 border-2 border-white/30 rounded-full p-1">
                    <div className="w-1 h-2 bg-white rounded-full mx-auto animate-bounce" />
                </div>
            </div>
        </div>
    );
}
