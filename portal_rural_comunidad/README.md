git add .
git commit -m "Primera versión del proyecto feria digital"
git push -u origin main
# Portal Agrícola La Esperanza

Proyecto web informativo y funcional sobre actividades agrícolas y ganaderas en una comunidad rural. Este portal conecta a productores y compradores en un espacio digital moderno y accesible.

---

## 🌾 Características Principales

### 1. **Inicio de Sesión Simulado**
- Formulario de login/registro básico (sin backend real)
- Validación de email y contraseña en JavaScript
- Sesión persistente usando localStorage
- Interfaz amigable con diseño responsive

### 2. **Catálogo de Productos**
Seis páginas de productos individuales con galería de imágenes y descripciones:
- ☕ **Café Orgánico** - Cultivo de montaña
- 🐄 **Ganado Bovino** - Crianza de calidad
- 🥛 **Leche Fresca** - Ordeño higiénico
- 🌽 **Maíz Premium** - Variedades seleccionadas
- 🍌 **Plátano Fresco** - Recolección óptima
- 🥔 **Yuca Selecta** - Alto contenido de almidón

### 3. **Asistente IA (Gemini)**
- Chat funcional integrado con Google Generative AI
- Consejos técnicos para campesinos
- Página separada dedicada: `chat-ia.html`
- Historial de conversación en tiempo real

### 4. **Contacto y Redes**
- Botón flotante de WhatsApp (contacto directo)
- Botón flotante de IA (acceso rápido al chat)
- Enlaces disponibles desde todas las páginas

### 5. **Diseño Moderno**
- Tema verde/rural con colores naturales
- Responsivo para móviles, tablets y desktop
- Efectos hover suave y animaciones
- Tipografía moderna (sans-serif)
- Accesibilidad web mejorada

---

## 📁 Estructura del Proyecto

```
portal_rural_comunidad/
├── index.html              # Página principal con login
├── estilos.css             # Estilos CSS (tema verde/rural)
├── funciones.js            # Lógica JavaScript
├── chat-ia.html            # Página del asistente IA
├── README.md               # Este archivo
└── productos/              # Carpeta con páginas de productos
    ├── cafe.html
    ├── ganado.html
    ├── leche.html
    ├── maiz.html
    ├── platano.html
    └── yuca.html
```

---

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Diseño responsivo (Flexbox, Grid)
- **JavaScript** - Lógica de aplicación
- **Google Generative AI (Gemini)** - Asistente IA
- **LocalStorage** - Persistencia de sesión
- **Unsplash API** - Imágenes públicas

---

## 🚀 Cómo Usar

### Paso 1: Descargar el Proyecto
Descarga o clona todos los archivos en una carpeta local.

### Paso 2: Abrir en Navegador
1. Abre el archivo `index.html` en tu navegador (Chrome, Firefox, Edge, Safari)
2. También puedes usar un servidor local:
   ```bash
   # Si tienes Python instalado:
   python -m http.server 8000
   
   # O con Node.js (http-server):
   npx http-server
   ```

### Paso 3: Iniciar Sesión
1. Ingresa cualquier email válido (ej: `usuario@ejemplo.com`)
2. Ingresa una contraseña de al menos 4 caracteres
3. Haz clic en "Iniciar Sesión"

### Paso 4: Explorar Productos
- Navega por los 6 productos disponibles
- Visualiza galerías de imágenes
- Lee descripciones detalladas
- Usa los botones "Volver al Inicio"

### Paso 5: Usar el Chat IA
1. Haz clic en el botón 🤖 flotante o accede desde el menú
2. Escribe preguntas sobre agricultura y ganadería
3. El asistente responderá con consejos técnicos

### Paso 6: Contactar por WhatsApp
- Haz clic en el botón 💬 flotante
- Se abrirá WhatsApp con el número configurado

---

## 🔑 Configurar API de Google Generative AI

Para que el chat IA funcione correctamente:

1. **Obtener la API Key:**
   - Visita: https://ai.google.dev/
   - Crea una cuenta de Google (si no tienes)
   - Genera una API Key en "Get API Key"

