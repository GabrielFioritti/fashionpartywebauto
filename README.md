# Fashion Party 🎉

Landing en **React + Vite** para el salón de fiestas Fashion Party. Diseño premium y jugueton, pensado para convertir visitas en reservas por WhatsApp.

## Cómo levantarla

Necesitás tener [Node.js](https://nodejs.org) instalado (versión 18 o superior).

```bash
cd fashion-party
npm install
npm run dev
```

Se abre solo en `http://localhost:5173`. Cada cambio que guardes se refleja al instante (hot reload).

Otros comandos:

```bash
npm run build      # genera la versión optimizada en /dist (solo si querés deployar)
npm run preview    # previsualiza el build de producción
```

## Estructura

```
fashion-party/
├─ index.html            # HTML base (fuentes, meta tags)
├─ vite.config.js        # config de Vite
├─ package.json
└─ src/
   ├─ main.jsx           # punto de entrada
   ├─ App.jsx            # arma todas las secciones
   ├─ index.css          # todos los estilos
   ├─ data.js            # ← EDITÁ ACÁ textos, servicios, FAQ, WhatsApp, IG
   ├─ hooks/
   │  └─ useReveal.js    # animación al hacer scroll
   └─ components/
      ├─ Nav.jsx
      ├─ Hero.jsx
      ├─ Confetti.jsx
      ├─ Services.jsx
      ├─ Experience.jsx
      ├─ Gallery.jsx
      ├─ Steps.jsx
      ├─ Testimonials.jsx
      ├─ FAQ.jsx
      ├─ FinalCTA.jsx
      ├─ Contact.jsx
      ├─ Footer.jsx
      └─ FloatingWA.jsx
```

## Personalizar

Casi todo el contenido está en `src/data.js`:

- `WHATSAPP_NUMBER` — el número (formato internacional sin `+`, ej: `59898656914`)
- `WHATSAPP_TEXT` — el mensaje que se autocompleta al abrir WhatsApp
- `IG` — link a Instagram
- `SERVICES`, `FEATURES`, `TILES`, `STEPS`, `QUOTES`, `FAQS` — textos de cada sección

Los colores están arriba de `src/index.css` (variables `--coral`, `--yellow`, etc.).

## Fotos reales

La galería usa placeholders con degradados. Para el máximo impacto:

1. Poné las fotos en `src/assets/` (o `public/`).
2. En `Gallery.jsx` reemplazá cada `.tile` por un `<img src="..." />`.

## Datos actuales

- WhatsApp: +598 98 656 914
- Instagram: @fashionparty2025
