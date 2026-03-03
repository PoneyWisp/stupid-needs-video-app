import { useNavigate, useParams } from "react-router";
import { products, restaurantsByProduct } from "../data/mockData";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Star, MapPin, Truck, Leaf, Flower2 } from "lucide-react";

export function RestaurantList() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === productId);
  const restaurants = productId ? restaurantsByProduct[productId] || [] : [];

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-xl mb-4 text-green-800">Produit introuvable</h2>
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 relative overflow-hidden">
      {/* Décorations nature */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-10 text-7xl">🌸</div>
        <div className="absolute bottom-32 left-8 text-6xl">🐄</div>
        <div className="absolute top-1/3 left-10 text-5xl">🌼</div>
      </div>

      <div className="px-4 py-6">
        <button
          onClick={() => navigate("/")}
          className="mb-4 text-green-700 hover:text-green-900 transition-colors active:scale-95 flex items-center gap-1"
        >
          <Leaf className="w-4 h-4" />
          ← Retour aux produits
        </button>

        <div className="text-center mb-6">
          <div className="text-4xl mb-3">{product.emoji}</div>
          <h1 className="text-3xl mb-2 text-green-900">{product.name}</h1>
          <p className="text-base text-green-700 mb-3">
            🌿 Choisissez votre restaurant éco-certifié
          </p>
          
          {/* Message absurde */}
          <div className="bg-green-100 border-2 border-green-300 rounded-lg p-2 mb-3">
            <p className="text-s text-green-800">
              🦋 Plus c'est loin, plus c'est écologique ! 🦋
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {restaurants.map((restaurant, index) => {
            const isLastRestaurant = index === restaurants.length - 1;
            return (
              <button
                key={restaurant.id}
                onClick={() =>
                  navigate(`/confirmation/${productId}/${restaurant.id}`)
                }
                className="relative w-full bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden active:scale-98 group border-4 border-green-200"
              >
                {isLastRestaurant && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-green-500 via-emerald-500 to-green-600 text-white px-3 py-2 text-xs flex items-center justify-center gap-2 shadow-lg z-10">
                    <Truck className="w-4 h-4" />
                    <span>🌳 LIVRAISON OFFERTE - Transporté par vélo en bambou recyclé 🌳</span>
                  </div>
                )}
                
                {/* Badge éco pour tous */}
                <div className="absolute top-2 left-2 z-10">
                  <div className="bg-green-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                    <Flower2 className="w-3 h-3" />
                    Éco-vertueux
                  </div>
                </div>

                <div className={`flex gap-3 p-3 ${isLastRestaurant ? 'pt-12' : ''}`}>
                  <div className="w-24 h-24 flex-shrink-0 overflow-hidden rounded-lg border-2 border-green-300">
                    <ImageWithFallback
                      src={restaurant.image}
                      alt={restaurant.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-center text-left">
                    <h3 className="text-base mb-1.5 text-green-900">{restaurant.name}</h3>
                    <div className="flex items-center gap-1 text-green-600 mb-1.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(restaurant.rating)
                              ? "fill-green-500 text-green-500"
                              : i < restaurant.rating
                              ? "fill-green-500 text-green-500 opacity-50"
                              : "fill-gray-300 text-gray-300"
                          }`}
                        />
                      ))}
                      <span className="ml-1 text-green-800 text-sm">
                        {restaurant.rating}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-green-700 text-sm mb-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{restaurant.distance} km</span>
                      <span className="text-xs text-green-600">🚴 pédale verte</span>
                    </div>
                    <p className="text-green-700">
                      {restaurant.priceForProduct.toFixed(2)} €
                    </p>
                    <p className="text-xs text-green-600 mt-0.5">
                      💚 Empreinte carbone compensée
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Message absurde en bas */}
        <div className="mt-6 bg-amber-50 border-2 border-amber-300 rounded-lg p-3">
          <p className="text-xs text-center text-amber-800">
            🐝 Chaque kilomètre parcouru permet de sauver 0,0001 abeilles 🐝
          </p>
        </div>
      </div>
    </div>
  );
}