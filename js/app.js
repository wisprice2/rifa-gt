/**
 * RIFAS GT - Vegas Style Landing Page Engine
 * Pure Vanilla JavaScript - No Node.js Dependencies
 * Focused 100% on Curated Ticket Packs & Express Payment Conversion
 */

// --- CONSTANTES GLOBALES ---
const RAFFLE_END_DATE = "2026-07-31T23:59:00";
const WHATSAPP_NUMBER = "+56957506993";

const PRICING_PACKS = [
  {
    id: 1,
    quantity: 1,
    price: 4000,
    bonus: 0,
    popular: false,
    badge: "Básico",
    description: "Ideal para probar tu suerte y comenzar a participar con 1 ticket digital."
  },
  {
    id: 2,
    quantity: 10,
    price: 40000,
    bonus: 5,
    popular: true,
    badge: "MÁS POPULAR",
    description: "¡Pack de Oro! Compras 10 tickets y te regalamos 5 extra. Obtienes 15 oportunidades en total."
  },
  {
    id: 3,
    quantity: 50,
    price: 200000,
    bonus: 20,
    popular: false,
    badge: "SÚPER PACK",
    description: "¡Máxima probabilidad! Compras 50 tickets y te regalamos 20 extra. Obtienes 70 oportunidades en total."
  }
];

const GALLERY_IMAGES = [
  {
    id: 1,
    category: "exterior",
    title: "Diseño Deportivo Frontal",
    url: "images/gallery/hyundai_front.png",
    desc: "Frontal aerodinámico moderno con la clásica parrilla Hyundai e iluminación LED diurna impecable en color plata metalizada."
  },
  {
    id: 2,
    category: "exterior",
    title: "Silueta Aerodinámica de Perfil",
    url: "images/gallery/hyundai_side.png",
    desc: "Excelente despeje del suelo y llantas deportivas. Líneas fluidas diseñadas para maximizar el ahorro urbano de combustible."
  },
  {
    id: 3,
    category: "interior",
    title: "Cabina de Confort Premium",
    url: "images/gallery/hyundai_interior.png",
    desc: "Pantalla táctil compatible con Apple CarPlay y Android Auto, aire acondicionado, controles de audio al volante y amplio espacio."
  },
  {
    id: 4,
    category: "detalles",
    title: "Focos de Alta Proyección",
    url: "images/gallery/hyundai_detail.png",
    desc: "Detalle de ópticos delanteros modernos con gran amplitud de haz para una conducción nocturna 100% segura en carreteras de Chile."
  }
];

const FAQ_ITEMS = [
  {
    question: "¿Cómo se eligen los números ganadores?",
    answer: "El sorteo se realiza en vivo y en directo mediante una tómbola física transmitida en nuestras redes sociales oficiales de Instagram (@andyvidale_37 / @luis_alafonso) y TikTok (@andyv483 / @luis59530). Cumplimos con todas las garantías de transparencia y bases legales escritas."
  },
  {
    question: "¿Cómo y cuándo recibiré mis stickers/tickets?",
    answer: "Una vez completado el pago de forma segura por transferencia o Webpay, verificamos tu transacción e inmediatamente enviamos tus números digitales directamente a tu correo electrónico y a tu número de WhatsApp de forma directa."
  },
  {
    question: "¿Cuándo se realizará el sorteo del Hyundai Grand i10?",
    answer: "El sorteo se llevará a cabo en vivo el 31 de Julio de 2026, o antes si se completa la venta total de los tickets."
  },
  {
    question: "¿Qué documentos incluye el vehículo y dónde se entrega?",
    answer: "El Hyundai Grand i10 2022 se entrega con toda su documentación 100% al día, sin deudas ni multas, listo para realizar la transferencia inmediata de dominio. La entrega física se realiza directamente en la ciudad de Concepción, Chile."
  },
  {
    question: "¿Puedo participar si soy de otra región de Chile?",
    answer: "¡Por supuesto! El sorteo es válido para todo el territorio de Chile. La entrega presencial del auto se realiza en Concepción, pero si el ganador es de otra región le ayudamos a coordinar el retiro o traslado según lo acordado en las bases."
  }
];

const CHILEAN_COMMUNES = [
  "Santiago", "Concepción", "Valparaíso", "Talca", "Antofagasta", 
  "Temuco", "La Serena", "Puerto Montt", "Rancagua", "Chillán", 
  "Copiapó", "Iquique", "Valdivia", "Viña del Mar", "Punta Arenas"
];

