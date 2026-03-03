//Définition des types et données mock pour les produits et restaurants
export interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  priceForProduct: number;
  distance: number; // en km
}
export interface Product {
  id: string;
  name: string;
  image: string;
  emoji: string;
}

export const products: Product[] = [
  {
    id: "water",
    name: "Eau de sources",
    image: "/images/Eau.png",
    emoji: "💧",
  },
  {
    id: "chocolate",
    name: "Chocolat artisanal",
    image: "/images/Chocolat chaud.png",
    emoji: "🍫",
  },
  {
    id: "Matcha",
    name: "Matcha éthique",
    image: "/images/Matcha.png",
    emoji: "☕",
  },
  {
    id: "Glaçon",
    name: "Glaçon",
    image: "https://images.unsplash.com/photo-1763647814142-b1eb054d42f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW5kd2ljaCUyMGZyZXNofGVufDF8fHx8MTc3MTU5Nzk4OXww&ixlib=rb-4.1.0&q=80&w=1080",
    emoji: "🧊",
  },
];

export const restaurantsByProduct: Record<string, Restaurant[]> = {
  water: [
    {
      id: "rest3",
      name: "Boulangerie Belle Vue",
      image: "https://images.unsplash.com/photo-1679305548061-50579c9cd971?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWtlcnklMjBzaG9wJTIwZnJvbnR8ZW58MXx8fHwxNzcxNTk3OTkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 3.8,
      priceForProduct: 28.0,
      distance: 0.5,
    },
    {
      id: "rest1",
      name: "Épicerie du Coin",
      image: "https://images.unsplash.com/photo-1752754331999-a20ee211ec20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwc3RvcmVmcm9udCUyMGV4dGVyaW9yfGVufDF8fHx8MTc3MTUwOTE3MXww&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 4.2,
      priceForProduct: 32.0,
      distance: 1.3,
    },
    {
      id: "rest2",
      name: "Café Moderne",
      image: "https://images.unsplash.com/photo-1668765079998-b9d2b4c5d45c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWZlJTIwZXh0ZXJpb3IlMjBtb2Rlcm58ZW58MXx8fHwxNzcxNTk3OTkwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 4.9,
      priceForProduct: 35.0,
      distance: 9.8,
    },
  ],
  chocolate: [
    {
      id: "rest1",
      name: "Épicerie du Coin",
      image: "https://images.unsplash.com/photo-1752754331999-a20ee211ec20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwc3RvcmVmcm9udCUyMGV4dGVyaW9yfGVufDF8fHx8MTc3MTUwOTE3MXww&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 1.5,
      priceForProduct: 22.0,
      distance: 1.2,
    },
    {
      id: "rest3",
      name: "Boulangerie Belle Vue",
      image: "https://images.unsplash.com/photo-1679305548061-50579c9cd971?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWtlcnklMjBzaG9wJTIwZnJvbnR8ZW58MXx8fHwxNzcxNTk3OTkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 3.1,
      priceForProduct: 26.0,
      distance: 0.5,
    },
    {
      id: "rest2",
      name: "Café Moderne",
      image: "https://images.unsplash.com/photo-1668765079998-b9d2b4c5d45c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWZlJTIwZXh0ZXJpb3IlMjBtb2Rlcm58ZW58MXx8fHwxNzcxNTk3OTkwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 5.0,
      priceForProduct: 29.0,
      distance: 6.5,
    },
  ],
  Matcha: [
    {
      id: "rest3",
      name: "Boulangerie Belle Vue",
      image: "https://images.unsplash.com/photo-1679305548061-50579c9cd971?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWtlcnklMjBzaG9wJTIwZnJvbnR8ZW58MXx8fHwxNzcxNTk3OTkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 3.9,
      priceForProduct: 18.0,
      distance: 0.8,
    },
    {
      id: "rest2",
      name: "Café Moderne",
      image: "https://images.unsplash.com/photo-1668765079998-b9d2b4c5d45c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWZlJTIwZXh0ZXJpb3IlMjBtb2Rlcm58ZW58MXx8fHwxNzcxNTk3OTkwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 4.7,
      priceForProduct: 24.0,
      distance: 7.2,
    },
  ],
  Glaçon: [
    {
      id: "rest3",
      name: "Boulangerie Belle Vue",
      image: "https://images.unsplash.com/photo-1679305548061-50579c9cd971?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWtlcnklMjBzaG9wJTIwZnJvbnR8ZW58MXx8fHwxNzcxNTk3OTkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 3.7,
      priceForProduct: 38.0,
      distance: 1.5,
    },
    {
      id: "rest1",
      name: "Épicerie du Coin",
      image: "https://images.unsplash.com/photo-1752754331999-a20ee211ec20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwc3RvcmVmcm9udCUyMGV4dGVyaW9yfGVufDF8fHx8MTc3MTUwOTE3MXww&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 4.3,
      priceForProduct: 42.0,
      distance: 3.1,
    },
    {
      id: "rest2",
      name: "Café Moderne",
      image: "https://images.unsplash.com/photo-1668765079998-b9d2b4c5d45c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWZlJTIwZXh0ZXJpb3IlMjBtb2Rlcm58ZW58MXx8fHwxNzcxNTk3OTkwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 4.9,
      priceForProduct: 47.0,
      distance: 7.2,
    },
  ],
  pizza: [
    {
      id: "rest1",
      name: "Épicerie du Coin",
      image: "https://images.unsplash.com/photo-1752754331999-a20ee211ec20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwc3RvcmVmcm9udCUyMGV4dGVyaW9yfGVufDF8fHx8MTc3MTUwOTE3MXww&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 3.6,
      priceForProduct: 45.0,
      distance: 2.0,
    },
    {
      id: "rest4",
      name: "Pizza Express",
      image: "https://images.unsplash.com/photo-1716068107414-fad614ac83a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXN0JTIwZm9vZCUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzcxNDcwNzgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 4.8,
      priceForProduct: 52.0,
      distance: 8.4,
    },
  ],
  sushi: [
    {
      id: "rest4",
      name: "Pizza Express",
      image: "https://images.unsplash.com/photo-1716068107414-fad614ac83a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXN0JTIwZm9vZCUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzcxNDcwNzgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 4.0,
      priceForProduct: 65.0,
      distance: 1.8,
    },
    {
      id: "rest5",
      name: "Tokyo Sushi",
      image: "https://images.unsplash.com/photo-1752754331999-a20ee211ec20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwc3RvcmVmcm9udCUyMGV4dGVyaW9yfGVufDF8fHx8MTc3MTUwOTE3MXww&ixlib=rb-4.1.0&q=80&w=1080",
      rating: 4.9,
      priceForProduct: 78.0,
      distance: 9.7,
    },
  ],
};