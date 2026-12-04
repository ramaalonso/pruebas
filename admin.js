// YERBAZO ADMIN DASHBOARD ENGINE

// VERSIÓN DE PRUEBAS: fuera de yerbazo.com.ar el panel nunca escribe en Firebase
const YERBAZO_PRUEBAS = !/^(www\.)?yerbazo\.com\.ar$/.test(window.location.hostname);
let adminProducts = [];
// Categorías que no son yerba y la etiqueta que se muestra en la tarjeta
const ADMIN_CAT_LABEL = { yerberas: 'Yerbera', mates: 'Mate', bombillas: 'Bombilla' };
function adminCatWeight(cat) { return ADMIN_CAT_LABEL[cat] || 'Accesorios'; }
function adminNonYerbaCat(cat) { return (cat in ADMIN_CAT_LABEL) ? cat : 'accesorios'; }
let adminCoupons = [];
let adminQuizQuestions = [];
let adminQuizTree = null;
let adminPromos = [];

const YERBA_VARIETIES = [
  { name: "Verdecita con palo", productIds: [19], label: "Verdecita con palo (1kg)" },
  { name: "ReiVerde Padrón Argentino", productIds: [22, 21], label: "ReiVerde Padrón Argentino (1kg + 500g)" },
  { name: "Canarias Tradicional", productIds: [3, 4], label: "Canarias Tradicional (1kg + 500g)" },
  { name: "Canarias Edición Especial", productIds: [7, 8], label: "Canarias Edición Especial (1kg + 500g)" },
  { name: "Pindaré", productIds: [13, 14], label: "Pindaré (1kg + 500g)" },
  { name: "Canarias Té Verde y Jengibre", productIds: [23], label: "Canarias Té Verde y Jengibre (1kg)" },
  { name: "Baldo", productIds: [1, 2], label: "Baldo (1kg + 500g)" },
  { name: "ReiVerde Premium", productIds: [9, 10], label: "ReiVerde Premium (1kg + 500g)" },
  { name: "Verdecita", productIds: [11, 12], label: "Verdecita (1kg + 500g)" },
  { name: "Canarias Serena", productIds: [5, 6], label: "Canarias Serena (1kg + 500g)" }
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

const DEFAULT_QUIZ_QUESTIONS = [
  {
    id: 1,
    title: "¿Qué tan fuerte te gusta el mate?",
    optA: "Bien fuerte y que rinda mucho.",
    optB: "Equilibrado, ni muy fuerte ni muy suave.",
    optC: "Suave y liviano.",
    prodA: 3,
    prodB: 1,
    prodC: 11
  },
  {
    id: 2,
    title: "¿Cómo se lleva tu estómago con la yerba?",
    optA: "De fierro, tomo cualquiera sin drama.",
    optB: "Normal, pero busco buena calidad para asegurar.",
    optC: "Sensible, necesito algo que dé cero acidez.",
    prodA: 3,
    prodB: 1,
    prodC: 5
  },
  {
    id: 3,
    title: "¿Qué estilo preferís en el paquete?",
    optA: "Clásica (100% pura yerba, sin agregados).",
    optB: "Con hierbas (Yuyos naturales para relajar).",
    optC: "Premium (Hojas seleccionadas, sabor más refinado).",
    prodA: 3,
    prodB: 5,
    prodC: 7
  }
];

const DEFAULT_QUIZ_RULES = {
  "1A,2A,3A": 3, "1A,2A,3B": 5, "1A,2A,3C": 7,
  "1A,2B,3A": 3, "1A,2B,3B": 5, "1A,2B,3C": 7,
  "1A,2C,3A": 13, "1A,2C,3B": 5, "1A,2C,3C": 5,
  "1B,2A,3A": 1, "1B,2A,3B": 5, "1B,2A,3C": 9,
  "1B,2B,3A": 1, "1B,2B,3B": 5, "1B,2B,3C": 9,
  "1B,2C,3A": 13, "1B,2C,3B": 5, "1B,2C,3C": 5,
  "1C,2A,3A": 11, "1C,2A,3B": 5, "1C,2A,3C": 5,
  "1C,2B,3A": 13, "1C,2B,3B": 5, "1C,2B,3C": 5,
  "1C,2C,3A": 13, "1C,2C,3B": 5, "1C,2C,3C": 5
};

// AUTHENTICATION LOGIC (Firebase Authentication, email + password)
// The web API key is public by design: security comes from the Realtime Database rules,
// which only let the signed-in admin user write.
const FIREBASE_WEB_API_KEY = "AIzaSyB_FFiHVL2rwnvhcZ-LBE3H4OpucEUTgOo";
const ADMIN_REFRESH_KEY = 'yerbazo_admin_refresh_token';
let adminIdToken = null;
let adminIdTokenExpiresAt = 0;

async function firebaseSignIn(email, password) {
  const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${FIREBASE_WEB_API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, returnSecureToken: true })
  });
  const data = await res.json();
  if (!res.ok) {
    const code = data && data.error && data.error.message ? data.error.message : 'ERROR';
    throw new Error(code);
  }
  adminIdToken = data.idToken;
  adminIdTokenExpiresAt = Date.now() + (parseInt(data.expiresIn, 10) || 3600) * 1000;
  localStorage.setItem(ADMIN_REFRESH_KEY, data.refreshToken);
  return data;
}

// Returns a valid ID token (refreshing it when it's about to expire), or null if not signed in
async function getAdminIdToken() {
  if (adminIdToken && Date.now() < adminIdTokenExpiresAt - 60000) return adminIdToken;
  const refreshToken = localStorage.getItem(ADMIN_REFRESH_KEY);
  if (!refreshToken) return null;
  try {
    const res = await fetch(`https://securetoken.googleapis.com/v1/token?key=${FIREBASE_WEB_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(refreshToken)}`
    });
    const data = await res.json();
    if (!res.ok || !data.id_token) {
      localStorage.removeItem(ADMIN_REFRESH_KEY);
      return null;
    }
    adminIdToken = data.id_token;
    adminIdTokenExpiresAt = Date.now() + (parseInt(data.expires_in, 10) || 3600) * 1000;
    if (data.refresh_token) localStorage.setItem(ADMIN_REFRESH_KEY, data.refresh_token);
    return adminIdToken;
  } catch (e) {
    return null;
  }
}

function describeLoginError(code) {
  if (/INVALID_LOGIN_CREDENTIALS|INVALID_PASSWORD|EMAIL_NOT_FOUND|INVALID_EMAIL/.test(code)) return 'Email o contraseña incorrectos.';
  if (/TOO_MANY_ATTEMPTS/.test(code)) return 'Demasiados intentos. Esperá unos minutos y probá de nuevo.';
  if (/USER_DISABLED/.test(code)) return 'Este usuario está deshabilitado en Firebase.';
  return 'No se pudo iniciar sesión. Revisá tu conexión e intentá de nuevo.';
}

document.addEventListener('DOMContentLoaded', async () => {
  checkAdminAuth();
  await loadAdminCloudData();
  loadAdminProducts();
  loadAdminCoupons();
  loadAdminPromos();
  loadAdminQuizQuestions();

  // Close modals when clicking outside
  ['add-prod-modal', 'add-coupon-modal'].forEach(modalId => {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
      });
    }
  });
});

