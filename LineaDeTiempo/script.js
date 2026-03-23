const lenguajes = [
  {
    "anio": 1843,
    "nombre": "Máquina Analítica",
    "creador": "Ada Lovelace",
    "nivel": "Bajo",
    "paradigma": "Imperativo",
    "tipado": "No aplica / No aplica",
    "ejecucion": "Interpretado",
    "hito": "Primer programa diseñado para calcular los números de Bernoulli.",
    "color_hex": "#2B2B2B",
    "imagen": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Ada_Lovelace_portrait.jpg"
  },
  {
    "anio": 1936,
    "nombre": "Máquina Universal (Concepto)",
    "creador": "Alan Turing",
    "nivel": "Teórico",
    "paradigma": "Teoría de la Computación",
    "tipado": "N/A",
    "ejecucion": "N/A",
    "hito": "Propuso el concepto de una máquina universal que podía seguir instrucciones.",
    "color_hex": "#4A4A4A",
    "imagen": "https://upload.wikimedia.org/wikipedia/commons/a/a1/Alan_Turing_Aged_16.jpg"
  },
  {
    "anio": 1943,
    "nombre": "Plankalkül",
    "creador": "Konrad Zuse",
    "nivel": "Alto",
    "paradigma": "Imperativo",
    "tipado": "Estático",
    "ejecucion": "Compilado",
    "hito": "Primer lenguaje de programación de alto nivel diseñado para una computadora.",
    "color_hex": "#5D5D5D",
    "imagen": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9OFVm52ORnC3NCcgwlOkoIXELaY2IoPdoyQ&s"
  },
  {
    "anio": 1949,
    "nombre": "Assembly",
    "creador": "Varios investigadores",
    "nivel": "Bajo",
    "paradigma": "Imperativo",
    "tipado": "Débil",
    "ejecucion": "Ensamblado",
    "hito": "Simplificó las instrucciones de máquina usando mnemónicos legibles por humanos.",
    "color_hex": "#8B0000",
    "imagen": "https://img.icons8.com/color/1200/assembly.jpg"
  },
  {
    "anio": 1952,
    "nombre": "Autocode",
    "creador": "Alick Glennie",
    "nivel": "Alto",
    "paradigma": "Imperativo",
    "tipado": "Débil",
    "ejecucion": "Compilado",
    "hito": "Primer lenguaje compilado implementado, desarrollado para la computadora Mark 1.",
    "color_hex": "#8B4513",
    "imagen": "https://time.graphics/uploadedFiles/500/b4/3d/b43dee5290727d80619522125c7784dd.jpg"
  },
  {
    "anio": 1957,
    "nombre": "Fortran",
    "creador": "John Backus",
    "nivel": "Alto",
    "paradigma": "Imperativo",
    "tipado": "Estático / Fuerte",
    "ejecucion": "Compilado",
    "hito": "Primer lenguaje de alto nivel comercial para cálculos científicos.",
    "color_hex": "#734F96",
    "imagen": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Fortran_logo.svg"
  },
  {
    "anio": 1958,
    "nombre": "Lisp",
    "creador": "John McCarthy",
    "nivel": "Alto",
    "paradigma": "Funcional",
    "tipado": "Dinámico / Fuerte",
    "ejecucion": "Interpretado",
    "hito": "Pionero en procesamiento de listas, recursividad y recolección de basura.",
    "color_hex": "#E34F26",
    "imagen": "https://upload.wikimedia.org/wikipedia/commons/4/48/Lisp_logo.svg"
  },
  {
    "anio": 1958,
    "nombre": "ALGOL",
    "creador": "Comité Internacional",
    "nivel": "Alto",
    "paradigma": "Imperativo / Estructurado",
    "tipado": "Estático / Fuerte",
    "ejecucion": "Compilado",
    "hito": "Punto de origen de lenguajes como Pascal, C y Java. Introdujo bloques de código.",
    "color_hex": "#4682B4",
    "imagen": "https://lh3.googleusercontent.com/proxy/V_N5GLXSwJXFptEpvHVjcw7XX74s-habbCwpQy7SvMhC8sZ8VTT1yB-qljiryXVjRUuYDoLyfRJkospYHc72NljM3ir7MeZCRuQE_amLKJWS2h_9"
  },
  {
    "anio": 1959,
    "nombre": "COBOL",
    "creador": "Grace Hopper / CODASYL",
    "nivel": "Alto",
    "paradigma": "Imperativo / Procedural",
    "tipado": "Estático / Fuerte",
    "ejecucion": "Compilado",
    "hito": "Diseñado para negocios y finanzas, con sintaxis similar al idioma inglés.",
    "color_hex": "#005ca5",
    "imagen": "https://images.ctfassets.net/aoyx73g9h2pg/3I3A4ygrXt6SluV03OhLQi/4b2660154eb25b76eaacfad0d6cfe4cc/What_is_COBOL.png"
  },
  {
    "anio": 1964,
    "nombre": "BASIC",
    "creador": "John G. Kemeny y Thomas E. Kurtz",
    "nivel": "Alto",
    "paradigma": "Imperativo",
    "tipado": "Dinámico",
    "ejecucion": "Interpretado",
    "hito": "Diseñado para la enseñanza, popularizado masivamente en las primeras microcomputadoras.",
    "color_hex": "#008080",
    "imagen": "https://cdn.mikroe.com/ebooks/img/5/2016/01/pic-microcontrollers-programming-in-basic-chapter-02-image-8.gif"
  },
  {
    "anio": 1970,
    "nombre": "Pascal",
    "creador": "Niklaus Wirth",
    "nivel": "Alto",
    "paradigma": "Imperativo / Estructurado",
    "tipado": "Estático / Fuerte",
    "ejecucion": "Compilado",
    "hito": "Lenguaje estructurado diseñado para facilitar la enseñanza de programación.",
    "color_hex": "#B0CE4E",
    "imagen": "https://lenguajesdeprogramacion.net/wp-content/uploads/2017/10/lenguaje-de-programacion-pascal.png"
  },
  {
    "anio": 1972,
    "nombre": "C",
    "creador": "Dennis Ritchie",
    "nivel": "Medio",
    "paradigma": "Imperativo",
    "tipado": "Estático / Débil",
    "ejecucion": "Compilado",
    "hito": "Lenguaje de nivel medio que desplazó al ensamblador en sistemas.",
    "color_hex": "#A8B9CC",
    "imagen": "https://upload.wikimedia.org/wikipedia/commons/1/18/C_Programming_Language.svg"
  },
  {
    "anio": 1972,
    "nombre": "Smalltalk",
    "creador": "Alan Kay / Adele Goldberg",
    "nivel": "Alto",
    "paradigma": "Orientado a Objetos (Puro)",
    "tipado": "Dinámico / Fuerte",
    "ejecucion": "Interpretado",
    "hito": "Pionero absoluto en la programación orientada a objetos y las interfaces gráficas.",
    "color_hex": "#F0E68C",
    "imagen": "https://leocamello.gallerycdn.vsassets.io/extensions/leocamello/vscode-smalltalk/0.1.1/1746146773693/Microsoft.VisualStudio.Services.Icons.Default"
  },
  {
    "anio": 1974,
    "nombre": "SQL",
    "creador": "Raymond Boyce / Donald Chamberlin",
    "nivel": "Alto",
    "paradigma": "Declarativo",
    "tipado": "Estático / Fuerte",
    "ejecucion": "Interpretado",
    "hito": "Lenguaje estándar universal para visualizar y alterar información en bases de datos relacionales.",
    "color_hex": "#E38C00",
    "imagen": "https://upload.wikimedia.org/wikipedia/commons/8/87/Sql_data_base_with_logo.png"
  },
  {
    "anio": 1983,
    "nombre": "Ada",
    "creador": "Jean Ichbiah",
    "nivel": "Alto",
    "paradigma": "Imperativo / Orientado a Objetos",
    "tipado": "Estático / Fuerte",
    "ejecucion": "Compilado",
    "hito": "Diseñado para el DoD con énfasis en abstracción y seguridad.",
    "color_hex": "#02F88C",
    "imagen": "https://upload.wikimedia.org/wikipedia/commons/3/31/Ada_horizon_green_logo_with_slogan.svg"
  },
  {
    "anio": 1985,
    "nombre": "C++",
    "creador": "Bjarne Stroustrup",
    "nivel": "Medio",
    "paradigma": "Multiparadigma",
    "tipado": "Estático / Híbrido",
    "ejecucion": "Compilado",
    "hito": "Extensión orientada a objetos de C con gran soporte para genéricos.",
    "color_hex": "#00599C",
    "imagen": "https://upload.wikimedia.org/wikipedia/commons/1/18/ISO_C%2B%2B_Logo.svg"
  },
  {
    "anio": 1991,
    "nombre": "Python",
    "creador": "Guido van Rossum",
    "nivel": "Alto",
    "paradigma": "Multiparadigma",
    "tipado": "Dinámico / Fuerte",
    "ejecucion": "Interpretado",
    "hito": "Sintaxis clara y legible que favorece el desarrollo rápido .",
    "color_hex": "#FFD43B",
    "imagen": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg"
  },
  {
    "anio": 1993,
    "nombre": "Ruby",
    "creador": "Yukihiro Matsumoto",
    "nivel": "Alto",
    "paradigma": "Multiparadigma / Orientado a Objetos",
    "tipado": "Dinámico / Fuerte",
    "ejecucion": "Interpretado",
    "hito": "Diseñado para la productividad y la diversión del desarrollador, popularizado por Ruby on Rails.",
    "color_hex": "#CC342D",
    "imagen": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2mCdRQPeA8gQ3-u0lZqtqvaQXioR6rwj9bw&s"
  },
  {
    "anio": 1995,
    "nombre": "Java",
    "creador": "James Gosling",
    "nivel": "Alto",
    "paradigma": "Orientado a Objetos",
    "tipado": "Estático / Fuerte",
    "ejecucion": "Híbrido",
    "hito": "Utiliza una máquina virtual que permite portabilidad en múltiples plataformas.",
    "color_hex": "#B07219",
    "imagen": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg"
  },
  {
    "anio": 1995,
    "nombre": "JavaScript",
    "creador": "Brendan Eich",
    "nivel": "Alto",
    "paradigma": "Multiparadigma",
    "tipado": "Dinámico / Débil",
    "ejecucion": "Interpretado",
    "hito": "Lenguaje scripting principal para web dinámico en el navegador.",
    "color_hex": "#F7DF1E",
    "imagen": "https://upload.wikimedia.org/wikipedia/commons/9/99/Unofficial_JavaScript_logo_2.svg"
  },
  {
    "anio": 1995,
    "nombre": "PHP",
    "creador": "Rasmus Lerdorf",
    "nivel": "Alto",
    "paradigma": "Multiparadigma",
    "tipado": "Dinámico / Débil",
    "ejecucion": "Interpretado",
    "hito": "Lenguaje de scripting de propósito general especialmente adecuado para el desarrollo web backend.",
    "color_hex": "#777BB4",
    "imagen": "https://upload.wikimedia.org/wikipedia/commons/2/27/PHP-logo.svg"
  },
  {
    "anio": 2000,
    "nombre": "C#",
    "creador": "Anders Hejlsberg",
    "nivel": "Alto",
    "paradigma": "Orientado a Objetos",
    "tipado": "Estático / Fuerte",
    "ejecucion": "Híbrido",
    "hito": "Lenguaje principal de Microsoft para plataforma .NET, influenciado por Java.",
    "color_hex": "#239120",
    "imagen": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Csharp_Logo.png"
  },
  {
    "anio": 2009,
    "nombre": "Go",
    "creador": "Ken Thompson",
    "nivel": "Alto",
    "paradigma": "Multiparadigma / Concurrente",
    "tipado": "Estático / Fuerte",
    "ejecucion": "Compilado",
    "hito": "Soporte nativo para concurrencia mediante goroutines y compilación rápida.",
    "color_hex": "#00ADD8",
    "imagen": "https://upload.wikimedia.org/wikipedia/commons/0/05/Go_Logo_Blue.svg"
  },
  {
    "anio": 2014,
    "nombre": "Swift",
    "creador": "Apple",
    "nivel": "Alto",
    "paradigma": "Multiparadigma (Protocolos)",
    "tipado": "Estático / Fuerte",
    "ejecucion": "Compilado",
    "hito": "Reemplazo de Objective-C, más versátil para apps móviles, nube y escritorio.",
    "color_hex": "#F05138",
    "imagen": "https://www.clipartmax.com/png/middle/238-2382168_swift-is-a-general-purpose-multi-paradigm-compiled-swift-programming-language-logo.png"
  },
  {
    "anio": 2015,
    "nombre": "Rust",
    "creador": "Mozilla Research",
    "nivel": "Medio",
    "paradigma": "Multiparadigma",
    "tipado": "Estático / Fuerte",
    "ejecucion": "Compilado",
    "hito": "Garantiza seguridad de memoria y prevención de concurrencia insegura.",
    "color_hex": "#DEA584",
    "imagen": "https://upload.wikimedia.org/wikipedia/commons/d/d5/Rust_programming_language_black_logo.svg"
  }
];

