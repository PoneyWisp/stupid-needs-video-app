import { useNavigate, useParams } from "react-router";
import { products, restaurantsByProduct } from "../data/mockData";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Leaf, Recycle, Sprout } from "lucide-react";

export function OrderConfirmation() {
  const { productId, restaurantId } = useParams<{
    productId: string;
    restaurantId: string;
  }>();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === productId);
  const restaurants = productId ? restaurantsByProduct[productId] || [] : [];
  const restaurant = restaurants.find((r) => r.id === restaurantId);

  if (!product || !restaurant) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-xl mb-4 text-green-800">Commande introuvable</h2>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors active:scale-95"
          >
            Retour à l'accueil
          </button>
        </div>
      </div>
    );
  }

  // Vérifier si c'est le dernier restaurant (le plus loin, donc livraison offerte)
  const isLastRestaurant =
    restaurants.indexOf(restaurant) === restaurants.length - 1;
  const deliveryFee = isLastRestaurant ? 0 : 0.5;
  const serviceFee = 0;
  const subtotal = restaurant.priceForProduct;
  const total = subtotal + deliveryFee + serviceFee;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 relative overflow-hidden">
      {/* Décorations */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-16 left-6 text-6xl">🌻</div>
        <div className="absolute bottom-24 right-8 text-7xl">🐄</div>
        <div className="absolute top-1/2 right-12 text-5xl">🌿</div>
      </div>

      <div className="px-4 py-6">
        <button
          onClick={() => navigate(`/restaurants/${productId}`)}
          className="mb-4 text-green-700 hover:text-green-900 transition-colors active:scale-95 flex items-center gap-1"
        >
          <Leaf className="w-4 h-4" />
          ← Retour aux restaurants
        </button>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-4 border-green-300">
          <div className="bg-gradient-to-r from-green-600 via-emerald-600 to-green-700 p-6 text-white text-center relative">
            <div className="absolute top-2 right-2 animate-bounce">🌱</div>
            <div className="absolute bottom-2 left-2 animate-bounce" style={{ animationDelay: '0.3s' }}>🦋</div>
            <h1 className="text-2xl mb-1">Confirmation de commande</h1>
            <p className="text-green-100 text-sm">
              🌍 Vérifiez votre commande éco-responsable
            </p>
          </div>

          {/* Message absurde sur l'impact écologique */}
          <div className="bg-green-100 p-3 border-b-2 border-green-300">
            <p className="text-xs text-center text-green-800">
              ♻️ Cette commande sauvera approximativement 0,00042 pandas 🐼
            </p>
          </div>

          <div className="p-5">
            <div className="mb-6">
              <h2 className="text-lg mb-3 text-green-900 flex items-center gap-2">
                <Sprout className="w-5 h-5 text-green-600" />
                Votre commande bio-certifiée
              </h2>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border-2 border-green-200">
                <div className="w-16 h-16 flex-shrink-0 overflow-hidden rounded-lg border-2 border-green-300">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-base text-green-900">{product.name}</p>
                  <p className="text-green-700 text-sm">Quantité: 1</p>
                  <p className="text-xs text-green-600">🌿 Emballage en fibres de coco recyclées</p>
                </div>
                <p className="text-base text-green-800">{subtotal.toFixed(2)} €</p>
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-lg mb-3 text-green-900 flex items-center gap-2">
                <Recycle className="w-5 h-5 text-green-600" />
                Restaurant éco-partenaire
              </h2>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border-2 border-green-200">
                <div className="w-16 h-16 flex-shrink-0 overflow-hidden rounded-lg border-2 border-green-300">
                  <ImageWithFallback
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-base text-green-900">{restaurant.name}</p>
                  <p className="text-green-700 text-sm">{restaurant.distance} km 🚴</p>
                  <p className="text-xs text-green-600">✨ Certifié commerce équitable</p>
                </div>
              </div>
            </div>

            {/* Impact écologique absurde */}
            <div className="mb-6 bg-amber-50 border-2 border-amber-300 rounded-lg p-3">
              <p className="text-xs text-center text-amber-800 mb-2">
                🌳 Impact environnemental de votre commande 🌳
              </p>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-xl">🌊</p>
                  <p className="text-xs text-amber-700">-0,2L H₂O économisés</p>
                </div>
                <div>
                  <p className="text-xl">☁️</p>
                  <p className="text-xs text-amber-700">+12kg CO₂ compensés*</p>
                </div>
                <div>
                  <p className="text-xl">🐝</p>
                  <p className="text-xs text-amber-700">3 abeilles nourries</p>
                </div>
              </div>
              <p className="text-xs text-amber-600 italic mt-2 text-center">
                *par nos forêts partenaires au Groenland
              </p>
            </div>

            <div className="border-t-2 border-green-200 pt-5 mb-6">
              <h2 className="text-lg mb-3 text-green-900">Récapitulatif durable</h2>
              <div className="space-y-2">
                <div className="flex justify-between text-gray-700 text-sm">
                  <span>Sous-total</span>
                  <span>{subtotal.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between text-gray-700 text-sm">
                  <span>Frais de livraison verte 🚴</span>
                  <span
                    className={
                      isLastRestaurant ? "text-green-700" : ""
                    }
                  >
                    {isLastRestaurant ? "Offert ! 🎉" : `${deliveryFee.toFixed(2)} €`}
                  </span>
                </div>
                {isLastRestaurant && (
                  <div className="bg-green-100 border border-green-300 rounded p-2">
                    <p className="text-xs text-green-800 text-center">
                      🌳 Livraison gratuite car vous encouragez le commerce local longue distance ! 🌳
                    </p>
                  </div>
                )}
                {serviceFee > 0 && (
                  <div className="flex justify-between text-gray-700 text-sm">
                    <span>Frais de service</span>
                    <span>{serviceFee.toFixed(2)} €</span>
                  </div>
                )}
                <div className="border-t-2 border-green-300 pt-2 mt-3">
                  <div className="flex justify-between text-xl">
                    <span className="text-green-900">Total vert</span>
                    <span className="text-green-700">
                      {total.toFixed(2)} €
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => navigate("/complete")}
              className="w-full py-3.5 bg-gradient-to-r from-green-600 via-emerald-600 to-green-700 text-white text-lg rounded-lg hover:from-green-700 hover:via-emerald-700 hover:to-green-800 transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 flex items-center justify-center gap-2"
            >
              <Leaf className="w-5 h-5" />
              Valider ma commande écologique
              <Leaf className="w-5 h-5" />
            </button>
            
            <p className="text-xs text-center text-green-600 mt-3">
              🌿 Paiement sécurisé par blockchain végétale 🌿
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}