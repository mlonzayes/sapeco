/*
 * Sapeco S.A. — interacciones del sitio.
 * El contenido (servicios, obras, clientes, contacto) está escrito en el HTML
 * para que Google y los asistentes de IA lo lean sin ejecutar JavaScript.
 * Acá solo vive el detalle de cada obra (para el modal) y el comportamiento.
 */

// Detalle de obras (se muestra en el modal). Clave = data-obra de la tarjeta.
const OBRAS = {
 "puerto-nizuc-etapa-dos": {
  "nombre": "Puerto Nizuc - Ejecución Etapa Dos",
  "ubicacion": "Hudson",
  "periodo": "2024-Actualidad",
  "en_curso": true,
  "trabajos": [
   {
    "tipo": "Red de Agua",
    "cantidad": "4.600,00 Mts Aprox",
    "detalle": [
     "3.500,00 Mts cañería de polietileno Ø75",
     "1.200,00 Mts cañería de polietileno Ø160",
     "3.500,00 Mts cañería de polietileno Ø63",
     "Todos unidos por electrofusión"
    ]
   }
  ]
 },
 "azurra-tortugas": {
  "nombre": "Azurra Tortugas",
  "ubicacion": "Tortugas",
  "periodo": "2021-Actualidad",
  "en_curso": true,
  "trabajos": [
   {
    "tipo": "Red de Agua",
    "cantidad": "9.490,00 Mts",
    "detalle": [
     "Cañería de polietileno unido por electrofusión"
    ]
   },
   {
    "tipo": "Red de Cloaca",
    "cantidad": "9.490,00 Mts",
    "detalle": [
     "Cañería de PVC junta segura",
     "Bocas de registro premoldeadas"
    ]
   },
   {
    "tipo": "Red Eléctrica - Iluminación",
    "cantidad": null,
    "detalle": [
     "Cables de 3*240/120",
     "Buzones",
     "Empalmes"
    ]
   },
   {
    "tipo": "Red de Tritubo",
    "cantidad": null,
    "detalle": [
     "Tritubos",
     "Cajas premoldeadas",
     "Hilo guía"
    ]
   }
  ]
 },
 "verona-lonja": {
  "nombre": "Verona - La Lonja",
  "ubicacion": "Buenos Aires",
  "periodo": "2025 - Actualidad",
  "en_curso": true,
  "trabajos": [
   {
    "tipo": "Infraestructura integral",
    "cantidad": null,
    "detalle": []
   }
  ]
 },
 "fincas-don-victor": {
  "nombre": "Fincas Don Victor",
  "ubicacion": "Villa Elisa",
  "periodo": "2021-2022",
  "en_curso": false,
  "trabajos": [
   {
    "tipo": "Movimiento de suelo y calles",
    "cantidad": null,
    "detalle": [
     "Apertura de calles y entoscado",
     "Hormigón de base",
     "Cunetas e intertrabado"
    ]
   },
   {
    "tipo": "Red de Agua",
    "cantidad": null,
    "detalle": [
     "Cañería de polietileno unido por electrofusión"
    ]
   },
   {
    "tipo": "Red de Cloaca",
    "cantidad": null,
    "detalle": [
     "Cañería de PVC junta segura",
     "Bocas de registro premoldeadas"
    ]
   },
   {
    "tipo": "Red de Pluvial",
    "cantidad": null,
    "detalle": [
     "Cañería de PVC junta segura",
     "Bocas de registro premoldeadas"
    ]
   },
   {
    "tipo": "Red Eléctrica",
    "cantidad": null,
    "detalle": [
     "Cables de 3*240/120",
     "Buzones de 3 y 4 vías",
     "Empalmes"
    ]
   },
   {
    "tipo": "Red de Tritubo",
    "cantidad": null,
    "detalle": [
     "Tritubos",
     "Cajas premoldeadas",
     "Hilo guía"
    ]
   }
  ]
 },
 "parque-de-la-innovacion": {
  "nombre": "Parque de la Innovación",
  "ubicacion": "CABA",
  "periodo": "2021-2022",
  "en_curso": false,
  "trabajos": [
   {
    "tipo": "Movimiento de suelo y calles",
    "cantidad": null,
    "detalle": [
     "Apertura de calles y entoscado",
     "Hormigón de base",
     "Cunetas e intertrabado"
    ]
   },
   {
    "tipo": "Red de Cloaca",
    "cantidad": null,
    "detalle": [
     "Cañería de PVC junta segura",
     "Bocas de registro premoldeadas"
    ]
   },
   {
    "tipo": "Red de Agua",
    "cantidad": null,
    "detalle": [
     "Cañería de polietileno unido por electrofusión"
    ]
   }
  ]
 },
 "poligono-21": {
  "nombre": "Polígono 21",
  "ubicacion": "Berazategui",
  "periodo": "2020-2021",
  "en_curso": false,
  "trabajos": [
   {
    "tipo": "Movimiento de suelo y calles",
    "cantidad": null,
    "detalle": [
     "Apertura de calles y entoscado",
     "Hormigón de base",
     "Cunetas e intertrabado"
    ]
   },
   {
    "tipo": "Red Eléctrica",
    "cantidad": null,
    "detalle": [
     "Cables de 3*240/120",
     "Buzones y empalmes"
    ]
   },
   {
    "tipo": "Red de Agua",
    "cantidad": null,
    "detalle": [
     "Cañería de polietileno unido por electrofusión"
    ]
   },
   {
    "tipo": "Red de Cloaca",
    "cantidad": null,
    "detalle": [
     "Cañería de PVC junta segura",
     "Bocas de registro premoldeadas"
    ]
   }
  ]
 },
 "barrio-iby-ypf": {
  "nombre": "Barrio IBY (YPF)",
  "ubicacion": "Villa 31 Buenos Aires",
  "periodo": "2019-2020",
  "en_curso": false,
  "trabajos": [
   {
    "tipo": "Red de Agua",
    "cantidad": null,
    "detalle": [
     "Cañería de polietileno unido por electrofusión"
    ]
   },
   {
    "tipo": "Red de Cloaca",
    "cantidad": null,
    "detalle": [
     "Cañería de PVC junta segura",
     "Bocas de registro premoldeadas"
    ]
   },
   {
    "tipo": "Red de Pluvial",
    "cantidad": null,
    "detalle": [
     "Cañería de PVC junta segura",
     "Bocas de registro premoldeadas"
    ]
   },
   {
    "tipo": "Red Eléctrica",
    "cantidad": null,
    "detalle": [
     "Cables de 3*240/120",
     "Buzones de 3 y 4 vías",
     "Empalmes"
    ]
   },
   {
    "tipo": "Red de Tritubo",
    "cantidad": null,
    "detalle": [
     "Tritubos",
     "Cajas premoldeadas",
     "Hilo guía"
    ]
   }
  ]
 },
 "puerto-nizuc-etapa-comercial": {
  "nombre": "Puerto Nizuc - Ejecución Etapa Comercial",
  "ubicacion": "Hudson",
  "periodo": "2022-2023",
  "en_curso": false,
  "trabajos": [
   {
    "tipo": "Red de Agua",
    "cantidad": "4.600,00 Mts Aprox",
    "detalle": [
     "Cañería de polietileno Ø160 unido por electrofusión"
    ]
   }
  ]
 },
 "greenville-media-tension": {
  "nombre": "Greenville",
  "ubicacion": "Berazategui",
  "periodo": "2019-2020",
  "en_curso": false,
  "trabajos": [
   {
    "tipo": "Red Eléctrica y Telefonía",
    "cantidad": null,
    "detalle": [
     "Ejecución en Hotel",
     "Ejecución e instalación de cámaras transformadoras"
    ]
   }
  ]
 },
 "barrio-santa-clara": {
  "nombre": "Barrio Santa Clara",
  "ubicacion": "Canning",
  "periodo": "2016-2017",
  "en_curso": false,
  "trabajos": [
   {
    "tipo": "Red de Cloacas",
    "cantidad": "11.750,00 mts",
    "detalle": [
     "Zanjeo",
     "Provisión de Materiales",
     "Bocas de Registro premoldeadas",
     "Tapas Reglamentarias"
    ]
   },
   {
    "tipo": "Red de Agua",
    "cantidad": "11.750 mts",
    "detalle": [
     "Zanjeo",
     "Provisión de Materiales",
     "Polietileno clase 10 unido por electrofusión",
     "Válvulas"
    ]
   }
  ]
 },
 "barrio-las-golondrinas": {
  "nombre": "Barrio Las Golondrinas",
  "ubicacion": "Berazategui",
  "periodo": "2013-2015",
  "en_curso": false,
  "trabajos": [
   {
    "tipo": "Red de Cloacas",
    "cantidad": "4.200,00 mts",
    "detalle": [
     "Zanjeo",
     "Provisión de Materiales",
     "Bocas de Registro PREMOLDEADAS",
     "Tapas Reglamentarias hierro fundido"
    ]
   },
   {
    "tipo": "Red de Agua",
    "cantidad": "4.200,00 mts",
    "detalle": [
     "Zanjeo",
     "Provisión de Materiales",
     "Polietileno clase 10 junta segura",
     "Válvulas",
     "Servicios",
     "Medidores"
    ]
   },
   {
    "tipo": "Red de Gas Natural",
    "cantidad": "7.200,00 mts",
    "detalle": [
     "Zanjeo",
     "Provisión de Materiales",
     "Accesorios",
     "Malla de advertencia"
    ]
   },
   {
    "tipo": "Red Eléctrica de media y baja tensión",
    "cantidad": "7.000,00 mts",
    "detalle": [
     "Tendido de tritubo"
    ]
   }
  ]
 },
 "nuevo-quilmes": {
  "nombre": "Nuevo Quilmes",
  "ubicacion": "Quilmes",
  "periodo": "2010-2012",
  "en_curso": false,
  "trabajos": [
   {
    "tipo": "Red de Cloacas",
    "cantidad": "11.000,00 mts",
    "detalle": [
     "Zanjeo",
     "Provisión de Materiales",
     "Bocas de Registro PREMOLDEADAS",
     "Tapas Reglamentarias hierro fundido"
    ]
   },
   {
    "tipo": "Red de Agua",
    "cantidad": "11.000,00 mts",
    "detalle": [
     "Zanjeo",
     "Provisión de Materiales",
     "P.V.C. clase 10 junta segura",
     "Válvulas",
     "Servicios",
     "Medidores"
    ]
   }
  ]
 },
 "nuevo-quilmes-2": {
  "nombre": "Nuevo Quilmes 2",
  "ubicacion": "Quilmes",
  "periodo": "2025-Actualidad",
  "en_curso": true,
  "trabajos": [
   {
    "tipo": "Agua Potable",
    "cantidad": null,
    "detalle": []
   },
   {
    "tipo": "Red de Cloaca",
    "cantidad": null,
    "detalle": []
   }
  ]
 }
};

