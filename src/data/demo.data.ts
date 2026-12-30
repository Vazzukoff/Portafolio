export interface Dish {
  name: string;
  shortName: string;
  note: string;
  price: number;
  /** Color de la comida y color del acompañamiento en el plato ilustrado. */
  colors: readonly [string, string];
}

/**
 * Restaurante ficticio que ilustra cómo se vería la web de un cliente.
 * Cuando la demo esté publicada, pon su dirección en `url` y aparecerá el botón "Probar la demo".
 */
export const demoRestaurant = {
  name: 'Fogón Criollo',
  initial: 'F',
  domain: 'turestaurante.pe',
  url: null as string | null,
  dishes: [
    { name: 'Lomo saltado', shortName: 'Lomo saltado', note: 'Con papas fritas y arroz', price: 32, colors: ['#8B3F1A', '#F2C14E'] },
    { name: 'Ceviche clásico', shortName: 'Ceviche', note: 'Pescado del día y camote', price: 35, colors: ['#F3EBD9', '#E0702E'] },
    { name: 'Ají de gallina', shortName: 'Ají de gallina', note: 'Con arroz y huevo', price: 28, colors: ['#EDB93A', '#FFFDF7'] },
    { name: 'Chicha morada', shortName: 'Chicha morada', note: 'Jarra de un litro', price: 8, colors: ['#5B2150', '#9D4E8F'] },
  ] satisfies Dish[],
};

/** Pedido de ejemplo que se muestra en las ilustraciones: lomo saltado + ceviche. */
export const sampleOrder = demoRestaurant.dishes.slice(0, 2);
export const sampleOrderTotal = sampleOrder.reduce((total, dish) => total + dish.price, 0);

export const formatPrice = (value: number, decimals = true) =>
  `S/ ${decimals ? value.toFixed(2) : value}`;
