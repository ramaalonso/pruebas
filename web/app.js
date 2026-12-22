// YERBAZO ONLINE SHOP ENGINE & STATE MANAGEMENT

const DEFAULT_PRODUCTS = [
  {
    "badge": "1 kg",
    "category": "1kg",
    "fullDesc": "Tiene la potencia uruguaya de siempre, pero con un toque cítrico y picante que no da acidez. Es un combustible rendidor, fresco y mucho más liviano para el estómago.",
    "id": 23,
    "image": "img/Canarias te verde y jenjibre 1kg.webp",
    "images": [
      "img/Canarias te verde y jenjibre 1kg.webp"
    ],
    "isSale": false,
    "isUrgent": false,
    "price": 11700,
    "shortDesc": "Tiene la potencia uruguaya de siempre, pero con un toque cítrico y picante que no da acidez. Es un combustible rendidor, fresco y mucho más liviano para el estómago.",
    "stockStatus": "normal",
    "title": "Canarias Te Verde y Jenjibre 1kg",
    "weight": "1 kg"
  },
  {
    "badge": "Yerbera",
    "baseTitle": "Yerbera 400g",
    "category": "yerberas",
    "color": "Negra",
    "colorGroup": "color_yerberas_yerbera_400g",
    "colorHex": "#1e1e1e",
    "fullDesc": "Yerbera de gamuza negra con capacidad de 400g.",
    "id": 18,
    "image": "img/yerbera_negra.webp",
    "images": [
      "img/yerbera_negra.webp"
    ],
    "isSale": false,
    "isUrgent": false,
    "price": 11000,
    "shortDesc": "Yerbera de gamuza con capacidad de 400g.",
    "stockStatus": "normal",
    "title": "Yerbera 400g (Negra)",
    "weight": "Yerbera"
  },
  {
    "badge": "Yerbera",
    "baseTitle": "Yerbera 400g",
    "category": "yerberas",
    "color": "Marrón",
    "colorGroup": "color_yerberas_yerbera_400g",
    "colorHex": "#6d4c41",
    "fullDesc": "Yerbera de gamuza marrón con capacidad de 400g.",
    "id": 17,
    "image": "img/yerbera_marron.webp",
    "images": [
      "img/yerbera_marron.webp"
    ],
    "isSale": false,
    "isUrgent": false,
    "price": 11000,
    "shortDesc": "Yerbera de gamuza con capacidad de 400g.",
    "stockStatus": "normal",
    "title": "Yerbera 400g (Marrón)",
    "weight": "Yerbera"
  },
  {
    "badge": "Accesorios",
    "category": "accesorios",
    "fullDesc": "Deja tu mate reposando arriba del reposa mate y olvidate de que el mate se te caiga de la bombilla de nuevo.",
    "id": 16,
    "image": "img/Reposa mate portada.webp",
    "images": [
      "img/Reposa mate portada.webp",
      "img/Reposa mate 2.webp"
    ],
    "isSale": false,
    "isUrgent": false,
    "price": 4000,
    "salePrice": null,
    "shortDesc": "Deja tu mate reposando arriba del reposa mate y olvidate de que el mate se te caiga de la bombilla de nuevo.",
    "stockStatus": "normal",
    "title": "Reposa mate",
    "weight": "Accesorios"
  },
  {
    "badge": "1 kg",
    "category": "1kg",
    "fullDesc": "Equilibrada y noble, ofrece el rendimiento clásico uruguayo con un sabor suave que cuida el estómago.",
    "id": 1,
    "image": "img/Baldo 1kg.webp",
    "images": [
      "img/Baldo 1kg.webp"
    ],
    "isSale": false,
    "isUrgent": true,
    "price": 10900,
    "shortDesc": "Equilibrada y noble, ofrece el rendimiento clásico uruguayo con un sabor suave que cuida el estómago.",
    "stockStatus": "ultimas",
    "title": "Baldo 1kg",
    "weight": "1 kg"
  },
  {
    "badge": "500 g",
    "category": "500g",
    "fullDesc": "Equilibrada y noble, ofrece el rendimiento clásico uruguayo con un sabor suave que cuida el estómago.",
    "id": 2,
    "image": "img/Baldo 500g.webp",
    "images": [
      "img/Baldo 500g.webp"
    ],
    "isSale": false,
    "isUrgent": true,
    "price": 6200,
    "shortDesc": "Equilibrada y noble, ofrece el rendimiento clásico uruguayo con un sabor suave que cuida el estómago.",
    "stockStatus": "ultimas",
    "title": "Baldo 500g",
    "weight": "500 g"
  },
  {
    "badge": "1 kg",
    "category": "1kg",
    "fullDesc": "Potencia pura y amargor intenso sin vueltas. Es el combustible de máxima duración que nunca se lava.",
    "id": 3,
    "image": "img/Canarias tradicional 1kg.webp",
    "images": [
      "img/Canarias tradicional 1kg.webp"
    ],
    "isSale": false,
    "isUrgent": false,
    "price": 10700,
    "shortDesc": "Potencia pura y amargor intenso sin vueltas. Es el combustible de máxima duración que nunca se lava.",
    "stockStatus": "normal",
    "title": "Canarias tradicional 1kg",
    "weight": "1 kg"
  },
  {
    "badge": "500 g",
    "category": "500g",
    "fullDesc": "Potencia pura y amargor intenso sin vueltas. Es el combustible de máxima duración que nunca se lava.",
    "id": 4,
    "image": "img/Canarias tradicional 500g.webp",
    "images": [
      "img/Canarias tradicional 500g.webp"
    ],
    "isSale": false,
    "isUrgent": false,
    "price": 6000,
    "shortDesc": "Potencia pura y amargor intenso sin vueltas. Es el combustible de máxima duración que nunca se lava.",
    "stockStatus": "normal",
    "title": "Canarias tradicional 500g",
    "weight": "500 g"
  },
  {
    "badge": "1 kg",
    "category": "1kg",
    "fullDesc": "Sabor fresco y suave al paladar, ideal para quienes buscan cebar fácil sin perder la esencia uruguaya.",
    "id": 19,
    "image": "img/verdecita con palo 1kg.webp",
    "images": [
      "img/verdecita con palo 1kg.webp"
    ],
    "isSale": false,
    "isUrgent": true,
    "price": 6200,
    "salePrice": null,
    "shortDesc": "Sabor fresco y suave al paladar, ideal para quienes buscan cebar fácil sin perder la esencia uruguaya.",
    "stockStatus": "ultimas",
    "title": "Verdecita con palo 1KG",
    "weight": "1 kg"
  },
  {
    "badge": "1 kg",
    "category": "1kg",
    "fullDesc": "Combina la fuerza uruguaya con hierbas relajantes que suavizan el sabor y evitan la acidez. Rinde horas sin alterar los nervios.",
    "id": 5,
    "image": "img/Canarias serena 1kg.webp",
    "images": [
      "img/Canarias serena 1kg.webp"
    ],
    "isSale": false,
    "isUrgent": true,
    "price": 11500,
    "shortDesc": "Combina la fuerza uruguaya con hierbas relajantes que suavizan el sabor y evitan la acidez. Rinde horas sin alterar los nervios.",
    "stockStatus": "ultimas",
    "title": "Canarias serena 1kg",
    "weight": "1 kg"
  },
  {
    "badge": "500 g",
    "category": "500g",
    "fullDesc": "Combina la fuerza uruguaya con hierbas relajantes que suavizan el sabor y evitan la acidez. Rinde horas sin alterar los nervios.",
    "id": 6,
    "image": "img/Canarias serena 500g.webp",
    "images": [
      "img/Canarias serena 500g.webp"
    ],
    "isSale": false,
    "isUrgent": false,
    "price": 6700,
    "shortDesc": "Combina la fuerza uruguaya con hierbas relajantes que suavizan el sabor y evitan la acidez. Rinde horas sin alterar los nervios.",
    "stockStatus": "normal",
    "title": "Canarias serena 500g",
    "weight": "500 g"
  },
  {
    "badge": "1 kg",
    "category": "1kg",
    "fullDesc": "Potencia uruguaya refinada y bien estacionada, ideal para el cebador exigente que busca la fuerza de siempre pero con un sabor más redondo y elegante.",
    "id": 7,
    "image": "img/Canarias edicion especial 1kg.webp",
    "images": [
      "img/Canarias edicion especial 1kg.webp"
    ],
    "isSale": false,
    "isUrgent": true,
    "price": 11700,
    "shortDesc": "Potencia uruguaya refinada y bien estacionada, ideal para el cebador exigente que busca la fuerza de siempre pero con un sabor más redondo y elegante.",
    "stockStatus": "ultimas",
    "title": "Canarias edicion especial 1kg",
    "weight": "1 kg"
  },
  {
    "badge": "500 g",
    "category": "500g",
    "fullDesc": "Potencia uruguaya refinada y bien estacionada, ideal para el cebador exigente que busca la fuerza de siempre pero con un sabor más redondo y elegante.",
    "id": 8,
    "image": "img/Canarias edicion especial 500g.webp",
    "images": [
      "img/Canarias edicion especial 500g.webp"
    ],
    "isSale": false,
    "isUrgent": false,
    "price": 6700,
    "shortDesc": "Potencia uruguaya refinada y bien estacionada, ideal para el cebador exigente que busca la fuerza de siempre pero con un sabor más redondo y elegante.",
    "stockStatus": "normal",
    "title": "Canarias edicion especial 500g",
    "weight": "500 g"
  },
  {
    "badge": "1 kg",
    "category": "1kg",
    "fullDesc": "Corte clásico con palo y molienda equilibrada, ideal para el que quiere un mate rendidor y noble sin complicarse con la montañita.",
    "id": 22,
    "image": "img/ReiVerde Padron Argentino 1kg.webp",
    "images": [
      "img/ReiVerde Padron Argentino 1kg.webp"
    ],
    "isSale": false,
    "isUrgent": false,
    "price": 7500,
    "shortDesc": "Corte clásico con palo y molienda equilibrada, ideal para el que quiere un mate rendidor y noble sin complicarse con la montañita.",
    "stockStatus": "normal",
    "title": "ReiVerde Padron Argentino 1kg",
    "weight": "1 kg"
  },
  {
    "badge": "500 g",
    "category": "500g",
    "fullDesc": "Corte clásico con palo y molienda equilibrada, ideal para el que quiere un mate rendidor y noble sin complicarse con la montañita.",
    "id": 21,
    "image": "img/ReiVerde Padron Argentino 500g.webp",
    "images": [
      "img/ReiVerde Padron Argentino 500g.webp"
    ],
    "isSale": false,
    "isUrgent": false,
    "price": 4300,
    "shortDesc": "Corte clásico con palo y molienda equilibrada, ideal para el que quiere un mate rendidor y noble sin complicarse con la montañita.",
    "stockStatus": "normal",
    "title": "ReiVerde Padron Argentino 500g",
    "weight": "500 g"
  },
  {
    "badge": "1 kg",
    "category": "1kg",
    "fullDesc": "Molienda pura hoja ultra seleccionada y de aroma fresco, ideal para el matero experto que valora una espuma densa y un sabor suave pero persistente.",
    "id": 9,
    "image": "img/ReiVerde premium 1kg.webp",
    "images": [
      "img/ReiVerde premium 1kg.webp"
    ],
    "isSale": false,
    "isUrgent": false,
    "price": 10500,
    "shortDesc": "Molienda pura hoja ultra seleccionada y de aroma fresco, ideal para el matero experto que valora una espuma densa y un sabor suave pero persistente.",
    "stockStatus": "normal",
    "title": "ReiVerde premium 1kg",
    "weight": "1 kg"
  },
  {
    "badge": "500 g",
    "category": "500g",
    "fullDesc": "Molienda pura hoja ultra seleccionada y de aroma fresco, ideal para el matero experto que valora una espuma densa y un sabor suave pero persistente.",
    "id": 10,
    "image": "img/ReiVerde premium 500g.webp",
    "images": [
      "img/ReiVerde premium 500g.webp"
    ],
    "isSale": false,
    "isUrgent": false,
    "price": 5800,
    "shortDesc": "Molienda pura hoja ultra seleccionada y de aroma fresco, ideal para el matero experto que valora una espuma densa y un sabor suave pero persistente.",
    "stockStatus": "normal",
    "title": "ReiVerde premium 500g",
    "weight": "500 g"
  },
  {
    "badge": "1 kg",
    "category": "1kg",
    "fullDesc": "Molienda suave, fresca y liviana, ideal para el que quiere tomar mate todo el día sin preocuparse por la acidez ni por la pesadez.",
    "id": 11,
    "image": "img/Verdecita 1kg.webp",
    "images": [
      "img/Verdecita 1kg.webp"
    ],
    "isSale": false,
    "isUrgent": false,
    "price": 8300,
    "shortDesc": "Molienda suave, fresca y liviana, ideal para el que quiere tomar mate todo el día sin preocuparse por la acidez ni por la pesadez.",
    "stockStatus": "normal",
    "title": "Verdecita 1kg",
    "weight": "1 kg"
  },
  {
    "badge": "500 g",
    "category": "500g",
    "fullDesc": "Molienda suave, fresca y liviana, ideal para el que quiere tomar mate todo el día sin preocuparse por la acidez ni por la pesadez.",
    "id": 12,
    "image": "img/Verdecita 500g.webp",
    "images": [
      "img/Verdecita 500g.webp"
    ],
    "isSale": false,
    "isUrgent": false,
    "price": 4400,
    "shortDesc": "Molienda suave, fresca y liviana, ideal para el que quiere tomar mate todo el día sin preocuparse por la acidez ni por la pesadez.",
    "stockStatus": "normal",
    "title": "Verdecita 500g",
    "weight": "500 g"
  },
  {
    "badge": "1 kg",
    "category": "1kg",
    "fullDesc": "Corte tradicional uruguayo con notas ahumadas y amargor parejo, ideal para el matero de vieja escuela que busca un mate rústico, constante y rendidor.",
    "id": 13,
    "image": "img/Pindare 1kg.webp",
    "images": [
      "img/Pindare 1kg.webp"
    ],
    "isSale": false,
    "isUrgent": false,
    "price": 7700,
    "shortDesc": "Corte tradicional uruguayo con notas ahumadas y amargor parejo, ideal para el matero de vieja escuela que busca un mate rústico, constante y rendidor.",
    "stockStatus": "normal",
    "title": "Pindare 1kg",
    "weight": "1 kg"
  },
  {
    "badge": "500 g",
    "category": "500g",
    "fullDesc": "Corte tradicional uruguayo con notas ahumadas y amargor parejo, ideal para el matero de vieja escuela que busca un mate rústico, constante y rendidor.",
    "id": 14,
    "image": "img/Pindare 500g.webp",
    "images": [
      "img/Pindare 500g.webp"
    ],
    "isSale": false,
    "isUrgent": true,
    "price": 5200,
    "salePrice": null,
    "shortDesc": "Corte tradicional uruguayo con notas ahumadas y amargor parejo, ideal para el matero de vieja escuela que busca un mate rústico, constante y rendidor.",
    "stockStatus": "ultimas",
    "title": "Pindare 500g",
    "weight": "500 g"
  },
  {
    "badge": "Yerbera",
    "category": "yerberas",
    "fullDesc": "Contenedor de lata metálica de colección con capacidad de 500g.",
    "id": 15,
    "image": "img/Lata baldo.webp",
    "images": [
      "img/Lata baldo.webp"
    ],
    "isSale": false,
    "isUrgent": true,
    "price": 23000,
    "salePrice": null,
    "shortDesc": "Contenedor de lata metálica de colección con capacidad de 500g.",
    "stockStatus": "ultimas",
    "title": "Lata baldo 500g",
    "weight": "Yerbera"
  },
  {
    "badge": "Accesorios",
    "category": "accesorios",
    "fullDesc": "Pico adaptable a todos los termos stanley (no incluye mate system original). No pierde agua. Salida de agua identica al original",
    "id": 20,
    "image": "img/pico_sistem_2.webp",
    "images": [
      "img/pico_sistem_2.webp",
      "img/pico_sistem_1.webp",
      "img/pico_sistem_termo1.webp",
      "img/pico_sistem_termo2.webp"
    ],
    "isSale": false,
    "isUrgent": false,
    "price": 6000,
    "shortDesc": "Pico adaptable a todos los termos stanley (no incluye mate system original). No pierde agua. Salida de agua identica al original",
    "stockStatus": "normal",
    "title": "Pico mate System",
    "weight": "Accesorios"
  }
];