const BUYER_NAMES = [
  "Claudio M.", "Sofía V.", "Diego A.", "Valentina C.", "Matías B.",
  "Fernanda L.", "Gonzalo T.", "Camila P.", "Sebastián H.", "Javiera R.",
  "Nicolás G.", "Constanza S.", "Felipe M.", "Ignacia F.", "Álvaro O."
];

// --- ESTADOS INTERNOS ---
let participants = [
  { name: "Juan P. (Santiago)", tickets: 15, time: "Hace 2 min", pack: "MÁS POPULAR" },
  { name: "María L. (Concepción)", tickets: 1, time: "Hace 5 min", pack: "Básico" },
  { name: "Carlos M. (Viña del Mar)", tickets: 70, time: "Hace 12 min", pack: "SÚPER PACK" },
  { name: "Camila S. (La Serena)", tickets: 15, time: "Hace 18 min", pack: "MÁS POPULAR" }
];

let activeTickets = []; // Números de boletos asignados
let currentGalleryCategory = "all";
let currentGalleryIdx = 0;

let selectedCheckoutPack = null;
let buyerData = { name: "", city: "", phone: "", email: "" };
let activeCheckoutStep = "info";
let selectedPaymentMethod = "card";

// Confetti variables
let confettiIntervalId = null;
let confettiAnimationFrameId = null;

// --- INICIALIZADOR PRINCIPAL ---
document.addEventListener("DOMContentLoaded", () => {
  // Inicializar año actual en el footer
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.innerText = new Date().getFullYear();

  // Eventos menú móvil
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", () => {
      mobileDrawer.classList.toggle("hidden");
    });
  }

  // Header fijo on Scroll
  window.addEventListener("scroll", () => {
    const header = document.getElementById("main-header");
    const whatsBtn = document.getElementById("whatsapp-float-btn");
    
    if (header) {
      if (window.scrollY > 40) {
        header.classList.add("bg-[#050505]/95", "border-b", "border-white/5", "py-4", "shadow-xl", "backdrop-blur-md");
        header.classList.remove("bg-transparent", "py-5");
      } else {
        header.classList.remove("bg-[#050505]/95", "border-b", "border-white/5", "py-4", "shadow-xl", "backdrop-blur-md");
        header.classList.add("bg-transparent", "py-5");
      }
    }

    if (whatsBtn) {
      if (window.scrollY > 300) {
        whatsBtn.classList.remove("hidden");
      } else {
        whatsBtn.classList.add("hidden");
      }
    }
  });

  // Inicializar secciones
  initCountdownTimer();
  initGalleryShowroom();
  initLiveFeed();
  initFaqAccordion();

  // Setup eventos tarjeta de crédito 3D
  setupCreditCard3DEvents();

  // Cerrar modales click fuera
  setupClickOutsideModals();
});

// --- SCROLL SUAVE A SECCIONES ---
function scrollToSection(id) {
  // Cerrar drawer móvil
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (mobileDrawer) mobileDrawer.classList.add("hidden");

  const element = document.getElementById(id);
  if (element) {
    const offset = 80;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = element.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  }
}

