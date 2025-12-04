# Generador de Eventos de Calendario

Aplicación web para generar links universales de calendario (Google Calendar, Outlook) y código HTML para emails con botones de agendado.

## 🚀 Características

- ✅ Generación de links para Google Calendar
- ✅ Generación de links para Outlook Web
- ✅ Descarga de archivos .ICS para Apple Calendar
- ✅ Generación de código HTML listo para usar en emails
- ✅ Vista previa en tiempo real
- ✅ Interfaz moderna y responsive

## 📦 Instalación Local

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Abrir en el navegador
# http://localhost:3000
```

## 🌐 Deploy en Vercel

### Opción 1: Deploy desde GitHub (Recomendado)

1. **Crear un repositorio en GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/tu-usuario/calendar-link-generator.git
   git push -u origin main
   ```

2. **Conectar con Vercel:**
   - Ve a [vercel.com](https://vercel.com)
   - Click en "Add New Project"
   - Importa tu repositorio de GitHub
   - Vercel detectará automáticamente que es un proyecto Next.js
   - Click en "Deploy"

### Opción 2: Deploy desde CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login en Vercel
vercel login

# Deploy
vercel

# Para producción
vercel --prod
```

## 📁 Estructura del Proyecto

```
calendar-link-generator/
├── app/
│   ├── layout.js       # Layout principal
│   ├── page.js         # Página principal
│   └── globals.css     # Estilos globales
├── next.config.js      # Configuración de Next.js
├── tailwind.config.js  # Configuración de Tailwind CSS
├── postcss.config.js   # Configuración de PostCSS
└── package.json        # Dependencias
```

## 🛠️ Tecnologías

- **Next.js 14** - Framework de React
- **React 18** - Biblioteca UI
- **Tailwind CSS** - Estilos
- **Lucide React** - Iconos

## 📝 Uso

1. Completa el formulario con los detalles del evento
2. Genera los links de calendario
3. Descarga el archivo .ICS si necesitas usar Apple Calendar
4. Copia el código HTML para incluirlo en tus emails

## 📄 Licencia

MIT

