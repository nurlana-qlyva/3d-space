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


// İletişim Kartı
function ContactCard({ icon, title, info, link, color = "cyan", index }) {
    return (
        <a
            href={link}
            target={link.startsWith('http') ? '_blank' : '_self'}
            rel={link.startsWith('http') ? 'noopener noreferrer' : ''}
            className={`block p-6 rounded-2xl bg-gradient-to-br from-${color}-500/20 to-${color}-700/20 
                        backdrop-blur-xl border-2 border-${color}-400/50 
                        shadow-2xl shadow-${color}-500/30
                        transform transition-all duration-700 hover:scale-105
                        hover:-translate-y-2 group cursor-pointer`}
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
            {/* Arka plan animasyonu */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-white/15 to-white/5 
                          transform -skew-x-12 -translate-x-full group-hover:translate-x-full
                          transition-transform duration-1000 ease-out rounded-2xl"></div>

            <div className="relative flex items-center gap-4">
                <div className="text-4xl group-hover:scale-125 group-hover:rotate-12 
                              transition-transform duration-500">
                    {icon}
                </div>

                <div className="flex-1">
                    <h3 className={`text-lg font-bold text-${color}-300 mb-1 
                                   group-hover:text-white transition-colors duration-300`}>
                        {title}
                    </h3>
                    <div className="text-white text-sm group-hover:text-gray-200 
                                  transition-colors duration-300">
                        {info}
                    </div>
                </div>

                {/* Connection indicator */}
                <div className={`w-3 h-3 bg-${color}-400 rounded-full animate-pulse
                               group-hover:scale-150 transition-transform duration-300`}></div>
            </div>

            {/* Hover pulse effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/0 
                          to-white/0 group-hover:from-white/10 group-hover:to-white/5 
                          transition-all duration-500 pointer-events-none"></div>
        </a>
    );
}

export default function Contact() {
    const contactInfo = [
        {
            icon: "📧",
            title: "Email",
            info: "quluyevanurlana@gmail.com",
            link: "mailto:quluyevanurlana@gmail.com",
            color: "cyan"
        },
        {
            icon: "💼",
            title: "LinkedIn Profilim",
            info: "Profesyonel Ağ",
            link: "https://www.linkedin.com/in/nurlana-quluyeva/",
            color: "blue"
        },
        {
            icon: "💻",
            title: "GitHub Projelerim",
            info: "Kod Deposu",
            link: "https://github.com/nurlana-qlyva",
            color: "purple"
        },
        {
            icon: "📸",
            title: "Instagram",
            info: "cosmicverse3d",
            link: "https://instagram.com/cosmicverse3d",
            color: "pink"
        }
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
            <div className="relative z-10 min-h-screen px-10 py-12 flex flex-col items-center">
                {/* Başlık */}
                <div className="text-center mb-16">
                    <h1 className="text-6xl font-bold text-white mb-6">
                        <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                            İLETİŞİM
                        </span>
                    </h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                        Benimle iletişime geçmek için aşağıdaki formu doldurun veya
                        tercih ettiğiniz iletişim kanalından ulaşın.
                    </p>
                </div>

                {/* İletişim Durumu */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center space-x-4 bg-white/5 backdrop-blur-md 
                                  rounded-full px-8 py-4 border border-white/20">
                        <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></span>
                        <span className="text-white font-medium">
                            İletişim Kanalları Aktif
                        </span>
                        <span className="text-green-400 font-mono text-sm">
                            [ONLINE]
                        </span>
                    </div>
                </div>

                {/* İletişim Kartları */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 w-full max-w-4xl">
                    {contactInfo.map((contact, index) => (
                        <ContactCard
                            key={contact.title}
                            icon={contact.icon}
                            title={contact.title}
                            info={contact.info}
                            link={contact.link}
                            color={contact.color}
                            index={index}
                        />
                    ))}
                </div>

                {/* Alt Bilgi */}
                <div className="text-center mt-16 text-gray-400">
                    <p className="text-sm">
                        Ortalama yanıt süresi: <span className="text-cyan-400">1-2 saat</span> |
                        Başarılı bağlantı oranı: <span className="text-green-400">99.9%</span>
                    </p>
                </div>
            </div>
        </div>
    );
}