2. **Configurar en el Proyecto:**
   - Abre el archivo `funciones.js`
   - Busca la línea: `const API_KEY = 'TU_API_KEY_AQUI';`
   - Reemplaza `'TU_API_KEY_AQUI'` con tu API Key real
   - Ejemplo: `const API_KEY = 'AIzaSyDw...-ABC123...';`

3. **Guardar y Probar:**
   - Guarda el archivo
   - Recarga la página en el navegador
   - El chat IA debería funcionar correctamente

---

## ✨ Características CSS y Diseño

### Paleta de Colores
- **Verde Principal:** `#2d6a4f` (verde oscuro)
- **Verde Secundario:** `#40916c` (verde medio)
- **Verde Terciario:** `#52b788` (verde claro)
- **Fondo:** Gradiente verde claro
- **Textos:** Gris oscuro (`#333`)

### Componentes Diseñados
- Tarjetas de productos con efecto hover
- Galerías responsivas (Grid)
- Botones con gradientes y efectos
- Chat con scroll personalizado
- Elementos flotantes con sombra
- Animaciones suave (fadeIn, slideUp)

### Responsive Breakpoints
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: Menos de 768px

---

## 📋 Validaciones Incluidas

### Login
- ✓ Email requerido y validado
- ✓ Contraseña mínimo 4 caracteres
- ✓ Mensajes de error claros

### Chat
- ✓ No envía mensajes vacíos
- ✓ Desactiva botón durante procesamiento
- ✓ Muestra indicador de carga

---

## 🎯 Funcionalidades Adicionales

- **Persistencia:** La sesión se guarda en localStorage
- **Responsive:** Funciona en todos los dispositivos
- **Accesible:** Cumple estándares WCAG básicos
- **Rápido:** Carga instantánea sin dependencias externas (excepto API)

---

## 🔧 Solución de Problemas

### El chat no responde
- Verifica que hayas configurado tu API Key de Google
- Comprueba la conexión a internet
- Abre la consola del navegador (F12) para ver errores

### Las imágenes no cargan
- Las imágenes vienen de Unsplash (requiere internet)
- Verifica tu conexión a internet
- Usa URLs de imágenes locales si lo prefieres

### El login no funciona
- Asegúrate de escribir un email válido (con @)
- La contraseña debe tener mínimo 4 caracteres
- Abre la consola del navegador para ver errores específicos

### El proyecto no se ve bien en móvil
- Asegúrate de que el viewport meta está en el HTML (ya incluido)
- Recarga la página
- Prueba en modo incógnito sin caché

---

## 📝 Notas de Desarrollo

- **Sin Backend:** Este proyecto es 100% frontend. Los datos no se guardan en servidor.
- **Login Simulado:** Cualquier email/contraseña válida funciona (sin verificación real).
- **API Gratis:** Google Generative AI tiene un plan gratuito con límites de tasa.
- **Código Limpio:** El código está comentado y es fácil de modificar.

---

## 🎨 Personalización

Puedes personalizar fácilmente:

1. **Colores:** Modifica `estilos.css` (busca `#2d6a4f`, `#40916c`, etc.)
2. **Textos:** Modifica cada archivo `.html` directamente
3. **Imágenes:** Reemplaza URLs de Unsplash por tus propias imágenes
4. **Número WhatsApp:** Cambia el número en `funciones.js` (línea del evento whatsapp-btn)
5. **Nombre del Portal:** Busca "Portal Agrícola La Esperanza" y reemplaza

---

## 📞 Contacto y Soporte

Este proyecto es una demostración educativa. Si tienes preguntas:

1. Revisa la consola del navegador (F12) para errores
2. Verifica que todos los archivos estén en las carpetas correctas
3. Asegúrate de que las rutas relativas sean correctas

---

## 📄 Licencia

Este proyecto está disponible para uso libre y educativo. Siéntete libre de modificarlo según tus necesidades.

---

## 🌟 Mejoras Futuras Sugeridas

- Agregar base de datos para persistencia real
- Implementar autenticación real (JWT, OAuth)
- Agregar carrito de compra
- Sistema de calificaciones y comentarios
- Panel administrativo
- Integración con pasarelas de pago
- Notificaciones por email
- Multi-idioma

---

**Versión:** 1.0  
**Última Actualización:** Abril 2026  
**Autor:** Portal Agrícola La Esperanza