const OBRAS_POR_TANDA = 4;
const OBRAS_INICIALES = 8;

document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('header');
    if (header) header.classList.add('visible');

    const year = document.getElementById('current-year');
    if (year) year.textContent = new Date().getFullYear();

    setupMobileMenu();
    setupNavDropdown();
    setupHeroVideo();
    setupObras();
    setupCarousel();
    observeElements();
});

// ---------- Video del hero: se carga solo si conviene ----------
function setupHeroVideo() {
    const video = document.getElementById('hero-video');
    if (!video || !video.dataset.src) return;

    const conn = navigator.connection || {};
    const ahorroDatos = conn.saveData || /2g/.test(conn.effectiveType || '');
    const movil = window.matchMedia('(max-width: 767px)').matches;
    const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (ahorroDatos || movil || sinMovimiento) return; // queda la imagen de portada

    const cargar = () => {
        video.src = video.dataset.src;
        video.addEventListener('playing', () => video.classList.add('is-playing'), { once: true });
        video.play().catch(() => { });
    };
    // Esperar a que la página termine de cargar para no competir con el contenido.
    if (document.readyState === 'complete') cargar();
    else window.addEventListener('load', cargar, { once: true });
}

// ---------- Obras: filtros, "cargar más" y modal ----------
function setupObras() {
    const container = document.getElementById('obras-container');
    if (!container) return;

    const cards = [...container.querySelectorAll('.obra-card')];
    const loadMore = document.getElementById('load-more-btn');
    let filtro = 'all';
    let visibles = OBRAS_INICIALES;

    const render = () => {
        const coinciden = cards.filter(c => filtro === 'all' || c.dataset.ubicacion === filtro);
        cards.forEach(c => c.classList.add('is-hidden'));
        coinciden.slice(0, visibles).forEach(c => c.classList.remove('is-hidden'));
        if (loadMore) loadMore.hidden = visibles >= coinciden.length;
    };

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            filtro = btn.dataset.filter;
            visibles = OBRAS_INICIALES;
            document.querySelectorAll('.filter-btn').forEach(b => {
                b.classList.toggle('active', b === btn);
                b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
            });
            render();
        });
    });

    if (loadMore) {
        loadMore.addEventListener('click', () => {
            visibles += OBRAS_POR_TANDA;
            render();
        });
    }

    container.addEventListener('click', e => {
        const card = e.target.closest('.obra-card');
        if (card) openObraModal(card);
    });

    document.querySelectorAll('[data-cerrar-modal]').forEach(el => el.addEventListener('click', closeModal));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

    render();
}