// --- TEMPORIZADOR CUENTA REGRESIVA ---
function initCountdownTimer() {
  const calculateTimeLeft = () => {
    const difference = +new Date(RAFFLE_END_DATE) - +new Date();
    let timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const updateDisplay = () => {
    const time = calculateTimeLeft();
    const daysEl = document.getElementById("timer-days");
    const hoursEl = document.getElementById("timer-hours");
    const minsEl = document.getElementById("timer-minutes");
    const secsEl = document.getElementById("timer-seconds");

    if (daysEl) daysEl.innerText = String(time.days).padStart(2, "0");
    if (hoursEl) hoursEl.innerText = String(time.hours).padStart(2, "0");
    if (minsEl) minsEl.innerText = String(time.minutes).padStart(2, "0");
    if (secsEl) secsEl.innerText = String(time.seconds).padStart(2, "0");
  };

  updateDisplay();
  setInterval(updateDisplay, 1000);
}

// Helper para generar números de boletos aleatorios (Formato tómbola)
function generateTicketNumbers(count) {
  const nums = [];
  while (nums.length < count) {
    const randomNum = Math.floor(Math.random() * 14900) + 100;
    if (!nums.includes(randomNum)) nums.push(randomNum);
  }
  return nums.sort((a, b) => a - b);
}

// --- SHOWROOM GALERÍA INTERACTIVA ---
function initGalleryShowroom() {
  filterGallery("all");
}

function filterGallery(category) {
  currentGalleryCategory = category;
  currentGalleryIdx = 0;

  // Resaltar botón de categoría activo
  ["all", "exterior", "interior", "detalles"].forEach(cat => {
    const btn = document.getElementById(`tab-${cat}`);
    if (btn) {
      if (cat === category) {
        btn.className = "px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 border cursor-pointer bg-[#D90429] text-white border-[#D90429] shadow-[0_4px_15px_rgba(217,4,41,0.3)]";
      } else {
        btn.className = "px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 border cursor-pointer bg-white/5 border-white/10 text-white/70 hover:text-white hover:bg-white/8";
      }
    }
  });

  const items = getFilteredGalleryItems();
  
  // Renderizar miniaturas sidebar (Escritorio)
  const sidebar = document.getElementById("gallery-thumbs-sidebar");
  if (sidebar) {
    sidebar.innerHTML = "";
    items.forEach((img, idx) => {
      const btn = document.createElement("button");
      btn.onclick = () => selectGalleryImage(idx);
      btn.className = `relative h-24 rounded-2xl overflow-hidden border-2 transition-all duration-300 shrink-0 cursor-pointer ${
        idx === 0 ? "border-[#D90429] scale-[1.02] shadow-lg shadow-red-500/10" : "border-white/10 opacity-50 hover:opacity-100"
      }`;
      btn.innerHTML = `
        <img src="${img.url}" alt="${img.title}" class="w-full h-full object-cover">
        <div class="absolute inset-0 bg-[#050505]/40 hover:bg-transparent transition-all"></div>
      `;
      sidebar.appendChild(btn);
    });
  }

  // Renderizar puntos móviles (Swipe)
  const dotsEl = document.getElementById("gallery-mobile-dots");
  if (dotsEl) {
    dotsEl.innerHTML = "";
    items.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.onclick = () => selectGalleryImage(idx);
      dot.className = `h-2 rounded-full transition-all duration-300 ${
        idx === 0 ? "bg-[#D90429] w-6" : "bg-white/15 w-2"
      }`;
      dotsEl.appendChild(dot);
    });
  }

  renderActiveGalleryItem();
}

function getFilteredGalleryItems() {
  return currentGalleryCategory === "all"
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === currentGalleryCategory);
}

function selectGalleryImage(idx) {
  currentGalleryIdx = idx;
  renderActiveGalleryItem();
}

function renderActiveGalleryItem() {
  const items = getFilteredGalleryItems();
  if (items.length === 0) return;

  const item = items[currentGalleryIdx];

  // Actualizar imagen principal
  const imgEl = document.getElementById("gallery-main-img");
  const titleEl = document.getElementById("gallery-img-title");
  const descEl = document.getElementById("gallery-img-desc");
  const categoryEl = document.getElementById("gallery-img-category");

  if (imgEl) imgEl.src = item.url;
  if (titleEl) titleEl.innerText = item.title;
  if (descEl) descEl.innerText = item.desc;
  if (categoryEl) {
    categoryEl.innerText = item.category;
    categoryEl.className = `text-[9px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#D90429]/10 border border-[#D90429]/25 text-[#D90429]`;
  }

  // Actualizar selección en el sidebar (Escritorio)
  const sidebar = document.getElementById("gallery-thumbs-sidebar");
  if (sidebar) {
    Array.from(sidebar.children).forEach((child, idx) => {
      if (idx === currentGalleryIdx) {
        child.className = "relative h-24 rounded-2xl overflow-hidden border-2 border-[#D90429] scale-[1.02] shadow-lg shadow-red-500/10 shrink-0 cursor-pointer";
      } else {
        child.className = "relative h-24 rounded-2xl overflow-hidden border-2 border-white/10 opacity-50 hover:opacity-100 shrink-0 cursor-pointer";
      }
    });
  }

  // Actualizar puntos móviles
  const dotsEl = document.getElementById("gallery-mobile-dots");
  if (dotsEl) {
    Array.from(dotsEl.children).forEach((child, idx) => {
      if (idx === currentGalleryIdx) {
        child.className = "h-2 rounded-full transition-all duration-300 bg-[#D90429] w-6";
      } else {
        child.className = "h-2 rounded-full transition-all duration-300 bg-white/15 w-2";
      }
    });
  }
}

