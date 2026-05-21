import classic from "@/assets/burger-classic.png";
import bacon from "@/assets/burger-bacon.png";
import egg from "@/assets/burger-egg.png";
import spicy from "@/assets/burger-spicy.png";

export type Category = "Burguers" | "Combos" | "Porções" | "Bebidas" | "Sobremesas" | "Kids" | "Molhos" | "Açaí" | "Milk Shake";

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
  tag?: "Mais pedido" | "Novidade" | "Picante" | "Chef" | "Vegetariano";
  accent: string;
  prepMin: number;
  servings: number;
  available?: boolean;
};

// Cardápio real do MHouse Burguer (Instadelivery)
export const burgers: Burger[] = [
  // ─── BURGUERS ─────────────────────────────────────────
  {
    id: "smash-tg", name: "Smash T,G",
    tagline: "O lanche perfeito pra quem ta usando a canetinha",
    description: "Smash 80g, carne fininha e muito saborosa, maionese verde, pão brioche e queijo cheddar.",
    longDescription: "Nosso smash assinatura: blend bovino 80g prensado em chapa a 280°C para formar a crosta perfeita. Pão brioche tostado na manteiga, cheddar derretido e nossa famosa maionese verde feita todo dia.",
    price: 15, oldPrice: 18, calories: 540, rating: 4.9, image: classic,
    ingredients: ["Smash 80g", "Cheddar", "Maionese verde", "Brioche"],
    category: "Burguers", tag: "Mais pedido", accent: "#ff7a3a", prepMin: 12, servings: 1,
  },
  {
    id: "x-burguer", name: "X-Burguer",
    tagline: "O clássico que nunca falha",
    description: "Hambúrguer 160g, maionese verde, pão e queijo de sua escolha.",
    price: 20, calories: 620, rating: 4.8, image: classic,
    ingredients: ["Blend 160g", "Queijo", "Maionese verde", "Pão"],
    category: "Burguers", accent: "#ff9b3a", prepMin: 12, servings: 1,
  },
  {
    id: "x-bacon", name: "X-Bacon",
    tagline: "Bacon crocante até a última mordida",
    description: "Hambúrguer 160g, maionese verde, bacon, pão e queijo de sua escolha.",
    price: 24, calories: 820, rating: 4.8, image: bacon,
    ingredients: ["Blend 160g", "Bacon", "Queijo", "Maionese verde"],
    category: "Burguers", tag: "Chef", accent: "#ffb347", prepMin: 14, servings: 1,
  },
  {
    id: "x-egg-bacon", name: "X-Egg Bacon",
    tagline: "Gema escorrendo no primeiro corte",
    description: "Hambúrguer 160g, maionese verde, ovo, bacon, alface e tomate, pão e queijo.",
    price: 30, calories: 910, rating: 5.0, image: egg,
    ingredients: ["Blend 160g", "Ovo", "Bacon", "Salada"],
    category: "Burguers", tag: "Novidade", accent: "#ffd166", prepMin: 14, servings: 1,
  },
  {
    id: "x-duplo", name: "X-Duplo",
    tagline: "Dobro de carne, dobro da experiência",
    description: "2 hambúrgueres 160g, maionese verde, pão e queijo de sua escolha.",
    price: 30, calories: 980, rating: 4.7, image: classic,
    ingredients: ["2x Blend 160g", "Queijo", "Maionese verde"],
    category: "Burguers", accent: "#e67343", prepMin: 15, servings: 1,
  },
  {
    id: "onion-bacon", name: "Onion Bacon",
    tagline: "+ Vendido — o queridinho da casa",
    description: "Hambúrguer 160g, maionese verde, 3 onions, barbecue, bacon, pão e queijo.",
    price: 29, calories: 880, rating: 4.9, image: bacon,
    ingredients: ["Blend 160g", "3 Onions", "Bacon", "BBQ"],
    category: "Burguers", tag: "Mais pedido", accent: "#d4753a", prepMin: 15, servings: 1,
  },
  {
    id: "super-onion", name: "Super Onion",
    tagline: "Para os apaixonados por crocância",
    description: "2 hambúrgueres 160g, maionese verde, 3 onions, barbecue, bacon, pão e queijo.",
    price: 38, calories: 1180, rating: 4.8, image: bacon,
    ingredients: ["2x Blend 160g", "3 Onions", "Bacon", "BBQ"],
    category: "Burguers", accent: "#c46535", prepMin: 16, servings: 1,
  },
  {
    id: "triplo-bacon", name: "Triplo Bacon",
    tagline: "Triplo desafio, triplo prazer",
    description: "3 hambúrgueres 160g, maionese verde, bacon, pão e queijo de sua escolha.",
    price: 39, calories: 1320, rating: 4.7, image: bacon,
    ingredients: ["3x Blend 160g", "Bacon", "Queijo"],
    category: "Burguers", accent: "#b85530", prepMin: 17, servings: 1,
  },
  {
    id: "especial-chicken", name: "Especial Chicken",
    tagline: "Frango empanado dourado e crocante",
    description: "Filé de frango empanado, cheddar, molho rose, picles e alface americano.",
    price: 29, calories: 720, rating: 4.6, image: classic,
    ingredients: ["Frango empanado", "Cheddar", "Molho rose", "Alface"],
    category: "Burguers", accent: "#e8a838", prepMin: 14, servings: 1,
  },
  {
    id: "nacho-burger", name: "Nacho Burger",
    tagline: "Cheddar cremoso encontra crocância",
    description: "Hambúrguer 160g, maionese verde, cheddar cremoso e nachos.",
    price: 26, calories: 780, rating: 4.5, image: spicy,
    ingredients: ["Blend 160g", "Cheddar cremoso", "Nachos"],
    category: "Burguers", accent: "#f7a437", prepMin: 13, servings: 1,
  },
  {
    id: "duplo-smash-mhb", name: "Duplo Smash MHB",
    tagline: "Picante na medida certa",
    description: "2 smash 80g, fatias de bacon e geleia de pimenta.",
    price: 28, calories: 720, rating: 4.8, image: spicy,
    ingredients: ["2x Smash 80g", "Bacon", "Geleia de pimenta"],
    category: "Burguers", tag: "Picante", accent: "#ff3b30", prepMin: 13, servings: 1,
  },
  {
    id: "veg-mhb", name: "VEG MHB",
    tagline: "100% vegetal, 100% sabor",
    description: "Hambúrguer 110g vegetal, maionese verde, 3 cebolas empanadas, alface americano e tomate.",
    price: 29, calories: 540, rating: 4.6, image: classic,
    ingredients: ["Hambúrguer vegetal 110g", "3 Cebolas empanadas", "Alface", "Tomate"],
    category: "Burguers", tag: "Vegetariano", accent: "#9ec97a", prepMin: 14, servings: 1,
  },
  {
    id: "fish-house", name: "Fish House",
    tagline: "Tilápia empanada — leveza e crocância",
    description: "Filé de tilápia empanado, pão brioche, maionese verde, alface americano e tomate.",
    price: 28, calories: 690, rating: 4.6, image: classic,
    ingredients: ["Tilápia empanada", "Brioche", "Alface", "Tomate"],
    category: "Burguers", tag: "Novidade", accent: "#5cb3d9", prepMin: 14, servings: 1,
  },
  {
    id: "crispy-cheddar-mhb", name: "Crispy Cheddar MHB",
    tagline: "Vício total — cheddar empanado por cima",
    description: "Hambúrguer 160g, maionese verde, queijo cheddar fatiado, 250g de cheddar empanado.",
    price: 32, calories: 1080, rating: 4.9, image: bacon,
    ingredients: ["Blend 160g", "Cheddar fatiado", "Cheddar empanado 250g"],
    category: "Burguers", tag: "Novidade", accent: "#f5a82a", prepMin: 15, servings: 1,
  },
  {
    id: "crispy-mussa-mhb", name: "Crispy Mussa MHB",
    tagline: "Doce e salgado em equilíbrio perfeito",
    description: "Hambúrguer 160g, ketchup de goiabada, fatias de bacon, queijo prato e mussarela empanada.",
    price: 34, calories: 1120, rating: 4.8, image: bacon,
    ingredients: ["Blend 160g", "Ketchup de goiabada", "Bacon", "Mussarela empanada"],
    category: "Burguers", tag: "Chef", accent: "#e8742e", prepMin: 16, servings: 1,
  },

  // ─── KIDS ─────────────────────────────────────────────
  {
    id: "burguer-kids", name: "Burguer Kids",
    tagline: "Especial para os pequenos",
    description: "Hambúrguer de 80g, pão, queijo e maionese.",
    price: 15, calories: 380, rating: 4.7, image: classic,
    ingredients: ["Hambúrguer 80g", "Queijo", "Pão", "Maionese"],
    category: "Kids", accent: "#ffc857", prepMin: 10, servings: 1,
  },

  // ─── COMBOS ───────────────────────────────────────────
  {
    id: "combo-familia", name: "Combo Família",
    tagline: "Para reunir todo mundo",
    description: "2 x-bacon, 1 x-duplo, 2 batatas palito e 1 refri 2 litros.",
    price: 105, calories: 2800, rating: 4.9, image: bacon,
    ingredients: ["2 X-Bacon", "1 X-Duplo", "2 Batatas", "Refri 2L"],
    category: "Combos", tag: "Chef", accent: "#ff8a3a", prepMin: 20, servings: 4,
  },
  {
    id: "combo-bacon-casal", name: "Combo Bacon Casal",
    tagline: "Bacon a dois",
    description: "2 X-Bacon + 1 batata palito + 1 refri 1 litro (acompanha maionese verde especial).",
    price: 63, calories: 1640, rating: 4.8, image: bacon,
    ingredients: ["2 X-Bacon", "1 Batata", "Refri 1L"],
    category: "Combos", accent: "#ff9c3a", prepMin: 18, servings: 2,
  },
  {
    id: "combo-onion-bacon", name: "Combo Onion Bacon",
    tagline: "Combo individual completo",
    description: "1 onion bacon + batata palito + refri 350ml (acompanha maionese verde especial).",
    price: 43, calories: 1180, rating: 4.7, image: bacon,
    ingredients: ["Onion Bacon", "Batata palito", "Refri 350ml"],
    category: "Combos", accent: "#e87b35", prepMin: 16, servings: 1,
  },
  {
    id: "combo-xburguer", name: "Combo X-Burguer",
    tagline: "O clássico mais o combo completo",
    description: "1 X-burguer + batata palito + refri 350ml (acompanha maionese verde especial).",
    price: 33, calories: 980, rating: 4.7, image: classic,
    ingredients: ["X-Burguer", "Batata palito", "Refri 350ml"],
    category: "Combos", accent: "#ffaa40", prepMin: 14, servings: 1,
  },
  {
    id: "combo-xduplo", name: "Combo X-Duplo",
    tagline: "Dobro de carne, combo completo",
    description: "1 X-Duplo + batata palito + refri 350ml (acompanha maionese verde especial).",
    price: 43, calories: 1340, rating: 4.7, image: classic,
    ingredients: ["X-Duplo", "Batata palito", "Refri 350ml"],
    category: "Combos", accent: "#e89240", prepMin: 16, servings: 1,
  },

  // ─── PORÇÕES ──────────────────────────────────────────
  { id: "bolinho-carne", name: "Bolinho de Carne", tagline: "Porção 8 unidades", description: "Porção com 8 unidades, acompanha maionese verde 30ml.", price: 16, calories: 420, rating: 4.7, image: classic, ingredients: ["Bolinho 8un", "Maionese verde"], category: "Porções", accent: "#d49035", prepMin: 12, servings: 2 },
  { id: "coxinha-frango", name: "Coxinha de Frango", tagline: "Porção 8 unidades", description: "Porção com 8 unidades, acompanha maionese verde 30ml.", price: 16, calories: 460, rating: 4.7, image: classic, ingredients: ["Coxinha 8un", "Maionese verde"], category: "Porções", accent: "#e0a73a", prepMin: 12, servings: 2 },
  { id: "batata-palito", name: "Batata Palito", tagline: "200g crocante", description: "200g de batata, acompanha maionese verde 30ml.", price: 10, calories: 380, rating: 4.8, image: classic, ingredients: ["Batata 200g", "Maionese verde"], category: "Porções", accent: "#ffc857", prepMin: 8, servings: 1 },
  { id: "bolinho-queijo", name: "Bolinho de Queijo", tagline: "Porção 8 unidades", description: "Porção com 8 unidades, acompanha maionese verde 30ml.", price: 16, calories: 410, rating: 4.6, image: classic, ingredients: ["Bolinho queijo 8un"], category: "Porções", accent: "#f0c243", prepMin: 12, servings: 2 },
  { id: "onion-rings", name: "Onion Rings", tagline: "10 anéis empanados", description: "10 unidades de cebola empanada, acompanha maionese verde 30ml.", price: 17, calories: 480, rating: 4.7, image: classic, ingredients: ["Cebola 10un"], category: "Porções", accent: "#e89545", prepMin: 10, servings: 2 },
  { id: "dadinho-tapioca", name: "Dadinho de Tapioca", tagline: "Com geleia de pimenta", description: "10 unidades acompanhada de geleia de pimenta ou melaço de cana.", price: 19, calories: 360, rating: 4.6, image: classic, ingredients: ["Tapioca 10un", "Geleia"], category: "Porções", accent: "#ffd166", prepMin: 10, servings: 2 },
  { id: "coxinha-sem-massa", name: "Coxinha Sem Massa", tagline: "6 unidades", description: "6 unidades, acompanha maionese verde.", price: 29, calories: 540, rating: 4.5, image: classic, ingredients: ["Coxinha 6un"], category: "Porções", accent: "#e8a838", prepMin: 12, servings: 2 },
  { id: "tirinhas-frango", name: "Tirinhas de Frango", tagline: "10 tiras crocantes", description: "10 unidades de tiras de frango empanado, acompanha molho rose.", price: 16, calories: 510, rating: 4.7, image: classic, ingredients: ["Tirinhas 10un", "Molho rose"], category: "Porções", accent: "#e8a838", prepMin: 11, servings: 2 },
  { id: "adicional-cheddar", name: "Adicional Cheddar", tagline: "Extra cremoso", description: "Adicional de cheddar cremoso.", price: 9.5, calories: 180, rating: 4.8, image: classic, ingredients: ["Cheddar"], category: "Porções", accent: "#f5a82a", prepMin: 3, servings: 1 },
  { id: "adicional-bacon", name: "Adicional Bacon", tagline: "Crocância extra", description: "Adicional de bacon.", price: 9.5, calories: 220, rating: 4.9, image: bacon, ingredients: ["Bacon"], category: "Porções", accent: "#d4753a", prepMin: 3, servings: 1 },

  // ─── BEBIDAS ──────────────────────────────────────────
  { id: "coca-lata", name: "Coca Cola Lata", tagline: "Gelada", description: "Coca-Cola lata 350ml gelada.", price: 7, calories: 140, rating: 4.9, image: classic, ingredients: ["350ml"], category: "Bebidas", accent: "#d62828", prepMin: 1, servings: 1 },
  { id: "coca-zero-lata", name: "Coca Cola Zero Lata", tagline: "Gelada · sem açúcar", description: "Coca-Cola Zero lata 350ml gelada.", price: 7, calories: 0, rating: 4.8, image: classic, ingredients: ["350ml"], category: "Bebidas", accent: "#222", prepMin: 1, servings: 1 },
  { id: "coca-1l", name: "Coca Cola 1 Litro", tagline: "Gelada", description: "Coca-Cola 1L gelada.", price: 12, calories: 400, rating: 4.8, image: classic, ingredients: ["1L"], category: "Bebidas", accent: "#d62828", prepMin: 1, servings: 3 },
  { id: "coca-zero-1l", name: "Coca Cola Zero 1L", tagline: "Gelada · sem açúcar", description: "Coca-Cola Zero 1L gelada.", price: 12, calories: 0, rating: 4.7, image: classic, ingredients: ["1L"], category: "Bebidas", accent: "#222", prepMin: 1, servings: 3 },
  { id: "coca-2l", name: "Coca Cola 2 Litros", tagline: "Para a família", description: "Coca-Cola 2L gelada.", price: 18, calories: 800, rating: 4.8, image: classic, ingredients: ["2L"], category: "Bebidas", accent: "#d62828", prepMin: 1, servings: 6 },
  { id: "guarana-lata", name: "Guaraná Antarctica Lata", tagline: "Gelado", description: "Guaraná Antarctica lata 350ml.", price: 7, calories: 150, rating: 4.7, image: classic, ingredients: ["350ml"], category: "Bebidas", accent: "#3aa847", prepMin: 1, servings: 1 },
  { id: "guarana-zero-lata", name: "Guaraná Zero Lata", tagline: "Gelado · sem açúcar", description: "Guaraná Antarctica Zero lata 350ml.", price: 7, calories: 0, rating: 4.6, image: classic, ingredients: ["350ml"], category: "Bebidas", accent: "#2d8a38", prepMin: 1, servings: 1 },
  { id: "guarana-1l", name: "Guaraná Antarctica 1L", tagline: "Gelado", description: "Guaraná 1L gelado.", price: 10, calories: 420, rating: 4.7, image: classic, ingredients: ["1L"], category: "Bebidas", accent: "#3aa847", prepMin: 1, servings: 3 },
  { id: "guarana-2l", name: "Guaraná Antarctica 2L", tagline: "Para a família", description: "Guaraná 2L gelado.", price: 14, calories: 840, rating: 4.7, image: classic, ingredients: ["2L"], category: "Bebidas", accent: "#3aa847", prepMin: 1, servings: 6 },
  { id: "fanta-laranja-lata", name: "Fanta Laranja Lata", tagline: "Gelada", description: "Fanta Laranja lata 350ml.", price: 7, calories: 160, rating: 4.6, image: classic, ingredients: ["350ml"], category: "Bebidas", accent: "#ff8a1f", prepMin: 1, servings: 1 },
  { id: "pepsi-lata", name: "Pepsi Lata 350ml", tagline: "Gelada", description: "Pepsi lata 350ml gelada.", price: 7, calories: 150, rating: 4.5, image: classic, ingredients: ["350ml"], category: "Bebidas", accent: "#0b3d91", prepMin: 1, servings: 1 },
  { id: "pepsi-twist-lata", name: "Pepsi Twist Lata", tagline: "Toque de limão", description: "Pepsi Twist lata 350ml.", price: 7, calories: 150, rating: 4.5, image: classic, ingredients: ["350ml"], category: "Bebidas", accent: "#0b3d91", prepMin: 1, servings: 1 },
  { id: "soda-lata", name: "Soda Lata 350ml", tagline: "Gelada", description: "Soda limonada lata 350ml.", price: 7, calories: 130, rating: 4.5, image: classic, ingredients: ["350ml"], category: "Bebidas", accent: "#a8d65c", prepMin: 1, servings: 1 },
  { id: "soda-italiana", name: "Soda Italiana 500ml", tagline: "Especial da casa", description: "Soda Italiana 500ml.", price: 15, calories: 220, rating: 4.7, image: classic, ingredients: ["500ml"], category: "Bebidas", accent: "#e94560", prepMin: 3, servings: 1 },
  { id: "delvalle-uva-lata", name: "DelValle Uva Lata", tagline: "Suco gelado", description: "DelValle Uva lata 290ml.", price: 7, calories: 130, rating: 4.6, image: classic, ingredients: ["290ml"], category: "Bebidas", accent: "#6a1b9a", prepMin: 1, servings: 1 },
  { id: "delvalle-maracuja-lata", name: "DelValle Maracujá Lata", tagline: "Suco gelado", description: "DelValle Maracujá lata 290ml.", price: 7, calories: 130, rating: 4.6, image: classic, ingredients: ["290ml"], category: "Bebidas", accent: "#ffb300", prepMin: 1, servings: 1 },
  { id: "delvalle-goiaba-lata", name: "DelValle Goiaba Lata", tagline: "Suco gelado", description: "DelValle Goiaba lata 290ml.", price: 7, calories: 130, rating: 4.6, image: classic, ingredients: ["290ml"], category: "Bebidas", accent: "#ec407a", prepMin: 1, servings: 1 },
  { id: "delvalle-pessego-lata", name: "DelValle Pêssego Lata", tagline: "Suco gelado", description: "DelValle Pêssego lata 290ml.", price: 6, calories: 130, rating: 4.5, image: classic, ingredients: ["290ml"], category: "Bebidas", accent: "#ffab40", prepMin: 1, servings: 1 },
  { id: "delvalle-uva-1l", name: "Del Valle Uva 1L", tagline: "Para compartilhar", description: "Del Valle Uva 1L.", price: 12, calories: 420, rating: 4.6, image: classic, ingredients: ["1L"], category: "Bebidas", accent: "#6a1b9a", prepMin: 1, servings: 3 },
  { id: "delvalle-laranja-1l", name: "Del Valle Laranja 1L", tagline: "Para compartilhar", description: "Del Valle Laranja 1L.", price: 12, calories: 420, rating: 4.6, image: classic, ingredients: ["1L"], category: "Bebidas", accent: "#ff8a1f", prepMin: 1, servings: 3 },
  { id: "itubaina-lata", name: "Itubaína Lata", tagline: "Gelada", description: "Itubaína lata 350ml.", price: 7, calories: 140, rating: 4.6, image: classic, ingredients: ["350ml"], category: "Bebidas", accent: "#ffd54f", prepMin: 1, servings: 1 },
  { id: "agua-com-gas", name: "Água com Gás 500ml", tagline: "Gelada", description: "Água mineral com gás 500ml.", price: 5, calories: 0, rating: 4.7, image: classic, ingredients: ["500ml"], category: "Bebidas", accent: "#5cb3d9", prepMin: 1, servings: 1 },
  { id: "agua-sem-gas", name: "Água sem Gás 500ml", tagline: "Gelada", description: "Água mineral sem gás 500ml.", price: 5, calories: 0, rating: 4.7, image: classic, ingredients: ["500ml"], category: "Bebidas", accent: "#5cb3d9", prepMin: 1, servings: 1 },

  // ─── SOBREMESAS ───────────────────────────────────────
  { id: "brownie", name: "Brownie com Pedaços de Chocolate", tagline: "Delicioso e quentinho", description: "Brownie artesanal com pedaços de chocolate.", price: 12, calories: 380, rating: 4.9, image: classic, ingredients: ["Brownie", "Chocolate"], category: "Sobremesas", accent: "#6b3a2a", prepMin: 5, servings: 1 },
  { id: "churros-palitos", name: "Churros Palitos", tagline: "10 unidades", description: "10 palitos de churros acompanhados de doce de leite ou creme de avelã.", price: 16, calories: 520, rating: 4.8, image: classic, ingredients: ["Churros 10un", "Doce de leite"], category: "Sobremesas", accent: "#c9a84c", prepMin: 8, servings: 2 },

  // ─── AÇAÍ & MILK SHAKE ────────────────────────────────
  { id: "acai-500", name: "Açaí 500ml", tagline: "Com 2 complementos", description: "Delicioso açaí 500ml com 2 complementos a sua escolha.", price: 28, calories: 480, rating: 4.8, image: classic, ingredients: ["Açaí 500ml", "2 complementos"], category: "Açaí", accent: "#5b2a82", prepMin: 6, servings: 1 },
  { id: "milkshake-500", name: "Milk Shake 500ml", tagline: "Sabor a sua escolha", description: "Creme americano 500ml com o sabor da sua escolha.", price: 23, calories: 540, rating: 4.8, image: classic, ingredients: ["Creme 500ml"], category: "Milk Shake", accent: "#f6c1c1", prepMin: 6, servings: 1 },

  // ─── MOLHOS EXTRA ─────────────────────────────────────
  { id: "molho-barbecue-120", name: "Barbecue 120ml", tagline: "Potinho 120ml", description: "Molho barbecue 120ml.", price: 7, calories: 90, rating: 4.7, image: classic, ingredients: ["BBQ 120ml"], category: "Molhos", accent: "#a0522d", prepMin: 1, servings: 1 },
  { id: "molho-barbecue-30", name: "Barbecue 30ml", tagline: "Potinho 30ml", description: "Molho barbecue 30ml.", price: 3, calories: 25, rating: 4.7, image: classic, ingredients: ["BBQ 30ml"], category: "Molhos", accent: "#a0522d", prepMin: 1, servings: 1 },
  { id: "molho-rose-120", name: "Molho Rose 120ml", tagline: "Potinho 120ml", description: "Molho rose 120ml.", price: 7, calories: 110, rating: 4.7, image: classic, ingredients: ["Rose 120ml"], category: "Molhos", accent: "#e6a4b4", prepMin: 1, servings: 1 },
  { id: "molho-rose-30", name: "Molho Rose 30ml", tagline: "Potinho 30ml", description: "Molho rose 30ml.", price: 3, calories: 30, rating: 4.7, image: classic, ingredients: ["Rose 30ml"], category: "Molhos", accent: "#e6a4b4", prepMin: 1, servings: 1 },
  { id: "ketchup-heins-120", name: "Ketchup Heinz 120ml", tagline: "Potinho 120ml", description: "Ketchup Heinz 120ml.", price: 7, calories: 90, rating: 4.7, image: classic, ingredients: ["Heinz 120ml"], category: "Molhos", accent: "#d62828", prepMin: 1, servings: 1 },
  { id: "ketchup-goiaba-120", name: "Ketchup de Goiaba 120ml", tagline: "Sabor da casa", description: "Ketchup de goiabada 120ml.", price: 7, calories: 100, rating: 4.8, image: classic, ingredients: ["Goiaba 120ml"], category: "Molhos", accent: "#ec407a", prepMin: 1, servings: 1 },
  { id: "ketchup-goiaba-30", name: "Ketchup de Goiaba 30ml", tagline: "Potinho 30ml", description: "Ketchup de goiabada 30ml.", price: 3, calories: 30, rating: 4.7, image: classic, ingredients: ["Goiaba 30ml"], category: "Molhos", accent: "#ec407a", prepMin: 1, servings: 1 },
  { id: "maionese-verde-120", name: "Maionese Verde 120ml", tagline: "A famosa da casa", description: "Maionese verde especial 120ml.", price: 7, calories: 120, rating: 5.0, image: classic, ingredients: ["Maionese 120ml"], category: "Molhos", accent: "#9ec97a", prepMin: 1, servings: 1 },
  { id: "maionese-verde-30", name: "Maionese Verde 30ml", tagline: "Potinho 30ml", description: "Maionese verde especial 30ml.", price: 3, calories: 35, rating: 5.0, image: classic, ingredients: ["Maionese 30ml"], category: "Molhos", accent: "#9ec97a", prepMin: 1, servings: 1 },
];

// Helper for combined catalog (seed + admin-created)
function readExtras(): Burger[] {
  try {
    const raw = typeof window !== "undefined" ? window.localStorage.getItem("mhouse-store") : null;
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return (parsed?.state?.extraBurgers ?? []) as Burger[];
  } catch { return []; }
}

export function allBurgers(): Burger[] {
  return [...readExtras(), ...burgers];
}

export function findBurger(id: string) {
  return allBurgers().find((b) => b.id === id);
}

export function relatedBurgers(id: string, limit = 3) {
  const list = allBurgers();
  const target = list.find((b) => b.id === id);
  if (!target) return list.slice(0, limit);
  return list.filter((b) => b.id !== id && b.category === target.category).slice(0, limit);
}

export function byCategory(c: Category | "Todos") {
  const list = allBurgers();
  return c === "Todos" ? list : list.filter((b) => b.category === c);
}

export const categories: ("Todos" | Category)[] = ["Todos", "Burguers", "Combos", "Porções", "Bebidas", "Sobremesas", "Açaí", "Milk Shake", "Molhos", "Kids"];
