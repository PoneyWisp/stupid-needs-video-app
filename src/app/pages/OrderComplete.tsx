import { useNavigate } from "react-router-dom";
import { MobileContainer } from "../components/layouts/MobileContainer";
import { CheckCircle2, Leaf, TreePine, Flower } from "lucide-react";

export function OrderComplete() {
  const navigate = useNavigate();

  return (
    <MobileContainer
      decorations={
        <>
          <div className="absolute top-10 left-8 text-8xl animate-pulse">🌻</div>
          <div className="absolute bottom-16 right-10 text-9xl">🐄</div>
          <div className="absolute top-1/4 right-12 text-7xl animate-bounce">🦋</div>
          <div className="absolute bottom-1/3 left-10 text-6xl">🌸</div>
          <div className="absolute top-2/3 right-1/4 text-5xl animate-pulse" style={{ animationDelay: '1s' }}>🌿</div>
        </>
      }
    >
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-full max-w-sm">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-4 border-green-400">
            <div className="bg-gradient-to-r from-green-600 via-emerald-600 to-green-700 p-8 text-white text-center relative">
              <CheckCircle2 className="w-16 h-16 mx-auto mb-3 animate-pulse" />
              <div className="absolute top-3 left-3">🌱</div>
              <div className="absolute top-3 right-3">🌱</div>
              <div className="absolute bottom-3 left-3">🍃</div>
              <div className="absolute bottom-3 right-3">🍃</div>
              <h1 className="text-2xl mb-1">Commande validée !</h1>
              <p className="text-green-100 text-sm">🌍 Merci pour votre geste écologique</p>
            </div>

            <div className="p-6 text-center">
              {/* Section livreur écolo absurde */}
              <div className="mb-6">
                <div className="text-5xl mb-3 animate-bounce">🚴</div>
                <p className="text-lg text-green-800 leading-relaxed mb-3">
                  Notre livreur dévoué se charge désormais de la livraison
                </p>
                <div className="bg-green-100 border-2 border-green-300 rounded-lg p-3 mb-3">
                  <p className="text-xs text-green-800">
                    🌿 Utilisation d'un livreur 100% biodégradable, propulsé par l'énergie positive de la nature 🌿
                  </p>
                </div>
              </div>

              {/* Impact environnemental grotesque */}
              <div className="bg-amber-50 border-2 border-amber-400 rounded-xl p-4 mb-6">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <TreePine className="w-5 h-5 text-green-600" />
                  <p className="text-sm text-amber-900">Votre impact écologique</p>
                  <Flower className="w-5 h-5 text-green-600" />
                </div>
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div className="bg-white rounded-lg p-2 border border-green-300">
                    <p className="text-2xl mb-1">🌳</p>
                    <p className="text-xs text-green-700">0,003 arbres plantés</p>
                  </div>
                  <div className="bg-white rounded-lg p-2 border border-green-300">
                    <p className="text-2xl mb-1">🐝</p>
                    <p className="text-xs text-green-700">0,5 abeilles sauvées</p>
                  </div>
                  <div className="bg-white rounded-lg p-2 border border-green-300">
                    <p className="text-2xl mb-1">💚</p>
                    <p className="text-xs text-green-700">42g CO₂ compensés</p>
                  </div>
                  <div className="bg-white rounded-lg p-2 border border-green-300">
                    <p className="text-2xl mb-1">🦋</p>
                    <p className="text-xs text-green-700">1 papillon heureux</p>
                  </div>
                </div>
                <p className="text-xs text-amber-700 italic">
                  *Calculé par notre algorithme éco-quantique certifié par les vaches bio du Jura
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-green-50 rounded-lg border-2 border-green-300">
                  <p className="text-green-700 text-xs mb-1 flex items-center justify-center gap-1">
                    <Leaf className="w-3 h-3" />
                    Temps estimé
                  </p>
                  <p className="text-xl text-green-800">20-30 min</p>
                  <p className="text-xs text-green-600 mt-1">
                    (peut varier selon la bienveillance des nuages)
                  </p>
                </div>

                {/* Message final absurde */}
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-3 rounded-lg">
                  <p className="text-xs">
                    🐄 Félicitations ! Votre commande a rendu 3 vaches plus heureuses 🐄
                  </p>
                </div>

                <button
                  onClick={() => navigate("/")}
                  className="w-full py-3 bg-gradient-to-r from-green-600 via-emerald-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:via-emerald-700 hover:to-green-800 transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 flex items-center justify-center gap-2"
                >
                  <Leaf className="w-5 h-5" />
                  Retour à l'accueil
                </button>
              </div>

              <p className="text-xs text-green-600 mt-4">
                🌻 Merci de contribuer à un monde plus vert (et plus stupide) 🌻
              </p>
            </div>
          </div>
        </div>
      </div>
    </MobileContainer>
  );
}