function nextGalleryImage() {
  const items = getFilteredGalleryItems();
  currentGalleryIdx = (currentGalleryIdx + 1) % items.length;
  renderActiveGalleryItem();
  
  // Sincronizar Lightbox si está abierto
  const lightbox = document.getElementById("gallery-lightbox");
  if (lightbox && !lightbox.classList.contains("hidden")) {
    const item = items[currentGalleryIdx];
    document.getElementById("lightbox-img").src = item.url;
    document.getElementById("lightbox-title").innerText = item.title;
    document.getElementById("lightbox-desc").innerText = item.desc;
  }
}

function prevGalleryImage() {
  const items = getFilteredGalleryItems();
  currentGalleryIdx = (currentGalleryIdx - 1 + items.length) % items.length;
  renderActiveGalleryItem();

  // Sincronizar Lightbox si está abierto
  const lightbox = document.getElementById("gallery-lightbox");
  if (lightbox && !lightbox.classList.contains("hidden")) {
    const item = items[currentGalleryIdx];
    document.getElementById("lightbox-img").src = item.url;
    document.getElementById("lightbox-title").innerText = item.title;
    document.getElementById("lightbox-desc").innerText = item.desc;
  }
}

function openLightbox() {
  const items = getFilteredGalleryItems();
  if (items.length === 0) return;
  const item = items[currentGalleryIdx];

  const modal = document.getElementById("gallery-lightbox");
  const img = document.getElementById("lightbox-img");
  const title = document.getElementById("lightbox-title");
  const desc = document.getElementById("lightbox-desc");

  if (img) img.src = item.url;
  if (title) title.innerText = item.title;
  if (desc) desc.innerText = item.desc;

  if (modal) modal.classList.remove("hidden");
}

function closeLightbox() {
  const modal = document.getElementById("gallery-lightbox");
  if (modal) modal.classList.add("hidden");
}

// --- DESCARGA SIMULADA DE BASES LEGALES ---
function downloadBasesPdf() {
  const btn = document.getElementById("download-bases-btn");
  if (!btn) return;

  const originalContent = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = `<i data-lucide="loader-2" class="w-3.5 h-3.5 animate-spin"></i> <span>PREPARANDO...</span>`;
  lucide.createIcons();

  setTimeout(() => {
    btn.disabled = false;
    btn.innerHTML = originalContent;
    lucide.createIcons();
    window.open("https://github.com", "_blank");
  }, 1500);
}

// --- FEED DE ACTIVIDAD EN VIVO (Prueba Social) ---
function initLiveFeed() {
  renderFeedParticipants();

  // Actividad mock recurrente cada 14 segundos
  setInterval(() => {
    triggerMockParticipantActivity();
  }, 14000);

  // Trigger inicial rápido
  setTimeout(() => {
    triggerMockParticipantActivity();
  }, 4000);
}

function renderFeedParticipants() {
  const feed = document.getElementById("participants-list-feed");
  if (!feed) return;

  feed.innerHTML = "";
  participants.forEach((part) => {
    const card = document.createElement("div");
    
    let packColorClass = "border-white/20 bg-white/5 text-white/60";
    if (part.pack === "MÁS POPULAR" || part.pack === "PREMIO MAYOR") {
      packColorClass = "border-[#FFD700]/35 bg-[#FFD700]/5 text-[#FFD700]";
    } else if (part.pack === "SÚPER PACK") {
      packColorClass = "border-[#8B5CF6]/35 bg-[#8B5CF6]/5 text-[#8B5CF6]";
    }

    card.className = `flex justify-between items-center p-4 rounded-2xl border bg-white/2 border-white/5 transition-all duration-500`;
    card.innerHTML = `
      <div>
        <h4 class="font-bold text-xs text-white flex items-center gap-1.5">${part.name}</h4>
        <p class="text-[10px] mt-1 text-white/30">${part.time}</p>
      </div>
      <div class="text-right">
        <span class="inline-block text-[8px] font-black border px-2 py-0.5 rounded-md mb-1 uppercase ${packColorClass}">
          ${part.pack}
        </span>
        <p class="text-[11px] font-black text-white/80">${part.tickets} boletos</p>
      </div>
    `;
    feed.appendChild(card);
  });
}