const DEFAULT_COUPONS = [
  { id: 1791241665444, code: "AMOAMAMA", discount: 10, active: true },
  { id: 1, code: "FUEL10", discount: 10, active: true },
  { id: 2, code: "YERBA20", discount: 20, active: true }
];


const DEFAULT_QUIZ_TREE = {
  startQuestionId: "q1",
  questions: [
    {
      id: "q1",
      title: "¿Qué tipo de yerba tomás?",
      options: [
        {
          id: "q1_optA",
          text: "Con palo (estilo argentino)",
          action: "question",
          nextQuestionId: "q2",
          resultName: "",
          productIds: []
        },
        {
          id: "q1_optB",
          text: "Sin palo (estilo uruguayo)",
          action: "question",
          nextQuestionId: "q3",
          resultName: "",
          productIds: []
        }
      ]
    },
    {
      id: "q2",
      title: "¿Cómo te gusta el mate?",
      options: [
        {
          id: "q2_optA",
          text: "Suave y liviano",
          action: "result",
          nextQuestionId: "",
          resultName: "Verdecita con palo",
          productIds: [19]
        },
        {
          id: "q2_optB",
          text: "Con más cuerpo y sabor",
          action: "result",
          nextQuestionId: "",
          resultName: "ReiVerde Padrón Argentino",
          productIds: [22, 21]
        }
      ]
    },
    {
      id: "q3",
      title: "¿Cómo te gusta el mate?",
      options: [
        {
          id: "q3_optA",
          text: "Fuerte",
          action: "question",
          nextQuestionId: "q4",
          resultName: "",
          productIds: []
        },
        {
          id: "q3_optB",
          text: "Equilibrado",
          action: "question",
          nextQuestionId: "q5",
          resultName: "",
          productIds: []
        },
        {
          id: "q3_optC",
          text: "Suave",
          action: "question",
          nextQuestionId: "q7",
          resultName: "",
          productIds: []
        }
      ]
    },
    {
      id: "q4",
      title: "¿Cómo te gusta el sabor?",
      options: [
        {
          id: "q4_optA",
          text: "Intenso y tradicional",
          action: "result",
          nextQuestionId: "",
          resultName: "Canarias Tradicional",
          productIds: [3, 4]
        },
        {
          id: "q4_optB",
          text: "Intenso pero más refinado",
          action: "result",
          nextQuestionId: "",
          resultName: "Canarias Edición Especial",
          productIds: [7, 8]
        },
        {
          id: "q4_optC",
          text: "Intenso con un toque ahumado",
          action: "result",
          nextQuestionId: "",
          resultName: "Pindaré",
          productIds: [13, 14]
        }
      ]
    },
    {
      id: "q5",
      title: "¿Cómo la preferís?",
      options: [
        {
          id: "q5_optA",
          text: "Con un toque de té verde y jengibre",
          action: "result",
          nextQuestionId: "",
          resultName: "Canarias Té Verde y Jengibre",
          productIds: [23]
        },
        {
          id: "q5_optB",
          text: "Sin agregados",
          action: "question",
          nextQuestionId: "q6",
          resultName: "",
          productIds: []
        }
      ]
    },
    {
      id: "q6",
      title: "¿Qué perfil de sabor buscás?",
      options: [
        {
          id: "q6_optA",
          text: "Con más cuerpo y presencia",
          action: "result",
          nextQuestionId: "",
          resultName: "Baldo",
          productIds: [1, 2]
        },
        {
          id: "q6_optB",
          text: "Más redondeado y suave al paladar",
          action: "result",
          nextQuestionId: "",
          resultName: "ReiVerde Premium",
          productIds: [9, 10]
        }
      ]
    },
    {
      id: "q7",
      title: "¿Para qué momento lo buscás?",
      options: [
        {
          id: "q7_optA",
          text: "Para tomar todo el día",
          action: "result",
          nextQuestionId: "",
          resultName: "Verdecita",
          productIds: [11, 12]
        },
        {
          id: "q7_optB",
          text: "Para relajarme a la tarde o noche",
          action: "result",
          nextQuestionId: "",
          resultName: "Canarias Serena",
          productIds: [5, 6]
        }
      ]
    }
  ]
};

let PRODUCTS = [];

