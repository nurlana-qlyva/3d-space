import { useState, Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
    useGLTF,
    Stars,
    Sparkles,
    Environment,
    ScrollControls
} from "@react-three/drei";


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

function Scene() {
    return (
        <>
            {/* Işıklandırma */}
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
            <pointLight position={[-10, -10, -10]} color="#FF6B6B" intensity={0.5} />
            <pointLight position={[10, -10, 10]} color="#4169E1" intensity={0.5} />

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

// Teknik Özellik Kartı Component'i
function TechCard({ tech, index }) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div
            className={`relative p-8 rounded-3xl bg-gradient-to-br ${tech.color} 
                      backdrop-blur-xl border-2 ${tech.borderColor} 
                      shadow-2xl ${tech.glowColor} group
                      transform transition-all duration-700 hover:scale-105
                      hover:rotate-1 hover:-translate-y-2
                      cursor-pointer overflow-hidden`}
            style={{
                animationDelay: `${index * 0.15}s`,
                perspective: "1000px"
            }}
            onClick={() => setIsExpanded(!isExpanded)}
            onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * 15;
                const rotateY = ((x - centerX) / centerX) * 15;
                e.currentTarget.style.transform = `perspective(1000px) rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05) translateY(-8px)`;
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1) translateY(0px)";
            }}
        >
            {/* Arka plan animasyonu */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-white/10 to-white/5 
                          transform -skew-x-12 -translate-x-full group-hover:translate-x-full
                          transition-transform duration-1000 ease-out"></div>

            {/* İkon */}
            <div className="text-8xl mb-6 text-center transform transition-all duration-500 
                          group-hover:scale-110 group-hover:rotate-12">
                {tech.icon}
            </div>

            {/* Başlık */}
            <h3 className="text-3xl font-bold text-white mb-4 text-center 
                         group-hover:text-cyan-300 transition-colors duration-300">
                {tech.title}
            </h3>

            {/* Açıklama */}
            <p className="text-gray-300 text-lg mb-6 text-center leading-relaxed">
                {tech.description}
            </p>

            {/* Özellik Listesi */}
            <ul className="space-y-3 mb-6">
                {tech.items.map((item, i) => (
                    <li key={i}
                        className="flex items-center text-gray-200 hover:text-white 
                                 transition-all duration-300 hover:translate-x-2"
                        style={{ animationDelay: `${(index * 0.15) + (i * 0.1)}s` }}
                    >
                        <span className="w-2 h-2 bg-cyan-400 rounded-full mr-4 
                                       animate-pulse"></span>
                        <span className="text-lg">{item}</span>
                    </li>
                ))}
            </ul>

            {/* Detaylar (Genişletilmiş) */}
            {isExpanded && (
                <div className="border-t border-white/20 pt-6 animate-fadeIn">
                    <h4 className="text-xl font-bold text-cyan-300 mb-4">Teknik Detaylar:</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <span className="text-gray-400">Güç Tüketimi:</span>
                            <div className="text-white font-mono">{tech.specs?.power || "2.4 TW"}</div>
                        </div>
                        <div>
                            <span className="text-gray-400">Verimlilik:</span>
                            <div className="text-white font-mono">{tech.specs?.efficiency || "98.7%"}</div>
                        </div>
                        <div>
                            <span className="text-gray-400">Operasyon Süresi:</span>
                            <div className="text-white font-mono">{tech.specs?.uptime || "24/7"}</div>
                        </div>
                        <div>
                            <span className="text-gray-400">Son Güncelleme:</span>
                            <div className="text-white font-mono">2025.09.13</div>
                        </div>
                    </div>
                </div>
            )}

            {/* Progress Bar */}
            <div className="mt-8 pt-6 border-t border-white/20">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-400">Geliştirme Durumu</span>
                    <span className="text-sm text-cyan-400 font-bold">
                        {tech.progress}%
                    </span>
                </div>
                <div className="w-full bg-gray-700/50 rounded-full h-2 overflow-hidden">
                    <div className="h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full 
                                   transform transition-all duration-1000 ease-out"
                        style={{
                            width: `${tech.progress}%`,
                            animationDelay: `${index * 0.2 + 0.5}s`
                        }}></div>
                </div>
            </div>

            {/* Genişletme İndikatörü */}
            <div className="absolute top-4 right-4">
                <button className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center
                                 hover:bg-white/20 transition-all duration-300">
                    <span className={`text-white transform transition-transform duration-300 
                                    ${isExpanded ? 'rotate-180' : ''}`}>
                        ▼
                    </span>
                </button>
            </div>

            {/* Hover Glow Effect */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-400/0 
                          to-purple-500/0 group-hover:from-cyan-400/10 
                          group-hover:to-purple-500/10 transition-all duration-500 
                          pointer-events-none"></div>
        </div>
    );
}