function triggerMockParticipantActivity() {
  const randomName = BUYER_NAMES[Math.floor(Math.random() * BUYER_NAMES.length)];
  const randomCommune = CHILEAN_COMMUNES[Math.floor(Math.random() * CHILEAN_COMMUNES.length)];
  
  const packs = ["Básico", "MÁS POPULAR", "SÚPER PACK"];
  const ticketCounts = [1, 15, 70];
  const idx = Math.floor(Math.random() * packs.length);

  const newPart = {
    name: `${randomName} (${randomCommune})`,
    tickets: ticketCounts[idx],
    time: "Hace unos segundos",
    pack: packs[idx]
  };

  participants = [newPart, ...participants.slice(0, 3)];
  renderFeedParticipants();

  // Resaltar entrada superior
  const feed = document.getElementById("participants-list-feed");
  if (feed && feed.firstChild) {
    const card = feed.firstChild;
    card.classList.add("bg-[#10B981]/10", "border-[#10B981]/35", "shadow-[0_0_15px_rgba(16,185,129,0.15)]");
    
    const title = card.querySelector("h4");
    if (title) {
      title.innerHTML += `<span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>`;
    }
  }

  // Notificación emergente flotante
  triggerFloatingTicker(newPart);
}

function triggerFloatingTicker(part) {
  const ticker = document.getElementById("live-purchase-ticker-box");
  if (!ticker) return;

  document.getElementById("ticker-pack-badge").innerText = part.pack;
  document.getElementById("ticker-buyer-name").innerText = part.name;
  document.getElementById("ticker-tickets-count").innerText = `${part.tickets} boleto${part.tickets > 1 ? 's' : ''}`;
  document.getElementById("ticker-time").innerText = part.time;

  ticker.className = "fixed bottom-6 left-6 z-40 max-w-sm pointer-events-none transition-all duration-500 transform translate-y-0 opacity-100";
  
  setTimeout(() => {
    ticker.className = "fixed bottom-6 left-6 z-40 max-w-sm pointer-events-none transition-all duration-500 transform translate-y-12 opacity-0";
  }, 5000);
}

function dispatchLiveParticipantEvent(name, tickets, time, pack) {
  const newPart = { name, tickets, time, pack };
  participants = [newPart, ...participants.slice(0, 3)];
  renderFeedParticipants();

  const feed = document.getElementById("participants-list-feed");
  if (feed && feed.firstChild) {
    const card = feed.firstChild;
    card.classList.add("bg-[#10B981]/10", "border-[#10B981]/35", "shadow-[0_0_15px_rgba(16,185,129,0.15)]");
  }
}

// --- ACORDEÓN DE PREGUNTAS FRECUENTES ---
function initFaqAccordion() {
  const container = document.getElementById("faq-accordion-container");
  if (!container) return;

  container.innerHTML = "";
  FAQ_ITEMS.forEach((faq, idx) => {
    const box = document.createElement("div");
    box.className = "rounded-2xl border border-white/5 bg-white/2 overflow-hidden transition-all duration-300 hover:border-white/10";
    box.innerHTML = `
      <button onclick="toggleFAQ(${idx})" class="w-full flex items-center justify-between p-6 text-left focus:outline-none">
        <span class="font-heading font-bold text-base sm:text-lg text-white pr-4">
          ${faq.question}
        </span>
        <div id="faq-icon-${idx}" class="flex-shrink-0 p-1 rounded-full bg-white/5 border border-white/10 text-white/80">
          <i data-lucide="plus" class="w-[18px] h-[18px]"></i>
        </div>
      </button>
      <div id="faq-body-${idx}" class="max-h-0 overflow-hidden transition-all duration-300 ease-in-out">
        <div class="border-t border-white/5 p-6">
          <p class="text-white/60 font-light text-sm sm:text-base leading-relaxed">
            ${faq.answer}
          </p>
        </div>
      </div>
    `;
    container.appendChild(box);
  });
  lucide.createIcons();
}

function toggleFAQ(idx) {
  const accordionsCount = FAQ_ITEMS.length;

  for (let i = 0; i < accordionsCount; i++) {
    const body = document.getElementById(`faq-body-${i}`);
    const iconContainer = document.getElementById(`faq-icon-${i}`);
    
    if (i === idx) {
      const isOpen = body.style.maxHeight && body.style.maxHeight !== "0px";
      if (isOpen) {
        body.style.maxHeight = "0px";
        iconContainer.innerHTML = `<i data-lucide="plus" class="w-[18px] h-[18px]"></i>`;
      } else {
        body.style.maxHeight = "300px";
        iconContainer.innerHTML = `<i data-lucide="minus" class="w-[18px] h-[18px]"></i>`;
      }
    } else {
      body.style.maxHeight = "0px";
      iconContainer.innerHTML = `<i data-lucide="plus" class="w-[18px] h-[18px]"></i>`;
    }
  }
  lucide.createIcons();
}

