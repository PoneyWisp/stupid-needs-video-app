import React from "react";

interface MobileContainerProps {
  children: React.ReactNode;
  decorations?: React.ReactNode;
}

/**
 * Template responsive pour mobile
 * S'adapte à tous les formats de téléphone
 */
export function MobileContainer({ children, decorations }: MobileContainerProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 relative overflow-hidden">
      {/* Fond décoratif - s'adapte au fond */}
      {decorations && (
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          {decorations}
        </div>
      )}

      {/* Contenu principal - responsive et scrollable */}
      <div className="px-4 py-6">
        {children}
      </div>
    </div>
  );
}