// Helper to sanitize product image paths (.jpg/.png -> .webp)
function sanitizeProducts(prods) {
  if (!Array.isArray(prods)) return [];
  return prods.map(p => {
    if (p.image && typeof p.image === 'string') {
      p.image = p.image.replace(/\\/g, '/').replace(/^\//, '').replace(/\.(jpg|jpeg|png)$/i, '.webp');
    }
    if (Array.isArray(p.images) && p.images.length > 0) {
      p.images = p.images.map(img => typeof img === 'string' ? img.replace(/\\/g, '/').replace(/^\//, '').replace(/\.(jpg|jpeg|png)$/i, '.webp') : img);
    } else if (p.image) {
      p.images = [p.image];
    } else {
      p.image = 'img/logo.webp';
      p.images = ['img/logo.webp'];
    }
    if (p.category === 'otros') {
      p.category = 'accesorios';
    }
    if (p.category === 'accesorios' || (typeof p.weight === 'string' && p.weight.toLowerCase() === 'otros') || (typeof p.badge === 'string' && p.badge.toLowerCase() === 'otros')) {
      p.weight = 'Accesorios';
      p.badge = 'Accesorios';
    }
    return p;
  });
}

// Load products from localStorage or defaults
function loadProductsData() {
  const saved = localStorage.getItem('yerbazo_products');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      PRODUCTS = sanitizeProducts(parsed);
      // Persist cleaned version if any .jpg was repaired
      localStorage.setItem('yerbazo_products', JSON.stringify(PRODUCTS));
    } catch (e) {
      PRODUCTS = sanitizeProducts(DEFAULT_PRODUCTS);
    }
  } else {
    PRODUCTS = sanitizeProducts(DEFAULT_PRODUCTS);
  }
}

// STATE MANAGEMENT
let cart = [];
let appliedDiscount = 0;
let currentFilter = 'all';
let currentSort = 'featured';

// GLOBAL REALTIME CLOUD DATABASE SYNC
const CLOUD_DB_URL = "https://yerbazo-default-rtdb.firebaseio.com/store.json";

function cleanObsoleteQuizStorage() {
  try {
    const saved = localStorage.getItem('yerbazo_quiz_tree');
    if (saved && (saved.includes("sin polvo") || saved.includes("¿Qué valorás más?"))) {
      localStorage.removeItem('yerbazo_quiz_tree');
      localStorage.setItem('yerbazo_quiz_tree', JSON.stringify(DEFAULT_QUIZ_TREE));
    }
  } catch (e) {}
}
cleanObsoleteQuizStorage();

function yerbazoStartApp() {
  cleanObsoleteQuizStorage();
  try {
    loadProductsData();
    initApp();
  } catch (err) {
    // Datos guardados en el navegador dañados: se descartan y se arranca con el catálogo base
    console.warn('Reiniciando catálogo local:', err);
    try { localStorage.removeItem('yerbazo_products'); } catch (e) {}
    PRODUCTS = sanitizeProducts(DEFAULT_PRODUCTS);
    initApp();
  }
  window.__yerbazoAppReady = true;
  syncQuizData();
  loadFirebaseCloudData();
  handleInitialHashNavigation();

  // Listen to live browser storage events (instant tab-to-tab sync)
  window.addEventListener('storage', (e) => {
    if (e.key === 'yerbazo_products' || e.key === 'yerbazo_coupons' || e.key === 'yerbazo_quiz_tree' || e.key === 'yerbazo_quiz_questions') {
      loadProductsData();
      syncQuizData();
      renderProducts();
    }
    if (e.key === 'yerbazo_promos' || e.key === 'yerbazo_products') {
      updateCartUI();
    }
  });
}

// Pide la base a Firebase con reintentos (conexiones lentas o cortes momentáneos)
async function fetchCloudWithRetry(tries) {
  let lastErr;
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(CLOUD_DB_URL + '?nc=' + Date.now(), { cache: 'no-store' });
      if (res.ok || i === tries - 1) return res;
    } catch (e) {
      lastErr = e;
    }
    await new Promise(r => setTimeout(r, 1500 * (i + 1)));
  }
  throw lastErr || new Error('Firebase sin respuesta');
}

async function loadFirebaseCloudData() {
  try {
    const res = await fetchCloudWithRetry(3);
    if (res.ok) {
      const data = await res.json();
      if (data) {
        const isLocalEdited = (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") && localStorage.getItem("yerbazo_local_edited") === "true";
        if (!isLocalEdited && data.products && Array.isArray(data.products) && data.products.length > 0) {
          PRODUCTS = sanitizeProducts(data.products);
          localStorage.setItem('yerbazo_products', JSON.stringify(PRODUCTS));
          renderProducts();
          if (window.location.hash) {
            handleInitialHashNavigation();
          }
        }
        if (data.coupons && Array.isArray(data.coupons)) {
          const valid = data.coupons
            .filter(c => c && typeof c === 'object' && c.code && c.code !== '__EMPTY__')
            .map(c => ({
              id: c.id,
              code: String(c.code).trim().toUpperCase(),
              discount: parseFloat(c.discount) || 10,
              active: c.active !== false
            }));
          localStorage.setItem('yerbazo_coupons', JSON.stringify(valid));
        } else if (data.lastUpdated && (!data.coupons || data.coupons === null)) {
          localStorage.setItem('yerbazo_coupons', JSON.stringify([]));
        }
        if (isLocalEdited) {
          // localhost con cambios locales: mantener las promos de prueba
        } else if (data.promos && Array.isArray(data.promos)) {
          localStorage.setItem('yerbazo_promos', JSON.stringify(data.promos));
        } else if (data.lastUpdated) {
          localStorage.setItem('yerbazo_promos', JSON.stringify([]));
        }
        updateCartUI();
        if (data.quizTree && typeof data.quizTree === 'object') {
          localStorage.setItem('yerbazo_quiz_tree', JSON.stringify(data.quizTree));
          syncQuizData();
        } else if (data.quizQuestions && Array.isArray(data.quizQuestions)) {
          localStorage.setItem('yerbazo_quiz_questions', JSON.stringify(data.quizQuestions));
          syncQuizData();
        }
      }
    } else {
      console.warn("Firebase sync notice: Cloud database returned status", res.status, "- running from local/default catalog.");
    }
  } catch (e) {
    console.info("Offline/Local mode active.");
  }
}

function initApp() {
  renderProducts();
  setupEventListeners();
  updateCartUI();
  initScrollReveal();
}

// Global image error handler with automatic fallback
function handleProductImgError(img) {
  if (!img) return;
  // If attempted to load a legacy .jpg or .png, try the .webp equivalent
  if (/\.(jpg|jpeg|png)$/i.test(img.src)) {
    img.src = img.src.replace(/\.(jpg|jpeg|png)$/i, '.webp');
    return;
  }
  // Otherwise gracefully fall back to brand logo
  img.onerror = null;
  img.src = 'img/logo.webp';
}

function createProductSVG(p) {
  const rawSrc = (p.images && p.images.length > 0) ? p.images[0] : (p.image || 'img/logo.webp');
  const cleanSrc = typeof rawSrc === 'string' ? rawSrc.replace(/\.(jpg|jpeg|png)$/i, '.webp') : 'img/logo.webp';
  return `<img src="${cleanSrc}" alt="${p.title}" class="product-real-img" loading="lazy" onerror="handleProductImgError(this);">`;
}

// UNIFIED VARIANT GROUPING (Yerbas: 1kg | 500g, Non-Yerbas: Colors)
const selectedSizeByGroup = {};
let lastQuizResultOpt = null;

function normalizeVariantSlug(str) {
  return String(str || '')
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
}

const COLOR_HEX_MAP = [
  [/negr[oa]|black|oscur[oa]/i, '#1e1e1e'],
  [/marron|marrón|cafe|café|chocolat|suela|cuero|nogal/i, '#6d4c41'],
  [/blanc[oa]|white|marfil/i, '#f4f4ef'],
  [/verde|oliva|militar/i, '#1b5e20'],
  [/roj[oa]|bordo|bordó|vino|red/i, '#b71c1c'],
  [/azul|marino|blue/i, '#1a4b84'],
  [/celeste|turquesa|aqua/i, '#29b6f6'],
  [/gris|plata|platead[oa]|acero/i, '#757575'],
  [/beige|crema|arena|crudo/i, '#d7ccc8'],
  [/naranja|terracota|cobre/i, '#e68628'],
  [/amarill[oa]|dorad[oa]|oro/i, '#eab308'],
  [/ros[oa]|pink|fucsia/i, '#e91e63'],
  [/violeta|lila|morad[oa]/i, '#7b1fa2']
];

function guessColorHex(colorName) {
  const txt = String(colorName || '').trim();
  for (const [rx, hex] of COLOR_HEX_MAP) {
    if (rx.test(txt)) return hex;
  }
  return '#0f4b25';
}

function isYerbaProduct(p) {
  if (!p) return false;
  if (['yerberas', 'mates', 'bombillas', 'materas', 'accesorios', 'otros'].includes(p.category)) return false;
  return p.category === 'yerbas' || p.category === '1kg' || p.category === '500g' || /\b(1\s*kg|500\s*g)\b/i.test(p.title || '');
}

function isColorProduct(p) {
  return Boolean(p && !isYerbaProduct(p) && p.color && String(p.color).trim() !== '');
}

function getBaseProductTitle(p) {
  if (!p || !p.title) return '';
  if (isYerbaProduct(p)) {
    return p.title.replace(/\s*\b(1\s*kg|500\s*g)\b\s*/gi, '').trim();
  }
  if (isColorProduct(p)) {
    if (p.baseTitle && String(p.baseTitle).trim() !== '') return String(p.baseTitle).trim();
    const escColor = String(p.color).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return p.title.replace(new RegExp(`\\s*\\(${escColor}\\)\\s*$`, 'i'), '').trim();
  }
  return p.title.trim();
}

function getVariantSizeKey(p) {
  if (!p) return null;
  if (isYerbaProduct(p)) {
    if (p.category === '500g' || /\b500\s*g\b/i.test(p.title || '') || p.weight === '500 g') return '500g';
    return '1kg';
  }
  if (isColorProduct(p)) {
    return 'col_' + (normalizeVariantSlug(p.color) || p.id);
  }
  return 'single';
}

function getProductGroupKey(p) {
  if (isYerbaProduct(p)) {
    return 'yerba_' + normalizeVariantSlug(getBaseProductTitle(p));
  }
  if (isColorProduct(p)) {
    if (p.colorGroup && String(p.colorGroup).trim() !== '') return String(p.colorGroup).trim();
    return 'color_' + normalizeVariantSlug(p.category || 'prod') + '_' + normalizeVariantSlug(getBaseProductTitle(p));
  }
  return 'single_' + p.id;
}

function getCartProductTitle(p) {
  if (!p || !p.title) return '';
  if (isYerbaProduct(p)) {
    if (/\((1\s*kg|500\s*g)\)$/i.test(p.title.trim())) return p.title.trim();
    const base = getBaseProductTitle(p);
    const sizeKey = getVariantSizeKey(p);
    return sizeKey === '500g' ? `${base} (500 g)` : `${base} (1 kg)`;
  }
  if (isColorProduct(p)) {
    const base = getBaseProductTitle(p);
    const col = String(p.color).trim();
    if (new RegExp(`\\(${col.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\)$`, 'i').test(p.title.trim())) {
      return p.title.trim();
    }
    return `${base} (${col})`;
  }
  return p.title.trim();
}

function buildProductGroups(productsList) {
  const groups = [];
  const map = new Map();

  (productsList || []).forEach(p => {
    const key = getProductGroupKey(p);
    if (!isYerbaProduct(p) && !isColorProduct(p)) {
      groups.push({
        groupKey: key,
        isYerba: false,
        isColorGroup: false,
        baseTitle: p.title,
        variants: { single: p },
        availableSizes: ['single'],
        variantMeta: {},
        singleProduct: p
      });
      return;
    }

    const vKey = getVariantSizeKey(p);
    if (!map.has(key)) {
      const grp = {
        groupKey: key,
        isYerba: isYerbaProduct(p),
        isColorGroup: isColorProduct(p),
        baseTitle: getBaseProductTitle(p),
        variants: {},
        availableSizes: [],
        variantMeta: {}
      };
      map.set(key, grp);
      groups.push(grp);
    }

    const grp = map.get(key);
    grp.variants[vKey] = p;
    if (grp.isColorGroup) {
      if (!grp.availableSizes.includes(vKey)) grp.availableSizes.push(vKey);
      grp.variantMeta[vKey] = {
        label: String(p.color).trim(),
        hex: p.colorHex || guessColorHex(p.color)
      };
    }
  });

  groups.forEach(g => {
    if (g.isYerba) {
      const order = [];
      if (g.variants['500g']) order.push('500g');
      if (g.variants['1kg']) order.push('1kg');
      g.availableSizes = order;
      g.variantMeta = {
        '500g': { label: '500 g' },
        '1kg': { label: '1 kg' }
      };
    }
  });

  return groups;
}

function getActiveSizeForGroup(group) {
  if (!group.isYerba && !group.isColorGroup) return 'single';

  const chosen = selectedSizeByGroup[group.groupKey];
  if (chosen && group.variants[chosen]) {
    return chosen;
  }

  if (currentFilter === 'ofertas') {
    const saleKey = group.availableSizes.find(k => {
      const v = group.variants[k];
      return v && v.isSale && v.salePrice && v.salePrice > 0;
    });
    if (saleKey) return saleKey;
  }

  if (group.isYerba) {
    if (group.variants['1kg'] && group.variants['1kg'].stockStatus !== 'sinstock') return '1kg';
    if (group.variants['500g'] && group.variants['500g'].stockStatus !== 'sinstock') return '500g';
    return group.variants['1kg'] ? '1kg' : '500g';
  }

  // Color group: pick first in-stock color, or first color
  const inStockColor = group.availableSizes.find(k => group.variants[k] && group.variants[k].stockStatus !== 'sinstock');
  return inStockColor || group.availableSizes[0] || 'single';
}

function getActiveVariantForGroup(group) {
  if (!group.isYerba && !group.isColorGroup) return group.singleProduct;
  const activeKey = getActiveSizeForGroup(group);
  return group.variants[activeKey] || group.variants[group.availableSizes[0]];
}

function buildVariantPillsHtml(g, activeKey, clickExprFn, extraStyle = '') {
  const aria = g.isColorGroup ? 'Seleccionar color' : 'Seleccionar formato';
  return `
    <div class="size-pills-group" role="group" aria-label="${aria}" ${extraStyle ? `style="${extraStyle}"` : ''}>
      ${g.availableSizes.map(vKey => {
        const v = g.variants[vKey];
        const meta = (g.variantMeta && g.variantMeta[vKey]) || { label: vKey };
        const isAct = vKey === activeKey;
        const vSale = v.isSale && v.salePrice && v.salePrice > 0;
        const vSinStock = v.stockStatus === 'sinstock';
        const swatch = g.isColorGroup
          ? `<span class="color-pill-dot" style="background:${meta.hex};"></span>`
          : '';
        return `
          <button type="button"
            data-size="${vKey}"
            class="size-pill-btn ${isAct ? 'active' : ''} ${vSinStock ? 'is-sinstock' : ''}"
            onclick="${clickExprFn(vKey, v)}">
            ${swatch}${meta.label}${vSale ? '<span class="size-pill-sale-dot" title="¡En oferta!"></span>' : ''}
          </button>
        `;
      }).join('')}
    </div>
  `;
}

function buildBannerOverlayHtml(p) {
  const isSinStock = p.stockStatus === 'sinstock';
  const isUltimas = p.stockStatus === 'ultimas' || (p.isUrgent && !p.stockStatus);
  const isSaleActive = p.isSale && p.salePrice && p.salePrice > 0;

  if (isSinStock) return '<div class="sinstock-banner-tag"><i class="fa-solid fa-ban"></i> ¡Sin Stock!</div>';
  if (isUltimas) return '<div class="urgent-banner-tag"><i class="fa-solid fa-fire"></i> ¡Últimas unidades!</div>';
  if (isSaleActive) return '<div class="sale-banner-tag"><i class="fa-solid fa-tag"></i> ¡Oferta!</div>';
  return '';
}

function buildPriceDisplayHtml(p) {
  const isSaleActive = p.isSale && p.salePrice && p.salePrice > 0;
  return isSaleActive ? `
    <div style="display:flex; flex-direction:column; line-height:1.2;">
      <span style="text-decoration:line-through; color:#888888; font-size:0.85rem; font-family:var(--font-heading);">$${p.price.toLocaleString('es-AR')}</span>
      <span class="price sale-price" style="color:#d32f2f; font-weight:800; font-size:1.25rem;">$${p.salePrice.toLocaleString('es-AR')}</span>
    </div>
  ` : `
    <span class="price">$${p.price.toLocaleString('es-AR')}</span>
  `;
}

function buildActionHtml(p) {
  const cartItem = cart.find(item => item.id === p.id);
  const inCart = cartItem && cartItem.qty > 0;
  const isSinStock = p.stockStatus === 'sinstock';

  if (isSinStock) {
    return `<button class="add-btn disabled" disabled style="background:#777777; cursor:not-allowed; opacity:0.85;">Sin stock</button>`;
  }
  if (inCart) {
    return `
      <div class="card-qty-pill">
        <button class="qty-pill-btn" onclick="updateQuantity(${p.id}, -1)">-</button>
        <span class="qty-pill-num">${cartItem.qty}</span>
        <button class="qty-pill-btn" onclick="updateQuantity(${p.id}, 1)">+</button>
      </div>
    `;
  }
  return `<button class="add-btn" onclick="addToCart(${p.id}, 1)">Añadir</button>`;
}

// Smoothly slide product card image & update price/action in-place without re-rendering grid
function selectCardVariant(groupKey, sizeKey, event) {
  if (event) event.stopPropagation();
  selectedSizeByGroup[groupKey] = sizeKey;

  const allGroups = buildProductGroups(PRODUCTS);
  const g = allGroups.find(item => item.groupKey === groupKey);
  if (!g) {
    renderProducts();
    return;
  }

  const p = getActiveVariantForGroup(g);
  const activeSize = getActiveSizeForGroup(g);
  const slideIdx = Math.max(0, g.availableSizes.indexOf(activeSize));

  const cardEl = document.querySelector(`.product-item[data-group-key="${groupKey}"]`);
  if (!cardEl) {
    renderProducts();
    return;
  }

  cardEl.setAttribute('data-id', p.id);
  cardEl.classList.toggle('item-sinstock', p.stockStatus === 'sinstock');

  // 1. Slide the horizontal image track smoothly
  const track = cardEl.querySelector('.product-img-slider-track');
  if (track) {
    track.style.transform = `translateX(-${slideIdx * 100}%)`;
  }

  // 2. Update click handlers for modal opening
  const imgBox = cardEl.querySelector('.product-img');
  if (imgBox) imgBox.setAttribute('onclick', `openProductModal(${p.id})`);
  const titleEl = cardEl.querySelector('.product-name');
  if (titleEl) titleEl.setAttribute('onclick', `openProductModal(${p.id})`);

  // 3. Update active state on pills
  const pillBtns = cardEl.querySelectorAll('.size-pill-btn');
  pillBtns.forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-size') === activeSize);
  });

  // 4. Update banner overlay, description, price, and action button in-place
  const bannerSlot = cardEl.querySelector('.card-banner-slot');
  if (bannerSlot) bannerSlot.innerHTML = buildBannerOverlayHtml(p);

  const descEl = cardEl.querySelector('.product-desc');
  if (descEl) descEl.textContent = p.shortDesc || '';

  const priceSlot = cardEl.querySelector('.card-price-slot');
  if (priceSlot) priceSlot.innerHTML = buildPriceDisplayHtml(p);

  const actionSlot = cardEl.querySelector('.product-action-container');
  if (actionSlot) {
    actionSlot.id = `action-box-${p.id}`;
    actionSlot.innerHTML = buildActionHtml(p);
  }
}