// --- PORTAL DE PAGO EXPRES MERCADO PAGO 3.0 ---
function buyPack(packId) {
  const pack = PRICING_PACKS.find(p => p.id === packId);
  if (!pack) return;

  selectedCheckoutPack = { ...pack };
  activeTickets = generateTicketNumbers(selectedCheckoutPack.quantity + selectedCheckoutPack.bonus);
  openCheckout();
}

function openCheckout() {
  if (!selectedCheckoutPack) return;

  // Rellenar resúmenes
  document.getElementById("checkout-summary-tickets").innerText = `${selectedCheckoutPack.quantity} boleto${selectedCheckoutPack.quantity > 1 ? 's' : ''} ${selectedCheckoutPack.bonus > 0 ? ` (+${selectedCheckoutPack.bonus} Bono Casino)` : ''}`;
  document.getElementById("checkout-summary-price").innerText = `$${selectedCheckoutPack.price.toLocaleString("es-CL")}`;

  // Rellenar grilla de números reservados
  const grid = document.getElementById("checkout-tickets-list");
  if (grid) {
    grid.innerHTML = "";
    activeTickets.forEach(num => {
      const badge = document.createElement("span");
      badge.className = "px-2 py-0.5 font-mono text-xs font-black rounded bg-[#10B981]/10 border border-[#10B981]/30 text-[#10B981]";
      badge.innerText = `#${String(num).padStart(5, '0')}`;
      grid.appendChild(badge);
    });
  }

  // Actualizar botón de pago
  const cardBtn = document.querySelector("#card-payment-form button[type='submit']");
  if (cardBtn) cardBtn.innerText = `Pagar $${selectedCheckoutPack.price.toLocaleString("es-CL")} CLP`;

  // Ir al paso 1
  goToCheckoutStep("info");

  // Mostrar Modal
  document.getElementById("checkout-modal").classList.remove("hidden");
}

// Cerrar checkout
function closeCheckout() {
  document.getElementById("checkout-modal").classList.add("hidden");
}

function goToCheckoutStep(step) {
  activeCheckoutStep = step;
  
  // Ocultar todos los pasos
  document.getElementById("payment-step-info").classList.add("hidden");
  document.getElementById("payment-step-method").classList.add("hidden");
  document.getElementById("payment-step-card").classList.add("hidden");
  document.getElementById("payment-step-processing").classList.add("hidden");
  document.getElementById("payment-step-success").classList.add("hidden");

  // Mostrar headers y botones de cierre
  document.getElementById("checkout-close-btn").classList.remove("hidden");
  document.getElementById("checkout-mp-header").classList.remove("hidden");

  // Mostrar paso activo
  if (step === "info") {
    document.getElementById("payment-step-info").classList.remove("hidden");
  } else if (step === "method") {
    document.getElementById("payment-step-method").classList.remove("hidden");
  } else if (step === "card") {
    document.getElementById("payment-step-card").classList.remove("hidden");
  } else if (step === "processing") {
    document.getElementById("checkout-close-btn").classList.add("hidden");
    document.getElementById("checkout-mp-header").classList.add("hidden");
    document.getElementById("payment-step-processing").classList.remove("hidden");
  } else if (step === "success") {
    document.getElementById("checkout-close-btn").classList.add("hidden");
    document.getElementById("payment-step-success").classList.remove("hidden");
  }
  lucide.createIcons();
}

function submitBuyerInfo(e) {
  e.preventDefault();
  
  buyerData.name = document.getElementById("buyer-name").value;
  buyerData.city = document.getElementById("buyer-city").value;
  buyerData.phone = document.getElementById("buyer-phone").value;
  buyerData.email = document.getElementById("buyer-email").value;

  // Avanzar al paso 2 (Selección del Método)
  goToCheckoutStep("method");
}

function selectPaymentMethod(method) {
  selectedPaymentMethod = method;
  if (method === "card") {
    goToCheckoutStep("card");
  } else {
    // Otros métodos simulan de inmediato el procesamiento
    triggerPaymentProcessing();
  }
}

function submitCardDetails(e) {
  e.preventDefault();
  triggerPaymentProcessing();
}

