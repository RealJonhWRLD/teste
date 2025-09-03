// Mock data for Sheyraf Açaí

export const categories = [
  {
    id: 1,
    name: "Tigelas de Açaí",
    description: "Açaí cremoso servido em tigelas com diversos toppings",
    active: true,
    icon: "🥤"
  },
  {
    id: 2,
    name: "Cremes",
    description: "Deliciosos cremes gelados de açaí",
    active: true,
    icon: "🍨"
  },
  {
    id: 3,
    name: "Combos",
    description: "Combinações especiais com desconto",
    active: true,
    icon: "🎯"
  },
  {
    id: 4,
    name: "Acompanhamentos",
    description: "Extras para completar seu açaí",
    active: true,
    icon: "🥜"
  }
];

export const products = [
  {
    id: 1,
    name: "Açaí Tradicional",
    description: "Açaí puro, cremoso e saboroso",
    image: "/api/placeholder/300/200",
    categoryId: 1,
    active: true,
    variants: [
      { id: 1, label: "300ml", priceCents: 1200 },
      { id: 2, label: "500ml", priceCents: 1800 },
      { id: 3, label: "700ml", priceCents: 2400 }
    ],
    allowedToppings: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  },
  {
    id: 2,
    name: "Açaí com Banana",
    description: "Açaí cremoso batido com banana",
    image: "/api/placeholder/300/200",
    categoryId: 1,
    active: true,
    variants: [
      { id: 4, label: "300ml", priceCents: 1400 },
      { id: 5, label: "500ml", priceCents: 2000 },
      { id: 6, label: "700ml", priceCents: 2600 }
    ],
    allowedToppings: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  },
  {
    id: 3,
    name: "Açaí Premium",
    description: "Açaí especial com frutas vermelhas",
    image: "/api/placeholder/300/200",
    categoryId: 1,
    active: true,
    variants: [
      { id: 7, label: "300ml", priceCents: 1600 },
      { id: 8, label: "500ml", priceCents: 2200 },
      { id: 9, label: "700ml", priceCents: 2800 }
    ],
    allowedToppings: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  },
  {
    id: 4,
    name: "Creme de Açaí",
    description: "Creme gelado de açaí ultra cremoso",
    image: "/api/placeholder/300/200",
    categoryId: 2,
    active: true,
    variants: [
      { id: 10, label: "200ml", priceCents: 1000 },
      { id: 11, label: "400ml", priceCents: 1600 }
    ],
    allowedToppings: [1, 2, 3, 4, 5]
  },
  {
    id: 5,
    name: "Combo Família",
    description: "2 açaís 500ml + 1 açaí 300ml",
    image: "/api/placeholder/300/200",
    categoryId: 3,
    active: true,
    variants: [
      { id: 12, label: "Combo Completo", priceCents: 4500 }
    ],
    allowedToppings: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  },
  {
    id: 6,
    name: "Açaí Fit",
    description: "Açaí sem açúcar com toppings saudáveis",
    image: "/api/placeholder/300/200",
    categoryId: 1,
    active: true,
    variants: [
      { id: 13, label: "300ml", priceCents: 1500 },
      { id: 14, label: "500ml", priceCents: 2100 }
    ],
    allowedToppings: [1, 2, 5, 6, 9, 10]
  }
];

export const toppings = [
  { id: 1, name: "Granola", priceCents: 200, active: true },
  { id: 2, name: "Banana", priceCents: 150, active: true },
  { id: 3, name: "Morango", priceCents: 300, active: true },
  { id: 4, name: "Kiwi", priceCents: 350, active: true },
  { id: 5, name: "Coco Ralado", priceCents: 200, active: true },
  { id: 6, name: "Amendoim", priceCents: 250, active: true },
  { id: 7, name: "Condensado", priceCents: 200, active: true },
  { id: 8, name: "Mel", priceCents: 200, active: true },
  { id: 9, name: "Castanha", priceCents: 350, active: true },
  { id: 10, name: "Paçoca", priceCents: 300, active: true }
];

export const formatPrice = (priceCents) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(priceCents / 100);
};