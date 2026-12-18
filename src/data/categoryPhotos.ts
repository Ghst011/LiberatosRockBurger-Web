/** Foto de portada de cada categoría de la carta. */
export const categoryPhotos: Record<string, { image: string; alt: string; pos?: string }> = {
  burgers: { image: '/img/burger-angus.jpg', alt: 'Hamburguesa Angus Beef con tocino', pos: '50% 35%' },
  sandwiches: { image: '/img/g-hamburguesa.jpg', alt: 'Hamburguesa con una bandeja de papas fritas' },
  salchis: { image: '/img/g-salchipapas.jpg', alt: 'Salchipapas con cremas', pos: '50% 40%' },
  alitas: { image: '/img/alitas-bbq.jpg', alt: 'Alitas bañadas en salsa BBQ con papas' },
  bebidas: { image: '/img/g-jugo.jpg', alt: 'Jarra de jugo de maracuyá con sorbete', pos: '50% 45%' },
  tragos: { image: '/img/g-poster.jpg', alt: 'Mural de la mano de rock del local' },
  cervezas: { image: '/img/cerveza.jpg', alt: 'Chopp de cerveza helada', pos: '50% 50%' },
  helados: { image: '/img/helado.jpg', alt: 'Cono de helado artesanal' },
}