function triggerPaymentProcessing() {
  goToCheckoutStep("processing");

  const msgEl = document.getElementById("checkout-processing-message");
  
  setTimeout(() => { if (msgEl) msgEl.innerText = "Encriptando credenciales mediante túnel SSL seguro..."; }, 800);
  setTimeout(() => { if (msgEl) msgEl.innerText = "Estableciendo conexión y validando fondos con Redcompra..."; }, 1600);
  setTimeout(() => { if (msgEl) msgEl.innerText = "¡Transacción Aprobada! Inscribiendo tus boletos en la tómbola oficial de la notaría..."; }, 2400);

  setTimeout(() => {
    // Confirmación exitosa de la compra
    document.getElementById("success-buyer-name").innerText = buyerData.name;
    document.getElementById("success-display-name").innerText = buyerData.name;
    document.getElementById("success-tx-id").innerText = `MP-${Math.floor(100000 + Math.random() * 900000)}-CL`;

    // Llenar grilla en pantalla de éxito
    const finalGrid = document.getElementById("success-tickets-grid");
    if (finalGrid) {
      finalGrid.innerHTML = "";
      activeTickets.forEach(num => {
        const span = document.createElement("span");
        span.className = "px-2.5 py-1 text-center font-mono text-xs font-black rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 select-all";
        span.innerText = `#${String(num).padStart(5, '0')}`;
        finalGrid.appendChild(span);
      });
    }

    // Insertar compra en feed de actividades en tiempo real
    const totalCount = selectedCheckoutPack.quantity + selectedCheckoutPack.bonus;
    dispatchLiveParticipantEvent(`${buyerData.name} (${buyerData.city})`, totalCount, "Hace unos segundos", selectedCheckoutPack.badge);

    // Ir a la pantalla de éxito
    goToCheckoutStep("success");

    // Efecto de Confeti!
    triggerConfettiEffect();

  }, 3200);
}

function confirmTransactionViaWhatsApp() {
  if (!selectedCheckoutPack) return;

  const ticketListString = activeTickets.map(n => `#${String(n).padStart(5, '0')}`).join(", ");
  
  const message = `¡Hola Andy y Luis! Acabo de comprar *$${selectedCheckoutPack.price.toLocaleString("es-CL")} CLP* por el pack *${selectedCheckoutPack.quantity} boleto(s) ${selectedCheckoutPack.bonus > 0 ? `+ ${selectedCheckoutPack.bonus} de Bono` : ""}* (${selectedCheckoutPack.quantity + selectedCheckoutPack.bonus} números de la suerte).
 
Mis datos:
👤 *Nombre:* ${buyerData.name}
📍 *Comuna:* ${buyerData.city}
📞 *Teléfono:* +56${buyerData.phone}
📧 *Email:* ${buyerData.email}

🎟️ *Mis números registrados:*
${ticketListString}

¿Me confirman la inscripción oficial ante notario? ¡Muchas gracias!`;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace("+", "")}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank");
  closeCheckout();
}

// --- EVENTOS E INTERACCIONES 3D DE LA TARJETA DE CRÉDITO ---
function setupCreditCard3DEvents() {
  const cardEl = document.getElementById("card-3d-element");
  
  const numInput = document.getElementById("card-number-input");
  const nameInput = document.getElementById("card-name-input");
  const expiryInput = document.getElementById("card-expiry-input");
  const cvvInput = document.getElementById("card-cvv-input");

  if (numInput) {
    numInput.addEventListener("input", (e) => {
      let value = e.target.value.replace(/\D/g, "");
      if (value.length > 16) value = value.slice(0, 16);
      
      const formatted = value.replace(/(\d{4})/g, '$1 ').trim();
      e.target.value = formatted;

      document.getElementById("card-front-number").innerText = formatted || "•••• •••• •••• ••••";

      const badge = document.getElementById("card-type-badge");
      if (badge) {
        if (value.startsWith("4")) badge.innerText = "Visa";
        else if (value.startsWith("5")) badge.innerText = "Mastercard";
        else if (value.startsWith("3")) badge.innerText = "AMEX";
        else badge.innerText = "VIP Member";
      }
    });

    numInput.addEventListener("focus", () => {
      if (cardEl) cardEl.style.transform = "rotateY(0deg)";
    });
  }

  if (nameInput) {
    nameInput.addEventListener("input", (e) => {
      const value = e.target.value;
      document.getElementById("card-front-name").innerText = value.toUpperCase() || "Nombre Titular";
    });

    nameInput.addEventListener("focus", () => {
      if (cardEl) cardEl.style.transform = "rotateY(0deg)";
    });
  }

  if (expiryInput) {
    expiryInput.addEventListener("input", (e) => {
      let value = e.target.value.replace(/\D/g, "");
      if (value.length > 4) value = value.slice(0, 4);

      if (value.length > 2) {
        value = `${value.slice(0, 2)}/${value.slice(2)}`;
      }
      e.target.value = value;
      document.getElementById("card-front-expiry").innerText = value || "MM/YY";
    });

    expiryInput.addEventListener("focus", () => {
      if (cardEl) cardEl.style.transform = "rotateY(0deg)";
    });
  }

  if (cvvInput) {
    cvvInput.addEventListener("input", (e) => {
      let value = e.target.value.replace(/\D/g, "");
      if (value.length > 4) value = value.slice(0, 4);
      e.target.value = value;

      document.getElementById("card-back-cvv").innerText = value || "•••";
    });

    cvvInput.addEventListener("focus", () => {
      if (cardEl) cardEl.style.transform = "rotateY(180deg)"; // Girar reverso
    });

    cvvInput.addEventListener("blur", () => {
      if (cardEl) cardEl.style.transform = "rotateY(0deg)"; // Regresar frontal
    });
  }
}