function selectModalVariant(groupKey, sizeKey, variantId) {
  const prevSize = selectedSizeByGroup[groupKey];
  const allGroups = buildProductGroups(PRODUCTS);
  const g = allGroups.find(item => item.groupKey === groupKey);
  const prevIdx = g ? Math.max(0, g.availableSizes.indexOf(prevSize)) : 0;
  const nextIdx = g ? Math.max(0, g.availableSizes.indexOf(sizeKey)) : 0;

  selectedSizeByGroup[groupKey] = sizeKey;

  // Also slide the background card in-place if visible
  selectCardVariant(groupKey, sizeKey, null);

  // Animate modal image sliding before switching modal content
  const modalImg = document.getElementById('modal-gallery-img');
  const dir = nextIdx >= prevIdx ? -1 : 1;
  if (modalImg && prevSize !== sizeKey) {
    modalImg.style.transition = 'transform 0.18s ease-in, opacity 0.18s ease-in';
    modalImg.style.transform = `translateX(${dir * 45}px)`;
    modalImg.style.opacity = '0';
    setTimeout(() => {
      openProductModal(variantId, -dir);
    }, 170);
  } else {
    openProductModal(variantId, 0);
  }
}

function selectQuizResultVariant(groupKey, sizeKey) {
  selectedSizeByGroup[groupKey] = sizeKey;
  const quizCard = document.querySelector(`.quiz-product-card[data-group-key="${groupKey}"]`);
  if (!quizCard) {
    if (lastQuizResultOpt) renderQuizResult(lastQuizResultOpt);
    return;
  }

  const allGroups = buildProductGroups(PRODUCTS);
  const g = allGroups.find(item => item.groupKey === groupKey);
  if (!g) return;

  const prod = getActiveVariantForGroup(g);
  const activeSize = getActiveSizeForGroup(g);
  const slideIdx = Math.max(0, g.availableSizes.indexOf(activeSize));
  const variantLabel = (g.variantMeta && g.variantMeta[activeSize]) ? g.variantMeta[activeSize].label : (activeSize === '500g' ? '500 g' : '1 kg');

  const track = quizCard.querySelector('.product-img-slider-track');
  if (track) {
    track.style.transform = `translateX(-${slideIdx * 100}%)`;
  }

  quizCard.querySelectorAll('.size-pill-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-size') === activeSize);
  });

  const isSale = prod.isSale && prod.salePrice && prod.salePrice > 0;
  const finalPrice = isSale ? prod.salePrice : prod.price;
  const isSinStock = prod.stockStatus === 'sinstock';

  const priceBox = quizCard.querySelector('.quiz-card-price-slot');
  if (priceBox) {
    priceBox.innerHTML = `
      ${isSale ? `<span style="font-size:0.85rem; text-decoration:line-through; color:#888; margin-right:6px;">$${prod.price.toLocaleString('es-AR')}</span>` : ''}
      <span style="color:${isSale ? '#d32f2f' : 'var(--color-primary)'};">$${finalPrice.toLocaleString('es-AR')}</span>
    `;
  }

  const actionBox = quizCard.querySelector('.quiz-card-action-slot');
  if (actionBox) {
    actionBox.innerHTML = isSinStock ? `
      <button type="button" class="btn btn-dark btn-sm" disabled style="width:100%; opacity:0.6; cursor:not-allowed;">Sin stock</button>
    ` : `
      <button type="button" class="btn btn-dark btn-sm" style="width:100%;" onclick="addToCart(${prod.id}, 1)">
        <i class="fa-solid fa-cart-plus" style="margin-right:6px;"></i>Añadir (${variantLabel})
      </button>
    `;
  }
}

