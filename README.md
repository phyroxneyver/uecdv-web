# Unidad Educativa Centro de Vida - Sitio Web

Proyecto web completo para la **Unidad Educativa Centro de Vida**, creado con Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, next-themes, lucide-react y embla-carousel-react.

Incluye:

- Landing page institucional completa.
- Diseño responsive mobile-first.
- Modo claro y modo oscuro.
- Navbar fijo con menú móvil.
- Hero profesional.
- Secciones de Nosotros, Niveles, Pilares, Bilingüe, Cristocéntrica, Estadísticas, Galería, Actividades, Testimonios, Admisiones, FAQ, Ubicación, Contacto y Footer.
- Botón flotante de WhatsApp configurable.
- Botón volver arriba.
- SEO básico y accesibilidad.
- Datos editables desde la carpeta `data`.
- Logo oficial ubicado en `public/images/logo_uecdv.png`.

---

## FASE 1: Requisitos previos

Instala en tu computadora:

1. **Node.js LTS** desde la página oficial de Node.js.
2. **Visual Studio Code** para editar archivos.
3. **Google Chrome, Microsoft Edge o Firefox** para probar la página.
4. **Git** si vas a subir el proyecto a GitHub.

Verifica que Node y npm estén instalados:

```bash
node -v
npm -v
```

Si esos comandos muestran una versión, todo está bien.

---

## FASE 2: Crear el proyecto desde cero

Si quieres crearlo manualmente desde cero, ejecuta:

```bash
npx create-next-app@latest uecdv-web --typescript --tailwind --eslint --app
```

Si te hace preguntas, responde así:

- TypeScript: Yes
- ESLint: Yes
- Tailwind CSS: Yes
- App Router: Yes
- src directory: No
- Turbopack: puedes elegir Yes o No
- import alias: Yes, deja `@/*`

Luego entra al proyecto:

```bash
cd uecdv-web
```

Instala las dependencias:

```bash
npm install framer-motion lucide-react embla-carousel-react next-themes clsx tailwind-merge
```

Después copia los archivos de este paquete dentro de tu proyecto.

---

## FASE 3: Usar este proyecto ya listo

Si descargaste este ZIP, no necesitas crear todo manualmente. Solo entra a la carpeta del proyecto y ejecuta:

```bash
npm install
npm run dev
```

Abre en el navegador:

```text
http://localhost:3000
```

---

## FASE 4: Logo e imágenes

El logo oficial debe estar en:

```text
public/images/logo_uecdv.png
```

Las imágenes principales están en:

```text
public/images/
```

La galería está en:

```text
public/images/gallery/
```

Puedes reemplazar las imágenes temporales por fotos reales manteniendo el mismo nombre de archivo. Si cambias nombres, actualiza los archivos dentro de `data`.

---

## FASE 5: Editar contenido

La forma más fácil de editar es abrir la carpeta `data`:

- `data/site.ts`: nombre, dirección, WhatsApp, correo, horarios, redes, links, frases, mapa.
- `data/levels.ts`: niveles educativos.
- `data/pillars.ts`: pilares institucionales.
- `data/gallery.ts`: imágenes y textos de galería.
- `data/testimonials.ts`: testimonios.
- `data/activities.ts`: actividades.
- `data/faq.ts`: preguntas frecuentes.

### Cambiar WhatsApp

Abre `data/site.ts` y busca:

```ts
whatsapp: {
  number: "",
  message: "Hola, deseo solicitar información sobre la Unidad Educativa Centro de Vida."
}
```

Coloca el número con código de país. Ejemplo para Bolivia:

```ts
number: "59170000000"
```

No uses espacios ni signos.

---

## FASE 6: Probar responsive en celular

1. Abre `http://localhost:3000`.
2. Presiona `F12`.
3. Activa el icono de celular/tablet en DevTools.
4. Prueba tamaños como:
   - iPhone SE
   - iPhone 12/13/14
   - Samsung Galaxy
   - iPad
   - Laptop
5. Revisa:
   - Que no exista scroll horizontal.
   - Que el menú hamburguesa abra y cierre bien.
   - Que el hero se vea bien.
   - Que los botones sean fáciles de tocar.
   - Que los carruseles funcionen.
   - Que el formulario sea cómodo.
   - Que modo claro/oscuro funcione.

---

## FASE 7: Subir a GitHub

Crea un repositorio vacío en GitHub y luego ejecuta:

```bash
git init
git add .
git commit -m "Primera versión Unidad Educativa Centro de Vida"
git branch -M main
git remote add origin URL_DEL_REPOSITORIO
git push -u origin main
```

Cambia `URL_DEL_REPOSITORIO` por la URL real de GitHub.

---

## FASE 8: Subir a Vercel

1. Entra a Vercel.
2. Inicia sesión con GitHub.
3. Presiona **Add New Project**.
4. Selecciona tu repositorio.
5. Vercel detectará Next.js automáticamente.
6. Presiona **Deploy**.
7. Espera unos minutos y obtendrás un enlace público.

---

## Errores comunes

### npm o node no se reconoce

Instala Node.js LTS y reinicia la computadora.

### Error al instalar dependencias

Borra `node_modules` y `package-lock.json`, luego ejecuta:

```bash
npm install
```

### El logo no aparece

Verifica que exista exactamente esta ruta:

```text
public/images/logo_uecdv.png
```

El nombre debe estar igual, respetando mayúsculas y minúsculas.

### Puerto 3000 ocupado

Ejecuta:

```bash
npm run dev -- -p 3001
```

Luego abre:

```text
http://localhost:3001
```

### Error de hydration con next-themes

Este proyecto ya usa `suppressHydrationWarning` en `app/layout.tsx` y un botón de tema que espera a que el componente esté montado.

### El modo oscuro no cambia

Revisa que `tailwind.config.ts` tenga:

```ts
darkMode: "class"
```

### Menú móvil no abre

Revisa que `components/Navbar.tsx` tenga `"use client";` arriba del archivo.

### Carrusel no funciona

Revisa que instalaste:

```bash
npm install embla-carousel-react
```

### Se ve mal en celular o hay scroll horizontal

Abre DevTools, activa modo responsive y revisa si alguna imagen o texto largo está saliéndose. Las secciones ya están preparadas con `overflow-hidden`, grillas responsive y contenedores fluidos.

---

## Comando principal

Para ejecutar:

```bash
npm run dev
```
