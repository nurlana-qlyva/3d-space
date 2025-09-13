import { PageNavigation } from "./components/Pagination";

export default function App() {

  return (
    <div className="w-screen h-screen bg-black">
      {/* Sabit UI Elementleri */}
      <div className="fixed top-8 left-8 z-50">
        <div className="text-white text-2xl font-bold">
          CosmicVerse<span className="text-purple-500">3D</span>
        </div>
      </div>
      <PageNavigation />
    </div>
  );
}
