import { useEffect, useState, Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ScrollControls } from "@react-three/drei";
import * as THREE from 'three';
import { Scene, HtmlContent } from "./Character.jsx"
import TechnologyPage from "./Technology.jsx";
import GalleryPage from "./Galeri.jsx";
import Contact from "./ComminucationHub.jsx";

// Güneş Sistemi Component'i
function SolarSystem() {
    const groupRef = useRef();

    // Gezegen verileri (gerçek oranlar küçültülmüş)
    const planets = [
        { name: 'Sun', size: 1.5, distance: 0, speed: 0, color: '#FDB813', texture: null },
        { name: 'Mercury', size: 0.15, distance: 3, speed: 0.047, color: '#8C7853' },
        { name: 'Venus', size: 0.25, distance: 4.2, speed: 0.035, color: '#FFC649' },
        { name: 'Earth', size: 0.27, distance: 5.5, speed: 0.030, color: '#6B93D6' },
        { name: 'Mars', size: 0.20, distance: 7, speed: 0.024, color: '#C1440E' },
        { name: 'Jupiter', size: 0.8, distance: 10, speed: 0.013, color: '#D8CA9D' },
        { name: 'Saturn', size: 0.7, distance: 13, speed: 0.009, color: '#FAD5A5' },
        { name: 'Uranus', size: 0.4, distance: 16, speed: 0.006, color: '#4FD0E3' },
        { name: 'Neptune', size: 0.4, distance: 19, speed: 0.005, color: '#4B70DD' }
    ];

    useFrame(({ clock }) => {
        if (groupRef.current) {
            // Tüm sistemi yavaşça döndür
            groupRef.current.rotation.y = clock.elapsedTime * 0.05;

            // Her gezegeni kendi yörüngede döndür
            groupRef.current.children.forEach((planet, index) => {
                if (index > 0 && planet.userData.distance > 0) { // Güneş hariç
                    const angle = clock.elapsedTime * planet.userData.speed;
                    planet.position.x = Math.cos(angle) * planet.userData.distance;
                    planet.position.z = Math.sin(angle) * planet.userData.distance;
                    // Gezegen kendi etrafında dönme
                    planet.rotation.y += 0.01;
                }
            });
        }
    });

    return (
        <group ref={groupRef}>
            {/* Yıldızlar arka plan - yukarıdan bakış için optimize edilmiş */}
            <mesh>
                <sphereGeometry args={[150, 32, 32]} />
                <meshBasicMaterial
                    color="black"
                    side={THREE.BackSide}
                />
            </mesh>

            {/* Rastgele yıldızlar - daha geniş alan */}
            {Array.from({ length: 300 }).map((_, i) => (
                <mesh
                    key={i}
                    position={[
                        (Math.random() - 0.5) * 200,
                        (Math.random() - 0.5) * 300,
                        (Math.random() - 0.5) * 20 - 10 // Z ekseninde daha sınırlı
                    ]}
                >
                    <sphereGeometry args={[0.03, 8, 8]} />
                    <meshBasicMaterial color="white" />
                </mesh>
            ))}

            {/* Gezegenler */}
            {planets.map((planet, index) => (
                <Planet
                    key={planet.name}
                    planet={planet}
                    index={index}
                />
            ))}
        </group>
    );
}