let ultimoFoco = null;

function openObraModal(card) {
    const obra = OBRAS[card.dataset.obra];
    const modal = document.getElementById('obra-modal');
    if (!obra || !modal) return;

    const img = card.querySelector('img');
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    document.getElementById('modal-content').innerHTML = `
        <div class="modal-image">
            <img src="${img ? img.getAttribute('src') : ''}" alt="${img ? esc(img.alt) : ''}"/>
            <div class="modal-image-gradient"></div>
        </div>
        <div class="modal-body">
            <div class="modal-meta">
                ${obra.en_curso ? '<span class="obra-badge">En Curso</span>' : ''}
                <span class="obra-location">${esc(obra.ubicacion)}</span>
                <span class="obra-period">${esc(obra.periodo)}</span>
            </div>
            <h2 class="modal-title" id="modal-titulo">${esc(obra.nombre)}</h2>
            <h3 class="modal-section-title">Trabajos Realizados</h3>
            <div class="trabajos-list">
                ${obra.trabajos.map(t => `
                    <div class="trabajo-item">
                        <div class="trabajo-header">
                            <h4 class="trabajo-tipo">${esc(t.tipo)}</h4>
                            ${t.cantidad ? `<span class="trabajo-cantidad">${esc(t.cantidad)}</span>` : ''}
                        </div>
                        <ul class="trabajo-detalles">${t.detalle.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
                    </div>`).join('')}
            </div>
        </div>`;

    ultimoFoco = document.activeElement;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    const cerrar = modal.querySelector('.modal-close');
    if (cerrar) cerrar.focus();
}

function closeModal() {
    const modal = document.getElementById('obra-modal');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    if (ultimoFoco) ultimoFoco.focus();
}

// ---------- Carrusel de clientes: duplica los logos para el loop ----------
function setupCarousel() {
    const track = document.getElementById('carousel-track');
    if (!track) return;
    const originales = [...track.children];
    for (let i = 0; i < 2; i++) {
        originales.forEach(li => {
            const copia = li.cloneNode(true);
            copia.setAttribute('aria-hidden', 'true');
            copia.querySelectorAll('img').forEach(im => { im.alt = ''; });
            track.appendChild(copia);
        });
    }
}

// ---------- Animaciones al hacer scroll ----------
function observeElements() {
    const elementos = document.querySelectorAll('.observe-animation:not(.animated)');
    if (!('IntersectionObserver' in window)) {
        elementos.forEach(el => el.classList.add('animated', el.dataset.animation));
        return;
    }
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated', entry.target.dataset.animation);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    elementos.forEach(el => observer.observe(el));
}

// ---------- Menú desplegable de Proyectos ----------
// Con mouse se abre al pasar por encima (CSS). En pantallas táctiles el primer
// toque abre el submenú y el segundo navega a #proyectos.
function setupNavDropdown() {
    document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
        const toggle = dropdown.querySelector('.nav-dropdown-toggle');
        if (!toggle) return;
        const setAbierto = (abierto) => {
            dropdown.classList.toggle('abierto', abierto);
            toggle.setAttribute('aria-expanded', abierto ? 'true' : 'false');
        };
        dropdown.addEventListener('mouseenter', () => toggle.setAttribute('aria-expanded', 'true'));
        dropdown.addEventListener('mouseleave', () => setAbierto(false));
        dropdown.addEventListener('focusin', () => toggle.setAttribute('aria-expanded', 'true'));
        dropdown.addEventListener('focusout', (e) => {
            if (!dropdown.contains(e.relatedTarget)) setAbierto(false);
        });
        toggle.addEventListener('pointerup', (e) => {
            if (e.pointerType !== 'touch' || dropdown.classList.contains('abierto')) return;
            e.preventDefault();
            toggle.dataset.bloquear = '1';
            setAbierto(true);
        });
        toggle.addEventListener('click', (e) => {
            if (toggle.dataset.bloquear) { e.preventDefault(); delete toggle.dataset.bloquear; }
        });
        dropdown.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') { setAbierto(false); toggle.blur(); }
        });
        document.addEventListener('pointerdown', (e) => {
            if (!dropdown.contains(e.target)) setAbierto(false);
        });
    });
}

// ---------- Menú móvil ----------
function setupMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuCloseBtn = document.getElementById('mobile-menu-close');
    if (!menuBtn || !mobileMenu) return;

    const abrir = () => {
        mobileMenu.classList.add('show');
        menuBtn.setAttribute('aria-expanded', 'true');
        document.body.classList.add('menu-open');
        document.documentElement.classList.add('menu-open');
        document.body.style.overflow = 'hidden';
    };
    const cerrar = () => {
        mobileMenu.classList.remove('show');
        menuBtn.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
        document.documentElement.classList.remove('menu-open');
        document.body.style.overflow = '';
    };

    menuBtn.addEventListener('click', abrir);
    if (menuCloseBtn) menuCloseBtn.addEventListener('click', cerrar);
    mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', cerrar));
}