function sanitizeAdminProducts(prods) {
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

function sanitizeAdminCoupons(couponsList) {
  if (!Array.isArray(couponsList)) return [];
  return couponsList
    .filter(c => c && typeof c === 'object' && c.code && c.code !== '__EMPTY__')
    .map((c, idx) => ({
      id: (c.id !== undefined && c.id !== null && !isNaN(Number(c.id))) ? Number(c.id) : (Date.now() + idx),
      code: String(c.code).trim().toUpperCase(),
      discount: Math.min(100, Math.max(1, parseFloat(c.discount) || 10)),
      active: c.active !== false
    }));
}

async function loadAdminCloudData() {
  try {
    const res = await fetch(CLOUD_DB_URL);
    if (!res.ok) {
      if (res.status === 401 || res.status === 403) {
        console.warn("Firebase Realtime Database: Permiso denegado (las reglas de prueba de 30 días han expirado en Firebase Console).");
      }
      return;
    }
    const data = await res.json();
    adminCloudLastUpdated = (data && data.lastUpdated) || null;
    adminCloudLoaded = true;
    if (!data) return;

    const isLocalEdited = (YERBAZO_PRUEBAS || (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")) && localStorage.getItem("yerbazo_local_edited") === "true";
    if (!isLocalEdited && data.products && Array.isArray(data.products)) {
      const sanitized = sanitizeAdminProducts(data.products);
      localStorage.setItem('yerbazo_products', JSON.stringify(sanitized));
    }
    if (data.coupons && Array.isArray(data.coupons)) {
      const sanitizedCoupons = sanitizeAdminCoupons(data.coupons);
      localStorage.setItem('yerbazo_coupons', JSON.stringify(sanitizedCoupons));
      adminCoupons = sanitizedCoupons;
    } else if (data.lastUpdated && (!data.coupons || data.coupons === null)) {
      localStorage.setItem('yerbazo_coupons', JSON.stringify([]));
      adminCoupons = [];
    }
    if (isLocalEdited) {
      // localhost con cambios locales: mantener las promos de prueba
    } else if (data.promos && Array.isArray(data.promos)) {
      const sanitizedPromos = sanitizeAdminPromos(data.promos);
      localStorage.setItem('yerbazo_promos', JSON.stringify(sanitizedPromos));
      adminPromos = sanitizedPromos;
    } else if (data.lastUpdated) {
      localStorage.setItem('yerbazo_promos', JSON.stringify([]));
      adminPromos = [];
    }
    if (data.quizQuestions && Array.isArray(data.quizQuestions)) {
      localStorage.setItem('yerbazo_quiz_questions', JSON.stringify(data.quizQuestions));
    }
    if (data.quizRules) {
      localStorage.setItem('yerbazo_quiz_rules', JSON.stringify(data.quizRules));
    }
    if (data.quizTree && data.quizTree.questions && Array.isArray(data.quizTree.questions)) {
      localStorage.setItem('yerbazo_quiz_tree', JSON.stringify(data.quizTree));
      adminQuizTree = data.quizTree;
    }
  } catch (e) {
    console.log("Offline mode - using local storage data");
  }
}

async function checkAdminAuth() {
  const overlay = document.getElementById('admin-login-overlay');
  // PRUEBAS: no se pide la contraseña real (el panel de pruebas nunca guarda en Firebase)
  if (YERBAZO_PRUEBAS) { if (overlay) overlay.style.display = 'none'; return; }
  // Show the login while we check; hide it only if a stored session is still valid
  if (overlay) overlay.style.display = 'flex';
  const token = await getAdminIdToken();
  if (overlay) overlay.style.display = token ? 'none' : 'flex';
}

async function handleAdminLogin(e) {
  e.preventDefault();
  const email = (document.getElementById('admin-email-input')?.value || '').trim();
  const password = document.getElementById('admin-password-input')?.value || '';
  const errorBox = document.getElementById('admin-login-error');
  const submitBtn = e.target.querySelector('button[type="submit"]');
  if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Ingresando…'; }

  try {
    await firebaseSignIn(email, password);
    if (errorBox) errorBox.style.display = 'none';
    const overlay = document.getElementById('admin-login-overlay');
    if (overlay) overlay.style.display = 'none';
    const passEl = document.getElementById('admin-password-input');
    if (passEl) passEl.value = '';
    showToast("¡Sesión iniciada con éxito!");
  } catch (err) {
    if (errorBox) {
      errorBox.textContent = describeLoginError(String(err && err.message));
      errorBox.style.display = 'block';
    }
  } finally {
    if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = 'Iniciar Sesión'; }
  }
}

function handleAdminLogout() {
  localStorage.removeItem(ADMIN_REFRESH_KEY);
  sessionStorage.removeItem('yerbazo_admin_logged_in');
  adminIdToken = null;
  adminIdTokenExpiresAt = 0;
  const overlay = document.getElementById('admin-login-overlay');
  if (overlay) overlay.style.display = 'flex';
  showToast("Sesión cerrada.");
}

// PRODUCTS MANAGEMENT (UNIFIED YERBAS 1KG / 500G + COLOR VARIANTS FOR YERBERAS & ACCESORIOS)
function normalizeAdminSlug(str) {
  return String(str || '')
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
}

const ADMIN_COLOR_HEX_MAP = [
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

function guessAdminColorHex(colorName) {
  const txt = String(colorName || '').trim();
  for (const [rx, hex] of ADMIN_COLOR_HEX_MAP) {
    if (rx.test(txt)) return hex;
  }
  return '#0f4b25';
}

function isAdminYerbaProduct(p) {
  if (!p) return false;
  if (['yerberas', 'mates', 'bombillas', 'accesorios', 'otros'].includes(p.category)) return false;
  return p.category === 'yerbas' || p.category === '1kg' || p.category === '500g' || /\b(1\s*kg|500\s*g)\b/i.test(p.title || '');
}

function isAdminColorProduct(p) {
  return Boolean(p && !isAdminYerbaProduct(p) && p.color && String(p.color).trim() !== '');
}

function getAdminBaseTitle(p) {
  if (!p || !p.title) return '';
  if (isAdminYerbaProduct(p)) {
    return p.title.replace(/\s*\b(1\s*kg|500\s*g)\b\s*/gi, '').trim();
  }
  if (isAdminColorProduct(p)) {
    if (p.baseTitle && String(p.baseTitle).trim() !== '') return String(p.baseTitle).trim();
    const escColor = String(p.color).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return p.title.replace(new RegExp(`\\s*\\(${escColor}\\)\\s*$`, 'i'), '').trim();
  }
  return p.title.trim();
}

function getAdminVariantSizeKey(p) {
  if (isAdminYerbaProduct(p)) {
    if (p.category === '500g' || /\b500\s*g\b/i.test(p.title || '') || p.weight === '500 g') return '500g';
    return '1kg';
  }
  if (isAdminColorProduct(p)) {
    return 'col_' + (normalizeAdminSlug(p.color) || p.id);
  }
  return 'single';
}

function getAdminGroupKey(p) {
  if (isAdminYerbaProduct(p)) {
    return 'yerba_' + normalizeAdminSlug(getAdminBaseTitle(p));
  }
  if (isAdminColorProduct(p)) {
    if (p.colorGroup && String(p.colorGroup).trim() !== '') return String(p.colorGroup).trim();
    return 'color_' + normalizeAdminSlug(p.category || 'prod') + '_' + normalizeAdminSlug(getAdminBaseTitle(p));
  }
  return 'single_' + p.id;
}

function buildAdminProductGroups(productsList) {
  const groups = [];
  const map = new Map();

  (productsList || []).forEach(p => {
    const key = getAdminGroupKey(p);
    if (!isAdminYerbaProduct(p) && !isAdminColorProduct(p)) {
      groups.push({
        groupKey: key,
        isYerba: false,
        isColorGroup: false,
        category: p.category === 'otros' ? 'accesorios' : p.category,
        baseTitle: p.title,
        shortDesc: p.shortDesc || p.fullDesc || '',
        variants: { single: p },
        colorKeys: [],
        activeVersions: 'single'
      });
      return;
    }

    const vKey = getAdminVariantSizeKey(p);
    if (!map.has(key)) {
      const grp = {
        groupKey: key,
        isYerba: isAdminYerbaProduct(p),
        isColorGroup: isAdminColorProduct(p),
        category: isAdminYerbaProduct(p) ? 'yerbas' : (p.category === 'otros' ? 'accesorios' : p.category),
        baseTitle: getAdminBaseTitle(p),
        shortDesc: p.shortDesc || p.fullDesc || '',
        variants: {},
        colorKeys: [],
        activeVersions: isAdminYerbaProduct(p) ? '1kg' : 'colors'
      };
      map.set(key, grp);
      groups.push(grp);
    }

    const grp = map.get(key);
    grp.variants[vKey] = p;
    if (grp.isColorGroup && !grp.colorKeys.includes(vKey)) {
      grp.colorKeys.push(vKey);
    }
    if (!grp.shortDesc && (p.shortDesc || p.fullDesc)) {
      grp.shortDesc = p.shortDesc || p.fullDesc;
    }
  });

  groups.forEach(g => {
    if (g.isYerba) {
      const has1kg = Boolean(g.variants['1kg']);
      const has500g = Boolean(g.variants['500g']);
      if (has1kg && has500g) g.activeVersions = 'both';
      else if (has500g) g.activeVersions = '500g';
      else g.activeVersions = '1kg';
    }
  });

  return groups;
}

function loadAdminProducts() {
  const saved = localStorage.getItem('yerbazo_products');
  if (saved) {
    try {
      adminProducts = sanitizeAdminProducts(JSON.parse(saved));
      localStorage.setItem('yerbazo_products', JSON.stringify(adminProducts));
    } catch (e) {
      adminProducts = sanitizeAdminProducts(DEFAULT_PRODUCTS);
    }
  } else {
    adminProducts = sanitizeAdminProducts(DEFAULT_PRODUCTS);
  }
  renderAdminProductsTable();
}

let currentAdminCategoryFilter = 'all';

function filterAdminProducts(cat) {
  currentAdminCategoryFilter = cat;
  document.querySelectorAll('.admin-cat-btn').forEach(btn => btn.classList.remove('active'));
  const activeBtn = document.getElementById(`admin-cat-${cat}`);
  if (activeBtn) activeBtn.classList.add('active');
  // Ya no se vuelve a dibujar la tabla: se ocultan filas (así no se pierde lo que estabas editando)
  applyAdminProductFilters();
}

function handleTableVersionChange(groupKey, val) {
  const row = document.querySelector(`tr[data-group-key="${groupKey}"]`);
  if (!row) return;
  const show1kg = (val === 'both' || val === '1kg');
  const show500g = (val === 'both' || val === '500g');

  row.querySelectorAll('.subrow-1kg').forEach(el => {
    el.style.display = show1kg ? 'flex' : 'none';
  });
  row.querySelectorAll('.subrow-500g').forEach(el => {
    el.style.display = show500g ? 'flex' : 'none';
  });
}

function handleTableCategoryChange(groupKey, newCat) {
  const row = document.querySelector(`tr[data-group-key="${groupKey}"]`);
  if (!row) return;
  const verSel = document.getElementById(`versions-${groupKey}`);
  if (newCat === 'yerbas') {
    if (verSel) {
      verSel.style.display = 'block';
      handleTableVersionChange(groupKey, verSel.value);
    }
  } else {
    if (verSel) verSel.style.display = 'none';
    row.querySelectorAll('.subrow-1kg').forEach(el => el.style.display = 'flex');
    row.querySelectorAll('.subrow-500g').forEach(el => el.style.display = 'none');
  }
}

function renderAdminProductsTable() {
  const tbody = document.getElementById('admin-products-table-body');
  if (!tbody) return;

  const allGroups = buildAdminProductGroups(adminProducts);

  // Se dibujan TODOS los productos; la categoría y la búsqueda solo muestran u ocultan filas
  const filtered = allGroups;
  adminGroupsByKey = {};
  allGroups.forEach(g => { adminGroupsByKey[g.groupKey] = g; });

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="9" style="text-align:center; padding:30px; color:var(--color-text-muted);">
          Todavía no hay productos. Hacé clic en <strong>"+ Agregar Producto"</strong> para añadir uno.
        </td>
      </tr>
    `;
    applyAdminProductFilters();
    return;
  }

  tbody.innerHTML = filtered.map(g => {
    const globalGroupIdx = allGroups.findIndex(item => item.groupKey === g.groupKey);
    const isFirst = globalGroupIdx === 0;
    const isLast = globalGroupIdx === allGroups.length - 1;

    if (!g.isYerba && !g.isColorGroup) {
      const p = g.variants.single;
      const imgSrc = (p.images && p.images.length > 0 ? p.images[0] : p.image) || 'img/logo.webp';
      return `
      <tr draggable="true" data-group-key="${g.groupKey}" data-global-idx="${globalGroupIdx}"
          ondragstart="handleDragStart(event)" ondragend="handleDragEnd(event)"
          ondragover="handleDragOver(event)" ondragenter="handleDragEnter(event)"
          ondragleave="handleDragLeave(event)" ondrop="handleDrop(event)">
        <td style="text-align:center; vertical-align:middle;">
          <div style="display:flex; align-items:center; justify-content:center; gap:6px;">
            <span class="drag-handle" title="Arrastrá para reordenar"><i class="fa-solid fa-grip-vertical"></i></span>
            <div class="order-arrows">
              <button type="button" onclick="moveGroupUp(${globalGroupIdx})" title="Subir" ${isFirst ? 'disabled style="opacity:0.3; cursor:default;"' : ''}><i class="fa-solid fa-chevron-up"></i></button>
              <button type="button" onclick="moveGroupDown(${globalGroupIdx})" title="Bajar" ${isLast ? 'disabled style="opacity:0.3; cursor:default;"' : ''}><i class="fa-solid fa-chevron-down"></i></button>
            </div>
          </div>
        </td>
        <td>
          <img src="${imgSrc}" alt="${p.title}" onerror="this.onerror=null; this.src='img/logo.webp';" style="width:46px; height:46px; object-fit:contain;">
        </td>
        <td>
          <input type="text" class="admin-input" id="title-${g.groupKey}" value="${p.title}" style="font-weight:700; margin-bottom:4px;">
          <select class="admin-input" id="cat-${g.groupKey}" style="font-size:0.78rem; padding:4px 8px;">
            <option value="yerbas">Yerbas</option>
            <option value="yerberas" ${g.category === 'yerberas' ? 'selected' : ''}>Yerberas</option>
            <option value="mates" ${g.category === 'mates' ? 'selected' : ''}>Mates</option>
            <option value="bombillas" ${g.category === 'bombillas' ? 'selected' : ''}>Bombillas</option>
            <option value="accesorios" ${g.category === 'accesorios' ? 'selected' : ''}>Accesorios</option>
          </select>
        </td>
        <td>
          <span style="font-size:0.78rem; color:var(--color-text-muted); font-weight:600;">Unidad única</span>
        </td>
        <td>
          <div style="display:flex; align-items:center; gap:4px;">
            <span>$</span>
            <input type="number" class="admin-input price-input" id="price-single-${g.groupKey}" value="${p.price}">
          </div>
        </td>
        <td>
          <div style="display:flex; align-items:center; gap:8px;">
            <label class="toggle-switch">
              <input type="checkbox" id="sale-single-${g.groupKey}" ${p.isSale ? 'checked' : ''}>
              <span class="slider slider-sale"></span>
            </label>
            <div style="display:flex; align-items:center; gap:2px;">
              <span>$</span>
              <input type="number" class="admin-input price-input" id="sale-price-single-${g.groupKey}" value="${p.salePrice || ''}" placeholder="Oferta" style="width:85px; color:#d32f2f; font-weight:800;">
            </div>
          </div>
        </td>
        <td>
          <select class="admin-input" id="stock-single-${g.groupKey}" style="font-weight:700; font-size:0.8rem; padding:6px; width:135px;">
            <option value="normal" ${(!p.stockStatus || p.stockStatus === 'normal') && !p.isUrgent ? 'selected' : ''}>🟢 Normal</option>
            <option value="ultimas" ${p.stockStatus === 'ultimas' || p.isUrgent ? 'selected' : ''}>🔥 ¡Últimas!</option>
            <option value="sinstock" ${p.stockStatus === 'sinstock' ? 'selected' : ''}>🚫 Sin stock</option>
          </select>
        </td>
        <td>
          <input type="text" class="admin-input" id="img-single-${g.groupKey}" value="${p.image || ''}" style="font-size:0.8rem;">
        </td>
        <td>
          <div style="display:flex; gap:6px;">
            <button type="button" class="btn btn-dark btn-sm" onclick="editAdminGroupModal('${g.groupKey}')" title="Editar fotos y detalles"><i class="fa-solid fa-pen"></i></button>
            <button type="button" class="btn btn-outline btn-sm" style="color:#d32f2f; border-color:#d32f2f;" onclick="deleteAdminGroup('${g.groupKey}')" title="Eliminar"><i class="fa-solid fa-trash"></i></button>
          </div>
        </td>
      </tr>
      `;
    }

    if (g.isColorGroup) {
      const cKeys = (g.colorKeys && g.colorKeys.length) ? g.colorKeys : Object.keys(g.variants);
      const thumbsHtml = cKeys.map(cKey => {
        const cv = g.variants[cKey];
        const cImg = (cv.images && cv.images.length > 0 ? cv.images[0] : cv.image) || 'img/logo.webp';
        const cHex = cv.colorHex || guessAdminColorHex(cv.color);
        return `
          <div style="display:flex; align-items:center; gap:5px;" title="${cv.color}">
            <span style="width:12px; height:12px; border-radius:50%; background:${cHex}; border:1px solid rgba(0,0,0,0.25); flex-shrink:0;"></span>
            <img src="${cImg}" alt="${cv.color}" onerror="this.onerror=null; this.src='img/logo.webp';" style="width:34px; height:34px; object-fit:contain;">
          </div>`;
      }).join('');

      const pricesHtml = cKeys.map(cKey => {
        const cv = g.variants[cKey];
        const cHex = cv.colorHex || guessAdminColorHex(cv.color);
        return `
          <div style="display:flex; align-items:center; gap:4px;">
            <span style="width:8px; height:8px; border-radius:50%; background:${cHex}; border:1px solid rgba(0,0,0,0.25); flex-shrink:0;"></span>
            <span style="font-size:0.68rem; font-weight:800; color:var(--color-primary); min-width:52px;">${cv.color}:</span>
            <span>$</span>
            <input type="number" class="admin-input price-input" id="price-col-${cKey}-${g.groupKey}" value="${cv.price}">
          </div>`;
      }).join('');

      const salesHtml = cKeys.map(cKey => {
        const cv = g.variants[cKey];
        return `
          <div style="display:flex; align-items:center; gap:6px;">
            <span style="font-size:0.68rem; font-weight:800; color:var(--color-primary); min-width:52px;">${cv.color}:</span>
            <label class="toggle-switch" style="transform:scale(0.85);">
              <input type="checkbox" id="sale-col-${cKey}-${g.groupKey}" ${cv.isSale ? 'checked' : ''}>
              <span class="slider slider-sale"></span>
            </label>
            <input type="number" class="admin-input price-input" id="sale-price-col-${cKey}-${g.groupKey}" value="${cv.salePrice || ''}" placeholder="$ Oferta" style="width:85px; color:#d32f2f; font-weight:800;">
          </div>`;
      }).join('');

      const stocksHtml = cKeys.map(cKey => {
        const cv = g.variants[cKey];
        return `
          <div style="display:flex; align-items:center; gap:4px;">
            <select class="admin-input" id="stock-col-${cKey}-${g.groupKey}" style="font-weight:700; font-size:0.78rem; padding:4px 6px; width:145px;">
              <option value="normal" ${(!cv.stockStatus || cv.stockStatus === 'normal') && !cv.isUrgent ? 'selected' : ''}>🟢 ${cv.color} Normal</option>
              <option value="ultimas" ${cv.stockStatus === 'ultimas' || cv.isUrgent ? 'selected' : ''}>🔥 ${cv.color} ¡Últimas!</option>
              <option value="sinstock" ${cv.stockStatus === 'sinstock' ? 'selected' : ''}>🚫 ${cv.color} Sin stock</option>
            </select>
          </div>`;
      }).join('');

      const imgsHtml = cKeys.map(cKey => {
        const cv = g.variants[cKey];
        return `
          <div style="display:flex; align-items:center; gap:4px;">
            <span style="font-size:0.66rem; font-weight:700; color:var(--color-primary); min-width:50px;">${cv.color}:</span>
            <input type="text" class="admin-input" id="img-col-${cKey}-${g.groupKey}" value="${cv.image || ''}" placeholder="img/foto.webp" style="font-size:0.78rem;">
          </div>`;
      }).join('');

      const colorBadgesHtml = cKeys.map(cKey => {
        const cv = g.variants[cKey];
        const cHex = cv.colorHex || guessAdminColorHex(cv.color);
        return `<span style="display:inline-flex; align-items:center; gap:4px; font-size:0.72rem; font-weight:700; padding:2px 7px; border-radius:999px; background:rgba(20,58,36,0.08); border:1px solid rgba(20,58,36,0.16);"><span style="width:9px; height:9px; border-radius:50%; background:${cHex}; border:1px solid rgba(0,0,0,0.25);"></span>${cv.color}</span>`;
      }).join('');

      return `
      <tr draggable="true" data-group-key="${g.groupKey}" data-global-idx="${globalGroupIdx}"
          ondragstart="handleDragStart(event)" ondragend="handleDragEnd(event)"
          ondragover="handleDragOver(event)" ondragenter="handleDragEnter(event)"
          ondragleave="handleDragLeave(event)" ondrop="handleDrop(event)">
        <td style="text-align:center; vertical-align:middle;">
          <div style="display:flex; align-items:center; justify-content:center; gap:6px;">
            <span class="drag-handle" title="Arrastrá para reordenar"><i class="fa-solid fa-grip-vertical"></i></span>
            <div class="order-arrows">
              <button type="button" onclick="moveGroupUp(${globalGroupIdx})" title="Subir" ${isFirst ? 'disabled style="opacity:0.3; cursor:default;"' : ''}><i class="fa-solid fa-chevron-up"></i></button>
              <button type="button" onclick="moveGroupDown(${globalGroupIdx})" title="Bajar" ${isLast ? 'disabled style="opacity:0.3; cursor:default;"' : ''}><i class="fa-solid fa-chevron-down"></i></button>
            </div>
          </div>
        </td>
        <td>
          <div style="display:flex; flex-direction:column; gap:5px; align-items:flex-start;">
            ${thumbsHtml}
          </div>
        </td>
        <td>
          <input type="text" class="admin-input" id="title-${g.groupKey}" value="${g.baseTitle}" style="font-weight:700; margin-bottom:4px;">
          <select class="admin-input" id="cat-${g.groupKey}" style="font-size:0.78rem; padding:4px 8px;">
            <option value="yerberas" ${g.category === 'yerberas' ? 'selected' : ''}>Yerberas</option>
            <option value="mates" ${g.category === 'mates' ? 'selected' : ''}>Mates</option>
            <option value="bombillas" ${g.category === 'bombillas' ? 'selected' : ''}>Bombillas</option>
            <option value="accesorios" ${g.category === 'accesorios' ? 'selected' : ''}>Accesorios</option>
          </select>
        </td>
        <td>
          <div style="display:flex; flex-direction:column; gap:5px; min-width:135px;">
            <span style="font-size:0.76rem; font-weight:800; color:var(--color-primary);">🎨 ${cKeys.length} colores</span>
            <div style="display:flex; flex-wrap:wrap; gap:4px;">${colorBadgesHtml}</div>
          </div>
        </td>
        <td>
          <div style="display:flex; flex-direction:column; gap:6px;">
            ${pricesHtml}
          </div>
        </td>
        <td>
          <div style="display:flex; flex-direction:column; gap:6px;">
            ${salesHtml}
          </div>
        </td>
        <td>
          <div style="display:flex; flex-direction:column; gap:6px;">
            ${stocksHtml}
          </div>
        </td>
        <td>
          <div style="display:flex; flex-direction:column; gap:6px;">
            ${imgsHtml}
          </div>
        </td>
        <td>
          <div style="display:flex; gap:6px;">
            <button type="button" class="btn btn-dark btn-sm" onclick="editAdminGroupModal('${g.groupKey}')" title="Editar colores, fotos y detalles"><i class="fa-solid fa-pen"></i></button>
            <button type="button" class="btn btn-outline btn-sm" style="color:#d32f2f; border-color:#d32f2f;" onclick="deleteAdminGroup('${g.groupKey}')" title="Eliminar"><i class="fa-solid fa-trash"></i></button>
          </div>
        </td>
      </tr>
      `;
    }

    // YERBA UNIFIED ROW (1kg / 500g / Both)
    const v1 = g.variants['1kg'] || { price: 10500, image: 'img/logo.webp', images: ['img/logo.webp'], isSale: false, salePrice: '', stockStatus: 'normal' };
    const v5 = g.variants['500g'] || { price: 5800, image: 'img/logo.webp', images: ['img/logo.webp'], isSale: false, salePrice: '', stockStatus: 'normal' };

    const show1kg = (g.activeVersions === 'both' || g.activeVersions === '1kg');
    const show500g = (g.activeVersions === 'both' || g.activeVersions === '500g');

    const img1 = (v1.images && v1.images.length > 0 ? v1.images[0] : v1.image) || 'img/logo.webp';
    const img5 = (v5.images && v5.images.length > 0 ? v5.images[0] : v5.image) || 'img/logo.webp';

    return `
    <tr draggable="true" data-group-key="${g.groupKey}" data-global-idx="${globalGroupIdx}"
        ondragstart="handleDragStart(event)" ondragend="handleDragEnd(event)"
        ondragover="handleDragOver(event)" ondragenter="handleDragEnter(event)"
        ondragleave="handleDragLeave(event)" ondrop="handleDrop(event)">
      <td style="text-align:center; vertical-align:middle;">
        <div style="display:flex; align-items:center; justify-content:center; gap:6px;">
          <span class="drag-handle" title="Arrastrá para reordenar"><i class="fa-solid fa-grip-vertical"></i></span>
          <div class="order-arrows">
            <button type="button" onclick="moveGroupUp(${globalGroupIdx})" title="Subir" ${isFirst ? 'disabled style="opacity:0.3; cursor:default;"' : ''}><i class="fa-solid fa-chevron-up"></i></button>
            <button type="button" onclick="moveGroupDown(${globalGroupIdx})" title="Bajar" ${isLast ? 'disabled style="opacity:0.3; cursor:default;"' : ''}><i class="fa-solid fa-chevron-down"></i></button>
          </div>
        </div>
      </td>
      <td>
        <div style="display:flex; flex-direction:column; gap:6px; align-items:center;">
          <div class="subrow-1kg" style="display:${show1kg ? 'flex' : 'none'}; align-items:center; gap:4px;" title="Foto 1 kg">
            <span style="font-size:0.62rem; font-weight:800; background:var(--color-primary); color:#fff; padding:1px 4px; border-radius:3px;">1K</span>
            <img src="${img1}" alt="1kg" onerror="this.onerror=null; this.src='img/logo.webp';" style="width:36px; height:36px; object-fit:contain;">
          </div>
          <div class="subrow-500g" style="display:${show500g ? 'flex' : 'none'}; align-items:center; gap:4px;" title="Foto 500 g">
            <span style="font-size:0.62rem; font-weight:800; background:var(--color-secondary); color:#fff; padding:1px 4px; border-radius:3px;">500</span>
            <img src="${img5}" alt="500g" onerror="this.onerror=null; this.src='img/logo.webp';" style="width:36px; height:36px; object-fit:contain;">
          </div>
        </div>
      </td>
      <td>
        <input type="text" class="admin-input" id="title-${g.groupKey}" value="${g.baseTitle}" style="font-weight:700; margin-bottom:4px;">
        <select class="admin-input" id="cat-${g.groupKey}" onchange="handleTableCategoryChange('${g.groupKey}', this.value)" style="font-size:0.78rem; padding:4px 8px;">
          <option value="yerbas" selected>Yerbas</option>
          <option value="yerberas">Yerberas</option>
          <option value="mates">Mates</option>
          <option value="bombillas">Bombillas</option>
          <option value="accesorios">Accesorios</option>
        </select>
      </td>
      <td>
        <select class="admin-input" id="versions-${g.groupKey}" onchange="handleTableVersionChange('${g.groupKey}', this.value)" style="font-weight:700; font-size:0.8rem; padding:6px; min-width:140px;">
          <option value="both" ${g.activeVersions === 'both' ? 'selected' : ''}>📦 Ambas (1kg y 500g)</option>
          <option value="1kg" ${g.activeVersions === '1kg' ? 'selected' : ''}>Solo 1 kg</option>
          <option value="500g" ${g.activeVersions === '500g' ? 'selected' : ''}>Solo 500 g</option>
        </select>
      </td>
      <td>
        <div style="display:flex; flex-direction:column; gap:6px;">
          <div class="subrow-1kg" style="display:${show1kg ? 'flex' : 'none'}; align-items:center; gap:4px;">
            <span style="font-size:0.68rem; font-weight:800; color:var(--color-primary); min-width:34px;">1 kg:</span>
            <span>$</span>
            <input type="number" class="admin-input price-input" id="price-1kg-${g.groupKey}" value="${v1.price}">
          </div>
          <div class="subrow-500g" style="display:${show500g ? 'flex' : 'none'}; align-items:center; gap:4px;">
            <span style="font-size:0.68rem; font-weight:800; color:var(--color-secondary); min-width:34px;">500g:</span>
            <span>$</span>
            <input type="number" class="admin-input price-input" id="price-500g-${g.groupKey}" value="${v5.price}">
          </div>
        </div>
      </td>
      <td>
        <div style="display:flex; flex-direction:column; gap:6px;">
          <div class="subrow-1kg" style="display:${show1kg ? 'flex' : 'none'}; align-items:center; gap:6px;">
            <span style="font-size:0.68rem; font-weight:800; color:var(--color-primary); min-width:30px;">1kg:</span>
            <label class="toggle-switch" style="transform:scale(0.85);">
              <input type="checkbox" id="sale-1kg-${g.groupKey}" ${v1.isSale ? 'checked' : ''}>
              <span class="slider slider-sale"></span>
            </label>
            <input type="number" class="admin-input price-input" id="sale-price-1kg-${g.groupKey}" value="${v1.salePrice || ''}" placeholder="$ Oferta 1kg" style="width:85px; color:#d32f2f; font-weight:800;">
          </div>
          <div class="subrow-500g" style="display:${show500g ? 'flex' : 'none'}; align-items:center; gap:6px;">
            <span style="font-size:0.68rem; font-weight:800; color:var(--color-secondary); min-width:30px;">500g:</span>
            <label class="toggle-switch" style="transform:scale(0.85);">
              <input type="checkbox" id="sale-500g-${g.groupKey}" ${v5.isSale ? 'checked' : ''}>
              <span class="slider slider-sale"></span>
            </label>
            <input type="number" class="admin-input price-input" id="sale-price-500g-${g.groupKey}" value="${v5.salePrice || ''}" placeholder="$ Oferta 500g" style="width:85px; color:#d32f2f; font-weight:800;">
          </div>
        </div>
      </td>
      <td>
        <div style="display:flex; flex-direction:column; gap:6px;">
          <div class="subrow-1kg" style="display:${show1kg ? 'flex' : 'none'}; align-items:center; gap:4px;">
            <select class="admin-input" id="stock-1kg-${g.groupKey}" style="font-weight:700; font-size:0.78rem; padding:4px 6px; width:135px;">
              <option value="normal" ${(!v1.stockStatus || v1.stockStatus === 'normal') && !v1.isUrgent ? 'selected' : ''}>🟢 1kg Normal</option>
              <option value="ultimas" ${v1.stockStatus === 'ultimas' || v1.isUrgent ? 'selected' : ''}>🔥 1kg ¡Últimas!</option>
              <option value="sinstock" ${v1.stockStatus === 'sinstock' ? 'selected' : ''}>🚫 1kg Sin stock</option>
            </select>
          </div>
          <div class="subrow-500g" style="display:${show500g ? 'flex' : 'none'}; align-items:center; gap:4px;">
            <select class="admin-input" id="stock-500g-${g.groupKey}" style="font-weight:700; font-size:0.78rem; padding:4px 6px; width:135px;">
              <option value="normal" ${(!v5.stockStatus || v5.stockStatus === 'normal') && !v5.isUrgent ? 'selected' : ''}>🟢 500g Normal</option>
              <option value="ultimas" ${v5.stockStatus === 'ultimas' || v5.isUrgent ? 'selected' : ''}>🔥 500g ¡Últimas!</option>
              <option value="sinstock" ${v5.stockStatus === 'sinstock' ? 'selected' : ''}>🚫 500g Sin stock</option>
            </select>
          </div>
        </div>
      </td>
      <td>
        <div style="display:flex; flex-direction:column; gap:6px;">
          <div class="subrow-1kg" style="display:${show1kg ? 'flex' : 'none'}; align-items:center; gap:4px;">
            <span style="font-size:0.66rem; font-weight:700; color:var(--color-primary);">1kg:</span>
            <input type="text" class="admin-input" id="img-1kg-${g.groupKey}" value="${v1.image || ''}" placeholder="img/foto-1kg.webp" style="font-size:0.78rem;">
          </div>
          <div class="subrow-500g" style="display:${show500g ? 'flex' : 'none'}; align-items:center; gap:4px;">
            <span style="font-size:0.66rem; font-weight:700; color:var(--color-secondary);">500g:</span>
            <input type="text" class="admin-input" id="img-500g-${g.groupKey}" value="${v5.image || ''}" placeholder="img/foto-500g.webp" style="font-size:0.78rem;">
          </div>
        </div>
      </td>
      <td>
        <div style="display:flex; gap:6px;">
          <button type="button" class="btn btn-dark btn-sm" onclick="editAdminGroupModal('${g.groupKey}')" title="Editar fotos independientes y detalles"><i class="fa-solid fa-pen"></i></button>
          <button type="button" class="btn btn-outline btn-sm" style="color:#d32f2f; border-color:#d32f2f;" onclick="deleteAdminGroup('${g.groupKey}')" title="Eliminar"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    </tr>
    `;
  }).join('') + `<tr id="pf-empty" class="pf-empty" hidden><td colspan="9">No encontré productos con esa búsqueda.<br><button type="button" class="btn btn-outline btn-sm" onclick="clearAdminProductSearch()">Ver todos</button></td></tr>`;
  labelAdminTableCells();
  applyAdminProductFilters();
}

/* ---------- Buscador de productos del panel ----------
   Busca por nombre, categoría, tamaño o color (sin importar tildes ni
   mayúsculas) y se combina con los botones de categoría y de estado. */
let adminGroupsByKey = {};
let adminStockFilter = 'all';
function normAdminText(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
}
function adminGroupInCategory(g, cat) {
  const vars = Object.values(g.variants || {});
  if (cat === 'all') return true;
  if (cat === 'yerbas') return g.isYerba;
  if (cat === 'yerberas') return !g.isYerba && g.category === 'yerberas';
  if (cat === 'mates') return !g.isYerba && g.category === 'mates';
  if (cat === 'bombillas') return !g.isYerba && g.category === 'bombillas';
  if (cat === 'accesorios') return !g.isYerba && (g.category === 'accesorios' || g.category === 'otros');
  if (cat === 'ofertas') return vars.some(v => (v.isSale && v.salePrice && v.salePrice > 0) || v.category === 'ofertas');
  return true;
}
function adminGroupStock(g) {
  const vars = Object.values(g.variants || {});
  return {
    sinstock: vars.some(v => v.stockStatus === 'sinstock'),
    ultimas: vars.some(v => v.stockStatus === 'ultimas' || v.isUrgent)
  };
}
function adminGroupSearchText(g) {
  const vars = Object.values(g.variants || {});
  const catNames = { yerbas: 'yerba yerbas', yerberas: 'yerbera yerberas', mates: 'mate mates', bombillas: 'bombilla bombillas', accesorios: 'accesorio accesorios' };
  const parts = [g.baseTitle, g.groupKey, catNames[g.isYerba ? 'yerbas' : g.category] || g.category];
  vars.forEach(v => { parts.push(v.title, v.color, v.weight, v.badge); });
  if (g.isYerba) parts.push(Object.keys(g.variants).join(' '), '1 kg 1kg', g.variants['500g'] ? '500 g 500g medio' : '');
  return normAdminText(parts.filter(Boolean).join(' '));
}
function applyAdminProductFilters() {
  const tbody = document.getElementById('admin-products-table-body');
  if (!tbody) return;
  const qEl = document.getElementById('pf-q');
  const q = normAdminText(qEl ? qEl.value : '');
  const tokens = q ? q.split(' ') : [];
  const rows = tbody.querySelectorAll('tr[data-group-key]');
  const catCount = {};
  let shown = 0, total = 0, lastShown = null;
  rows.forEach(tr => {
    const g = adminGroupsByKey[tr.getAttribute('data-group-key')];
    if (!g) return;
    total++;
    // Lo escrito en la fila (por si cambiaste el nombre y todavía no guardaste) también cuenta
    const titleInput = tr.querySelector('input[id^="title-"]');
    const text = adminGroupSearchText(g) + ' ' + normAdminText(titleInput ? titleInput.value : '');
    const st = adminGroupStock(g);
    const matchQ = tokens.every(t => text.indexOf(t) !== -1);
    const matchStock = adminStockFilter === 'all' || st[adminStockFilter];
    ['all', 'ofertas', 'yerbas', 'yerberas', 'mates', 'bombillas', 'accesorios'].forEach(c => {
      if (matchQ && matchStock && adminGroupInCategory(g, c)) catCount[c] = (catCount[c] || 0) + 1;
    });
    const show = matchQ && matchStock && adminGroupInCategory(g, currentAdminCategoryFilter);
    tr.classList.toggle('pf-hide', !show);
    tr.classList.remove('pf-only');
    if (show) { shown++; lastShown = tr; }
  });
  document.querySelectorAll('.admin-cat-btn').forEach(btn => {
    const c = btn.id.replace('admin-cat-', '');
    let n = btn.querySelector('.pf-n');
    if (!n) { n = document.createElement('span'); n.className = 'pf-n'; btn.appendChild(n); }
    n.textContent = catCount[c] || 0;
    btn.classList.toggle('pf-zero', !catCount[c]);
  });
  const empty = document.getElementById('pf-empty');
  if (empty) empty.hidden = !(total > 0 && shown === 0);
  const count = document.getElementById('pf-count');
  if (count) count.textContent = (shown === total) ? `${total} productos` : `${shown} de ${total} productos`;
  const clear = document.getElementById('pf-clear');
  if (clear) clear.hidden = !q;
  if (shown === 1 && (q || adminStockFilter !== 'all') && lastShown) lastShown.classList.add('pf-only');
  try { sessionStorage.setItem('yerbazo_admin_q', qEl ? qEl.value : ''); } catch (e) {}
}
function clearAdminProductSearch() {
  const qEl = document.getElementById('pf-q');
  if (qEl) qEl.value = '';
  adminStockFilter = 'all';
  document.querySelectorAll('.pf-stock-btn').forEach(b => b.classList.toggle('active', b.dataset.stock === 'all'));
  filterAdminProducts('all');
  if (qEl) qEl.focus();
}
function setAdminStockFilter(val) {
  adminStockFilter = (adminStockFilter === val) ? 'all' : val;
  document.querySelectorAll('.pf-stock-btn').forEach(b => b.classList.toggle('active', b.dataset.stock === adminStockFilter && val !== 'all'));
  applyAdminProductFilters();
}
// En el celular la tabla se ve como tarjetas: cada dato lleva su título
function labelAdminTableCells() {
  const ths = Array.from(document.querySelectorAll('#products-section .admin-table thead th')).map(th => th.textContent.trim());
  document.querySelectorAll('#admin-products-table-body tr[data-group-key]').forEach(tr => {
    Array.from(tr.children).forEach((td, i) => { if (ths[i]) td.setAttribute('data-label', ths[i]); });
  });
}
function setupAdminProductSearch() {
  const qEl = document.getElementById('pf-q');
  if (!qEl || qEl.__ready) return;
  qEl.__ready = true;
  try { qEl.value = sessionStorage.getItem('yerbazo_admin_q') || ''; } catch (e) {}
  let t = null;
  qEl.addEventListener('input', () => { clearTimeout(t); t = setTimeout(applyAdminProductFilters, 80); });
  qEl.addEventListener('keydown', e => {
    if (e.key === 'Escape') { qEl.value = ''; applyAdminProductFilters(); }
    if (e.key === 'Enter') {
      e.preventDefault();
      const first = document.querySelector('#admin-products-table-body tr[data-group-key]:not(.pf-hide)');
      if (first) { first.scrollIntoView({ block: 'center' }); qEl.blur(); }
    }
  });
  const clear = document.getElementById('pf-clear');
  if (clear) clear.addEventListener('click', () => { qEl.value = ''; applyAdminProductFilters(); qEl.focus(); });
  // Tecla "/" para ir al buscador (en la compu)
  document.addEventListener('keydown', e => {
    if (e.key !== '/' || e.ctrlKey || e.metaKey) return;
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
    const sec = document.getElementById('products-section');
    if (sec && sec.style.display === 'none') return;
    e.preventDefault(); qEl.focus();
  });
  // El encabezado del panel es fijo y en el celular ocupa más: que no tape nada
  const fitTop = () => {
    const h = document.querySelector('.admin-header');
    const hh = h ? h.offsetHeight : 80;
    document.documentElement.style.setProperty('--admin-top', hh + 'px');
    document.body.style.paddingTop = (hh + 14) + 'px';
  };
  fitTop();
  window.addEventListener('resize', fitTop);
  applyAdminProductFilters();
}
document.addEventListener('DOMContentLoaded', setupAdminProductSearch);
if (document.readyState !== 'loading') setupAdminProductSearch();

function rebuildProductsFromGroupsOrder(groupsList) {
  const newList = [];
  groupsList.forEach(g => {
    if (g.isColorGroup) {
      const cKeys = (g.colorKeys && g.colorKeys.length) ? g.colorKeys : Object.keys(g.variants);
      cKeys.forEach(cKey => {
        if (g.variants[cKey]) newList.push(g.variants[cKey]);
      });
    } else if (!g.isYerba) {
      if (g.variants.single) newList.push(g.variants.single);
    } else {
      if (g.variants['1kg']) newList.push(g.variants['1kg']);
      if (g.variants['500g']) newList.push(g.variants['500g']);
    }
  });
  return newList;
}

// GROUP REORDERING - ARROW BUTTONS & DRAG-AND-DROP
function moveGroupUp(groupIdx) {
  const allGroups = buildAdminProductGroups(adminProducts);
  if (groupIdx <= 0 || groupIdx >= allGroups.length) return;
  const temp = allGroups[groupIdx];
  allGroups[groupIdx] = allGroups[groupIdx - 1];
  allGroups[groupIdx - 1] = temp;
  adminProducts = rebuildProductsFromGroupsOrder(allGroups);
  localStorage.setItem('yerbazo_products', JSON.stringify(adminProducts));
  localStorage.setItem('yerbazo_local_edited', 'true');
  renderAdminProductsTable();
  showToast("Producto movido arriba.");
}

function moveGroupDown(groupIdx) {
  const allGroups = buildAdminProductGroups(adminProducts);
  if (groupIdx < 0 || groupIdx >= allGroups.length - 1) return;
  const temp = allGroups[groupIdx];
  allGroups[groupIdx] = allGroups[groupIdx + 1];
  allGroups[groupIdx + 1] = temp;
  adminProducts = rebuildProductsFromGroupsOrder(allGroups);
  localStorage.setItem('yerbazo_products', JSON.stringify(adminProducts));
  localStorage.setItem('yerbazo_local_edited', 'true');
  renderAdminProductsTable();
  showToast("Producto movido abajo.");
}

let dragSrcRow = null;

function handleDragStart(e) {
  dragSrcRow = e.currentTarget;
  dragSrcRow.classList.add('dragging');
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/plain', dragSrcRow.getAttribute('data-global-idx'));
}

function handleDragEnd(e) {
  e.currentTarget.classList.remove('dragging');
  document.querySelectorAll('tr.drag-over').forEach(el => el.classList.remove('drag-over'));
  dragSrcRow = null;
}

function handleDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
}

function handleDragEnter(e) {
  e.preventDefault();
  const row = e.currentTarget;
  if (row !== dragSrcRow) {
    row.classList.add('drag-over');
  }
}

function handleDragLeave(e) {
  e.currentTarget.classList.remove('drag-over');
}

function handleDrop(e) {
  e.preventDefault();
  const targetRow = e.currentTarget;
  targetRow.classList.remove('drag-over');

  if (targetRow === dragSrcRow) return;

  const fromIdx = parseInt(e.dataTransfer.getData('text/plain'));
  const toIdx = parseInt(targetRow.getAttribute('data-global-idx'));

  const allGroups = buildAdminProductGroups(adminProducts);
  if (isNaN(fromIdx) || isNaN(toIdx) || fromIdx === toIdx) return;

  const [movedGroup] = allGroups.splice(fromIdx, 1);
  allGroups.splice(toIdx, 0, movedGroup);

  adminProducts = rebuildProductsFromGroupsOrder(allGroups);
  localStorage.setItem('yerbazo_products', JSON.stringify(adminProducts));
  localStorage.setItem('yerbazo_local_edited', 'true');
  renderAdminProductsTable();
  showToast("Orden de productos actualizado.");
}

// GLOBAL REALTIME CLOUD DATABASE ENGINE
const CLOUD_DB_URL = "https://yerbazo-default-rtdb.firebaseio.com/store.json";
const CLOUD_LAST_UPDATED_URL = "https://yerbazo-default-rtdb.firebaseio.com/store/lastUpdated.json";

// Versión de la nube que tiene cargada este panel. Sirve para no pisar cambios
// guardados desde otra pestaña u otro dispositivo con datos viejos.
let adminCloudLastUpdated = null;
let adminCloudLoaded = false;

async function fetchCloudLastUpdated() {
  const res = await fetch(`${CLOUD_LAST_UPDATED_URL}?nc=${Date.now()}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('status ' + res.status);
  return (await res.json()) || null;
}

function showStaleDataBanner() {
  if (document.getElementById('stale-data-banner')) return;
  const bar = document.createElement('div');
  bar.id = 'stale-data-banner';
  bar.setAttribute('role', 'alert');
  bar.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:99999;background:#7a1f1f;color:#fff;padding:14px 16px;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.25);display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:0.95rem;';
  bar.innerHTML = '<span><strong>Hay cambios más nuevos guardados desde otra pestaña o dispositivo.</strong> Recargá el panel antes de seguir editando para no pisarlos.</span>';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = 'Recargar panel';
  btn.style.cssText = 'background:#fff;color:#7a1f1f;border:none;border-radius:999px;padding:8px 16px;font-weight:700;cursor:pointer;';
  btn.onclick = () => location.reload();
  bar.appendChild(btn);
  document.body.appendChild(bar);
}

// Devuelve true si es seguro guardar (la nube no cambió desde que se cargó el panel)
async function isCloudVersionCurrent() {
  if (!adminCloudLoaded) return false;
  try {
    const cloudLast = await fetchCloudLastUpdated();
    return cloudLast === adminCloudLastUpdated;
  } catch (e) {
    return false;
  }
}

// Al volver a la pestaña, avisar si otra pestaña/dispositivo guardó cambios
document.addEventListener('visibilitychange', async () => {
  if (document.visibilityState !== 'visible' || !adminCloudLoaded) return;
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') return;
  try {
    const cloudLast = await fetchCloudLastUpdated();
    if (cloudLast !== adminCloudLastUpdated) showStaleDataBanner();
  } catch (e) { /* sin conexión: se revisa de nuevo al guardar */ }
});

async function syncToFirebaseCloud() {
  // While testing on localhost before pushing to repo, keep changes local unless on production
  if (YERBAZO_PRUEBAS || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    localStorage.setItem('yerbazo_local_edited', 'true');
    showToast("🧪 Guardado solo en PRUEBAS (en este navegador). La web real no se toca.");
    return true;
  }

  try {
    const couponsToSync = (Array.isArray(adminCoupons) && adminCoupons.length > 0)
      ? adminCoupons
      : [{ id: -1, code: '__EMPTY__', discount: 0, active: false }];

    const token = await getAdminIdToken();
    if (!token) {
      showToast("⚠️ Tu sesión expiró. Volvé a iniciar sesión para guardar en la nube.", 6000);
      checkAdminAuth();
      return false;
    }

    // No pisar cambios más nuevos guardados desde otra pestaña o dispositivo
    if (!(await isCloudVersionCurrent())) {
      showStaleDataBanner();
      showToast("⛔ No se guardó: hay cambios más nuevos en la nube. Recargá el panel y volvé a hacer el cambio.", 8000);
      return false;
    }

    const payload = {
      products: adminProducts,
      coupons: couponsToSync,
      promos: Array.isArray(adminPromos) ? adminPromos : [],
      quizQuestions: adminQuizQuestions,
      quizRules: adminQuizRules,
      quizTree: adminQuizTree,
      lastUpdated: new Date().toISOString()
    };
    const res = await fetch(`${CLOUD_DB_URL}?auth=${encodeURIComponent(token)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      console.warn("Firebase sync failed with status:", res.status);
      if (res.status === 401 || res.status === 403) {
        showToast("⚠️ Firebase bloqueó el guardado (Permiso denegado). Revisa las Reglas en Firebase Console.", 6000);
      } else {
        showToast("⚠️ Error al sincronizar con Firebase (" + res.status + ").", 5000);
      }
      return false;
    }
    adminCloudLastUpdated = payload.lastUpdated;
    showToast("☁️ Guardado en la Nube. Sincronizado en todos los celulares.");
    return true;
  } catch (e) {
    console.log("Cloud sync info", e);
    showToast("⚠️ Error de conexión con Firebase.", 4000);
    return false;
  }
}

function getNextProductId() {
  return adminProducts.length > 0 ? Math.max(...adminProducts.map(p => Number(p.id) || 0)) + 1 : 1;
}

function saveAllProducts() {
  const allGroups = buildAdminProductGroups(adminProducts);
  const updatedList = [];

  allGroups.forEach(g => {
    const titleEl = document.getElementById(`title-${g.groupKey}`);
    const catEl = document.getElementById(`cat-${g.groupKey}`);

    // If this group was not rendered in the current filtered view, preserve its existing variants
    if (!titleEl) {
      if (g.isColorGroup) {
        const cKeys = (g.colorKeys && g.colorKeys.length) ? g.colorKeys : Object.keys(g.variants);
        cKeys.forEach(cKey => {
          if (g.variants[cKey]) updatedList.push(g.variants[cKey]);
        });
      } else if (!g.isYerba && g.variants.single) {
        updatedList.push(g.variants.single);
      } else if (g.isYerba) {
        if (g.variants['1kg']) updatedList.push(g.variants['1kg']);
        if (g.variants['500g']) updatedList.push(g.variants['500g']);
      }
      return;
    }

    const baseTitle = titleEl.value.trim() || g.baseTitle;
    const catVal = catEl ? catEl.value : g.category;

    if (g.isColorGroup && catVal !== 'yerbas') {
      const cKeys = (g.colorKeys && g.colorKeys.length) ? g.colorKeys : Object.keys(g.variants);
      const wVal = adminCatWeight(catVal);
      const newColorGroupKey = `color_${normalizeAdminSlug(catVal)}_${normalizeAdminSlug(baseTitle)}`;

      cKeys.forEach(cKey => {
        const cv = g.variants[cKey];
        if (!cv) return;
        const pr = document.getElementById(`price-col-${cKey}-${g.groupKey}`);
        const saleChk = document.getElementById(`sale-col-${cKey}-${g.groupKey}`);
        const salePr = document.getElementById(`sale-price-col-${cKey}-${g.groupKey}`);
        const stockSel = document.getElementById(`stock-col-${cKey}-${g.groupKey}`);
        const imgIn = document.getElementById(`img-col-${cKey}-${g.groupKey}`);

        const imgVal = imgIn ? imgIn.value.trim() : (cv.image || 'img/logo.webp');
        const stVal = stockSel ? stockSel.value : (cv.stockStatus || 'normal');
        const colorLabel = (cv.color || '').trim() || 'Color';

        updatedList.push({
          ...cv,
          title: `${baseTitle} (${colorLabel})`,
          baseTitle: baseTitle,
          color: colorLabel,
          colorHex: cv.colorHex || guessAdminColorHex(colorLabel),
          colorGroup: newColorGroupKey,
          category: catVal,
          price: pr ? (parseFloat(pr.value) || cv.price || 0) : cv.price,
          isSale: saleChk ? saleChk.checked : !!cv.isSale,
          salePrice: salePr ? (parseFloat(salePr.value) || null) : cv.salePrice,
          stockStatus: stVal,
          isUrgent: stVal === 'ultimas',
          image: imgVal,
          images: (cv.images && cv.images.length > 1 && cv.images[0] === imgVal) ? cv.images : [imgVal],
          weight: wVal,
          badge: wVal
        });
      });
      return;
    }

    if (catVal !== 'yerbas') {
      const existing = g.variants.single || g.variants['1kg'] || g.variants['500g'] || { id: getNextProductId() };
      const pr = document.getElementById(`price-single-${g.groupKey}`) || document.getElementById(`price-1kg-${g.groupKey}`);
      const saleChk = document.getElementById(`sale-single-${g.groupKey}`) || document.getElementById(`sale-1kg-${g.groupKey}`);
      const salePr = document.getElementById(`sale-price-single-${g.groupKey}`) || document.getElementById(`sale-price-1kg-${g.groupKey}`);
      const stockSel = document.getElementById(`stock-single-${g.groupKey}`) || document.getElementById(`stock-1kg-${g.groupKey}`);
      const imgIn = document.getElementById(`img-single-${g.groupKey}`) || document.getElementById(`img-1kg-${g.groupKey}`);

      const imgVal = imgIn ? imgIn.value.trim() : (existing.image || 'img/logo.webp');
      const wVal = adminCatWeight(catVal);
      const stVal = stockSel ? stockSel.value : (existing.stockStatus || 'normal');

      updatedList.push({
        ...existing,
        title: baseTitle,
        category: catVal,
        price: pr ? (parseFloat(pr.value) || existing.price || 0) : existing.price,
        isSale: saleChk ? saleChk.checked : !!existing.isSale,
        salePrice: salePr ? (parseFloat(salePr.value) || null) : existing.salePrice,
        stockStatus: stVal,
        isUrgent: stVal === 'ultimas',
        image: imgVal,
        images: (existing.images && existing.images.length > 1 && existing.images[0] === imgVal) ? existing.images : [imgVal],
        weight: wVal,
        badge: wVal
      });
      return;
    }

    // YERBA GROUP: Save 1kg and/or 500g according to versions selector
    const verSel = document.getElementById(`versions-${g.groupKey}`);
    const versionsMode = verSel ? verSel.value : g.activeVersions;
    const include1kg = (versionsMode === 'both' || versionsMode === '1kg');
    const include500g = (versionsMode === 'both' || versionsMode === '500g');

    if (include1kg) {
      const existing1kg = g.variants['1kg'] || {
        id: getNextProductId(),
        shortDesc: g.shortDesc,
        fullDesc: g.shortDesc
      };
      const pr1 = document.getElementById(`price-1kg-${g.groupKey}`);
      const sale1 = document.getElementById(`sale-1kg-${g.groupKey}`);
      const salePr1 = document.getElementById(`sale-price-1kg-${g.groupKey}`);
      const stock1 = document.getElementById(`stock-1kg-${g.groupKey}`);
      const img1 = document.getElementById(`img-1kg-${g.groupKey}`);

      const imgVal1 = img1 ? img1.value.trim() : (existing1kg.image || 'img/logo.webp');
      const stVal1 = stock1 ? stock1.value : (existing1kg.stockStatus || 'normal');

      const item1kg = {
        ...existing1kg,
        title: `${baseTitle} 1kg`,
        category: '1kg',
        weight: '1 kg',
        badge: '1 kg',
        price: pr1 ? (parseFloat(pr1.value) || existing1kg.price || 0) : (existing1kg.price || 0),
        isSale: sale1 ? sale1.checked : !!existing1kg.isSale,
        salePrice: salePr1 ? (parseFloat(salePr1.value) || null) : existing1kg.salePrice,
        stockStatus: stVal1,
        isUrgent: stVal1 === 'ultimas',
        image: imgVal1,
        images: (existing1kg.images && existing1kg.images.length > 1 && existing1kg.images[0] === imgVal1) ? existing1kg.images : [imgVal1]
      };
      updatedList.push(item1kg);
      if (!g.variants['1kg']) adminProducts.push(item1kg);
    }

    if (include500g) {
      const existing500g = g.variants['500g'] || {
        id: getNextProductId() + 1,
        shortDesc: g.shortDesc,
        fullDesc: g.shortDesc
      };
      const pr5 = document.getElementById(`price-500g-${g.groupKey}`);
      const sale5 = document.getElementById(`sale-500g-${g.groupKey}`);
      const salePr5 = document.getElementById(`sale-price-500g-${g.groupKey}`);
      const stock5 = document.getElementById(`stock-500g-${g.groupKey}`);
      const img5 = document.getElementById(`img-500g-${g.groupKey}`);

      const imgVal5 = img5 ? img5.value.trim() : (existing500g.image || 'img/logo.webp');
      const stVal5 = stock5 ? stock5.value : (existing500g.stockStatus || 'normal');

      const item500g = {
        ...existing500g,
        title: `${baseTitle} 500g`,
        category: '500g',
        weight: '500 g',
        badge: '500 g',
        price: pr5 ? (parseFloat(pr5.value) || existing500g.price || 0) : (existing500g.price || 0),
        isSale: sale5 ? sale5.checked : !!existing500g.isSale,
        salePrice: salePr5 ? (parseFloat(salePr5.value) || null) : existing500g.salePrice,
        stockStatus: stVal5,
        isUrgent: stVal5 === 'ultimas',
        image: imgVal5,
        images: (existing500g.images && existing500g.images.length > 1 && existing500g.images[0] === imgVal5) ? existing500g.images : [imgVal5]
      };
      updatedList.push(item500g);
    }
  });

  adminProducts = updatedList;
  localStorage.setItem('yerbazo_products', JSON.stringify(adminProducts));
  localStorage.setItem('yerbazo_local_edited', 'true');
  renderAdminProductsTable();
  syncToFirebaseCloud();
}

function deleteAdminGroup(groupKey) {
  if (confirm("¿Estás seguro de eliminar este producto del catálogo?")) {
    adminProducts = adminProducts.filter(p => getAdminGroupKey(p) !== groupKey);
    localStorage.setItem('yerbazo_products', JSON.stringify(adminProducts));
    localStorage.setItem('yerbazo_local_edited', 'true');
    renderAdminProductsTable();
    showToast("Producto eliminado correctamente.");
  }
}

// MODAL DYNAMIC FIELDS FOR YERBAS (1KG / 500G / BOTH) vs NON-YERBA (SINGLE / MULTI-COLOR)
let modalColorVariants = [];

function escapeAdminHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function toggleModalCategoryFields() {
  const cat = document.getElementById('prod-category')?.value || 'yerbas';
  const yerbaVersionsBox = document.getElementById('yerba-versions-box');
  const yerbaPanels = document.getElementById('yerba-variants-panels');
  const nonYerbaModeBox = document.getElementById('non-yerba-mode-box');
  const singlePanel = document.getElementById('modal-panel-single');
  const colorsPanel = document.getElementById('modal-panel-colors');

  if (cat === 'yerbas') {
    if (yerbaVersionsBox) yerbaVersionsBox.style.display = 'block';
    if (yerbaPanels) yerbaPanels.style.display = 'grid';
    if (nonYerbaModeBox) nonYerbaModeBox.style.display = 'none';
    if (singlePanel) singlePanel.style.display = 'none';
    if (colorsPanel) colorsPanel.style.display = 'none';
    toggleModalYerbaVersionFields();
  } else {
    if (yerbaVersionsBox) yerbaVersionsBox.style.display = 'none';
    if (yerbaPanels) yerbaPanels.style.display = 'none';
    if (nonYerbaModeBox) nonYerbaModeBox.style.display = 'block';
    toggleModalNonYerbaColorMode();
  }
}

function toggleModalNonYerbaColorMode() {
  const cat = document.getElementById('prod-category')?.value || 'yerbas';
  if (cat === 'yerbas') return;

  const mode = document.getElementById('prod-color-mode')?.value || 'single';
  const singlePanel = document.getElementById('modal-panel-single');
  const colorsPanel = document.getElementById('modal-panel-colors');

  if (mode === 'colors') {
    if (singlePanel) singlePanel.style.display = 'none';
    if (colorsPanel) colorsPanel.style.display = 'block';
    if (modalColorVariants.length === 0) {
      const seedPrice = document.getElementById('prod-price-single')?.value || '';
      const seedSale = document.getElementById('prod-sale-single')?.checked || false;
      const seedSalePrice = document.getElementById('prod-sale-price-single')?.value || '';
      const seedStock = document.getElementById('prod-stock-single')?.value || 'normal';
      const seedImgs = getImageInputValues('single');
      const existingSingleId = window._editingSingleProdId || null;
      modalColorVariants = [
        {
          id: existingSingleId,
          color: 'Negro',
          colorHex: guessAdminColorHex('Negro'),
          colorHexTouched: false,
          price: seedPrice,
          isSale: seedSale,
          salePrice: seedSalePrice,
          stockStatus: seedStock,
          images: seedImgs.length > 0 ? seedImgs : ['']
        },
        {
          id: null,
          color: '',
          colorHex: '#6F4E37',
          colorHexTouched: false,
          price: seedPrice,
          isSale: false,
          salePrice: '',
          stockStatus: 'normal',
          images: ['']
        }
      ];
    }
    renderColorVariantsManager();
  } else {
    if (singlePanel) singlePanel.style.display = 'block';
    if (colorsPanel) colorsPanel.style.display = 'none';
  }
}

function syncModalColorVariantsFromDom() {
  modalColorVariants = modalColorVariants.map((v, idx) => {
    const nameEl = document.getElementById(`color-var-name-${idx}`);
    const hexEl = document.getElementById(`color-var-hex-${idx}`);
    const priceEl = document.getElementById(`color-var-price-${idx}`);
    const saleEl = document.getElementById(`color-var-sale-${idx}`);
    const salePriceEl = document.getElementById(`color-var-sale-price-${idx}`);
    const stockEl = document.getElementById(`color-var-stock-${idx}`);
    const imgEls = document.querySelectorAll(`.prod-color-img-input-${idx}`);
    const imgs = imgEls.length > 0 ? Array.from(imgEls).map(i => i.value) : (v.images || ['']);

    return {
      ...v,
      color: nameEl ? nameEl.value : (v.color || ''),
      colorHex: hexEl ? hexEl.value : (v.colorHex || '#143A24'),
      price: priceEl ? priceEl.value : (v.price || ''),
      isSale: saleEl ? saleEl.checked : !!v.isSale,
      salePrice: salePriceEl ? salePriceEl.value : (v.salePrice || ''),
      stockStatus: stockEl ? stockEl.value : (v.stockStatus || 'normal'),
      images: imgs.length > 0 ? imgs : ['']
    };
  });
}

function onColorNameInput(idx, val) {
  if (!modalColorVariants[idx]) return;
  modalColorVariants[idx].color = val;
  if (!modalColorVariants[idx].colorHexTouched) {
    const guessed = guessAdminColorHex(val);
    modalColorVariants[idx].colorHex = guessed;
    const hexEl = document.getElementById(`color-var-hex-${idx}`);
    if (hexEl) hexEl.value = guessed;
  }
}

function onColorHexInput(idx, val) {
  if (!modalColorVariants[idx]) return;
  modalColorVariants[idx].colorHex = val;
  modalColorVariants[idx].colorHexTouched = true;
}

function renderColorVariantsManager() {
  const container = document.getElementById('color-variants-list');
  if (!container) return;

  container.innerHTML = modalColorVariants.map((v, idx) => {
    const imgs = (Array.isArray(v.images) && v.images.length > 0) ? v.images : [''];
    const imgsHtml = imgs.map((img, imgIdx) => {
      const preview = (img || '').trim();
      return `
        <div style="display:flex; align-items:center; gap:6px;">
          <span style="font-size:0.75rem; font-weight:700; color:${imgIdx === 0 ? 'var(--color-secondary)' : '#999'}; min-width:16px;">${imgIdx === 0 ? '★' : (imgIdx + 1)}</span>
          ${preview ? `<img src="${escapeAdminHtml(preview)}" alt="" onerror="this.style.display='none'" style="width:28px; height:28px; object-fit:contain; border-radius:4px; border:1px solid var(--color-border); background:#fff;">` : ''}
          <input type="text" class="admin-input prod-color-img-input-${idx}" value="${escapeAdminHtml(img)}" placeholder="img/foto-color.webp" style="flex:1; font-size:0.82rem;">
          ${imgs.length > 1 ? `<button type="button" onclick="removeColorImageInput(${idx}, ${imgIdx})" style="background:none; border:none; color:#d32f2f; cursor:pointer; font-size:0.95rem; padding:2px;" title="Quitar esta foto"><i class="fa-solid fa-circle-xmark"></i></button>` : ''}
        </div>`;
    }).join('');

    return `
    <div style="background:#fbfaf8; border:1px solid var(--color-border); border-radius:10px; padding:14px;">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:10px; padding-bottom:8px; border-bottom:2px solid var(--color-primary);">
        <span style="font-weight:800; color:var(--color-primary); font-size:0.9rem;">Color #${idx + 1}</span>
        ${modalColorVariants.length > 1 ? `<button type="button" class="btn btn-outline btn-sm" style="color:#d32f2f; border-color:#d32f2f; padding:3px 8px; font-size:0.74rem;" onclick="removeColorVariantRow(${idx})"><i class="fa-solid fa-trash"></i> Quitar color</button>` : ''}
      </div>

      <div style="display:grid; grid-template-columns: 1fr auto 130px; gap:10px; align-items:end; margin-bottom:10px;">
        <div>
          <label style="font-size:0.78rem; font-weight:600;">Nombre del Color:</label>
          <input type="text" id="color-var-name-${idx}" class="admin-input" value="${escapeAdminHtml(v.color)}" oninput="onColorNameInput(${idx}, this.value)" placeholder="Ej. Negro, Marrón, Verde..." style="margin-top:3px;">
        </div>
        <div>
          <label style="font-size:0.78rem; font-weight:600; display:block;">Muestra:</label>
          <input type="color" id="color-var-hex-${idx}" value="${escapeAdminHtml(v.colorHex || '#143A24')}" oninput="onColorHexInput(${idx}, this.value)" style="width:42px; height:36px; padding:2px; border:1px solid var(--color-border); border-radius:6px; background:#fff; cursor:pointer; margin-top:3px;">
        </div>
        <div>
          <label style="font-size:0.78rem; font-weight:600;">Precio ($ ARS):</label>
          <input type="number" id="color-var-price-${idx}" class="admin-input" value="${escapeAdminHtml(v.price)}" placeholder="Ej. 11000" style="margin-top:3px;">
        </div>
      </div>

      <div style="margin-bottom:10px;">
        <label style="font-size:0.78rem; font-weight:600;">Imágenes de este color (la primera ★ es portada):</label>
        <div style="display:flex; flex-direction:column; gap:6px; margin-top:4px;">${imgsHtml}</div>
        <button type="button" class="btn btn-outline btn-sm" style="margin-top:6px; font-size:0.74rem; padding:4px 10px;" onclick="addColorImageInput(${idx})">
          <i class="fa-solid fa-plus"></i> Agregar otra foto de este color
        </button>
      </div>

      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px; align-items:center;">
        <div style="background:#fff8e1; padding:8px 10px; border-radius:6px; border:1px solid #ffe082;">
          <div style="display:flex; align-items:center; gap:8px;">
            <label class="toggle-switch" style="transform:scale(0.85);">
              <input type="checkbox" id="color-var-sale-${idx}" ${v.isSale ? 'checked' : ''}>
              <span class="slider" style="background-color:#ccc;"></span>
            </label>
            <span style="font-size:0.76rem; font-weight:700; color:#b78103;">¡Oferta!</span>
          </div>
          <input type="number" id="color-var-sale-price-${idx}" class="admin-input" value="${escapeAdminHtml(v.salePrice)}" placeholder="Precio Oferta ($)" style="margin-top:6px; font-size:0.8rem;">
        </div>
        <div>
          <label style="font-size:0.78rem; font-weight:600;">Stock de este color:</label>
          <select id="color-var-stock-${idx}" class="admin-input" style="margin-top:4px; font-weight:600; font-size:0.8rem;">
            <option value="normal" ${v.stockStatus === 'normal' ? 'selected' : ''}>🟢 Normal</option>
            <option value="ultimas" ${v.stockStatus === 'ultimas' ? 'selected' : ''}>🔥 ¡Últimas unidades!</option>
            <option value="sinstock" ${v.stockStatus === 'sinstock' ? 'selected' : ''}>🚫 Sin stock</option>
          </select>
        </div>
      </div>
    </div>`;
  }).join('');
}

function addColorVariantRow() {
  syncModalColorVariantsFromDom();
  const lastPrice = modalColorVariants.length > 0 ? modalColorVariants[modalColorVariants.length - 1].price : '';
  modalColorVariants.push({
    id: null,
    color: '',
    colorHex: '#143A24',
    colorHexTouched: false,
    price: lastPrice,
    isSale: false,
    salePrice: '',
    stockStatus: 'normal',
    images: ['']
  });
  renderColorVariantsManager();
}

function removeColorVariantRow(idx) {
  syncModalColorVariantsFromDom();
  if (modalColorVariants.length <= 1) {
    showToast("Debe haber al menos 1 color en modo multicolor.");
    return;
  }
  modalColorVariants.splice(idx, 1);
  renderColorVariantsManager();
}

function addColorImageInput(varIdx) {
  syncModalColorVariantsFromDom();
  const v = modalColorVariants[varIdx];
  if (!v) return;
  if (v.images.length >= 5) {
    showToast("Máximo 5 imágenes por color.");
    return;
  }
  v.images.push('');
  renderColorVariantsManager();
}

function removeColorImageInput(varIdx, imgIdx) {
  syncModalColorVariantsFromDom();
  const v = modalColorVariants[varIdx];
  if (!v) return;
  v.images.splice(imgIdx, 1);
  if (v.images.length === 0) v.images.push('');
  renderColorVariantsManager();
}

function toggleModalYerbaVersionFields() {
  const mode = document.getElementById('prod-yerba-versions')?.value || 'both';
  const panel1kg = document.getElementById('modal-panel-1kg');
  const panel500g = document.getElementById('modal-panel-500g');

  if (panel1kg) panel1kg.style.display = (mode === 'both' || mode === '1kg') ? 'block' : 'none';
  if (panel500g) panel500g.style.display = (mode === 'both' || mode === '500g') ? 'block' : 'none';
}

function renderImageInputs(targetKey, imagesList) {
  const container = document.getElementById(`prod-images-list-${targetKey}`);
  if (!container) return;

  const list = Array.isArray(imagesList) && imagesList.length > 0 ? imagesList : [''];
  container.innerHTML = list.map((img, idx) => `
    <div style="display:flex; align-items:center; gap:6px;">
      <span style="font-size:0.75rem; font-weight:700; color:${idx === 0 ? 'var(--color-secondary)' : '#999'}; min-width:16px;">${idx === 0 ? '★' : (idx + 1)}</span>
      <input type="text" class="admin-input prod-image-input-${targetKey}" value="${img || ''}" placeholder="img/foto-${targetKey}.webp" style="flex:1; font-size:0.82rem;">
      ${list.length > 1 ? `<button type="button" onclick="removeImageInput('${targetKey}', ${idx})" style="background:none; border:none; color:#d32f2f; cursor:pointer; font-size:0.95rem; padding:2px;" title="Quitar esta foto"><i class="fa-solid fa-circle-xmark"></i></button>` : ''}
    </div>
  `).join('');
}

function addImageInput(targetKey = '1kg') {
  const inputs = document.querySelectorAll(`.prod-image-input-${targetKey}`);
  if (inputs.length >= 5) {
    showToast("Máximo 5 imágenes por versión.");
    return;
  }
  const currentImages = Array.from(inputs).map(i => i.value);
  currentImages.push('');
  renderImageInputs(targetKey, currentImages);
}

function removeImageInput(targetKey, idx) {
  const inputs = document.querySelectorAll(`.prod-image-input-${targetKey}`);
  const currentImages = Array.from(inputs).map(i => i.value);
  currentImages.splice(idx, 1);
  if (currentImages.length === 0) currentImages.push('');
  renderImageInputs(targetKey, currentImages);
}

function getImageInputValues(targetKey) {
  const inputs = document.querySelectorAll(`.prod-image-input-${targetKey}`);
  return Array.from(inputs).map(i => i.value.trim()).filter(v => v.length > 0);
}

function openAddProductModal() {
  document.getElementById('modal-form-title').textContent = "Agregar Nuevo Producto";
  document.getElementById('edit-group-key').value = "";
  document.getElementById('add-product-form').reset();
  document.getElementById('prod-category').value = 'yerbas';
  document.getElementById('prod-yerba-versions').value = 'both';
  if (document.getElementById('prod-color-mode')) document.getElementById('prod-color-mode').value = 'single';
  modalColorVariants = [];
  window._editingSingleProdId = null;
  renderImageInputs('1kg', ['']);
  renderImageInputs('500g', ['']);
  renderImageInputs('single', ['']);
  toggleModalCategoryFields();
  document.getElementById('add-prod-modal').classList.add('active');
}

function editAdminGroupModal(groupKey) {
  const allGroups = buildAdminProductGroups(adminProducts);
  const g = allGroups.find(item => item.groupKey === groupKey);
  if (!g) return;

  document.getElementById('modal-form-title').textContent = `Editar: ${g.baseTitle}`;
  document.getElementById('edit-group-key').value = g.groupKey;
  document.getElementById('prod-title').value = g.baseTitle;
  document.getElementById('prod-short-desc').value = g.shortDesc || '';
  modalColorVariants = [];
  window._editingSingleProdId = null;

  if (g.isYerba) {
    document.getElementById('prod-category').value = 'yerbas';
    document.getElementById('prod-yerba-versions').value = g.activeVersions;
    if (document.getElementById('prod-color-mode')) document.getElementById('prod-color-mode').value = 'single';

    const v1 = g.variants['1kg'];
    document.getElementById('prod-price-1kg').value = v1 ? v1.price : '';
    document.getElementById('prod-sale-1kg').checked = v1 ? !!v1.isSale : false;
    document.getElementById('prod-sale-price-1kg').value = (v1 && v1.salePrice) ? v1.salePrice : '';
    document.getElementById('prod-stock-1kg').value = v1 ? (v1.stockStatus || (v1.isUrgent ? 'ultimas' : 'normal')) : 'normal';
    renderImageInputs('1kg', v1 ? (v1.images && v1.images.length > 0 ? v1.images : [v1.image || '']) : ['']);

    const v5 = g.variants['500g'];
    document.getElementById('prod-price-500g').value = v5 ? v5.price : '';
    document.getElementById('prod-sale-500g').checked = v5 ? !!v5.isSale : false;
    document.getElementById('prod-sale-price-500g').value = (v5 && v5.salePrice) ? v5.salePrice : '';
    document.getElementById('prod-stock-500g').value = v5 ? (v5.stockStatus || (v5.isUrgent ? 'ultimas' : 'normal')) : 'normal';
    renderImageInputs('500g', v5 ? (v5.images && v5.images.length > 0 ? v5.images : [v5.image || '']) : ['']);

    renderImageInputs('single', ['']);
  } else if (g.isColorGroup) {
    document.getElementById('prod-category').value = adminNonYerbaCat(g.category);
    if (document.getElementById('prod-color-mode')) document.getElementById('prod-color-mode').value = 'colors';
    const cKeys = (g.colorKeys && g.colorKeys.length) ? g.colorKeys : Object.keys(g.variants);
    modalColorVariants = cKeys.map(cKey => {
      const cv = g.variants[cKey];
      return {
        id: cv.id,
        color: cv.color || '',
        colorHex: cv.colorHex || guessAdminColorHex(cv.color),
        colorHexTouched: !!cv.colorHex,
        price: cv.price != null ? cv.price : '',
        isSale: !!cv.isSale,
        salePrice: cv.salePrice || '',
        stockStatus: cv.stockStatus || (cv.isUrgent ? 'ultimas' : 'normal'),
        images: (cv.images && cv.images.length > 0) ? [...cv.images] : [cv.image || '']
      };
    });
    renderColorVariantsManager();
    renderImageInputs('1kg', ['']);
    renderImageInputs('500g', ['']);
    renderImageInputs('single', ['']);
  } else {
    const p = g.variants.single;
    window._editingSingleProdId = p ? p.id : null;
    document.getElementById('prod-category').value = adminNonYerbaCat(g.category);
    if (document.getElementById('prod-color-mode')) document.getElementById('prod-color-mode').value = 'single';
    document.getElementById('prod-price-single').value = p.price || '';
    document.getElementById('prod-sale-single').checked = !!p.isSale;
    document.getElementById('prod-sale-price-single').value = p.salePrice || '';
    document.getElementById('prod-stock-single').value = p.stockStatus || (p.isUrgent ? 'ultimas' : 'normal');
    renderImageInputs('single', (p.images && p.images.length > 0) ? p.images : [p.image || '']);
    renderImageInputs('1kg', ['']);
    renderImageInputs('500g', ['']);
  }

  toggleModalCategoryFields();
  document.getElementById('add-prod-modal').classList.add('active');
}

function closeAddProductModal() {
  document.getElementById('add-prod-modal').classList.remove('active');
}

function handleSaveProduct(e) {
  e.preventDefault();
  const editGroupKey = document.getElementById('edit-group-key').value;
  const rawTitle = document.getElementById('prod-title').value.trim();
  const category = document.getElementById('prod-category').value;
  const baseTitle = category === 'yerbas'
    ? rawTitle.replace(/\s*\b(1\s*kg|500\s*g)\b\s*/gi, '').trim()
    : rawTitle;
  const shortDesc = document.getElementById('prod-short-desc').value.trim();

  const allGroups = buildAdminProductGroups(adminProducts);
  const existingGroupIdx = editGroupKey ? allGroups.findIndex(g => g.groupKey === editGroupKey) : -1;
  const existingGroup = existingGroupIdx !== -1 ? allGroups[existingGroupIdx] : null;

  if (category !== 'yerbas') {
    const colorMode = document.getElementById('prod-color-mode')?.value || 'single';
    const weightVal = adminCatWeight(category);

    if (colorMode === 'colors') {
      syncModalColorVariantsFromDom();
      if (modalColorVariants.length === 0) {
        showToast("Agregá al menos un color para el producto.");
        return;
      }

      const seenColorSlugs = new Set();
      let nextId = getNextProductId();
      const newVariants = {};
      const colorKeys = [];
      const colorGroupKey = `color_${normalizeAdminSlug(category)}_${normalizeAdminSlug(baseTitle)}`;

      for (let i = 0; i < modalColorVariants.length; i++) {
        const v = modalColorVariants[i];
        const colorName = (v.color || '').trim();
        if (!colorName) {
          showToast(`Indicá el nombre del Color #${i + 1}.`);
          return;
        }
        const cSlug = normalizeAdminSlug(colorName);
        if (seenColorSlugs.has(cSlug)) {
          showToast(`El color "${colorName}" está repetido. Usá nombres distintos.`);
          return;
        }
        seenColorSlugs.add(cSlug);

        const cleanImgs = (Array.isArray(v.images) ? v.images : []).map(s => s.trim()).filter(Boolean);
        if (cleanImgs.length === 0) {
          showToast(`Agregá al menos una imagen para el color "${colorName}".`);
          return;
        }

        const price = parseFloat(v.price) || 0;
        const isSale = !!v.isSale;
        const salePrice = parseFloat(v.salePrice) || null;
        const stockStatus = v.stockStatus || 'normal';
        const colorHex = (v.colorHex || '').trim() || guessAdminColorHex(colorName);
        const existingId = v.id ? Number(v.id) : null;

        colorKeys.push(cSlug);
        newVariants[cSlug] = {
          id: existingId || nextId++,
          title: `${baseTitle} (${colorName})`,
          baseTitle: baseTitle,
          color: colorName,
          colorHex: colorHex,
          colorGroup: colorGroupKey,
          price: price,
          category: category,
          image: cleanImgs[0],
          images: cleanImgs,
          shortDesc: shortDesc,
          fullDesc: shortDesc,
          isUrgent: stockStatus === 'ultimas',
          stockStatus: stockStatus,
          isSale: isSale,
          salePrice: salePrice,
          weight: weightVal,
          badge: weightVal
        };
      }

      const newGroup = {
        groupKey: colorGroupKey,
        isYerba: false,
        isColorGroup: true,
        category: category,
        baseTitle: baseTitle,
        shortDesc: shortDesc,
        variants: newVariants,
        colorKeys: colorKeys,
        activeVersions: 'colors'
      };

      if (existingGroupIdx !== -1) {
        allGroups[existingGroupIdx] = newGroup;
      } else {
        allGroups.push(newGroup);
      }
    } else {
      const price = parseFloat(document.getElementById('prod-price-single').value) || 0;
      const images = getImageInputValues('single');
      if (images.length === 0) {
        showToast("Agregá al menos una imagen para el producto.");
        return;
      }
      const image = images[0];
      const isSale = document.getElementById('prod-sale-single').checked;
      const salePrice = parseFloat(document.getElementById('prod-sale-price-single').value) || null;
      const stockStatus = document.getElementById('prod-stock-single').value;

      const existingProd = existingGroup
        ? (existingGroup.variants.single || Object.values(existingGroup.variants)[0])
        : null;
      const prodObj = {
        id: existingProd ? existingProd.id : getNextProductId(),
        title: baseTitle,
        price: price,
        category: category,
        image: image,
        images: images,
        shortDesc: shortDesc,
        fullDesc: shortDesc,
        isUrgent: stockStatus === 'ultimas',
        stockStatus: stockStatus,
        isSale: isSale,
        salePrice: salePrice,
        weight: weightVal,
        badge: weightVal
      };

      const newGroup = {
        groupKey: 'single_' + prodObj.id,
        isYerba: false,
        isColorGroup: false,
        category: category,
        baseTitle: prodObj.title,
        shortDesc: shortDesc,
        variants: { single: prodObj },
        activeVersions: 'single'
      };

      if (existingGroupIdx !== -1) {
        allGroups[existingGroupIdx] = newGroup;
      } else {
        allGroups.push(newGroup);
      }
    }
  } else {
    // YERBAS: 1kg, 500g, or Both with independent images!
    const versionsMode = document.getElementById('prod-yerba-versions').value;
    const include1kg = (versionsMode === 'both' || versionsMode === '1kg');
    const include500g = (versionsMode === 'both' || versionsMode === '500g');

    const newVariants = {};
    let nextId = getNextProductId();

    if (include1kg) {
      const imgs1 = getImageInputValues('1kg');
      if (imgs1.length === 0) {
        showToast("Agregá al menos una imagen para la versión de 1 kg.");
        return;
      }
      const price1 = parseFloat(document.getElementById('prod-price-1kg').value) || 0;
      const sale1 = document.getElementById('prod-sale-1kg').checked;
      const salePrice1 = parseFloat(document.getElementById('prod-sale-price-1kg').value) || null;
      const stock1 = document.getElementById('prod-stock-1kg').value;
      const old1 = existingGroup && existingGroup.variants['1kg'];

      newVariants['1kg'] = {
        id: old1 ? old1.id : nextId++,
        title: `${baseTitle} 1kg`,
        price: price1,
        category: '1kg',
        image: imgs1[0],
        images: imgs1,
        shortDesc: shortDesc,
        fullDesc: shortDesc,
        isUrgent: stock1 === 'ultimas',
        stockStatus: stock1,
        isSale: sale1,
        salePrice: salePrice1,
        weight: '1 kg',
        badge: '1 kg'
      };
    }

    if (include500g) {
      const imgs5 = getImageInputValues('500g');
      if (imgs5.length === 0) {
        showToast("Agregá al menos una imagen para la versión de 500 g.");
        return;
      }
      const price5 = parseFloat(document.getElementById('prod-price-500g').value) || 0;
      const sale5 = document.getElementById('prod-sale-500g').checked;
      const salePrice5 = parseFloat(document.getElementById('prod-sale-price-500g').value) || null;
      const stock5 = document.getElementById('prod-stock-500g').value;
      const old5 = existingGroup && existingGroup.variants['500g'];

      newVariants['500g'] = {
        id: old5 ? old5.id : nextId++,
        title: `${baseTitle} 500g`,
        price: price5,
        category: '500g',
        image: imgs5[0],
        images: imgs5,
        shortDesc: shortDesc,
        fullDesc: shortDesc,
        isUrgent: stock5 === 'ultimas',
        stockStatus: stock5,
        isSale: sale5,
        salePrice: salePrice5,
        weight: '500 g',
        badge: '500 g'
      };
    }

    const newGroup = {
      groupKey: 'yerba_' + baseTitle.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, '_'),
      isYerba: true,
      category: 'yerbas',
      baseTitle: baseTitle,
      shortDesc: shortDesc,
      variants: newVariants,
      activeVersions: versionsMode
    };

    if (existingGroupIdx !== -1) {
      allGroups[existingGroupIdx] = newGroup;
    } else {
      allGroups.push(newGroup);
    }
  }

  adminProducts = rebuildProductsFromGroupsOrder(allGroups);
  localStorage.setItem('yerbazo_products', JSON.stringify(adminProducts));
  localStorage.setItem('yerbazo_local_edited', 'true');
  renderAdminProductsTable();
  closeAddProductModal();
  syncToFirebaseCloud();
}

