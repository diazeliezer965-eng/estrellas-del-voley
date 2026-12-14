<!DOCTYPE html>
<html lang="es" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Estrellas del Voley | Club de Voleibol en Camaguán, Guárico</title>
  <meta name="description" content="Club de voleibol Estrellas del Voley en Camaguán, estado Guárico. Entrenamientos en el Gimnasio Rosa Osorio de 4:30 PM a 5:30 PM. Inscripciones abiertas para infantil, juvenil y libre." />
  <meta name="theme-color" content="#0a1d44" />
  <link rel="canonical" href="https://TU_USUARIO.github.io/estrellas-del-voley/" />

  <!-- Open Graph / WhatsApp / Redes Sociales -->
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="es_VE" />
  <meta property="og:site_name" content="Estrellas del Voley" />
  <meta property="og:title" content="Estrellas del Voley | Club de Voleibol en Camaguán, Guárico" />
  <meta property="og:description" content="Disciplina, técnica y trabajo en equipo en Camaguán. Entrena con nosotros en el Gimnasio Rosa Osorio, 4:30 PM – 5:30 PM." />
  <meta property="og:url" content="https://TU_USUARIO.github.io/estrellas-del-voley/" />
  <meta property="og:image" content="https://TU_USUARIO.github.io/estrellas-del-voley/img/logo.png" />
  <meta property="og:image:alt" content="Escudo de Estrellas del Voley" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Estrellas del Voley | Club de Voleibol en Camaguán" />
  <meta name="twitter:description" content="Entrenamientos en el Gimnasio Rosa Osorio, Camaguán, Guárico. 4:30 PM – 5:30 PM." />
  <meta name="twitter:image" content="https://TU_USUARIO.github.io/estrellas-del-voley/img/logo.png" />

  <link rel="icon" type="image/png" href="img/favicon.png" />
  <link rel="apple-touch-icon" href="img/logo.png" />

  <!-- Tipografías Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Montserrat:wght@700;800;900&display=swap" rel="stylesheet" />

  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            navy: { 950: '#061129', 900: '#0a1d44', 800: '#12306b', 700: '#1c4696' },
            gold: { 400: '#e5bc4b', 500: '#d4a73a', 600: '#b58b26' }
          },
          fontFamily: {
            display: ['Montserrat', 'sans-serif'],
            sans: ['Inter', 'sans-serif'],
          }
        }
      }
    }
  </script>

  <!-- Datos Estructurados SEO Local: SportsClub -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "SportsClub",
    "name": "Estrellas del Voley",
    "description": "Club de voleibol en Camaguán, estado Guárico, Venezuela. Entrenamientos formativos y competitivos.",
    "url": "https://TU_USUARIO.github.io/estrellas-del-voley/",
    "logo": "https://TU_USUARIO.github.io/estrellas-del-voley/img/logo.png",
    "sport": "Voleibol",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Camaguán",
      "addressRegion": "Guárico",
      "addressCountry": "VE",
      "streetAddress": "Gimnasio Rosa Osorio"
    },
    "openingHoursSpecification": [{
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "16:30",
      "closes": "17:30"
    }],
    "sameAs": ["https://instagram.com/TU_USUARIO"]
  }
  </script>

  <!-- Accesibilidad y animaciones suaves al hacer scroll -->
  <style>
    :focus-visible { outline: 3px solid #e5bc4b; outline-offset: 3px; border-radius: 6px; }
    .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.7s ease-out, transform 0.7s ease-out; }
    .reveal.is-visible { opacity: 1; transform: none; }
    details > summary { list-style: none; }
    details > summary::-webkit-details-marker { display: none; }
    @media (prefers-reduced-motion: reduce) {
      .reveal { opacity: 1; transform: none; transition: none; }
      html { scroll-behavior: auto; }
    }
  </style>
</head>