// 2. LÓGICA DE DIBUJO
const timelineContainer = document.getElementById('timeline');

lenguajes.forEach(lang => {
  const card = document.createElement('div');
  card.className = 'timeline-item';
  card.style.borderLeft = `6px solid ${lang.color_hex}`;

  card.innerHTML = `
        <div class="date">${lang.anio}</div>
        <img src="${lang.imagen}" alt="${lang.nombre} logo" class="lang-logo">
        <h2>${lang.nombre}</h2>
        <p><strong>Creador:</strong> ${lang.creador}</p>
        
        <div class="tech-details">
            <div><strong>Nivel:</strong> ${lang.nivel}</div>
            <div><strong>Paradigma:</strong> ${lang.paradigma}</div>
            <div><strong>Tipado:</strong> ${lang.tipado}</div>
            <div><strong>Ejecución:</strong> ${lang.ejecucion}</div>
        </div>
        
        <p class="hito">🚀 ${lang.hito}</p>
    `;

  timelineContainer.appendChild(card);
});

// 3. MOTOR DE ANIMACIONES SCROLL (INTERSECTION OBSERVER)
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.15
};

const appleRevealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

const cardsToAnimate = document.querySelectorAll('.timeline-item');
cardsToAnimate.forEach(card => appleRevealObserver.observe(card));

// --- 4. LÓGICA DEL BOTÓN MODO CLARO/OSCURO ---
const themeButton = document.getElementById('theme-button');

if (themeButton) {
    themeButton.addEventListener('click', () => {
        // Cambia la clase 'light-mode' en el body
        document.body.classList.toggle('light-mode');
        
        // Cambia el texto del botón para que el usuario sepa en qué modo está
        if (document.body.classList.contains('light-mode')) {
            themeButton.textContent = '☀️ Modo Claro';
        } else {
            themeButton.textContent = '🌙 Modo Oscuro';
        }
    });
}
