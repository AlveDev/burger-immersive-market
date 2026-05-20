import classic from "@/assets/burger-classic.png";
import bacon from "@/assets/burger-bacon.png";
import egg from "@/assets/burger-egg.png";
import spicy from "@/assets/burger-spicy.png";

export type Category = "Burguers" | "Combos" | "Bebidas" | "Sobremesas";

export type Burger = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  longDescription?: string;
  price: number;
  oldPrice?: number;
  calories: number;
  rating: number;
  image: string;
  ingredients: string[];
  category: Category;
  tag?: "Mais pedido" | "Novidade" | "Picante" | "Chef";
  accent: string;
  prepMin: number;
  servings: number;
};

export const burgers: Burger[] = [
  {
    id: "smash-tg",
    name: "Smash T,G",
    tagline: "O lanche perfeito pra quem ta usando a canetinha",
    description:
      "Smash 80g selado em alta temperatura, queijo cheddar derretido, maionese verde da casa e pão brioche dourado na manteiga.",
    longDescription:
      "Nosso smash assinatura: blend bovino 80g prensado em chapa a 280°C para formar a crosta perfeita. Servido em pão brioche tostado na manteiga clarificada, cheddar duplo derretido sob o calor da carne, picles fatiados finos e nossa maionese verde fresca feita todo dia.",
    price: 15,
    oldPrice: 18,
    calories: 540,
    rating: 4.9,
    image: classic,
    ingredients: ["Smash 80g", "Cheddar duplo", "Maionese verde", "Brioche"],
    category: "Burguers",
    tag: "Mais pedido",
    accent: "#ff7a3a",
    prepMin: 12,
    servings: 1,
  },
  {
    id: "x-bacon",
    name: "X-Bacon Lendário",
    tagline: "Bacon crocante até a última mordida",
    description:
      "Blend 160g, bacon caramelizado, cebola crispy, cheddar, onion rings dourados e nossa maionese defumada.",
    longDescription:
      "Para quem ama bacon e textura: blend bovino 160g, bacon caramelizado em mel e shoyu, anéis de cebola empanados na cervejaria local, cheddar inglês curado e maionese defumada com lascas de carvalho.",
    price: 24,
    calories: 820,
    rating: 4.8,
    image: bacon,
    ingredients: ["Blend 160g", "Bacon crocante", "Onion rings", "Cheddar"],
    category: "Burguers",
    tag: "Chef",
    accent: "#ffb347",
    prepMin: 15,
    servings: 1,
  },
  {
    id: "x-egg",
    name: "X-Egg Bacon",
    tagline: "Gema escorrendo no primeiro corte",
    description:
      "Blend 160g, ovo com gema mole, bacon, alface, tomate caqui, queijo prato e pão brioche.",
    longDescription:
      "Combinação clássica elevada: blend bovino 160g, ovo orgânico com gema mole, bacon defumado, alface americana crocante, tomate caqui italiano e queijo prato envelhecido.",
    price: 30,
    calories: 910,
    rating: 5.0,
    image: egg,
    ingredients: ["Blend 160g", "Ovo gema mole", "Bacon", "Salada fresca"],
    category: "Burguers",
    tag: "Novidade",
    accent: "#ffd166",
    prepMin: 14,
    servings: 1,
  },
  {
    id: "spicy",
    name: "Diablo Smash",
    tagline: "Pra quem encara o fogo",
    description:
      "Duplo smash, pepper jack, jalapeños frescos, geleia de pimenta artesanal e maionese chipotle defumada.",
    longDescription:
      "O mais picante da casa: duplo smash 80g+80g, queijo pepper jack apimentado, jalapeños frescos fatiados, geleia de pimenta dedo-de-moça artesanal e maionese chipotle defumada na hora.",
    price: 28,
    calories: 760,
    rating: 4.7,
    image: spicy,
    ingredients: ["Duplo smash", "Pepper jack", "Jalapeño", "Chipotle"],
    category: "Burguers",
    tag: "Picante",
    accent: "#ff3b30",
    prepMin: 14,
    servings: 1,
  },
];

export function findBurger(id: string) {
  return burgers.find((b) => b.id === id);
}

export function relatedBurgers(id: string, limit = 3) {
  return burgers.filter((b) => b.id !== id).slice(0, limit);
}
