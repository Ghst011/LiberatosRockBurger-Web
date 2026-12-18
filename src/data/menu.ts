export interface PriceOption {
  /** Texto del botón, p. ej. "170 g", "Pecho". Vacío si el plato tiene un solo precio. */
  label?: string
  price: number
}

export interface MenuItem {
  id: string
  name: string
  desc?: string
  options: PriceOption[]
  recommended?: boolean
}

export interface MenuSection {
  title?: string
  note?: string
  items?: MenuItem[]
  /** Lista de sabores u opciones que se muestran como etiquetas (no se piden por separado). */
  chips?: string[]
}

export interface MenuCategory {
  id: string
  label: string
  blurb: string
  sections: MenuSection[]
}

const side = 'porción de papas nativas y camote'

export const menu: MenuCategory[] = [
  {
    id: 'burgers',
    label: 'Burgers',
    blurb: 'Pan artesanal, carne jugosa y porción de papas nativas y camote.',
    sections: [
      {
        title: 'Las clásicas de la casa',
        note: 'Elige 120 g o 170 g. Cambia tu carne por una Angus Beef por S/ 10 más.',
        items: [
          {
            id: 'clasica',
            name: 'Clásica',
            desc: `Carne, lechuga, tomate, cremas, pan artesanal, ${side}.`,
            options: [
              { label: '120 g', price: 12 },
              { label: '170 g', price: 15 },
            ],
          },
          {
            id: 'cheese',
            name: 'Cheese',
            desc: `Doble queso, carne, lechuga, tomate, cremas, pan artesanal, ${side}.`,
            options: [
              { label: '120 g', price: 15 },
              { label: '170 g', price: 18 },
            ],
          },
          {
            id: 'royal',
            name: 'Royal',
            desc: `Queso, huevo frito, carne, lechuga, tomate, cremas, pan artesanal, ${side}.`,
            options: [
              { label: '120 g', price: 18 },
              { label: '170 g', price: 20 },
            ],
          },
          {
            id: 'hawaiana',
            name: 'Hawaiana',
            desc: `Piña, queso, carne, lechuga, tomate, cremas, pan artesanal, ${side}.`,
            options: [
              { label: '120 g', price: 18 },
              { label: '170 g', price: 20 },
            ],
          },
          {
            id: 'francesa',
            name: 'Francesa',
            desc: `Champiñones, queso, carne, lechuga, tomate, cremas, pan artesanal, ${side}.`,
            options: [
              { label: '120 g', price: 18 },
              { label: '170 g', price: 20 },
            ],
          },
          {
            id: 'alemana',
            name: 'Alemana',
            desc: `Chorizo, tocino, carne, lechuga, tomate, cremas, pan artesanal, ${side}.`,
            options: [
              { label: '120 g', price: 18 },
              { label: '170 g', price: 20 },
            ],
          },
          {
            id: 'peruana',
            name: 'Peruana',
            desc: `Plátano frito, huevo frito, carne, lechuga, tomate, cremas, pan artesanal, ${side}.`,
            options: [
              { label: '120 g', price: 18 },
              { label: '170 g', price: 20 },
            ],
          },
          {
            id: 'amazonas',
            name: 'Amazonas',
            desc: `Plátano frito, carne (res, cecina y chorizo), lechuga, tomate, cremas, pan artesanal, ${side}.`,
            recommended: true,
            options: [
              { label: '120 g', price: 20 },
              { label: '170 g', price: 23 },
            ],
          },
          {
            id: 'liberatos',
            name: 'Liberatos',
            desc: `Queso, tocino, jamón del país, huevo frito, carne, lechuga, tomate, cremas, pan artesanal, ${side}.`,
            recommended: true,
            options: [
              { label: '120 g', price: 20 },
              { label: '170 g', price: 23 },
            ],
          },
        ],
      },
      {
        title: 'Angus Beef',
        note: 'Pan brioche y porción de papas amarillas.',
        items: [
          {
            id: 'angus',
            name: 'Angus Beef',
            desc: 'Carne Angus de 150 g, lechuga, tomate, cremas, pan brioche, porción de papas amarillas.',
            recommended: true,
            options: [
              { label: 'Clásica', price: 25 },
              { label: 'Con tocino', price: 28 },
            ],
          },
        ],
      },
      {
        title: 'Burger Club',
        note: '4 mini burgers para compartirlas y combinarlas. Pan artesanal, lechuga, tomate y porción de papas nativas.',
        items: [
          {
            id: 'club-clasicas',
            name: 'Club clásicas',
            options: [{ price: 24 }],
          },
          {
            id: 'club-royal',
            name: 'Club Royal',
            options: [{ price: 25 }],
          },
          {
            id: 'club-francesa',
            name: 'Club Francesa',
            options: [{ price: 30 }],
          },
          {
            id: 'club-hawaiana',
            name: 'Club Hawaiana',
            options: [{ price: 30 }],
          },
          {
            id: 'club-alemana',
            name: 'Club Alemana',
            options: [{ price: 30 }],
          },
          {
            id: 'club-liberatos',
            name: 'Club Liberatos',
            options: [{ price: 30 }],
          },
        ],
      },
    ],
  },
  {
    id: 'sandwiches',
    label: 'Sándwiches',
    blurb: 'Pan artesanal con papas nativas y camote.',
    sections: [
      {
        items: [
          {
            id: 'choripan',
            name: 'Choripán',
            desc: `Chorizo, tomate, cremas, pan artesanal, ${side}.`,
            options: [{ price: 10 }],
          },
          {
            id: 'crispy',
            name: 'Sándwich Crispy',
            desc: `Muslo o pechuga crocante, lechuga, tomate, cremas, pan artesanal, ${side}.`,
            recommended: true,
            options: [
              { label: 'Muslo', price: 18 },
              { label: 'Pechuga', price: 18 },
            ],
          },
          {
            id: 'plancha',
            name: 'A la plancha',
            desc: `Muslo o pechuga a la plancha, lechuga, tomate, cremas, pan artesanal, ${side}.`,
            options: [
              { label: 'Muslo', price: 18 },
              { label: 'Pechuga', price: 18 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'salchis',
    label: 'Salchis y Broaster',
    blurb: 'Con papas nativas y camote, lechuga, tomate y cremas.',
    sections: [
      {
        items: [
          {
            id: 'salchiclasica',
            name: 'Salchiclásica',
            desc: `Hotdog de ternera, lechuga, tomate, cremas, ${side}.`,
            options: [{ price: 14 }],
          },
          {
            id: 'salchifruter',
            name: 'Salchifruter',
            desc: 'Frankfurt, lechuga, tomate, cremas, papas nativas y camote.',
            options: [{ price: 16 }],
          },
          {
            id: 'salchibrava',
            name: 'Salchibrava',
            desc: 'Hotdog de ternera, huevo frito, chorizo, lechuga, tomate, cremas, papas nativas y camote.',
            options: [{ price: 18 }],
          },
          {
            id: 'pechuga-plato',
            name: 'Pechuga al plato',
            desc: 'Pechuga a la plancha, tocino, huevo frito, lechuga, tomate, cremas, papas nativas y camote.',
            options: [{ price: 19 }],
          },
          {
            id: 'broaster',
            name: 'Broaster',
            desc: 'Pecho o pierna, lechuga, tomate, cremas, papas nativas y camote.',
            options: [
              { label: 'Pecho', price: 22 },
              { label: 'Piernas', price: 20 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'alitas',
    label: 'Alitas y piqueos',
    blurb: 'Para compartir (o no).',
    sections: [
      {
        title: 'Alitas',
        items: [
          {
            id: 'alitas-bbq',
            name: 'Alitas BBQ',
            desc: '6 alitas bañadas en salsa BBQ casera, lechuga, tomate, cremas, papas y camote.',
            options: [{ price: 20 }],
          },
          {
            id: 'alitas-broaster',
            name: 'Alitas Broaster',
            desc: '6 alitas broaster, tomate, cremas, papas y camote.',
            options: [{ price: 20 }],
          },
          {
            id: 'alitas',
            name: 'Alitas ¡elige tus preferidas!',
            desc: `6 alitas, lechuga, tomate, cremas, ${side}. Combina hasta 3 sabores: BBQ, Maracuyá, Oriental, Acevichada o Broaster.`,
            recommended: true,
            options: [{ price: 25 }],
          },
        ],
      },
      {
        title: 'Para compartir · Piqueos',
        items: [
          {
            id: 'piqueo-pollo',
            name: 'Piqueo de pollo',
            desc: 'Pop corn chicken, chicken fingers o nuggets, con lechuga, tomate, cremas, papas nativas y camote.',
            options: [
              { label: 'Pop corn', price: 22 },
              { label: 'Fingers', price: 22 },
              { label: 'Nuggets', price: 22 },
            ],
          },
          {
            id: 'tequenos',
            name: 'Tequeños rellenos',
            desc: 'Rellenos de lomito saltado o de queso.',
            options: [
              { label: 'Lomito saltado', price: 20 },
              { label: 'Queso', price: 20 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'bebidas',
    label: 'Bebidas',
    blurb: 'Frescas, calientes y con mucha fruta.',
    sections: [
      {
        title: 'Limonadas',
        items: [
          { id: 'lim-clasica', name: 'Limonada clásica', options: [{ price: 18 }] },
          { id: 'lim-granadina', name: 'Limonada granadina', options: [{ price: 20 }] },
          { id: 'lim-hierba', name: 'Limonada hierba buena', options: [{ price: 20 }] },
          { id: 'lim-frozen', name: 'Limonada frozen', options: [{ price: 22 }] },
        ],
      },
      {
        title: 'Jugos de 16 onzas · sin leche',
        note: 'S/ 12 cada uno. El Beatle cuesta S/ 14.',
        items: [
          { id: 'j-marley', name: 'Marley', desc: 'Melón y papaya.', options: [{ price: 12 }] },
          { id: 'j-stone', name: 'Stone', desc: 'Maracuyá y naranja.', options: [{ price: 12 }] },
          { id: 'j-queen', name: 'Queen', desc: 'Fresa y papaya.', options: [{ price: 12 }] },
          { id: 'j-guns', name: "Gun's", desc: 'Piña y papaya.', options: [{ price: 12 }] },
          { id: 'j-beatle', name: 'Beatle', desc: 'Mango, piña y maracuyá.', options: [{ price: 14 }] },
        ],
      },
      {
        title: 'Jugos de 16 onzas · con leche',
        note: 'S/ 15 cada uno.',
        items: [
          { id: 'j-romantico', name: 'Romántico', desc: 'Fresa y leche.', options: [{ price: 15 }] },
          { id: 'j-tierno', name: 'Tierno', desc: 'Fresa, papaya y leche.', options: [{ price: 15 }] },
          { id: 'j-loquito', name: 'Loquito', desc: 'Mango, limón y leche.', options: [{ price: 15 }] },
          { id: 'j-celoso', name: 'Celoso', desc: 'Maracuyá, mango y leche.', options: [{ price: 15 }] },
          { id: 'j-viajero', name: 'Viajero', desc: 'Mango y leche.', options: [{ price: 15 }] },
        ],
      },
      {
        title: 'Frappuccino y calientes',
        items: [
          {
            id: 'frappuccino',
            name: 'Frappuccino de mocha',
            desc: 'Con crema.',
            options: [{ price: 14 }],
          },
          {
            id: 'infusiones',
            name: 'Infusiones',
            desc: 'Manzanilla, té, anís, menta o muña.',
            options: [{ price: 4 }],
          },
          { id: 'te-rojos', name: 'Té de frutos rojos', options: [{ price: 5 }] },
          { id: 'cafe', name: 'Café pasado', options: [{ price: 5 }] },
          { id: 'espresso', name: 'Espresso', options: [{ price: 6 }] },
          { id: 'capuchino', name: 'Capuchino', options: [{ price: 10 }] },
          { id: 'mocaccino', name: 'Mocaccino', options: [{ price: 12 }] },
        ],
      },
    ],
  },
  {
    id: 'tragos',
    label: 'Tragos',
    blurb: 'Happy Hour: 2x1 en todos los tragos.',
    sections: [
      {
        title: 'S/ 22',
        items: [
          { id: 't-chil-maracuya', name: 'Chilcano de maracuyá', options: [{ price: 22 }] },
          { id: 't-chil-fresa', name: 'Chilcano de fresa', options: [{ price: 22 }] },
          { id: 't-chil-pisco', name: 'Chilcano de pisco', options: [{ price: 22 }] },
          { id: 't-sour-catedral', name: 'Pisco sour catedral', options: [{ price: 22 }] },
          { id: 't-maracuya-sour', name: 'Maracuyá sour', options: [{ price: 22 }] },
          { id: 't-pisco-sour', name: 'Pisco sour', options: [{ price: 22 }] },
          { id: 't-cuba-libre', name: 'Cuba libre', options: [{ price: 22 }] },
          { id: 't-peru-libre', name: 'Perú libre', options: [{ price: 22 }] },
        ],
      },
      {
        title: 'S/ 26',
        items: [
          {
            id: 't-daiquiri',
            name: 'Daiquiri frozen',
            desc: 'Fresa, durazno o limón.',
            options: [
              { label: 'Fresa', price: 26 },
              { label: 'Durazno', price: 26 },
              { label: 'Limón', price: 26 },
            ],
          },
          { id: 't-pina-colada', name: 'Piña colada', options: [{ price: 26 }] },
          { id: 't-algarrobina', name: 'Algarrobina', options: [{ price: 26 }] },
          { id: 't-tequila-sunrise', name: 'Tequila sunrise', options: [{ price: 26 }] },
          { id: 't-vodka-tonic', name: 'Vodka tonic', options: [{ price: 26 }] },
          { id: 't-machupicchu', name: 'Machupicchu', options: [{ price: 26 }] },
          { id: 't-destornillador', name: 'Destornillador', options: [{ price: 26 }] },
          { id: 't-tom-collins', name: 'Tom Collins', options: [{ price: 26 }] },
          { id: 't-laguna-azul', name: 'Laguna azul', options: [{ price: 26 }] },
          { id: 't-hawaiano-azul', name: 'Hawaiano azul', options: [{ price: 26 }] },
        ],
      },
    ],
  },
  {
    id: 'cervezas',
    label: 'Cervezas',
    blurb: 'Bien heladas.',
    sections: [
      {
        items: [
          { id: 'c-cusquena-dorada', name: 'Cusqueña dorada', options: [{ price: 10 }] },
          { id: 'c-cusquena-negra', name: 'Cusqueña negra', options: [{ price: 10 }] },
          { id: 'c-cusquena-trigo', name: 'Cusqueña trigo', options: [{ price: 10 }] },
          { id: 'c-corona', name: 'Corona', options: [{ price: 10 }] },
          { id: 'c-corona-zero', name: 'Corona Zero', options: [{ price: 10 }] },
          { id: 'c-heineken', name: 'Heineken', options: [{ price: 10 }] },
          { id: 'c-stella', name: 'Stella Artois', options: [{ price: 15 }] },
          { id: 'c-artesanales', name: 'Artesanales', options: [{ price: 20 }] },
        ],
      },
    ],
  },
  {
    id: 'helados',
    label: 'Helados',
    blurb: 'Artesanales. Elige tus sabores al pedir.',
    sections: [
      {
        items: [
          {
            id: 'helado',
            name: 'Helado artesanal',
            desc: 'Cuéntanos tus sabores favoritos cuando hagas tu pedido.',
            options: [
              { label: '1 bola', price: 6 },
              { label: '2 bolas', price: 10 },
              { label: '3 bolas', price: 15 },
            ],
          },
        ],
      },
      {
        title: 'Sabores',
        chips: [
          'Capuchino',
          'Chocolate',
          'Oreo',
          'Stracciatella',
          'Menta chip',
          'Pisco sour',
          'Fresa',
          'Mango',
          'Maracuyá',
          'Arándanos',
          'Guanábana',
          'Lúcuma',
          'Coco',
          'Queso helado',
        ],
      },
    ],
  },
]

export const money = (n: number) => `S/ ${Number.isInteger(n) ? n : n.toFixed(2)}`
