export const business = {
  name: 'Liberatos Rock & Burger',
  tagline: 'Mucho más que hamburguesas',
  address: 'Lorenzo Valderrama 401, Comas 15314, Lima',
  phoneDisplay: '970 805 350',
  // Número de WhatsApp en formato internacional, sin "+" ni espacios.
  whatsapp: '51970805350',
  rating: 4.3,
  reviews: 237,
  priceRange: 'S/ 20–40 por persona',
  // Horario (hora de Lima): todos los días de 9:00 a 23:00.
  hours: { open: 9, close: 23 },
  coords: { lat: -11.9379208, lng: -77.0631515 },
  social: {
    facebook: 'https://www.facebook.com/liberatosrockandburger',
    instagram: 'https://www.instagram.com/liberatosrock/',
    instagramHandle: '@liberatosrock',
  },
  services: ['Consumo en el local', 'Pedidos desde el auto', 'Entrega sin contacto'],
} as const

export const mapsLinks = {
  directions: `https://www.google.com/maps/dir/?api=1&destination=${business.coords.lat},${business.coords.lng}`,
  place:
    'https://www.google.com/maps/search/?api=1&query=Liberatos+Rock+And+Burger+Lorenzo+Valderrama+401+Comas',
  embed: `https://maps.google.com/maps?q=${business.coords.lat},${business.coords.lng}&z=17&output=embed`,
}

export const weekdays = [
  'Domingo',
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
] as const