// Tek gezegen component'i
function Planet({ planet }) {
    const meshRef = useRef();
    const glowRef = useRef();

    useFrame(({ clock }) => {
        if (meshRef.current) {
            // Gezegenin kendi dönüşü
            meshRef.current.rotation.y += 0.01;
        }

        // Güneş için parıltı efekti
        if (planet.name === 'Sun' && glowRef.current) {
            glowRef.current.scale.setScalar(1 + Math.sin(clock.elapsedTime * 2) * 0.1);
        }
    });

    return (
        <group userData={{ distance: planet.distance, speed: planet.speed }}>
            {/* Ana gezegen */}
            <mesh ref={meshRef} position={[planet.distance, 0, 0]}>
                <sphereGeometry args={[planet.size, 32, 32]} />
                <meshStandardMaterial
                    color={planet.color}
                    emissive={planet.name === 'Sun' ? planet.color : '#000000'}
                    emissiveIntensity={planet.name === 'Sun' ? 0.3 : 0}
                />
            </mesh>

            {/* Güneş için parıltı efekti */}
            {planet.name === 'Sun' && (
                <mesh ref={glowRef} position={[planet.distance, 0, 0]}>
                    <sphereGeometry args={[planet.size * 1.2, 32, 32]} />
                    <meshBasicMaterial
                        color="#FDB813"
                        transparent
                        opacity={0.3}
                        side={THREE.BackSide}
                    />
                </mesh>
            )}

            {/* Satürn'ün halkaları */}
            {planet.name === 'Saturn' && (
                <mesh position={[planet.distance, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
                    <ringGeometry args={[planet.size * 1.2, planet.size * 1.8, 32]} />
                    <meshStandardMaterial
                        color="#D4C5A9"
                        transparent
                        opacity={0.8}
                        side={THREE.DoubleSide}
                    />
                </mesh>
            )}

            {/* Yörünge çizgisi */}
            {planet.distance > 0 && (
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                    <ringGeometry args={[planet.distance - 0.01, planet.distance + 0.01, 64]} />
                    <meshBasicMaterial
                        color="white"
                        transparent
                        opacity={0.1}
                        side={THREE.DoubleSide}
                    />
                </mesh>
            )}
        </group>
    );
}

export function PageNavigation() {
    const [activePage, setActivePage] = useState("home");
    const [visibleSections, setVisibleSections] = useState({});

    const pages = [
        {
            id: "home",
            icon: "🏠",
            label: "Ana Sayfa",
            sections: ["hero", "features", "stats"]
        },
        {
            id: "missions",
            icon: "🚀",
            label: "Görevler",
            sections: ["current", "upcoming", "completed"]
        },
        {
            id: "tech",
            icon: "⚡",
            label: "Teknoloji",
            sections: ["innovations", "research", "equipment"]
        },
        {
            id: "gallery",
            icon: "🌌",
            label: "Galeri",
            sections: ["photos", "videos", "3d-models"]
        },
        {
            id: "contact",
            icon: "📡",
            label: "İletişim",
        },
    ];

    // Sayfa değiştirme
    const navigateToPage = (pageId) => {
        setActivePage(pageId);

        // Sayfayı görünür yap ve ilk section'a scroll et
        const pageElement = document.getElementById(`page-${pageId}`);
        if (pageElement) {
            pageElement.style.display = 'block';
            pageElement.scrollTop = 0;

            // Diğer sayfaları gizle (animasyon sonrası)
            setTimeout(() => {
                pages.forEach(page => {
                    if (page.id !== pageId) {
                        const el = document.getElementById(`page-${page.id}`);
                        if (el) el.style.display = 'none';
                    }
                });
            }, 500);
        }
    };

    // Intersection Observer ile section takibi
    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.3
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const sectionId = entry.target.id;
                setVisibleSections(prev => ({
                    ...prev,
                    [sectionId]: entry.isIntersecting
                }));
            });
        }, observerOptions);

        return () => observer.disconnect();
    }, []);

    return (
        <>
            {/* Sağ Dikey Navigasyon */}
            <nav className="fixed right-8 top-1/2 transform -translate-y-1/2 z-50">
                <div className="flex flex-col items-center space-y-4">
                    {pages.map((page, index) => (
                        <div key={page.id} className="relative group">
                            {/* Tooltip */}
                            <div className={`absolute right-full mr-4 px-3 py-1 bg-black/90 backdrop-blur-md
                                          text-white text-sm rounded-lg whitespace-nowrap
                                          transition-all duration-300 pointer-events-none
                                          opacity-0 group-hover:opacity-100 group-hover:translate-x-0 translate-x-2`}>
                                {page.label}
                                <div className="absolute right-0 top-4 transform translate-x-1/2 -translate-y-1/2 
                                              rotate-45 w-2 h-2 bg-black/90"></div>
                            </div>

                            {/* Ana İkon Butonu */}
                            <button
                                onClick={() => navigateToPage(page.id)}
                                className={`relative w-12 h-12 rounded-full flex items-center justify-center
                                         transition-all duration-500 transform
                                         ${activePage === page.id
                                        ? 'scale-125 bg-gradient-to-br from-purple-500 to-blue-500 shadow-lg shadow-purple-500/50'
                                        : 'bg-white/10 hover:bg-white/20 hover:scale-110'}`}
                            >
                                <span className={`text-xl transition-all duration-300
                                               ${activePage === page.id ? 'scale-110' : ''}`}>
                                    {page.icon}
                                </span>

                                {/* Active Indicator */}
                                {activePage === page.id && (
                                    <div className="absolute inset-0 rounded-full animate-ping bg-purple-500/30"></div>
                                )}
                            </button>

                            {/* Connection Line */}
                            {index < pages.length - 1 && (
                                <div className={`absolute top-full left-1/2 transform -translate-x-1/2
                                              w-px h-4 transition-all duration-500
                                              ${activePage === page.id || activePage === pages[index + 1]?.id
                                        ? 'bg-purple-400' : 'bg-white/20'}`}
                                />
                            )}
                        </div>
                    ))}
                </div>
            </nav>

            {/* Sayfa İçerikleri */}
            <div className="relative">
                {/* Ana Sayfa */}
                <div
                    id="page-home"
                    className={`fixed inset-0 overflow-y-auto transition-all duration-500
                              ${activePage === 'home' ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                    style={{ display: activePage === 'home' ? 'block' : 'none' }}
                >
                    <Canvas
                        shadows
                        camera={{ position: [0, 0, 10], fov: 50 }}
                    >
                        <ScrollControls pages={1} damping={0.1}>
                            <Scene />
                            <HtmlContent />
                        </ScrollControls>
                    </Canvas>
                </div>

                {/* Görevler Sayfası - Güneş Sistemi ile */}
                <div
                    id="page-missions"
                    className={`fixed inset-0 overflow-y-auto transition-all duration-500
                              ${activePage === 'missions' ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                    style={{ display: activePage === 'missions' ? 'block' : 'none' }}
                >
                    <div className="min-h-screen relative">
                        {/* 3D Güneş Sistemi Arka Plan */}
                        <Canvas
                            className="absolute inset-0 -z-10 top-50 h-screen" style={{ height: "100vh" }}
                            camera={{ position: [20, 0, 5], fov: 20 }}
                        >
                            <ambientLight intensity={0.2} />
                            <pointLight position={[0, 0, 0]} intensity={2} color="#FDB813" />
                            <directionalLight position={[10, 10, 10]} intensity={0.5} />
                            <Suspense fallback={null}>
                                <SolarSystem />
                            </Suspense>
                        </Canvas>

                        {/* İçerik */}
                        <div className="absolute top-0 z-10 min-h-screen flex items-center justify-center px-8 py-12 w-full">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full items-center justify-center max-w-7xl">
                                {[
                                    {
                                        icon: "🚀",
                                        title: "Güncel Görevler",
                                        items: ["🪐 Mars üssü inşaatı devam ediyor", "🔧 Dünya yörüngesinde uydu onarımı", "📦 Uzay istasyonu lojistik desteği"],
                                        gradient: "from-red-500/20 to-orange-500/20"
                                    },
                                    {
                                        icon: "🌌",
                                        title: "Yaklaşan Görevler",
                                        items: ["🌍 Europa'ya keşif aracı gönderimi", "🏗️ Ay'da kalıcı üs kurulumu", "🔭 Derin uzay teleskopu fırlatma"],
                                        gradient: "from-blue-500/20 to-purple-500/20"
                                    },
                                    {
                                        icon: "✅",
                                        title: "Tamamlanan Görevler",
                                        items: ["🚀 127 başarılı görev", "🌕 Dünya–Ay hızlı kargo denemesi", "👩‍🚀 İlk özel Mars keşif uçuşu"],
                                        gradient: "from-green-500/20 to-teal-500/20"
                                    }
                                ].map((card, cardIndex) => (
                                    <div
                                        key={card.title}
                                        className={`p-8 rounded-2xl bg-gradient-to-br ${card.gradient} backdrop-blur-xl 
                                                  border border-white/30 shadow-2xl shadow-black/50
                                                  transform transition-all duration-500 hover:scale-105
                                                  hover:border-purple-400 hover:shadow-purple-500/30
                                                  perspective-1000`}
                                        style={{
                                            perspective: "1000px",
                                            animationDelay: `${cardIndex * 0.2}s`
                                        }}
                                        onMouseMove={(e) => {
                                            const cardElement = e.currentTarget;
                                            const rect = cardElement.getBoundingClientRect();
                                            const x = e.clientX - rect.left;
                                            const y = e.clientY - rect.top;
                                            const centerX = rect.width / 2;
                                            const centerY = rect.height / 2;
                                            const rotateX = ((y - centerY) / centerY) * 10;
                                            const rotateY = ((x - centerX) / centerX) * 10;
                                            cardElement.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
                                        }}
                                        onMouseLeave={(e) => {
                                            const cardElement = e.currentTarget;
                                            cardElement.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
                                        }}
                                    >
                                        <span className="text-6xl mb-6 block text-center animate-bounce"
                                            style={{ animationDelay: `${cardIndex * 0.3}s` }}>
                                            {card.icon}
                                        </span>
                                        <h2 className="text-3xl font-bold text-white mb-6 text-center">
                                            {card.title}
                                        </h2>
                                        <ul className="space-y-4 text-lg text-gray-200">
                                            {card.items.map((item, i) => (
                                                <li key={i} className="hover:text-white transition-colors duration-300
                                                                     hover:translate-x-2 transform transition-transform">
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>

                                        {/* Alt kısımda gezegen ismi göstergesi */}
                                        <div className="mt-6 pt-4 border-t border-white/20 text-center">
                                            <span className="text-sm text-purple-300">
                                                {cardIndex === 0 ? "🌍 Dünya Yörüngesi" :
                                                    cardIndex === 1 ? "🪐 Dış Gezegen Sistemi" :
                                                        "🌙 İç Güneş Sistemi"}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Teknoloji sayfasi */}
                <div id="page-tech"
                    className={`fixed inset-0 overflow-y-auto transition-all duration-500 ${activePage === 'tech' ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                    style={{ display: activePage === 'tech' ? 'block' : 'none' }}
                >
                    <TechnologyPage />
                </div>

                {/* Gallery sayfasi */}
                <div id="page-gallery"
                    className={`fixed inset-0 overflow-y-auto transition-all duration-500 ${activePage === 'gallery' ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                    style={{ display: activePage === 'gallery' ? 'block' : 'none' }}
                >
                    <GalleryPage />
                </div>

                {/* Contact sayfasi */}
                <div id="page-contact"
                    className={`fixed inset-0 overflow-y-auto transition-all duration-500 ${activePage === 'contact' ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                    style={{ display: activePage === 'contact' ? 'block' : 'none' }}
                >
                    <Contact />
                </div>
            </div>
        </>
    );
}