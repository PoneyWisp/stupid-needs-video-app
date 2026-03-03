import { useNavigate } from "react-router";
import { products } from "../data/mockData";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Leaf, Sprout, TreeDeciduous } from "lucide-react";
import { useRef, useState } from "react";

export function ProductSelection() {
  const navigate = useNavigate();
  const clickCountRef = useRef(0);
  const clickTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [titleGlow, setTitleGlow] = useState(false);

  const handleTitleClick = () => {
    clickCountRef.current += 1;

    // Clear previous timeout
    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current);
    }

    // Visual feedback
    setTitleGlow(true);
    setTimeout(() => setTitleGlow(false), 200);

    // Check if clicked 3 times within 2 seconds
    if (clickCountRef.current === 3) {
      navigate("/driver-intranet");
      clickCountRef.current = 0;
    } else {
      // Reset counter after 2 seconds
      clickTimeoutRef.current = setTimeout(() => {
        clickCountRef.current = 0;
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 relative overflow-hidden">
      {/* Fond décoratif nature absurde */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-5 text-8xl">🌻</div>
        <div className="absolute top-32 right-8 text-6xl">🐄</div>
        <div className="absolute bottom-20 left-12 text-7xl">🌳</div>
        <div className="absolute top-1/2 right-20 text-5xl">🌿</div>
        <div className="absolute bottom-40 right-1/4 text-6xl">🦋</div>
        <div className="absolute top-20 left-1/3 text-5xl">🌾</div>
      </div>

      <div className="px-4 py-6">
        {/* En-tête éco-absurde */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Leaf className="w-8 h-8 text-green-600 animate-bounce" />
            <h1
              onClick={handleTitleClick}
              className={`text-4xl text-green-800 cursor-pointer transition-all duration-200 ${
                titleGlow ? "scale-110 brightness-125" : ""
              }`}
            >
              Stupid Needs
            </h1>
            <Sprout className="w-8 h-8 text-green-600 animate-bounce" style={{ animationDelay: '0.2s' }} />
          </div>
          <div className="bg-green-100 border-2 border-green-400 rounded-full px-4 py-2 inline-block mb-3">
            <p className="text-xs text-green-800 flex items-center gap-2">
              <TreeDeciduous className="w-4 h-4" />
              100% ÉCO-RESPONSABLE 🌍 CARBON NEUTRAL
            </p>
          </div>
          <p className="text-base text-green-700 mb-2">
            🌱 Chaque commande plante 0,003 arbres 🌱
          </p>
          <p className="text-xs text-green-600 italic">
            *Livraison en livreur dévouer alimenté par énergie solaire bio-équitable
          </p>
        </div>

        {/* Badge absurde */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-3 rounded-xl mb-6 shadow-lg">
          <p className="text-center text-sm">
            🐄 Nos produits sont livrés dans des emballages compostables tissés à la main par des artisans locaux 🐄
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {products.map((product) => (
            <button
              key={product.id}
              onClick={() => navigate(`/restaurants/${product.id}`)}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 active:scale-95 bg-white border-4 border-green-200"
            >
              <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full z-10">
                🌿 BIO
              </div>
              <div className="aspect-square overflow-hidden">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-4 text-center bg-gradient-to-b from-white to-green-50">
                <div className="text-3xl mb-1">{product.emoji}</div>
                <h3 className="text-base text-green-900">{product.name}</h3>
                <p className="text-xs text-green-600 mt-1">♻️ Écologique</p>
              </div>
            </button>
          ))}
        </div>

        {/* Footer absurde */}
        <div className="mt-6 text-center">
          <div className="bg-amber-100 border-2 border-amber-400 rounded-lg p-3">
            <p className="text-xs text-amber-800">
              🌻 Certifié par l'Association Internationale des Vaches Heureuses™ 🌻
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}