export default function TechnologyPage() {
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");

    const techCategories = [
        {
            icon: "🚀",
            title: "Itki Sistemleri",
            description: "Gelecek nesil uzay araçları için devrim niteliğinde itki teknolojileri",
            items: ["Plazma İtki Motoru", "Antimadde Reaktörü", "Gravitasyonel Slingshot", "Ion Drive Matrix"],
            color: "from-red-500/30 to-orange-600/30",
            borderColor: "border-red-400/50",
            glowColor: "shadow-red-500/30",
            category: "propulsion",
            progress: 89,
            specs: { power: "15.7 TW", efficiency: "99.2%", uptime: "24/7" }
        },
        {
            icon: "🛰️",
            title: "İletişim Ağları",
            description: "Galaktik mesafeler arası anlık veri transferi ve iletişim protokolleri",
            items: ["Kuantum Entanglement Hub", "Nötrino Beam Network", "Holografik Transmisyon", "Temporal Relay"],
            color: "from-blue-500/30 to-cyan-600/30",
            borderColor: "border-blue-400/50",
            glowColor: "shadow-blue-500/30",
            category: "communication",
            progress: 94,
            specs: { power: "8.3 TW", efficiency: "99.8%", uptime: "24/7" }
        },
        {
            icon: "🔋",
            title: "Enerji Sistemleri",
            description: "Sınırsız enerji üretimi ve ultra-verimli depolama teknolojileri",
            items: ["Füzyon Reaktör Matrisi", "Stellar Kollektörler", "Zero-Point Harvester", "Dark Energy Tap"],
            color: "from-green-500/30 to-emerald-600/30",
            borderColor: "border-green-400/50",
            glowColor: "shadow-green-500/30",
            category: "energy",
            progress: 91,
            specs: { power: "∞ TW", efficiency: "100%", uptime: "24/7" }
        },
        {
            icon: "🧬",
            title: "Yaşam Desteği",
            description: "Uzun süreli derin uzay seyahatleri için gelişmiş biyolojik sistemler",
            items: ["Kapalı Döngü Ekoloji", "Sentetik Atmosfer", "Biyorejenerasyon Pod", "Kriyojenik Stabilizör"],
            color: "from-purple-500/30 to-violet-600/30",
            borderColor: "border-purple-400/50",
            glowColor: "shadow-purple-500/30",
            category: "lifesupport",
            progress: 87,
            specs: { power: "3.2 TW", efficiency: "97.4%", uptime: "24/7" }
        },
        {
            icon: "🔭",
            title: "Keşif Teknolojisi",
            description: "Evrenin derinliklerini araştırmak için ultra-hassas algılama sistemleri",
            items: ["Kuantum Sensör Ağı", "Dark Matter Scanner", "Temporal Detector", "Multiverse Probe"],
            color: "from-indigo-500/30 to-blue-700/30",
            borderColor: "border-indigo-400/50",
            glowColor: "shadow-indigo-500/30",
            category: "exploration",
            progress: 76,
            specs: { power: "5.1 TW", efficiency: "96.3%", uptime: "24/7" }
        },
        {
            icon: "🛡️",
            title: "Savunma Sistemleri",
            description: "Uzay tehlikelerine karşı gelişmiş koruma ve kalkan teknolojileri",
            items: ["Manyetik Deflektör", "Partiküel Barrier", "Temporal Armor", "Quantum Shield"],
            color: "from-yellow-500/30 to-amber-600/30",
            borderColor: "border-yellow-400/50",
            glowColor: "shadow-yellow-500/30",
            category: "defense",
            progress: 82,
            specs: { power: "12.8 TW", efficiency: "98.9%", uptime: "24/7" }
        },
        {
            icon: "🤖",
            title: "Yapay Zeka",
            description: "Otonom uzay operasyonları için gelişmiş AI ve makine öğrenmesi",
            items: ["Quantum AI Core", "Neural Network Hub", "Predictive Analytics", "Autonomous Control"],
            color: "from-pink-500/30 to-rose-600/30",
            borderColor: "border-pink-400/50",
            glowColor: "shadow-pink-500/30",
            category: "ai",
            progress: 95,
            specs: { power: "7.6 TW", efficiency: "99.9%", uptime: "24/7" }
        },
        {
            icon: "🌌",
            title: "Warp Teknolojisi",
            description: "Işık hızını aşan seyahat için uzay-zaman manipülasyon sistemleri",
            items: ["Alcubierre Drive", "Wormhole Generator", "Space-Time Folder", "Dimension Jumper"],
            color: "from-teal-500/30 to-cyan-700/30",
            borderColor: "border-teal-400/50",
            glowColor: "shadow-teal-500/30",
            category: "warp",
            progress: 73,
            specs: { power: "∞ TW", efficiency: "∞%", uptime: "On Demand" }
        }
    ];

    const filteredTechs = techCategories.filter(tech => {
        const matchesCategory = selectedCategory === "all" || tech.category === selectedCategory;
        const matchesSearch = tech.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            tech.description.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="min-h-screen relative">
            {/* 3D Teknoloji Sahnesi */}
            <div className="fixed inset-0 overflow-y-auto transition-all top-0 left-0 w-full h-screen min-h-screen">
                <Canvas
                    shadows
                    camera={{ position: [0, 0, 10], fov: 50 }}
                >
                    <Scene />
                </Canvas>
            </div>

            {/* İçerik */}
            <div className="relative z-10 min-h-screen px-8 py-12">
                {/* Başlık Bölümü */}
                <div className="text-center mb-16">
                    <h1 className="text-8xl font-bold text-white mb-6">
                        <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                            TEKNOLOJİ
                        </span>
                    </h1>
                    <p className="text-2xl text-gray-300 max-w-5xl mx-auto leading-relaxed">
                        Geleceğin uzay teknolojilerini bugün geliştiriyoruz.
                        İnovasyonun sınırlarını zorlayan sistemlerimizle evrenin derinliklerine yolculuk ediyoruz.
                    </p>

                    {/* İstatistikler */}
                    <div className="flex justify-center items-center space-x-12 mt-12">
                        <div className="text-center">
                            <div className="text-4xl font-bold text-cyan-400">8</div>
                            <div className="text-gray-400">Ana Kategori</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-bold text-purple-400">32</div>
                            <div className="text-gray-400">Aktif Proje</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-bold text-pink-400">∞</div>
                            <div className="text-gray-400">Potansiyel</div>
                        </div>
                    </div>
                </div>

                {/* Filtre ve Arama */}
                <div className="max-w-6xl mx-auto mb-12">
                    <div className="flex flex-col gap-6 items-center justify-between">
                        {/* Kategori Filtreleri */}
                        <div className="flex flex-wrap gap-3">
                            {["all", "propulsion", "communication", "energy", "lifesupport", "exploration", "defense", "ai", "warp"].map(category => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`px-6 py-3 rounded-full border-2 transition-all duration-300 
                                              ${selectedCategory === category
                                            ? 'bg-cyan-500 border-cyan-400 text-white'
                                            : 'bg-white/5 border-white/20 text-gray-300 hover:border-cyan-400'}`}
                                >
                                    {category === "all" ? "Tümü" :
                                        category === "propulsion" ? "İtki" :
                                            category === "communication" ? "İletişim" :
                                                category === "energy" ? "Enerji" :
                                                    category === "lifesupport" ? "Yaşam" :
                                                        category === "exploration" ? "Keşif" :
                                                            category === "defense" ? "Savunma" :
                                                                category === "ai" ? "AI" : "Warp"}
                                </button>
                            ))}
                        </div>

                        {/* Arama Çubuğu */}
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Teknoloji ara..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="px-6 py-3 bg-white/10 border-2 border-white/20 rounded-full 
                                         text-white placeholder-gray-400 focus:border-cyan-400 
                                         focus:outline-none transition-all duration-300 w-80"
                            />
                            <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                                🔍
                            </span>
                        </div>
                    </div>
                </div>

                {/* Teknoloji Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-8 max-w-full mx-auto">
                    {filteredTechs.map((tech, index) => (
                        <TechCard key={tech.title} tech={tech} index={index} />
                    ))}
                </div>

                {/* Alt Bilgi ve Durum */}
                <div className="text-center mt-20 mb-8">
                    <div className="inline-flex items-center space-x-6 bg-white/5 backdrop-blur-md 
                                  rounded-full px-12 py-6 border border-white/20">
                        <span className="w-4 h-4 bg-green-400 rounded-full animate-pulse"></span>
                        <span className="text-white text-xl font-medium">
                            Tüm sistemler operasyonel
                        </span>
                        <span className="text-cyan-400 font-mono text-lg">
                            [{new Date().toLocaleTimeString()}]
                        </span>
                        <span className="w-4 h-4 bg-blue-400 rounded-full animate-pulse"></span>
                    </div>

                    <div className="mt-8 text-gray-400">
                        <p className="text-lg">
                            "Teknoloji, insanlığın yıldızlara uzanan köprüsüdür."
                            <span className="text-cyan-400 ml-2">- SpaceTech Industries</span>
                        </p>
                    </div>
                </div>
            </div>

            {/* CSS Animasyonları */}
            <style jsx>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.5s ease-out;
                }
            `}</style>
        </div>
    );
}