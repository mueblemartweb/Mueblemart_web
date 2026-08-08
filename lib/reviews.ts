export interface ProductReview {
  name: string;
  rating: 4 | 5;
  text: string;
}

const REVIEWER_NAMES = [
  "María G.",
  "Carlos R.",
  "Ana P.",
  "Luis M.",
  "Fernanda S.",
  "Jorge T.",
  "Paola V.",
  "Ricardo H.",
  "Daniela C.",
  "Miguel A.",
  "Valeria N.",
  "Alejandro D.",
  "Camila F.",
  "Eduardo L.",
  "Ximena B.",
];

const REVIEW_TEXTS = [
  "Superó mis expectativas, la calidad de los materiales es excelente.",
  "Llegó a tiempo y el acabado es precioso, muy recomendable.",
  "Se ve tal cual en las fotos, estoy muy contento con la compra.",
  "Buena relación calidad-precio, lo volvería a comprar.",
  "El proceso de entrega fue impecable y el mueble es robusto.",
  "Combina perfecto con el resto de mi casa, encantada con el resultado.",
  "Un poco más pequeño de lo que imaginaba, pero la calidad es notable.",
  "Excelente atención y el mueble llegó bien empacado.",
  "Muy cómodo y con un acabado elegante, lo recomiendo.",
  "La madera es de muy buena calidad, se nota el trabajo artesanal.",
  "Cumplió con lo prometido, muy satisfecho con la compra.",
  "El color es idéntico al de la página, quedó perfecto en mi casa.",
  "Buen mueble, aunque el armado tomó un poco más de tiempo del esperado.",
  "La atención al cliente fue muy buena cuando tuve dudas antes de comprar.",
  "Se siente sólido y bien construido, vale cada peso.",
];

// 3 five-star and 2 four-star per product, shuffled per-product so the mix stays varied.
const RATING_TEMPLATE: (4 | 5)[] = [5, 5, 4, 5, 4];

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function mulberry32(seed: number) {
  let a = seed;
  return function random() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickUnique(random: () => number, poolSize: number, count: number): number[] {
  const indexes = Array.from({ length: poolSize }, (_, i) => i);
  for (let i = indexes.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [indexes[i], indexes[j]] = [indexes[j], indexes[i]];
  }
  return indexes.slice(0, count);
}

export function getProductReviews(productId: string, count = 5): ProductReview[] {
  const random = mulberry32(hashString(productId));
  const nameIndexes = pickUnique(random, REVIEWER_NAMES.length, count);
  const textIndexes = pickUnique(random, REVIEW_TEXTS.length, count);
  const ratings = pickUnique(random, RATING_TEMPLATE.length, count).map(
    (i) => RATING_TEMPLATE[i]
  );

  return Array.from({ length: count }, (_, i) => ({
    name: REVIEWER_NAMES[nameIndexes[i]],
    text: REVIEW_TEXTS[textIndexes[i]],
    rating: ratings[i],
  }));
}