// Botón de WhatsApp flotante
function whatsappFloatClick() {
  const message = "Hola! Quisiera realizar una consulta sobre el sorteo del Hyundai Grand i10 2022.";
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace("+", "")}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank");
}

// Cierre de modales al dar clic afuera
function setupClickOutsideModals() {
  const checkout = document.getElementById("checkout-modal");
  const lightbox = document.getElementById("gallery-lightbox");

  const modals = [
    { el: checkout, triggerClose: closeCheckout, bypassIfProcessing: true },
    { el: lightbox, triggerClose: closeLightbox }
  ];

  window.addEventListener("click", (e) => {
    modals.forEach(m => {
      if (m.el && e.target === m.el) {
        if (m.bypassIfProcessing && activeCheckoutStep === "processing") return;
        m.triggerClose();
      }
    });
  });
}

// --- MOTOR NATIVO DE CONFETI (60 FPS) ---
class ConfettiParticle {
  constructor(w, h) {
    this.canvasW = w;
    this.canvasH = h;
    this.colors = ["#FFD700", "#10B981", "#8B5CF6", "#FFFFFF", "#3B82F6", "#D90429"];
    
    this.x = Math.random() * w;
    this.y = Math.random() * -h - 20;
    this.r = Math.random() * 6 + 4;
    this.d = Math.random() * h;
    this.color = this.colors[Math.floor(Math.random() * this.colors.length)];
    this.tilt = Math.random() * 10 - 5;
    this.tiltAngleIncremental = Math.random() * 0.07 + 0.02;
    this.tiltAngle = 0;
  }

  update() {
    this.tiltAngle += this.tiltAngleIncremental;
    this.y += (Math.cos(this.d) + 3 + this.r / 2) / 2;
    this.x += Math.sin(this.tiltAngle);
    this.tilt = Math.sin(this.tiltAngle) * 15;
    return this.y <= this.canvasH;
  }

  draw(ctx) {
    ctx.beginPath();
    ctx.lineWidth = this.r;
    ctx.strokeStyle = this.color;
    ctx.moveTo(this.x + this.tilt + this.r / 2, this.y);
    ctx.lineTo(this.x + this.tilt, this.y + this.tilt + this.r / 2);
    ctx.stroke();
  }
}

function triggerConfettiEffect() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  for (let i = 0; i < 150; i++) {
    particles.push(new ConfettiParticle(canvas.width, canvas.height));
  }

  if (confettiAnimationFrameId) cancelAnimationFrame(confettiAnimationFrameId);
  if (confettiIntervalId) clearInterval(confettiIntervalId);

  const drawConfetti = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let active = false;
    particles.forEach(p => {
      const isAlive = p.update();
      if (isAlive) {
        active = true;
        p.draw(ctx);
      }
    });

    if (active) {
      confettiAnimationFrameId = requestAnimationFrame(drawConfetti);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  drawConfetti();

  confettiIntervalId = setTimeout(() => {
    if (confettiAnimationFrameId) cancelAnimationFrame(confettiAnimationFrameId);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, 4500);
}
