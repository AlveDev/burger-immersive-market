import classic from "@/assets/burger-classic.png";
import bacon from "@/assets/burger-bacon.png";
import egg from "@/assets/burger-egg.png";
import spicy from "@/assets/burger-spicy.png";

export type Burger = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  calories: number;
  rating: number;
  image: string;
  ingredients: string[];
  tag?: "Mais pedido" | "Novidade" | "Picante" | "Chef";
  accent: string; // hex glow
};

export const burgers: Burger[] = [
  {
    id: "smash-tg",
    name: "Smash T,G",
    tagline: "O lanche perfeito pra quem ta usando a canetinha",
    description:
      "Smash 80g selado em alta temperatura, queijo cheddar derretido, maionese verde da casa e pão brioche dourado na manteiga.",
    price: 15,
    calories: 540,
    rating: 4.9,
    image: classic,
    ingredients: ["Smash 80g", "Cheddar duplo", "Maionese verde", "Brioche"],
    tag: "Mais pedido",
    accent: "#ff7a3a",
  },
  {
    id: "x-bacon",
    name: "X-Bacon Lendário",
    tagline: "Bacon crocante até o último mordida",
    description:
      "Blend 160g, bacon caramelizado, cebola crispy, cheddar, onion rings dourados e nossa maionese defumada.",
    price: 24,
    calories: 820,
    rating: 4.8,
    image: bacon,
    ingredients: ["Blend 160g", "Bacon crocante", "Onion rings", "Cheddar"],
    tag: "Chef",
    accent: "#ffb347",
  },
  {
    id: "x-egg",
    name: "X-Egg Bacon",
    tagline: "Gema escorrendo no primeiro corte",
    description:
      "Blend 160g, ovo com gema mole, bacon, alface, tomate caqui, queijo prato e pão brioche.",
    price: 30,
    calories: 910,
    rating: 5.0,
    image: egg,
    ingredients: ["Blend 160g", "Ovo gema mole", "Bacon", "Salada fresca"],
    tag: "Novidade",
    accent: "#ffd166",
  },
  {
    id: "spicy",
    name: "Diablo Smash",
    tagline: "Pra quem encara o fogo",
    description:
      "Duplo smash, pepper jack, jalapeños frescos, geleia de pimenta artesanal e maionese chipotle defumada.",
    price: 28,
    calories: 760,
    rating: 4.7,
    image: spicy,
    ingredients: ["Duplo smash", "Pepper jack", "Jalapeño", "Chipotle"],
    tag: "Picante",
    accent: "#ff3b30",
  },
];