// RENDER PRODUCTS
function renderProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  const allGroups = buildProductGroups(PRODUCTS);

  let filteredGroups = allGroups.filter(g => {
    const allVars = Object.values(g.variants);
    if (currentFilter === 'all') return true;
    if (currentFilter === 'yerbas') {
      return g.isYerba;
    }
    if (currentFilter === 'accesorios') {
      return allVars.some(p => p.category === 'accesorios' || p.category === 'otros');
    }
    if (currentFilter === 'yerberas') {
      return allVars.some(p => p.category === 'yerberas');
    }
    if (currentFilter === 'ofertas') {
      return allVars.some(p => (p.isSale && p.salePrice && p.salePrice > 0) || p.category === 'ofertas');
    }
    if (currentFilter === '1kg') {
      return Boolean(g.variants['1kg']);
    }
    if (currentFilter === '500g') {
      return Boolean(g.variants['500g']);
    }
    return allVars.some(p => p.category === currentFilter);
  });

  const searchInput = document.getElementById('search-input');
  if (searchInput && searchInput.value.trim() !== '') {
    const q = searchInput.value.toLowerCase().trim();
    filteredGroups = filteredGroups.filter(g => {
      const allVars = Object.values(g.variants);
      return g.baseTitle.toLowerCase().includes(q) ||
        allVars.some(v =>
          (v.title && v.title.toLowerCase().includes(q)) ||
          (v.color && v.color.toLowerCase().includes(q)) ||
          (v.shortDesc && v.shortDesc.toLowerCase().includes(q))
        );
    });
  }

  if (currentSort === 'price-low') {
    filteredGroups.sort((a, b) => {
      const pa = getActiveVariantForGroup(a);
      const pb = getActiveVariantForGroup(b);
      const ea = (pa.isSale && pa.salePrice > 0) ? pa.salePrice : pa.price;
      const eb = (pb.isSale && pb.salePrice > 0) ? pb.salePrice : pb.price;
      return ea - eb;
    });
  } else if (currentSort === 'price-high') {
    filteredGroups.sort((a, b) => {
      const pa = getActiveVariantForGroup(a);
      const pb = getActiveVariantForGroup(b);
      const ea = (pa.isSale && pa.salePrice > 0) ? pa.salePrice : pa.price;
      const eb = (pb.isSale && pb.salePrice > 0) ? pb.salePrice : pb.price;
      return eb - ea;
    });
  }

  // Los productos sin stock van al final: arriba queda lo que se puede comprar.
  const yzSinStock = g => Object.values(g.variants).every(v => v.stockStatus === 'sinstock');
  filteredGroups = filteredGroups.filter(g => !yzSinStock(g)).concat(filteredGroups.filter(yzSinStock));

  const countDisplay = document.getElementById('catalog-count-display');
  if (countDisplay) countDisplay.textContent = `Mostrando ${filteredGroups.length} de ${allGroups.length} productos`;

  if (filteredGroups.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align:center; padding:50px 20px; background:var(--color-cream-light); border-radius:12px; border:1px solid var(--color-border); margin:20px 0;">
        <i class="fa-solid fa-box-open" style="font-size:2.5rem; color:var(--color-secondary); margin-bottom:12px; display:block;"></i>
        <h3 style="color:var(--color-primary); margin-bottom:8px;">No hay productos en esta categoría por el momento</h3>
        <p style="color:var(--color-text-muted); font-size:0.95rem;">Próximamente agregaremos nuevos artículos aquí.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filteredGroups.map(g => {
    const p = getActiveVariantForGroup(g);
    const activeSize = getActiveSizeForGroup(g);
    const isSinStock = p.stockStatus === 'sinstock';
    const hasVariants = g.isYerba || g.isColorGroup;
    const hasSlider = hasVariants && g.availableSizes.length > 1;
    const slideIdx = Math.max(0, g.availableSizes.indexOf(activeSize));

    const sliderOrSingleImgHtml = hasSlider ? `
      <div class="product-img-slider-viewport">
        <div class="product-img-slider-track" style="transform: translateX(-${slideIdx * 100}%);">
          ${g.availableSizes.map(sKey => `
            <div class="product-img-slide">
              ${createProductSVG(g.variants[sKey])}
            </div>
          `).join('')}
        </div>
      </div>
    ` : createProductSVG(p);

    const sizeBadgeOrPills = hasVariants
      ? buildVariantPillsHtml(g, activeSize, (vKey) => `selectCardVariant('${g.groupKey}', '${vKey}', event)`)
      : `<span class="product-badge-clean">${p.weight || p.badge || 'Accesorios'}</span>`;

    return `
      <div class="product-item ${isSinStock ? 'item-sinstock' : ''}" data-id="${p.id}" data-group-key="${g.groupKey}">
        <div class="product-img ${hasSlider ? 'has-variant-slider' : ''}" onclick="openProductModal(${p.id})" style="position:relative;">
          <div class="card-banner-slot">${buildBannerOverlayHtml(p)}</div>
          ${sliderOrSingleImgHtml}
        </div>
        <div class="product-details">
          ${sizeBadgeOrPills}
          <h3 class="product-name" onclick="openProductModal(${p.id})">${g.baseTitle}</h3>
          <p class="product-desc">${p.shortDesc || ''}</p>
          <div class="product-footer">
            <div class="card-price-slot">${buildPriceDisplayHtml(p)}</div>
            <div class="product-action-container" id="action-box-${p.id}">
              ${buildActionHtml(p)}
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function refreshCardActionBoxInPlace(id) {
  const p = PRODUCTS.find(item => item.id === id);
  if (!p) return;
  const gKey = getProductGroupKey(p);
  const cardEl = document.querySelector(`.product-item[data-group-key="${gKey}"]`);
  if (cardEl && parseInt(cardEl.getAttribute('data-id')) === id) {
    const actionSlot = cardEl.querySelector('.product-action-container');
    if (actionSlot) {
      actionSlot.innerHTML = buildActionHtml(p);
      return;
    }
  }
  renderProducts();
}

// CART FUNCTIONS
function addToCart(id, qty = 1) {
  const p = PRODUCTS.find(item => item.id === id);
  if (!p) return;

  if (p.stockStatus === 'sinstock') {
    showToast("Este producto se encuentra sin stock por el momento.");
    return;
  }

  const isSaleActive = p.isSale && p.salePrice && p.salePrice > 0;
  const effectivePrice = isSaleActive ? p.salePrice : p.price;
  const cartTitle = getCartProductTitle(p);

  const item = cart.find(i => i.id === id);
  if (item) {
    item.qty += qty;
    item.price = effectivePrice;
    item.title = cartTitle;
  } else {
    cart.push({ ...p, title: cartTitle, price: effectivePrice, qty: qty });
  }

  updateCartUI();
  refreshCardActionBoxInPlace(id);
  showToast(`Añadido: ${cartTitle}`);
}

function updateQuantity(id, change) {
  const item = cart.find(i => i.id === id);
  if (!item) return;

  item.qty += change;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }

  updateCartUI();
  refreshCardActionBoxInPlace(id);
}

// PROMOS ESPECIALES: REGALO AL LLEGAR A X KG DE YERBA (se reclama con un botón)
let claimedPromoIds = new Set();

function escapePromoHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function getActivePromos() {
  let list = [];
  try {
    const saved = localStorage.getItem('yerbazo_promos');
    if (saved) list = JSON.parse(saved);
  } catch (e) { list = []; }
  if (!Array.isArray(list)) return [];
  return list
    .filter(pr => pr && pr.active !== false)
    .map(pr => {
      const gift = PRODUCTS.find(p => Number(p.id) === Number(pr.giftProductId));
      return {
        id: Number(pr.id),
        name: String(pr.name || 'Promo'),
        minKg: Math.max(0.5, parseFloat(pr.minKg) || 4),
        giftQty: Math.max(1, parseInt(pr.giftQty, 10) || 1),
        gift: gift
      };
    })
    .filter(pr => pr.gift && pr.gift.stockStatus !== 'sinstock');
}

function getCartYerbaKg() {
  return cart.reduce((sum, item) => {
    if (!isYerbaProduct(item)) return sum;
    const kg = getVariantSizeKey(item) === '500g' ? 0.5 : 1;
    return sum + kg * item.qty;
  }, 0);
}

function formatKg(kg) {
  return Number.isInteger(kg) ? `${kg} kg` : `${kg.toLocaleString('es-AR')} kg`;
}

// "Agregá 2 paquetes de 1 kg" / "Agregá 1 paquete de 1 kg y 1 de 500 g"
function buildMissingPackagesText(missingKg) {
  const halfSteps = Math.ceil(missingKg * 2 - 1e-9);
  const ones = Math.floor(halfSteps / 2);
  const half = halfSteps % 2;
  const parts = [];
  if (ones > 0) parts.push(`${ones} ${ones === 1 ? 'paquete' : 'paquetes'} de 1 kg`);
  if (half > 0) parts.push(ones > 0 ? '1 de 500 g' : '1 paquete de 500 g');
  return `agregá ${parts.join(' y ')}`;
}

// Quita regalos reclamados si el cliente bajó de los kilos mínimos o la promo ya no existe
function reconcileClaimedPromos() {
  if (claimedPromoIds.size === 0) return;
  const kg = getCartYerbaKg();
  const active = getActivePromos();
  for (const id of Array.from(claimedPromoIds)) {
    const pr = active.find(p => p.id === id);
    if (!pr || kg < pr.minKg) {
      claimedPromoIds.delete(id);
      if (pr && cart.length > 0) {
        showToast(`Se quitó el regalo: necesitás ${formatKg(pr.minKg)} de yerba para la promo.`);
      }
    }
  }
}

function getClaimedGiftLines() {
  return getActivePromos()
    .filter(pr => claimedPromoIds.has(pr.id))
    .map(pr => ({ promo: pr, title: getCartProductTitle(pr.gift), qty: pr.giftQty }));
}

function claimPromo(id) {
  const pr = getActivePromos().find(p => p.id === Number(id));
  if (!pr) return;
  if (getCartYerbaKg() < pr.minKg) {
    showToast(`Te faltan kilos de yerba para esta promo.`);
    return;
  }
  claimedPromoIds.add(pr.id);
  updateCartUI();
  showToast(`🎁 ¡Regalo reclamado: ${getCartProductTitle(pr.gift)}!`);
}

function unclaimPromo(id) {
  claimedPromoIds.delete(Number(id));
  updateCartUI();
}

function buildPromoGiftLinesHtml() {
  return getClaimedGiftLines().map(g => `
    <div class="cart-item cart-gift-item">
      <div class="cart-item-info">
        <h4 class="cart-item-title"><i class="fa-solid fa-gift"></i> ${g.qty > 1 ? g.qty + 'x ' : ''}${escapePromoHtml(g.title)}</h4>
        <span class="cart-item-price cart-gift-free">¡GRATIS!</span>
      </div>
      <button type="button" class="cart-gift-remove" onclick="unclaimPromo(${g.promo.id})" title="Quitar regalo">Quitar</button>
    </div>
  `).join('');
}

function buildPromoCardsHtml() {
  const kg = getCartYerbaKg();
  return getActivePromos()
    .filter(pr => !claimedPromoIds.has(pr.id))
    .map(pr => {
      const giftTitle = escapePromoHtml(getCartProductTitle(pr.gift));
      const qtyText = pr.giftQty > 1 ? `${pr.giftQty} ` : 'un ';
      const rawSrc = (pr.gift.images && pr.gift.images.length > 0) ? pr.gift.images[0] : (pr.gift.image || 'img/logo.webp');
      const imgSrc = escapePromoHtml(String(rawSrc).replace(/\.(jpg|jpeg|png)$/i, '.webp'));
      const progress = Math.min(100, Math.round((kg / pr.minKg) * 100));

      if (kg >= pr.minKg) {
        return `
          <div class="cart-upsell-card cart-promo-card cart-promo-ready">
            <div class="cart-upsell-badge"><i class="fa-solid fa-gift"></i> ¡Desbloqueaste un regalo!</div>
            <div class="cart-upsell-body">
              <img src="${imgSrc}" alt="${giftTitle}" class="cart-upsell-img" onerror="handleProductImgError(this);">
              <div class="cart-upsell-info">
                <p class="cart-upsell-text">Llevás ${formatKg(kg)} de yerba: te regalamos ${qtyText}<strong>${giftTitle}</strong>.</p>
                <button type="button" class="cart-upsell-btn cart-promo-claim-btn" onclick="claimPromo(${pr.id})">
                  <i class="fa-solid fa-hand-holding-heart"></i> Reclamar
                </button>
              </div>
            </div>
          </div>
        `;
      }

      const missing = pr.minKg - kg;
      return `
        <div class="cart-upsell-card cart-promo-card">
          <div class="cart-upsell-badge"><i class="fa-solid fa-gift"></i> Promo especial</div>
          <div class="cart-upsell-body">
            <img src="${imgSrc}" alt="${giftTitle}" class="cart-upsell-img" onerror="handleProductImgError(this);">
            <div class="cart-upsell-info">
              <p class="cart-upsell-text">Te faltan ${formatKg(missing)} de yerba: <strong>${buildMissingPackagesText(missing)}</strong> y llevate ${qtyText}<strong>${giftTitle}</strong> de regalo.</p>
              <div class="cart-promo-progress" aria-label="Progreso de la promo">
                <div class="cart-promo-progress-bar" style="width:${progress}%;"></div>
              </div>
              <span class="cart-promo-progress-text">${formatKg(kg)} de ${formatKg(pr.minKg)}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');
}

function updateCartUI() {
  const cartCount = document.getElementById('cart-count');
  const cartItemsContainer = document.getElementById('cart-items');
  const cartSubtotal = document.getElementById('cart-subtotal');
  const cartTotal = document.getElementById('cart-total');

  reconcileClaimedPromos();
  const giftQty = getClaimedGiftLines().reduce((sum, g) => sum + g.qty, 0);
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0) + giftQty;
  if (cartCount) cartCount.textContent = totalQty;

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const discountVal = subtotal * appliedDiscount;
  const grandTotal = subtotal - discountVal;

  if (cartSubtotal) cartSubtotal.textContent = `$${subtotal.toLocaleString('es-AR')}`;
  if (cartTotal) cartTotal.textContent = `$${grandTotal.toLocaleString('es-AR')}`;

  const discountContainer = document.getElementById('cart-discount-container');
  const discountLabel = document.getElementById('cart-discount-label');
  const discountAmount = document.getElementById('cart-discount-amount');

  if (appliedDiscount > 0 && subtotal > 0) {
    if (discountContainer) discountContainer.style.display = 'flex';
    if (discountLabel) discountLabel.textContent = `Descuento (-${Math.round(appliedDiscount * 100)}%)`;
    if (discountAmount) discountAmount.textContent = `-$${discountVal.toLocaleString('es-AR')}`;
  } else {
    if (discountContainer) discountContainer.style.display = 'none';
  }

  if (cartItemsContainer) {
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Tu carrito está vacío</div>';
    } else {
      const itemsHtml = cart.map(item => `
        <div class="cart-item">
          <div class="cart-item-info">
            <h4 class="cart-item-title" data-pdp-id="${item.id}" role="link" tabindex="0" title="Ver producto">${item.title}</h4>
            <span class="cart-item-price">$${(item.price * item.qty).toLocaleString('es-AR')}</span>
          </div>
          <div class="card-qty-pill" style="transform:scale(0.85);">
            <button class="qty-pill-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
            <span class="qty-pill-num">${item.qty}</span>
            <button class="qty-pill-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
          </div>
        </div>
      `).join('');

      const reposaProd = PRODUCTS.find(p => p.id === 16 || /reposa\s*mate/i.test(p.title || ''));
      const hasReposaInCart = reposaProd && cart.some(i => i.id === reposaProd.id);
      // Si el reposa mate es regalo de una promo activa, no lo ofrecemos pago
      const reposaIsPromoGift = reposaProd && getActivePromos().some(pr => Number(pr.gift.id) === Number(reposaProd.id));
      let upsellHtml = '';

      if (reposaProd && !hasReposaInCart && !reposaIsPromoGift && reposaProd.stockStatus !== 'sinstock') {
        const reposaPrice = (reposaProd.isSale && reposaProd.salePrice && reposaProd.salePrice > 0)
          ? reposaProd.salePrice
          : reposaProd.price;
        const rawSrc = (reposaProd.images && reposaProd.images.length > 0) ? reposaProd.images[0] : (reposaProd.image || 'img/Reposa mate portada.webp');
        const cleanSrc = typeof rawSrc === 'string' ? rawSrc.replace(/\.(jpg|jpeg|png)$/i, '.webp') : 'img/Reposa mate portada.webp';

        upsellHtml = `
          <div class="cart-upsell-card">
            <div class="cart-upsell-badge"><i class="fa-solid fa-wand-magic-sparkles"></i> Ideal para acompañar tu mate</div>
            <div class="cart-upsell-body">
              <img src="${cleanSrc}" alt="${reposaProd.title}" class="cart-upsell-img" onerror="handleProductImgError(this);">
              <div class="cart-upsell-info">
                <p class="cart-upsell-text">¿Querés agregar un <strong>${reposaProd.title}</strong> por <strong>$${reposaPrice.toLocaleString('es-AR')}</strong>?</p>
                <button type="button" class="cart-upsell-btn" onclick="addToCart(${reposaProd.id}, 1)">
                  <i class="fa-solid fa-plus"></i> Agregar
                </button>
              </div>
            </div>
          </div>
        `;
      }

      cartItemsContainer.innerHTML = itemsHtml + buildPromoGiftLinesHtml() + buildPromoCardsHtml() + upsellHtml;
    }
  }
}