// DISCOUNT COUPONS MANAGEMENT
function loadAdminCoupons() {
  const saved = localStorage.getItem('yerbazo_coupons');
  if (saved !== null) {
    try {
      const parsed = JSON.parse(saved);
      adminCoupons = sanitizeAdminCoupons(parsed);
    } catch (e) {
      adminCoupons = sanitizeAdminCoupons(DEFAULT_COUPONS);
    }
  } else if (!adminCoupons || adminCoupons.length === 0) {
    adminCoupons = sanitizeAdminCoupons(DEFAULT_COUPONS);
  }
  renderAdminCouponsTable();
}

function renderAdminCouponsTable() {
  const tbody = document.getElementById('admin-coupons-table-body');
  if (!tbody) return;

  if (!adminCoupons || adminCoupons.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="4" style="text-align:center; padding:32px 16px; color:var(--color-text-muted);">
          <i class="fa-solid fa-ticket" style="font-size:2.2rem; opacity:0.35; margin-bottom:10px; display:block;"></i>
          <p style="font-size:0.95rem; font-weight:600; margin-bottom:12px;">No hay códigos de descuento configurados.</p>
          <button type="button" class="btn btn-dark btn-sm" onclick="openAddCouponModal()">
            <i class="fa-solid fa-plus"></i> Crear Nuevo Código
          </button>
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = adminCoupons.map(c => `
    <tr id="coupon-row-${c.id}">
      <td>
        <input type="text" class="admin-input" id="coupon-code-${c.id}" value="${c.code || ''}" placeholder="EJ: YERBA10" style="text-transform:uppercase; font-weight:700; max-width:220px; font-size:0.92rem;" oninput="this.value = this.value.toUpperCase()">
      </td>
      <td>
        <div style="display:flex; align-items:center; gap:8px;">
          <input type="number" class="admin-input price-input" id="coupon-discount-${c.id}" value="${c.discount || 10}" min="1" max="100" style="width:90px; font-weight:700;">
          <span style="font-weight:700; color:var(--color-primary); font-size:0.9rem;">% OFF</span>
        </div>
      </td>
      <td>
        <select class="admin-input" id="coupon-active-${c.id}" style="width:130px; font-weight:700; padding:6px 10px; font-size:0.85rem;">
          <option value="true" ${c.active !== false ? 'selected' : ''}>🟢 Activo</option>
          <option value="false" ${c.active === false ? 'selected' : ''}>🔴 Inactivo</option>
        </select>
      </td>
      <td>
        <button type="button" class="btn btn-outline btn-sm" style="color:#d32f2f; border-color:#d32f2f;" onclick="deleteCoupon(${c.id})" title="Eliminar cupón">
          <i class="fa-solid fa-trash"></i> Eliminar
        </button>
      </td>
    </tr>
  `).join('');
}

async function saveAllCoupons() {
  const updatedCoupons = [];
  const seenCodes = new Set();

  for (let i = 0; i < adminCoupons.length; i++) {
    const c = adminCoupons[i];
    const codeEl = document.getElementById(`coupon-code-${c.id}`);
    const discEl = document.getElementById(`coupon-discount-${c.id}`);
    const actEl = document.getElementById(`coupon-active-${c.id}`);

    const code = codeEl ? codeEl.value.trim().toUpperCase() : (c.code || '').trim().toUpperCase();
    const discount = discEl ? (parseFloat(discEl.value) || 10) : (parseFloat(c.discount) || 10);
    const active = actEl ? (actEl.value === 'true') : (c.active !== false);

    if (!code) {
      showToast("⚠️ Hay un cupón sin código. Por favor completá el código o eliminalo.", 4000);
      codeEl?.focus();
      return;
    }

    if (seenCodes.has(code)) {
      showToast(`⚠️ El código '${code}' está repetido. Usá nombres únicos.`, 4000);
      codeEl?.focus();
      return;
    }
    seenCodes.add(code);

    updatedCoupons.push({
      id: c.id,
      code: code,
      discount: Math.min(100, Math.max(1, discount)),
      active: active
    });
  }

  adminCoupons = updatedCoupons;
  localStorage.setItem('yerbazo_coupons', JSON.stringify(adminCoupons));
  renderAdminCouponsTable();
  await syncToFirebaseCloud();
  showToast("¡Códigos de descuento guardados y sincronizados con éxito!");
}

function openAddCouponModal() {
  const title = document.getElementById('coupon-modal-title');
  if (title) title.textContent = "Crear Código de Descuento";
  const idInput = document.getElementById('edit-coupon-id');
  if (idInput) idInput.value = "";
  const form = document.getElementById('add-coupon-form');
  if (form) form.reset();
  const modal = document.getElementById('add-coupon-modal');
  if (modal) modal.classList.add('active');
  setTimeout(() => {
    document.getElementById('coupon-code-input')?.focus();
  }, 100);
}

function closeAddCouponModal() {
  const modal = document.getElementById('add-coupon-modal');
  if (modal) modal.classList.remove('active');
}

async function handleSaveCoupon(e) {
  if (e) e.preventDefault();
  const codeInput = document.getElementById('coupon-code-input');
  const discountInput = document.getElementById('coupon-discount-input');
  if (!codeInput || !discountInput) return;

  const code = codeInput.value.trim().toUpperCase();
  const discount = Math.min(100, Math.max(1, parseFloat(discountInput.value) || 10));

  if (!code) {
    showToast("⚠️ Ingresá el nombre del código de descuento.", 3000);
    codeInput.focus();
    return;
  }

  // Check if already in list
  const exists = adminCoupons.some(c => c.code.toUpperCase() === code);
  if (exists) {
    showToast(`⚠️ El código '${code}' ya existe en la lista.`, 4000);
    return;
  }

  const newId = Date.now();
  adminCoupons.push({
    id: newId,
    code: code,
    discount: discount,
    active: true
  });

  localStorage.setItem('yerbazo_coupons', JSON.stringify(adminCoupons));
  renderAdminCouponsTable();
  closeAddCouponModal();
  await syncToFirebaseCloud();
  showToast(`¡Cupón '${code}' (${discount}% OFF) creado y guardado!`);
}

async function deleteCoupon(id) {
  const numericId = Number(id);
  const found = adminCoupons.find(item => Number(item.id) === numericId || String(item.id) === String(id));
  const codeName = found ? found.code : "seleccionado";

  if (confirm(`¿Estás seguro de eliminar el código de descuento "${codeName}"?`)) {
    adminCoupons = adminCoupons.filter(item => Number(item.id) !== numericId && String(item.id) !== String(id));
    localStorage.setItem('yerbazo_coupons', JSON.stringify(adminCoupons));
    renderAdminCouponsTable();
    await syncToFirebaseCloud();
    showToast(`Código "${codeName}" eliminado correctamente.`);
  }
}

// PROMOS ESPECIALES (REGALO AL LLEGAR A X KG DE YERBA)
function sanitizeAdminPromos(list) {
  if (!Array.isArray(list)) return [];
  return list
    .filter(p => p && typeof p === 'object')
    .map((p, idx) => ({
      id: (p.id !== undefined && p.id !== null && !isNaN(Number(p.id))) ? Number(p.id) : (Date.now() + idx),
      name: String(p.name || 'Promo').trim() || 'Promo',
      active: p.active !== false,
      minKg: Math.max(0.5, Math.round((parseFloat(p.minKg) || 4) * 2) / 2),
      giftProductId: Number(p.giftProductId) || null,
      giftQty: Math.max(1, parseInt(p.giftQty, 10) || 1)
    }));
}

function loadAdminPromos() {
  const saved = localStorage.getItem('yerbazo_promos');
  if (saved !== null) {
    try {
      adminPromos = sanitizeAdminPromos(JSON.parse(saved));
    } catch (e) {
      adminPromos = [];
    }
  }
  renderAdminPromosTable();
}

function getAdminGiftCandidates() {
  return (adminProducts || []).filter(p => p && p.id !== undefined && p.title);
}

function renderAdminPromosTable() {
  const tbody = document.getElementById('admin-promos-table-body');
  if (!tbody) return;

  if (!adminPromos || adminPromos.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align:center; padding:32px 16px; color:var(--color-text-muted);">
          <i class="fa-solid fa-gift" style="font-size:2.2rem; opacity:0.35; margin-bottom:10px; display:block;"></i>
          <p style="font-size:0.95rem; font-weight:600; margin-bottom:12px;">No hay promos configuradas.</p>
          <button type="button" class="btn btn-dark btn-sm" onclick="addAdminPromo()">
            <i class="fa-solid fa-plus"></i> Crear Nueva Promo
          </button>
        </td>
      </tr>
    `;
    return;
  }

  const candidates = getAdminGiftCandidates();

  tbody.innerHTML = adminPromos.map(pr => {
    const options = candidates.map(p => `<option value="${p.id}" ${Number(p.id) === Number(pr.giftProductId) ? 'selected' : ''}>${escapeAdminHtml(p.title)}</option>`).join('');
    const missing = pr.giftProductId && !candidates.some(p => Number(p.id) === Number(pr.giftProductId));
    return `
    <tr id="promo-row-${pr.id}">
      <td>
        <input type="text" class="admin-input" id="promo-name-${pr.id}" value="${escapeAdminHtml(pr.name)}" placeholder="Ej. Reposa mate de regalo" style="max-width:240px; font-weight:700; font-size:0.92rem;">
      </td>
      <td>
        <div style="display:flex; align-items:center; gap:8px;">
          <input type="number" class="admin-input price-input" id="promo-minkg-${pr.id}" value="${pr.minKg}" min="0.5" step="0.5" style="width:90px; font-weight:700;">
          <span style="font-weight:700; color:var(--color-primary); font-size:0.9rem;">kg</span>
        </div>
      </td>
      <td>
        <select class="admin-input" id="promo-gift-${pr.id}" style="max-width:260px; font-weight:600; padding:6px 10px; font-size:0.85rem;">
          <option value="" ${!pr.giftProductId ? 'selected' : ''}>— Elegí un producto —</option>
          ${missing ? `<option value="${pr.giftProductId}" selected>⚠️ Producto #${pr.giftProductId} (ya no existe)</option>` : ''}
          ${options}
        </select>
      </td>
      <td>
        <input type="number" class="admin-input price-input" id="promo-qty-${pr.id}" value="${pr.giftQty}" min="1" step="1" style="width:70px; font-weight:700;">
      </td>
      <td>
        <select class="admin-input" id="promo-active-${pr.id}" style="width:130px; font-weight:700; padding:6px 10px; font-size:0.85rem;">
          <option value="true" ${pr.active !== false ? 'selected' : ''}>🟢 Activa</option>
          <option value="false" ${pr.active === false ? 'selected' : ''}>🔴 Inactiva</option>
        </select>
      </td>
      <td>
        <button type="button" class="btn btn-outline btn-sm" style="color:#d32f2f; border-color:#d32f2f;" onclick="deleteAdminPromo(${pr.id})" title="Eliminar promo">
          <i class="fa-solid fa-trash"></i> Eliminar
        </button>
      </td>
    </tr>
  `;
  }).join('');
}

function readAdminPromosFromDom() {
  return adminPromos.map(pr => {
    const nameEl = document.getElementById(`promo-name-${pr.id}`);
    const kgEl = document.getElementById(`promo-minkg-${pr.id}`);
    const giftEl = document.getElementById(`promo-gift-${pr.id}`);
    const qtyEl = document.getElementById(`promo-qty-${pr.id}`);
    const actEl = document.getElementById(`promo-active-${pr.id}`);
    return {
      id: pr.id,
      name: nameEl ? nameEl.value : pr.name,
      minKg: kgEl ? kgEl.value : pr.minKg,
      giftProductId: giftEl ? giftEl.value : pr.giftProductId,
      giftQty: qtyEl ? qtyEl.value : pr.giftQty,
      active: actEl ? actEl.value === 'true' : pr.active
    };
  });
}

function addAdminPromo() {
  adminPromos = sanitizeAdminPromos(readAdminPromosFromDom());
  const reposa = (adminProducts || []).find(p => /reposa\s*mate/i.test(p.title || ''));
  adminPromos.push({
    id: Date.now(),
    name: reposa ? `${reposa.title} de regalo` : 'Nueva promo',
    active: true,
    minKg: 4,
    giftProductId: reposa ? Number(reposa.id) : null,
    giftQty: 1
  });
  renderAdminPromosTable();
  showToast("Promo agregada. Revisá los datos y tocá \"Guardar Cambios\".", 4000);
}

async function saveAllPromos() {
  const updated = sanitizeAdminPromos(readAdminPromosFromDom());
  for (const pr of updated) {
    if (!pr.giftProductId || !(adminProducts || []).some(p => Number(p.id) === Number(pr.giftProductId))) {
      showToast(`⚠️ La promo "${pr.name}" no tiene un producto de regalo válido.`, 4500);
      document.getElementById(`promo-gift-${pr.id}`)?.focus();
      return;
    }
  }
  adminPromos = updated;
  localStorage.setItem('yerbazo_promos', JSON.stringify(adminPromos));
  renderAdminPromosTable();
  await syncToFirebaseCloud();
  showToast("¡Promos guardadas y sincronizadas con éxito!");
}

async function deleteAdminPromo(id) {
  const found = adminPromos.find(p => Number(p.id) === Number(id));
  const name = found ? found.name : 'seleccionada';
  if (!confirm(`¿Estás seguro de eliminar la promo "${name}"?`)) return;
  adminPromos = sanitizeAdminPromos(readAdminPromosFromDom()).filter(p => Number(p.id) !== Number(id));
  localStorage.setItem('yerbazo_promos', JSON.stringify(adminPromos));
  renderAdminPromosTable();
  await syncToFirebaseCloud();
  showToast(`Promo "${name}" eliminada.`);
}

// ASESOR PERSONALIZADO (QUIZ) DECISION TREE MANAGEMENT
let adminQuizRules = {};

function escapeAdminHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function loadAdminQuizQuestions() {
  const savedTree = localStorage.getItem('yerbazo_quiz_tree');
  if (savedTree) {
    try {
      const isObsolete = savedTree.includes("sin polvo") || savedTree.includes("¿Qué valorás más?");
      if (!isObsolete) {
        const parsed = JSON.parse(savedTree);
        if (parsed && Array.isArray(parsed.questions) && parsed.questions.length > 0) {
          adminQuizTree = parsed;
        }
      }
    } catch (e) {
      adminQuizTree = null;
    }
  }

  if (!adminQuizTree) {
    adminQuizTree = JSON.parse(JSON.stringify(DEFAULT_QUIZ_TREE));
    localStorage.setItem('yerbazo_quiz_tree', JSON.stringify(adminQuizTree));
  }

  syncLegacyQuizQuestions();
  renderAdminQuizTree();
  validateQuizTree();
}

function renderAdminQuizTree() {
  const container = document.getElementById('quiz-questions-container');
  if (!container || !adminQuizTree) return;

  if (!adminQuizTree.questions || adminQuizTree.questions.length === 0) {
    container.innerHTML = `<div style="text-align:center; padding:30px; color:var(--color-text-muted);">No hay preguntas configuradas en el árbol. Hacé clic en "Agregar Pregunta" o "Restaurar Inicial".</div>`;
    return;
  }

  container.innerHTML = adminQuizTree.questions.map((q, qIndex) => {
    const isStart = adminQuizTree.startQuestionId === q.id;
    const otherQuestions = adminQuizTree.questions.filter(item => item.id !== q.id);

    const optionsHtml = (q.options || []).map((opt, optIndex) => {
      const isQuestionAction = opt.action === 'question';
      const isResultAction = opt.action === 'result';
      const isVarietySelected = YERBA_VARIETIES.some(v => v.name === opt.resultName);
      const selectedResultValue = isVarietySelected ? `variety:${opt.resultName}` : (opt.productIds && opt.productIds.length === 1 ? `prod:${opt.productIds[0]}` : '');

      return `
        <div class="quiz-option-item" data-opt-id="${opt.id}">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
            <div style="display:flex; align-items:center; gap:6px;">
              <span style="display:inline-block; background:var(--color-primary); color:#fff; width:24px; height:24px; line-height:24px; border-radius:50%; text-align:center; font-size:0.75rem; font-weight:700;">
                ${String.fromCharCode(65 + optIndex)}
              </span>
              <strong style="font-size:0.85rem; color:var(--color-primary);">Opción #${optIndex + 1}</strong>
            </div>
            ${q.options.length > 1 ? `
              <button class="btn btn-outline btn-sm" style="color:#d32f2f; border-color:transparent; padding:2px 8px; font-size:0.8rem;" onclick="deleteOptionFromQuestion('${q.id}', '${opt.id}')" title="Eliminar esta opción">
                <i class="fa-solid fa-trash-can"></i>
              </button>
            ` : ''}
          </div>

          <div style="margin-bottom:10px;">
            <label style="font-size:0.8rem; font-weight:600; color:#555; display:block; margin-bottom:4px;">Texto de la respuesta visible al cliente:</label>
            <input type="text" class="admin-input" value="${escapeAdminHtml(opt.text)}" placeholder="Ej. Con palo (estilo argentino)" onchange="onOptionTextChange('${q.id}', '${opt.id}', this.value)" oninput="onOptionTextChange('${q.id}', '${opt.id}', this.value)">
          </div>

          <div class="quiz-dest-box">
            <div style="flex:1; min-width:200px;">
              <label style="font-size:0.78rem; font-weight:700; color:var(--color-primary); display:block; margin-bottom:4px;">¿Qué sucede al elegirla?:</label>
              <select class="admin-input" style="padding:6px 10px; font-size:0.82rem;" onchange="onOptionActionChange('${q.id}', '${opt.id}', this.value)">
                <option value="question" ${isQuestionAction ? 'selected' : ''}>➡️ Pasar a otra pregunta</option>
                <option value="result" ${isResultAction ? 'selected' : ''}>🏆 Recomendar Yerba Ganadora (1kg + 500g)</option>
              </select>
            </div>

            <div style="flex:2; min-width:250px;">
              ${isQuestionAction ? `
                <label style="font-size:0.78rem; font-weight:700; color:var(--color-primary); display:block; margin-bottom:4px;">Siguiente Pregunta destino:</label>
                <select class="admin-input" style="padding:6px 10px; font-size:0.82rem;" onchange="onOptionNextQuestionChange('${q.id}', '${opt.id}', this.value)">
                  <option value="">-- Seleccionar siguiente pregunta --</option>
                  ${otherQuestions.map(oq => `
                    <option value="${oq.id}" ${opt.nextQuestionId === oq.id ? 'selected' : ''}>
                      [${oq.id}] ${escapeAdminHtml(oq.title)}
                    </option>
                  `).join('')}
                </select>
              ` : `
                <label style="font-size:0.78rem; font-weight:700; color:var(--color-primary); display:block; margin-bottom:4px;">Yerba recomendada (Variedad final):</label>
                <select class="admin-input" style="padding:6px 10px; font-size:0.82rem;" onchange="onOptionResultSelectionChange('${q.id}', '${opt.id}', this.value)">
                  <option value="">-- Seleccionar recomendación --</option>
                  <optgroup label="Variedades Principales (Recomienda 1kg + 500g juntos)">
                    ${YERBA_VARIETIES.map(v => `
                      <option value="variety:${escapeAdminHtml(v.name)}" ${selectedResultValue === `variety:${v.name}` ? 'selected' : ''}>
                        ⭐ ${v.label}
                      </option>
                    `).join('')}
                  </optgroup>
                  <optgroup label="Productos Individuales Específicos">
                    ${adminProducts.map(p => `
                      <option value="prod:${p.id}" ${selectedResultValue === `prod:${p.id}` ? 'selected' : ''}>
                        📦 ${escapeAdminHtml(p.title)} ($${p.price})
                      </option>
                    `).join('')}
                  </optgroup>
                </select>
              `}
            </div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="quiz-tree-card ${isStart ? 'is-start' : ''}" id="quiz-qcard-${q.id}">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px; border-bottom:1px solid #f0ede6; padding-bottom:12px;">
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <span style="background:var(--color-cream-light); color:var(--color-primary); font-weight:700; font-size:0.85rem; padding:4px 10px; border-radius:4px; border:1px solid var(--color-border);">
              Pregunta [${q.id}]
            </span>
            ${isStart ? `
              <span style="background:var(--color-secondary); color:#fff; font-weight:700; font-size:0.75rem; padding:4px 8px; border-radius:4px; text-transform:uppercase; letter-spacing:0.5px;">
                <i class="fa-solid fa-play"></i> Inicio del Asesor
              </span>
            ` : `
              <button class="btn btn-outline btn-sm" style="font-size:0.75rem; padding:3px 8px;" onclick="setStartQuestion('${q.id}')">
                <i class="fa-regular fa-star"></i> Marcar como Inicio
              </button>
            `}
          </div>

          <div style="display:flex; gap:8px;">
            ${adminQuizTree.questions.length > 1 ? `
              <button class="btn btn-outline btn-sm" style="color:#d32f2f; border-color:#d32f2f;" onclick="deleteQuizQuestion('${q.id}')">
                <i class="fa-solid fa-trash"></i> Eliminar Pregunta
              </button>
            ` : ''}
          </div>
        </div>

        <div style="margin-bottom:16px;">
          <label style="font-size:0.85rem; font-weight:700; color:var(--color-primary); display:block; margin-bottom:5px;">Texto de la pregunta:</label>
          <input type="text" class="admin-input" style="font-size:0.95rem; font-weight:600;" value="${escapeAdminHtml(q.title)}" placeholder="Ej. ¿Cómo te gusta el mate?" onchange="onQuestionTitleChange('${q.id}', this.value)" oninput="onQuestionTitleChange('${q.id}', this.value)">
        </div>

        <div>
          <label style="font-size:0.85rem; font-weight:700; color:var(--color-primary); display:block; margin-bottom:8px;">Opciones de respuesta disponibles:</label>
          <div id="quiz-options-list-${q.id}">
            ${optionsHtml}
          </div>
          <button class="btn btn-outline btn-sm" style="margin-top:6px;" onclick="addOptionToQuestion('${q.id}')">
            <i class="fa-solid fa-plus"></i> Agregar Opción
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function onQuestionTitleChange(qId, val) {
  const q = adminQuizTree.questions.find(item => item.id === qId);
  if (q) {
    q.title = val.trim();
    validateQuizTree();
    const box = document.getElementById('quiz-tree-preview-box');
    if (box && box.style.display !== 'none') {
      renderQuizTreePreview();
    }
  }
}

function onOptionTextChange(qId, optId, val) {
  const q = adminQuizTree.questions.find(item => item.id === qId);
  if (!q) return;
  const opt = q.options.find(o => o.id === optId);
  if (opt) {
    opt.text = val.trim();
    validateQuizTree();
    const box = document.getElementById('quiz-tree-preview-box');
    if (box && box.style.display !== 'none') {
      renderQuizTreePreview();
    }
  }
}

function onOptionActionChange(qId, optId, newAction) {
  const q = adminQuizTree.questions.find(item => item.id === qId);
  if (!q) return;
  const opt = q.options.find(o => o.id === optId);
  if (opt) {
    opt.action = newAction;
    if (newAction === 'question') {
      opt.resultName = "";
      opt.productIds = [];
      const others = adminQuizTree.questions.filter(x => x.id !== qId);
      if (!opt.nextQuestionId && others.length > 0) {
        opt.nextQuestionId = others[0].id;
      }
    } else {
      opt.nextQuestionId = "";
      if (!opt.resultName && YERBA_VARIETIES.length > 0) {
        opt.resultName = YERBA_VARIETIES[0].name;
        opt.productIds = [...YERBA_VARIETIES[0].productIds];
      }
    }
    renderAdminQuizTree();
    validateQuizTree();
    const box = document.getElementById('quiz-tree-preview-box');
    if (box && box.style.display !== 'none') {
      renderQuizTreePreview();
    }
  }
}

function onOptionNextQuestionChange(qId, optId, nextQId) {
  const q = adminQuizTree.questions.find(item => item.id === qId);
  if (!q) return;
  const opt = q.options.find(o => o.id === optId);
  if (opt) {
    opt.nextQuestionId = nextQId;
    validateQuizTree();
    const box = document.getElementById('quiz-tree-preview-box');
    if (box && box.style.display !== 'none') {
      renderQuizTreePreview();
    }
  }
}

function onOptionResultSelectionChange(qId, optId, val) {
  const q = adminQuizTree.questions.find(item => item.id === qId);
  if (!q) return;
  const opt = q.options.find(o => o.id === optId);
  if (!opt) return;

  if (val.startsWith('variety:')) {
    const varietyName = val.replace('variety:', '');
    const variety = YERBA_VARIETIES.find(v => v.name === varietyName);
    if (variety) {
      opt.resultName = variety.name;
      opt.productIds = [...variety.productIds];
    }
  } else if (val.startsWith('prod:')) {
    const prodId = parseInt(val.replace('prod:', ''), 10);
    const prod = adminProducts.find(p => p.id === prodId);
    if (prod) {
      opt.resultName = prod.title;
      opt.productIds = [prod.id];
    }
  } else {
    opt.resultName = "";
    opt.productIds = [];
  }
  validateQuizTree();
  const box = document.getElementById('quiz-tree-preview-box');
  if (box && box.style.display !== 'none') {
    renderQuizTreePreview();
  }
}

function addNewQuizQuestion() {
  if (!adminQuizTree) {
    adminQuizTree = JSON.parse(JSON.stringify(DEFAULT_QUIZ_TREE));
  }

  let maxNum = 1;
  adminQuizTree.questions.forEach(q => {
    const m = q.id.match(/^q(\d+)$/);
    if (m) {
      const n = parseInt(m[1], 10);
      if (n > maxNum) maxNum = n;
    }
  });
  const newId = `q${maxNum + 1}`;

  const newQuestion = {
    id: newId,
    title: `¿Nueva pregunta sobre tus preferencias de mate?`,
    options: [
      {
        id: `${newId}_optA`,
        text: "Opción A",
        action: "result",
        nextQuestionId: "",
        resultName: "Canarias Tradicional",
        productIds: [3, 4]
      },
      {
        id: `${newId}_optB`,
        text: "Opción B",
        action: "result",
        nextQuestionId: "",
        resultName: "Baldo",
        productIds: [1, 2]
      }
    ]
  };

  adminQuizTree.questions.push(newQuestion);
  renderAdminQuizTree();
  validateQuizTree();
  showToast(`Nueva pregunta [${newId}] agregada. Configurá sus opciones.`);

  setTimeout(() => {
    const card = document.getElementById(`quiz-qcard-${newId}`);
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 100);
}

function deleteQuizQuestion(qId) {
  if (!adminQuizTree || adminQuizTree.questions.length <= 1) {
    alert("No podés eliminar todas las preguntas. Debe existir al menos una.");
    return;
  }

  if (confirm(`¿Estás seguro de eliminar la pregunta [${qId}]? Las opciones que apunten a ella quedarán desvinculadas.`)) {
    adminQuizTree.questions = adminQuizTree.questions.filter(q => q.id !== qId);

    if (adminQuizTree.startQuestionId === qId) {
      adminQuizTree.startQuestionId = adminQuizTree.questions[0].id;
    }

    renderAdminQuizTree();
    validateQuizTree();
    showToast(`Pregunta [${qId}] eliminada.`);
  }
}

function setStartQuestion(qId) {
  if (!adminQuizTree) return;
  adminQuizTree.startQuestionId = qId;
  renderAdminQuizTree();
  validateQuizTree();
  showToast(`Pregunta [${qId}] marcada como el Inicio del Asesor.`);
}

function addOptionToQuestion(qId) {
  const q = adminQuizTree.questions.find(item => item.id === qId);
  if (!q) return;

  const nextLetter = String.fromCharCode(65 + q.options.length);
  const newOptId = `${qId}_opt${nextLetter}_${Date.now()}`;

  q.options.push({
    id: newOptId,
    text: `Nueva opción ${nextLetter}`,
    action: "result",
    nextQuestionId: "",
    resultName: "Canarias Tradicional",
    productIds: [3, 4]
  });

  renderAdminQuizTree();
  validateQuizTree();
}

function deleteOptionFromQuestion(qId, optId) {
  const q = adminQuizTree.questions.find(item => item.id === qId);
  if (!q || q.options.length <= 1) {
    alert("Cada pregunta debe tener al menos una opción de respuesta.");
    return;
  }

  q.options = q.options.filter(o => o.id !== optId);
  renderAdminQuizTree();
  validateQuizTree();
}

function validateQuizTree() {
  const alertContainer = document.getElementById('quiz-tree-validation-alert');
  if (!alertContainer || !adminQuizTree) return true;

  const errors = [];
  const warnings = [];

  const qMap = new Map();
  adminQuizTree.questions.forEach(q => qMap.set(q.id, q));

  if (!adminQuizTree.startQuestionId || !qMap.has(adminQuizTree.startQuestionId)) {
    errors.push("No hay una pregunta inicial definida o la pregunta inicial no existe.");
  }

  let totalPaths = 0;
  adminQuizTree.questions.forEach(q => {
    if (!q.options || q.options.length === 0) {
      errors.push(`La pregunta [${q.id}] no tiene ninguna opción.`);
    }

    (q.options || []).forEach(opt => {
      if (opt.action === 'question') {
        if (!opt.nextQuestionId) {
          errors.push(`La opción "${opt.text}" en [${q.id}] apunta a otra pregunta pero no tiene destino seleccionado.`);
        } else if (!qMap.has(opt.nextQuestionId)) {
          errors.push(`La opción "${opt.text}" en [${q.id}] apunta a una pregunta inexistente [${opt.nextQuestionId}].`);
        } else if (opt.nextQuestionId === q.id) {
          errors.push(`La opción "${opt.text}" en [${q.id}] apunta a sí misma creando un bucle infinito.`);
        }
      } else if (opt.action === 'result') {
        totalPaths++;
        if (!opt.resultName || !opt.productIds || opt.productIds.length === 0) {
          warnings.push(`La opción "${opt.text}" en [${q.id}] tiene recomendación de yerba incompleta o vacía.`);
        }
      }
    });
  });

  const reachable = new Set();
  function traverse(qId, visited = new Set()) {
    if (visited.has(qId)) return;
    visited.add(qId);
    reachable.add(qId);
    const q = qMap.get(qId);
    if (!q) return;
    (q.options || []).forEach(opt => {
      if (opt.action === 'question' && opt.nextQuestionId) {
        traverse(opt.nextQuestionId, new Set(visited));
      }
    });
  }

  if (adminQuizTree.startQuestionId && qMap.has(adminQuizTree.startQuestionId)) {
    traverse(adminQuizTree.startQuestionId);
    adminQuizTree.questions.forEach(q => {
      if (!reachable.has(q.id)) {
        warnings.push(`La pregunta [${q.id}] "${q.title}" no es alcanzable desde la pregunta inicial.`);
      }
    });
  }

  if (errors.length > 0) {
    alertContainer.innerHTML = `
      <div style="background:#fde8e8; border:1px solid #f98080; border-radius:8px; padding:14px; color:#9b1c1c; font-size:0.88rem;">
        <div style="font-weight:700; margin-bottom:6px;"><i class="fa-solid fa-triangle-exclamation"></i> Se encontraron errores en el Árbol de Preguntas:</div>
        <ul style="margin:0; padding-left:20px; line-height:1.4;">
          ${errors.map(e => `<li>${e}</li>`).join('')}
        </ul>
      </div>
    `;
    return false;
  }

  if (warnings.length > 0) {
    alertContainer.innerHTML = `
      <div style="background:#fef5e7; border:1px solid #f6b76f; border-radius:8px; padding:14px; color:#9a5b13; font-size:0.88rem;">
        <div style="font-weight:700; margin-bottom:6px;"><i class="fa-solid fa-circle-exclamation"></i> Advertencias a revisar:</div>
        <ul style="margin:0; padding-left:20px; line-height:1.4;">
          ${warnings.map(w => `<li>${w}</li>`).join('')}
        </ul>
      </div>
    `;
    return true;
  }

  alertContainer.innerHTML = `
    <div style="background:#eaf8ef; border:1px solid #7cd699; border-radius:8px; padding:12px 16px; color:#1b6336; font-size:0.88rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
      <div style="display:flex; align-items:center; gap:8px;">
        <i class="fa-solid fa-circle-check" style="font-size:1.1rem;"></i>
        <span><strong>Árbol de Decisión Saludable:</strong> Todas las rutas están conectadas y conducen a una yerba ganadora con sus presentaciones (1kg + 500g).</span>
      </div>
      <span style="font-size:0.8rem; background:#fff; padding:3px 8px; border-radius:4px; font-weight:700; border:1px solid #7cd699;">${totalPaths} Caminos Finales</span>
    </div>
  `;
  return true;
}

function toggleQuizTreePreview() {
  const box = document.getElementById('quiz-tree-preview-box');
  const btn = document.getElementById('btn-toggle-quiz-preview');
  if (!box) return;

  if (box.style.display === 'none' || !box.style.display) {
    box.style.display = 'block';
    if (btn) btn.innerHTML = '<i class="fa-solid fa-sitemap"></i> Ocultar Mapa de Caminos';
    renderQuizTreePreview();
  } else {
    box.style.display = 'none';
    if (btn) btn.innerHTML = '<i class="fa-solid fa-sitemap"></i> Ver Mapa de Caminos';
  }
}

function renderQuizTreePreview() {
  const box = document.getElementById('quiz-tree-preview-box');
  if (!box || !adminQuizTree) return;

  const qMap = new Map();
  adminQuizTree.questions.forEach(q => qMap.set(q.id, q));

  const paths = [];

  function collectPaths(qId, currentPath = [], visitedQuestions = new Set()) {
    if (visitedQuestions.has(qId)) {
      paths.push({
        steps: [...currentPath, { text: `[Bucle detectado: vuelve a ${qId}]`, isLoop: true }],
        result: "⚠️ Bucle infinito"
      });
      return;
    }

    const q = qMap.get(qId);
    if (!q) {
      paths.push({
        steps: [...currentPath, { text: `[Pregunta inexistente ${qId}]`, isBroken: true }],
        result: "⚠️ Camino roto"
      });
      return;
    }

    visitedQuestions.add(qId);

    (q.options || []).forEach(opt => {
      const step = {
        questionTitle: q.title,
        questionId: q.id,
        optionText: opt.text
      };

      if (opt.action === 'question') {
        collectPaths(opt.nextQuestionId, [...currentPath, step], new Set(visitedQuestions));
      } else {
        paths.push({
          steps: [...currentPath, step],
          result: opt.resultName || "Yerba no asignada",
          productIds: opt.productIds || []
        });
      }
    });
  }

  if (adminQuizTree.startQuestionId) {
    collectPaths(adminQuizTree.startQuestionId);
  }

  if (paths.length === 0) {
    box.innerHTML = `<div style="text-align:center; color:var(--color-text-muted);">No se encontraron caminos completos. Asegurate de tener una pregunta inicial configurada.</div>`;
    return;
  }

  box.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
      <h3 style="font-family:'Playfair Display', serif; color:var(--color-primary); font-size:1.15rem; margin:0;">
        <i class="fa-solid fa-route"></i> Mapa de Caminos (${paths.length} caminos posibles hasta una recomendación)
      </h3>
      <span style="font-size:0.8rem; color:#666;">Cada camino muestra las respuestas que elige el cliente y la yerba que se le recomienda.</span>
    </div>

    <div style="display:grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap:12px;">
      ${paths.map((p, idx) => {
        const stepsHtml = p.steps.map((s, sIdx) => {
          if (s.isLoop || s.isBroken) {
            return `<div style="color:#d32f2f; font-weight:700;">${s.text}</div>`;
          }
          return `
            <div style="font-size:0.8rem; line-height:1.3; margin-bottom:4px; display:flex; align-items:flex-start; gap:6px;">
              <span style="color:#888; font-size:0.75rem;">${sIdx + 1}.</span>
              <div>
                <strong style="color:var(--color-primary);">${escapeAdminHtml(s.questionTitle)}:</strong>
                <span style="color:var(--color-secondary); font-weight:600;">"${escapeAdminHtml(s.optionText)}"</span>
              </div>
            </div>
          `;
        }).join('');

        const varietyObj = YERBA_VARIETIES.find(v => v.name === p.result);
        const displayLabel = varietyObj ? varietyObj.label : p.result;

        return `
          <div style="background:#ffffff; border:1px solid var(--color-border); border-radius:8px; padding:12px; display:flex; flex-direction:column; justify-content:space-between; box-shadow:0 2px 5px rgba(0,0,0,0.03);">
            <div>
              <div style="font-size:0.72rem; font-weight:700; color:var(--color-secondary); text-transform:uppercase; margin-bottom:8px; letter-spacing:0.5px;">
                Camino #${idx + 1}
              </div>
              <div style="margin-bottom:10px;">
                ${stepsHtml}
              </div>
            </div>
            <div style="margin-top:auto; padding-top:8px; border-top:1px dashed #e8e3d8; font-size:0.82rem; color:var(--color-primary); font-weight:700;">
              🏆 Recomienda: <span style="color:var(--color-secondary);">${escapeAdminHtml(displayLabel)}</span>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function saveQuizTree() {
  if (!adminQuizTree) return;

  const isValid = validateQuizTree();
  if (!isValid) {
    if (!confirm("El árbol contiene algunos errores o caminos incompletos. ¿Querés guardarlo de todas formas?")) {
      return;
    }
  }

  localStorage.setItem('yerbazo_quiz_tree', JSON.stringify(adminQuizTree));
  syncLegacyQuizQuestions();
  syncToFirebaseCloud();
  showToast("¡Árbol de Decisión del Asesor guardado y sincronizado con éxito!");
}

const saveQuizQuestions = saveQuizTree;
const saveAllQuizQuestions = saveQuizTree;

function syncLegacyQuizQuestions() {
  if (!adminQuizTree || !adminQuizTree.questions) return;
  adminQuizQuestions = adminQuizTree.questions.map((q, idx) => ({
    id: idx + 1,
    title: q.title,
    optA: q.options[0]?.text || "",
    optB: q.options[1]?.text || "",
    optC: q.options[2]?.text || ""
  }));
  localStorage.setItem('yerbazo_quiz_questions', JSON.stringify(adminQuizQuestions));
}

function resetQuizTreeToDefault() {
  if (confirm("¿Estás seguro de restaurar el árbol del recomendador a la configuración inicial por defecto? Se perderán las modificaciones no guardadas.")) {
    adminQuizTree = JSON.parse(JSON.stringify(DEFAULT_QUIZ_TREE));
    localStorage.setItem('yerbazo_quiz_tree', JSON.stringify(adminQuizTree));
    syncLegacyQuizQuestions();
    renderAdminQuizTree();
    validateQuizTree();
    const box = document.getElementById('quiz-tree-preview-box');
    if (box && box.style.display !== 'none') {
      renderQuizTreePreview();
    }
    syncToFirebaseCloud();
    showToast("Árbol restaurado a la configuración inicial.");
  }
}

// UI HELPERS
function showAdminSection(secId, btnEl) {
  document.getElementById('products-section').style.display = secId === 'products-section' ? 'block' : 'none';
  document.getElementById('coupons-section').style.display = secId === 'coupons-section' ? 'block' : 'none';
  document.getElementById('promos-section').style.display = secId === 'promos-section' ? 'block' : 'none';
  if (secId === 'promos-section') renderAdminPromosTable();
  document.getElementById('quiz-section').style.display = secId === 'quiz-section' ? 'block' : 'none';

  document.querySelectorAll('.admin-tab-btn').forEach(btn => btn.classList.remove('active'));
  if (event && event.target) {
    const btn = event.target.closest('.admin-tab-btn') || event.target;
    btn.classList.add('active');
  }
}

function showToast(msg, duration = 3000) {
  const t = document.getElementById('admin-toast');
  if (t) {
    t.textContent = msg;
    t.style.display = 'block';
    setTimeout(() => { t.style.display = 'none'; }, duration);
  }
}

function exportDataForNetlify() {
  saveAllProducts();
  saveAllCoupons();
  saveQuizTree();

  const fullConfig = {
    products: adminProducts,
    coupons: adminCoupons,
    promos: adminPromos,
    quizQuestions: adminQuizQuestions,
    quizTree: adminQuizTree
  };

  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(fullConfig, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", "config.json");
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();

  showToast("¡Configuración (Productos + Cupones + Árbol de Preguntas) exportada! Reemplazá config.json en la carpeta yerbazo-web y arrastrala a Netlify.");
}
