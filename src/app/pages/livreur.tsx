// ==========================
// 🎬 RÉGLAGES TOURNAGE
// ==========================
// Ici tu modifies UNIQUEMENT les chiffres.
// Tout le reste du code utilise ces constantes.

const DELAI_NOTIFICATION = 2000; // temps avant affichage nouvelle livraison (ms)
const DELAI_ZOOM = 1500;         // temps après notif avant zoom map (ms)
const DUREE_ZOOM = 2500;         // durée animation zoom (ms)
const DELAI_ERREUR = 3000;       // temps après zoom avant message erreur (ms)


// ==========================
// 📦 IMPORTS REACT
// ==========================
// useState → permet de créer des états (variables dynamiques)
// useEffect → permet d'exécuter du code au chargement du composant

import { useState, useEffect } from "react";


// ==========================
// 🚚 COMPOSANT LIVREUR
// ==========================

export function Livreur() {

  // ==========================
  // 🎛 ÉTATS DYNAMIQUES
  // ==========================
  // Ces variables contrôlent ce qui apparaît à l’écran

  const [showNotif, setShowNotif] = useState(false); // affiche la nouvelle commande
  const [zoomOut, setZoomOut] = useState(false);     // déclenche le zoom de la carte
  const [showError, setShowError] = useState(false); // affiche l’erreur moto


  // ==========================
  // ⏱ TIMELINE AUTOMATIQUE
  // ==========================
  // Ce bloc se déclenche UNE SEULE FOIS quand la page charge

  useEffect(() => {

    // Étape 1 → afficher la notification après un délai
    const notifTimer = setTimeout(() => {
      setShowNotif(true);

      // Étape 2 → déclencher le zoom après la notif
      const zoomTimer = setTimeout(() => {
        setZoomOut(true);

        // Étape 3 → afficher message erreur
        const errorTimer = setTimeout(() => {
          setShowError(true);
        }, DELAI_ERREUR);

        return () => clearTimeout(errorTimer);

      }, DELAI_ZOOM);

      return () => clearTimeout(zoomTimer);

    }, DELAI_NOTIFICATION);

    return () => clearTimeout(notifTimer);

  }, []); // [] = ne s’exécute qu’au chargement


  // ==========================
  // 🖥 RENDU VISUEL
  // ==========================

  return (
    <div style={{ fontFamily: "Arial", background: "#f2f2f2", padding: 20 }}>

      {/* TITRE LIVREUR */}
      <h1 style={{ fontSize: 18 }}>LIVREUR #43225</h1>


      {/* COMMANDE ACTUELLE */}
      <div style={{ border: "1px solid black", padding: 10, marginTop: 20 }}>
        <strong>Commande #8421</strong>
        <p>Produit : Glaçon Bio</p>
        <p>Destination : Falaise Nord - 1730m</p>
        <p>Vent : 22 km/h face</p>
        <button>ACCEPTER MISSION</button>
      </div>


      {/* ==========================
          📢 NOUVELLE LIVRAISON
          ========================== */}
      {showNotif && (
        <div style={{ border: "1px solid black", padding: 10, marginTop: 20 }}>
          <strong>Nouvelle livraison</strong>
          <p>Produit : Matcha Bio Premium</p>
          <p>Distance : 14.8 km</p>
          <p>Durée estimée : 3h42</p>
          <p>Dénivelé : +1270m</p>
        </div>
      )}


      {/* ==========================
          ❌ MESSAGE ERREUR
          ========================== */}
      {showError && (
        <div style={{ border: "1px solid red", padding: 10, marginTop: 10 }}>
          ❌ Route non accessible en véhicule<br />
          ⚠ Mode piéton requis
        </div>
      )}


      {/* ==========================
          🗺 CARTE + ANIMATION ZOOM
          ========================== */}
      <div
        style={{
          marginTop: 20,
          position: "relative",
          overflow: "hidden", // empêche débordement pendant zoom
          height: 400
        }}
      >
        <img
          src="/images/Carte livraison.jpg"
          style={{
            width: "100%",
            transform: zoomOut ? "scale(1)" : "scale(1.6)", 
            // scale(1.6) = zoom serré
            // scale(1) = zoom large

            transition: `transform ${DUREE_ZOOM}ms ease-in-out`
            // animation fluide contrôlée par DUREE_ZOOM
          }}
        />


        {/* ==========================
            🏷 LÉGENDE CARTE
            ========================== */}
        <div
          style={{
            position: "absolute",
            bottom: 10,
            left: 10,
            background: "white",
            padding: 8,
            border: "1px solid black",
            fontSize: 12
          }}
        >
          <div><span style={{ color: "green" }}>●</span> Client</div>
          <div><span style={{ color: "blue" }}>●</span> Livreur</div>
          <div><span style={{ color: "red" }}>●</span> Restaurant</div>
        </div>

      </div>

    </div>
  );
}