function applyCoupon() {
  const couponInput = document.getElementById('coupon-code');
  if (!couponInput) return;
  const val = couponInput.value.trim().toUpperCase();

  if (!val) {
    showToast("Por favor, ingresá un código de descuento.");
    return;
  }

  const savedCoupons = localStorage.getItem('yerbazo_coupons');
  let coupons = DEFAULT_COUPONS;

  if (savedCoupons !== null) {
    try {
      const parsed = JSON.parse(savedCoupons);
      if (Array.isArray(parsed)) {
        coupons = parsed.filter(c => c && c.code && c.code !== '__EMPTY__');
      }
    } catch (e) {}
  }

  const found = coupons.find(c => c && c.code && c.code.toUpperCase() === val && c.active !== false);

  if (found) {
    appliedDiscount = (parseFloat(found.discount) || 0) / 100;
    showToast(`¡Cupón '${found.code}' aplicado! Descuento del ${found.discount}%`);
  } else {
    showToast("Código de descuento inválido o inactivo.");
  }
  updateCartUI();
}

function openCartDrawer() {
  var drawer = document.getElementById('cart-drawer');
  var backdrop = document.getElementById('cart-backdrop');
  if (drawer) drawer.classList.add('active');
  if (backdrop) backdrop.classList.add('active');
}

function closeCartDrawer() {
  var drawer = document.getElementById('cart-drawer');
  var backdrop = document.getElementById('cart-backdrop');
  if (drawer) drawer.classList.remove('active');
  if (backdrop) backdrop.classList.remove('active');
}

// CHECKOUT WITH CANCEL PRESERVATION
const YERBAZO_WHATSAPP_NUMBER = "5491134863026"; 

function handleCheckout() {
  if (cart.length === 0) {
    showToast("Tu carrito está vacío.");
    return;
  }

  const inputName = prompt("¡Gracias por elegir Yerbazo! Por favor ingresa tu Nombre y Apellido:");
  
  if (inputName === null) {
    showToast("Pedido cancelado. Los productos continúan en tu carrito.");
    return;
  }

  const clientName = inputName.trim() !== '' ? inputName.trim() : "Cliente";

  const inputDelivery = prompt("¿Tu pedido es con Retiro o Envío?\n\n1 - Retiro (Gratis en Devoto / UADE)\n2 - Envío (Gratis en Devoto, V. del Parque, V. Pueyrredón o Motomensajería)\n\n(Escribí 1, 2 o indicá tu preferencia):");

  if (inputDelivery === null) {
    showToast("Pedido cancelado. Los productos continúan en tu carrito.");
    return;
  }

  const rawDelivery = inputDelivery.trim();
  let deliveryMethod = "A coordinar";
  if (rawDelivery === '1') {
    deliveryMethod = "Retiro";
  } else if (rawDelivery === '2') {
    deliveryMethod = "Envío";
  } else if (rawDelivery !== '') {
    deliveryMethod = rawDelivery.charAt(0).toUpperCase() + rawDelivery.slice(1);
  }

  let orderMsg = `¡Hola Yerbazo! 👋 Quisiera realizar el siguiente pedido:\n\n`;
  orderMsg += `👤 *Nombre y Apellido:* ${clientName}\n`;
  orderMsg += `🛒 *DETALLE DEL PEDIDO:*\n`;

  cart.forEach(item => {
    orderMsg += `• ${item.qty}x ${item.title} - $${(item.price * item.qty).toLocaleString('es-AR')}\n`;
  });

  reconcileClaimedPromos();
  getClaimedGiftLines().forEach(g => {
    orderMsg += `• 🎁 ${g.qty}x ${g.title} - REGALO (${g.promo.name})\n`;
  });

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const discountVal = subtotal * appliedDiscount;
  const grandTotal = subtotal - discountVal;

  const couponInput = document.getElementById('coupon-code');
  const usedCoupon = couponInput ? couponInput.value.trim().toUpperCase() : '';

  if (appliedDiscount > 0) {
    orderMsg += `\n🏷️ *Código de Descuento Usado:* ${usedCoupon || 'Aplicado'} (-${Math.round(appliedDiscount * 100)}%)`;
    orderMsg += `\n💵 *Monto Ahorrado:* -$${discountVal.toLocaleString('es-AR')}`;
  } else {
    orderMsg += `\n🏷️ *Código de Descuento:* Ninguno`;
  }
  
  orderMsg += `\n💰 *PRECIO FINAL A PAGAR:* $${grandTotal.toLocaleString('es-AR')}\n`;
  orderMsg += `\n🚚 *Envío / Retiro:* ${deliveryMethod}`;
  orderMsg += `\n💳 *Alias:* yerbazo.ba`;

  const encodedText = encodeURIComponent(orderMsg);
  const waUrl = `https://wa.me/${YERBAZO_WHATSAPP_NUMBER}?text=${encodedText}`;

  const win = window.open(waUrl, '_blank');
  if (!win) {
    window.location.href = waUrl;
  }

  cart = [];
  appliedDiscount = 0;
  claimedPromoIds.clear();
  updateCartUI();
  closeCartDrawer();
}