<body class="font-sans text-slate-800 bg-white antialiased selection:bg-gold-500 selection:text-navy-950">

  <!-- Enlace de salto para lectores de pantalla y teclado -->
  <a href="#contenido" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-gold-500 focus:text-navy-950 focus:px-4 focus:py-2 focus:rounded-lg focus:font-bold">
    Saltar al contenido principal
  </a>

  <!-- HEADER -->
  <header class="sticky top-0 z-40 bg-navy-900/95 backdrop-blur-md text-white border-b-2 border-gold-500 shadow-lg">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
      <a href="#inicio" class="flex items-center gap-3 group" aria-label="Ir al inicio - Estrellas del Voley">
        <img src="img/logo.png" alt="" aria-hidden="true" width="48" height="48" class="h-12 w-12 object-contain rounded-lg transition-transform duration-300 group-hover:scale-105" />
        <div>
          <span class="font-display font-extrabold text-lg sm:text-xl tracking-tight block leading-none">ESTRELLAS DEL VOLEY</span>
          <span class="text-[11px] uppercase tracking-widest text-gold-400 font-semibold">Camaguán · Guárico</span>
        </div>
      </a>

      <nav class="hidden md:flex items-center gap-7 text-sm font-semibold" aria-label="Navegación principal">
        <a href="#nosotros" class="hover:text-gold-400 transition-colors">Nosotros</a>
        <a href="#categorias" class="hover:text-gold-400 transition-colors">Categorías</a>
        <a href="#horarios" class="hover:text-gold-400 transition-colors">Horarios y Sede</a>
        <a href="#galeria" class="hover:text-gold-400 transition-colors">Galería</a>
        <a href="#faq" class="hover:text-gold-400 transition-colors">FAQ</a>
        <a href="#contacto" class="bg-gold-500 hover:bg-gold-400 text-navy-950 font-display font-bold px-5 py-2.5 rounded-full transition-all shadow-md hover:shadow-gold-500/30 hover:-translate-y-0.5">
          Inscríbete
        </a>
      </nav>

      <button id="menu-btn" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="mobile-menu" class="md:hidden p-2 rounded-lg text-white hover:bg-navy-800">
        <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </div>

    <div id="mobile-menu" class="hidden md:hidden bg-navy-900 border-t border-navy-800 px-6 py-5 space-y-4">
      <a href="#nosotros" class="block font-semibold hover:text-gold-400">Nosotros</a>
      <a href="#categorias" class="block font-semibold hover:text-gold-400">Categorías</a>
      <a href="#horarios" class="block font-semibold hover:text-gold-400">Horarios y Sede</a>
      <a href="#galeria" class="block font-semibold hover:text-gold-400">Galería</a>
      <a href="#faq" class="block font-semibold hover:text-gold-400">Preguntas frecuentes</a>
      <a href="#contacto" class="block text-center bg-gold-500 text-navy-950 font-display font-bold py-3 rounded-full">Inscríbete Ahora</a>
    </div>
  </header>

  <main id="contenido">
    <!-- HERO -->
    <section id="inicio" class="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white py-20 lg:py-28">
      <div class="absolute -top-24 -right-24 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" aria-hidden="true"></div>
      <div class="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" aria-hidden="true"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-12 gap-12 items-center">
        <div class="lg:col-span-7 text-center lg:text-left reveal">
          <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-800/80 border border-gold-500/40 text-gold-400 text-xs font-bold uppercase tracking-widest mb-6">
            <span class="w-2 h-2 rounded-full bg-gold-400 animate-pulse" aria-hidden="true"></span>
            Camaguán · Estado Guárico
          </span>
          <h1 class="font-display font-black text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tight mb-6">
            Forma parte de las <span class="text-gold-400">Estrellas del Voley</span>
          </h1>
          <p class="text-slate-200 text-lg sm:text-xl max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed">
            Disciplina, técnica y trabajo en equipo en el corazón de Camaguán. Entrenamientos formativos y competitivos en el <strong>Gimnasio Rosa Osorio</strong>.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a href="#contacto" class="bg-gold-500 hover:bg-gold-400 text-navy-950 font-display font-extrabold px-8 py-4 rounded-full text-base transition-all shadow-lg hover:shadow-gold-500/30 hover:-translate-y-0.5">
              Únete al Club
            </a>
            <a href="#horarios" class="border-2 border-white/80 hover:border-gold-400 hover:text-gold-400 text-white font-display font-bold px-8 py-4 rounded-full text-base transition-all">
              Ver Horarios
            </a>
          </div>
        </div>

        <div class="lg:col-span-5 flex justify-center reveal">
          <div class="relative p-6 bg-navy-800/40 backdrop-blur-sm border border-gold-500/30 rounded-3xl shadow-2xl">
            <img src="img/logo.png" alt="Escudo oficial de Estrellas del Voley" width="320" height="320" decoding="async" class="w-64 sm:w-80 h-auto object-contain mx-auto drop-shadow-[0_15px_30px_rgba(0,0,0,0.6)]" />
          </div>
        </div>
      </div>
    </section>

    <!-- NOSOTROS -->
    <section id="nosotros" class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-16 reveal">
          <span class="text-gold-600 font-display font-bold text-xs uppercase tracking-widest">Nuestra Identidad</span>
          <h2 class="font-display font-extrabold text-3xl sm:text-4xl text-navy-900 mt-2 mb-4">Quiénes Somos</h2>
          <div class="w-16 h-1.5 bg-gold-500 mx-auto rounded-full mb-6" aria-hidden="true"></div>
          <p class="text-slate-600 text-lg leading-relaxed">
            <strong>Estrellas del Voley</strong> es un club deportivo de Camaguán, estado Guárico, comprometido con el desarrollo integral de niños, jóvenes y adultos a través de la pasión por el voleibol, los valores y la constancia en cada entrenamiento.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div class="reveal bg-slate-50 border border-slate-100 rounded-2xl p-8 text-center shadow-sm">
            <span class="font-display font-black text-4xl sm:text-5xl text-navy-800 block mb-2">+10</span>
            <span class="text-sm font-semibold text-slate-600 uppercase tracking-wider">Años de trayectoria</span>
          </div>
          <div class="reveal bg-slate-50 border border-slate-100 rounded-2xl p-8 text-center shadow-sm">
            <span class="font-display font-black text-4xl sm:text-5xl text-navy-800 block mb-2">+80</span>
            <span class="text-sm font-semibold text-slate-600 uppercase tracking-wider">Atletas activos</span>
          </div>
          <div class="reveal bg-slate-50 border border-slate-100 rounded-2xl p-8 text-center shadow-sm">
            <span class="font-display font-black text-4xl sm:text-5xl text-navy-800 block mb-2">5</span>
            <span class="text-sm font-semibold text-slate-600 uppercase tracking-wider">Entrenadores dedicados</span>
          </div>
        </div>
      </div>
    </section>

    <!-- CATEGORÍAS -->
    <section id="categorias" class="py-20 bg-slate-50 border-y border-slate-200/70">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-16 reveal">
          <span class="text-gold-600 font-display font-bold text-xs uppercase tracking-widest">Formación por Niveles</span>
          <h2 class="font-display font-extrabold text-3xl sm:text-4xl text-navy-900 mt-2 mb-4">Nuestras Categorías</h2>
          <div class="w-16 h-1.5 bg-gold-500 mx-auto rounded-full" aria-hidden="true"></div>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <article class="reveal bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border-t-4 border-gold-500 hover:-translate-y-1">
            <div class="w-12 h-12 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center font-display font-black text-xl mb-6" aria-hidden="true">01</div>
            <h3 class="font-display font-extrabold text-2xl text-navy-900 mb-3">Infantil</h3>
            <p class="text-slate-600 leading-relaxed mb-4">
              Iniciación deportiva, coordinación motriz, recepción, saque y fundamentos básicos del voleibol en un ambiente formativo.
            </p>
            <span class="inline-block text-xs font-bold text-navy-800 bg-navy-900/5 px-3 py-1 rounded-full">Iniciación y Base</span>
          </article>

          <article class="reveal bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border-t-4 border-gold-500 hover:-translate-y-1">
            <div class="w-12 h-12 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center font-display font-black text-xl mb-6" aria-hidden="true">02</div>
            <h3 class="font-display font-extrabold text-2xl text-navy-900 mb-3">Juvenil</h3>
            <p class="text-slate-600 leading-relaxed mb-4">
              Perfeccionamiento técnico, sistemas tácticos de juego, remate, bloqueo y preparación para torneos regionales y estadales.
            </p>
            <span class="inline-block text-xs font-bold text-navy-800 bg-navy-900/5 px-3 py-1 rounded-full">Técnica y Competencia</span>
          </article>

          <article class="reveal bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border-t-4 border-gold-500 hover:-translate-y-1">
            <div class="w-12 h-12 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center font-display font-black text-xl mb-6" aria-hidden="true">03</div>
            <h3 class="font-display font-extrabold text-2xl text-navy-900 mb-3">Libre / Adultos</h3>
            <p class="text-slate-600 leading-relaxed mb-4">
              Entrenamiento físico, fogueo competitivo y participación en ligas e intercambios deportivos en todo el estado Guárico.
            </p>
            <span class="inline-block text-xs font-bold text-navy-800 bg-navy-900/5 px-3 py-1 rounded-full">Alto Rendimiento y Liga</span>
          </article>
        </div>
      </div>
    </section>

    <!-- HORARIOS Y SEDE -->
    <section id="horarios" class="py-20 bg-white">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-14 reveal">
          <span class="text-gold-600 font-display font-bold text-xs uppercase tracking-widest">Entrena con Nosotros</span>
          <h2 class="font-display font-extrabold text-3xl sm:text-4xl text-navy-900 mt-2 mb-4">Horarios y Ubicación</h2>
          <div class="w-16 h-1.5 bg-gold-500 mx-auto rounded-full" aria-hidden="true"></div>
        </div>

        <div class="grid md:grid-cols-2 gap-8">
          <div class="reveal bg-navy-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl border-b-4 border-gold-500 flex flex-col justify-between">
            <div>
              <span class="text-gold-400 font-display font-bold text-xs uppercase tracking-widest">Horario Oficial</span>
              <h3 class="font-display font-extrabold text-2xl sm:text-3xl mt-2 mb-4">4:30 PM – 5:30 PM</h3>
              <p class="text-slate-300 leading-relaxed mb-6">
                Sesiones de lunes a viernes enfocadas en preparación física, técnica individual y juego colectivo.
              </p>
            </div>
            <div class="pt-4 border-t border-navy-800 text-sm text-gold-400 font-semibold">
              Puntualidad e hidratación obligatoria en cancha
            </div>
          </div>

          <div class="reveal bg-navy-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl border-b-4 border-gold-500 flex flex-col justify-between">
            <div>
              <span class="text-gold-400 font-display font-bold text-xs uppercase tracking-widest">Nuestra Cancha</span>
              <h3 class="font-display font-extrabold text-2xl sm:text-3xl mt-2 mb-4">Gimnasio Rosa Osorio</h3>
              <p class="text-slate-300 leading-relaxed mb-6">
                Camaguán, Estado Guárico, Venezuela. Punto de encuentro para atletas, representantes y amantes del voleibol.
              </p>
            </div>
            <div>
              <a href="https://www.google.com/maps/search/?api=1&query=Gimnasio+Rosa+Osorio+Camaguan+Guarico" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-950 font-display font-bold px-6 py-3 rounded-full text-sm transition-all">
                Abrir en Google Maps
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- GALERÍA -->
    <section id="galeria" class="py-20 bg-slate-50 border-y border-slate-200/70">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-14 reveal">
          <span class="text-gold-600 font-display font-bold text-xs uppercase tracking-widest">En la Cancha</span>
          <h2 class="font-display font-extrabold text-3xl sm:text-4xl text-navy-900 mt-2 mb-4">Galería del Club</h2>
          <div class="w-16 h-1.5 bg-gold-500 mx-auto rounded-full mb-4" aria-hidden="true"></div>
          <p class="text-slate-600">Haz clic en cualquier fotografía para verla en pantalla completa.</p>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <button type="button" onclick="openLightbox('img/foto1.jpg', 'Entrenamiento en el Rosa Osorio', this)" class="reveal group relative overflow-hidden rounded-2xl shadow-md" aria-label="Ampliar foto: Entrenamiento en el Rosa Osorio">
            <img src="img/foto1.jpg" alt="Entrenamiento del club en el Gimnasio Rosa Osorio" width="600" height="256" loading="lazy" decoding="async" class="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105" />
            <div class="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-5">
              <span class="text-white font-display font-bold text-sm">Entrenamiento en el Rosa Osorio</span>
            </div>
          </button>

          <button type="button" onclick="openLightbox('img/foto2.jpg', 'Acción en la cancha', this)" class="reveal group relative overflow-hidden rounded-2xl shadow-md" aria-label="Ampliar foto: Acción en la cancha">
            <img src="img/foto2.jpg" alt="Partido oficial del club Estrellas del Voley" width="600" height="256" loading="lazy" decoding="async" class="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105" />
            <div class="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-5">
              <span class="text-white font-display font-bold text-sm">Acción en la cancha</span>
            </div>
          </button>

          <button type="button" onclick="openLightbox('img/foto3.jpg', 'Familia Estrellas del Voley', this)" class="reveal group relative overflow-hidden rounded-2xl shadow-md" aria-label="Ampliar foto: Familia Estrellas del Voley">
            <img src="img/foto3.jpg" alt="Equipo completo de Estrellas del Voley" width="600" height="256" loading="lazy" decoding="async" class="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105" />
            <div class="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-5">
              <span class="text-white font-display font-bold text-sm">Familia Estrellas del Voley</span>
            </div>
          </button>
        </div>
      </div>
    </section>

    <!-- REQUISITOS DE INSCRIPCIÓN -->
    <section id="requisitos" class="py-20 bg-white">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-14 reveal">
          <span class="text-gold-600 font-display font-bold text-xs uppercase tracking-widest">Antes de Empezar</span>
          <h2 class="font-display font-extrabold text-3xl sm:text-4xl text-navy-900 mt-2 mb-4">Requisitos de Inscripción</h2>
          <div class="w-16 h-1.5 bg-gold-500 mx-auto rounded-full" aria-hidden="true"></div>
        </div>

        <div class="grid sm:grid-cols-2 gap-6">
          <div class="reveal flex gap-4 p-6 rounded-2xl bg-slate-50 border border-slate-100">
            <span class="flex-shrink-0 w-10 h-10 rounded-full bg-navy-900 text-gold-400 flex items-center justify-center font-display font-bold" aria-hidden="true">✓</span>
            <div>
              <h3 class="font-display font-bold text-navy-900 mb-1">Fotocopia de cédula</h3>
              <p class="text-slate-600 text-sm">Del atleta y del representante legal (en caso de menores de edad).</p>
            </div>
          </div>

          <div class="reveal flex gap-4 p-6 rounded-2xl bg-slate-50 border border-slate-100">
            <span class="flex-shrink-0 w-10 h-10 rounded-full bg-navy-900 text-gold-400 flex items-center justify-center font-display font-bold" aria-hidden="true">✓</span>
            <div>
              <h3 class="font-display font-bold text-navy-900 mb-1">Constancia médica</h3>
              <p class="text-slate-600 text-sm">Certificado de aptitud física reciente para la práctica deportiva.</p>
            </div>
          </div>

          <div class="reveal flex gap-4 p-6 rounded-2xl bg-slate-50 border border-slate-100">
            <span class="flex-shrink-0 w-10 h-10 rounded-full bg-navy-900 text-gold-400 flex items-center justify-center font-display font-bold" aria-hidden="true">✓</span>
            <div>
              <h3 class="font-display font-bold text-navy-900 mb-1">Indumentaria deportiva</h3>
              <p class="text-slate-600 text-sm">Franela, short, zapatos deportivos adecuados y botella de agua personal.</p>
            </div>
          </div>

          <div class="reveal flex gap-4 p-6 rounded-2xl bg-slate-50 border border-slate-100">
            <span class="flex-shrink-0 w-10 h-10 rounded-full bg-navy-900 text-gold-400 flex items-center justify-center font-display font-bold" aria-hidden="true">✓</span>
            <div>
              <h3 class="font-display font-bold text-navy-900 mb-1">Asistencia y compromiso</h3>
              <p class="text-slate-600 text-sm">Llegar 10 minutos antes de las 4:30 PM para el calentamiento grupal.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- PREGUNTAS FRECUENTES (FAQ) -->
    <section id="faq" class="py-20 bg-slate-50 border-t border-slate-200/70">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12 reveal">
          <span class="text-gold-600 font-display font-bold text-xs uppercase tracking-widest">Resolvemos tus Dudas</span>
          <h2 class="font-display font-extrabold text-3xl sm:text-4xl text-navy-900 mt-2 mb-4">Preguntas Frecuentes</h2>
          <div class="w-16 h-1.5 bg-gold-500 mx-auto rounded-full" aria-hidden="true"></div>
        </div>

        <div class="space-y-4 reveal">
          <details class="group bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <summary class="flex items-center justify-between font-display font-bold text-navy-900 cursor-pointer">
              <span>¿Necesito experiencia previa para entrar al club?</span>
              <span class="text-gold-600 text-xl transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p class="mt-3 text-slate-600 text-sm leading-relaxed">
              No. Contamos con grupos de iniciación donde enseñamos desde cero la postura, el voleo, el saque y las reglas básicas del juego.
            </p>
          </details>

          <details class="group bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <summary class="flex items-center justify-between font-display font-bold text-navy-900 cursor-pointer">
              <span>¿Puedo ir a una clase de prueba antes de inscribirme?</span>
              <span class="text-gold-600 text-xl transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p class="mt-3 text-slate-600 text-sm leading-relaxed">
              Sí, puedes acercarte al Gimnasio Rosa Osorio a las 4:30 PM o escribirnos por WhatsApp para coordinar tu primera sesión de evaluación.
            </p>
          </details>

          <details class="group bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <summary class="flex items-center justify-between font-display font-bold text-navy-900 cursor-pointer">
              <span>¿Debo llevar mi propio balón de voleibol?</span>
              <span class="text-gold-600 text-xl transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p class="mt-3 text-slate-600 text-sm leading-relaxed">
              El club dispone de balones y malla para los entrenamientos, aunque si tienes tu propio balón puedes traerlo identificado con tu nombre.
            </p>
          </details>
        </div>
      </div>
    </section>

    <!-- CONTACTO E INSCRIPCIÓN -->
    <section id="contacto" class="py-20 bg-navy-950 text-white">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center reveal">
        <span class="text-gold-400 font-display font-bold text-xs uppercase tracking-widest">Inscripciones Abiertas</span>
        <h2 class="font-display font-extrabold text-3xl sm:text-4xl mt-2 mb-4">¿Listo para entrenar con nosotros?</h2>
        <p class="text-slate-300 text-lg max-w-2xl mx-auto mb-10">
          Contáctanos directamente por WhatsApp o Instagram para recibir información sobre inscripciones, requisitos y categorías en Camaguán.
        </p>

        <div class="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <!-- Reemplaza 58412XXXXXXX por el número real -->
          <a href="https://wa.me/58412XXXXXXX?text=Hola%2C%20quiero%20informaci%C3%B3n%20para%20inscribirme%20en%20Estrellas%20del%20Voley%20en%20Camagu%C3%A1n" target="_blank" rel="noopener noreferrer" class="bg-gold-500 hover:bg-gold-400 text-navy-950 font-display font-extrabold px-8 py-4 rounded-full text-base transition-all shadow-lg">
            Escribir al WhatsApp
          </a>
          <!-- Reemplaza TU_USUARIO por el Instagram real -->
          <a href="https://instagram.com/TU_USUARIO" target="_blank" rel="noopener noreferrer" class="border-2 border-white hover:border-gold-400 hover:text-gold-400 text-white font-display font-bold px-8 py-4 rounded-full text-base transition-all">
            Seguir en Instagram
          </a>
        </div>

        <p class="text-sm text-slate-400">
          Sede: Gimnasio Rosa Osorio · Camaguán, Estado Guárico · Horario: 4:30 PM a 5:30 PM
        </p>
      </div>
    </section>
  </main>

  <!-- PIE DE PÁGINA -->
  <footer class="bg-navy-900 text-slate-300 py-8 border-t border-navy-800 text-center text-sm">
    <div class="max-w-7xl mx-auto px-4">
      <p>&copy; <span id="year"></span> <strong>Estrellas del Voley</strong> · Camaguán, Estado Guárico. Todos los derechos reservados.</p>
    </div>
  </footer>

  <!-- BOTÓN FLOTANTE WHATSAPP -->
  <a href="https://wa.me/58412XXXXXXX?text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20Estrellas%20del%20Voley" target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp a Estrellas del Voley" class="fixed bottom-5 right-5 z-40 bg-emerald-500 hover:bg-emerald-400 text-white p-3.5 rounded-full shadow-xl transition-transform hover:scale-105">
    <svg class="w-6 h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z"/>
    </svg>
  </a>

  <!-- MODAL LIGHTBOX ACCESIBLE -->
  <div id="lightbox" role="dialog" aria-modal="true" aria-labelledby="lightbox-caption" aria-hidden="true" onclick="closeLightbox()" class="hidden fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="relative max-w-4xl w-full text-center" onclick="event.stopPropagation()">
      <button id="lightbox-close" type="button" onclick="closeLightbox()" aria-label="Cerrar galería" class="absolute -top-11 right-0 text-white hover:text-gold-400 font-bold text-sm uppercase tracking-wider px-2 py-1">
        Cerrar ✕
      </button>
      <img id="lightbox-img" src="" alt="" class="max-h-[80vh] mx-auto rounded-xl shadow-2xl" />
      <p id="lightbox-caption" class="text-white font-display font-semibold mt-4"></p>
    </div>
  </div>

  <!-- SCRIPTS INTERACTIVOS -->
  <script>
    // Año automático en footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Menú móvil con aria-expanded
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    menuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      menuBtn.setAttribute('aria-expanded', String(!isHidden));
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Animaciones suaves al hacer scroll (IntersectionObserver)
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealEls.forEach(el => observer.observe(el));
    } else {
      revealEls.forEach(el => el.classList.add('is-visible'));
    }

    // Lightbox con gestión de foco accesible
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    let lastTrigger = null;

    function openLightbox(src, caption, triggerEl) {
      lastTrigger = triggerEl || document.activeElement;
      lightboxImg.src = src;
      lightboxImg.alt = caption;
      lightboxCaption.textContent = caption;
      lightbox.classList.remove('hidden');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      lightboxClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.add('hidden');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastTrigger) lastTrigger.focus();
    }

    document.addEventListener('keydown', (e) => {
      if (lightbox.classList.contains('hidden')) return;
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'Tab') {
        // Mantiene el foco atrapado en el botón de cierre dentro del modal
        e.preventDefault();
        lightboxClose.focus();
      }
    });
  </script>
</body>
</html>