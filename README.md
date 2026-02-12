# 💕 Carta de San Valentín Interactiva 💕

Una carta interactiva y romántica para pedirle a tu novia que sea tu San Valentín.

## 🎯 Características

- ✨ Pantalla de inicio con animación
- 💖 Pregunta principal con imagen/GIF
- 🔄 3 pantallas de confirmación si dice "No"
- 🏃 Botón "No" que escapa y se hace más pequeño
- 🎆 Fuegos artificiales de corazones en la pantalla final
- 📱 Totalmente responsive (funciona en celular y PC)
- 🎨 Diseño moderno con gradientes y animaciones

## 🚀 Cómo usar

1. **Personalizar las imágenes:**
   - Abre el archivo `script.js`
   - Reemplaza las URLs en el objeto `images` con tus propias imágenes o GIFs
   - Puedes usar servicios como Imgur, Giphy, o subir tus propias imágenes

2. **Personalizar los textos:**
   - Abre el archivo `index.html`
   - Modifica los títulos y mensajes según tus preferencias
   - El mensaje final está en la pantalla `screen-final`

3. **Abrir la carta:**
   - Simplemente abre el archivo `index.html` en cualquier navegador
   - Funciona en Chrome, Firefox, Safari, Edge, etc.
   - También funciona perfectamente en navegadores móviles

## 📁 Estructura de archivos

```
sanvaken/
├── index.html    # Estructura HTML
├── style.css     # Estilos y animaciones
├── script.js     # Lógica interactiva
└── README.md     # Este archivo
```

## 🎨 Personalización adicional

### Cambiar colores:
Edita el archivo `style.css` y modifica los gradientes:
- Fondo principal: línea 9 (`background: linear-gradient(...)`)
- Botones: busca `.btn-yes` y `.btn-no`

### Cambiar el mensaje final:
Edita el archivo `index.html`, busca la sección `screen-final` y modifica el texto dentro de `.final-message`

### Agregar más pantallas de confirmación:
1. Copia una de las pantallas `screen-confirm` en `index.html`
2. Crea una nueva función en `script.js` (ej: `handleNo4()`)
3. Actualiza la función anterior para llamar a la nueva

## 💡 Consejos

- **Imágenes:** Usa GIFs de gatitos tiernos o memes románticos
- **Prueba en móvil:** Asegúrate de probar en tu celular antes de enviarlo
- **Hosting:** Puedes subir esto a GitHub Pages, Netlify o Vercel gratis
- **Compartir:** Envía el link o abre el archivo directamente en su teléfono

## ❤️ ¡Buena suerte!

Espero que le encante y diga que ¡SÍ! 💕