// DYNAMIC DECISION TREE QUIZ ENGINE
let currentQuizQuestionId = null;
let quizHistory = [];
let currentQuizTree = null;

function getQuizTree() {
  const saved = localStorage.getItem('yerbazo_quiz_tree');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.questions && Array.isArray(parsed.questions) && parsed.questions.length > 0) {
        return parsed;
      }
    } catch (e) {}
  }
  return JSON.parse(JSON.stringify(DEFAULT_QUIZ_TREE));
}

function syncQuizData() {
  currentQuizTree = getQuizTree();
  quizHistory = [];
  renderQuizStep(currentQuizTree.startQuestionId || 'q1');
}

function renderQuizStep(questionId) {
  const container = document.getElementById('quiz-container');
  if (!container) return;

  if (!currentQuizTree) currentQuizTree = getQuizTree();
  const q = currentQuizTree.questions.find(item => item.id === questionId);

  if (!q) {
    container.innerHTML = `<p style="text-align:center; padding:20px;">Error al cargar la pregunta. <button class="btn btn-outline btn-sm" onclick="resetQuiz()">Reiniciar</button></p>`;
    return;
  }

  currentQuizQuestionId = q.id;
  const stepNumber = quizHistory.length + 1;

  container.innerHTML = `
    <div class="quiz-step active" style="animation: fadeIn 0.3s ease;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <span class="quiz-progress" style="margin-bottom:0;">Paso ${stepNumber}</span>
        ${quizHistory.length > 0 ? `
          <button type="button" class="quiz-back-btn" onclick="quizGoBack()">
            <i class="fa-solid fa-arrow-left"></i> Volver atrás
          </button>
        ` : ''}
      </div>
      <h3 class="quiz-question">${q.title}</h3>
      <div class="quiz-options">
        ${(q.options || []).map(opt => `
          <button type="button" class="quiz-opt-btn" onclick="selectQuizOption('${opt.id}')">
            <span>${opt.text}</span>
            <i class="fa-solid fa-chevron-right" style="font-size:0.85rem; opacity:0.5;"></i>
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

function selectQuizOption(optId) {
  if (!currentQuizTree) currentQuizTree = getQuizTree();
  const q = currentQuizTree.questions.find(item => item.id === currentQuizQuestionId);
  if (!q) return;

  const opt = q.options.find(item => item.id === optId);
  if (!opt) return;

  quizHistory.push(currentQuizQuestionId);

  if (opt.action === 'question' && opt.nextQuestionId) {
    renderQuizStep(opt.nextQuestionId);
  } else {
    renderQuizResult(opt);
  }
}

function quizGoBack() {
  if (quizHistory.length === 0) return;
  const prevId = quizHistory.pop();
  renderQuizStep(prevId);
}

function resetQuiz() {
  quizHistory = [];
  if (!currentQuizTree) currentQuizTree = getQuizTree();
  renderQuizStep(currentQuizTree.startQuestionId || 'q1');
}

function renderQuizResult(opt) {
  lastQuizResultOpt = opt;
  const container = document.getElementById('quiz-container');
  if (!container) return;

  let matchingProducts = [];
  if (Array.isArray(opt.productIds) && opt.productIds.length > 0) {
    matchingProducts = PRODUCTS.filter(p => opt.productIds.includes(p.id));
  }

  if (matchingProducts.length === 0 && opt.resultName) {
    const cleanName = opt.resultName.toLowerCase();
    matchingProducts = PRODUCTS.filter(p => p.title.toLowerCase().includes(cleanName) && !['yerberas', 'mates', 'bombillas', 'materas', 'accesorios'].includes(p.category));
  }

  if (matchingProducts.length === 0) {
    matchingProducts = PRODUCTS.slice(0, 1);
  }

  const matchedGroups = buildProductGroups(matchingProducts);
  const yerbaTitle = opt.resultName || (matchedGroups[0] ? matchedGroups[0].baseTitle : "Tu yerba ideal");
  const yerbaDesc = matchingProducts[0] ? (matchingProducts[0].fullDesc || matchingProducts[0].shortDesc || "") : "";

  container.innerHTML = `
    <div class="quiz-res-box" style="text-align:center; padding:32px 24px; background:var(--color-cream-light); border-radius:14px; border:1px solid var(--color-border); margin-top:10px; animation: fadeIn 0.35s ease;">
      <div style="display:flex; justify-content:flex-start; margin-bottom:12px;">
        <button type="button" class="quiz-back-btn" onclick="quizGoBack()">
          <i class="fa-solid fa-arrow-left"></i> Cambiar respuesta
        </button>
      </div>

      <span class="eyebrow" style="font-size:0.85rem; letter-spacing:1px; color:var(--color-secondary);">🏆 Tu Yerba Ideal</span>
      <h3 style="font-size:1.8rem; margin:10px 0; color:var(--color-primary); font-family:'Playfair Display', serif;">${yerbaTitle}</h3>
      <p style="font-size:0.95rem; max-width:560px; margin:0 auto 24px; color:var(--color-text-muted); line-height:1.5;">${yerbaDesc}</p>

      <div class="quiz-products-grid" style="display:flex; justify-content:center; flex-wrap:wrap; gap:20px;">
        ${matchedGroups.map(g => {
          const prod = getActiveVariantForGroup(g);
          const activeSize = getActiveSizeForGroup(g);
          const hasVariants = g.isYerba || g.isColorGroup;
          const slideIdx = Math.max(0, g.availableSizes.indexOf(activeSize));
          const isSale = prod.isSale && prod.salePrice && prod.salePrice > 0;
          const finalPrice = isSale ? prod.salePrice : prod.price;
          const isSinStock = prod.stockStatus === 'sinstock';
          const variantLabel = (g.variantMeta && g.variantMeta[activeSize]) ? g.variantMeta[activeSize].label : (activeSize === '500g' ? '500 g' : '1 kg');

          const pillsHtml = hasVariants
            ? buildVariantPillsHtml(g, activeSize, (vKey) => `selectQuizResultVariant('${g.groupKey}', '${vKey}')`, 'align-self:center; margin-bottom:10px;')
            : '';

          const quizSliderHtml = (hasVariants && g.availableSizes.length > 1) ? `
            <div class="product-img-slider-viewport" style="margin-bottom:10px;">
              <div class="product-img-slider-track" style="transform: translateX(-${slideIdx * 100}%);">
                ${g.availableSizes.map(sKey => `
                  <div class="product-img-slide" style="padding:0;">
                    <img src="${g.variants[sKey].image || 'img/logo.webp'}" alt="${g.baseTitle}" onerror="this.src='img/logo.webp'" style="margin-bottom:0;">
                  </div>
                `).join('')}
              </div>
            </div>
          ` : `<img src="${prod.image || 'img/logo.webp'}" alt="${g.baseTitle}" onerror="this.src='img/logo.webp'">`;

          return `
            <div class="quiz-product-card" data-group-key="${g.groupKey}" style="min-width:250px; max-width:300px; overflow:hidden;">
              ${pillsHtml}
              ${quizSliderHtml}
              <h4 style="font-weight:700; font-size:1.05rem; margin-bottom:6px;">${g.baseTitle}</h4>
              <div class="price quiz-card-price-slot" style="margin-bottom:14px;">
                ${isSale ? `<span style="font-size:0.85rem; text-decoration:line-through; color:#888; margin-right:6px;">$${prod.price.toLocaleString('es-AR')}</span>` : ''}
                <span style="color:${isSale ? '#d32f2f' : 'var(--color-primary)'};">$${finalPrice.toLocaleString('es-AR')}</span>
              </div>
              <div class="quiz-card-action-slot" style="width:100%;">
                ${isSinStock ? `
                  <button type="button" class="btn btn-dark btn-sm" disabled style="width:100%; opacity:0.6; cursor:not-allowed;">Sin stock</button>
                ` : `
                  <button type="button" class="btn btn-dark btn-sm" style="width:100%;" onclick="addToCart(${prod.id}, 1)">
                    <i class="fa-solid fa-cart-plus" style="margin-right:6px;"></i>Añadir${hasVariants ? ` (${variantLabel})` : ''}
                  </button>
                `}
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap; margin-top:20px;">
        <button type="button" class="btn btn-outline btn-sm" onclick="resetQuiz()">
          <i class="fa-solid fa-rotate-left" style="margin-right:6px;"></i>Hacer el test de nuevo
        </button>
        <button type="button" class="btn btn-dark btn-sm" onclick="const el = document.getElementById('products') || document.getElementById('catalog'); if(el) el.scrollIntoView({behavior:'smooth'});">
          <i class="fa-solid fa-store" style="margin-right:6px;"></i>Ver todo el catálogo
        </button>
      </div>
    </div>
  `;
}

// MODAL VIEW FOR PRODUCTS
let modalGalleryIdx = 0;
let modalGalleryImages = [];

function openProductModal(id, slideInFromDir = 0) {
  const p = PRODUCTS.find(item => item.id === id);
  if (!p) return;

  const modalBody = document.getElementById('product-modal-body');
  if (!modalBody) return;

  const allGroups = buildProductGroups(PRODUCTS);
  const gKey = getProductGroupKey(p);
  const grp = allGroups.find(item => item.groupKey === gKey);
  const activeSize = getVariantSizeKey(p);
  const hasVariants = grp && (grp.isYerba || grp.isColorGroup);

  modalGalleryImages = p.images && Array.isArray(p.images) && p.images.length > 0
    ? p.images
    : (p.image ? [p.image] : ['img/logo.webp']);
  modalGalleryIdx = 0;

  const hasMultiple = modalGalleryImages.length > 1;
  const isSaleActive = p.isSale && p.salePrice && p.salePrice > 0;

  const modalPriceHtml = isSaleActive ? `
    <div style="display:flex; align-items:baseline; gap:10px; margin-bottom:20px;">
      <span style="font-size:1.15rem; text-decoration:line-through; color:#888888; font-family:var(--font-heading);">$${p.price.toLocaleString('es-AR')}</span>
      <span style="font-size:1.7rem; font-weight:800; color:#d32f2f; font-family:var(--font-heading);">$${p.salePrice.toLocaleString('es-AR')}</span>
      <span style="background:#e68628; color:#ffffff; font-size:0.72rem; font-weight:800; padding:3px 8px; border-radius:4px; text-transform:uppercase;">¡OFERTA!</span>
    </div>
  ` : `
    <div style="font-size:1.5rem; font-weight:700; color:var(--color-primary); margin-bottom:20px;">$${p.price.toLocaleString('es-AR')}</div>
  `;

  const isSinStock = p.stockStatus === 'sinstock';
  const variantLabel = hasVariants && grp.variantMeta && grp.variantMeta[activeSize]
    ? grp.variantMeta[activeSize].label
    : (activeSize === '500g' ? '500 g' : (p.color || ''));
  const sizeSuffix = hasVariants && variantLabel ? ` (${variantLabel})` : '';

  const modalBtnHtml = isSinStock ? `
    <button class="btn btn-dark disabled" disabled style="width:100%; background:#777777; cursor:not-allowed; opacity:0.85;">Sin Stock</button>
  ` : `
    <button class="btn btn-dark" style="width:100%;" onclick="addToCart(${p.id}, 1); closeProductModal();">Añadir al Carrito${sizeSuffix}</button>
  `;

  const modalSizePillsHtml = hasVariants ? `
    <div style="margin-bottom:14px;">
      <span style="display:block; font-size:0.75rem; font-weight:600; text-transform:uppercase; letter-spacing:0.06em; color:var(--color-text-muted); margin-bottom:6px;">${grp.isColorGroup ? 'Seleccionar color:' : 'Seleccionar formato:'}</span>
      ${buildVariantPillsHtml(grp, activeSize, (vKey, v) => `selectModalVariant('${grp.groupKey}', '${vKey}', ${v.id})`, 'margin-bottom:0;')}
    </div>
  ` : `<span class="eyebrow">${p.badge || p.weight || ''}</span>`;

  const galleryNavHtml = hasMultiple ? `
    <button onclick="modalGalleryPrev()" style="position:absolute; left:8px; top:50%; transform:translateY(-50%); background:rgba(255,255,255,0.85); border:none; border-radius:50%; width:34px; height:34px; cursor:pointer; font-size:1rem; color:var(--color-primary); box-shadow:0 2px 8px rgba(0,0,0,0.15); display:flex; align-items:center; justify-content:center; transition:all 0.2s;">
      <i class="fa-solid fa-chevron-left"></i>
    </button>
    <button onclick="modalGalleryNext()" style="position:absolute; right:8px; top:50%; transform:translateY(-50%); background:rgba(255,255,255,0.85); border:none; border-radius:50%; width:34px; height:34px; cursor:pointer; font-size:1rem; color:var(--color-primary); box-shadow:0 2px 8px rgba(0,0,0,0.15); display:flex; align-items:center; justify-content:center; transition:all 0.2s;">
      <i class="fa-solid fa-chevron-right"></i>
    </button>
  ` : '';

  const dotsHtml = hasMultiple ? `
    <div id="modal-gallery-dots" style="display:flex; justify-content:center; gap:6px; margin-top:10px;">
      ${modalGalleryImages.map((_, i) => `
        <span onclick="modalGalleryGoTo(${i})" style="width:${i === 0 ? '20px' : '8px'}; height:8px; border-radius:4px; background:${i === 0 ? 'var(--color-primary)' : '#ccc'}; cursor:pointer; transition:all 0.3s;"></span>
      `).join('')}
    </div>
  ` : '';

  const modalTitle = hasVariants ? grp.baseTitle : p.title;
  const initialImgStyle = slideInFromDir !== 0
    ? `max-height:280px; object-fit:contain; transform:translateX(${slideInFromDir * 45}px); opacity:0; transition:transform 0.26s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.26s ease;`
    : `max-height:280px; object-fit:contain; transition:opacity 0.3s, transform 0.3s;`;

  modalBody.innerHTML = `
    <div class="product-modal-grid" style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:20px; align-items:center;">
      <div>
        <div id="modal-gallery-container" style="position:relative; text-align:center; background:var(--color-cream-light); padding:16px; border-radius:12px; overflow:hidden;">
          <img id="modal-gallery-img" src="${modalGalleryImages[0]}" alt="${modalTitle}" class="product-real-img" style="${initialImgStyle}" onerror="this.onerror=null; this.src='img/logo.webp';">
          ${galleryNavHtml}
        </div>
        ${dotsHtml}
      </div>
      <div>
        ${modalSizePillsHtml}
        <h2 style="font-size:1.6rem; color:var(--color-primary); margin:4px 0 8px 0; font-family:var(--font-heading);">${modalTitle}</h2>
        <p style="color:var(--color-text-muted); font-size:0.92rem; line-height:1.45; margin-bottom:15px;">${p.fullDesc || p.shortDesc}</p>
        ${modalPriceHtml}
        ${modalBtnHtml}
        <button class="btn btn-outline" style="width:100%; margin-top:8px; border-color:#ccc; color:#666;" onclick="closeProductModal()">Volver a la Tienda</button>
      </div>
    </div>
  `;

  if (slideInFromDir !== 0) {
    requestAnimationFrame(() => {
      const mImg = document.getElementById('modal-gallery-img');
      if (mImg) {
        mImg.style.transform = 'translateX(0)';
        mImg.style.opacity = '1';
      }
    });
  }

  const modal = document.getElementById('product-modal');
  const backdrop = document.getElementById('modal-backdrop');

  if (modal) {
    modal.style.display = 'block';
    modal.classList.add('active');
  }
  if (backdrop) {
    backdrop.style.display = 'flex';
    backdrop.classList.add('active');
  }
  document.body.style.overflow = 'hidden';

  setupGalleryTouchEvents();
}

// Touch swipe handling for modal gallery on mobile
let touchStartX = 0;
let touchStartY = 0;

function setupGalleryTouchEvents() {
  const container = document.getElementById('modal-gallery-container');
  if (!container || !modalGalleryImages || modalGalleryImages.length <= 1) return;

  container.style.touchAction = 'pan-y';
  container.style.userSelect = 'none';

  container.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
  }, { passive: true });

  container.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].screenX;
    const touchEndY = e.changedTouches[0].screenY;
    const diffX = touchEndX - touchStartX;
    const diffY = touchEndY - touchStartY;

    // Minimum swipe threshold 30px, and horizontal gesture dominates vertical
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 30) {
      if (diffX < 0) {
        modalGalleryNext();
      } else {
        modalGalleryPrev();
      }
    }
  }, { passive: true });
}

function modalGalleryNext() {
  modalGalleryIdx = (modalGalleryIdx + 1) % modalGalleryImages.length;
  updateModalGallery();
}

function modalGalleryPrev() {
  modalGalleryIdx = (modalGalleryIdx - 1 + modalGalleryImages.length) % modalGalleryImages.length;
  updateModalGallery();
}

function modalGalleryGoTo(idx) {
  modalGalleryIdx = idx;
  updateModalGallery();
}

function updateModalGallery() {
  const img = document.getElementById('modal-gallery-img');
  if (img) {
    img.style.opacity = '0';
    setTimeout(() => {
      img.src = modalGalleryImages[modalGalleryIdx];
      img.style.opacity = '1';
    }, 150);
  }

  const dotsContainer = document.getElementById('modal-gallery-dots');
  if (dotsContainer) {
    const dots = dotsContainer.querySelectorAll('span');
    dots.forEach((dot, i) => {
      dot.style.background = i === modalGalleryIdx ? 'var(--color-primary)' : '#ccc';
      dot.style.width = i === modalGalleryIdx ? '20px' : '8px';
    });
  }
}

function closeProductModal() {
  const modal = document.getElementById('product-modal');
  const backdrop = document.getElementById('modal-backdrop');

  if (modal) {
    modal.style.display = 'none';
    modal.classList.remove('active');
  }
  if (backdrop) {
    backdrop.style.display = 'none';
    backdrop.classList.remove('active');
  }
  document.body.style.overflow = '';
}

// EVENT LISTENERS
function setupEventListeners() {
  const cartBtn = document.getElementById('cart-toggle-btn');
  if (cartBtn) cartBtn.addEventListener('click', openCartDrawer);

  const closeCartBtn = document.getElementById('close-cart');
  if (closeCartBtn) closeCartBtn.addEventListener('click', closeCartDrawer);

  const cartBackdrop = document.getElementById('cart-backdrop');
  if (cartBackdrop) cartBackdrop.addEventListener('click', closeCartDrawer);

  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) checkoutBtn.addEventListener('click', handleCheckout);

  const modalBackdrop = document.getElementById('modal-backdrop');
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeProductModal);

  const filterBtns = document.querySelectorAll('.tab-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => b.classList.remove('active'));
      const targetBtn = e.target.closest('.tab-btn') || e.target;
      targetBtn.classList.add('active');
      currentFilter = targetBtn.getAttribute('data-filter');
      Object.keys(selectedSizeByGroup).forEach(k => delete selectedSizeByGroup[k]);
      renderProducts();
    });
  });

  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      renderProducts();
    });
  }

  const searchInput = document.getElementById('search-input');
  const clearSearchBtn = document.getElementById('clear-search');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      if (clearSearchBtn) {
        clearSearchBtn.style.display = e.target.value.trim() !== '' ? 'block' : 'none';
      }
      renderProducts();
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
        clearSearchBtn.style.display = 'none';
        renderProducts();
      }
    });
  }

  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  // DYNAMIC HEADER NAVIGATION (CLICK & SCROLLSPY WITH HEADER OFFSET)
  const navItems = document.querySelectorAll('.nav-item');

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      const targetSec = document.querySelector(href);
      if (targetSec) {
        e.preventDefault();
        navItems.forEach(l => l.classList.remove('active'));
        const matchedNavItem = document.querySelector(`.nav-item[href="${href}"]`);
        if (matchedNavItem) matchedNavItem.classList.add('active');
        if (navMenu) navMenu.classList.remove('active');

        const header = document.querySelector('.header');
        const headerHeight = header ? header.offsetHeight + 15 : 130;
        const elementPosition = targetSec.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = Math.max(0, elementPosition - headerHeight);

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        if (history.pushState) {
          history.pushState(null, null, href);
        } else {
          window.location.hash = href;
        }
      }
    });
  });

  const sections = document.querySelectorAll('section[id]');
  if (!('IntersectionObserver' in window)) return; // navegadores muy viejos: sin resaltado del menú
  const scrollSpyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navItems.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            navItems.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
          }
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(sec => scrollSpyObserver.observe(sec));
}

function handleInitialHashNavigation() {
  const hash = window.location.hash;
  if (!hash || hash === '#') return;

  const targetSec = document.querySelector(hash);
  if (!targetSec) return;

  const scrollToHash = () => {
    const header = document.querySelector('.header');
    const headerHeight = header ? header.offsetHeight + 15 : 130;
    const elementPosition = targetSec.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = Math.max(0, elementPosition - headerHeight);

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  };

  requestAnimationFrame(scrollToHash);
  setTimeout(scrollToHash, 200);
  setTimeout(scrollToHash, 600);
  setTimeout(scrollToHash, 1200);
}

// SCROLL REVEAL OBSERVER
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { reveals.forEach(el => el.classList.add('active')); return; }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.05 });

  reveals.forEach(el => observer.observe(el));

  setTimeout(() => {
    reveals.forEach(el => el.classList.add('active'));
  }, 300);
}

function showToast(msg) {
  let toastWrapper = document.querySelector('.toast-wrapper');
  if (!toastWrapper) {
    toastWrapper = document.createElement('div');
    toastWrapper.className = 'toast-wrapper';
    document.body.appendChild(toastWrapper);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  toastWrapper.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// Arranque (al final del archivo para que todas las constantes ya existan)
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', yerbazoStartApp);
} else {
  yerbazoStartApp();
}
