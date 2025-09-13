import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Sparkles, Stars } from "@react-three/drei";

function Scene() {
    return (
        <>
            {/* Işıklandırma */}
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
            <pointLight position={[-10, -10, -10]} color="#FF6B6B" intensity={0.5} />
            <pointLight position={[10, -10, 10]} color="#4169E1" intensity={0.5} />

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

// Galeri Kartı Komponenti
function MediaCard({ item, index, onView }) {
    return (
        <div
            className="relative group cursor-pointer"
            onClick={() => onView(item)}
        >
            <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${item.gradient} 
                          backdrop-blur-xl border-2 ${item.borderColor} 
                          shadow-2xl ${item.glowColor}
                          transform transition-all duration-500 hover:scale-105 hover:-translate-y-2
                          perspective-1000`}
                style={{ animationDelay: `${index * 0.1}s` }}
                onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    const rotateX = ((y - centerY) / centerY) * 10;
                    const rotateY = ((x - centerX) / centerX) * 10;
                    e.currentTarget.style.transform = `perspective(1000px) rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05) translateY(-8px)`;
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1) translateY(0px)";
                }}
            >
                {/* Thumbnail */}
                <div className="aspect-video bg-gray-800 relative overflow-hidden">
                    <div className={`w-full h-full bg-gradient-to-br ${item.thumbnailGradient} 
                                   flex items-center justify-center text-6xl`}>
                        <img src={item.image} style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover"
                        }} />
                    </div>

                    {/* Play button for videos */}
                    {item.type === 'video' && (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full 
                                          flex items-center justify-center border-2 border-white/40
                                          group-hover:scale-110 transition-transform duration-300">
                                <div className="w-0 h-0 border-l-8 border-l-white border-t-4 border-b-4 
                                              border-t-transparent border-b-transparent ml-1"></div>
                            </div>
                        </div>
                    )}

                    {/* 3D indicator for models */}
                    {item.type === '3d' && (
                        <div className="absolute top-4 right-4">
                            <div className="px-3 py-1 bg-purple-500/80 backdrop-blur-md rounded-full text-white text-sm font-bold">
                                3D
                            </div>
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                        {item.title}
                    </h3>
                    <p className="text-gray-300 text-sm mb-4 line-clamp-3">
                        {item.description}
                    </p>

                    {/* Metadata */}
                    <div className="flex items-center justify-between text-xs text-gray-400">
                        <span className="flex items-center space-x-2">
                            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                            <span>{item.date}</span>
                        </span>
                        <span className="capitalize px-2 py-1 bg-white/10 rounded">
                            {item.type}
                        </span>
                    </div>
                </div>

                {/* Hover shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent 
                              transform -skew-x-12 -translate-x-full group-hover:translate-x-full
                              transition-transform duration-1000 ease-out"></div>
            </div>
        </div>
    );
}

// Modal/Lightbox Komponenti
function MediaModal({ item, onClose }) {
    if (!item) return null;

    return (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-8"
            onClick={onClose}>
            <div className="max-w-6xl max-h-full bg-gray-900/50 backdrop-blur-xl rounded-3xl border border-white/20 overflow-hidden"
                onClick={(e) => e.stopPropagation()}>

                {/* Header */}
                <div className="p-6 border-b border-white/20">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-3xl font-bold text-white">{item.title}</h2>
                            <p className="text-gray-400 mt-1">{item.date} • {item.type.toUpperCase()}</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
                        >
                            ✕
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6">
                    {/* Large preview */}
                    <div className="aspect-video bg-gray-800 rounded-xl mb-6 overflow-hidden">
                        <div className={`w-full h-full bg-gradient-to-br ${item.thumbnailGradient} 
                                       flex items-center justify-center text-9xl`}>
                            <img src={item.image} style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover"
                            }} />
                        </div>
                    </div>

                    {/* Description */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div>
                            <h3 className="text-xl font-bold text-white mb-3">Açıklama</h3>
                            <p className="text-gray-300 leading-relaxed">
                                {item.fullDescription || item.description}
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-white mb-3">Teknik Detaylar</h3>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Çözünürlük:</span>
                                    <span className="text-white">{item.resolution || "4K Ultra HD"}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Format:</span>
                                    <span className="text-white">{item.format || "Digital"}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Boyut:</span>
                                    <span className="text-white">{item.size || "Unknown"}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Süre:</span>
                                    <span className="text-white">{item.duration || "N/A"}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function GalleryPage() {
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [selectedItem, setSelectedItem] = useState(null);

    const galleryItems = [
        // Fotoğraflar
        {
            id: 1,
            type: "photo",
            title: "Mars Yüzey Keşfi",
            description: "Curiosity rover'ın çektiği muhteşem Mars manzarası",
            icon: "🏔️",
            date: "2025.08.15",
            gradient: "from-red-500/20 to-orange-600/20",
            borderColor: "border-red-400/50",
            glowColor: "shadow-red-500/30",
            thumbnailGradient: "from-red-600 to-orange-700",
            fullDescription: "Mars'ın Gale Crater bölgesinden alınan bu olağanüstü görüntü, kızıl gezegenin jeolojik yapısını detaylarıyla gösteriyor.",
            resolution: "8K HDR",
            format: "RAW + JPEG",
            size: "45.2 MB",
            image: "/images/mars_surface.jpg"
        },
        {
            id: 2,
            type: "photo",
            title: "Dünya'dan Ay Geçişi",
            description: "Uluslararası Uzay İstasyonu'ndan çekilen nadir Ay geçişi",
            icon: "🌙",
            date: "2025.07.22",
            gradient: "from-blue-500/20 to-cyan-600/20",
            borderColor: "border-blue-400/50",
            glowColor: "shadow-blue-500/30",
            thumbnailGradient: "from-blue-600 to-cyan-700",
            fullDescription: "ISS'ten 400km yükseklikten çekilen bu benzersiz görüntü, Ay'ın Dünya atmosferi önünden geçişini gösteriyor.",
            resolution: "12K RAW",
            format: "DNG",
            size: "78.9 MB",
            image: "/images/moon.jpg"
        },
        {
            id: 3,
            type: "photo",
            title: "Nebula NGC-1234",
            description: "Hubble Teleskopu tarafından yakalanan renkli yıldız doğum alanı",
            icon: "🌌",
            date: "2025.06.10",
            gradient: "from-purple-500/20 to-pink-600/20",
            borderColor: "border-purple-400/50",
            glowColor: "shadow-purple-500/30",
            thumbnailGradient: "from-purple-600 to-pink-700",
            resolution: "16K Deep Field",
            format: "FITS + TIFF",
            size: "156.3 MB",
            image: "/images/nebula.jpeg"
        },

        // Videolar
        {
            id: 4,
            type: "video",
            title: "SpaceX Falcon Heavy Fırlatma",
            description: "Üçlü motor iniş demonstrasyonu - Tam kayıt",
            icon: "🚀",
            date: "2025.09.01",
            gradient: "from-green-500/20 to-emerald-600/20",
            borderColor: "border-green-400/50",
            glowColor: "shadow-green-500/30",
            thumbnailGradient: "from-green-600 to-emerald-700",
            duration: "45:32",
            resolution: "8K 60fps",
            format: "H.265 HEVC",
            size: "12.4 GB"
        },
        {
            id: 5,
            type: "video",
            title: "Jüpiter Atmosfer Timelapse",
            description: "Juno sondası 3 aylık atmosfer hareketleri",
            icon: "🪐",
            date: "2025.08.18",
            gradient: "from-yellow-500/20 to-amber-600/20",
            borderColor: "border-yellow-400/50",
            glowColor: "shadow-yellow-500/30",
            thumbnailGradient: "from-yellow-600 to-amber-700",
            duration: "12:45",
            resolution: "4K HDR",
            format: "ProRes 422",
            size: "8.7 GB"
        },
        {
            id: 6,
            type: "video",
            title: "Aurora Borealis - ISS",
            description: "Kutup ışıklarının uzaydan görünümü - Real time",
            icon: "✨",
            date: "2025.07.30",
            gradient: "from-teal-500/20 to-cyan-700/20",
            borderColor: "border-teal-400/50",
            glowColor: "shadow-teal-500/30",
            thumbnailGradient: "from-teal-600 to-cyan-800",
            duration: "28:16",
            resolution: "6K RAW",
            format: "Cinema DNG",
            size: "45.1 GB"
        },

        // 3D Modeller
        {
            id: 7,
            type: "3d",
            title: "ISS Tam Modeli",
            description: "Uluslararası Uzay İstasyonu detaylı 3D rekonstrüksiyon",
            icon: "🛰️",
            date: "2025.09.05",
            gradient: "from-indigo-500/20 to-blue-700/20",
            borderColor: "border-indigo-400/50",
            glowColor: "shadow-indigo-500/30",
            thumbnailGradient: "from-indigo-600 to-blue-800",
            resolution: "8K Textures",
            format: "FBX + OBJ",
            size: "2.3 GB"
        },
        {
            id: 8,
            type: "3d",
            title: "Mars Rover Curiosity",
            description: "Tam işlevsel 3D model - Animasyonlu parçalar",
            icon: "🤖",
            date: "2025.08.28",
            gradient: "from-orange-500/20 to-red-600/20",
            borderColor: "border-orange-400/50",
            glowColor: "shadow-orange-500/30",
            thumbnailGradient: "from-orange-600 to-red-700",
            resolution: "4K PBR",
            format: "glTF 2.0",
            size: "892 MB"
        },
        {
            id: 9,
            type: "3d",
            title: "Güneş Sistemi Simülasyonu",
            description: "Gerçek zamanlı orbital mekanik - İnteraktif",
            icon: "☀️",
            date: "2025.09.10",
            gradient: "from-yellow-500/20 to-orange-700/20",
            borderColor: "border-yellow-400/50",
            glowColor: "shadow-yellow-500/30",
            thumbnailGradient: "from-yellow-600 to-orange-800",
            resolution: "Procedural",
            format: "Unity Asset",
            size: "1.7 GB"
        }
    ];

    const filteredItems = galleryItems.filter(item => {
        return selectedCategory === "all" || item.type === selectedCategory;
    });

    const categories = [
        { id: "all", label: "Tümü", icon: "🌟" },
        { id: "photo", label: "Fotoğraflar", icon: "📸" },
        { id: "video", label: "Videolar", icon: "🎬" },
        { id: "3d", label: "3D Modeller", icon: "🎯" }
    ];

    return (
        <div className="min-h-screen relative bg-black">
            {/* 3D Sahnesi */}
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
                {/* Başlık */}
                <div className="text-center mb-16">
                    <h1 className="text-8xl font-bold text-white mb-6">
                        <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
                            GALERİ
                        </span>
                    </h1>
                    <p className="text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                        Uzayın derinliklerinden topladığımız görsel hazineler.
                        Keşiflerimizin en güzel anlarını ve bilimsel verilerini interaktif olarak keşfedin.
                    </p>
                </div>

                {/* İstatistikler */}
                <div className="flex justify-center items-center space-x-12 mb-12">
                    <div className="text-center">
                        <div className="text-4xl font-bold text-purple-400">
                            {galleryItems.filter(i => i.type === 'photo').length}
                        </div>
                        <div className="text-gray-400">Fotoğraf</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl font-bold text-pink-400">
                            {galleryItems.filter(i => i.type === 'video').length}
                        </div>
                        <div className="text-gray-400">Video</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl font-bold text-red-400">
                            {galleryItems.filter(i => i.type === '3d').length}
                        </div>
                        <div className="text-gray-400">3D Model</div>
                    </div>
                </div>

                {/* Kategori Filtreleri */}
                <div className="flex justify-center mb-12">
                    <div className="flex flex-wrap gap-4">
                        {categories.map(category => (
                            <button
                                key={category.id}
                                onClick={() => setSelectedCategory(category.id)}
                                className={`flex items-center space-x-3 px-8 py-4 rounded-full border-2 transition-all duration-300 
                                          ${selectedCategory === category.id
                                        ? 'bg-purple-500 border-purple-400 text-white'
                                        : 'bg-white/5 border-white/20 text-gray-300 hover:border-purple-400'}`}
                            >
                                <span className="text-2xl">{category.icon}</span>
                                <span className="font-medium">{category.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Galeri Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-8xl mx-auto">
                    {filteredItems.map((item, index) => (
                        <MediaCard
                            key={item.id}
                            item={item}
                            index={index}
                            onView={setSelectedItem}
                        />
                    ))}
                </div>

                {/* Alt Bilgi */}
                <div className="text-center mt-20 mb-8">
                    <div className="inline-flex items-center space-x-6 bg-white/5 backdrop-blur-md 
                                  rounded-full px-12 py-6 border border-white/20">
                        <span className="w-4 h-4 bg-purple-400 rounded-full animate-pulse"></span>
                        <span className="text-white text-xl font-medium">
                            Galeri sürekli güncelleniyor
                        </span>
                        <span className="text-purple-400 font-mono text-lg">
                            [{filteredItems.length} öğe]
                        </span>
                        <span className="w-4 h-4 bg-pink-400 rounded-full animate-pulse"></span>
                    </div>

                    <div className="mt-8 text-gray-400">
                        <p className="text-lg">
                            "Her görüntü, evrenin sonsuz güzelliğinin bir parçasıdır."
                            <span className="text-purple-400 ml-2">- Galactic Archive</span>
                        </p>
                    </div>
                </div>
            </div>

            {/* Modal */}
            {selectedItem && (
                <MediaModal
                    item={selectedItem}
                    onClose={() => setSelectedItem(null)}
                />
            )}
        </div>
    );
}