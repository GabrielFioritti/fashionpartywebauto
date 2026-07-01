// Datos del negocio — editá acá para cambiar número, textos, etc.

export const WHATSAPP_NUMBER = '59898656914'
export const WHATSAPP_TEXT = '¡Hola Fashion Party! Quiero consultar disponibilidad para una fiesta 🎉'
export const WA = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`
export const IG = 'https://instagram.com/fashionparty2025'

export const NAV_LINKS = [
  ['Servicios', '#servicios'],
  ['Experiencia', '#experiencia'],
  ['Galería', '#galeria'],
  ['Cómo reservar', '#pasos'],
  ['Contacto', '#contacto'],
]

export const SERVICES = [
  {
    ic: '🎈', cls: 'i-coral', t: 'Eventos Infantiles',
    d: 'Cumpleaños temáticos donde tu hijo es la estrella. Nosotros nos encargamos de todo.',
    li: ['Decoración temática', 'Animación y shows', 'Menú especial para chicos', 'Juegos y sorpresas'],
  },
  {
    ic: '👗', cls: 'i-purple', t: 'Despedidas',
    d: 'Festejá tu despedida de soltera/o en un espacio único, divertido y con mucho estilo.',
    li: ['Ambientación personalizada', 'Música y luces', 'Espacio privado', 'Barra y catering'],
  },
  {
    ic: '🎉', cls: 'i-blue', t: 'Reuniones y Eventos',
    d: 'El lugar ideal para encuentros familiares, cumpleaños de adultos y celebraciones.',
    li: ['Amplio y cómodo', 'Parrillero disponible', 'Ideal para todas las edades', 'Estacionamiento cerca'],
  },
]

export const FEATURES = [
  { e: '🎨', t: 'Decoración temática', d: 'Del tema que tu hijo sueñe' },
  { e: '🤹', t: 'Animación', d: 'Shows y juegos para todos' },
  { e: '🍔', t: 'Catering & menú', d: 'Rico para chicos y grandes' },
  { e: '🎂', t: 'Torta & mesa dulce', d: 'El momento más esperado' },
  { e: '🎵', t: 'Música & luces', d: 'Ambiente de fiesta total' },
  { e: '🧸', t: 'Zona de juegos', d: 'Espacio seguro y divertido' },
  { e: '📸', t: 'Rincón de fotos', d: 'Recuerdos para siempre' },
  { e: '🅿️', t: 'Comodidad total', d: 'Amplio, limpio y accesible' },
]

export const TILES = [
  { c: 'g1', e: '🎂', l: 'Cumpleaños', big: true },
  { c: 'g2', e: '🎈', l: 'Decoración' },
  { c: 'g3', e: '🤹', l: 'Animación' },
  { c: 'g4', e: '🍭', l: 'Mesa dulce' },
  { c: 'g5', e: '🕺', l: 'Baile' },
  { c: 'g6', e: '👑', l: 'Temáticos' },
  { c: 'g2', e: '🎉', l: 'Despedidas' },
]

export const STEPS = [
  { n: '1', t: 'Escribinos', d: 'Contactanos por WhatsApp y contanos qué tenés en mente para tu fiesta.' },
  { n: '2', t: 'Elegí tu fecha', d: 'Chequeamos disponibilidad y armamos juntos el paquete ideal para vos.' },
  { n: '3', t: 'A festejar', d: 'El día llega y solo te ocupás de disfrutar. La diversión está asegurada.' },
]

export const QUOTES = [
  { s: 'El cumple de mi hija fue un sueño. Decoración impecable, los chicos no pararon de jugar y nosotros pudimos disfrutar tranquilos. ¡Gracias Fashion Party!', n: 'Carolina M.', r: 'Mamá de Emma (5)', av: '#ff5a7e' },
  { s: 'Hicimos la despedida de mi hermana y quedó todo espectacular. El lugar tiene onda, la atención de 10. Súper recomendado.', n: 'Lucía R.', r: 'Despedida de soltera', av: '#8a5cf6' },
  { s: 'Buscábamos un lugar para el cumple de 40 y fue perfecto. Amplio, cómodo y con parrillero. Volvemos seguro.', n: 'Martín G.', r: 'Reunión familiar', av: '#3db2ff' },
]

export const FAQS = [
  { q: '¿Qué incluye el alquiler del salón?', a: 'Armamos paquetes a medida: decoración temática, animación, catering y menú, mesa dulce, música y más. Escribinos por WhatsApp y te pasamos todas las opciones.' },
  { q: '¿Para cuántas personas es el salón?', a: 'Tenemos espacio amplio y cómodo para fiestas infantiles, despedidas y reuniones familiares. Contanos cuántos invitados esperás y te confirmamos.' },
  { q: '¿Con cuánta anticipación tengo que reservar?', a: 'Cuanto antes mejor, sobre todo para fines de semana. Consultá disponibilidad por WhatsApp y reservamos tu fecha al toque.' },
  { q: '¿Puedo llevar mi propia torta o decoración?', a: '¡Claro! Nos adaptamos a lo que necesites. Coordinamos todos los detalles para que tu fiesta salga tal como la imaginás.' },
  { q: '¿Dónde están ubicados?', a: 'Estamos en Uruguay. Escribinos por WhatsApp y te pasamos la ubicación exacta y cómo llegar.' },
]
