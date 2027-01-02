import type { Zapatilla } from "../lib/types";
import { mergePricesIntoShoes } from "../lib/mergePrices";
import type { PreciosJson } from "../lib/mergePrices";
import preciosJson from "./precios.json" with { type: "json" };

/**
 * Catálogo inicial de zapatillas (MVP).
 * Las puntuaciones se derivan combinando WearTesters, TheHoopsGeek y RunRepeat
 * (ver `fuentes` en cada entrada para trazabilidad).
 */
const _rawZapatillas: Zapatilla[] = [
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 1. NIKE LEBRON 22 — Tope de gama, cushion king
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-lebron-22",
    slug: "nike-lebron-22",
    marca: "Nike",
    modelo: "LeBron 22",
    generacion: 22,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "LeBron James",
    tecnologia_clave: ["Air Zoom", "Cushlon 3.0"],
    predecesor_id: null,
    sucesor_id: "nike-lebron-23",

    peso_real_g: 442,
    altura: "low",
    horma: "ancha",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",

    puntuaciones: {
      traccion: 10,
      amortiguacion: 10,
      respuesta: 9,
      soporte_lateral: 10,
      estabilidad: 10,
      peso_score: 4,
      durabilidad_outdoor: 5,
      ventilacion: 8,
    },
    categoria_principal: "cushion-focused",
    tags: ["signature", "tope-de-gama", "moderna"],

    ideal_para: {
      posiciones: ["pivot", "ala-pivot"],
      peso_jugador_kg: [85, 120],
      estilos: ["potente", "equilibrado"],
      lesiones_compatibles: ["rodillas"],
    },
    no_recomendada_para: {
      posiciones: ["base"],
      estilos: ["explosivo"],
    },

    resumen:
      "El tope de gama de Nike para 2024-25. Cushion masivo con Air Zoom y Cushlon 3.0 que la convierte en una de las zapatillas más protectoras del mercado. Pensada para jugadores grandes y potentes que necesitan absorción de impactos al máximo nivel.",
    pros: [
      "Amortiguación líder en su categoría",
      "Estabilidad excelente para jugadores >90kg",
      "Soporte lateral muy contenido para ser low-top",
      "Durabilidad sólida indoor y outdoor",
    ],
    contras: [
      "Demasiado pesada para juego explosivo",
      "Precio elevado",
      "Court feel muy reducido (no notas el suelo)",
    ],
    veredicto:
      "Si pesas más de 85kg, juegas de poste o ala-pívot potente y priorizas protección sobre velocidad, es la mejor opción del mercado. Si eres un base rápido, mantente lejos.",

    imagen_principal: "/shoes/nike-lebron-22.webp",
    imagenes: [],

    fuentes: [
      {
        tipo: "weartesters",
        url: "https://weartesters.com/nike-lebron-22-review/",
      },
      {
        tipo: "hoops-geek",
        url: "https://www.thehoopsgeek.com/shoe-reviews/nike-lebron-22/",
      },
    ],
    ultima_actualizacion: "2026-05-28",

    precio_msrp_eur: 200,
    links_compra: [
      {
        tienda: "joom",
        url: "https://www.joom.com/es/products/68c9d28bdf066801b880b469?variant_id=68c9d28bdf06683bb880b472",
        precio_actual: 90,
        disponible: true,
        tiene_afiliado: false,
        ultima_verificacion: "2026-06-03",
      },
      {
        tienda: "amazon_es",
        url: "https://www.amazon.es/s?k=nike+lebron+22&tag=canchazapa-21",
        precio_actual: 213.93,
        disponible: true,
        tiene_afiliado: true,
        ultima_verificacion: "2026-05-28",
      },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 2. UA CURRY 12 — Premium responsive, ligera
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "ua-curry-12",
    slug: "ua-curry-12",
    marca: "Under Armour",
    modelo: "Curry 12",
    generacion: 12,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Stephen Curry",
    tecnologia_clave: ["Dual-density UA Flow cushioning", "UA Flow outsole", "Pebax forefoot plate", "Engineered mesh upper"],
    predecesor_id: null,
    sucesor_id: "ua-curry-13",

    peso_real_g: 344,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 10,
      amortiguacion: 10,
      respuesta: 10,
      soporte_lateral: 10,
      estabilidad: 10,
      peso_score: 8,
      durabilidad_outdoor: 2,
      ventilacion: 10,
    },
    categoria_principal: "responsive",
    tags: ["signature", "ligera", "tope-de-gama"],

    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 85],
      estilos: ["tirador", "explosivo", "equilibrado"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },

    resumen:
      "La signature de Curry en su 12ª iteración. Tecnología UA Flow (sin goma en suela, solo foam directo al suelo) que la hace súper ligera y reactiva. Pensada para tiradores ágiles que necesitan respuesta máxima en cortes y cambios de dirección.",
    pros: [
      "Peso contenido para una zapatilla de gama alta",
      "Respuesta excelente para tiradores y guardias rápidos",
      "Court feel premium — sientes el suelo perfectamente",
      "Ventilación notable en pista cubierta",
    ],
    contras: [
      "Durabilidad outdoor pobre — el Flow se gasta rápido en asfalto",
      "Cushion limitado para jugadores >85kg",
      "No es para juego físico de poste",
    ],
    veredicto:
      "Si eres tirador o base ligero, juegas casi exclusivamente en pista cubierta y priorizas respuesta sobre protección, es de las mejores opciones premium. Para asfalto o pesos altos, busca otra cosa.",

    imagen_principal: "/shoes/ua-curry-12.webp",
    imagenes: [],

    fuentes: [
      {
        tipo: "weartesters",
        url: "https://weartesters.com/curry-12-review/",
      },
      {
        tipo: "hoops-geek",
        url: "https://www.thehoopsgeek.com/shoe-reviews/under-armour-curry-12/",
      },
    ],
    ultima_actualizacion: "2026-05-13",

    precio_msrp_eur: 160,
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-under-armour-curry-12-what-the-bay.html", precio_actual: 159.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-08" }, // 8-nov: What the Bay, 8 tallas; la Extraterrestial solo tenía 1
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fchaussure-de-basketball-under-armour-curry-12-gravity%2F16852cc3-72c5-4e36-9add-066ea3edb3b1%2Fc255", precio_actual: 139, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-24" }, // Decathlon 16-sep: redirige a la categoria de mujer (ficha retirada)
      { tienda: "joom", url: "https://www.joom.com/es/products/695257de300a5d0109e14f4f?variant_id=695257de300a5d8609e14f59", precio_actual: 98, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-06-24" },
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0DMN4R55B/?tag=canchazapa-21", precio_actual: 138.19, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },
  {
    id: "ua-curry-12-gs",
    slug: "ua-curry-12-gs",
    marca: "Under Armour",
    modelo: "Curry 12 GS",
    generacion: 12,
    año_lanzamiento: 2024,
    genero: "gs",
    signature_player: "Stephen Curry",
    tecnologia_clave: ["Dual-density UA Flow cushioning", "UA Flow outsole", "Pebax forefoot plate", "Engineered mesh upper"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 290,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 10,
      amortiguacion: 10,
      respuesta: 10,
      soporte_lateral: 10,
      estabilidad: 10,
      peso_score: 10,
      durabilidad_outdoor: 2,
      ventilacion: 10,
    },
    categoria_principal: "responsive",
    tags: ["signature", "ligera", "junior"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [35, 65],
      estilos: ["tirador", "explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen:
      "Version junior (Grade School) de la signature de Stephen Curry, con la misma tecnologia UA Flow del modelo adulto: suela sin goma, solo foam directo al suelo, super ligera y reactiva. La opcion premium para el junior federado que quiere una signature de verdad y no una zapa de iniciacion.",
    pros: [
      "Misma tecnologia UA Flow que la adulta",
      "Muy ligera y reactiva para guards junior",
      "Court feel premium en pista cubierta",
      "Signature real a precio junior",
    ],
    contras: [
      "Durabilidad outdoor pobre (el Flow se gasta en asfalto)",
      "Tallaje GS: hasta EU 40 aprox.",
      "Cushion justo para juego muy fisico",
    ],
    veredicto:
      "Para el junior tirador o base que juega en pabellon y quiere lo mejor, es la signature premium de su categoria. Para exterior o iniciacion, hay opciones mas baratas y resistentes.",
    imagen_principal: "/shoes/ua-curry-12-gs.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-12",
    oculto: true, // 8-nov: 1 talla en su única afiliada (FuikaOmar)
    precio_msrp_eur: 130,
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-under-armour-curry-12-dub-nation.html", precio_actual: 99.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: solo queda la talla 38; el scraper no la lee (el título no dice «GS»)
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0F9NBJ8HB?tag=canchazapa-21", precio_actual: 274.89, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-11-02" }, // 21-oct: sin buybox: solo un vendedor externo (reventa)
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 3. NIKE SABRINA 2 — Gama media, ligera, balanceada
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-sabrina-2",
    slug: "nike-sabrina-2",
    marca: "Nike",
    modelo: "Sabrina 2",
    generacion: 2,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Sabrina Ionescu",
    tecnologia_clave: ["Zoom Air", "Cushlon 3.0"],
    predecesor_id: null,
    sucesor_id: "nike-sabrina-3",

    peso_real_g: 340,
    altura: "low",
    horma: "normal",
    drop_mm: 7,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",

    puntuaciones: {
      traccion: 9,
      amortiguacion: 8,
      respuesta: 10,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 8,
      durabilidad_outdoor: 6,
      ventilacion: 9,
    },
    categoria_principal: "balanced",
    tags: ["mujer", "signature", "ligera", "value-premium"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 85],
      estilos: ["tirador", "explosivo", "equilibrado"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },

    resumen:
      "La mejor relación calidad-precio del catálogo signature de Nike. Algo más ligera que la Sabrina 1, con Zoom Air en el antepié y Cushlon 3.0 en la mediasuela. Una zapatilla all-around que funciona para guardias y aleros que mezclan estilos.",
    pros: [
      "Excelente relación calidad-precio",
      "Equilibrio entre respuesta y amortiguación",
      "Tracción muy fiable indoor",
      "Versatilidad: sirve para varios estilos de juego",
    ],
    contras: [
      "No destaca en ningún aspecto concreto",
      "Cushion insuficiente para jugadores grandes",
      "Stock irregular en algunas tallas",
    ],
    veredicto:
      "Si eres base, escolta o alero, juegas mayormente indoor y quieres lo mejor a un precio razonable, es de las apuestas más seguras del año. Sólida en todo, sin debilidades graves.",

    imagen_principal: "/shoes/nike-sabrina-2.webp",
    imagenes: [],

    fuentes: [
      {
        tipo: "weartesters",
        url: "https://weartesters.com/nike-sabrina-2-review/",
      },
      {
        tipo: "hoops-geek",
        url: "https://www.thehoopsgeek.com/shoe-reviews/nike-sabrina-2/",
      },
    ],
    ultima_actualizacion: "2026-05-13",

    precio_msrp_eur: 120,
    links_compra: [
      {
        tienda: "joom",
        url: "https://www.joom.com/es/products/68c9ea5759560c01a81f5804?variant_id=68c9ea5759560c3fa81f5816",
        precio_actual: 99,
        disponible: true,
        tiene_afiliado: false,
        ultima_verificacion: "2026-06-03",
      },
      {
        tienda: "fuikaomar_es",
        url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-nike-sabrina-2-retroed.html",
        precio_actual: 119.90,
        disponible: true,
        tiene_afiliado: true,
        ultima_verificacion: "2026-05-31",
      },
      {
        tienda: "amazon_es",
        url: "https://www.amazon.es/dp/B0DH39LSPB?tag=canchazapa-21",
        precio_actual: 240.26, // 21-oct: reventa
        disponible: true,
        tiene_afiliado: true,
        ultima_verificacion: "2026-10-21",
      },
      {
        tienda: "decathlon",
        url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fzapatillas-sabrina-2-activate%2Fcc25881e-89b2-4512-a16d-b4c16ce26791%2Fc20",
        precio_actual: 229.9, // 20-oct: hoy 229,90 € (revendedor)
        disponible: true,
        tiene_afiliado: true,
        ultima_verificacion: "2026-10-20",
      },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 4. ANTA KAI 1 SPEED — Value premium, técnica
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "anta-kai-1-speed",
    slug: "anta-kai-1-speed",
    marca: "Anta",
    modelo: "KAI 1 Speed",
    generacion: 1,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Kyrie Irving",
    tecnologia_clave: ["Nitro Edge foam (espuma infundida de nitrógeno)", "Shank TPU en mediopié", "Paneles TPU laterales", "Suela de herringbone"],
    predecesor_id: null,
    sucesor_id: "anta-kai-2",

    peso_real_g: 380,
    altura: "low",
    horma: "normal",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 10,
      amortiguacion: 8,
      respuesta: 10,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 7,
      durabilidad_outdoor: 3,
      ventilacion: 8,
    },
    categoria_principal: "traction-king",
    tags: ["signature", "value-premium", "low-top", "china-brand"],

    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 90],
      estilos: ["explosivo", "tirador"],
    },
    no_recomendada_para: {
      posiciones: ["pivot", "ala-pivot"],
      lesiones: ["tobillos"],
    },

    resumen:
      "La signature oficial de Kyrie Irving con Anta (tras dejar Nike). Tracción de las mejores del año según WearTesters, shank TPU en el mediopié para estabilidad y un precio que la hace imbatible en relación calidad-precio. Apuesta del momento para guardias técnicos.",
    pros: [
      "Tracción excepcional, una de las mejores 2024-25",
      "Respuesta y court feel premium gracias a la espuma Nitro Edge y al shank TPU",
      "Excelente relación calidad-precio",
      "Low-top moderno y cómodo",
    ],
    contras: [
      "Low-top no apto para jugadores con tobillos débiles",
      "Cushion firme, no para impactos pesados",
      "Disponibilidad limitada fuera de China/AliExpress",
    ],
    veredicto:
      "Si eres base o escolta técnico, buscas respuesta y tracción, y no tienes problemas de tobillo, es una de las mejores compras del año. Para tobillos delicados o juego potente, busca otra opción.",

    imagen_principal: "/shoes/anta-kai-1-speed.webp",
    imagenes: [],

    fuentes: [
      {
        tipo: "weartesters",
        url: "https://weartesters.com/anta-kai-1-speed-review/",
      },
      {
        tipo: "hoops-geek",
        url: "https://www.thehoopsgeek.com/shoe-reviews/anta-kai-1-speed/",
      },
    ],
    ultima_actualizacion: "2026-05-13",

    precio_msrp_eur: 115,
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012089978306.html", precio_actual: 47.39, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-24" },
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005011712623781.html", precio_actual: 48.19, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-24" }, // 18-sep: el item ya no existe en AliExpress
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012511267252.html", precio_actual: 58.39, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: item muerto («Esta página no existe»)
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012515882248.html", precio_actual: 63.39, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: item muerto («Esta página no existe»)
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 5. ADIDAS CROSS 'EM UP SELECT — Presupuesto outdoor
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "adidas-cross-em-up-select",
    slug: "adidas-cross-em-up-select",
    marca: "Adidas",
    modelo: "Cross 'Em Up Select",
    año_lanzamiento: 2023,
    // 23-sep: es un modelo de NIÑO. Las 5 publicaciones que existen (3 de Decathlon y 2 de
    // Amazon) acaban todas en la talla 40 EU; la única que Amazon etiquetaba "Unisex adulto"
    // (B0CKXYQJ9Y) se titula "Mid Trainers Kids" y va de la 21 a la 40.
    genero: "gs",
    tecnologia_clave: ["Cloudfoam", "Suela de goma"],
    predecesor_id: null,
    sucesor_id: null,

    peso_real_g: 380,
    altura: "mid",
    horma: "normal",
    drop_mm: 12,
    tipo_cierre: "cordones",
    material_superior: "synthetic",

    puntuaciones: {
      traccion: 7,
      amortiguacion: 6,
      respuesta: 6,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 7,
      durabilidad_outdoor: 9,
      ventilacion: 5,
    },
    categoria_principal: "balanced",
    tags: ["presupuesto", "outdoor", "iniciacion", "mid-top", "junior"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [35, 65],
      estilos: ["equilibrado", "potente"],
      lesiones_compatibles: ["tobillos"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["explosivo"],
    },

    resumen:
      "La mejor compra económica para juego outdoor. Goma reforzada que aguanta asfalto durante meses, caña media para tobillos delicados y un cushion Cloudfoam básico pero fiable. Pensada para iniciación o jugadores casuales que machacan la zapa. Ojo: es un modelo de niño, solo existe en tallas 21-40 EU.",
    pros: [
      "Durabilidad outdoor excepcional — aguanta meses en asfalto",
      "Caña media con buen soporte de tobillo a este precio",
      "Estabilidad sólida para empezar",
      "Precio imbatible",
    ],
    contras: [
      "Cushion muy básico, no para muchas horas de juego",
      "Court feel limitado, sensación de bote rígido",
      "Estética simple, no destaca",
      "Pesada para el rendimiento que ofrece",
    ],
    veredicto:
      "Si tu presupuesto es bajo, juegas en exterior o pistas duras, y priorizas durabilidad sobre tecnología, es la compra inteligente. Si vas a jugar mucho indoor y quieres rendimiento, sube de gama.",

    imagen_principal: "/shoes/adidas-cross-em-up-select.webp",
    imagenes: [],

    fuentes: [
      {
        tipo: "weartesters",
        url: "https://weartesters.com/category/budget-basketball-shoes/",
      },
    ],
    ultima_actualizacion: "2026-05-13",

    precio_msrp_eur: 60,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=adidas+cross+em+up+select&tag=canchazapa-21", precio_actual: 54.99, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
      { tienda: "amazon_es", url: "https://www.amazon.es/adidas-Cross-Select-Shoes-Mid-Black/dp/B0C2QLWQBH/ref=sr_1_1?tag=canchazapa-21", precio_actual: 0, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-18" }, // w17 18-sep: es otra variante (corte o segmento) (la ficha enlazaba una busqueda)
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fzapatilla-cross-em-up-select%2Fa55546c0-eb8c-41d3-aa53-37e1ad5a7dfa%2Fc1c4c251", precio_actual: 54.25, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-23" }, // 2026-09-23: "Zapatillas de baloncesto niño", tallas 32-40: ahora que la ficha es GS, es el producto correcto. Verificado por w27
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fadidas%2Fzapatillas-de-baloncesto-adidas-cross-em-up-select-infantil-67302.html", precio_actual: 38.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: 4 tallas (36 2/3 a 40)
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 6. NIKE KD 18 — Tope gama, all-around cushion
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-kd-18",
    slug: "nike-kd-18",
    marca: "Nike",
    modelo: "KD 18",
    generacion: 18,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Kevin Durant",
    tecnologia_clave: ["Air Zoom forefoot", "Cushlon foam", "Air Strobel"],
    predecesor_id: "nike-kd-17",
    sucesor_id: "nike-kd-19",
    peso_real_g: 422,
    altura: "low",
    horma: "estrecha",
    drop_mm: 5,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 10, amortiguacion: 10, respuesta: 10,
      soporte_lateral: 10, estabilidad: 10, peso_score: 5,
      durabilidad_outdoor: 7, ventilacion: 8,
    },
    categoria_principal: "cushion-focused",
    tags: ["trending","signature", "tope-de-gama", "moderna"],
    ideal_para: {
      posiciones: ["alero", "ala-pivot", "escolta"],
      peso_jugador_kg: [75, 105],
      estilos: ["equilibrado", "tirador", "potente"],
      lesiones_compatibles: ["rodillas"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen: "Sucesor continuista del KD 17 con misma plataforma pero soporte mejorado. Tracción sobresaliente y cushion de los más cómodos del mercado, aunque ha ganado peso.",
    pros: [
      "Energy return forefoot del 72.7%",
      "Tracción excepcional indoor/outdoor",
      "Soporte y lockdown reforzados",
      "Cómoda desde el primer día",
    ],
    contras: [
      "Pesada (422 g)",
      "Horma estrecha incómoda en pies anchos",
      "Diseño conservador, sin innovación",
    ],
    veredicto: "Para aleros y forwards que priorizan amortiguación y tracción sobre velocidad. Si eres un base rápido, busca otra cosa.",
    imagen_principal: "/shoes/nike-kd-18.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-kd-18-review/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/nike-kd-18/" },
    ],
    ultima_actualizacion: "2026-05-13",
    precio_msrp_eur: 170,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA53978261-negro-pr-zapatillas-de-baloncesto-de-hombre-kd18-nike%2F", precio_actual: 95.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-07-01" },
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-nike-kd-18-liquid-lime.html", precio_actual: 139.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-23" },
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/nike/kd18-atomic-pink-photo-blue-lt-wild-mango", precio_actual: 95.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" },
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0GVQ1YZBK/?tag=canchazapa-21", precio_actual: 134.17, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-11-02" }, // 2026-09-23: Departamento Hombre, IM0634. 3 tallas (44,5-45,5). Verificado por w27
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 7. NIKE KOBE 8 PROTRO — Retro low-top, court feel
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-kobe-8-protro",
    slug: "nike-kobe-8-protro",
    marca: "Nike",
    modelo: "Kobe 8 Protro",
    generacion: 8,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Kobe Bryant",
    tecnologia_clave: ["React foam drop-in", "Engineered mesh", "Torsional shank plate"],
    peso_real_g: 340,
    altura: "low",
    horma: "estrecha",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 10, amortiguacion: 8, respuesta: 10,
      soporte_lateral: 9, estabilidad: 9, peso_score: 8,
      durabilidad_outdoor: 5, ventilacion: 9,
    },
    categoria_principal: "responsive",
    tags: ["signature", "tope-de-gama", "low-top", "ligera"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 90],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
      lesiones: ["tobillos"],
    },
    resumen: "Retro performance del legendario Kobe 8 System con React en lugar de Lunarlon. Low-top ultraligero pensado para guards explosivos con mentalidad Mamba.",
    pros: [
      "Tracción sticky de las mejores",
      "Engineered mesh súper transpirable",
      "Court feel impresionante",
      "Lockdown perfecto",
    ],
    contras: [
      "Horma muy estrecha",
      "Amortiguación baja para jugadores pesados",
      "Rubber blando que se desgasta en outdoor",
    ],
    veredicto: "Para guards rápidos y pies estrechos que aman la sensación del Kobe 8 original. No es para jugadores pesados ni outdoor intensivo.",
    imagen_principal: "/shoes/nike-kobe-8-protro.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-kobe-8-system-re-review/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/nike-kobe-protro-8/" },
    ],
    ultima_actualizacion: "2026-05-13",
    precio_msrp_eur: 200,
    links_compra: [
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/nike/kobe-8-protro-siempre-mio-lt-orewood-brn-baroque-brown-summit-white-red", precio_actual: 189.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" }, // s52 21-sep: JSON-LD "Zapatillas Nike Kobe 8 Protro Siempre Mio", InStock, 17 tallas (4-15 USA)
      { tienda: "nike_es", url: "https://www.nike.com/es/w?q=kobe+8+protro&vst=kobe+8+protro", precio_actual: 200, disponible: false, tiene_afiliado: false, ultima_verificacion: "2026-09-09" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 8. JORDAN LUKA 5 — Tope gama, cushion ground-based
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "jordan-luka-5",
    slug: "jordan-luka-5",
    marca: "Jordan",
    modelo: "Luka 5",
    generacion: 5,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Luka Dončić",
    tecnologia_clave: ["Full-length Zoom Strobel", "Cushlon 3.0", "ISOband"],
    peso_real_g: 400,
    altura: "low",
    horma: "normal",
    drop_mm: 7,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 8, amortiguacion: 9, respuesta: 8,
      soporte_lateral: 7, estabilidad: 7, peso_score: 6,
      durabilidad_outdoor: 7, ventilacion: 7,
    },
    categoria_principal: "cushion-focused",
    tags: ["trending","signature", "tope-de-gama", "moderna"],
    ideal_para: {
      posiciones: ["escolta", "alero", "base"],
      peso_jugador_kg: [75, 100],
      estilos: ["equilibrado", "potente", "tirador"],
    },
    no_recomendada_para: { estilos: ["explosivo"], lesiones: ["tobillos"] },
    resumen: "El mejor Luka hasta la fecha: Zoom Strobel full-length con Cushlon 3.0 que se siente increíble. Penaliza algo en tracción en pista sucia y el heel es algo inestable.",
    pros: [
      "Cushion espectacular bouncy y protector",
      "Buen lockdown",
      "Versátil para varios estilos",
      "Mejor energy return de la línea Luka",
    ],
    contras: [
      "Heel area inestable en cambios bruscos",
      "Tracción mediocre en pista sucia",
      "Algo pesada",
    ],
    veredicto: "Para jugadores ground-based equilibrados o tiradores potentes que priorizan cushion. No es para explosivos que necesitan estabilidad máxima.",
    imagen_principal: "/shoes/jordan-luka-5.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/jordan-luka-5-performance-review/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/jordan-luka-5/" },
    ],
    ultima_actualizacion: "2026-05-13",
    precio_msrp_eur: 135,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA56001758%2F", precio_actual: 90.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-29" },
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-air-jordan-luka-5-lifestyle.html", precio_actual: 139.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-08" }, // 8-nov: 6 tallas (42 a 45); la Viper Edge solo tenía 2
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/jordan/luka-5-viper-edge-electric-green-infrared-23-black-teal-tint-be", precio_actual: 109.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 9. NIKE GT CUT 3 — Tope gama, ZoomX balanced
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-gt-cut-3",
    slug: "nike-gt-cut-3",
    marca: "Nike",
    modelo: "GT Cut 3",
    generacion: 3,
    sucesor_id: "nike-gt-cut-4",
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["ZoomX foam", "Phylon carrier", "Translucent rubber"],
    peso_real_g: 335,
    altura: "low",
    horma: "estrecha",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9, amortiguacion: 9, respuesta: 9,
      soporte_lateral: 8, estabilidad: 8, peso_score: 9,
      durabilidad_outdoor: 5, ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["tope-de-gama", "low-top", "ligera", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 95],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
      lesiones: ["tobillos"],
    },
    resumen: "Primera basket con ZoomX. Una de las shoes más completas del mercado: ligera, bouncy, tracción elite. Su único talón de Aquiles es la durabilidad outdoor.",
    pros: [
      "ZoomX bouncy y squishy",
      "Peso contenido para una zapatilla de alto rendimiento",
      "Tracción herringbone agresiva indoor",
      "Court feel y respuesta excelentes",
    ],
    contras: [
      "Rubber blando que se desgasta en outdoor",
      "No apta para outdoor intensivo",
      "Disponibilidad limitada en Europa",
    ],
    veredicto: "La mejor opción indoor para guards rápidos. No la compres si juegas mayoritariamente en cemento.",
    imagen_principal: "/shoes/nike-gt-cut-3.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-gt-cut-3-review/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/nike-air-zoom-gt-cut-3/" },
    ],
    ultima_actualizacion: "2026-05-13",
    precio_msrp_eur: 190,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/Zapatillas-b%C3%A1squetbol-Hombre-Blanco-Negro/dp/B0D261VYN6?tag=canchazapa-21", precio_actual: 289.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-11" },
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012511774286.html", precio_actual: 160.39, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-07-01" }, // 18-sep: el item ya no existe en AliExpress
      { tienda: "joom", url: "https://www.joom.com/es/products/68c9e2a9d367ea012bf6f0a0?variant_id=68c9e2a9d367ea052bf6f0a8", precio_actual: 127, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-05-31" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 10. JORDAN TATUM 3 — Tope gama, versátil
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "jordan-tatum-3",
    slug: "jordan-tatum-3",
    marca: "Jordan",
    modelo: "Tatum 3",
    generacion: 3,
    sucesor_id: "jordan-tatum-4",
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Jayson Tatum",
    tecnologia_clave: ["Cushlon 3.0", "Forefoot Zoom Air", "TPU foot frame"],
    peso_real_g: 363,
    altura: "low",
    horma: "estrecha",
    drop_mm: 7,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9, amortiguacion: 9, respuesta: 9,
      soporte_lateral: 8, estabilidad: 8, peso_score: 7,
      durabilidad_outdoor: 5, ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["signature", "tope-de-gama", "moderna"],
    ideal_para: {
      posiciones: ["escolta", "alero", "base"],
      peso_jugador_kg: [70, 95],
      estilos: ["equilibrado", "explosivo", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"] },
    resumen: "El mejor Tatum hasta la fecha. Cushlon 3.0 con Zoom Air en el antepié da un equilibrio excelente. Versátil para muchas posiciones y estilos.",
    pros: [
      "Cushion bien balanceado",
      "Tracción confiable incluso en pista polvorienta",
      "Buen soporte torsional",
      "Peso contenido para una signature",
    ],
    contras: [
      "Tracción thin/shallow, durabilidad outdoor cuestionable",
      "Forefoot estrecho",
      "Foam expuesto puede sufrir",
    ],
    veredicto: "Para wings versátiles y guards que tiran mucho. La opción Jordan más completa para uso indoor regular.",
    imagen_principal: "/shoes/jordan-tatum-3.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/jordan-tatum-3-review/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/jordan-tatum-3/" },
    ],
    ultima_actualizacion: "2026-05-13",
    precio_msrp_eur: 130, // tarifa europea (sneakerjagers, IB8149-100). Antes 145 sin fuente
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005011984740781.html", precio_actual: 79.80, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: item muerto («Esta página no existe»)
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-jordan-tatum-3-zen.html", precio_actual: 109.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0DP2RTYSL?tag=canchazapa-21", precio_actual: 99.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // 22-oct: HV5882-100 hombre, carrito en 5 tallas (42,5-45,5) de 99,99 a 111,72 €; FuikaOmar agotada
      { tienda: "joom", url: "https://www.joom.com/es/products/68c9e3a3da556e01f521fec8?variant_id=68c9e3a3da556e2ef521fecf", precio_actual: 75, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-05-31" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 11. NIKE JA 2 — Tope gama, base rápido low-top
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-ja-2",
    slug: "nike-ja-2",
    marca: "Nike",
    modelo: "Ja 2",
    generacion: 2,
    sucesor_id: "nike-ja-3",
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Ja Morant",
    tecnologia_clave: ["Phylon midsole", "Forefoot Zoom Air"],
    peso_real_g: 337,
    altura: "low",
    horma: "normal",
    drop_mm: 4,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9, amortiguacion: 7, respuesta: 9,
      soporte_lateral: 8, estabilidad: 8, peso_score: 9,
      durabilidad_outdoor: 6, ventilacion: 9,
    },
    categoria_principal: "responsive",
    tags: ["signature", "tope-de-gama", "low-top", "ligera"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 85],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: {
      posiciones: ["pivot", "ala-pivot"],
      estilos: ["potente"],
      lesiones: ["tobillos"],
    },
    resumen: "Continuista respecto al Ja 1 pero con materiales más baratos. Buen performer pero sin alma. Tracción top, cushion firme y rápida.",
    pros: [
      "Tracción grippy y consistente",
      "Drop bajo (~4 mm) para court feel máximo",
      "Ligera y rápida",
      "Buen precio",
    ],
    contras: [
      "Materiales muy baratos, look poco premium",
      "Cushion firme, poca protección para pesados",
      "Diseño genérico sin identidad",
    ],
    veredicto: "Para guards rápidos con presupuesto medio que quieren un performer eficiente. Si valoras estética o cushion, mira el Dame 9.",
    imagen_principal: "/shoes/nike-ja-2.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-ja-2-good-but-boring/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/nike-ja-2/" },
    ],
    ultima_actualizacion: "2026-05-13",
    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0F44BX5GY?tag=canchazapa-21", precio_actual: 126.85, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-21" }, // s52 21-sep: "Nike Ja 2 - Tenis de baloncesto (FD7328-001)", Departamento Hombre, add-to-cart-button, 126,85 EUR
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-nike-ja-2-coconut.html", precio_actual: 109.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 12. LI-NING WAY OF WADE ALL CITY 13 — Value premium
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "lining-wow-allcity-13",
    slug: "lining-wow-allcity-13",
    marca: "Li-Ning",
    modelo: "Way of Wade All City 13",
    generacion: 13,
    sucesor_id: "lining-wow-allcity-14",
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Dwyane Wade",
    tecnologia_clave: ["Boom foam full-length", "GCU Rubber", "VAJRA SKIN upper", "TPU Euro Plate"],
    peso_real_g: 390,
    altura: "low",
    horma: "estrecha",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 8, amortiguacion: 8, respuesta: 8,
      soporte_lateral: 9, estabilidad: 9, peso_score: 6,
      durabilidad_outdoor: 8, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["signature", "value-premium", "china-brand", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 100],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"] },
    resumen: "Top tier performance a precio mid-tier. Cushion Boom de los mejores del mercado, tracción y soporte impecables. Una de las mejores compras del año.",
    pros: [
      "Cushion Boom elite full-length",
      "Tracción durable y agresiva",
      "Soporte excelente sin perder agilidad",
      "Relación calidad/precio insuperable",
    ],
    contras: [
      "Horma estrecha, los pies anchos sufren",
      "Disponibilidad limitada en España",
      "Estética polarizante",
    ],
    veredicto: "El mejor performance de su rango de precio si lo encuentras. No es para pies anchos ni para pívots pesados.",
    imagen_principal: "/shoes/lining-wow-allcity-13.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/way-of-wade-all-city-13-review/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/li-ning-way-of-wade-all-city-13/" },
    ],
    ultima_actualizacion: "2026-05-13",
    precio_msrp_eur: 150,
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005008340561587.html", precio_actual: 100.14, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: item muerto («Esta página no existe»)
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012795601046.html", precio_actual: 63.39, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: ABAV001-4, Marcas+ POIZON, IVA incluido
    ],
  },
  // LI-NING WAY OF WADE ALL CITY 13 ENCORE (alta: 21-oct-2026)
  {
    id: "lining-wow-allcity-13-encore",
    slug: "lining-wow-allcity-13-encore",
    marca: "Li-Ning",
    modelo: "Way of Wade All City 13 Encore",
    generacion: 13,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Dwyane Wade",
    tecnologia_clave: ["BOOM de longitud completa", "cables en el mediopié", "suela Tuff RB"],
    predecesor_id: "lining-wow-allcity-13",
    sucesor_id: null,
    peso_real_g: 390, // ESTIMADO: sin dato publicado; se toma el de la All City 13 (los análisis la ven algo más pesada)
    altura: "low",
    horma: "estrecha",
    drop_mm: 8, // sin dato oficial: heredado de la All City 13
    tipo_cierre: "cordones",
    material_superior: "knit",
    puntuaciones: {
      traccion: 10, amortiguacion: 9, respuesta: 8,
      soporte_lateral: 9, estabilidad: 9, peso_score: 6,
      durabilidad_outdoor: 9, ventilacion: 5,
    },
    categoria_principal: "balanced",
    tags: ["signature", "value-premium", "china-brand", "outdoor"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 100],
      estilos: ["explosivo", "equilibrado", "potente"],
    },
    no_recomendada_para: { posiciones: ["pivot"] },
    resumen:
      "Revisión de la All City 13 con BOOM de longitud completa, mejor sujeción en el talón y un tejido más premium. HoopsGeek le da un 8,9 con 8 análisis (puesto 18 de 416), con 9,5 en tracción y 9,4 en soporte, y el 100 % de los analistas la ve apta para exterior. Pega: ventila poco y la horma es algo estrecha.",
    pros: [
      "Tracción excelente; con polvo, basta una pasada de mano",
      "Mucho soporte y estabilidad lateral (HoopsGeek 9,4)",
      "BOOM de longitud completa, firme y con buen contacto con la pista",
      "Suela Tuff RB que aguanta la calle",
    ],
    contras: [
      "Transpira poco",
      "Horma algo estrecha",
      "Rígida al principio: necesita unos días de rodaje",
    ],
    veredicto:
      "De las zapatillas más completas que se pueden comprar a precio de gama media, y vale tanto para pabellón como para la calle. Si tu pie es ancho o pasas mucho calor jugando, mira otra.",
    imagen_principal: "/shoes/lining-wow-allcity-13-encore.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/li-ning-way-of-wade-all-city-13-encore/" },
    ],
    ultima_actualizacion: "2026-10-21",
    precio_msrp_eur: 105, // $114,99 de tarifa (HoopsGeek)
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005013149187366.html", precio_actual: 65.39, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // POIZON, ABAV047-1, 65,39-124,69 según talla, 13 tallas
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // 12-bis. LI-NING WAY OF WADE ALL CITY 14 — Mid-tier killer 2025
  // ─────────────────────────────────────────────────────────────────
  {
    id: "lining-wow-allcity-14",
    slug: "lining-wow-allcity-14",
    marca: "Li-Ning",
    modelo: "Way of Wade All City 14",
    generacion: 14,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Dwyane Wade",
    tecnologia_clave: ["BOOM foam full-length con inserto Super Boom en talón", "TPU Probar Loc torsion plate (placa muelle)", "Caja de EVA en talón"],
    predecesor_id: "lining-wow-allcity-13",
    peso_real_g: 370,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 10, amortiguacion: 9, respuesta: 9,
      soporte_lateral: 9, estabilidad: 9, peso_score: 7,
      durabilidad_outdoor: 9, ventilacion: 9,
    },
    categoria_principal: "balanced",
    tags: ["trending","signature", "value-premium", "china-brand", "tope-de-gama"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 95],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"] },
    resumen:
      "Top-tier performance a precio mid-tier. Según WearTesters, Way of Wade puede estar arrebatándole la corona a Jordan Brand: ofrecen un nivel técnico altísimo en un modelo que ni siquiera es su flagship. BOOM foam full-length + Super Boom en el talón + placa TPU a un precio contenido.",
    pros: [
      "Tracción excepcional (HG 9.5/10)",
      "Cushion BOOM + Super Boom y placa TPU de gama alta",
      "Soporte lateral muy sólido",
      "Outdoor durability decente (raro en zapas con foam premium)",
    ],
    contras: [
      "Disponibilidad limitada en España (importar)",
      "Fit puede necesitar break-in",
      "Materiales algo pesados",
    ],
    veredicto:
      "Si no quieres pagar lo que cuesta la WoW 12, la All City 14 es la opción más sensata del mercado: 90% del rendimiento por mucho menos dinero. Probablemente la mejor relación calidad-precio de 2025.",
    imagen_principal: "/shoes/lining-wow-allcity-14.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/way-of-wade-all-city-14-performance-review/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/li-ning-way-of-wade-all-city-14/" },
    ],
    ultima_actualizacion: "2026-06-02",
    precio_msrp_eur: 140,
    links_compra: [
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/li-ning/wade-all-city-14-multicolor", precio_actual: 139.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" }, // s52 21-sep: JSON-LD "Zapatillas Li - ning Wade All City 14", InStock, 5 tallas (7-9 USA)
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005011540494334.html", precio_actual: 131.82, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-03" }, // 18-sep: el item ya no existe en AliExpress
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012802154831.html", precio_actual: 91.39, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-23" }, // 2026-09-23: Wade All City 14 ABAW001-3, caña baja. Verificado por w27
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 13. NIKE KYRIE LOW 5 — Gama media, court feel
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-kyrie-low-5",
    slug: "nike-kyrie-low-5",
    marca: "Nike",
    modelo: "Kyrie Low 5",
    generacion: 5,
    año_lanzamiento: 2022,
    genero: "unisex",
    tecnologia_clave: ["Forefoot Zoom Air", "Phylon midsole"],
    peso_real_g: 329,
    altura: "low",
    horma: "estrecha",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9, amortiguacion: 8, respuesta: 9,
      soporte_lateral: 8, estabilidad: 8, peso_score: 9,
      durabilidad_outdoor: 6, ventilacion: 8,
    },
    categoria_principal: "responsive",
    tags: ["low-top", "ligera", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 85],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: {
      posiciones: ["pivot", "ala-pivot"],
      estilos: ["potente"],
      lesiones: ["tobillos"],
    },
    resumen: "Continuación de la fórmula Kyrie con menos drama: low-top reactivo y rápido. Cushion firme pensado para court feel máximo y aceleraciones.",
    pros: [
      "Tracción grippy multidireccional",
      "Court feel y respuesta top",
      "Ideal para crossovers y sprints",
      "Ligero y ágil",
    ],
    contras: [
      "Cushion firme y bajo, sin protección para pesados",
      "Outdoor limitado",
      "Ya no es Kyrie signature (Anta tiene su línea)",
    ],
    veredicto: "Para guards rápidos que priorizan court feel. Si pesas más de 90 kg o saltas mucho, busca cushion más generoso.",
    imagen_principal: "/shoes/nike-kyrie-low-5.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-kyrie-low-5-review/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/nike-kyrie-low-5/" },
    ],
    ultima_actualizacion: "2026-05-13",
    oculto: true,
    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0CRRVDBK6?tag=canchazapa-21", precio_actual: 197, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-21" }, // s52 21-sep: era una busqueda; ficha real "Nike Kyrie Low 5 - Zapatos para hombre", Departamento Hombre, con add-to-cart-button, 197,00 EUR = 1,64x MSRP
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012507149508.html", precio_actual: 140.69, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-07-01" }, // 18-sep: el item de AliExpress ya no existe ("Esta pagina no existe")
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 14. ANTA KAI 2 — Gama media, signature Kyrie
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "anta-kai-2",
    slug: "anta-kai-2",
    marca: "Anta",
    modelo: "KAI 2",
    generacion: 2,
    sucesor_id: "anta-kai-3",
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Kyrie Irving",
    tecnologia_clave: ["Nitro Edge foam", "Caged midsole", "Full-length rubber outsole"],
    predecesor_id: "anta-kai-1-speed",
    peso_real_g: 400,
    altura: "low",
    horma: "normal",
    drop_mm: 7,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 10, amortiguacion: 10, respuesta: 9,
      soporte_lateral: 9, estabilidad: 9, peso_score: 6,
      durabilidad_outdoor: 8, ventilacion: 9,
    },
    categoria_principal: "balanced",
    tags: ["signature", "value-premium", "china-brand", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 95],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"] },
    resumen: "Segunda signature de Kyrie con Anta. Salto importante desde la KAI 1: cushion mejor, materiales premium y tracción agresiva a un precio contenido.",
    pros: [
      "Tracción full-length de las mejores del año",
      "Nitro Edge bouncy y reactivo",
      "Materiales premium para su precio",
      "Soporte excelente con caged midsole",
    ],
    contras: [
      "Algo pesada para guards",
      "Disponibilidad limitada fuera de Asia",
      "Forefoot padding modesto",
    ],
    veredicto: "Si te gustan los Kyrie y quieres pagar menos, esta es tu zapa. Para guards y wings que necesitan agarre extremo.",
    imagen_principal: "/shoes/anta-kai-2.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/anta-kai-2-review/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/anta-kai-2/" },
    ],
    ultima_actualizacion: "2026-05-13",
    precio_msrp_eur: 140,
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005011570638695.html", precio_actual: 63.69, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-02" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=anta+kai+2&tag=canchazapa-21", precio_actual: 149, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-anta-kai-2-king-of-the-court.html", precio_actual: 114.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-08" }, // 8-nov: King of the Court, 9 tallas; la Moon solo tenía 1
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // 14-bis. ANTA KAI 2 SPEED — Versión Speed del KAI 2 (guards rápidos)
  // ─────────────────────────────────────────────────────────────────
  {
    id: "anta-kai-2-speed",
    slug: "anta-kai-2-speed",
    marca: "Anta",
    modelo: "KAI 2 Speed",
    generacion: 2,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Kyrie Irving",
    tecnologia_clave: ["Amortiguación A-SHOCK PRO", "Upper de malla MONO ultraligera", "Paneles laterales TPU", "Estructura de nylon en X en el mediopié"],
    predecesor_id: "anta-kai-1-speed",
    peso_real_g: 360,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9, amortiguacion: 8, respuesta: 9,
      soporte_lateral: 9, estabilidad: 9, peso_score: 8,
      durabilidad_outdoor: 7, ventilacion: 9,
    },
    categoria_principal: "responsive",
    tags: ["signature", "ligera", "indoor", "china-brand"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 90],
      estilos: ["explosivo", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot", "ala-pivot"], estilos: ["potente"] },
    resumen:
      "Versión Speed del KAI 2: silueta más estilizada y redondeada que el KAI 2 normal, pensada para movimientos rápidos del pie y estructura más ligera. Tobillera suave con almohadilla para tendón de Aquiles, malla ultraligera y amortiguación A-SHOCK PRO. Anta recomienda uso indoor.",
    pros: [
      "Diseñada específicamente para bases que priorizan velocidad",
      "Malla ultraligera muy transpirable",
      "Insertos termoplásticos laterales para contención",
      "Precio muy competitivo en AliExpress",
    ],
    contras: [
      "Reviews oficiales (HG/WT) aún no disponibles — datos provisionales",
      "Uso recomendado solo interior (suela menos preparada para asfalto)",
      "Cushion básico, no para impactos pesados",
    ],
    veredicto:
      "Si juegas de base/escolta indoor y quieres una zapa ligera y reactiva a precio chollo, la KAI 2 Speed es candidata. Sin reviews exhaustivas todavía: puntuaciones basadas en specs oficiales del fabricante y predecesora KAI 1 Speed.",
    imagen_principal: "/shoes/anta-kai-2-speed.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia", datos: "Specs oficiales Anta + comparativa con KAI 1 Speed. Pendiente reviews HoopsGeek/WearTesters." },
    ],
    ultima_actualizacion: "2026-06-02",
    precio_msrp_eur: 90,
    links_compra: [
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/anta/kai-2-speed-blue", precio_actual: 93.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" }, // s52 21-sep: JSON-LD "Zapatillas Anta KAI 2 Speed Blue", InStock, pero solo 4 tallas (10,5 / 13 / 14 / 15 USA)
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005010621033449.html", precio_actual: 51.39, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-02" }, // 18-sep: el item ya no existe en AliExpress
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012834584397.html", precio_actual: 56.69, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-23" }, // 2026-09-23: "KAI SPEED 2" 912541114S, caña baja: el item anterior (1005010621033449) murio el 18-sep. Verificado por w27
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // 14-ter. ANTA KAI 3 — Generación nueva Kyrie Irving signature
  // ─────────────────────────────────────────────────────────────────
  {
    id: "anta-kai-3",
    slug: "anta-kai-3",
    marca: "Anta",
    modelo: "KAI 3",
    generacion: 3,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Kyrie Irving",
    tecnologia_clave: ["Nitrogen (N2) foam sobre base ETPU", "Shank de fibra de carbono", "Paredes laterales de espuma envolventes", "Suela multidireccional de dibujo ondulado", "Upper de malla TPU tejida"],
    predecesor_id: "anta-kai-2",
    peso_real_g: 390,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 10, amortiguacion: 10, respuesta: 9,
      soporte_lateral: 10, estabilidad: 9, peso_score: 6,
      durabilidad_outdoor: 9, ventilacion: 9,
    },
    categoria_principal: "balanced",
    tags: ["signature", "value-premium", "china-brand"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [70, 100],
      estilos: ["explosivo", "equilibrado", "potente"],
    },
    no_recomendada_para: { estilos: ["tirador"] },
    resumen:
      "Tercera generación de la línea KAI de Kyrie con Anta. Mantiene la receta ganadora (tracción excepcional + soporte lateral premium) y mejora el cushion con Nitrogen foam. HG le da 8.6 global con soporte 9.1. Pesa parecido a la 2 pero es una zapa más completa para guards explosivos pesados.",
    pros: [
      "Soporte lateral excepcional (HG 9.1/10)",
      "Tracción agresiva muy fiable",
      "Nitrogen foam aporta buen impacto absorption",
      "Outdoor decent (HG 75%)",
    ],
    contras: [
      "Peso medio-alto (no es para guards ligeros)",
      "Low-top: poca sujeción de tobillo si vienes de esguinces",
      "Disponibilidad limitada en Europa",
    ],
    veredicto:
      "Si te gustó la KAI 1 o KAI 2 y quieres más cushion + más soporte (aunque más peso), la KAI 3 es la evolución natural. Excelente para guards explosivos pesados (70-100kg).",
    imagen_principal: "/shoes/anta-kai-3.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/anta-kai-3/" },
    ],
    ultima_actualizacion: "2026-06-02",
    precio_msrp_eur: 130,
    links_compra: [
      { tienda: "joom", url: "https://www.joom.com/es/products/6973cac89d658501efa7ae30?variant_id=6973cac99d658577efa7ae3a", precio_actual: 109, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-06-02" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=anta+kai+3+baloncesto&tag=canchazapa-21", precio_actual: 130, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-02" },
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005013094137186.html", precio_actual: 95.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-23" }, // 2026-09-23: KAI 3 caña baja 112631102-1. Verificado por w27
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // 14-quater. PUMA HALI 1 — Signature debut Tyrese Haliburton
  // ─────────────────────────────────────────────────────────────────
  {
    id: "puma-hali-1",
    slug: "puma-hali-1",
    marca: "Puma",
    modelo: "Hali 1",
    generacion: 1,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Tyrese Haliburton",
    tecnologia_clave: ["NITROFOAM de longitud completa", "TPU midfoot shank", "PUMAGRIP"],
    predecesor_id: null,
    peso_real_g: 405,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9, amortiguacion: 10, respuesta: 9,
      soporte_lateral: 9, estabilidad: 9, peso_score: 6,
      durabilidad_outdoor: 7, ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["signature", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 95],
      estilos: ["tirador", "equilibrado", "explosivo"],
    },
    no_recomendada_para: { posiciones: ["pivot"] },
    resumen:
      "Debut signature de Tyrese Haliburton con Puma. Monta Nitrofoam de longitud completa para un cushion bouncy y reactivo, con tracción PUMAGrip excelente (HG 9.3/10). Diseñada para guards versátiles que mezclan tirador y explosivo. Low-top y una de las signatures debut más prometedoras de 2025.",
    pros: [
      "Tracción excepcional PUMAGrip (HG 9.3/10)",
      "Cushion equilibrado de Nitrofoam",
      "Cushion Nitrofoam de longitud completa, bouncy y reactivo",
      "Precio razonable para una signature",
    ],
    contras: [
      "Outdoor flojo (HG 50% — no apta para asfalto regular)",
      "Fit puede necesitar tallar arriba en pie ancho",
      "Marca nueva en signature: menos demanda secundaria",
    ],
    veredicto:
      "Una signature debut que cumple con todo: tracción de élite, cushion versátil y ligereza. Si te gusta la línea Stewie de Puma o querías una alternativa a las Curry/Sabrina, la Hali 1 es candidata seria.",
    imagen_principal: "/shoes/puma-hali-1.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/puma-hali-1/" },
    ],
    ultima_actualizacion: "2026-06-02",
    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/puma/hali-1-gray-echo-feather-gray", precio_actual: 51.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" },
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/puma/hali-1-opal-blissful-blue-royal-saphire", precio_actual: 77.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" },
      { tienda: "puma_es", url: "https://eu.puma.com/es/es/pd/zapatillas-de-baloncesto-hali-1-unisex/313450?swatch=01", precio_actual: 104, disponible: false, tiene_afiliado: false, ultima_verificacion: "2026-06-05" }, // 22-sep: AGOTADO en Puma ES (JSON-LD OutOfStock + "AGOTADO" en pagina). Es el unico colorway de esta ficha alli. Le quedan los dos de Basketball Emotion.
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=puma+hali+1+basketball&tag=canchazapa-21", precio_actual: 120, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-02" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // 14-quinquies. NIKE GIANNIS FREAK 7 — Última gen Freak signature
  // ─────────────────────────────────────────────────────────────────
  {
    id: "nike-giannis-freak-7",
    slug: "nike-giannis-freak-7",
    marca: "Nike",
    modelo: "Giannis Freak 7",
    generacion: 7,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Giannis Antetokounmpo",
    tecnologia_clave: ["Cushlon 3.0 full-length", "TPU midfoot shank"],
    predecesor_id: "nike-zoom-freak-6",
    sucesor_id: "nike-giannis-freak-8",
    peso_real_g: 391,
    altura: "low",
    horma: "normal",
    drop_mm: 5,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9, amortiguacion: 8, respuesta: 8,
      soporte_lateral: 9, estabilidad: 9, peso_score: 6,
      durabilidad_outdoor: 4, ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["signature", "value"],
    ideal_para: {
      posiciones: ["alero", "ala-pivot", "pivot"],
      peso_jugador_kg: [80, 110],
      estilos: ["explosivo", "potente", "equilibrado"],
    },
    no_recomendada_para: { estilos: ["tirador"] },
    resumen:
      "Séptima signature de Giannis. Mantiene la receta: tracción agresiva (HG 8.5), cushion Cushlon 3.0 (sin unidad Zoom) para forwards/pivots. Precio muy accesible y suele encontrarse rebajada. HG le da 7.8 global, no es la mejor de la saga (Freak 5/6 eran superiores) pero es un value pick brutal a su precio.",
    pros: [
      "Precio chollo cuando está en oferta",
      "Tracción muy fiable (HG 8.5)",
      "Soporte lateral sólido (Giannis es explosivo)",
    ],
    contras: [
      "Outdoor pobre (HG 38% — solo indoor)",
      "Fit puede ir grande, prueba media talla menos",
      "Cushion no es premium (no compite con LeBron/KD)",
    ],
    veredicto:
      "Si juegas de alero/ala-pívot/pivot y buscas value a buen precio, la Freak 7 es candidata clara. Para indoor exclusivamente.",
    imagen_principal: "/shoes/nike-giannis-freak-7.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/nike-giannis-freak-7/" },
    ],
    ultima_actualizacion: "2026-06-02",
    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA53977147%2F", precio_actual: 68.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-29" },
      { tienda: "joom", url: "https://www.joom.com/es/products/6995a03236111c010b2e9a0a?variant_id=6995a03236111ca90b2e9a22", precio_actual: 56, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-06-02" },
      { tienda: "joom", url: "https://www.joom.com/es/products/6951f7637afe890117de18c0", precio_actual: 75, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-06-05" },
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/nike/giannis-freak-7-all-star-volt-black", precio_actual: 102.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" },
      { tienda: "amazon_es", url: "https://www.amazon.es/Giannis-Zapatillas-b%C3%A1squetbol-Hombre-Metallic/dp/B0DYLDTQDP?tag=canchazapa-21", precio_actual: 114.17, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-11" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 15. ANTA KT 10 — Gama media, tirador estable
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "anta-kt-10",
    slug: "anta-kt-10",
    marca: "Anta",
    modelo: "KT 10",
    generacion: 10,
    sucesor_id: "anta-kt-11",
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Klay Thompson",
    tecnologia_clave: ["NitroEdge foam", "Carbon fiber plate", "TPU sidewall plates"],
    peso_real_g: 411,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 10, amortiguacion: 10, respuesta: 10,
      soporte_lateral: 10, estabilidad: 10, peso_score: 6,
      durabilidad_outdoor: 6, ventilacion: 9,
    },
    categoria_principal: "balanced",
    tags: ["signature", "value-premium", "china-brand"],
    ideal_para: {
      posiciones: ["escolta", "alero", "ala-pivot"],
      peso_jugador_kg: [75, 105],
      estilos: ["tirador", "equilibrado", "potente"],
      lesiones_compatibles: [],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen: "Una de las shoes más completas de 2024-25. Cushion estable, soporte top y carbon plate. Necesita break-in pero luego es una bestia versátil.",
    pros: [
      "NitroEdge bouncy con carbon plate",
      "Soporte y containment elite",
      "Versátil para todas las posiciones",
      "Materiales premium",
    ],
    contras: [
      "Pesada y rígida los primeros usos",
      "Forefoot stiff, sacrifica agilidad",
      "Tracción sufre en pista polvorienta",
    ],
    veredicto: "Para tiradores y wings que valoran estabilidad sobre velocidad. Klay-style: tirar con plataforma sólida.",
    imagen_principal: "/shoes/anta-kt-10.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/anta-kt-10-review/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/anta-kt-10/" },
    ],
    ultima_actualizacion: "2026-05-13",
    precio_msrp_eur: 160,
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012498467123.html", precio_actual: 100.99, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-24" }, // 18-sep: el item ya no existe en AliExpress
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012505451023.html", precio_actual: 104.39, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: item muerto: «Esta página no existe»
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012883811229.html", precio_actual: 107.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: POIZON, 112441101-6, 107,99 en 39, 42, 44,5 y 47 (hasta 189,99 en el resto)
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-anta-kt10-low-graffiti.html", precio_actual: 139.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: solo queda la 44
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 16. JORDAN LUKA 3 — Gama media, outdoor balanced
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "jordan-luka-3",
    slug: "jordan-luka-3",
    marca: "Jordan",
    modelo: "Luka 3",
    generacion: 3,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Luka Dončić",
    tecnologia_clave: ["Full-length Cushlon 3.0 foam", "IsoPlate", "Multidirectional traction"],
    sucesor_id: "jordan-luka-4",
    peso_real_g: 384,
    altura: "low",
    horma: "normal",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9, amortiguacion: 7, respuesta: 7,
      soporte_lateral: 9, estabilidad: 8, peso_score: 7,
      durabilidad_outdoor: 7, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["signature", "moderna"],
    ideal_para: {
      posiciones: ["escolta", "alero", "base"],
      peso_jugador_kg: [70, 100],
      estilos: ["equilibrado", "potente"],
    },
    no_recomendada_para: { estilos: ["explosivo"] },
    resumen: "Decente pero sin innovación para un signature de su precio. Lo mejor es la tracción y el IsoPlate. Materiales pobres para el precio.",
    pros: [
      "Tracción multidireccional fantástica",
      "IsoPlate da estabilidad lateral",
      "Buena para outdoor casual",
      "Mejor cushion que Luka 1/2",
    ],
    contras: [
      "Materiales baratos para el precio",
      "Sin innovación tecnológica",
      "Cushion no destaca en nada",
    ],
    veredicto: "Solo si encuentras buena oferta. A precio completo hay mejores. Para jugadores ground-based equilibrados.",
    imagen_principal: "/shoes/jordan-luka-3.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/jordan-luka-3-review/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/jordan-luka-3/" },
    ],
    ultima_actualizacion: "2026-05-13",
    precio_msrp_eur: 130,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0DC6YYJC1?tag=canchazapa-21", precio_actual: 179.38, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 17. LI-NING WAY OF WADE 12 — Tope gama, ligera reactiva
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "lining-wow-12",
    slug: "lining-wow-12",
    marca: "Li-Ning",
    modelo: "Way of Wade 12",
    generacion: 12,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Dwyane Wade",
    tecnologia_clave: ["Super Boom foam", "Carbon fiber plate", "GCU outsole", "TPEE toebox"],
    peso_real_g: 346,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 10, amortiguacion: 10, respuesta: 10,
      soporte_lateral: 10, estabilidad: 10, peso_score: 8,
      durabilidad_outdoor: 3, ventilacion: 9,
    },
    categoria_principal: "balanced",
    tags: ["trending","signature", "value-premium", "china-brand", "ligera", "tope-de-gama"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 95],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"] },
    resumen: "Lo mejor de las WoW 10 y 11 combinado: bouncy y con carbon plate. Una de las mejores basket de 2024 a cualquier precio.",
    pros: [
      "Peso contenido para una zapa de gama alta",
      "Super Boom bouncy y rápida",
      "Carbon plate aporta propulsión",
      "Glove-like fit excelente",
    ],
    contras: [
      "Tracción ocasional necesita wiping",
      "Disponibilidad limitada en Europa",
      "Estética polariza",
    ],
    veredicto: "Para guards explosivos que quieren todo: ligereza, cushion y respuesta. El secreto mejor guardado del mercado.",
    imagen_principal: "/shoes/lining-wow-12.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/way-of-wade-12-performance-review/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/li-ning-way-of-wade-12/" },
    ],
    ultima_actualizacion: "2026-05-13",
    precio_msrp_eur: 200,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/Li-Ning-Profesionales-Baloncesto-Antideslizantes-Basquetbol/dp/B00A2G1P4W?tag=canchazapa-21", precio_actual: 175, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-24" }, // w17 18-sep: es OTRO producto
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005010685068543.html", precio_actual: 211, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-01" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 18. NEW BALANCE FRESH FOAM BB v3 — Cushion king for big players
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nb-fresh-foam-bb-v3",
    slug: "nb-fresh-foam-bb-v3",
    marca: "New Balance",
    modelo: "Fresh Foam BB v3",
    generacion: 3,
    año_lanzamiento: 2025,
    genero: "unisex",
    tecnologia_clave: ["Dual-density Fresh Foam X midsole", "Full-length underfoot plate", "Dual TPU shanks", "Segmented wavy-tread outsole"],
    peso_real_g: 397,
    altura: "mid",
    horma: "ancha",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 8, amortiguacion: 9, respuesta: 7,
      soporte_lateral: 8, estabilidad: 8, peso_score: 6,
      durabilidad_outdoor: 7, ventilacion: 7,
    },
    categoria_principal: "cushion-focused",
    tags: ["tope-de-gama", "moderna"],
    ideal_para: {
      posiciones: ["alero", "ala-pivot", "pivot"],
      peso_jugador_kg: [80, 110],
      estilos: ["potente", "equilibrado"],
      lesiones_compatibles: ["rodillas", "fascia"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen: "El mejor Fresh Foam BB hasta la fecha: cushion enorme sin perder court feel del todo. Tracción sólida con suela segmentada de dibujo ondulado. Penaliza altura y peso.",
    pros: [
      "Cushion plush sin precedentes para NB basket",
      "Tracción fiable con dibujo ondulado",
      "Cómodo desde el primer día",
      "Buena para pies anchos",
    ],
    contras: [
      "Sit-high, te separa del suelo",
      "Pesada (410 g)",
      "Respuesta limitada por la cantidad de foam",
    ],
    veredicto: "Para jugadores pesados que priorizan absorción sobre velocidad. Pívots y forwards la amarán; bases la odiarán.",
    imagen_principal: "/shoes/nb-fresh-foam-bb-v3.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/new-balance-fresh-foam-bb-v3-review/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/new-balance-fresh-foam-bb-v3/" },
    ],
    ultima_actualizacion: "2026-05-13",
    oculto: true,
    precio_msrp_eur: 140,
    links_compra: [
      { tienda: "nb_es", url: "https://www.newbalance.es/es/pd/fresh-foam-bb-v3/BBFRSV3-49565.html", precio_actual: 84, disponible: false, tiene_afiliado: false, ultima_verificacion: "2026-09-11" }, // 22-sep: NB ES ya NO la vende (busqueda "fresh foam bb v3" da 5 resultados, todos running/walking/tennis de mujer). Control positivo: "baloncesto" devuelve 32 articulos con P400 a 140 EUR, o sea que la tienda sigue viva.
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=new+balance+fresh+foam+bb+v3+baloncesto&tag=canchazapa-21", precio_actual: 139, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 19. ADIDAS HARDEN VOL 9 — Gama media, tirador potente
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "adidas-harden-vol-9",
    slug: "adidas-harden-vol-9",
    marca: "Adidas",
    modelo: "Harden Vol 9",
    generacion: 9,
    sucesor_id: "adidas-harden-vol-10",
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "James Harden",
    tecnologia_clave: ["Boost + Lightstrike combo", "Containment cage upper"],
    peso_real_g: 414,
    altura: "low",
    horma: "normal",
    drop_mm: 7,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9, amortiguacion: 9, respuesta: 9,
      soporte_lateral: 9, estabilidad: 9, peso_score: 5,
      durabilidad_outdoor: 7, ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["signature", "moderna"],
    ideal_para: {
      posiciones: ["escolta", "alero", "base"],
      peso_jugador_kg: [70, 100],
      estilos: ["equilibrado", "potente", "tirador"],
    },
    no_recomendada_para: { estilos: ["explosivo"] },
    resumen: "Evolución refinada de la línea Harden. Más ligera que la 8, con cushion balanceado y tracción fiable indoor. No es revolucionaria pero es sólida.",
    pros: [
      "Boost + Lightstrike cómodo y reactivo",
      "Soporte lateral excelente",
      "Más ligera que la Vol 8",
      "Buena para tiradores potentes",
    ],
    contras: [
      "Tracción thin, dura poco outdoor",
      "Sin innovación fuerte",
      "Estética polariza",
    ],
    veredicto: "Para guards y wings que valoran cushion y soporte sobre velocidad. Mejor opción Harden en años.",
    imagen_principal: "/shoes/adidas-harden-vol-9.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/adidas-harden-vol-9-review/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/adidas-harden-volume-9/" },
    ],
    ultima_actualizacion: "2026-05-28",
    precio_msrp_eur: 160,
    links_compra: [
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fadidas-zapatilla-baloncesto-harden-volume-9-jr2506-1001051705-p", precio_actual: 103.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "adidas_es", url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Fzapatilla-harden-volume-9%2FJS1304.html", precio_actual: 160, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: AGOTADA en la página de adidas.es
      { tienda: "amazon_es", url: "https://www.amazon.es/adidas-Harden-JR2506-Zapatillas-baloncesto/dp/B0DTTMXG36?tag=canchazapa-21", precio_actual: 285.72, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: sin buybox: solo un vendedor externo (reventa)
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 20. ADIDAS DAME CERTIFIED — Value premium budget
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "adidas-dame-certified",
    slug: "adidas-dame-certified",
    marca: "Adidas",
    modelo: "Dame Certified",
    año_lanzamiento: 2024,
    sucesor_id: "adidas-dame-certified-3",
    genero: "unisex",
    signature_player: "Damian Lillard",
    tecnologia_clave: ["Bounce foam", "Wavebone outsole", "Wide base"],
    peso_real_g: 404, // RunRepeat, laboratorio (2-nov-2026)
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9, amortiguacion: 6, respuesta: 7,
      soporte_lateral: 7, estabilidad: 8, peso_score: 6,
      durabilidad_outdoor: 9, ventilacion: 7,
    },
    categoria_principal: "traction-king",
    tags: ["signature", "presupuesto", "value-premium"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 90],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "Modelo budget de Lillard que sorprende: tracción top, base ancha súper estable y materiales que se sienten premium. El cushion firme es su único pero.",
    pros: [
      "Tracción wavebone agresiva y durable",
      "Base muy ancha y estable",
      "Materiales premium para su precio",
      "Excelente para outdoor",
    ],
    contras: [
      "Cushion firme con poca protección para pesados",
      "Pesada (404 g)",
      "Diseño minimalista que no enamora",
    ],
    veredicto: "La mejor opción budget para guards que necesitan tracción y soporte. Si pesas más de 90 kg, busca cushion más generoso.",
    imagen_principal: "/shoes/adidas-dame-certified.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/adidas-dame-certified/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/adidas-dame-certified/" },
    ],
    ultima_actualizacion: "2026-05-28",
    precio_msrp_eur: 95,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0BNN8MF4M?tag=canchazapa-21", precio_actual: 60.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" }, // s52 21-sep: "adidas Dame Certified, Zapatillas Hombre", Departamento Hombre, add-to-cart-button, 70,00 EUR (los otros dos enlaces son otra variante / busqueda)
      { tienda: "amazon_es", url: "https://www.amazon.es/adidas-Zapatillas-Lillard-Certified-Unisex/dp/B0CYN6L7VK/ref=sr_1_1?tag=canchazapa-21", precio_actual: 42.58, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-13" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=adidas+dame+certified+baloncesto&tag=canchazapa-21", precio_actual: 59.90, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" }, // w17 18-sep: la busqueda no devuelve el modelo
    ],
  },

  // ADIDAS DAME CERTIFIED 3 — budget Dame, soporte y fit top por <50€
  {
    id: "adidas-dame-certified-3",
    slug: "adidas-dame-certified-3",
    marca: "Adidas",
    modelo: "Dame Certified 3",
    generacion: 3,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Damian Lillard",
    tecnologia_clave: ["Bounce foam full-length", "Midfoot shank TPU", "Upper de malla"],
    predecesor_id: "adidas-dame-certified",
    sucesor_id: null,
    peso_real_g: 380,
    altura: "low",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 7, amortiguacion: 7.5, respuesta: 7,
      soporte_lateral: 8, estabilidad: 8, peso_score: 7,
      durabilidad_outdoor: 6, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["budget", "guard", "indoor"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 95],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: ["explosivo"] },
    resumen: "La tercera Dame Certified mantiene la fórmula budget de la línea: Bounce foam full-length cómodo y protector, soporte y estabilidad sobresalientes (midfoot shank grueso) y un fit excelente. Su punto flojo es la tracción en pista con polvo y el upper de malla algo rígido.",
    pros: ["Soporte y estabilidad de gama superior", "Fit excelente, true to size", "Bounce foam cómodo y protector", "Relación calidad-precio brutal cuando está rebajada"],
    contras: ["Tracción sufre con polvo", "Upper de malla rígido", "Goma fina: durabilidad outdoor justa"],
    veredicto: "Una de las mejores compras budget de adidas para pista interior limpia: soporte y fit de zapatilla mucho más cara. Si tu pista tiene polvo, limpia la suela a menudo o mira otra opción.",
    imagen_principal: "/shoes/adidas-dame-certified-3.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/adidas-dame-certified-3/" },
    ],
    ultima_actualizacion: "2026-06-12",
    oculto: true, // 8-nov: menos de 4 tallas en su única afiliada
    precio_msrp_eur: 80,
    links_compra: [
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fadidas%2Fzapatillas-de-baloncesto-adidas-dame-certified-3-negro-129257.html", precio_actual: 47.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 21. PUMA MB.04 — Gama media, signature LaMelo
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "puma-mb-04",
    slug: "puma-mb-04",
    marca: "Puma",
    modelo: "MB.04",
    generacion: 4,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "LaMelo Ball",
    tecnologia_clave: ["Nitro foam pucks", "EVA carrier", "Mesh upper"],
    peso_real_g: 390,
    altura: "mid",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 8, amortiguacion: 9, respuesta: 8,
      soporte_lateral: 9, estabilidad: 8, peso_score: 6,
      durabilidad_outdoor: 2, ventilacion: 8,
    },
    categoria_principal: "cushion-focused",
    tags: ["signature", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [70, 95],
      estilos: ["equilibrado", "tirador"],
    },
    no_recomendada_para: { estilos: ["explosivo"] },
    resumen: "Cuarta signature de LaMelo. Nitro foam cómodo y bouncy, lockdown excelente. Penaliza en tracción sobre pista sucia y en outdoor.",
    pros: [
      "Nitro foam reactivo y protector",
      "Lockdown y fit excelentes",
      "Mejor estética de la línea MB",
      "Cómoda como lifestyle también",
    ],
    contras: [
      "Tracción inconsistente en pista sucia",
      "No apta para outdoor",
      "Pesada y bulky",
    ],
    veredicto: "Para guards y wings que aman la línea MB y juegan indoor en pista limpia. Outdoor: olvídalo.",
    imagen_principal: "/shoes/puma-mb-04.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/puma-mb04/" },
    ],
    ultima_actualizacion: "2026-05-13",
    precio_msrp_eur: 130,
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-puma-mb04-love.html", precio_actual: 74.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fzapatillas-de-baloncesto-adulto-puma-lamelo-ball-mb04-low-azul%2F372870%2Fm8967856", precio_actual: 114.99, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0DTNVP8DL?tag=canchazapa-21", precio_actual: 281.69, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: la búsqueda resolvía a esta ficha: reventa, un solo vendedor externo
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-puma-mb04-gem.html", precio_actual: 84.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: Gem, 6 tallas
    ],
  },
  // PUMA MB.04 LOW — el corte bajo de la MB.04 (alta: 22-oct-2026)
  {
    id: "puma-mb-04-low",
    slug: "puma-mb-04-low",
    marca: "Puma",
    modelo: "MB.04 Low",
    generacion: 4,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "LaMelo Ball",
    tecnologia_clave: ["Nitro foam en talón y antepié dentro de una entresuela de EVA", "jaula lateral de TPU", "parte de arriba textil con refuerzos de TPU"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 370, // ESTIMADO: sin dato publicado; algo menos que la MB.04 mid (390 g), que WearTesters ve más pesada
    altura: "low",
    horma: "normal",
    drop_mm: 8, // sin dato oficial: el de la MB.04
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 7, amortiguacion: 8, respuesta: 8,
      soporte_lateral: 8, estabilidad: 9, peso_score: 7,
      durabilidad_outdoor: 4, ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["signature", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 95],
      estilos: ["equilibrado", "tirador", "explosivo"],
    },
    no_recomendada_para: { posiciones: ["pivot"] },
    resumen:
      "El corte bajo de la cuarta signature de LaMelo Ball. WearTesters le da un 8/10 y la ve algo mejor que la MB.04 mid: cambia la jaula de goma por una parte de arriba textil, más ligera, flexible y transpirable, con la misma amortiguación de Nitro. Agarra muy bien en pista limpia, pero con polvo resbala.",
    pros: [
      "Parte de arriba textil: más ligera, flexible y fresca que la de la mid",
      "Nitro foam con buena protección, que se suelta tras unos días de uso",
      "Base ancha y plana: muy estable",
      "Talla fiel y mucho acolchado interior",
    ],
    contras: [
      "Tracción irregular en pistas con polvo",
      "Poco recomendable para la calle: la goma se gasta",
      "La lengüeta es voluminosa y pesa sobre el tobillo",
    ],
    veredicto:
      "Para bases, escoltas y aleros que juegan en pabellones limpios y quieren una MB.04 más ligera y jugable que la mid. Si tu pista tiene polvo o juegas en la calle, hay opciones más agarradas.",
    imagen_principal: "/shoes/puma-mb-04-low.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/puma-mb-04-low-review/" },
    ],
    ultima_actualizacion: "2026-10-22",
    precio_msrp_eur: 115, // $125 de tarifa (WearTesters)
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-puma-mb-04-low-alien-skin.html", precio_actual: 79.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // Alien Skin, 5 tallas (44-49,5)
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0FP8BKP5D?tag=canchazapa-21", precio_actual: 82.35, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // Ice White, Unisex adulto, 5 tallas (42-48)
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 22. NIKE PRECISION 8 — Presupuesto iniciación
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-precision-8",
    slug: "nike-precision-8",
    marca: "Nike",
    modelo: "Precision 8",
    generacion: 8,
    año_lanzamiento: 2025,
    genero: "unisex",
    tecnologia_clave: ["Phylon midsole", "Herringbone outsole"],
    peso_real_g: 365,
    altura: "mid",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 8, amortiguacion: 6, respuesta: 6,
      soporte_lateral: 7, estabilidad: 6, peso_score: 7,
      durabilidad_outdoor: 8, ventilacion: 7,
    },
    categoria_principal: "traction-king",
    tags: ["presupuesto", "iniciacion"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 85],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "La basket más barata de Nike y sorprende. Tracción fiable, soporte decente, cushion básico pero funcional. Mejor opción económica con tick.",
    pros: [
      "Tracción herringbone multidireccional",
      "Soporte sólido para el precio",
      "Rubber duradero para outdoor",
      "Precio muy contenido para una Nike",
    ],
    contras: [
      "Cushion Phylon básico, sin Zoom",
      "Materiales modestos",
      "No para impactos grandes",
    ],
    veredicto: "Ideal para inicio o jugador casual con presupuesto bajo. Si compites en serio, sube de gama.",
    imagen_principal: "/shoes/nike-precision-8-low.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-precision-8-performance-review/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/nike-precision-8/" },
    ],
    ultima_actualizacion: "2026-06-03",
    oculto: true,
    precio_msrp_eur: 80,
    links_compra: [],
  },
  // ADIDAS BREAKAWAY: sin reseñas y sin ficha oficial localizada; nota estimada
  {
    id: "adidas-breakaway",
    slug: "adidas-breakaway",
    marca: "adidas",
    modelo: "Breakaway",
    generacion: 1,
    año_lanzamiento: 2026, // SIN CONFIRMAR: adidas.es no la devuelve en su buscador
    genero: "unisex",
    tecnologia_clave: ["Upper textil", "Suela de goma"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 350, // Dato de Atmósfera (350,4 g), sin confirmar en otra fuente
    altura: "low", // Por la foto de la tienda
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 7, amortiguacion: 6, respuesta: 6,
      soporte_lateral: 6, estabilidad: 7, peso_score: 8,
      durabilidad_outdoor: 5, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["low-top", "presupuesto", "iniciacion"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 85],
      estilos: ["equilibrado", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "Zapatilla de baloncesto de gama de entrada de adidas, de caña baja, con upper textil y suela de goma. Todavía sin reseñas propias y sin datos de amortiguación publicados.",
    pros: [
      "Precio contenido para una adidas de baloncesto",
      "Upper textil, pensado para ventilar",
      "Atmósfera la vende con tallas de adulto repartidas",
    ],
    contras: [
      "Todavía SIN review de rendimiento: la nota es una estimación",
      "No hemos encontrado qué espuma lleva",
      "Peso según la tienda, sin una segunda fuente",
    ],
    veredicto: "Una opción para empezar o para jugar de vez en cuando. Sabemos poco de ella: la nota es una estimación nuestra por su gama y sus materiales, y la revisaremos si alguien la analiza.",
    imagen_principal: "/shoes/adidas-breakaway.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-11-03",
    precio_msrp_eur: 85, // Precio tachado de Atmósfera, sin tarifa oficial
    links_compra: [
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fadidas%2Fzapatillas-de-baloncesto-adidas-breakaway-negro-183432.html", precio_actual: 68, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-03" }, // 3-nov: 7 tallas (42 2/3 a 47 1/3)
    ],
  },

  // UA CURRY SPLASH 25: sin reseñas; nota estimada
  {
    id: "ua-curry-splash-25",
    slug: "ua-curry-splash-25",
    marca: "Under Armour",
    modelo: "Curry Splash 25",
    generacion: 25,
    año_lanzamiento: 2025, // Por el nombre, sin confirmar
    genero: "unisex",
    signature_player: "Stephen Curry",
    tecnologia_clave: ["Micro G midsole", "Rubber outsole with circular traction pattern", "Half-bootie mesh upper"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 361, // 12,75 oz según Under Armour
    altura: "low", // «Medio botín» es la construcción interior: por la foto es baja
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 7, amortiguacion: 6, respuesta: 7,
      soporte_lateral: 6, estabilidad: 6, peso_score: 8,
      durabilidad_outdoor: 6, ventilacion: 8,
    },
    categoria_principal: "responsive",
    tags: ["budget", "curry", "entrada-gama", "low-top"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [55, 85],
      estilos: ["tirador", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "La Curry más sencilla de Under Armour: mediasuela Micro G, upper de malla con construcción de medio botín y suela de goma con dibujo circular. Todavía sin reseñas propias.",
    pros: [
      "Micro G de longitud completa, pensada para notar la pista",
      "Malla ligera que ventila bien sobre el papel",
      "Atmósfera tiene el color marrón con tallas de adulto repartidas",
    ],
    contras: [
      "Todavía SIN review de rendimiento: la nota es una estimación",
      "Micro G es una espuma más básica que las de la línea principal de Curry",
      "Muchas tallas agotadas en el otro color de la tienda",
    ],
    veredicto: "Para un base o escolta ligero que quiere una Curry barata y no busca mucha amortiguación. La nota es una estimación nuestra a partir de sus especificaciones; la revisaremos si alguien la analiza.",
    imagen_principal: "/shoes/ua-curry-splash-25.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-11-03",
    precio_msrp_eur: 110, // Precio tachado de Atmósfera, sin tarifa oficial en España
    links_compra: [
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Funder-armour%2Fzapatillas-de-baloncesto-under-armour-curry-splash-25-marron-152421.html", precio_actual: 49.5, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-03" }, // 3-nov: 9 tallas (41 a 46). La morada solo tiene la 42.5
    ],
  },

  // UA CURRY FOX 1: primera de De'Aaron Fox en Curry Brand; WearTesters 8/10 y HoopsGeek 8,2
  {
    id: "ua-curry-fox-1",
    slug: "ua-curry-fox-1",
    marca: "Under Armour",
    modelo: "Curry Fox 1",
    generacion: 1,
    año_lanzamiento: 2024, // HoopsGeek: 12/2024
    genero: "unisex",
    signature_player: "De'Aaron Fox",
    tecnologia_clave: ["Flow foam midsole", "Flow rubber outsole", "Midsole shank", "Soft textile mesh upper"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 360, // ESTIMADO: ni Under Armour ni HoopsGeek publican su peso; cerca de la Curry Splash 25 (361 g)
    altura: "low",
    horma: "estrecha", // WearTesters la ve muy justa, 1 a 1; HoopsGeek, con la puntera algo apretada
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 8, amortiguacion: 6, respuesta: 8,
      soporte_lateral: 6, estabilidad: 6, peso_score: 8,
      durabilidad_outdoor: 2, ventilacion: 8,
    },
    categoria_principal: "responsive",
    tags: ["signature", "low-top", "guard", "value"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [55, 85],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "La primera zapatilla de De'Aaron Fox con Curry Brand: baja, de malla textil y con mediasuela Flow con lámina. Agarra muy bien en pista limpia y se siente cerca del suelo; a cambio, protege poco del impacto y se desgasta rápido en exterior.",
    pros: [
      "Agarre excelente en pista limpia",
      "Malla transpirable y respuesta cercana al suelo",
      "Dos reseñas expertas (WearTesters 8/10 y HoopsGeek 8,2) y a un precio contenido",
    ],
    contras: [
      "Pierde agarre cuando la pista tiene polvo o está sucia",
      "La amortiguación no es explosiva y protege poco del impacto",
      "Se desgasta deprisa en exterior",
      "Horma ajustada: con el pie ancho conviene probar media talla más",
    ],
    veredicto: "Para bases y escoltas ágiles que juegan en pabellón y quieren una zapatilla baja, ligera y barata. No es la elegida para exterior ni para quien busca amortiguación.",
    imagen_principal: "/shoes/ua-curry-fox-1.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/curry-fox-1-review" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/under-armour-curry-fox-1/" },
    ],
    ultima_actualizacion: "2026-11-22",
    precio_msrp_eur: 120, // 119,99 $ en EE. UU. según HoopsGeek; sin tarifa en euros comprobada
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-under-armour-curry-fox-1-gmr.html", precio_actual: 84.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-22" }, // 22-nov: GMR con 7 tallas (41 a 45); Royal, Reign Rose y Banzitos tienen 5
    ],
  },

  // ADIDAS HARDEN VOL 11: sin reseñas; nota estimada
  {
    id: "adidas-harden-vol-11",
    slug: "adidas-harden-vol-11",
    marca: "Adidas",
    modelo: "Harden Vol 11",
    generacion: 11,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "James Harden",
    tecnologia_clave: ["LightstrikePro", "Boost+", "Refuerzo Lightstrike", "Suela de goma"],
    predecesor_id: "adidas-harden-vol-10",
    sucesor_id: null,
    peso_real_g: 445, // Ficha de adidas.es (no dice la talla)
    altura: "mid",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",
    puntuaciones: {
      traccion: 8, amortiguacion: 8, respuesta: 8,
      soporte_lateral: 8, estabilidad: 8, peso_score: 4,
      durabilidad_outdoor: 5, ventilacion: 6,
    },
    categoria_principal: "responsive",
    tags: ["signature", "guard"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 95],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "La undécima de James Harden combina LightstrikePro y Boost+ con un armazón de paneles ondulados y suela de goma. Todavía sin reseñas de rendimiento.",
    pros: ["Doble espuma: LightstrikePro y Boost+", "Horma clásica con sujeción firme, según adidas", "A la venta en adidas y FuikaOmar"],
    contras: ["Sin reseñas: la nota es una estimación", "445 g según adidas, más pesada que la Vol 10", "Precio de lanzamiento alto"],
    veredicto: "Para bases y escoltas fieles a la línea Harden. La nota es una estimación a partir de las especificaciones de adidas; la revisaremos cuando WearTesters o HoopsGeek la analicen.",
    imagen_principal: "/shoes/adidas-harden-vol-11.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia", url: "https://www.adidas.es/zapatilla-de-baloncesto-harden-volume-11/HQ5398.html" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 160, // Tarifa en adidas.es
    links_compra: [
      { tienda: "adidas_es", url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Fzapatilla-de-baloncesto-harden-volume-11%2FHQ5398.html", precio_actual: 160, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" },
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-adidas-harden-vol-11-lucid-blue.html", precio_actual: 149.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: Lucid Blue, 5 tallas (42 2/3 a 45 1/3)
    ],
  },

  // UA CURRY SPAWN FLOTRO: HoopsGeek 8,4 (4 reseñas)
  {
    id: "ua-curry-spawn-flotro",
    slug: "ua-curry-spawn-flotro",
    marca: "Under Armour",
    modelo: "Curry Spawn FloTro",
    generacion: 1,
    año_lanzamiento: 2023,
    genero: "unisex",
    signature_player: "Stephen Curry",
    tecnologia_clave: ["Flow foam midsole", "Flow rubber outsole"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 380, // ESTIMADO: sin dato publicado
    altura: "mid",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 10, amortiguacion: 7, respuesta: 8,
      soporte_lateral: 8, estabilidad: 8, peso_score: 7,
      durabilidad_outdoor: 2, ventilacion: 5,
    },
    categoria_principal: "responsive",
    tags: ["signature", "guard"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 95],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "Versión con suela Flow de la Spawn de Curry: agarre sobresaliente en pista limpia, mediasuela Flow con mucho tacto y empeine cómodo. HoopsGeek le da un 8,4.",
    pros: ["Agarre sobresaliente en pista limpia", "Respuesta viva, cerca del suelo", "Rebajada en FuikaOmar con muchas tallas"],
    contras: ["No sirve para jugar en la calle", "Los materiales dan calor", "El rebote es limitado"],
    veredicto: "Para bases rápidos de pabellón que priorizan el agarre y quieren gastar menos que en una Curry principal.",
    imagen_principal: "/shoes/ua-curry-spawn-flotro.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/under-armour-curry-spawn-flotro/" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 130, // 129,99 $ en EE. UU. (HoopsGeek); sin tarifa en euros comprobada
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-under-armour-curry-spawn-flotro-rileys-choice.html", precio_actual: 79.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: Riley's Choice, 7 tallas
    ],
  },

  // NIKE G.T. FUTURE
  {
    id: "nike-gt-future",
    slug: "nike-gt-future",
    marca: "Nike",
    modelo: "G.T. Future",
    generacion: 1,
    año_lanzamiento: 2025,
    genero: "unisex",
    tecnologia_clave: ["Air Zoom Strobel", "Air Zoom en antepié", "Cushlon 3.0", "Empeine de Foamposite"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 430, // ESTIMADO: sin peso publicado
    altura: "high",
    horma: "estrecha",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 8, amortiguacion: 8, respuesta: 8,
      soporte_lateral: 7, estabilidad: 7, peso_score: 5,
      durabilidad_outdoor: 7, ventilacion: 4,
    },
    categoria_principal: "cushion-focused",
    tags: ["moderna"],
    ideal_para: {
      posiciones: ["escolta", "alero"],
      peso_jugador_kg: [65, 95],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "La G.T. Future junta Cushlon 3.0 con dos unidades Air Zoom bajo un empeine moldeado de Foamposite. The Hoops Geek destaca el rebote y el agarre; WearTesters la suspende por el ajuste.",
    pros: ["Amortiguación con rebote y buena protección de impacto", "Agarre correcto", "Empeine resistente"],
    contras: ["Horma larga y estrecha", "Materiales rígidos que tardan en ceder", "Cara y calurosa"],
    veredicto: "Solo si tienes el pie estrecho y te gusta el diseño: WearTesters la ve más para la calle que para competir. Pruébala antes.",
    imagen_principal: "/shoes/nike-gt-future.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/nike-gt-future/" },
      { tipo: "weartesters", url: "https://weartesters.com/nike-gt-future-performance-review/" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 199.99, // Tarifa en Nike ES
    links_compra: [
      { tienda: "nike_es", url: "https://www.nike.com/es/t/gt-future-zapatillas-de-baloncesto-OyMbWVQO/FZ5590-701", precio_actual: 199.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-12-15" }, // 15-dic: 20 tallas en Nike ES
    ],
  },

  // NIKE JA TWELVE TIME
  {
    id: "nike-ja-twelve-time",
    slug: "nike-ja-twelve-time",
    marca: "Nike",
    modelo: "Ja Twelve Time",
    generacion: 1,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Ja Morant",
    tecnologia_clave: ["Mediasuela de espuma blanda", "Parte superior moldeada", "Tracción inspirada en Ja Morant"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 370, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 9, amortiguacion: 7, respuesta: 8,
      soporte_lateral: 7, estabilidad: 7, peso_score: 7,
      durabilidad_outdoor: 3, ventilacion: 7,
    },
    categoria_principal: "traction-king",
    tags: ["signature", "low-top", "value"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [55, 85],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "La versión económica de la línea de Ja Morant: empeine moldeado, mediasuela de espuma y una goma muy pegajosa. WearTesters le da un 9/10 y la pone por encima de la Ja 4.",
    pros: ["Agarre excelente en pabellón", "Amortiguación cómoda y equilibrada", "Precio muy bajo para lo que ofrece"],
    contras: ["La goma blanda dura poco en la calle", "Protección de impacto justa para jugadores pesados", "Solo en Nike"],
    veredicto: "Una de las mejores compras de Nike para bases y escoltas de pabellón con presupuesto ajustado.",
    imagen_principal: "/shoes/nike-ja-twelve-time.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-ja-twelve-time-performance-review/" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 84.99, // Tarifa en Nike ES
    links_compra: [
      { tienda: "nike_es", url: "https://www.nike.com/es/t/ja-twelve-time-zapatillas-de-baloncesto-zoqCN8ul/IM4164-600", precio_actual: 84.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-12-15" }, // 15-dic: 21 tallas en Nike ES
    ],
  },

  // JORDAN HEIR SERIES 2
  {
    id: "jordan-heir-series-2",
    slug: "jordan-heir-series-2",
    marca: "Jordan",
    modelo: "Heir Series 2",
    generacion: 2,
    año_lanzamiento: 2026,
    genero: "mujer",
    tecnologia_clave: ["Cushlon", "Air Zoom en antepié", "Carcasa exterior de sujeción"],
    predecesor_id: "jordan-heir-series",
    sucesor_id: null,
    peso_real_g: 340, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",
    puntuaciones: {
      traccion: 9, amortiguacion: 7, respuesta: 8,
      soporte_lateral: 8, estabilidad: 7, peso_score: 8,
      durabilidad_outdoor: 4, ventilacion: 6,
    },
    categoria_principal: "responsive",
    tags: ["mujer", "low-top"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [50, 75],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "La segunda zapatilla de Jordan diseñada a partir de datos de jugadoras: perfil bajo, agarre pegajoso y sujeción lateral firme. The Hoops Geek le da un 7,9.",
    pros: ["Agarre muy bueno en pista limpia", "Antepié con respuesta", "Sujeción lateral sólida"],
    contras: ["Puede apretar el dedo pequeño", "Poca protección en el talón", "La goma pide limpieza si hay polvo"],
    veredicto: "Para escoltas y bases ligeras que quieren sentir la pista y van a cambiar mucho de dirección. Con pie ancho, media talla más.",
    imagen_principal: "/shoes/jordan-heir-series-2.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/jordan-heir-series-2/" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 109.99, // Tarifa en Nike ES
    links_compra: [
      { tienda: "nike_es", url: "https://www.nike.com/es/t/jordan-heir-series-2-zapatillas-de-baloncesto-ndDbjR9E/HV4417-001", precio_actual: 109.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-12-15" }, // 15-dic: 15 tallas en Nike ES
    ],
  },

  // JORDAN TRIANGLE
  {
    id: "jordan-triangle",
    slug: "jordan-triangle",
    marca: "Jordan",
    modelo: "Triangle",
    generacion: 1,
    año_lanzamiento: 2026,
    genero: "unisex",
    tecnologia_clave: ["ZoomX", "Cushlon 3.0", "Air Zoom", "Malla con fibra de carbono"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 390, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 8, amortiguacion: 9, respuesta: 8,
      soporte_lateral: 6, estabilidad: 6, peso_score: 6,
      durabilidad_outdoor: 3, ventilacion: 6,
    },
    categoria_principal: "cushion-focused",
    tags: ["jordan", "low-top", "cushion"],
    ideal_para: {
      posiciones: ["escolta", "alero"],
      peso_jugador_kg: [65, 95],
      estilos: ["equilibrado", "potente"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "Zapatilla baja de Jordan con ZoomX, Cushlon 3.0 y Air Zoom bajo una malla reforzada. The Hoops Geek (7,8) destaca su amortiguación y el agarre en pista limpia.",
    pros: ["Amortiguación generosa", "Agarre excelente en pista limpia", "Empeine resistente"],
    contras: ["Talón poco estable", "Pierde agarre con polvo", "Suele quedar algo grande"],
    veredicto: "Para quien prioriza la amortiguación y juega en pabellón bien cuidado. Muchos pueden pedir media talla menos.",
    imagen_principal: "/shoes/jordan-triangle.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/jordan-triangle/" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 139.99, // Tarifa en Nike ES
    links_compra: [
      { tienda: "nike_es", url: "https://www.nike.com/es/t/jordan-triangle-zapatillas-de-baloncesto-l1TOhsm3/IB1154-002", precio_actual: 139.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-12-15" }, // 15-dic: 16 tallas en Nike ES
    ],
  },

  // NIKE KOBE AD PROTRO
  {
    id: "nike-kobe-ad-protro",
    slug: "nike-kobe-ad-protro",
    marca: "Nike",
    modelo: "Kobe AD Protro",
    generacion: 1,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Kobe Bryant",
    tecnologia_clave: ["ZoomX en antepié", "React", "Tracción de cobertura completa"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 360, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "estrecha",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 8, amortiguacion: 7, respuesta: 8,
      soporte_lateral: 8, estabilidad: 7, peso_score: 8,
      durabilidad_outdoor: 4, ventilacion: 6,
    },
    categoria_principal: "responsive",
    tags: ["signature", "low-top"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [55, 85],
      estilos: ["explosivo", "tirador"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "La Kobe A.D. de 2016 renovada con un disco de ZoomX en el antepié y mediasuela React. WearTesters le da un 7/10: mejora el agarre y la amortiguación del original, no tanto el ajuste.",
    pros: ["Mejor agarre que la original", "Buenos materiales", "Sujeción correcta"],
    contras: ["Horma larga y estrecha", "Precio alto para lo que aporta", "Quedan pocas tallas"],
    veredicto: "Para fans de la línea Kobe con pie estrecho. Si buscas rendimiento por precio, hay opciones mejores.",
    imagen_principal: "/shoes/nike-kobe-ad-protro.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-kobe-ad-protro-review/" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 149.99, // Tarifa en Nike ES
    links_compra: [
      { tienda: "nike_es", url: "https://www.nike.com/es/t/kobe-ad-protro-zapatillas-de-baloncesto-N0qKeqfm/IO8233-001", precio_actual: 149.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-12-15" }, // 15-dic: 4 tallas en Nike ES
    ],
  },

  // NIKE KOBE 3 LOW PROTRO
  {
    id: "nike-kobe-3-low-protro",
    slug: "nike-kobe-3-low-protro",
    marca: "Nike",
    modelo: "Kobe 3 Low Protro",
    generacion: 3,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Kobe Bryant",
    tecnologia_clave: ["Air Zoom Strobel", "Cushlon 3.0", "Tracción multidireccional"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 380, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "estrecha",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 7, amortiguacion: 8, respuesta: 8,
      soporte_lateral: 7, estabilidad: 7, peso_score: 7,
      durabilidad_outdoor: 8, ventilacion: 7,
    },
    categoria_principal: "responsive",
    tags: ["signature", "low-top"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 90],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "La versión baja de la Kobe 3, con Air Zoom Strobel de longitud completa y Cushlon 3.0. The Hoops Geek (8,1) alaba el rebote y la flexibilidad, y critica un agarre irregular.",
    pros: ["Cushlon con mucho rebote", "Malla flexible y cómoda", "Aguanta bien en la calle"],
    contras: ["Agarre irregular: pide limpiar la suela", "Antepié estrecho", "Precio alto"],
    veredicto: "Para escoltas que quieren una Kobe retro renovada y alternan pabellón y calle. Con pie ancho, media talla más o la versión alta.",
    imagen_principal: "/shoes/nike-kobe-3-low-protro.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/nike-kobe-3-low-protro/" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 190, // 190 $ en EE. UU. (HoopsGeek); sin tarifa en euros comprobada
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-nike-kobe-3-low-proto-pure-platinum.html", precio_actual: 169.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: Pure Platinum, 4 tallas (40 a 44,5)
    ],
  },

  // PUMA SCOOT ZEROS II
  {
    id: "puma-scoot-zeros-2",
    slug: "puma-scoot-zeros-2",
    marca: "Puma",
    modelo: "Scoot Zeros II",
    generacion: 2,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Scoot Henderson",
    tecnologia_clave: ["Mediasuela de espuma Puma", "Suela de goma"],
    predecesor_id: "puma-scoot-zeros",
    sucesor_id: "puma-scoot-zeros-3",
    peso_real_g: 370, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 9, amortiguacion: 6, respuesta: 7,
      soporte_lateral: 8, estabilidad: 7, peso_score: 7,
      durabilidad_outdoor: 2, ventilacion: 6,
    },
    categoria_principal: "traction-king",
    tags: ["signature", "low-top"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [55, 85],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "La segunda zapatilla de Scoot Henderson mejora sobre todo el agarre respecto a la primera. The Hoops Geek le da un 8,2.",
    pros: ["Agarre firme y constante", "Buena sujeción en desplazamientos laterales", "Muy rebajada"],
    contras: ["Materiales que se notan baratos", "Amortiguación algo rígida", "No sirve para la calle"],
    veredicto: "Para bases rápidos de pabellón que quieren agarre y sujeción por poco dinero.",
    imagen_principal: "/shoes/puma-scoot-zeros-2.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/puma-scoot-zero-2/" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 110, // 109,99 $ en EE. UU. (HoopsGeek); FuikaOmar la tacha desde 124,90
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-puma-scoot-zeros-2-vn.html", precio_actual: 59.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: VN, 5 tallas
    ],
  },

  // LI-NING JB 2
  {
    id: "lining-jb-2",
    slug: "lining-jb-2",
    marca: "Li-Ning",
    modelo: "JB 2",
    generacion: 2,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Jimmy Butler",
    tecnologia_clave: ["Espuma Li-Ning BOOM", "Placa de fibra de carbono"],
    predecesor_id: null,
    sucesor_id: "lining-jb4",
    peso_real_g: 370, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 8, amortiguacion: 9, respuesta: 8,
      soporte_lateral: 7, estabilidad: 6, peso_score: 7,
      durabilidad_outdoor: 2, ventilacion: 6,
    },
    categoria_principal: "cushion-focused",
    tags: ["signature", "low-top", "china-brand", "cushion"],
    ideal_para: {
      posiciones: ["escolta", "alero"],
      peso_jugador_kg: [65, 95],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "La segunda de Jimmy Butler: espuma BOOM muy cómoda, placa de carbono y goma pegajosa. The Hoops Geek le da un 8,4.",
    pros: ["Amortiguación BOOM sobresaliente", "Agarre bueno en pista limpia", "Rebajada en FuikaOmar"],
    contras: ["Lengüeta fina", "Estabilidad mejorable", "Poco apta para la calle"],
    veredicto: "Para quien busca mucha comodidad en pabellón y puede encontrar su talla.",
    imagen_principal: "/shoes/lining-jb-2.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/li-ning-jb-2/" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 170, // Precio tachado de FuikaOmar
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-li-ning-jimmy-butler-jb-2-retro-jersey.html", precio_actual: 99.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: Retro Jersey, 4 tallas
    ],
  },

  // 361° AG 7
  {
    id: "361-ag-7",
    slug: "361-ag-7",
    marca: "361°",
    modelo: "AG 7",
    generacion: 7,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Aaron Gordon",
    tecnologia_clave: ["Mediasuela ENRG-X PLUS", "Placa antitorsión de nailon", "Goma Diamond Grip"],
    predecesor_id: "361-ag-6",
    sucesor_id: null,
    peso_real_g: 380, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",
    puntuaciones: {
      traccion: 9, amortiguacion: 6, respuesta: 8,
      soporte_lateral: 9, estabilidad: 8, peso_score: 7,
      durabilidad_outdoor: 7, ventilacion: 6,
    },
    categoria_principal: "traction-king",
    tags: ["signature", "low-top", "china-brand", "outdoor"],
    ideal_para: {
      posiciones: ["escolta", "alero"],
      peso_jugador_kg: [60, 95],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "La séptima de Aaron Gordon: goma Diamond Grip muy duradera, placa antitorsión y mucha sujeción. WearTesters le da un 8/10, dentro y fuera.",
    pros: ["Agarre excelente, también con polvo", "Mucha sujeción sin perder movilidad", "Sirve para la calle"],
    contras: ["Protección de impacto normal", "Materiales sencillos", "Se envía desde fuera de la UE"],
    veredicto: "Muy completa por su precio para escoltas y aleros que también juegan en la calle. Cuenta el IVA de importación.",
    imagen_principal: "/shoes/361-ag-7.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/361-ag7-performance-review/" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 99, // Tarifa en 361sport.com
    links_compra: [
      { tienda: "361sport", url: "https://361sport.com/es-es/products/ag-7-ag-ion", precio_actual: 99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-12-15", nota: "Envía desde fuera de la UE y sin IOSS: el IVA (21%) y la gestión de aduana los pagas al recibir, aparte del precio." }, // 15-dic: 12 tallas
    ],
  },

  // 361° BIOSPEED BB 2
  {
    id: "361-biospeed-bb-2",
    slug: "361-biospeed-bb-2",
    marca: "361°",
    modelo: "BIOSPEED BB 2",
    generacion: 2,
    año_lanzamiento: 2026,
    genero: "unisex",
    tecnologia_clave: ["Espuma supercrítica CQT QU!K", "Placa de carbono QU!KBONE-DYN", "Empeine tejido"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 350, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "woven",
    puntuaciones: {
      traccion: 9, amortiguacion: 9, respuesta: 9,
      soporte_lateral: 8, estabilidad: 8, peso_score: 8,
      durabilidad_outdoor: 6, ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["china-brand", "low-top", "ligera"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [55, 90],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "Espuma supercrítica, placa de carbono y empeine tejido en una zapatilla ligera. The Hoops Geek le da un 8,8 y WearTesters un 9/10.",
    pros: ["Agarre muy bueno en pista, también con polvo", "Amortiguación equilibrada entre protección y tacto", "Ligera, con buena sujeción y transpiración"],
    contras: ["Ajuste ceñido: con pie muy ancho, media talla más", "La lengüeta puede doblarse", "Se envía desde fuera de la UE"],
    veredicto: "De lo mejor de las marcas chinas para bases y escoltas. Cuenta el IVA de importación.",
    imagen_principal: "/shoes/361-biospeed-bb-2.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/361-biospeed-bb-2/" },
      { tipo: "weartesters", url: "https://weartesters.com/361-biospeed-bb-2-performance-review/" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 159, // Tarifa en 361sport.com
    links_compra: [
      { tienda: "361sport", url: "https://361sport.com/es-es/products/biospeed-bb-2-i-can", precio_actual: 159, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-12-15", nota: "Envía desde fuera de la UE y sin IOSS: el IVA (21%) y la gestión de aduana los pagas al recibir, aparte del precio." }, // 15-dic: 10 tallas
    ],
  },

  // ADIDAS CRAZY ENERGY
  {
    id: "adidas-crazy-energy",
    slug: "adidas-crazy-energy",
    marca: "Adidas",
    modelo: "Crazy Energy",
    generacion: 1,
    año_lanzamiento: 2026,
    genero: "unisex",
    tecnologia_clave: ["Lightstrike", "Empeine textil"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 385, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 7, amortiguacion: 7, respuesta: 7,
      soporte_lateral: 7, estabilidad: 7, peso_score: 7,
      durabilidad_outdoor: 5, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["low-top", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [55, 90],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "La versión sencilla de la familia Crazy Energy: mediasuela Lightstrike, empeine textil y cordones para ajustar la sujeción. Todavía sin reseñas de rendimiento.",
    pros: ["Lightstrike ligera y con respuesta", "Muchas tallas en adidas.es", "Precio contenido"],
    contras: ["Sin reseñas: la nota es una estimación", "Sin Lightstrike Pro, a diferencia de la Crazy Energy +", "Peso sin publicar"],
    veredicto: "Una zapatilla de equipo correcta para quien empieza. La nota es una estimación a partir de las especificaciones de adidas.",
    imagen_principal: "/shoes/adidas-crazy-energy.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia", url: "https://www.adidas.es/crazy-energy/LC1651.html" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 110, // Tarifa en adidas.es
    links_compra: [
      { tienda: "adidas_es", url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Fcrazy-energy%2FLC1651.html", precio_actual: 110, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: 16 tallas en la página
    ],
  },

  // ADIDAS CRAZY ENERGY +
  {
    id: "adidas-crazy-energy-plus",
    slug: "adidas-crazy-energy-plus",
    marca: "Adidas",
    modelo: "Crazy Energy +",
    generacion: 1,
    año_lanzamiento: 2026,
    genero: "unisex",
    tecnologia_clave: ["LightstrikePro", "Empeine textil", "Suela de goma resistente"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 370, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 8, amortiguacion: 8, respuesta: 8,
      soporte_lateral: 7, estabilidad: 7, peso_score: 7,
      durabilidad_outdoor: 5, ventilacion: 7,
    },
    categoria_principal: "responsive",
    tags: ["low-top", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [55, 90],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "La Crazy Energy con mediasuela LightstrikePro, empeine textil transpirable y suela de goma resistente. Todavía sin reseñas de rendimiento.",
    pros: ["LightstrikePro ligera y reactiva", "Empeine transpirable y flexible", "Muchas tallas en adidas.es"],
    contras: ["Sin reseñas: la nota es una estimación", "Precio alto frente a la Crazy Energy normal", "Peso sin publicar"],
    veredicto: "Para guards que quieren la espuma buena de adidas sin ir a una signature. Nota estimada.",
    imagen_principal: "/shoes/adidas-crazy-energy-plus.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia", url: "https://www.adidas.es/zapatilla-crazy-energy-_/KI4106.html" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 150, // Tarifa en adidas.es
    links_compra: [
      { tienda: "adidas_es", url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Fzapatilla-crazy-energy-_%2FKI4106.html", precio_actual: 150, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: 25 tallas en la página
    ],
  },

  // SKECHERS SKX FULL COURT PRESS
  {
    id: "skechers-skx-full-court-press",
    slug: "skechers-skx-full-court-press",
    marca: "Skechers",
    modelo: "SKX Full Court Press",
    generacion: 1,
    año_lanzamiento: 2026,
    genero: "unisex",
    tecnologia_clave: ["Suela de goma Goodyear", "Refuerzo lateral de TPU", "Skechers Move Foam"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 390, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",
    puntuaciones: {
      traccion: 8, amortiguacion: 7, respuesta: 7,
      soporte_lateral: 7, estabilidad: 7, peso_score: 6,
      durabilidad_outdoor: 6, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["low-top", "value"],
    ideal_para: {
      posiciones: ["escolta", "alero"],
      peso_jugador_kg: [60, 95],
      estilos: ["equilibrado", "potente"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "Zapatilla baja de Skechers con suela de goma Goodyear en espiga, refuerzo de TPU que envuelve la mediasuela y malla transpirable. Todavía sin reseñas independientes.",
    pros: ["Goma Goodyear pensada para frenar y cambiar de dirección", "Muchas tallas y rebajada en FuikaOmar", "Refuerzo lateral de TPU"],
    contras: ["Sin reseñas: la nota es una estimación", "Peso sin publicar", "Espuma menos conocida que las de las grandes marcas"],
    veredicto: "Alternativa distinta para quien quiere sujeción sin pagar precio de signature. Nota estimada.",
    imagen_principal: "/shoes/skechers-skx-full-court-press.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia", url: "https://www.skechers.com/skx-full-court-press/253035.html" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 120, // Precio tachado de FuikaOmar
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-skechers-skx-full-court-press-blanca.html", precio_actual: 79.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: blanca, 7 tallas
    ],
  },

  // PUMA COURT RIDER CHAOS
  {
    id: "puma-court-rider-chaos",
    slug: "puma-court-rider-chaos",
    marca: "Puma",
    modelo: "Court Rider Chaos",
    generacion: 1,
    año_lanzamiento: 2025, // sin confirmar
    genero: "unisex",
    tecnologia_clave: ["Amortiguación Puma", "Empeine textil y sintético", "Suela de goma"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 370, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",
    puntuaciones: {
      traccion: 7, amortiguacion: 6, respuesta: 6,
      soporte_lateral: 7, estabilidad: 7, peso_score: 7,
      durabilidad_outdoor: 5, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["budget", "low-top"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 85],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "Zapatilla baja de Puma para equipo, con empeine textil y sintético y suela de goma. Muy rebajada en Atmósfera.",
    pros: ["Muy rebajada", "Empeine transpirable", "Muchos colores en la tienda"],
    contras: ["Puma no detalla la espuma", "Gama de entrada", "Sin reseñas: la nota es una estimación"],
    veredicto: "Opción barata para empezar o para entrenar en pabellón.",
    imagen_principal: "/shoes/puma-court-rider-chaos.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia", url: "https://www.atmosferasport.es/puma/zapatillas-de-baloncesto-puma-court-rider-chaos-hombre-168487.html" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 100, // Precio tachado de Atmósfera
    links_compra: [
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fpuma%2Fzapatillas-de-baloncesto-puma-court-rider-chaos-hombre-168487.html", precio_actual: 40, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: 7 tallas
    ],
  },

  // PUMA COURT RIDER 2.0
  {
    id: "puma-court-rider-2",
    slug: "puma-court-rider-2",
    marca: "Puma",
    modelo: "Court Rider 2.0",
    generacion: 2,
    año_lanzamiento: 2023, // sin confirmar
    genero: "unisex",
    tecnologia_clave: ["Goma de alta abrasión", "Empeine textil"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 370, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 7, amortiguacion: 6, respuesta: 6,
      soporte_lateral: 7, estabilidad: 7, peso_score: 7,
      durabilidad_outdoor: 5, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["budget", "low-top", "value"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 85],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "La Court Rider 2.0 destaca por su suela de goma adherente y de alta resistencia a la abrasión.",
    pros: ["Goma resistente y con agarre", "Precio muy bajo"],
    contras: ["Modelo ya veterano", "Pocas tallas en algunos colores", "Sin reseñas: la nota es una estimación"],
    veredicto: "Para quien quiere gastar lo mínimo y prioriza que la suela aguante.",
    imagen_principal: "/shoes/puma-court-rider-2.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia", url: "https://www.atmosferasport.es/puma/zapatillas-de-baloncesto-puma-court-rider-20-verde-164869.html" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 100, // Precio tachado de Atmósfera
    links_compra: [
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fpuma%2Fzapatillas-de-baloncesto-puma-court-rider-20-verde-164869.html", precio_actual: 42.79, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: 5 tallas
    ],
  },

  // PUMA COURT PRO 2
  {
    id: "puma-court-pro-2",
    slug: "puma-court-pro-2",
    marca: "Puma",
    modelo: "Court Pro 2",
    generacion: 2,
    año_lanzamiento: 2025, // sin confirmar
    genero: "unisex",
    tecnologia_clave: ["Construcción ultraligera", "Suela de goma", "Interior textil"],
    predecesor_id: null,
    sucesor_id: "puma-court-pro-3",
    peso_real_g: 340, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 6, amortiguacion: 6, respuesta: 6,
      soporte_lateral: 6, estabilidad: 6, peso_score: 8,
      durabilidad_outdoor: 5, ventilacion: 6,
    },
    categoria_principal: "balanced",
    tags: ["budget", "ligera", "low-top"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 85],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "Zapatilla de pista ligera y flexible, con interior textil y suela de goma.",
    pros: ["Ligera y flexible", "Muy barata", "A la venta en Atmósfera y Forum"],
    contras: ["Amortiguación básica", "Poca sujeción para jugadores pesados", "Sin reseñas: la nota es una estimación"],
    veredicto: "Para iniciación y jugadores ligeros que buscan una zapatilla sencilla.",
    imagen_principal: "/shoes/puma-court-pro-2.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia", url: "https://www.atmosferasport.es/puma/zapatillas-de-futbol-sala-puma-court-pro-2-white-vibrant-blue-hombre-166959.html" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 75, // Precio tachado de Atmósfera
    links_compra: [
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fpuma%2Fzapatillas-de-futbol-sala-puma-court-pro-2-white-vibrant-blue-hombre-166959.html", precio_actual: 44.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: 8 tallas
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fpuma-zapatilla-baloncesto-court-pro-2-ment-312180-02-1001048132-p", precio_actual: 46.19, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: 6 tallas
    ],
  },

  // PUMA COURT PRO 3
  {
    id: "puma-court-pro-3",
    slug: "puma-court-pro-3",
    marca: "Puma",
    modelo: "Court Pro 3",
    generacion: 3,
    año_lanzamiento: 2026, // sin confirmar
    genero: "unisex",
    tecnologia_clave: ["Entresuela de EVA ligera", "Empeine de malla con refuerzos", "Suela de goma adherente"],
    predecesor_id: "puma-court-pro-2",
    sucesor_id: null,
    peso_real_g: 360, // ESTIMADO: sin peso publicado
    altura: "mid",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",
    puntuaciones: {
      traccion: 7, amortiguacion: 6, respuesta: 6,
      soporte_lateral: 7, estabilidad: 7, peso_score: 8,
      durabilidad_outdoor: 5, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["budget", "entrada-gama"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 85],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "La tercera Court Pro: caña media, malla transpirable, entresuela blanda de EVA y suela muy adherente, con al menos un 20% de material reciclado.",
    pros: ["Suela adherente y resistente", "Caña media con apoyo en el tobillo", "Precio de entrada"],
    contras: ["EVA sencilla, con poco rebote", "Peso sin publicar", "Sin reseñas: la nota es una estimación"],
    veredicto: "Buena primera zapatilla si quieres algo de apoyo en el tobillo sin gastar mucho.",
    imagen_principal: "/shoes/puma-court-pro-3.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia", url: "https://www.forumsport.com/es-es/puma-zapatilla-baloncesto-court-pro-3-313830-1001140564-p" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 52, // Sin tarifa oficial comprobada: precio de Forum Sport
    links_compra: [
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fpuma-zapatilla-baloncesto-court-pro-3-313830-1001140564-p", precio_actual: 51.74, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: 10 tallas
    ],
  },

  // PUMA DAGGER
  {
    id: "puma-dagger",
    slug: "puma-dagger",
    marca: "Puma",
    modelo: "Dagger",
    generacion: 1,
    año_lanzamiento: 2025, // sin confirmar
    genero: "unisex",
    tecnologia_clave: ["Suela de goma con ranuras flexibles", "Sintético y malla", "Ojales reforzados"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 380, // ESTIMADO: sin peso publicado
    altura: "mid",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",
    puntuaciones: {
      traccion: 6, amortiguacion: 6, respuesta: 6,
      soporte_lateral: 6, estabilidad: 6, peso_score: 7,
      durabilidad_outdoor: 5, ventilacion: 6,
    },
    categoria_principal: "balanced",
    tags: ["budget", "entrada-gama"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 85],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "Zapatilla de caña media con sintético y malla, cordones con ojales reforzados y suela con ranuras de flexión.",
    pros: ["Ajuste ceñido y seguro", "Suela flexible", "Rebajada casi a la mitad"],
    contras: ["Amortiguación sin tecnología detallada", "Gama de entrada", "Sin reseñas: la nota es una estimación"],
    veredicto: "Para entrenar y jugar partidos de nivel iniciación.",
    imagen_principal: "/shoes/puma-dagger.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia", url: "https://www.atmosferasport.es/puma/zapatillas-de-baloncesto-puma-dagger-blanco-azul-148362.html" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 85, // Precio tachado de Atmósfera
    links_compra: [
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fpuma%2Fzapatillas-de-baloncesto-puma-dagger-blanco-azul-148362.html", precio_actual: 46.75, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: 7 tallas
    ],
  },

  // PUMA GENETICS
  {
    id: "puma-genetics",
    slug: "puma-genetics",
    marca: "Puma",
    modelo: "Genetics",
    generacion: 1,
    año_lanzamiento: 2025, // sin confirmar
    genero: "unisex",
    tecnologia_clave: ["ProFoam", "Malla tejida", "Agarre lateral tipo mordaza"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 380, // ESTIMADO: sin peso publicado
    altura: "mid",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "woven",
    puntuaciones: {
      traccion: 7, amortiguacion: 6, respuesta: 6,
      soporte_lateral: 7, estabilidad: 7, peso_score: 7,
      durabilidad_outdoor: 5, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["budget"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 85],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "Puma con entresuela ProFoam de EVA, malla tejida y refuerzos en antepié y lateral para sujetar el pie.",
    pros: ["ProFoam amortigua e impulsa", "Buena sujeción lateral sobre el papel", "Malla transpirable"],
    contras: ["Casi sin descuento", "Quedan pocas tallas", "Sin reseñas: la nota es una estimación"],
    veredicto: "Para quien quiere algo más de espuma que en las Puma de entrada.",
    imagen_principal: "/shoes/puma-genetics.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia", url: "https://www.atmosferasport.es/puma/zapatillas-de-baloncesto-puma-genetics-118013.html" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 80, // Precio tachado de Atmósfera
    links_compra: [
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fpuma%2Fzapatillas-de-baloncesto-puma-genetics-118013.html", precio_actual: 79, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: 4 tallas
    ],
  },

  // ADIDAS INITIATION
  {
    id: "adidas-initiation",
    slug: "adidas-initiation",
    marca: "Adidas",
    modelo: "Initiation",
    generacion: 1,
    año_lanzamiento: 2025, // sin confirmar
    genero: "unisex",
    tecnologia_clave: ["Empeine textil y sintético", "Cuello acolchado", "Suela de goma"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 360, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",
    puntuaciones: {
      traccion: 6, amortiguacion: 6, respuesta: 6,
      soporte_lateral: 6, estabilidad: 6, peso_score: 8,
      durabilidad_outdoor: 5, ventilacion: 6,
    },
    categoria_principal: "balanced",
    tags: ["budget", "entrada-gama"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 85],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "La zapatilla de iniciación de adidas: textil y sintético, cuello acolchado, plantilla extraíble y suela de goma.",
    pros: ["Ligera y flexible", "Plantilla extraíble", "Precio contenido"],
    contras: ["Amortiguación básica", "Pensada para nivel inicial", "Sin reseñas: la nota es una estimación"],
    veredicto: "Para quien empieza a jugar y quiere una adidas sencilla.",
    imagen_principal: "/shoes/adidas-initiation.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia", url: "https://www.atmosferasport.es/adidas/zapatillas-de-baloncesto-adidas-initiation-negro-148349.html" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 80, // Precio tachado de Atmósfera
    links_compra: [
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fadidas%2Fzapatillas-de-baloncesto-adidas-initiation-negro-148349.html", precio_actual: 64, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: 7 tallas
    ],
  },

  // ADIDAS BB LEGENDS LOW
  {
    id: "adidas-bb-legends-low",
    slug: "adidas-bb-legends-low",
    marca: "Adidas",
    modelo: "BB Legends Low",
    generacion: 1,
    año_lanzamiento: 2024, // sin confirmar
    genero: "unisex",
    tecnologia_clave: ["Ajuste regular", "Suela de goma"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 370, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 6, amortiguacion: 5, respuesta: 5,
      soporte_lateral: 5, estabilidad: 6, peso_score: 7,
      durabilidad_outdoor: 5, ventilacion: 6,
    },
    categoria_principal: "balanced",
    tags: ["budget", "low-top", "value"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 85],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "Zapatilla baja de diseño clásico, ajuste regular y suela de goma.",
    pros: ["Precio muy bajo", "Diseño que también sirve para la calle"],
    contras: ["Sin tecnología de amortiguación destacada", "Más básica que el resto", "Sin reseñas: la nota es una estimación"],
    veredicto: "La opción barata para jugar de vez en cuando.",
    imagen_principal: "/shoes/adidas-bb-legends-low.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia", url: "https://www.atmosferasport.es/adidas/zapatillas-de-baloncesto-adidas-bb-legends-low-blanco-123210.html" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 80, // Precio tachado de Atmósfera
    links_compra: [
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fadidas%2Fzapatillas-de-baloncesto-adidas-bb-legends-low-blanco-123210.html", precio_actual: 32, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: 5 tallas
    ],
  },

  // ADIDAS SUBZONE
  {
    id: "adidas-subzone",
    slug: "adidas-subzone",
    marca: "Adidas",
    modelo: "Subzone",
    generacion: 1,
    año_lanzamiento: 2025, // sin confirmar
    genero: "unisex",
    tecnologia_clave: ["Cloudfoam", "Piel sintética, malla y TPU", "Forro textil"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 360, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",
    puntuaciones: {
      traccion: 6, amortiguacion: 6, respuesta: 6,
      soporte_lateral: 6, estabilidad: 6, peso_score: 8,
      durabilidad_outdoor: 5, ventilacion: 6,
    },
    categoria_principal: "balanced",
    tags: ["budget", "low-top"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 85],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "Zapatilla con mediasuela Cloudfoam y parte superior de piel sintética, malla y TPU.",
    pros: ["Aterrizajes blandos con Cloudfoam", "Empeine resistente", "Precio contenido"],
    contras: ["Cloudfoam tiene poco rebote", "Gama de entrada", "Sin reseñas: la nota es una estimación"],
    veredicto: "Para uso recreativo y entrenamientos sin mucha exigencia.",
    imagen_principal: "/shoes/adidas-subzone.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia", url: "https://www.atmosferasport.es/adidas/zapatillas-de-baloncesto-adidas-subzone-amarillo-128157.html" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 75, // Precio tachado de Atmósfera
    links_compra: [
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fadidas%2Fzapatillas-de-baloncesto-adidas-subzone-amarillo-128157.html", precio_actual: 60, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: 6 tallas
    ],
  },

  // 361° BIG3 6.0
  {
    id: "361-big3-6",
    slug: "361-big3-6",
    marca: "361°",
    modelo: "BIG3 6.0",
    generacion: 6,
    año_lanzamiento: 2025, // sin confirmar
    genero: "unisex",
    tecnologia_clave: ["Entresuela Engine Drive de tres capas", "QU!KCQTECH", "Placa antitorsión de nailon", "Tejido Jiaozong"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 380, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "woven",
    puntuaciones: {
      traccion: 8, amortiguacion: 8, respuesta: 8,
      soporte_lateral: 7, estabilidad: 7, peso_score: 7,
      durabilidad_outdoor: 5, ventilacion: 7,
    },
    categoria_principal: "responsive",
    tags: ["china-brand", "low-top", "value"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 85],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "La sexta BIG3 de 361°: entresuela Engine Drive de tres capas, placa antitorsión de nailon y empeine de punto. A la venta en Forum Sport.",
    pros: ["Espuma QU!K con rebote", "Placa de estabilidad", "Forum la envía desde España"],
    contras: ["Peso sin publicar", "Menos conocida que las grandes marcas", "Sin reseñas: la nota es una estimación"],
    veredicto: "Mucha tecnología por su precio para jugadores dinámicos.",
    imagen_principal: "/shoes/361-big3-6.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia", url: "https://www.forumsport.com/es-es/361o-zapatilla-baloncesto-big3-60-home-w572521110-1-1001083953-p" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 84, // Sin tarifa oficial comprobada: precio de Forum Sport
    links_compra: [
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2F361o-zapatilla-baloncesto-big3-60-home-w572521110-1-1001083953-p", precio_actual: 84, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: 9 tallas
    ],
  },

  // 361° BIG3 ATTACK 3.0
  {
    id: "361-big3-attack-3",
    slug: "361-big3-attack-3",
    marca: "361°",
    modelo: "BIG3 Attack 3.0",
    generacion: 3,
    año_lanzamiento: 2025, // sin confirmar
    genero: "unisex",
    tecnologia_clave: ["Entresuela ENRG-X", "Malla MONO-yarn", "Puntera y talón reforzados"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 370, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 7, amortiguacion: 6, respuesta: 6,
      soporte_lateral: 7, estabilidad: 7, peso_score: 7,
      durabilidad_outdoor: 5, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["china-brand", "budget", "low-top"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 85],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "Versión de entrada de la línea BIG3: entresuela de compuesto ENRG-X, malla ligera y refuerzos en puntera y talón.",
    pros: ["Malla muy transpirable", "Buen rebote para su precio", "Muchas tallas en Forum"],
    contras: ["Menos sujeción que la BIG3 principal", "Peso sin publicar", "Sin reseñas: la nota es una estimación"],
    veredicto: "Para jugar a menudo gastando poco.",
    imagen_principal: "/shoes/361-big3-attack-3.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia", url: "https://www.forumsport.com/es-es/361o-zapatilla-baloncesto-big3-attack-30-w572521103-4-1001083952-p" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 70, // Sin tarifa oficial comprobada: precio de Forum Sport
    links_compra: [
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2F361o-zapatilla-baloncesto-big3-attack-30-w572521103-4-1001083952-p", precio_actual: 70, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: 11 tallas
    ],
  },

  // 361° TEAM JOKER
  {
    id: "361-team-joker",
    slug: "361-team-joker",
    marca: "361°",
    modelo: "Team Joker",
    generacion: 1,
    año_lanzamiento: 2025, // sin confirmar
    genero: "unisex",
    tecnologia_clave: ["QU!KCQTECH (CQT)", "Refuerzos de estabilidad"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 400, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 7, amortiguacion: 7, respuesta: 7,
      soporte_lateral: 7, estabilidad: 7, peso_score: 6,
      durabilidad_outdoor: 5, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["china-brand", "value"],
    ideal_para: {
      posiciones: ["ala-pivot", "pivot"],
      peso_jugador_kg: [75, 115],
      estilos: ["potente", "equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "La zapatilla de equipo inspirada en Nikola Jokić, con espuma CQT y pensada para jugadores altos y potentes.",
    pros: ["Amortiguación CQT con soporte al aterrizar", "Estable en la pintura", "Buen precio para una línea con firma"],
    contras: ["Pensada para pesos altos: un base la notará pesada", "Peso sin publicar", "Sin reseñas: la nota es una estimación"],
    veredicto: "Para pívots y ala-pívots que quieren estabilidad sin pagar una Joker.",
    imagen_principal: "/shoes/361-team-joker.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia", url: "https://www.forumsport.com/es-es/361o-zapatilla-baloncesto-team-joker-joker-w572511105-5-1001083956-p" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 81, // Sin tarifa oficial comprobada: precio de Forum Sport
    links_compra: [
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2F361o-zapatilla-baloncesto-team-joker-joker-w572511105-5-1001083956-p", precio_actual: 80.64, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: 8 tallas
    ],
  },

  // JORDAN MAX AURA 7
  {
    id: "jordan-max-aura-7",
    slug: "jordan-max-aura-7",
    marca: "Jordan",
    modelo: "Max Aura 7",
    generacion: 7,
    año_lanzamiento: 2025, // sin confirmar
    genero: "unisex",
    tecnologia_clave: ["Unidad Air-Sole", "Mediasuela de espuma", "Piel y textil"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 420, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 7, amortiguacion: 6, respuesta: 6,
      soporte_lateral: 7, estabilidad: 7, peso_score: 5,
      durabilidad_outdoor: 5, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["jordan", "budget", "low-top"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 85],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "La Jordan asequible con estética inspirada en las AJ 10 y 11: cámara Air, mediasuela de espuma y piel con textil.",
    pros: ["Cámara Air que reparte el impacto", "Piel duradera", "Sirve también para la calle"],
    contras: ["Más pesada y calurosa que una de rendimiento", "Pensada tanto para estilo como para pista", "Sin reseñas: la nota es una estimación"],
    veredicto: "Para quien quiere una Jordan para entrenar y para vestir.",
    imagen_principal: "/shoes/jordan-max-aura-7.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia", url: "https://www.forumsport.com/es-es/nike-zapatilla-baloncesto-jordan-max-aura-7-hq2091-1001068685-p" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 83, // Sin tarifa oficial comprobada: precio de Forum Sport
    links_compra: [
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fnike-zapatilla-baloncesto-jordan-max-aura-7-hq2091-1001068685-p", precio_actual: 83.15, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: 6 tallas
    ],
  },

  // JORDAN ALL GAME
  {
    id: "jordan-all-game",
    slug: "jordan-all-game",
    marca: "Jordan",
    modelo: "All Game",
    generacion: 1,
    año_lanzamiento: 2026, // sin confirmar
    genero: "unisex",
    tecnologia_clave: ["Air Zoom", "Empeine de ante", "Suela híbrida"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 390, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 7, amortiguacion: 7, respuesta: 7,
      soporte_lateral: 7, estabilidad: 7, peso_score: 6,
      durabilidad_outdoor: 5, ventilacion: 7,
    },
    categoria_principal: "responsive",
    tags: ["jordan", "low-top", "value"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 85],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "Jordan baja con ante, Air Zoom y una suela híbrida pensada para interior y exterior.",
    pros: ["Air Zoom con despegue rápido", "Suela para interior y calle", "Muchas tallas en Forum"],
    contras: ["El ante da calor y se mancha", "Peso sin publicar", "Sin reseñas: la nota es una estimación"],
    veredicto: "Para jugadores que alternan pabellón y calle y quieren una Jordan por debajo de 90 €.",
    imagen_principal: "/shoes/jordan-all-game.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia", url: "https://www.forumsport.com/es-es/nike-zapatilla-baloncesto-jordan-all-game-neblro-iq6576-1001118818-p" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 80, // Sin tarifa oficial comprobada: precio de Forum Sport
    links_compra: [
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fnike-zapatilla-baloncesto-jordan-all-game-neblro-iq6576-1001118818-p", precio_actual: 79.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: 11 tallas
    ],
  },

  // NIKE S.T. FLARE 2
  {
    id: "nike-st-flare-2",
    slug: "nike-st-flare-2",
    marca: "Nike",
    modelo: "S.T. Flare 2",
    generacion: 2,
    año_lanzamiento: 2026, // sin confirmar
    genero: "unisex",
    tecnologia_clave: ["Air Zoom en antepié", "Cushlon 3.0", "Malla técnica"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 370, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 7, amortiguacion: 7, respuesta: 7,
      soporte_lateral: 7, estabilidad: 7, peso_score: 7,
      durabilidad_outdoor: 5, ventilacion: 7,
    },
    categoria_principal: "responsive",
    tags: ["low-top", "nike"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 85],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "La segunda S.T. Flare combina Air Zoom en el antepié con Cushlon 3.0, malla técnica y goma en la puntera.",
    pros: ["Air Zoom y Cushlon 3.0, la receta de modelos más caros", "Malla ligera y resistente", "Puntera protegida"],
    contras: ["Cara para ser una gama media sin reseñas", "Peso sin publicar", "Sin reseñas: la nota es una estimación"],
    veredicto: "Para quien quiere la espuma buena de Nike sin ir a una signature.",
    imagen_principal: "/shoes/nike-st-flare-2.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia", url: "https://www.forumsport.com/es-es/nike-zapatilla-baloncesto-nike-stflare-2-rors-io8063-1001103766-p" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 105, // Sin tarifa oficial comprobada: precio de Forum Sport
    links_compra: [
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fnike-zapatilla-baloncesto-nike-stflare-2-rors-io8063-1001103766-p", precio_actual: 105.29, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: 9 tallas
    ],
  },

  // NIKE KOBE 10 PROTRO (2026) — ficha oculta: sin compra afiliada en España
  {
    id: "nike-kobe-10-protro",
    slug: "nike-kobe-10-protro",
    marca: "Nike",
    modelo: "Kobe 10 Protro",
    generacion: 10,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Kobe Bryant",
    tecnologia_clave: ["Cushlon 3.0 de largo completo", "Zoom Strobel de largo completo", "Placa de carbono", "Malla técnica con overlays fundidos", "Contrafuerte de TPU y outrigger ancho"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 432, // HoopsGeek
    altura: "low",
    horma: "estrecha",
    drop_mm: 8, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",
    puntuaciones: {
      traccion: 9, amortiguacion: 9, respuesta: 8,
      soporte_lateral: 9, estabilidad: 9, peso_score: 5,
      durabilidad_outdoor: 1, ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["protro", "kobe", "low-top", "signature", "indoor"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 100],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "La Protro de la Kobe 10 corrige lo que no gustaba del original: Cushlon 3.0 y Zoom Strobel de largo completo, placa de carbono y un ajuste tipo media bota con mucho agarre al pie. Es de pista cubierta: la goma blanda y el dibujo poco profundo la hacen pobre en exterior.",
    pros: [
      "Tracción excelente en pista limpia",
      "Amortiguación con rebote y buena protección de impacto",
      "Sujeción y contención lateral firmes (placa de carbono y outrigger ancho)",
      "Malla ligera y transpirable tras el rodaje",
    ],
    contras: [
      "Nada apta para exterior: la goma blanda se desgasta rápido",
      "Puntera estrecha: quien tenga el pie ancho debe subir media talla o una",
      "Sensación de suelo algo apagada en la espuma",
      "Precio alto para lo que es",
    ],
    veredicto: "Una de las mejores Protro para jugar en pista cubierta, con tracción y sujeción de primera. Va ajustada de puntera y no vale para exterior.",
    imagen_principal: "/shoes/nike-kobe-10-protro.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/nike-kobe-10-protro/" },
    ],
    ultima_actualizacion: "2027-01-01",
    oculto: true,
    precio_msrp_eur: 190, // Tarifa de EE. UU. (190 USD) en HoopsGeek; sin tarifa en euros comprobada
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=Nike+Kobe+10+Protro&tag=canchazapa-21", precio_actual: 190, disponible: false, tiene_afiliado: true, ultima_verificacion: "2027-01-01" },
    ],
  },

  // NIKE S.T. CHARGE (2026) — ficha oculta: sin compra afiliada en España
  {
    id: "nike-st-charge",
    slug: "nike-st-charge",
    marca: "Nike",
    modelo: "S.T. Charge",
    año_lanzamiento: 2026,
    genero: "unisex",
    tecnologia_clave: ["Cushlon 3.0", "Zoom en el antepié", "Malla reforzada con envoltura de goma", "Suela de goma con dibujo en espiga"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 465, // HoopsGeek
    altura: "low",
    horma: "estrecha",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9, amortiguacion: 7, respuesta: 6,
      soporte_lateral: 8, estabilidad: 7, peso_score: 3,
      durabilidad_outdoor: 10, ventilacion: 4,
    },
    categoria_principal: "traction-king",
    tags: ["outdoor", "low-top", "durable", "nike"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 95],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "La S.T. Charge es la de Nike para quien juega mucho en exterior: agarra bien en pista limpia y sucia, la suela aguanta el cemento y la envoltura de goma da estructura. A cambio pesa 465 g, ventila poco y el ajuste es justo.",
    pros: [
      "Tracción fiable en interior y exterior",
      "Suela duradera para jugar en cemento",
      "Buena sujeción de talón según varios probadores",
      "Precio contenido para una Nike con Zoom",
    ],
    contras: [
      "Pesada para una baja: 465 g",
      "Poca ventilación y acumula calor",
      "Ajuste justo: hay quien la nota corta y estrecha",
      "Amortiguación con poco rebote según parte de los probadores",
    ],
    veredicto: "Una zapatilla sólida y duradera para exterior, sin más. Si priorizas ligereza y rebote, hay otras Nike mejores.",
    imagen_principal: "/shoes/nike-st-charge.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/nike-st-charge/" },
    ],
    ultima_actualizacion: "2027-01-01",
    oculto: true,
    precio_msrp_eur: 130, // Tarifa de EE. UU. (130 USD) en HoopsGeek; sin tarifa en euros comprobada
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=Nike+S.T.+Charge&tag=canchazapa-21", precio_actual: 130, disponible: false, tiene_afiliado: true, ultima_verificacion: "2027-01-01" },
    ],
  },
  // ADIDAS ADIZERO SELECT 3.0 (2025) — oculta: solo 1-2 tallas en su única afiliada (regla de menos de 4)
  {
    id: "adidas-adizero-select-30",
    slug: "adidas-adizero-select-30",
    marca: "adidas",
    modelo: "Adizero Select 3.0",
    generacion: 3,
    año_lanzamiento: 2025,
    genero: "unisex",
    tecnologia_clave: ["Lightstrike en toda la entresuela", "Suela de goma con espiga completa", "Malla fina con overlays fundidos y jaula de TPU", "Shank ancho de doble grosor", "Contrafuerte interno de TPU"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 357, // HoopsGeek
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9, amortiguacion: 8, respuesta: 8,
      soporte_lateral: 8, estabilidad: 8, peso_score: 8,
      durabilidad_outdoor: 4, ventilacion: 9,
    },
    categoria_principal: "responsive",
    tags: ["low-top", "ligera", "guard", "adidas"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [55, 90],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "Una baja ligera de adidas para bases y escoltas rápidos: Lightstrike blando de punta a talón, tracción de espiga completa y una malla muy fina y transpirable. Tiene buen soporte torsional para su peso. La malla fina y la espuma que se comprime con el uso son sus dudas a largo plazo.",
    pros: [
      "Tracción excelente en pista limpia",
      "Ligera y muy transpirable",
      "Amortiguación Lightstrike blanda y con buena protección para bases",
      "Buena estabilidad torsional (shank ancho, contrafuerte de TPU)",
    ],
    contras: [
      "Malla fina: la durabilidad a largo plazo es dudosa",
      "La espuma Lightstrike se comprime con el tiempo",
      "Corre larga de inicio: casi todos recomiendan media talla menos",
      "Se ensucia de polvo y pide limpiar la suela",
    ],
    veredicto: "Una baja rápida y ligera para pista cubierta, a buen precio si la encuentras en tu talla. Pide media talla menos y no está pensada para exterior.",
    imagen_principal: "/shoes/adidas-adizero-select-30.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/adidas-adizero-select-30/" },
    ],
    ultima_actualizacion: "2027-01-02",
    oculto: true,
    precio_msrp_eur: 110, // PVP tachado de Atmósfera Sport
    links_compra: [
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fadidas%2Fzapatillas-de-baloncesto-adidas-adizero-select-30-team-negro-145758.html", precio_actual: 44, disponible: true, tiene_afiliado: true, ultima_verificacion: "2027-01-02" }, // 2-ene: Team Negro, InStock, solo 41 1/3 y 42; el Team Rojo solo 41 1/3
    ],
  },

  // ANTA SHOCK WAVE 7 (2025) — oculta: solo 2 tallas en su única afiliada (regla de menos de 4)
  {
    id: "anta-shock-wave-7",
    slug: "anta-shock-wave-7",
    marca: "Anta",
    modelo: "Shock Wave 7",
    generacion: 7,
    año_lanzamiento: 2025,
    genero: "unisex",
    tecnologia_clave: ["Espuma Shock Pro", "Placa de fibra de carbono", "Contrafuerte interno de TPU", "Goma dura con dibujo profundo", "Malla fina con paneles fundidos"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 356, // HoopsGeek
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9, amortiguacion: 8, respuesta: 8,
      soporte_lateral: 8, estabilidad: 8, peso_score: 8,
      durabilidad_outdoor: 8, ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["low-top", "valor", "outdoor", "anta"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [55, 90],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "La Shock Wave 7 ofrece tracción pegajosa, un antepié con rebote y una goma dura que aguanta el exterior, a un precio contenido. La malla es fina y el dibujo se ensucia de polvo, pero es una opción de valor para bases y escoltas.",
    pros: [
      "Tracción muy buena en pista limpia",
      "Antepié con rebote y talón blando",
      "Goma dura con dibujo profundo: aguanta bien el exterior",
      "Buena relación calidad-precio",
    ],
    contras: [
      "Suela sensible al polvo: hay que limpiarla a menudo",
      "Malla fina y poco premium; la durabilidad a largo plazo es dudosa",
      "El talón se comprime con jugadores pesados",
      "Con la malla fina el pie puede moverse en cambios de dirección agresivos",
    ],
    veredicto: "Una opción de valor para bases y escoltas que juegan también en exterior. Si la suela se llena de polvo, límpiala antes de jugar.",
    imagen_principal: "/shoes/anta-shock-wave-7.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/anta-shock-wave-7/" },
    ],
    ultima_actualizacion: "2027-01-02",
    oculto: true,
    precio_msrp_eur: 119.9, // PVP tachado de FuikaOmar
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-anta-shock-wave-7-moon.html", precio_actual: 89.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2027-01-02" }, // 2-ene: Moon, InStock, solo 42 y 42,5
    ],
  },
  // PEAK BIG TRIANGLE 4
  {
    id: "peak-big-triangle-4",
    slug: "peak-big-triangle-4",
    marca: "Peak",
    modelo: "Big Triangle 4",
    generacion: 4,
    año_lanzamiento: 2025, // sin confirmar
    genero: "unisex",
    signature_player: "Malik Monk",
    tecnologia_clave: ["Amortiguación Taichi", "Refuerzos de estabilidad"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 380, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 7, amortiguacion: 7, respuesta: 7,
      soporte_lateral: 7, estabilidad: 7, peso_score: 7,
      durabilidad_outdoor: 5, ventilacion: 7,
    },
    categoria_principal: "responsive",
    tags: ["china-brand", "low-top", "value"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 85],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "La cuarta Big Triangle, en su versión de Malik Monk, con la espuma Taichi de Peak, que se adapta al impacto.",
    pros: ["Espuma Taichi con buena respuesta", "Muy estable", "Rebajada en FuikaOmar"],
    contras: ["Peso sin publicar", "Pocas tallas por color", "Sin reseñas: la nota es una estimación"],
    veredicto: "Para exteriores rápidos que quieren una alternativa distinta por unos 75 €.",
    imagen_principal: "/shoes/peak-big-triangle-4.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia", url: "https://www.fuikaomar.es/zapatillas-peak-big-triangle-4-malik-monk-purple.html" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 125, // Precio tachado de FuikaOmar
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-peak-big-triangle-4-malik-monk-purple.html", precio_actual: 74.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: 6 tallas
    ],
  },

  // PEAK TALENT 1
  {
    id: "peak-talent-1",
    slug: "peak-talent-1",
    marca: "Peak",
    modelo: "Talent 1",
    generacion: 1,
    año_lanzamiento: 2024, // sin confirmar
    genero: "unisex",
    signature_player: "Andrew Wiggins",
    tecnologia_clave: ["Ajuste ceñido", "Suela de goma"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 370, // ESTIMADO: sin peso publicado
    altura: "low",
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 7, amortiguacion: 6, respuesta: 6,
      soporte_lateral: 7, estabilidad: 7, peso_score: 7,
      durabilidad_outdoor: 5, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["china-brand", "low-top"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 85],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen: "La primera Talent de Andrew Wiggins: zapatilla baja y versátil, con buen ajuste y agarre.",
    pros: ["Buen ajuste", "Agarre correcto", "Muy rebajada"],
    contras: ["FuikaOmar apenas detalla su tecnología", "Quedan pocas tallas", "Sin reseñas: la nota es una estimación"],
    veredicto: "Para jugadores versátiles que la encuentren en su talla.",
    imagen_principal: "/shoes/peak-talent-1.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia", url: "https://www.fuikaomar.es/zapatillas-peak-andrew-wiggins-talent-1-shift.html" },
    ],
    ultima_actualizacion: "2026-12-15",
    precio_msrp_eur: 130, // Precio tachado de FuikaOmar
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-peak-andrew-wiggins-talent-1-shift.html", precio_actual: 74.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: 4 tallas
    ],
  },

  // PUMA MB WORLD.01: línea nueva de LaMelo Ball, sin reseñas; nota estimada
  {
    id: "puma-mb-world-01",
    slug: "puma-mb-world-01",
    marca: "Puma",
    modelo: "MB World.01",
    generacion: 1,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "LaMelo Ball",
    tecnologia_clave: ["Nitro foam", "Multidirectional rubber outsole", "Lateral reinforcements"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 370, // ESTIMADO: cerca de la MB.06 (372 g); sin dato de esta
    altura: "low", // Puma habla de «media caña», pero por la foto es baja: ante la duda, el corte más bajo
    horma: "normal",
    drop_mm: 10, // ESTIMADO: sin dato publicado
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",
    puntuaciones: {
      traccion: 8, amortiguacion: 7, respuesta: 7,
      soporte_lateral: 7, estabilidad: 7, peso_score: 7,
      durabilidad_outdoor: 5, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["signature", "low-top", "guards", "lamelo", "nitro"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 90],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "La primera zapatilla de MB World, otra línea de LaMelo Ball, más sencilla que las MB numeradas: espuma Nitro, upper de malla con refuerzos y suela de goma multidireccional. Todavía sin reseñas propias.",
    pros: [
      "Espuma Nitro por menos de lo que cuesta una MB numerada",
      "Refuerzos laterales para sujetar el pie",
      "FuikaOmar la vende por debajo de la tarifa de Puma",
    ],
    contras: [
      "Todavía SIN review de rendimiento: la nota es una estimación",
      "Peso sin confirmar",
      "En FuikaOmar quedan tallas del 41 al 44,5, sin las grandes",
    ],
    veredicto: "Para quien quiere la estética de LaMelo y la espuma Nitro sin pagar una MB.06. La nota es una estimación nuestra a partir de sus especificaciones; la revisaremos cuando la reseñen.",
    imagen_principal: "/shoes/puma-mb-world-01.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-11-03",
    precio_msrp_eur: 100, // Tarifa de Puma España, leída el 3-nov
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-puma-mb-world-01.html", precio_actual: 89.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-03" }, // 3-nov: 5 tallas (41 a 44,5)
    ],
  },

  // NIKE PRECISION 8 LOW (IH1104): la review de HoopsGeek es de la Mid (IH1105), aqui no se ancla
  {
    id: "nike-precision-8-low",
    slug: "nike-precision-8-low",
    marca: "Nike",
    modelo: "Precision 8 Low",
    generacion: 8,
    año_lanzamiento: 2025,
    genero: "unisex",
    tecnologia_clave: ["Phylon midsole", "Herringbone outsole"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 365, // ESTIMADO: el de la Precision 8 Mid; sin dato de la Low
    altura: "low",
    horma: "normal",
    drop_mm: 10, // HEREDADO de la Precision 8 Mid, Nike no lo publica
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 8, amortiguacion: 6, respuesta: 6,
      soporte_lateral: 6, estabilidad: 6, peso_score: 7,
      durabilidad_outdoor: 5, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["low-top", "presupuesto", "iniciacion"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 85],
      estilos: ["equilibrado", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "La versión de caña baja de la Precision 8, la línea de iniciación de Nike: mediasuela de Phylon y suela de espiga, sin unidades de amortiguación. Todavía sin reseñas propias.",
    pros: [
      "Una de las opciones más económicas de Nike para baloncesto",
      "Suela de espiga, un dibujo clásico de tracción",
      "La vende El Corte Inglés con tallas de adulto repartidas",
    ],
    contras: [
      "Todavía SIN review de rendimiento: la nota es una estimación",
      "Peso sin confirmar: el dato es el de la Precision 8 Mid",
      "Amortiguación básica, sin Zoom",
    ],
    veredicto: "Para empezar o para jugar de vez en cuando con poco presupuesto. La nota es una estimación nuestra a partir de la Precision 8 Mid, que sí tiene reseña; la revisaremos si alguien analiza la Low.",
    imagen_principal: "/shoes/nike-precision-8-low.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-11-02",
    precio_msrp_eur: 74.99,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA56817360-negro-pr-zapatillas-de-baloncesto-de-hombre-nike-precision-8-mens-basketball-shoes-nike%2F", precio_actual: 44.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 23. NIKE LEBRON WITNESS 9 — Presupuesto cushion para pesados
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-lebron-witness-9",
    slug: "nike-lebron-witness-9",
    marca: "Nike",
    modelo: "LeBron Witness 9",
    generacion: 9,
    sucesor_id: "nike-lebron-witness-10",
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "LeBron James",
    tecnologia_clave: ["Full-length ReactX foam"],
    peso_real_g: 428,
    altura: "low",
    horma: "normal",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 8, amortiguacion: 9, respuesta: 7,
      soporte_lateral: 8, estabilidad: 8, peso_score: 5,
      durabilidad_outdoor: 7, ventilacion: 7,
    },
    categoria_principal: "cushion-focused",
    tags: ["signature", "presupuesto", "value-premium"],
    ideal_para: {
      posiciones: ["alero", "ala-pivot", "pivot"],
      peso_jugador_kg: [80, 115],
      estilos: ["potente", "equilibrado"],
      lesiones_compatibles: ["rodillas", "fascia"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen: "La Witness más cushioned de la historia gracias a ReactX. Excelente para jugadores pesados con presupuesto medio. Penaliza peso (428 g) y tracción en suciedad.",
    pros: [
      "ReactX foam con 61-64% energy return",
      "Cushion plush y protector",
      "Puntera con espacio, aunque con pie ancho puede apretar en el antepié (HG)",
      "Precio contenido para una signature de LeBron",
    ],
    contras: [
      "Pesada (428 g)",
      "Tracción sensible al polvo",
      "Respuesta limitada por foam soft",
    ],
    veredicto: "Para forwards y pívots medianos/pesados con presupuesto. Si eres guard rápido, esta no es.",
    imagen_principal: "/shoes/nike-lebron-witness-9.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-lebron-9-performance-review/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/nike-lebron-witness-9/" },
    ],
    ultima_actualizacion: "2026-06-03",
    precio_msrp_eur: 100,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA56003207%2F", precio_actual: 76.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-29" },
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fnike-zapatilla-baloncesto-lebron-witness-ix-hq8034-1001101205-p", precio_actual: 90.19, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fnike%2Fbotas-de-baloncesto-nike-lebron-witness-ix-hombre-negro-176479.html", precio_actual: 98.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fnike%2Fbotas-de-baloncesto-nike-lebron-witness-9-hombre-voltio-negro-gris-multicolor-176481.html", precio_actual: 71.49, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: 6 tallas
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 24. ADIDAS DAME 9 — Value premium gama media
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "adidas-dame-9",
    slug: "adidas-dame-9",
    marca: "Adidas",
    modelo: "Dame 9",
    generacion: 9,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Damian Lillard",
    tecnologia_clave: ["Full-length Lightstrike", "Integrated torsion system", "Thunderbolt traction"],
    predecesor_id: "adidas-dame-8",
    sucesor_id: "adidas-dame-x",
    peso_real_g: 417,
    altura: "low",
    horma: "ancha",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 10, amortiguacion: 10, respuesta: 9,
      soporte_lateral: 10, estabilidad: 9, peso_score: 5,
      durabilidad_outdoor: 2, ventilacion: 9,
    },
    categoria_principal: "balanced",
    tags: ["signature", "value-premium", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero", "ala-pivot"],
      peso_jugador_kg: [70, 105],
      estilos: ["equilibrado", "potente", "tirador"],
    },
    no_recomendada_para: { estilos: ["explosivo"] },
    resumen: "Una de las mejores zapas de 2024. Lightstrike plush y reactivo, tracción intrincada y soporte top. Su precio por todo este performance es un robo.",
    pros: [
      "Lightstrike full-length, súper cómodo",
      "Tracción thunderbolt grippy",
      "Roomy fit para pies anchos",
      "Precio excelente para tope tier",
    ],
    contras: [
      "Rubber se desgasta rápido",
      "Break-in largo, dura los primeros usos",
      "Algo pesada",
    ],
    veredicto: "Top pick value: para todas las posiciones excepto pívots. Mejor opción budget-premium del año.",
    imagen_principal: "/shoes/adidas-dame-9.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/adidas-dame-9-review/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/adidas-dame-9/" },
    ],
    ultima_actualizacion: "2026-05-13",
    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-adidas-dame-9-purple-bust.html", precio_actual: 59.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fzapatillas-de-baloncesto-adulto-adidas-dame-9-blanco-violeta-y-verde%2F372397%2Fm8968186", precio_actual: 71.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "amazon_es", url: "https://www.amazon.es/adidas-Unisex-Basketball-Sneaker-Purple/dp/B0CMGHKH4T?tag=canchazapa-21", precio_actual: 126.97, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 26. JORDAN ONE TAKE 6 — Presupuesto outdoor potente
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "jordan-one-take-5",
    slug: "jordan-one-take-5",
    marca: "Jordan",
    modelo: "One Take 5",
    generacion: 5,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Russell Westbrook",
    tecnologia_clave: ["Forefoot Zoom Air", "Phylon midsole", "Cup sole"],
    peso_real_g: 410,
    altura: "low",
    horma: "estrecha",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 8, amortiguacion: 6, respuesta: 7,
      soporte_lateral: 8, estabilidad: 8, peso_score: 6,
      durabilidad_outdoor: 4, ventilacion: 6,
    },
    categoria_principal: "balanced",
    tags: ["signature", "presupuesto"],
    ideal_para: {
      posiciones: ["escolta", "alero", "ala-pivot"],
      peso_jugador_kg: [70, 100],
      estilos: ["potente", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen: "Línea de Russell Westbrook con vibe skate-shoe. Rubber gordo lateral, sole resistente y tracción en todas direcciones. Pensada para juego potente; la goma aguanta algo de exterior, pero las reviews dudan de que dure (solo un tercio la ve apta para la calle).",
    pros: [
      "Goma sólida que rinde bien en pista cubierta",
      "Lockdown excelente",
      "Tracción multidireccional",
      "Precio razonable",
    ],
    contras: [
      "Pesada y bulky",
      "Phylon básico sin gran protección",
      "Estética polariza",
    ],
    veredicto: "Para jugadores potentes que juegan sobre todo en pista cubierta y quieren una signature barata y resistente; para la calle hay opciones más duraderas. No es para guards rápidos.",
    imagen_principal: "/shoes/jordan-one-take-5.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/jordan-one-take-5-review/" },
    ],
    ultima_actualizacion: "2026-05-13",
    oculto: true,
    precio_msrp_eur: 110,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0DMGMF5S8?tag=canchazapa-21", precio_actual: 87.97, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // 22-oct: el color de antes (B0DMGYGDCX) se agotó; FD2335 blanco/azul, 13 tallas con carrito
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 27. DECATHLON TARMAK FAST 900 — Presupuesto Decathlon low-top
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "decathlon-tarmak-fast-900",
    slug: "decathlon-tarmak-fast-900",
    marca: "Decathlon Tarmak",
    modelo: "Fast 900 Low-1",
    generacion: 1,
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["TMK-GUARD", "Full foam interior", "NBA licensed"],
    peso_real_g: 375,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 7, amortiguacion: 7, respuesta: 8,
      soporte_lateral: 7, estabilidad: 7, peso_score: 7,
      durabilidad_outdoor: 7, ventilacion: 7,
    },
    categoria_principal: "responsive",
    tags: ["presupuesto", "low-top"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 85],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: {
      posiciones: ["pivot", "ala-pivot"],
      estilos: ["potente"],
      lesiones: ["tobillos"],
    },
    resumen: "Primera low-top performance de Decathlon, diseñada con Isaia Cordinier. Responsiva y con TMK-GUARD para cambios de dirección. Precio insuperable.",
    pros: [
      "Ligera y rápida",
      "Buena para cambios de dirección",
      "Probada indoor y outdoor",
      "Precio muy contenido con licencia NBA",
    ],
    contras: [
      "Cushion modesto, no para pesados",
      "Sin reviews internacionales profundas",
      "Solo disponible en Decathlon",
    ],
    veredicto: "Para guards con presupuesto justo que buscan zapa rápida. La mejor relación calidad/precio low-top en tiendas físicas en España.",
    imagen_principal: "/shoes/decathlon-tarmak-fast-900.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia" },
    ],
    ultima_actualizacion: "2026-05-29",
    precio_msrp_eur: 85,
    links_compra: [
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fzapatillas-de-baloncesto-nba-lakers-hombre-mujer-fast-900-low-1-negro%2F343952%2Fc1c213m8933362", precio_actual: 79.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // 22-oct: la de ADULTO (343952, tallas 39-48). La búsqueda resolvía a la de niño (348019)
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=tarmak+fast+900&tag=canchazapa-21", precio_actual: 89, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 28. DECATHLON TARMAK VOLTZY 500 MID — Iniciación ultra-budget
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "decathlon-tarmak-fast-900-nba-junior",
    slug: "decathlon-tarmak-fast-900-nba-junior",
    marca: "Decathlon Tarmak",
    modelo: "Fast 900 Low-1 NBA Junior",
    generacion: 1,
    año_lanzamiento: 2024,
    genero: "gs",
    tecnologia_clave: ["EVA midsole", "Suela no-marca multidireccional", "Upper sintético+malla", "Licencia NBA"],
    peso_real_g: 250,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 7, amortiguacion: 5, respuesta: 6,
      soporte_lateral: 5, estabilidad: 6, peso_score: 10,
      durabilidad_outdoor: 5, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["presupuesto", "iniciacion", "junior", "nba", "licencia", "lakers", "nino"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [25, 70],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: { estilos: ["potente"], posiciones: ["pivot"] },
    resumen: "La versión júnior de la Fast 900, con licencia NBA oficial (colorways Lakers, Bulls, Warriors…). Low-top extremadamente ligera para su categoría — 250g en talla 38. Suela no-marca diseñada para salidas explosivas en todas direcciones. La opción Decathlon para introducir a un niño al baloncesto sin sacrificar el estilo.",
    pros: [
      "250g en T.38 — la más ligera del catálogo en su categoría de precio",
      "Licencia NBA oficial — diseños Lakers, Bulls, Warriors disponibles",
      "Suela no-marca multidireccional: buen grip para pabellón",
      "Precio accesible para un regalo o primer par serio",
      "4.8/5 en Decathlon con 892 reseñas — validado por familias",
    ],
    contras: [
      "Low-top: menos soporte de tobillo que la Fast 900 adult",
      "EVA básico — cushion adecuado para niños, no para adultos pesados",
      "Tallas 34-40 solo — no válida para adultos",
      "Durabilidad outdoor limitada en asfalto intenso",
    ],
    veredicto: "La mejor opción Decathlon para niños y jóvenes que quieren jugar en serio y llevar los colores de su equipo NBA favorito. Ligera, con buen grip y a precio justo. Para adultos, subir a la Fast 900 adulto o a la Fast 500.",
    imagen_principal: "/shoes/decathlon-tarmak-fast-900-nba.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-28",
    precio_msrp_eur: 54.99,
    links_compra: [
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fzapatillas-de-baloncesto-nba-lakers-nino-fast-900-low-1-negro%2F348019%2Fc1m8852347", precio_actual: 54.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 29. PEAK LOU WILLIAMS UNDERGROUND — Value premium china
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "peak-lou-williams-underground",
    slug: "peak-lou-williams-underground",
    marca: "Peak",
    modelo: "Lou Williams Underground",
    generacion: 2,
    año_lanzamiento: 2021,
    genero: "unisex",
    signature_player: "Lou Williams",
    tecnologia_clave: ["TaiChi adaptive foam", "P-MOTIVE", "Herringbone-brain coral outsole"],
    peso_real_g: 390,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 8, amortiguacion: 8, respuesta: 8,
      soporte_lateral: 8, estabilidad: 7, peso_score: 6,
      durabilidad_outdoor: 7, ventilacion: 7,
    },
    categoria_principal: "cushion-focused",
    tags: ["signature", "value-premium", "china-brand"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [65, 90],
      estilos: ["explosivo", "tirador", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "Signature de Lou Williams con TaiChi adaptive foam. Cómoda y muy buena tracción, con vibe street-friendly. Precio accesible para signature.",
    pros: [
      "TaiChi adaptive foam cómodo",
      "Tracción herringbone-coral original",
      "Lockdown sólido",
      "Diseño street llamativo",
    ],
    contras: [
      "Respuesta menos que otras Peak",
      "Distribución limitada en Europa",
      "Signature de jugador minor",
    ],
    veredicto: "Para guards que buscan algo distinto y cómodo a buen precio. Cult favorite si la encuentras.",
    imagen_principal: "/shoes/peak-lou-williams-underground.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/peak-lou-williams-underground-2/" },
    ],
    ultima_actualizacion: "2026-05-13",
    oculto: true,
    precio_msrp_eur: 110,
    links_compra: [
      { tienda: "aliexpress", url: "https://s.click.aliexpress.com/e/_c32FKd4H", precio_actual: 105, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-15" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=peak+lou+williams+underground&tag=canchazapa-21", precio_actual: 115, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 30. ANTA SHOCK THE GAME 5.0 — Presupuesto china outdoor
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "anta-shock-the-game-5",
    slug: "anta-shock-the-game-5",
    marca: "Anta",
    modelo: "Shock The Game 5.0",
    generacion: 5,
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["A-SHOCK Stabilizer (placa moderadora)", "A-Flash Edge foam", "Carbon fiber plate", "Midfoot rubber cage", "Wavebone traction"],
    peso_real_g: 380,
    altura: "mid",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9, amortiguacion: 7, respuesta: 7,
      soporte_lateral: 8, estabilidad: 8, peso_score: 7,
      durabilidad_outdoor: 10, ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["presupuesto", "value-premium", "china-brand", "outdoor"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 95],
      estilos: ["equilibrado", "potente"],
      lesiones_compatibles: ["fascia"],
    },
    no_recomendada_para: { estilos: ["explosivo"] },
    resumen: "Anta budget con A-SHOCK stabilizer y espuma A-Flash Edge. Sorprende por la calidad: cushion bouncy, soporte estable y rubber durable. Top option para pies planos y outdoor.",
    pros: [
      "Cushion A-Flash Edge bouncy",
      "Carbon plate aporta lively launch",
      "Rubber high-performance durable",
      "Excelente para outdoor y pies planos",
    ],
    contras: [
      "Forefoot ajustado para pies anchos",
      "Diseño noventero polariza",
      "Disponibilidad limitada en Europa",
    ],
    veredicto: "Para jugadores con presupuesto justo que necesitan estabilidad y soporte outdoor. Una sorpresa por lo que cuesta.",
    imagen_principal: "/shoes/anta-shock-the-game-5.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/anta-shock-the-game-5-0-review/" },
    ],
    ultima_actualizacion: "2026-05-13",
    oculto: true,
    precio_msrp_eur: 100,
    links_compra: [
      { tienda: "aliexpress", url: "https://s.click.aliexpress.com/e/_c3G68WNT", precio_actual: 95, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: AliExpress no tiene la Shock The Game 5 (solo Shock Wave)
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=anta+shock+the+game+5&tag=canchazapa-21", precio_actual: 109, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 31. JORDAN XXXVII — Retro-performance equilibrado
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "jordan-xxxvii",
    slug: "jordan-xxxvii",
    marca: "Jordan",
    modelo: "Air Jordan 37",
    generacion: 37,
    año_lanzamiento: 2022,
    genero: "unisex",
    tecnologia_clave: ["Flight Plate", "Air Strobel", "Zoom Air"],
    peso_real_g: 355,
    altura: "mid",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 7,
      amortiguacion: 7,
      respuesta: 8,
      soporte_lateral: 7,
      estabilidad: 8,
      peso_score: 8,
      durabilidad_outdoor: 5,
      ventilacion: 7,
    },
    categoria_principal: "responsive",
    tags: ["retro-performance", "flight-plate", "all-around", "descuento"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [68, 95],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "El Jordan más equilibrado de los últimos años. El Flight Plate de fibra de carbono + Air Strobel ofrece una combinación de respuesta y cushion difícil de igualar. Generación 2022 ahora a precios muy atractivos.",
    pros: [
      "Tracción herringbone de primer nivel",
      "Flight Plate da propulsión real",
      "Buen court feel para un Jordan moderno",
      "Precio actual muy competitivo",
    ],
    contras: [
      "Indoor only (outsole fina)",
      "No apto para jugadores muy pesados",
      "Tallas se agotan rápido en colorways populares",
    ],
    veredicto: "Para escoltas y aleros que quieren un Jordan con rendimiento real sin pagar precio de lanzamiento. Un clásico moderno ahora asequible.",
    imagen_principal: "/shoes/jordan-xxxvii.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/air-jordan-37-review/" },
    ],
    ultima_actualizacion: "2026-05-29",
    oculto: true,
    precio_msrp_eur: 185,
    links_compra: [
      { tienda: "nike_es", url: "https://www.nike.com/es/w?q=air+jordan+37&vst=air+jordan+37", precio_actual: 120, disponible: false, tiene_afiliado: false, ultima_verificacion: "2026-09-09" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=air+jordan+37+baloncesto&tag=canchazapa-21", precio_actual: 120, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 32. NIKE LEBRON 21 — Cushion para jugadores grandes
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-lebron-21",
    slug: "nike-lebron-21",
    marca: "Nike",
    modelo: "LeBron 21",
    generacion: 21,
    año_lanzamiento: 2023,
    genero: "unisex",
    signature_player: "LeBron James",
    tecnologia_clave: ["Cushlon 3.0", "Air Zoom"],
    peso_real_g: 403,
    altura: "low",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    sucesor_id: "nike-lebron-22",
    puntuaciones: {
      traccion: 9,
      amortiguacion: 10,
      respuesta: 9,
      soporte_lateral: 10,
      estabilidad: 9,
      peso_score: 6,
      durabilidad_outdoor: 5,
      ventilacion: 8,
    },
    categoria_principal: "cushion-focused",
    tags: ["signature", "cushion", "big-men", "descuento", "clasico"],
    ideal_para: {
      posiciones: ["pivot", "ala-pivot"],
      peso_jugador_kg: [85, 130],
      estilos: ["potente", "equilibrado"],
      lesiones_compatibles: ["rodillas"],
    },
    no_recomendada_para: { posiciones: ["base", "escolta"], estilos: ["explosivo"] },
    resumen: "Una generación anterior al LeBron 22 pero con el mismo ADN: cushion masivo, soporte para jugadores grandes y protección de rodillas. La opción inteligente si buscas el rendimiento LeBron sin pagar precio de estreno.",
    pros: [
      "Cushion Cushlon+Zoom casi igual al 22",
      "Más barata que la generación actual",
      "Soporte lateral excepcional para ser low-top",
      "Durabilidad outdoor sólida",
    ],
    contras: [
      "Algo pesada (403 g) para juego muy explosivo",
      "Court feel casi nulo",
      "Ventilación mejorable",
    ],
    veredicto: "Si el LeBron 22 se sale de tu presupuesto, el 21 es prácticamente el mismo zapato con diferente upper. Para pívots y alas pesados, el mejor ratio calidad-precio del mercado ahora mismo.",
    imagen_principal: "/shoes/nike-lebron-21.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-lebron-21-review/" },
    ],
    ultima_actualizacion: "2026-05-29",
    precio_msrp_eur: 190,
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005010673040763.html", precio_actual: 78.69, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // 22-oct: Core Life Gear Store, SIN sello Marcas+ (Nike suelto en AliExpress = posible réplica; regla del proyecto)
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005009817325177.html", precio_actual: 112.39, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // 22-oct: Active Drive Sports, SIN sello Marcas+ (Nike suelto en AliExpress = posible réplica; regla del proyecto)
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005010673521913.html", precio_actual: 88.39, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // 22-oct: Chill Athletic Vibes, SIN sello Marcas+ (Nike suelto en AliExpress = posible réplica; regla del proyecto)
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005011644113862.html", precio_actual: 92.39, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // 22-oct: Power Stride Sports, SIN sello Marcas+ (Nike suelto en AliExpress = posible réplica; regla del proyecto)
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-nike-lebron-21-akoya.html", precio_actual: 159.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-07-13" },
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0D9V558GK?tag=canchazapa-21", precio_actual: 238.36, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // 22-oct: FZ7883-700, 7 tallas (41-45), 223,60-309,91 según talla
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 33. NIKE ZOOM FREAK 4 — Cushion para alas/pívots
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-zoom-freak-4",
    slug: "nike-zoom-freak-4",
    marca: "Nike",
    modelo: "Zoom Freak 4",
    generacion: 4,
    año_lanzamiento: 2022,
    genero: "unisex",
    signature_player: "Giannis Antetokounmpo",
    tecnologia_clave: ["React", "Zoom Air forefoot"],
    peso_real_g: 347,
    altura: "low",
    horma: "ancha",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9,
      amortiguacion: 9,
      respuesta: 8,
      soporte_lateral: 9,
      estabilidad: 9,
      peso_score: 8,
      durabilidad_outdoor: 2,
      ventilacion: 8,
    },
    categoria_principal: "cushion-focused",
    tags: ["signature", "value", "big-men", "descuento"],
    ideal_para: {
      posiciones: ["ala-pivot", "pivot", "alero"],
      peso_jugador_kg: [80, 115],
      estilos: ["potente", "equilibrado"],
      lesiones_compatibles: ["rodillas", "fascia"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen: "El cuarto zapato de Giannis combina React y Zoom para ofrecer protección a jugadores corpulentos. Horma ancha, soporte lateral contenido Para pista cubierta: su goma fina y blanda se gasta rápido en exterior.",
    pros: [
      "Horma ancha ideal para pies anchos",
      "React + Zoom da cushion balanceado",
      "Buen soporte para alas/pívots",
      "Precio actual muy accesible",
    ],
    contras: [
      "Demasiado pesada para bases",
      "Sin carbon plate, sensación algo plana",
      "No es la Freak más responsive",
    ],
    veredicto: "Para alas-pívot y pívots con presupuesto ajustado que necesitan amortiguación y soporte sin llegar al precio de una LeBron.",
    imagen_principal: "/shoes/nike-zoom-freak-4.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-zoom-freak-4-review/" },
    ],
    ultima_actualizacion: "2026-05-29",
    oculto: true,
    precio_msrp_eur: 140, // tarifa europea (sneakerjagers, DO9680-500). Antes 110 sin fuente
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0BSVL687Q?tag=canchazapa-21", precio_actual: 188.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 34. NIKE GIANNIS IMMORTALITY 3 — Budget para jugadores grandes
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-giannis-immortality-3",
    slug: "nike-giannis-immortality-3",
    marca: "Nike",
    modelo: "Giannis Immortality 3",
    generacion: 3,
    sucesor_id: "nike-giannis-immortality-4",
    año_lanzamiento: 2023,
    genero: "unisex",
    signature_player: "Giannis Antetokounmpo",
    tecnologia_clave: ["Renew foam (full-length)"],
    peso_real_g: 342,
    altura: "low",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 8,
      amortiguacion: 7,
      respuesta: 7,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 8,
      durabilidad_outdoor: 7,
      ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["budget", "big-men", "presupuesto"],
    ideal_para: {
      posiciones: ["ala-pivot", "pivot", "alero"],
      peso_jugador_kg: [75, 110],
      estilos: ["equilibrado", "potente"],
    },
    no_recomendada_para: { posiciones: ["base", "escolta"], estilos: ["explosivo"] },
    resumen: "La línea budget de Giannis. Renew foam básico sin Zoom, ajuste algo ceñido en el antepié, tracción adecuada. No pretende ser premium — pretende dar una opción Nike para jugadores grandes con presupuesto limitado.",
    pros: [
      "Sujeta bien al atarla",
      "Precio imbatible para Nike",
      "Talla grande disponible",
      "Suficientemente estable para juego interior",
    ],
    contras: [
      "Cushion básico sin zoom ni placa",
      "Ventilación muy justa",
      "Sin court feel",
      "No apta para corredores rápidos",
    ],
    veredicto: "La opción más económica para un jugador grande que quiere una Nike fiable. No esperes maravillas, pero no te fallará.",
    imagen_principal: "/shoes/nike-giannis-immortality-3.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-giannis-immortality-3-review/" },
    ],
    ultima_actualizacion: "2026-05-29",
    precio_msrp_eur: 85, // s52 21-sep: eran 65, que es el precio de la GS (la Immortality 4 GS vale justo 65). HoopsGeek publica "Official Retail Price: $84.99" y la Immortality 4 adulta esta a 85 EUR en catalogo.
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0CT5ZNC6Y?tag=canchazapa-21", precio_actual: 130.08, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 35. PUMA ALL-PRO NITRO — Sorpresa responsive de Puma
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "puma-all-pro-nitro",
    slug: "puma-all-pro-nitro",
    marca: "Puma",
    modelo: "All-Pro Nitro",
    generacion: 1,
    año_lanzamiento: 2023,
    sucesor_id: "puma-all-pro-nitro-2",
    genero: "unisex",
    tecnologia_clave: ["Nitro foam", "PumaGrip outsole"],
    peso_real_g: 374,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9, amortiguacion: 9, respuesta: 7,
      soporte_lateral: 8, estabilidad: 8, peso_score: 7,
      durabilidad_outdoor: 5, ventilacion: 8,
    },
    categoria_principal: "responsive",
    tags: ["responsive", "nitrofoam", "guards"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 90],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "Primera generación de la línea All-Pro Nitro: Puma mete su espuma Nitro de nitrógeno en una zapa de guard ligera y reactiva, con buena tracción PumaGrip. Una sorpresa muy competitiva en relación calidad-precio.",
    pros: [
      "Nitro foam reactiva y equilibrada",
      "Ligera para su nivel de cushion",
      "Tracción PumaGrip fiable en interior",
      "Excelente relación calidad-precio",
    ],
    contras: [
      "Pensada para interior (durabilidad outdoor limitada)",
      "Soporte lateral algo justo al ser de perfil bajo",
      "Poca presencia en tiendas físicas españolas",
    ],
    veredicto: "Para bases y escoltas explosivos que quieren respuesta sin pagar los precios de Nike/Adidas. La gen 2 la mejora, pero si encuentras esta gen 1 rebajada sigue siendo una compra muy inteligente.",
    imagen_principal: "/shoes/puma-all-pro-nitro.webp",
    imagenes: [],
    fuentes: [],
    ultima_actualizacion: "2026-05-15",
    oculto: true,
    precio_msrp_eur: 130,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA57296268%2F", precio_actual: 90.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-29" },
      { tienda: "amazon_es", url: "https://www.amazon.es/All-Pro-Zapatillas-Deportivas-Unisex-Adulto/dp/B0CB5V4Q6B?tag=canchazapa-21", precio_actual: 76.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-11" },
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fpuma%2Fzapatillas-de-baloncesto-puma-all-pro-nitroam-hombre-77099.html", precio_actual: 78, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 36. PUMA MB.03 — Signature LaMelo generación anterior
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "puma-mb03",
    slug: "puma-mb03",
    marca: "Puma",
    modelo: "MB.03",
    generacion: 3,
    año_lanzamiento: 2023,
    genero: "unisex",
    signature_player: "LaMelo Ball",
    tecnologia_clave: ["Nitrofoam"],
    peso_real_g: 424,
    altura: "mid",
    horma: "estrecha",
    drop_mm: 7,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 5,
      durabilidad_outdoor: 3,
      ventilacion: 8,
    },
    categoria_principal: "responsive",
    tags: ["signature", "guard", "nitrofoam", "descuento"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 85],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot", "ala-pivot"], estilos: ["potente"] },
    resumen: "La generación anterior del zapato de LaMelo. Nitrofoam sin placa — más suave y menos explosivo que el MB.04 pero confortable para bases y escoltas.",
    pros: [
      "Ágil y cómodo",
      "Nitrofoam da buen cushion para el peso",
      "Tracción herringbone sólida",
      "Precio actual accesible",
    ],
    contras: [
      "Sin placa, menos propulsión que MB.04",
      "Estabilidad lateral justa para jugadores pesados",
      "Outdoor no recomendado",
    ],
    veredicto: "Si el MB.04 se sale de presupuesto, el MB.03 es una alternativa sólida. Mismo concepto, algo menos de tecnología y algo más barata.",
    imagen_principal: "/shoes/puma-mb03.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/puma-mb-03-review/" },
    ],
    ultima_actualizacion: "2026-05-29",
    oculto: true,
    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0D68TPZC8?tag=canchazapa-21", precio_actual: 271.61, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: la búsqueda resolvía a esta ficha: reventa, un solo vendedor externo
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 37. UA FLOW BREAKTHRU 4 — Reina del outdoor
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "ua-flow-breakthru-4",
    slug: "ua-flow-breakthru-4",
    marca: "Under Armour",
    modelo: "Flow Breakthru 4",
    generacion: 4,
    año_lanzamiento: 2022,
    genero: "women",
    tecnologia_clave: ["Horma 100% femenina (talón estrecho)", "Flow compound sole (sin goma)", "IntelliKnit upper", "Pebax shank"],
    sucesor_id: null,
    peso_real_g: 315,
    altura: "low",
    horma: "normal",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 8, amortiguacion: 6, respuesta: 8,
      soporte_lateral: 7, estabilidad: 7, peso_score: 9,
      durabilidad_outdoor: 2, ventilacion: 7,
    },
    categoria_principal: "traction-king",
    tags: ["mujer", "flow"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [45, 85],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "La apuesta seria de Under Armour por el baloncesto femenino puro: construida sobre una horma biométrica 100% femenina (talón ultra estrecho que evita el deslizamiento), sin versión masculina. Usa la suela Flow (sin goma, solo foam al suelo) — tracción de lija dentro y fuera, y de las más ligeras del mercado.",
    pros: [
      "Horma femenina real (talón estrecho, cero rozadura trasera)",
      "Tracción Flow imbatible en cualquier superficie",
      "Muy ligera (sin suela de goma)",
      "Agarre UA Flow excelente en pista cubierta",
    ],
    contras: [
      "Court feel diferente (inusual al principio)",
      "Amortiguación básica para juego muy físico",
      "Soporte de tobillo justo (corte bajo)",
    ],
    veredicto: "La mejor opción de una multinacional en horma 100% femenina: Flow de Curry en molde de mujer. Si eres jugadora y juegas dentro y fuera, es difícil de superar — y a su precio es una ganga.",
    imagen_principal: "/shoes/ua-flow-breakthru-4.webp",
    imagenes: [],
    fuentes: [],
    ultima_actualizacion: "2026-05-15",
    precio_msrp_eur: 100,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0CDC91PKD?tag=canchazapa-21", precio_actual: 62.76, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: re-verificado (agotado: #outOfStock)
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0CDC7STJC?tag=canchazapa-21", precio_actual: 72, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-03" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // UA FLOW BREAKTHRU 5 — La evolución del outdoor
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "ua-futr-x-elite",
    slug: "ua-futr-x-elite",
    marca: "Under Armour",
    modelo: "FUTR X Elite",
    generacion: 1,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: undefined,
    tecnologia_clave: ["UA Flow compound sole", "IntelliKnit upper", "Dual-density Flow foam", "TPU shank", "Internal heel counter"],
    predecesor_id: "ua-futr-x-4",
    sucesor_id: null,
    peso_real_g: 330,
    altura: "high",
    horma: "ancha",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "knit",
    puntuaciones: {
      traccion: 9, amortiguacion: 7, respuesta: 9,
      soporte_lateral: 8, estabilidad: 8, peso_score: 9,
      durabilidad_outdoor: 4, ventilacion: 8,
    },
    categoria_principal: "responsive",
    tags: ["flow", "indoor", "premium", "high-cut", "intelliknit", "soporte", "alero"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 100],
      estilos: ["explosivo", "equilibrado"],
      lesiones_compatibles: ["tobillos"],
    },
    no_recomendada_para: { posiciones: ["pivot"] },
    resumen: "La FUTR X Elite es la propuesta premium no-signature de Under Armour para 2024. La suela UA Flow sin pegamento ofrece tracción de élite en pistas limpias, mientras el upper IntelliKnit aporta transpirabilidad y adaptación al pie sin necesidad de rodaje. La placa TPU y el talón reforzado dan estabilidad seria para aleros y bases.",
    pros: [
      "Tracción Flow excepcional en pista cubierta limpia",
      "IntelliKnit ultraligero y transpirable, cero rodaje",
      "Soporte lateral sólido con base ancha + TPU shank",
      "Court feel directo y respuesta inmediata",
    ],
    contras: [
      "Flow acumula polvo rápido — no apto para exterior",
      "Forefoot ancho puede reducir reactividad en cambios bruscos",
      "Amortiguación firme, no ideal para jugadores muy pesados",
      "Precio elevado",
    ],
    veredicto: "Si juegas siempre en pista cubierta y quieres la mejor tracción UA disponible, la FUTR X Elite es tu zapatilla. IntelliKnit + Flow es la combinación más técnica de Under Armour en 2024. Para outdoor, coge la Breakthru 4.",
    imagen_principal: "/shoes/ua-futr-x-elite.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia" },
    ],
    ultima_actualizacion: "2026-05-29",
    precio_msrp_eur: 150,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/Under-Armour-Flow-Elite-multicolor/dp/B0CV98QB26?tag=canchazapa-21", precio_actual: 75.00, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-22" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 38. ADIDAS AE 1 — Debut de Anthony Edwards
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "adidas-ae-1",
    slug: "adidas-ae-1",
    marca: "Adidas",
    modelo: "AE 1",
    generacion: 1,
    sucesor_id: "adidas-ae-2",
    año_lanzamiento: 2023,
    genero: "unisex",
    signature_player: "Anthony Edwards",
    tecnologia_clave: ["Boost (Jetboost)", "Lightstrike", "spring plate de longitud completa"],
    peso_real_g: 448,
    altura: "mid",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 4,
      durabilidad_outdoor: 5,
      ventilacion: 9,
    },
    categoria_principal: "responsive",
    tags: ["signature", "guard", "descuento"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 90],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "El debut de Anthony Edwards en Adidas supera todas las expectativas. Boost (Jetboost) con Lightstrike da una de las mejores sensaciones de cushion responsivo del mercado, y la suela clava la tracción en pista limpia. Uno de los mejores zapatos para guards de los últimos años.",
    pros: [
      "Tracción de primer nivel",
      "Boost + Lightstrike muy responsivo",
      "Ventilación excelente",
      "Buen lateral containment para low-mid",
    ],
    contras: [
      "Horma algo estrecha en antepiè — probad talla antes",
      "Outdoor uso moderado",
      "Precio original alto aunque ahora baja",
    ],
    veredicto: "Para bases y escoltas que quieren lo mejor de Adidas en guards sin pagar el premium del lanzamiento. Uno de los mejores valores del mercado ahora mismo.",
    imagen_principal: "/shoes/adidas-ae-1.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/adidas-ae-1-review/" },
    ],
    ultima_actualizacion: "2026-05-29",
    oculto: true, // 15-dic: agotada en adidas.es
    precio_msrp_eur: 140,
    links_compra: [
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fzapatillas-de-baloncesto-adulto-anthony-edwards-1-low-blanco-y-negro%2F373647%2Fm9007177", precio_actual: 89.99, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "snipes_eu", url: "https://www.awin1.com/cread.php?awinmid=122628&awinaffid=2908587&ued=https%3A%2F%2Fwww.snipes.com%2Fes-es%2Fp%2Fadidas-originals-zapatilla-de-baloncesto-anthony-edwards-1-plata-41674", precio_actual: 70, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-31" }, // w17 18-sep: es otra variante (corte o segmento)
      { tienda: "adidas_es", url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Fzapatilla-anthony-edwards-1-low%2FJQ6133.html", precio_actual: 71.5, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: AGOTADA en la página de adidas.es
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0FJ4WKCND?tag=canchazapa-21", precio_actual: 58.99, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-08-06" },
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fadidas%2Fzapatillas-de-baloncesto-adidas-ae-1-low-trainers-amarillo-143701.html", precio_actual: 60.50, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-adidas-anthony-edwards-1-mid-preloved-purple.html", precio_actual: 84.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-21" }, // w24 21-sep: MID confirmado por titulo (SKU JI0424, MSRP 139,99 de la Mid; la Low es JQ6140/109,99)
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fadidas-zapatilla-baloncesto-anthony-edwards-1-ji0424-1001050639-p", precio_actual: 95.05, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-21" }, // w24: mismo JI0424; Forum lista la AE 1 LOW aparte (JQ6140). Su descripcion dice "Low" pero es copy-paste
    ],
  },
  {
    id: "adidas-ae-1-gs",
    slug: "adidas-ae-1-gs",
    marca: "Adidas",
    modelo: "AE 1 Low GS",
    generacion: 1,
    año_lanzamiento: 2024,
    genero: "gs",
    signature_player: "Anthony Edwards",
    tecnologia_clave: ["Lightstrike", "Refuerzo lateral"],
    predecesor_id: null,
    sucesor_id: "adidas-ae-2-gs",
    peso_real_g: 330,
    altura: "low",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 9,
      durabilidad_outdoor: 5,
      ventilacion: 9,
    },
    categoria_principal: "responsive",
    tags: ["signature", "junior"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [35, 65],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen:
      "Version junior (Grade School) low-top de la AE 1, la signature de Anthony Edwards. Misma base reactiva con Lightstrike y buen agarre, en un corte bajo y ligero pensado para guards junior que buscan rapidez y court feel. Una de las pocas signature NBA de verdad disponibles en talla nino a precio razonable.",
    pros: [
      "Signature NBA real en talla junior",
      "Low-top ligero y reactivo para guards",
      "Buena traccion en pista cubierta",
      "Precio razonable para una signature",
    ],
    contras: [
      "Corte bajo: menos sujecion de tobillo",
      "Durabilidad outdoor moderada",
      "Tallaje GS: hasta EU 40 aprox.",
    ],
    veredicto:
      "Para el junior base o escolta que quiere una signature de verdad sin pagar precio de adulto, la AE 1 Low GS es de las mejores opciones. Si necesita mas sujecion de tobillo, mira una mid.",
    imagen_principal: "/shoes/adidas-ae-1-gs.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-12",
    oculto: true, // 8-nov: menos de 4 tallas en su única afiliada
    precio_msrp_eur: 65,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA52455477%2F", precio_actual: 89.99, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-29" }, // ECI 16-sep: 404
      { tienda: "adidas_es", url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Fzapatilla-anthony-edwards-1-low-basketball-para-nino%2FJS1773.html", precio_actual: 63, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=adidas+ae+1+low+nino+baloncesto&tag=canchazapa-21", precio_actual: 70, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-11" },
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-adidas-anthony-edwards-1-low-grey-junior.html", precio_actual: 64.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-21" }, // w24 21-sep: Low + Junior, que es justo el segmento de esta ficha
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 39. NEW BALANCE TWO WXY V4 — El fiable de NB
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nb-two-wxy-v4",
    slug: "nb-two-wxy-v4",
    marca: "New Balance",
    modelo: "Two WXY v4",
    generacion: 4,
    año_lanzamiento: 2023,
    genero: "unisex",
    tecnologia_clave: ["FuelCell foam", "TPU shank"],
    peso_real_g: 371,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 8,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 7,
      durabilidad_outdoor: 8,
      ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["balanced", "fuelcell", "all-around"],
    ideal_para: {
      posiciones: ["alero", "escolta", "base"],
      peso_jugador_kg: [70, 95],
      estilos: ["equilibrado", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"] },
    resumen: "New Balance consolida su línea de baloncesto con el Two WXY v4. FuelCell foam bien balanceado, tracción sólida y un ajuste cómodo para partidas largas. La opción NB para quien no quiere firma de un jugador específico.",
    pros: [
      "FuelCell da buena relación cushion/respuesta",
      "Tracción consistente en pista indoor",
      "Cómodo para sesiones largas",
      "Precio accesible",
    ],
    contras: [
      "No destaca en ningún aspecto de forma especial",
      "Cushion algo corto para jugadores >100kg",
      "Outdoor limitado",
    ],
    veredicto: "El Toyota Camry del baloncesto: fiable, consistente, sin sorpresas. Para aleros y escoltas equilibrados que quieren una NB que simplemente funcione.",
    imagen_principal: "/shoes/nb-two-wxy-v4.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/new-balance-two-wxy-v4/" },
    ],
    ultima_actualizacion: "2026-05-29",
    precio_msrp_eur: 130, // tarifa europea (sneakerjagers, BB2WYGS4). Antes 95 sin fuente
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=new+balance+two+wxy+v4+baloncesto&tag=canchazapa-21", precio_actual: 72, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-new-balance-two-wxy-v4-lemon-zest.html", precio_actual: 84.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-08" }, // 8-nov: Lemon Zest, 3 tallas; la Acero solo tenía 1 y ningún color llega a 4
    ],
  },
  // NEW BALANCE HESI LOW V2 (BBHSLAT2): nota de HoopsGeek, peso y drop de laboratorio de RunRepeat
  {
    id: "nb-hesi-low-v2",
    slug: "nb-hesi-low-v2",
    marca: "New Balance",
    modelo: "Hesi Low V2",
    generacion: 2,
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["FuelCell de longitud completa", "Shank en el mediopié", "Contrafuerte moldeado", "Suela multidireccional"],
    predecesor_id: null,
    sucesor_id: null,

    peso_real_g: 383, // laboratorio de RunRepeat (13.5 oz)
    altura: "low",
    horma: "estrecha", // RunRepeat la mide estrecha; HoopsGeek, de estrecha a normal
    drop_mm: 10, // laboratorio de RunRepeat
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 9,
      amortiguacion: 8,
      respuesta: 7,
      soporte_lateral: 7,
      estabilidad: 8,
      peso_score: 7,
      durabilidad_outdoor: 4,
      ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["low-top", "new-balance", "versatil"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 95],
      estilos: ["equilibrado", "tirador"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
    },

    resumen:
      "La Hesi Low V2 combina una mediasuela FuelCell de longitud completa con una suela multidireccional de mucho agarre en pista limpia. Es blanda y protectora, con una sujeción firme en el talón, aunque el upper de malla limita algo la sujeción lateral.",
    pros: [
      "Agarre muy alto en pista limpia, también con algo de polvo",
      "FuelCell blando y protector, con más rebote que la primera versión",
      "Talón bien sujeto y buena estabilidad a la torsión",
    ],
    contras: [
      "Horma tirando a estrecha: con pie ancho, conviene probarla o subir media talla",
      "El upper blando limita la sujeción lateral y puede retener humedad",
      "Mejor en interior que en la calle",
    ],
    veredicto:
      "Una low versátil para quien prioriza el agarre y una pisada blanda, siempre que su pie no sea ancho. Para jugar sobre todo en interior.",

    imagen_principal: "/shoes/nb-hesi-low-v2.webp",
    imagenes: [],

    fuentes: [{ tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/new-balance-hesi-low-v2/" }],
    ultima_actualizacion: "2026-11-03",

    precio_msrp_eur: 120, // tachado de Atmósfera Sport (HoopsGeek: 109,99 $)
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-new-balance-hesi-low-v2-blue-oasis.html", precio_actual: 99.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-03" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 40. JORDAN LUKA 2 — Signature versátil de Luka
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "jordan-luka-2",
    slug: "jordan-luka-2",
    marca: "Jordan",
    modelo: "Luka 2",
    generacion: 2,
    sucesor_id: "jordan-luka-3",
    año_lanzamiento: 2022,
    genero: "unisex",
    signature_player: "Luka Doncic",
    tecnologia_clave: ["Full-length Formula 23 foam", "IsoPlate foot frame", "Cushlon 3.0 medial wedge"],
    peso_real_g: 411,
    altura: "low",
    horma: "normal",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 8, amortiguacion: 7, respuesta: 6,
      soporte_lateral: 7, estabilidad: 7, peso_score: 6,
      durabilidad_outdoor: 5, ventilacion: 6,
    },
    categoria_principal: "balanced",
    tags: ["signature", "versatile", "tirador", "descuento", "clasico"],
    ideal_para: {
      posiciones: ["alero", "escolta", "ala-pivot"],
      peso_jugador_kg: [75, 100],
      estilos: ["tirador", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["explosivo"] },
    resumen: "La segunda entrega de Luka ofrece espuma Formula 23 de largo completo con IsoPlate para un cushion cómodo y responsivo. Pensada para jugadores versátiles que necesitan confort en ataque y estabilidad en defensa.",
    pros: [
      "Buena combinación cushion/respuesta",
      "Versatil para distintas posiciones",
      "Tracción herringbone fiable",
      "Precio actual muy atractivo",
    ],
    contras: [
      "Algo pesada para el nivel de respuesta",
      "Outdoor limitado",
      "Indoor only recomendado",
    ],
    veredicto: "Para el jugador versátil que quiere un Jordan signature con cushion real a un precio razonable. La Luka 5 es superior pero la Luka 2 suele encontrarse más barata.",
    imagen_principal: "/shoes/jordan-luka-2.webp",
    imagenes: [],
    fuentes: [],
    ultima_actualizacion: "2026-05-15",
    precio_msrp_eur: 125,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0CTW4SKM8?tag=canchazapa-21", precio_actual: 129.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 41. NIKE PG 6 — Court feel para guards
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-pg-6",
    slug: "nike-pg-6",
    marca: "Nike",
    modelo: "PG 6",
    generacion: 6,
    año_lanzamiento: 2022,
    genero: "unisex",
    signature_player: "Paul George",
    tecnologia_clave: ["React foam full-length"],
    peso_real_g: 330,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 8,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 9,
      durabilidad_outdoor: 2,
      ventilacion: 8,
    },
    categoria_principal: "responsive",
    tags: ["signature", "guard", "low-top", "court-feel", "descuento"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [65, 90],
      estilos: ["explosivo", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot", "ala-pivot"], estilos: ["potente"] },
    resumen: "La PG 6 es para los guards que valoran el court feel por encima de todo. Tracción herringbone de primer nivel, React de largo completo para respuesta y low-top para máxima agilidad. Una de las mejores opciones para bases explosivos a precio de saldo.",
    pros: [
      "Tracción herringbone sobresaliente",
      "Court feel excelente en low-top",
      "Muy ligera y ágil",
      "React de largo completo bien balanceado",
    ],
    contras: [
      "Low-top: no recomendada con historial de tobillos",
      "Cushion básico para jugadores pesados",
      "Indoor principalmente",
    ],
    veredicto: "Para bases y escoltas que priorizan velocidad y court feel. Por lo que cuesta, pocas zapatillas ofrecen mejor tracción que la PG 6.",
    imagen_principal: "/shoes/nike-pg-6.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-pg-6-review/" },
    ],
    ultima_actualizacion: "2026-05-29",
    oculto: true,
    precio_msrp_eur: 110,
    links_compra: [
      { tienda: "nike_es", url: "https://www.nike.com/es/w?q=pg+6&vst=pg+6", precio_actual: 65, disponible: false, tiene_afiliado: false, ultima_verificacion: "2026-09-06" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 42. NIKE GT JUMP 2 — Pensada para pívots
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-gt-jump-2",
    slug: "nike-gt-jump-2",
    marca: "Nike",
    modelo: "Air Zoom G.T. Jump 2",
    generacion: 2,
    año_lanzamiento: 2023,
    genero: "unisex",
    tecnologia_clave: ["Zoom Air units en el antepié (dos)", "Zoom Air strobel", "React foam en el talón", "Jump Frame"],
    peso_real_g: 442,
    altura: "mid",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9,
      amortiguacion: 9,
      respuesta: 9,
      soporte_lateral: 9,
      estabilidad: 9,
      peso_score: 4,
      durabilidad_outdoor: 3,
      ventilacion: 10,
    },
    categoria_principal: "cushion-focused",
    tags: ["big-men", "zoom", "mid-top", "descuento"],
    ideal_para: {
      posiciones: ["pivot", "ala-pivot"],
      peso_jugador_kg: [85, 130],
      estilos: ["potente", "equilibrado"],
      lesiones_compatibles: ["rodillas", "tobillos"],
    },
    no_recomendada_para: { posiciones: ["base", "escolta"], estilos: ["explosivo"] },
    resumen: "Diseñada específicamente para pívots y grandes que saltan. Zoom Air en el antepié (dos unidades) más strobel y espuma React en el talón dan cushion de impacto real, y el corte mid sujeta bien el tobillo.",
    pros: [
      "Doble Zoom Air en el antepié para máxima absorción de impactos",
      "Corte mid con buen soporte de tobillo",
      "Tracción herringbone superior",
      "Talón seguro y sujeción ajustable",
    ],
    contras: [
      "Muy pesada, no para guards",
      "Indoor only (suela fina)",
      "Precio todavía algo alto",
    ],
    veredicto: "El zapato de Nike pensado desde cero para el juego interior. Si eres pívot, saltas mucho y tienes historial de rodillas o tobillos, la GT Jump 2 ofrece la mejor protección del mercado Nike ahora mismo.",
    imagen_principal: "/shoes/nike-gt-jump-2.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-gt-jump-2/" },
    ],
    ultima_actualizacion: "2026-05-29",
    precio_msrp_eur: 220, // tarifa europea (sneakerjagers, DJ9431-002 y 2 colorways más). Antes 150 sin fuente
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0D2641PYR?tag=canchazapa-21", precio_actual: 402.63, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // 22-oct: una sola oferta, a 402,63 (reventa)
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 43. NIKE LEBRON 23 — Tope de gama cushion 2025
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-lebron-23",
    slug: "nike-lebron-23",
    marca: "Nike",
    modelo: "LeBron 23",
    generacion: 23,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "LeBron James",
    tecnologia_clave: ["ZoomX foam", "Cushlon", "Carbon fiber plate"],
    predecesor_id: "nike-gt-jump-1",
    sucesor_id: "nike-lebron-24",

    peso_real_g: 439, // RunRepeat, laboratorio (2-nov-2026)
    altura: "low",
    horma: "ancha",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",

    puntuaciones: {
      traccion: 8,
      amortiguacion: 10,
      respuesta: 6,
      soporte_lateral: 9,
      estabilidad: 9,
      peso_score: 4,
      durabilidad_outdoor: 5,
      ventilacion: 5,
    },
    categoria_principal: "cushion-focused",
    tags: ["trending","signature", "tope-de-gama", "cushion", "moderna", "big-men"],

    ideal_para: {
      posiciones: ["pivot", "ala-pivot"],
      peso_jugador_kg: [85, 130],
      estilos: ["potente", "equilibrado"],
      lesiones_compatibles: ["rodillas", "fascia"],
    },
    no_recomendada_para: {
      posiciones: ["base", "escolta"],
      estilos: ["explosivo"],
    },

    resumen:
      "El LeBron 23 lleva el cushion a otro nivel con ZoomX + placa de carbono. La combinación entrega 72% de retorno de energía en antepié — el mayor registrado en un zapato de baloncesto Nike. Para jugadores grandes que quieren la máxima protección del mercado en 2025.",
    pros: [
      "Amortiguación líder absoluta del mercado en 2025",
      "ZoomX devuelve energía como ningún otro",
      "Soporte lateral excelente pese a ser low-top",
      "Placa de carbono añade propulsión real",
    ],
    contras: [
      "Entre las más pesadas del catálogo moderno",
      "Court feel prácticamente nulo",
      "Precio premium muy elevado",
      "No apta para juego rápido",
    ],
    veredicto:
      "Si eres pívot, pesas más de 90kg y el presupuesto no es problema, el LeBron 23 es el techo tecnológico del mercado. Si buscas velocidad, ni lo mires.",

    imagen_principal: "/shoes/nike-lebron-23.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-lebron-23-performance-review/" },
    ],
    ultima_actualizacion: "2026-05-15",
    precio_msrp_eur: 200, // tarifa europea (sneakerjagers, IH1513-002 y 15 colorways más). Antes 220 sin fuente
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA56003509%2F", precio_actual: 139.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-29" },
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/nike/lebron-23-grand-opening-white-metallic-gold-university-red-black", precio_actual: 119.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" },
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012098378688.html", precio_actual: 152.69, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // 22-oct: tienda genérica, SIN sello Marcas+ (Nike suelto en AliExpress = posible réplica; regla del proyecto)
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fnike-lebron-xxiii-shut-up-and-dribble%2F6c6d08b5-4aff-4800-9127-4913c3006964%2Fc4", precio_actual: 161.09, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-24" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=nike+lebron+23+basketball&tag=canchazapa-21", precio_actual: 210, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 44. NIKE JA 3 — Guard explosivo 2025
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-ja-3",
    slug: "nike-ja-3",
    marca: "Nike",
    modelo: "Ja 3",
    generacion: 3,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Ja Morant",
    tecnologia_clave: ["Caged ZoomX foam", "Herringbone traction"],
    predecesor_id: "nike-ja-2",
    sucesor_id: "nike-ja-4",

    peso_real_g: 379,
    altura: "low",
    horma: "estrecha",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 10,
      amortiguacion: 8,
      respuesta: 10,
      soporte_lateral: 8,
      estabilidad: 7,
      peso_score: 7,
      durabilidad_outdoor: 6,
      ventilacion: 9,
    },
    categoria_principal: "responsive",
    tags: ["trending", "signature", "guard", "explosivo", "moderna"],

    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 88],
      estilos: ["explosivo", "tirador"],
    },
    no_recomendada_para: {
      posiciones: ["pivot", "ala-pivot"],
      estilos: ["potente"],
    },

    resumen:
      "El primer zapato de Ja diseñado completamente desde cero. Más reactivo que el Ja 2, aunque algo más pesado (379 g frente a 336 g), con tracción herringbone brutalmente agresiva y una entresuela de ZoomX enjaulada. El zapato de los guards explosivos de 2025.",
    pros: [
      "Tracción herringbone entre las mejores del año",
      "Peso medio (379 g) para su nivel de tech",
      "ZoomX muy reactivo",
      "Ventilación superior",
    ],
    contras: [
      "Estabilidad lateral justa para jugadores anchos",
      "Cushion básico para >90kg",
      "Reviews mixtas en durabilidad del upper",
      "Indoor principalmente",
    ],
    veredicto:
      "Para bases explosivos que quieren el zapato más reactivo del mercado Nike en 2025. Si el Ja 2 te gustaba, el 3 es una evolución real.",

    imagen_principal: "/shoes/nike-ja-3.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-ja-3-performance-review/" },
    ],
    ultima_actualizacion: "2026-05-15",
    precio_msrp_eur: 135,
    links_compra: [
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/nike/ja-3-scratch-3.0-turbo-green-university-red-black-white", precio_actual: 104.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=nike+ja+3+basketball&tag=canchazapa-21", precio_actual: 130, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
      { tienda: "nike_es", url: "https://www.nike.com/es/w?q=ja+3&vst=ja+3", precio_actual: 135, disponible: false, tiene_afiliado: false, ultima_verificacion: "2026-05-15" }, // 22-sep: Nike ES ya no stockea la Ja 3: la busqueda solo devuelve "Ja 3 By You" y la Ja 4, y su ficha IU6793-800 da 404. Le queda Basketball Emotion.
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 45. ADIDAS AE 2 — Mejor guard Adidas 2025
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "adidas-ae-2",
    slug: "adidas-ae-2",
    marca: "Adidas",
    modelo: "AE 2",
    generacion: 2,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Anthony Edwards",
    tecnologia_clave: ["Light BOOST", "Lightstrike", "Propulsion Plate de mediopié", "shank de plástico"],
    predecesor_id: "adidas-ae-1",
    sucesor_id: "adidas-ae-3",

    peso_real_g: 428,
    altura: "low",
    horma: "normal",
    drop_mm: 7,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 10,
      amortiguacion: 9,
      respuesta: 10,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 5,
      durabilidad_outdoor: 2,
      ventilacion: 9,
    },
    categoria_principal: "responsive",
    tags: ["signature", "guard", "moderna", "top-guard-2025"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 92],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },

    resumen:
      "El AE 2 mejora al AE 1 en todo lo que importa: más ligero, mejor ajuste en antepié y Light BOOST con propulsion plate que devuelve más energía. Sin el 'sophomore slump' típico — uno de los mejores zapatos para guards del año.",
    pros: [
      "Algo más ligero que el AE 1",
      "Tracción imbatible",
      "Light BOOST más responsivo en el antepié",
      "Ventilación mejorada",
    ],
    contras: [
      "Horma algo estrecha en el antepié — probar talla",
      "Para indoor principalmente",
      "Precio en zona alta",
    ],
    veredicto:
      "El mejor zapato para guards de Adidas en 2025. Si ya te gustó el AE 1, el 2 es estrictamente mejor. Una de las mejores opciones explosivas del mercado ahora mismo.",

    imagen_principal: "/shoes/adidas-ae-2.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/adidas-anthony-edwards-2-performance-review/" },
    ],
    ultima_actualizacion: "2026-05-15",
    precio_msrp_eur: 130, // 21-oct: «Precio original» en adidas.es
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA55591290%2F", precio_actual: 90.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-29" },
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fadidas-zapatilla-baloncesto-anthony-edwards-2-kj4228-1001075419-p", precio_actual: 83.84, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-08" },
      { tienda: "adidas_es", url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Fzapatilla-anthony-edwards-2%2FJS3508.html", precio_actual: 65, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: AGOTADA en la página de adidas.es
      { tienda: "amazon_es", url: "https://www.amazon.es/adidas-Anthony-EDWARDS-OOT82-Zapatillas/dp/B0FRMZ5MMH?tag=canchazapa-21", precio_actual: 130, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" },
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fadidas%2Fzapatillas-de-baloncesto-adidas-anthony-edwards-2-rosa-negro-rojo-162864.html", precio_actual: 91, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },
  {
    id: "adidas-believe-that-1",
    slug: "adidas-believe-that-1",
    marca: "Adidas",
    modelo: "Believe That 1",
    generacion: 1,
    año_lanzamiento: 2025,
    genero: "unisex",
    tecnologia_clave: ["Dreamstrike", "Herringbone multidireccional"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 388, // RunRepeat, laboratorio (2-nov-2026)
    altura: "low",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9, amortiguacion: 7, respuesta: 8,
      soporte_lateral: 9, estabilidad: 9, peso_score: 6,
      durabilidad_outdoor: 8, ventilacion: 8,
    },
    categoria_principal: "traction-king",
    tags: ["equipo", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero", "ala-pivot"],
      peso_jugador_kg: [65, 100],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen:
      "La Believe That 1 es la zapa de equipo de adidas y una sorpresa de relacion calidad-precio. Segun WearTesters, su traccion es de lo mejor del mercado: herringbone tipo cuchilla que agarra brutal en interior Y exterior, y que sube por el lateral para los cambios de direccion. Soporte y estabilidad excelentes (suela ancha y plana). Cushion Dreamstrike ligero pero con proteccion de impacto solo media. Sin firma de jugador y a un precio contenido.",
    pros: [
      "Traccion de elite, indoor y outdoor (lo mejor de la zapa)",
      "Soporte y estabilidad lateral excelentes",
      "Ligera y con transicion talon-punta suave (Dreamstrike)",
      "Relacion calidad-precio sobresaliente",
    ],
    contras: [
      "Proteccion de impacto solo media (no para pesos altos)",
      "Sin firma ni tecnologia premium de cushion",
      "Estetica sobria",
    ],
    veredicto:
      "Una de las mejores compras calidad-precio de adidas: traccion y soporte de gama alta a un precio contenido. Ideal para guards y aleros que priorizan agarre y estabilidad. Si necesitas maxima proteccion de impacto (pivot pesado), busca mas cushion.",
    imagen_principal: "/shoes/adidas-believe-that-1.webp",
    imagenes: [],
    fuentes: [{ tipo: "weartesters", url: "https://weartesters.com/adidas-believe-that-1-performance-review/" }],
    ultima_actualizacion: "2026-06-12",
    precio_msrp_eur: 100,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/adidas-Unisex-ni%C3%B1os-Believe-Shoes/dp/B0FHJ82GVC/ref=sr_1_1?tag=canchazapa-21", precio_actual: 49.55, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-13" },
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA55591075%2F", precio_actual: 69.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-29" },
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fadidas-zapatilla-baloncesto-believe-that-1-jq9475-1001111484-p", precio_actual: 69.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fadidas%2Fzapatillas-de-baloncesto-adidas-believe-that-1-negro-naraci-supcol-176218.html", precio_actual: 75, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "adidas_es", url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Fzapatilla-believe-that-1%2FJQ9475.html", precio_actual: 100, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: 13 tallas en la página
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=adidas+believe+that+1+baloncesto&tag=canchazapa-21", precio_actual: 100, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
    ],
  },

  // ADIDAS BELIEVE THAT 1 GS — versión junior, tracción y soporte top
  {
    id: "adidas-believe-that-1-gs",
    slug: "adidas-believe-that-1-gs",
    marca: "Adidas",
    modelo: "Believe That 1 GS",
    generacion: 1,
    año_lanzamiento: 2025,
    genero: "gs",
    tecnologia_clave: ["Dreamstrike", "Herringbone multidireccional"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 340,
    altura: "low",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9, amortiguacion: 7, respuesta: 8,
      soporte_lateral: 9, estabilidad: 9, peso_score: 8,
      durabilidad_outdoor: 8, ventilacion: 8,
    },
    categoria_principal: "traction-king",
    tags: ["junior", "traction", "budget"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [35, 65],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen:
      "Versión junior (Grade School) de la Believe That 1, una de las mejores compras calidad-precio de adidas, en tallaje niño. Tracción herringbone de élite y soporte de gama alta con buena durabilidad outdoor: rendimiento serio por poco dinero.",
    pros: [
      "Tracción y soporte de gama superior",
      "Aguanta bien el outdoor",
      "Estabilidad excelente para guards junior",
      "Gran relación calidad-precio",
    ],
    contras: [
      "Cushion algo firme (Dreamstrike)",
      "Tallaje GS: hasta EU 40 aprox.",
      "No es la más reactiva",
    ],
    veredicto:
      "Para el junior que prioriza agarre y estabilidad sin gastar de más: rendimiento de gama alta a precio budget. Una compra muy inteligente para pista cubierta y exterior.",
    imagen_principal: "/shoes/adidas-believe-that-1.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-12",
    precio_msrp_eur: 80,
    links_compra: [
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fzapatillas-de-baloncesto-adidas-believe-that-1-j-azul-infantil-178002.html", precio_actual: 75, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA55591032-naranja-pr-zapatillas-de-baloncesto-de-ninos-believe-that-1-j-adidas%2F", precio_actual: 52.49, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: Believe That 1 J, tallas 35,5 a 38 2/3
    ],
  },

  {
    id: "kipsta-canaveral-900",
    slug: "kipsta-canaveral-900",
    marca: "Kipsta",
    modelo: "Canaveral 900 (Sarr Edition)",
    generacion: 900,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Alex Sarr",
    tecnologia_clave: ["V-FOAM", "Placa de nylon", "Outsole CPU", "Interior SCF"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 400,
    altura: "mid",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 8, amortiguacion: 8, respuesta: 8,
      soporte_lateral: 8, estabilidad: 8, peso_score: 6,
      durabilidad_outdoor: 7, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["signature", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero", "ala-pivot"],
      peso_jugador_kg: [65, 100],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen:
      "La Kipsta Canaveral 900 es la flagship de baloncesto de Decathlon, co-desarrollada con Alex Sarr (numero 2 del draft NBA 2024). Media cana con espuma V-FOAM (absorbe impacto y devuelve energia), placa de nylon que evita la deformacion de la suela y outsole CPU para arranques agiles. Una sorpresa calidad-precio: zapa tecnica de verdad a un precio contenido.",
    pros: [
      "Excelente relacion calidad-precio (signature NBA a un precio contenido)",
      "Cushion V-FOAM equilibrado (impacto + bounce)",
      "Placa de nylon para respuesta y estabilidad",
      "Disponibilidad y devoluciones faciles en Decathlon",
    ],
    contras: [
      "Marca propia (menos reventa/estatus que una Nike/adidas)",
      "Outdoor moderado",
      "Specs de peso no oficiales (estimadas)",
    ],
    veredicto:
      "Si buscas una zapa tecnica de baloncesto sin pagar precio de marca grande, la Canaveral 900 es de las mejores compras calidad-precio del mercado. Polivalente y bien valorada (4.7/5 con 162 resenas).",
    imagen_principal: "/shoes/kipsta-canaveral-900.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-12",
    precio_msrp_eur: 90,
    links_compra: [
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fzapatillas-de-baloncesto-de-media-cana-edicion-sarr-hombre-mujer-canaveral-900-rosa%2F348025%2Fc24m8826694", precio_actual: 89.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },
  {
    id: "decathlon-tarmak-se500-mid",
    slug: "decathlon-tarmak-se500-mid",
    marca: "Decathlon Tarmak",
    modelo: "SE500 Mid",
    generacion: 500,
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["Mesh aireado", "Caña media", "Suela herringbone"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 420,
    altura: "mid",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 7, amortiguacion: 7, respuesta: 6,
      soporte_lateral: 8, estabilidad: 8, peso_score: 5,
      durabilidad_outdoor: 7, ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["budget", "equipo", "moderna"],
    ideal_para: {
      posiciones: ["alero", "ala-pivot", "pivot"],
      peso_jugador_kg: [65, 105],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: ["explosivo"] },
    resumen:
      "La SE500 Mid es la zapatilla de baloncesto best-seller de Decathlon (Tarmak): mas de 1000 resenas con 4.6/5. Media cana con mesh aireado que sujeta el pie para el salto y la verticalidad, a un precio de iniciacion. No es una zapa de competicion puntera, pero para empezar, jugar recreativo o entrenar es una de las mejores compras para empezar.",
    pros: [
      "Best-seller con 1000+ resenas (4.6/5)",
      "Sujecion de tobillo solida (media cana)",
      "Mesh muy transpirable",
      "Precio de iniciacion imbatible",
    ],
    contras: [
      "Pesada y poco reactiva para guards rapidos",
      "Cushion basico, sin espuma premium",
      "No para juego de alto nivel/competicion",
    ],
    veredicto:
      "Para iniciacion, juego recreativo o entrenamiento, la SE500 Mid es la mejor relacion calidad-precio de Decathlon. Si buscas rendimiento de competicion o reactividad, sube a la Canaveral 900 o a una signature.",
    imagen_principal: "/shoes/decathlon-tarmak-se500-mid.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-12",
    oculto: true,
    precio_msrp_eur: 80,
    links_compra: [
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fzapatillas-de-baloncesto-adulto-se500-mid-blancas%2F326014%2Fc4c238m8589115", precio_actual: 79.99, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-12" }, // Decathlon 16-sep: redirige al outlet (ficha retirada)
    ],
  },
  {
    id: "adidas-ae-2-gs",
    slug: "adidas-ae-2-gs",
    marca: "Adidas",
    modelo: "AE 2 GS",
    generacion: 2,
    año_lanzamiento: 2025,
    genero: "gs",
    signature_player: "Anthony Edwards",
    tecnologia_clave: ["Light BOOST", "Lightstrike", "Propulsion Plate de mediopié", "shank de plástico"],
    predecesor_id: "adidas-ae-1-gs",
    sucesor_id: null,
    peso_real_g: 330,
    altura: "low",
    horma: "normal",
    drop_mm: 7,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 10,
      amortiguacion: 9,
      respuesta: 10,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 9,
      durabilidad_outdoor: 2,
      ventilacion: 9,
    },
    categoria_principal: "responsive",
    tags: ["signature", "junior"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [35, 65],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen:
      "Version junior (Grade School) de la AE 2, la esperada continuacion de la signature de Anthony Edwards y una de las zapas mas buscadas. Misma estetica futurista y la misma base reactiva (Light BOOST con Lightstrike, misma suela) que la adulta, en tallaje nino. La signature trending por excelencia para el junior federado.",
    pros: [
      "Signature NBA top en talla junior",
      "Reactiva y con traccion excelente",
      "Estetica futurista muy demandada",
      "Mismo agarre y sujeción que la adulta",
    ],
    contras: [
      "Tallaje GS: hasta EU 40 aprox.",
      "Precio algo mayor que una junior de iniciacion",
      "Horma ajustada: probar talla",
    ],
    veredicto:
      "Si tu junior quiere LA signature del momento y juega en serio, la AE 2 GS es la mejor opcion: rendimiento real de adulto en tallaje nino. La mas aspiracional del segmento.",
    imagen_principal: "/shoes/adidas-ae-2-gs.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-12",
    precio_msrp_eur: 100, // 21-oct: «Precio original» en adidas.es
    links_compra: [
      { tienda: "adidas_es", url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Fzapatilla-ninos-anthony-edwards-2%2FJR9377.html", precio_actual: 70, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: la ficha ya no existe en adidas.es
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=adidas+ae+2+nino+baloncesto&tag=canchazapa-21", precio_actual: 75, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-11" },
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-adidas-anthony-edwards-2-vday-junior.html", precio_actual: 99.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: VDay Junior, tallas 35,5 / 36 / 39 1/3
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA55590837-blanco-pr-zapatillas-de-baloncesto-de-ninos-anthony-edwards-2-j-adidas%2F", precio_actual: 69.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: AE 2 J, tallas 35,5 a 38 2/3
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fadidas%2Fzapatillas-de-baloncesto-adidas-anthony-edwards-2-infantil-negro-negro-tios-160539.html", precio_actual: 65, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: 5 tallas (35,5 a 40)
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 46. PUMA MB.05 — Nitrofoam SQD, línea LaMelo
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "puma-mb05",
    slug: "puma-mb05",
    marca: "Puma",
    modelo: "MB.05",
    generacion: 5,
    sucesor_id: "puma-mb-06",
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "LaMelo Ball",
    tecnologia_clave: ["Nitrofoam", "Engineered mesh upper"],

    peso_real_g: 418,
    altura: "low",
    horma: "normal",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 9,
      amortiguacion: 9,
      respuesta: 9,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 5,
      durabilidad_outdoor: 6,
      ventilacion: 9,
    },
    categoria_principal: "responsive",
    tags: ["signature", "guard", "nitrofoam", "moderna"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 88],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },

    resumen:
      "La quinta entrega de LaMelo monta Nitrofoam con un upper de mesh engineered inspirado en el número 1 de LaMelo. La más responsiva de la línea MB hasta la fecha.",
    pros: [
      "Nitrofoam con foco en el antepié",
      "Muy buena ventilación y respuesta",
      "Upper engineered transpirable",
      "Diseño atrevido característico de LaMelo",
    ],
    contras: [
      "Outdoor no recomendado",
      "Sin placa, algo menos explosiva que la All-Pro Nitro",
      "Soporte tobillo justo",
    ],
    veredicto:
      "Para fans de la línea MB o guards que quieren la última tecnología Nitrofoam Puma. Una evolución sólida que compite con la Ja 3 y la AE 2 en el segmento guard reactivo.",

    imagen_principal: "/shoes/puma-mb05.webp",
    imagenes: [],

    fuentes: [
      { tipo: "evaluacion-propia" },
    ],
    ultima_actualizacion: "2026-05-15",
    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0H1J3WM96?tag=canchazapa-21", precio_actual: 74.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-puma-mb05-metallic.html", precio_actual: 94.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },

  // PUMA MB.05 GS — versión junior de la signature de LaMelo
  {
    id: "puma-mb05-gs",
    slug: "puma-mb05-gs",
    marca: "Puma",
    modelo: "MB.05 GS",
    generacion: 5,
    año_lanzamiento: 2025,
    genero: "gs",
    signature_player: "LaMelo Ball",
    tecnologia_clave: ["Nitrofoam", "Engineered mesh upper"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 360,
    altura: "low", // s52 21-sep: la MB.05 adulta esta en low y la GS es el mismo modelo en tallaje junior. Estaban descuadradas entre si
    horma: "normal",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9, amortiguacion: 9, respuesta: 9,
      soporte_lateral: 8, estabilidad: 8, peso_score: 8,
      durabilidad_outdoor: 6, ventilacion: 9,
    },
    categoria_principal: "responsive",
    tags: ["signature", "guard", "junior", "ligera"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [35, 65],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen:
      "Versión junior (Grade School) de la MB.05 de LaMelo Ball, con el mismo Nitrofoam y upper de mesh del modelo adulto en tallaje niño. La signature MB más ligera y divertida, ahora para el junior que quiere el estilo LaMelo de verdad.",
    pros: [
      "Mismo Nitrofoam que la adulta",
      "Muy ligera y reactiva para guards junior",
      "Estética llamativa LaMelo",
      "Signature real a precio junior",
    ],
    contras: [
      "Durabilidad outdoor limitada",
      "Tallaje GS: hasta EU 40 aprox.",
      "Tracción sufre en pista con polvo",
    ],
    veredicto:
      "Para el junior base o escolta que quiere la signature de LaMelo con rendimiento real: ligera, reactiva y con flow. Para exterior intensivo, mira algo más resistente.",
    imagen_principal: "/shoes/puma-mb05-gs.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-12",
    precio_msrp_eur: 100,
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-puma-mb05-low-fluorish-junior.html", precio_actual: 99.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/puma/mb.05-lo-flourish-nino-fluro-green-pes-fluro-yellow-pes", precio_actual: 104.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" },
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-puma-mb-05-mist-junior.html", precio_actual: 89.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: Mist Junior, 5 tallas
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 47. CONVERSE SHAI 001 — Debut SGA, sorpresa del año
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "converse-shai-001",
    slug: "converse-shai-001",
    marca: "Converse",
    modelo: "SHAI 001",
    generacion: 1,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Shai Gilgeous-Alexander",
    tecnologia_clave: ["Espuma de longitud completa (Phylon/EVA)", "Zoom Air en antepié", "placa de torsión pequeña", "tracción de puntos (dot-style)", "shroud de neopreno"],

    peso_real_g: 414,
    altura: "low",
    horma: "normal",
    drop_mm: 7,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",

    puntuaciones: {
      traccion: 9,
      amortiguacion: 7,
      respuesta: 9,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 5,
      durabilidad_outdoor: 6,
      ventilacion: 8,
    },
    categoria_principal: "responsive",
    tags: ["signature", "guard", "moderna", "estilo", "converse"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 92],
      estilos: ["equilibrado", "tirador", "explosivo"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },

    resumen:
      "Converse volvió a la élite del rendimiento con el debut de SGA. La SHAI 001 mezcla un diseño limpio y minimal con espuma de perfil bajo, Zoom Air en el antepié y tracción de patrón de puntos. La sorpresa más agradable de 2025 — demostró que Converse puede competir en performance.",
    pros: [
      "Diseño más limpio y versátil del año",
      "Espuma de perfil bajo con Zoom Air en el antepié",
      "Tracción de patrón de puntos muy buena en pista limpia",
      "Válida tanto para jugar como para vestir",
    ],
    contras: [
      "Cushion de perfil bajo: Zoom Air pequeño en el antepié",
      "Cushion básico para jugadores pesados",
      "Sin historial de durabilidad largo en Converse performance",
    ],
    veredicto:
      "Para el jugador que quiere un zapato de performance con estilo diferente. La SHAI 001 no bate a la AE 2 o Ja 3 en tech puro, pero ofrece un equilibrio único de rendimiento y diseño limpio.",

    imagen_principal: "/shoes/converse-shai-001.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/converse-shai-001-review/" },
    ],
    ultima_actualizacion: "2026-05-15",
    precio_msrp_eur: 130,
    links_compra: [
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/converse/shai-001-navy-into-the-void-navy", precio_actual: 134.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" }, // s52 21-sep: JSON-LD "Zapatillas Converse Shai 001", InStock, 12 tallas (6-13 USA)
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=converse+shai+001+baloncesto&tag=canchazapa-21", precio_actual: 125, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FMP_0071639_SHAIPABOX-zapatillas-de-baloncesto-unisex-shai-001-peek-a-boo-converse%2F", precio_actual: 129.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-04" }, // 2026-10-04: w28 ECI marketplace, Peek a Boo, 8 de 19 tallas (41-46.5)
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 48. NIKE GT CUT 4 — Tracción 10/10, cima guards cortadores
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-gt-cut-4",
    slug: "nike-gt-cut-4",
    marca: "Nike",
    modelo: "Air Zoom G.T. Cut 4",
    generacion: 4,
    año_lanzamiento: 2025,
    genero: "unisex",
    tecnologia_clave: ["Full-length Zoom Air Strobel", "ZoomX drop-in", "Herringbone traction"],
    predecesor_id: "nike-gt-cut-3",

    peso_real_g: 431,
    altura: "low",
    horma: "estrecha",
    drop_mm: 5,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",

    puntuaciones: {
      traccion: 8,
      amortiguacion: 6,
      respuesta: 7,
      soporte_lateral: 6,
      estabilidad: 6,
      peso_score: 5,
      durabilidad_outdoor: 4,
      ventilacion: 7,
    },
    categoria_principal: "responsive",
    tags: ["guard", "low-top", "court-feel", "moderna", "traction-king", "wembanyama"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 92],
      estilos: ["explosivo", "tirador"],
    },
    no_recomendada_para: {
      posiciones: ["pivot", "ala-pivot"],
      estilos: ["potente"],
    },

    resumen:
      "La GT Cut 4 perfecciona lo que hizo grande a la línea: tracción de primer nivel con herringbone de nueva generación y Zoom Air Strobel con ZoomX. Victor Wembanyama la usó en la temporada NBA 25-26 con su colorway Gold Panther. La cima del rendimiento para guards cortadores.",
    pros: [
      "Tracción de primer nivel — la mejor herringbone del mercado",
      "Zoom Air Strobel ultra-reactivo",
      "Court feel muy pegado al suelo",
      "Court feel excepcional en low-top",
    ],
    contras: [
      "Low-top: no para historial de tobillos",
      "Indoor only (outsole fina)",
      "Precio elevado",
    ],
    veredicto:
      "Si la tracción y la reactividad son tu prioridad absoluta y no tienes problemas de tobillos, la GT Cut 4 es el techo del mercado en 2025. La mejor de la historia de la línea.",

    imagen_principal: "/shoes/nike-gt-cut-4.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-gt-cut-4-performance-review/" },
    ],
    ultima_actualizacion: "2026-05-15",
    precio_msrp_eur: 200, // tarifa europea (sneakerjagers, IR1829-001 y 3 colorways más). Antes 170 sin fuente
    links_compra: [
      { tienda: "joom", url: "https://www.joom.com/es/products/698af0777c328f01b8904e11", precio_actual: 127, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-06-05" },
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/nike/g.t.-cut-4-photo-blue-multi-color-mtlc-silver", precio_actual: 141.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=nike+gt+cut+4+basketball&tag=canchazapa-21", precio_actual: 160, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
      { tienda: "nike_es", url: "https://www.nike.com/es/w?q=gt+cut+4&vst=gt+cut+4", precio_actual: 170, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 49. LI-NING GAMMA 2 — Joya escondida 2026
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "lining-gamma-2",
    slug: "lining-gamma-2",
    marca: "Li-Ning",
    modelo: "Gamma 2",
    generacion: 2,
    año_lanzamiento: 2026,
    genero: "unisex",
    tecnologia_clave: ["Super BOOM foam (mediasuela e insole, antepié ahuecado con pod)", "Placa muelle de fibra de carbono de longitud completa", "Talonera de fibra de carbono", "Suela GCU en espiga"],

    peso_real_g: 280, // WearTesters: 9.9 oz (280 g) en US9
    altura: "low",
    horma: "estrecha",
    drop_mm: 7,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 10,
      amortiguacion: 10,
      respuesta: 10,
      soporte_lateral: 10,
      estabilidad: 9,
      peso_score: 10,
      durabilidad_outdoor: 8,
      ventilacion: 9,
    },
    categoria_principal: "responsive",
    tags: ["china-brand", "moderna", "tope-de-gama", "top-2026", "explosivo"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 95],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },

    resumen:
      "WearTesters la ve candidata a mejor zapatilla de baloncesto de 2026 y HoopsGeek le da un 9,0: Super BOOM con placa de carbono de longitud completa en solo 280 g. Su gran pega es el precio: es la tope de gama de Li-Ning y en EE. UU. se vende por unos 400 $.",
    pros: [
      "Super BOOM con placa de carbono de longitud completa",
      "Una de las más ligeras del catálogo (280 g)",
      "Tracción excepcional",
      "Soporte y estabilidad de primer nivel",
    ],
    contras: [
      "Muy cara: es la Li-Ning más cara del catálogo",
      "Horma muy estrecha",
      "En España solo se encuentra importada",
    ],
    veredicto:
      "Si el precio no es problema y tu pie es estrecho, es de lo mejor que se puede calzar en 2026: ligerísima y sin flojos en tracción, amortiguación ni soporte. Si buscas rendimiento por euro, las Wade de la propia Li-Ning dan mucho por bastante menos.",

    imagen_principal: "/shoes/lining-gamma-2.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/li-ning-gamma-2-performance-review/" },
    ],
    ultima_actualizacion: "2026-05-15",
    precio_msrp_eur: 370, // $399,99 de tarifa (HoopsGeek; WearTesters «$400+»). Antes 120 sin fuente
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012511374212.html", precio_actual: 473.69, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-09" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 50. ANTA KT 11 — Mejor KT de la historia
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "anta-kt-11",
    slug: "anta-kt-11",
    marca: "Anta",
    modelo: "KT 11",
    generacion: 11,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Klay Thompson",
    tecnologia_clave: ["NITRO 80+ midsole (espuma de nitrógeno insignia de Anta)", "Upper tejido reforzado", "Sistema TPU Lockdown 180° en talón", "Suela LTR Liquid Rubber"],
    predecesor_id: "anta-kt-10",

    peso_real_g: 400,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",

    puntuaciones: {
      traccion: 10,
      amortiguacion: 9,
      respuesta: 9,
      soporte_lateral: 9,
      estabilidad: 9,
      peso_score: 6,
      durabilidad_outdoor: 9,
      ventilacion: 8,
    },
    categoria_principal: "responsive",
    tags: ["signature", "guard", "china-brand", "tirador", "moderna"],

    ideal_para: {
      posiciones: ["escolta", "alero", "base"],
      peso_jugador_kg: [70, 95],
      estilos: ["tirador", "equilibrado", "explosivo"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },

    resumen:
      "La KT 11 estrena upper de tejido woven de alta calidad y actualiza la espuma de nitrógeno de la línea a NITRO 80+. El jersey número 31 de Klay (ahora en Dallas) inspira el diseño. Una de las mejores opciones para tiradores y escoltas que buscan tracción excepcional y un upper premium sin pagar precio Nike.",
    pros: [
      "Upper woven de calidad superior",
      "Tracción excelente para exterior moderado",
      "Nitrogen foam bien balanceado",
      "Precio muy competitivo para el nivel tech",
    ],
    contras: [
      "Disponibilidad algo limitada en España",
      "Diseño polarizante",
      "Cushion justo para jugadores >100kg",
    ],
    veredicto:
      "Para escoltas tiradores al estilo Klay que quieren tracción y estilo premium de marca china sin pagar marca occidental. La mejor KT de la historia y una de las mejores opciones de su segmento de precio.",

    imagen_principal: "/shoes/anta-kt-11.webp",
    imagenes: [],

    fuentes: [
      { tipo: "evaluacion-propia" },
    ],
    ultima_actualizacion: "2026-05-15",
    precio_msrp_eur: 110,
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012954994168.html", precio_actual: 75.39, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: KT11 112611101-4 (el s.click no se podía verificar)
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=anta+kt+11+basketball&tag=canchazapa-21", precio_actual: 105, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 51. REEBOK QUESTION MID — El clásico de Allen Iverson
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "reebok-question-mid",
    slug: "reebok-question-mid",
    marca: "Reebok",
    modelo: "Question Mid",
    año_lanzamiento: 1996,
    genero: "unisex",
    signature_player: "Allen Iverson",
    tecnologia_clave: ["Hexalite cushion (talón)", "Foam midsole", "Leather upper"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 479,
    altura: "mid",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 8,
      amortiguacion: 5,
      respuesta: 7,
      soporte_lateral: 6,
      estabilidad: 6,
      peso_score: 3,
      durabilidad_outdoor: 6,
      ventilacion: 6,
    },
    categoria_principal: "responsive",
    tags: ["retro", "clasico", "iverson", "leather", "icono"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 90],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },
    resumen: "El zapato más icónico de la historia del baloncesto de calle. La Question Mid de Allen Iverson combina upper de cuero que envuelve el pie como un guante, tracción de goma muy pegajosa y un estilo que nunca pasa de moda. WearTesters la sigue recomendando para jugar 30 años después de su debut.",
    pros: [
      "Tracción de goma extremadamente pegajosa",
      "Upper de cuero durable y envolvente",
      "Icono cultural — nadie cuestiona por qué las llevas",
      "Muy buena ventilación para ser de cuero",
      "Soporte lateral sólido en mid-top",
    ],
    contras: [
      "Amortiguación básica (Hexalite solo en talón)",
      "Pesada para juego moderno explosivo",
      "Cuero requiere mantenimiento",
      "No apta para jugadores >90 kg que necesitan cushion",
    ],
    veredicto: "Si eres de los que valoran el legado y quieres algo que juega bien Y tiene historia, la Question Mid es única. No es la más técnica, pero la tracción y el soporte siguen siendo sólidos. Para escoltas y bases que quieren estilo de leyenda.",
    es_retro: true,
    imagen_principal: "/shoes/reebok-question-mid.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/reebok-question-performance-review/" },
      { tipo: "runrepeat-lab", url: "https://runrepeat.com/reebok-question-mid" },
    ],
    ultima_actualizacion: "2026-05-15",
    precio_msrp_eur: 130,
    links_compra: [
      { tienda: "reebok_es", url: "https://www.reebok.eu/es-es/search?q=question+mid", precio_actual: 130, disponible: false, tiene_afiliado: false, ultima_verificacion: "2026-05-16" },
      { tienda: "snipes_eu", url: "https://www.awin1.com/cread.php?awinmid=122628&awinaffid=2908587&ued=https%3A%2F%2Fwww.snipes.com%2Fes-es%2Fp%2Freebok-question-mid-gris-17566", precio_actual: 80, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-08-06" },
      { tienda: "amazon_es", url: "https://www.amazon.es/Reebok-Zapatillas-QUESTION-Cuero-Blanco-Amarillo/dp/B0DPG8VPDY?tag=canchazapa-21", precio_actual: 119.25, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-03" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 52. REEBOK ANSWER IV — El zapato de las Finales 2001
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "reebok-answer-iv",
    slug: "reebok-answer-iv",
    marca: "Reebok",
    modelo: "Answer IV",
    generacion: 4,
    año_lanzamiento: 2001,
    genero: "unisex",
    signature_player: "Allen Iverson",
    tecnologia_clave: ["DMX foam", "3D Ultralite frame", "Leather upper"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 390,
    altura: "mid",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 8,
      amortiguacion: 6,
      respuesta: 7,
      soporte_lateral: 6,
      estabilidad: 6,
      peso_score: 6,
      durabilidad_outdoor: 6,
      ventilacion: 7,
    },
    categoria_principal: "responsive",
    tags: ["retro", "clasico", "iverson", "finales-2001", "icono", "leather"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 92],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },
    resumen: "El zapato con el que Allen Iverson ganó el MVP de las Finales en 2001 contra los Lakers de Shaq y Kobe. DMX foam más avanzado que la Question, algo más ligera y mejor cushion. WearTesters la califica como jugable hoy en día con tracción excepcional.",
    pros: [
      "Historia inigualable — Finales 2001",
      "DMX foam mejor que Hexalite de la Question",
      "Tracción muy buena en cuero liso",
      "Algo más ligera que la Question Mid",
      "Marco 3D Ultralite añade estabilidad lateral",
    ],
    contras: [
      "Cushion limitado para estándares modernos",
      "Cuero requiere cuidado",
      "Disponibilidad por colorway limitada",
      "No recomendada para jugadores pesados",
    ],
    veredicto: "Para el coleccionista que quiere jugar con historia en los pies. La Answer IV es el mejor zapato de rendimiento retro de Reebok — técnicamente superior a la Question y con la historia de las Finales. En rebajas, una ganga cultural.",
    es_retro: true,
    imagen_principal: "/shoes/reebok-answer-iv.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/reebok-answer-iv-4-retro-performance-review/" },
    ],
    ultima_actualizacion: "2026-05-15",
    oculto: true,
    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "reebok_es", url: "https://www.reebok.eu/es-es/search?q=answer+iv", precio_actual: 120, disponible: false, tiene_afiliado: false, ultima_verificacion: "2026-09-05" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=reebok+answer+iv+baloncesto&tag=canchazapa-21", precio_actual: 100, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 53. REEBOK ENGINE A — El regreso de Reebok al rendimiento (2025)
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "reebok-engine-a",
    slug: "reebok-engine-a",
    marca: "Reebok",
    modelo: "Engine A",
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Angel Reese",
    tecnologia_clave: ["ERS (Energy Return System)", "SuperFloat nitrogen foam", "Herringbone outsole"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 400,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9,
      amortiguacion: 9,
      respuesta: 9,
      soporte_lateral: 9,
      estabilidad: 8,
      peso_score: 6,
      durabilidad_outdoor: 4,
      ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["moderna", "reebok-performance", "angel-reese", "balanced"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero", "ala-pivot"],
      peso_jugador_kg: [65, 95],
      estilos: ["equilibrado", "explosivo", "tirador"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },
    resumen: "El regreso de Reebok a las zapatillas de rendimiento real. La Engine A estrena el sistema ERS con nitrogen-infused SuperFloat foam en talón y antepié, herringbone multidireccional de goma gruesa, y un upper sintético moldeado ultraligero. Debut de Angel Reese. La mejor zapatilla de performance de Reebok en 15 años.",
    pros: [
      "ERS + SuperFloat foam muy cómodo y responsivo",
      "Herringbone de goma gruesa con buen agarre",
      "Upper moldeado ligero y transpirable",
      "Reebok vuelve con algo que merece atención",
      "Precio accesible para el nivel tech",
    ],
    contras: [
      "Sin historial largo de durabilidad (zapato nuevo)",
      "Disponibilidad puede ser limitada en España",
      "No tan explosiva como la AE 2 o GT Cut 4",
    ],
    veredicto: "Para el jugador que quiere algo diferente y equilibrado. La Engine A no lidera en ninguna categoría concreta pero es sólida en todo — y la goma gruesa aguanta algo de exterior, aunque las reviews avisan de que se gasta antes de lo que parece. Un regreso de Reebok que merece ser tomado en serio.",
    imagen_principal: "/shoes/reebok-engine-a.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/reebok-engine-a/" },
    ],
    ultima_actualizacion: "2026-05-15",
    precio_msrp_eur: 120,
    links_compra: [
      // Ficha real, verificada con navegador el 18-sep: 15 de 26 tallas InStock a 70 €
      // en el JSON-LD. La búsqueda anterior no resolvía a producto. Ojo: la "Engine A 26 SE"
      // que sale en la misma búsqueda es OTRO producto (84-120 €).
      { tienda: "reebok_es", url: "https://www.reebok.eu/es-es/products/engine-a-shoes-100245968-4243", precio_actual: 70, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-09-18" },
      { tienda: "amazon_es", url: "https://www.amazon.es/Reebok-Engine-Zapatillas-Unisex-Naranja/dp/B0FBG1RW7H?tag=canchazapa-21", precio_actual: 70, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-06" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 54. UA CURRY 13 — Signature premium, generación actual
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "ua-curry-13",
    slug: "ua-curry-13",
    marca: "Under Armour",
    modelo: "Curry 13",
    generacion: 13,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Stephen Curry",
    tecnologia_clave: ["UA HOVR+ (supercrítica)", "UA Flow outsole", "Pebax stability frame", "SPLASH cage"],
    predecesor_id: "ua-curry-12",
    // sucesor_id null DEFINITIVO: no habra Curry 14. Curry y Under Armour rompieron
    // el 13-nov-2025 y la Curry 13 es el cierre pactado de la saga. Curry Brand es
    // hoy independiente y Steph es agente libre de calzado.
    sucesor_id: null,

    peso_real_g: 352,
    altura: "mid",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "knit",

    puntuaciones: {
      traccion: 10,
      amortiguacion: 9,
      respuesta: 10,
      soporte_lateral: 9,
      estabilidad: 9,
      peso_score: 8,
      durabilidad_outdoor: 6,
      ventilacion: 9,
    },
    categoria_principal: "responsive",
    tags: ["trending","signature", "ligera", "tope-de-gama", "curry"],

    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 90],
      estilos: ["tirador", "explosivo", "equilibrado"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },

    resumen:
      "La Curry 13 estrena entresuela UA HOVR+ de longitud completa sobre la suela UA Flow, con chasis de TPU y estructura de Pebax para el soporte lateral. Mantiene el ADN de la línea: ultraligera, con court feel directo y respuesta máxima para tiradores. Es la ÚLTIMA Curry de Under Armour: la marca y Stephen Curry rompieron en noviembre de 2025 y no habrá Curry 14, aunque UA mantiene colorways y stock hasta octubre de 2026.",
    pros: [
      "Continuación refinada de la fórmula Flow — ligera y reactiva",
      "Chasis de TPU 3D y estructura de Pebax: más soporte lateral que la Curry 12",
      "Ligera para su nivel de protección (12,4 oz según Under Armour)",
      "Suela UA Flow: court feel muy directo y agarre de primera en parquet limpio",
    ],
    contras: [
      "Suela Flow poco durable en asfalto",
      "Cushion insuficiente para jugadores pesados o lesiones de tobillo",
    ],
    veredicto:
      "La mejor opción actual de UA para bases y escolteros que buscan respuesta máxima en pista cubierta. Si ya te gustó la Curry 12, la 13 es una mejora directa. Para asfalto o pesos > 90kg, busca otra cosa. Al ser el cierre de la saga, es razonable esperar descuentos según se agote el stock durante 2026.",

    imagen_principal: "/shoes/ua-curry-13.webp",
    imagenes: [],

    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/under-armour-curry-13/", fecha: "2026-10-19" },
    ],
    ultima_actualizacion: "2026-05-29",

    precio_msrp_eur: 140,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA57853037%2F", precio_actual: 97.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-29" },
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fzapatillas-de-baloncesto-under-armour-curry-13%2F55a21e76-05fa-4f51-b976-0530c98a637c%2Fc1c14", precio_actual: 114, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 55. UA LOCKDOWN 7 — Entrada de gama UA, muy asequible
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "ua-lockdown-7",
    slug: "ua-lockdown-7",
    marca: "Under Armour",
    modelo: "Lockdown 7",
    generacion: 7,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: undefined,
    tecnologia_clave: ["EVA foam midsole", "herringbone outsole", "mesh upper"],
    predecesor_id: null,
    sucesor_id: null,

    peso_real_g: 340,
    altura: "mid",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 7,
      amortiguacion: 6,
      respuesta: 6,
      soporte_lateral: 6,
      estabilidad: 7,
      peso_score: 8,
      durabilidad_outdoor: 7,
      ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["budget", "entrada-gama", "outdoor-viable"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 85],
      estilos: ["equilibrado", "tirador"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente", "explosivo"],
    },

    resumen:
      "La opción más asequible de UA para baloncesto. EVA foam básico pero funcional, herringbone con buena tracción en pista y exterior. No compite con zapatillas premium en amortiguación o respuesta, pero cumple para uso casual y recreativo a un precio difícil de batir.",
    pros: [
      "Precio muy accesible",
      "Herringbone durable para outdoor e indoor",
      "Upper mesh transpirable",
      "Buen choice para principiantes o uso esporádico",
    ],
    contras: [
      "EVA básico — menos cushion y respuesta que modelos premium",
      "Soporte de tobillo limitado en cortes bruscos",
      "Peso algo elevado para lo que ofrece",
    ],
    veredicto:
      "Si tu presupuesto es ajustado o buscas una segunda zapatilla para entrenar outdoor sin arriesgar tus buenas zapatillas, la Lockdown 7 cumple. Para juego serio o frecuente, sube de gama.",

    imagen_principal: "/shoes/ua-lockdown-7.webp",
    imagenes: [],

    fuentes: [
      { tipo: "evaluacion-propia" },
    ],
    ultima_actualizacion: "2026-05-29",

    oculto: true, // 15-dic: agotada en El Corte Inglés y Atmósfera
    precio_msrp_eur: 75,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA57852230%2F", precio_actual: 74.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-23" }, // 2026-09-23: "De Adulto", mid. OJO solo 2 de 16 tallas reales (43 y 45). Verificado por w27
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Funder-armour%2Fzapatillas-de-baloncesto-under-armour-lockdown-7-negro-162295.html", precio_actual: 52.50, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },

  // UNDER ARMOUR LOCKDOWN 7 GS — versión junior budget
  {
    id: "ua-lockdown-7-gs",
    slug: "ua-lockdown-7-gs",
    marca: "Under Armour",
    modelo: "Lockdown 7 GS",
    generacion: 7,
    año_lanzamiento: 2024,
    genero: "gs",
    tecnologia_clave: ["EVA foam midsole", "herringbone outsole", "mesh upper"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 310,
    altura: "low",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 7, amortiguacion: 6, respuesta: 6,
      soporte_lateral: 6, estabilidad: 7, peso_score: 10,
      durabilidad_outdoor: 7, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["junior", "budget"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [35, 70],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["explosivo"] },
    resumen:
      "Versión junior de la UA Lockdown 7, la entrada de gama de Under Armour en tallaje niño. Low-top ligera con EVA básico y herringbone fiable: la segunda zapatilla perfecta para entrenar o el junior que empieza con presupuesto ajustado.",
    pros: [
      "Ligera y cómoda",
      "Herringbone con tracción decente",
      "Precio bajísimo",
      "Buena para entrenar",
    ],
    contras: [
      "Cushion EVA básico",
      "Low-top: menos soporte de tobillo",
      "Tallaje GS: hasta EU 40 aprox.",
    ],
    veredicto:
      "La opción más barata de UA para el junior: para iniciación o como segunda zapatilla de entrenamiento cumple de sobra. Para competir, sube a la Jet '25 GS o a una signature.",
    imagen_principal: "/shoes/ua-lockdown-7.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-12",
    oculto: true, // 8-nov: menos de 4 tallas en su única afiliada
    precio_msrp_eur: 50,
    links_compra: [
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fzapatillas-de-baloncesto-under-armour-gs-lockdown-7-infantil-negro-99482.html", precio_actual: 44, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 56. UA SPAWN 7 MID — Mid-range de performance UA
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "ua-spawn-7-mid",
    slug: "ua-spawn-7-mid",
    marca: "Under Armour",
    modelo: "Spawn 7 Mid",
    generacion: 7,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: undefined,
    tecnologia_clave: ["UA HOVR+ cushioning wrapped in Micro G", "Rubber outsole with wave-bone traction pattern", "Engineered woven mesh upper with TPU skin overlays", "TPU wing"],
    predecesor_id: null,
    sucesor_id: null,

    peso_real_g: 365,
    altura: "mid",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",

    puntuaciones: {
      traccion: 8,
      amortiguacion: 8,
      respuesta: 7,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 7,
      durabilidad_outdoor: 7,
      ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["mid-top", "soporte", "mid-range", "outdoor-viable"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [70, 100],
      estilos: ["equilibrado", "potente"],
    },
    no_recomendada_para: {
      posiciones: [],
      estilos: ["explosivo"],
    },

    resumen:
      "La Spawn 7 Mid de UA ofrece un buen equilibrio entre soporte y amortiguación. HOVR+ envuelto en Micro G en la mediasuela proporciona energía devuelta sin sacrificar cushion. Upper mid con buen soporte lateral para jugadores físicos. Una opción sólida de gama media disponible en UA España.",
    pros: [
      "HOVR+ con Micro G: buena amortiguación y respuesta",
      "Perfil mid con soporte lateral adecuado",
      "Suela de goma con dibujo wave-bone, durable para indoor y outdoor",
      "Precio justo en gama media",
    ],
    contras: [
      "Peso algo elevado para su nivel",
      "Menos reactiva que la Curry 13",
      "No top-tier en ninguna categoría",
    ],
    veredicto:
      "Para jugadores físicos de posición interior o aleros que necesitan soporte sin pagar precio premium. La Spawn 7 Mid cumple bien en pista cubierta y aguanta el exterior. Buena opción de gama media dentro del catálogo UA.",

    imagen_principal: "/shoes/ua-spawn-7-mid.webp",
    imagenes: [],

    fuentes: [
      { tipo: "evaluacion-propia" },
    ],
    ultima_actualizacion: "2026-05-29",
    oculto: true,

    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=under+armour+spawn+7&tag=canchazapa-21", precio_actual: 67.95, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-23" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 57. UA FUTR X 4 — Upper-mid UA, reactiva y estable
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "ua-futr-x-4",
    slug: "ua-futr-x-4",
    marca: "Under Armour",
    modelo: "FUTR X 4",
    generacion: 4,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: undefined,
    tecnologia_clave: ["UA Flow midsole", "UA Flow outsole (sin goma)", "IntelliKnit upper"],
    predecesor_id: null,
    sucesor_id: "ua-futr-x-elite",

    peso_real_g: 345,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "knit",

    puntuaciones: {
      traccion: 8,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 8,
      durabilidad_outdoor: 5,
      ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["reactiva", "versatil", "upper-mid"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 95],
      estilos: ["equilibrado", "explosivo", "tirador"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },

    resumen:
      "La FUTR X 4 es la zapatilla más equilibrada del catálogo UA: espuma UA Flow con buena energía devuelta, suela Flow sin goma, IntelliKnit upper transpirable y soporte lateral sólido. Disponible en UA España.",
    pros: [
      "Excelente equilibrio cushion-respuesta con UA Flow",
      "Knit upper cómodo y transpirable",
      "Soporte lateral bueno para cambios de dirección",
      "Versatilidad para distintos estilos de juego",
    ],
    contras: [
      "Outsole menos durable en exterior que herringbone clásico",
      "No tan ligera como la Curry 13",
      "Relativa novedad — sin historial de durabilidad largo",
    ],
    veredicto:
      "La mejor opción de UA para jugadores que quieren algo equilibrado sin decidirse entre la Curry (ultra-reactiva, poca protección) y la Spawn (más física). La FUTR X 4 funciona bien en todas las posiciones.",

    imagen_principal: "/shoes/ua-futr-x-4.webp",
    imagenes: [],

    fuentes: [],
    ultima_actualizacion: "2026-05-16",

    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0DHDF78RW?tag=canchazapa-21", precio_actual: 67.66, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // 22-oct: #outOfStock en Amazon
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Funder-armour%2Fzapatillas-de-baloncesto-under-armour-flow-futr-x-4-sos-negro-101205.html", precio_actual: 60, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: 6 tallas
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 58. UA CURRY 3Z 25 — Curry budget, entrada de gama Curry
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "ua-curry-3z-25",
    slug: "ua-curry-3z-25",
    marca: "Under Armour",
    modelo: "Curry 3Z 25",
    generacion: 25,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Stephen Curry",
    tecnologia_clave: ["Charged Cushioning midsole", "Internal midfoot shank", "Rubber outsole with anatomical traction pattern", "Leather and mesh upper"],
    predecesor_id: null,
    sucesor_id: null,

    peso_real_g: 350,
    altura: "low",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 7,
      amortiguacion: 7,
      respuesta: 7,
      soporte_lateral: 6,
      estabilidad: 7,
      peso_score: 8,
      durabilidad_outdoor: 8,
      ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["budget", "curry", "entrada-gama", "low-top", "outdoor-viable"],

    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 85],
      estilos: ["tirador", "equilibrado"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },

    resumen:
      "La versión asequible de la línea Curry. Charged Cushioning básico pero funcional, suela de goma resistente para outdoor, y el respaldo del nombre Curry. Ideal para jugadores que quieren el look Curry sin el precio premium. Disponible en UA España.",
    pros: [
      "Precio muy asequible con el nombre Curry",
      "Suela de goma durable para outdoor e indoor",
      "Buena opción para principiantes o uso recreativo",
      "Ligera para su precio",
    ],
    contras: [
      "Muy inferior a la Curry 12/13 en cushion y respuesta",
      "Charged Cushioning básico — no hay UA Flow ni HOVR",
      "No tiene las tecnologías premium de la línea Curry",
    ],
    veredicto:
      "Si quieres el sello Curry sin gastar lo de una Curry de gama alta, la Curry 3Z 25 es la respuesta. No es una zapatilla técnicamente avanzada, pero cumple para uso recreativo o pistas exteriores. Para juego serio, invierte en la Curry 13.",

    imagen_principal: "/shoes/ua-curry-3z-25.webp",
    imagenes: [],

    fuentes: [
      { tipo: "evaluacion-propia" },
    ],
    ultima_actualizacion: "2026-05-29",

    precio_msrp_eur: 85,
    links_compra: [
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Funder-armour%2Fzapatillas-de-baloncesto-under-armour-curry-3z-25-sde-rojo-144680.html", precio_actual: 51, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Funder-armour%2Fzapatillas-de-baloncesto-under-armour-curry-3z-25-sde-negro-144766.html", precio_actual: 46.75, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: 4 tallas
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 59. Nike Luka 77 — Signature Luka, gama media Nike Brand
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "jordan-luka-77",
    slug: "jordan-luka-77",
    marca: "Jordan",
    modelo: "Luka 77",
    generacion: 1,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Luka Dončić",
    tecnologia_clave: ["Dual-density foam", "Forefoot Zoom Air unit"],
    predecesor_id: null,
    sucesor_id: null,

    peso_real_g: 349,
    altura: "low",
    horma: "estrecha",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",

    puntuaciones: {
      traccion: 9,
      amortiguacion: 9,
      respuesta: 8,
      soporte_lateral: 9,
      estabilidad: 8,
      peso_score: 8,
      durabilidad_outdoor: 9,
      ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["low-top", "signature", "reactiva", "gama-media"],

    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [65, 95],
      estilos: ["equilibrado", "equilibrado", "tirador"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },

    resumen:
      "La Nike Luka 77 es la primera zapatilla de Luka Dončić bajo Nike Brand (no Jordan Brand), el número 77 hace referencia a su dorsal en Eslovenia. Espuma de doble densidad con Zoom Air en el antepié y outsole herringbone. Gama media con acabado premium y estética minimalista.",
    pros: [
      "Espuma de doble densidad + Zoom Air en el antepié: buen cushion y algo de respuesta",
      "Knit upper cómodo y transpirable desde el primer uso",
      "Estética limpia, fácil de combinar",
      "Precio competitivo para zapatilla signature",
    ],
    contras: [
      "Menos soporte lateral que la Jordan Luka series",
      "Outsole no tan durable en exterior como herringbone clásico",
      "Primera generación — sin historial de durabilidad",
    ],
    veredicto:
      "Para fans de Luka o jugadores de gama media que quieren un calzado equilibrado a buen precio. No alcanza el nivel técnico de la GT Cut 4 ni el cushion de la LeBron 23, pero a su precio es una opción sólida.",

    imagen_principal: "/shoes/jordan-luka-77.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/jordan-luka-77-review/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/jordan-luka-77/" },
    ],
    ultima_actualizacion: "2026-05-29",

    precio_msrp_eur: 100,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA56002143%2F", precio_actual: 69.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-22" },
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fnike-zapatilla-baloncesto-jordan-luka-77-neant-hf0806-1001053712-p", precio_actual: 59.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      // Repuesto el 18-sep: ECI y Forum Sport se quedaron agotados y la ficha se habia
      // quedado sin compra. Nike ES la vende a 99,99 EUR (verificado con navegador); no es
      // afiliado nuestro, asi que sale como "Ver precio en Nike", sin numero.
      { tienda: "nike_es", url: "https://www.nike.com/es/t/luka-77-zapatillas-de-baloncesto-BERU1e7j/IF1610-500", precio_actual: 99.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-09-18" },
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA56814491-blanco-pr-zapatillas-de-baloncesto-de-hombre-jordan-luka-77-jordan%2F", precio_actual: 59.99, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // 2026-10-04: w28 ECI adulto, 3 de 15 tallas (opción débil). 22-oct: agotado en todas las tallas
    ],
  },

  // JORDAN LUKA 77 GS — versión junior de la signature de Dončić
  {
    id: "jordan-luka-77-gs",
    slug: "jordan-luka-77-gs",
    marca: "Jordan",
    modelo: "Luka 77 GS",
    generacion: 1,
    año_lanzamiento: 2025,
    genero: "gs",
    signature_player: "Luka Dončić",
    tecnologia_clave: ["Dual-density foam", "Forefoot Zoom Air unit"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 310,
    altura: "low",
    horma: "estrecha",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",
    puntuaciones: {
      traccion: 9, amortiguacion: 9, respuesta: 8,
      soporte_lateral: 9, estabilidad: 8, peso_score: 10,
      durabilidad_outdoor: 9, ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["signature", "junior"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [35, 65],
      estilos: ["equilibrado", "explosivo", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen:
      "Versión junior (Grade School) de la Nike Luka 77, con la misma espuma de doble densidad + Zoom Air en el antepié del modelo adulto en tallaje niño. Buen cushion, upper cómodo y una de las mejores durabilidades outdoor del segmento: aguanta dentro y fuera.",
    pros: [
      "Doble densidad + Zoom Air en el antepié: cushion equilibrado",
      "Aguanta bien el outdoor",
      "Upper cómodo desde el primer uso",
      "Signature real a precio junior",
    ],
    contras: [
      "Tallaje GS: hasta EU 40 aprox.",
      "No es la más reactiva del segmento",
      "Estética sobria",
    ],
    veredicto:
      "Para el junior de perímetro que juega dentro y fuera y quiere una signature equilibrada y resistente. Una compra muy sensata por su precio.",
    imagen_principal: "/shoes/jordan-luka-77.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-12",
    oculto: true,
    precio_msrp_eur: 79.99, // 21-oct: precio original en Nike ES (la rebaja la deja en 55,99)
    links_compra: [
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fnike-zapatilla-baloncesto-ninos-jordan-luka-77-gs-azrs-ih0573-1001091579-p", precio_actual: 63.19, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      // Nike ES la vende como "Luka 77 Chicago - Nino/a" a 55,99 EUR (verificado con
      // navegador el 18-sep). Sin afiliado: sale como "Ver precio en Nike", sin numero.
      { tienda: "nike_es", url: "https://www.nike.com/es/t/luka-77-chicago-zapatillas-de-baloncesto-nino-a-oYEv7m3u/IH0573-101", precio_actual: 55.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-21" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 60. Nike Book 2 — Devin Booker signature, equilibrada y elegante
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-book-2",
    slug: "nike-book-2",
    marca: "Nike",
    modelo: "Book 2",
    generacion: 2,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Devin Booker",
    tecnologia_clave: ["Cushlon 3.0 full-length", "Zoom Air unit en el antepié", "mesh upper"],
    predecesor_id: null,
    sucesor_id: null,

    peso_real_g: 442,
    altura: "low",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 7,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 4,
      durabilidad_outdoor: 5,
      ventilacion: 10,
    },
    categoria_principal: "responsive",
    tags: ["trending", "low-top", "signature", "rapida", "explosiva"],

    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 90],
      estilos: ["explosivo", "explosivo", "tirador"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },

    resumen:
      "La Nike Book 2 es la segunda zapatilla signature de Devin Booker. Mejora significativa sobre la Book 1: Zoom Air en el antepié para respuesta en arranques, midsole Cushlon para cushion durante el juego, upper de malla. Diseñada para jugadores rápidos y tiradores.",
    pros: [
      "Zoom Air en antepié: respuesta excelente en cambios de dirección",
      "Cómoda desde el primer uso, aunque no es ligera (442 g)",
      "Buen agarre con outsole multidireccional",
      "Upper mesh transpirable",
    ],
    contras: [
      "Menor amortiguación que zapatillas de gama alta con Zoom Air strobel",
      "Soporte de tobillo básico en diseño low",
      "Su precio exige comparar con opciones similares",
    ],
    veredicto:
      "Una de las mejores opciones para bases y escoltas explosivos que priorizan velocidad y comodidad. La combinación Cushlon + Zoom Air en antepié la hace destacar en su rango de precio.",

    imagen_principal: "/shoes/nike-book-2.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-book-2-performance-review/" },
    ],
    ultima_actualizacion: "2026-05-29",

    precio_msrp_eur: 150,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA56001212-amarillo-pr-zapatillas-de-baloncesto-de-hombre-book-2-se-nike%2F", precio_actual: 104.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-07-01" },
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fnike-book-2-spiridon-sport-red%2F0016d89e-d6c5-4f8e-afc7-eb477540d685%2Fc14", precio_actual: 161.09, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-24" },
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/nike/book-2-rising-black-multi-color-safety-orange-sundial-tatto", precio_actual: 104.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 62. Nike Sabrina 3 — Ionescu signature, cushion y agarre
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-sabrina-3",
    slug: "nike-sabrina-3",
    marca: "Nike",
    modelo: "Sabrina 3",
    generacion: 3,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Sabrina Ionescu",
    tecnologia_clave: ["Cushlon 3.0 full-length", "Zoom Air unit en el antepié", "midfoot shank", "rubber outsole"],
    predecesor_id: null,
    sucesor_id: "nike-sabrina-4",

    peso_real_g: 346,
    altura: "low",
    horma: "estrecha",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 10,
      amortiguacion: 8,
      respuesta: 9,
      soporte_lateral: 10,
      estabilidad: 10,
      peso_score: 8,
      durabilidad_outdoor: 4,
      ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["mujer", "trending","low-top", "signature", "cushion", "agarre", "versatil"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 90],
      estilos: ["equilibrado", "explosivo", "tirador"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },

    resumen:
      "La Nike Sabrina 3 es la evolución más completa de la línea Ionescu. Cushlon 3.0 de longitud completa con una unidad Zoom Air en el antepié para respuesta, outsole con excelente agarre. Una de las zapatillas más versátiles de Nike para baloncesto en 2025.",
    pros: [
      "Cushlon 3.0 full-length con Zoom Air en el antepié: cushion suave y respuesta en el primer paso",
      "Outsole con patrón de herringbone modificado — agarre excelente",
      "Estabilidad lateral buena para un low-top",
      "Precio justo para las tecnologías incluidas",
    ],
    contras: [
      "Estética más orientada al juego femenino — no a todos gusta",
      "Cushion muy blando puede resultar impreciso para algunos",
      "Sin versión mid para quienes prefieren soporte de tobillo",
    ],
    veredicto:
      "Una zapatilla seria que no debe descartarse por ser femenina en origen. El Cushlon 3.0 + Zoom Air en el antepié la convierten en una de las opciones más completas de Nike a su precio. Recomendada para jugadores ágiles de cualquier género.",

    imagen_principal: "/shoes/nike-sabrina-3.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-sabrina-3-performance-review/" },
    ],
    ultima_actualizacion: "2026-05-29",

    precio_msrp_eur: 130,
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012095714336.html", precio_actual: 90.99, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-07-01" }, // 18-sep: el item ya no existe en AliExpress
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fnike-sabrina-3-oregon-ducks-women-s%2Fc5d2d9c5-28e0-4ec1-89ad-5cd52f5d8aac%2Fc4", precio_actual: 144.29, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-07-01" },
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-nike-sabrina-3-clay-green.html", precio_actual: 149.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-07-01" },
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-nike-sabrina-3-big-ellie.html", precio_actual: 139.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: Big Ellie, 6 tallas
    ],
  },

  // NIKE LEBRON 24 - sale 17-nov-2026. proximamente: true, sin enlaces (nadie la vende aun).
  {
    id: "nike-lebron-24",
    slug: "nike-lebron-24",
    marca: "Nike",
    modelo: "LeBron 24",
    generacion: 24,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "LeBron James",
    tecnologia_clave: ["KingKnit", "React drop-in", "Air Zoom"],
    predecesor_id: "nike-lebron-23",
    sucesor_id: null,

    // peso y drop ESTIMADOS: ni Nike ni WearTesters publican el peso.
    peso_real_g: 415,
    altura: "low",
    horma: "ancha",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "knit",

    puntuaciones: {
      traccion: 9,
      amortiguacion: 9,
      respuesta: 7,
      soporte_lateral: 9,
      estabilidad: 8,
      peso_score: 5,
      durabilidad_outdoor: 4,
      ventilacion: 6,
    },
    categoria_principal: "cushion-focused",
    tags: ["signature", "low-top", "cushion", "proximamente"],

    ideal_para: {
      posiciones: ["alero", "ala-pivot", "pivot"],
      peso_jugador_kg: [75, 120],
      estilos: ["potente", "equilibrado"],
    },
    no_recomendada_para: {
      posiciones: [],
      estilos: [],
    },

    resumen:
      "La 24 de LeBron es baja y ligera, con empeine KingKnit, mediasuela interior React extraíble y Air Zoom. WearTesters le da un 9/10 por agarre, amortiguación y sujeción. En España todavía no se puede comprar: Nike la marca como «Próximamente».",
    pros: [
      "Muy buen agarre en pista, también con polvo",
      "Amortiguación cómoda y con respuesta",
      "Empeine KingKnit flexible y resistente, con buena sujeción",
      "Apta para pie ancho",
    ],
    contras: [
      "No está pensada para jugar en la calle",
      "Los cordones pueden presionar en algún punto",
      "Precio de gama alta y aún sin venta en España",
    ],
    veredicto:
      "Para aleros y jugadores interiores que juegan en pabellón y quieren protección sin un zapato pesado. Falta que Nike abra la venta en España y que alguien publique su peso.",

    imagen_principal: "/shoes/nike-lebron-24.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-lebron-24-performance-review/" },
      { tipo: "evaluacion-propia", url: "https://about.nike.com/en-GB/newsroom/releases/nike-and-lebron-james-help-players-level-up-with-the-lebron-24-his-lightest-game-shoe-ever" },
    ],
    ultima_actualizacion: "2026-12-15",

    proximamente: true,
    precio_msrp_eur: 179.99, // Nike ES: 179,99 (ediciones especiales 199,99)
    links_compra: [],
  },

  // PUMA SCOOT ZEROS III - 3a de Scoot Henderson. Score EDITORIAL. Sin gen 2 en catalogo.
  {
    id: "puma-scoot-zeros-3",
    slug: "puma-scoot-zeros-3",
    marca: "Puma",
    modelo: "Scoot Zeros III",
    generacion: 3,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Scoot Henderson",
    tecnologia_clave: ["mediasuela ligera", "puntera perforada"],
    // predecesor_id NULL A PROPOSITO: su predecesora es la Scoot Zeros II, que NO esta en
    // catalogo. Encadenarla a la gen 1 seria mentir sobre la generacion (mismo criterio
    // que se aplico a la 361 Joker 2 GT en la s39).
    predecesor_id: "puma-scoot-zeros-2",
    sucesor_id: null,

    // Peso ESTIMADO: anclado a los 310 g verificados de la Scoot Zeros gen 1, que ya era
    // ligera, menos la mediasuela "ligera" y la puntera perforada que anuncia Puma.
    // Drop HEREDADO de la gen 1: Puma no lo publica.
    peso_real_g: 305,
    altura: "low",
    horma: "normal",
    drop_mm: 7,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 8,
      amortiguacion: 7,
      respuesta: 9,
      soporte_lateral: 6,
      estabilidad: 7,
      peso_score: 10,
      durabilidad_outdoor: 6,
      ventilacion: 9,
    },
    categoria_principal: "responsive",
    tags: ["signature", "low-top", "ligera", "budget", "respuesta", "velocidad"],

    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [55, 85],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: {
      posiciones: ["pivot", "ala-pivot"],
      estilos: ["potente"],
    },

    resumen:
      "La tercera de Scoot Henderson mantiene la receta de la línea: perfil bajo, poco peso y velocidad por encima de todo. Puma la diseñó con los reactores como referencia — puntera perforada y mediasuela ligera— y la coloca a un precio que la mete de lleno en la franja budget siendo una signature.",
    pros: [
      "Precio muy contenido por una signature de la NBA: de las opciones más baratas del catálogo",
      "Muy ligera y de perfil bajo: pensada para el primer paso y el cambio de ritmo",
      "Puntera perforada — la línea siempre ha ventilado bien",
      "En stock en Puma ES, no es un lanzamiento fantasma",
    ],
    contras: [
      "SIN review de laboratorio: peso, drop y tracción no los ha medido nadie de forma independiente",
      "Perfil bajo y poco peso = poca protección de impacto para jugadores grandes",
      "El soporte lateral nunca ha sido el fuerte de la línea Scoot",
      "Puma no es afiliado nuestro: no podemos seguirle el precio",
    ],
    veredicto:
      "Si eres base o escolta y buscas lo más ligero posible a buen precio, es de las propuestas más interesantes que hay ahora mismo. Ojo con dos cosas: su score aquí es una ESTIMACION EDITORIAL sobre specs oficiales, porque no existe review numerada; y si pesas por encima de 85 kg o juegas de espaldas al aro, este perfil bajo se te va a quedar corto.",

    imagen_principal: "/shoes/puma-scoot-zeros-3.webp",
    imagenes: [],

    fuentes: [
      { tipo: "evaluacion-propia", url: "https://eu.puma.com/es/es/pd/zapatillas-de-baloncesto-scoot-zeros-iii-unisex/312818" },
    ],
    ultima_actualizacion: "2026-09-01",
    oculto: true, // 2-ene: su unica afiliada (forumsport_es) esta agotada desde el 1-ene; puma_es no es afiliada. Rescatar si Forum repone

    precio_msrp_eur: 81,
    links_compra: [
      { tienda: "puma_es", url: "https://eu.puma.com/es/es/pd/zapatillas-de-baloncesto-scoot-zeros-iii-unisex/312818", precio_actual: 81, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-09-01" },
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fpuma-zapatilla-baloncesto-scoot-zeros-iii-312818-1001108534-p", precio_actual: 58.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-04" }, // 2026-10-04: w28 Forum Sport, 312818, JSON-LD InStock, 6 tallas (41-46)
    ],
  },

  // PUMA STEWIE 5 - 5a de Breanna Stewart. Score EDITORIAL: no hay review numerada.
  {
    id: "puma-stewie-5",
    slug: "puma-stewie-5",
    marca: "Puma",
    modelo: "Stewie 5",
    generacion: 5,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Breanna Stewart",
    tecnologia_clave: ["NITRO", "ProFoam", "empeine técnico ligero"],
    predecesor_id: "puma-stewie-4",
    sucesor_id: null,

    // Peso ESTIMADO (Puma no lo publica y no hay review de laboratorio): anclado a los
    // 385 g de la Stewie 4 menos el empeine "ligero técnico" que anuncia Puma.
    // altura y drop HEREDADOS de la Stewie 4: Puma no publica ninguno de los dos.
    peso_real_g: 370,
    altura: "mid",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "synthetic",

    puntuaciones: {
      traccion: 8,
      amortiguacion: 9,
      respuesta: 9,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 7,
      durabilidad_outdoor: 7,
      ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["mujer", "signature", "mid-top", "cushion", "respuesta"],

    ideal_para: {
      posiciones: ["alero", "ala-pivot"],
      peso_jugador_kg: [60, 100],
      estilos: ["equilibrado", "potente"],
    },
    no_recomendada_para: {
      posiciones: [],
      estilos: [],
    },

    resumen:
      "La quinta firma de Breanna Stewart combina DOS espumas en la mediasuela: NITRO para el retorno y ProFoam para la amortiguación, bajo un empeine técnico ligero. Sobre el papel corrige el punto flojo de la Stewie 4, que era el peso, sin renunciar al cushion que caracteriza la línea.",
    pros: [
      "Doble espuma NITRO + ProFoam: amortiguación y retorno en la misma mediasuela",
      "Empeine técnico ligero, más liviana que la Stewie 4 según Puma",
      "Sujeción pensada para juego de poste y contacto",
      "Precio razonable en Puma ES por una signature de gama alta",
    ],
    contras: [
      "SIN review de laboratorio: nadie ha medido peso, drop ni tracción de forma independiente",
      "Puma no es afiliado nuestro: no podemos seguirle el precio",
      "La línea Stewie nunca ha destacado en durabilidad de exterior",
    ],
    veredicto:
      "La apuesta técnica es buena y el precio en España es competitivo para una signature con doble espuma. Pero su score aquí es una ESTIMACION EDITORIAL a partir de las specs oficiales, no una medición: a fecha de hoy no existe review numerada de este modelo. Si necesitas certeza antes de gastar, espera a que alguien la corte por la mitad.",

    imagen_principal: "/shoes/puma-stewie-5.webp",
    imagenes: [],

    fuentes: [
      { tipo: "evaluacion-propia", url: "https://eu.puma.com/es/es/pd/zapatillas-de-baloncesto-stewie-5-turbo-para-mujer/312745" },
    ],
    ultima_actualizacion: "2026-09-01",

    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "puma_es", url: "https://eu.puma.com/es/es/pd/zapatillas-de-baloncesto-stewie-5-turbo-para-mujer/312745", precio_actual: 120, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-09-01" },
    ],
  },

  // NIKE SABRINA 4 - la 4a de Ionescu. Unica del bloque 3 con review numerada (WT 8/10).
  {
    id: "nike-sabrina-4",
    slug: "nike-sabrina-4",
    marca: "Nike",
    modelo: "Sabrina 4",
    generacion: 4,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Sabrina Ionescu",
    tecnologia_clave: ["Cushlon 3.0 full-length", "Zoom Air en el antepié", "Flyplate TPU full-length"],
    predecesor_id: "nike-sabrina-3",
    sucesor_id: null,

    // Peso y drop ESTIMADOS: Nike no los publica y WearTesters no los midió. Anclados a la
    // Sabrina 3 verificada (346 g / 6 mm) + el TPU full-length que añade la 4.
    peso_real_g: 383, // RunRepeat, laboratorio (2-nov-2026)
    altura: "low",
    horma: "normal",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 6,
      amortiguacion: 7,
      respuesta: 9,
      soporte_lateral: 9,
      estabilidad: 9,
      peso_score: 7,
      durabilidad_outdoor: 6,
      ventilacion: 7,
    },
    categoria_principal: "responsive",
    tags: ["mujer", "low-top", "signature", "placa", "respuesta"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 90],
      estilos: ["explosivo", "tirador"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },

    resumen:
      "La Sabrina 4 cambia de idea respecto a la 3: mediasuela Cushlon 3.0 de longitud completa con una unidad Zoom Air en el antepié y, sobre todo, un Flyplate de TPU full-length tomado de las zapatillas de velocidad. Gana propulsión y pierde flexibilidad. WearTesters le da un 8/10 con dos peros serios: la tracción es inconsistente y la placa apaga el Zoom.",
    pros: [
      "Sujeción excelente de talón a puntera, con alas internas atadas a los cordones",
      "Flyplate de TPU full-length: algo de propulsión real en el primer paso",
      "Suela engrosada en algunas zonas frente a la Sabrina 3: aguanta más",
      "Talla fiel y materiales cómodos desde el primer día",
    ],
    contras: [
      "Tracción INCONSISTENTE: a veces agarra fuerte y a veces falla del todo (WearTesters)",
      "La placa restringe la flexión del antepié y apaga la sensación del Zoom Air",
      "Horma larga y puntiaguda, poco anatómica",
      "Perfil bajo y espuma blanda: prioriza el tacto de pista sobre la protección de impacto",
    ],
    veredicto:
      "Es superventas en Nike ES y aun así WearTesters la llama \"un paso en la dirección equivocada\": mantiene la sujeción y el perfil bajo de la saga, pero la tracción irregular es un problema de verdad en una zapatilla de este precio. Si lo tuyo es el primer paso explosivo y juegas en pista limpia, la placa compensa. Si necesitas agarre fiable, la Sabrina 3 sigue siendo la compra más segura.",

    imagen_principal: "/shoes/nike-sabrina-4.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-sabrina-4-performance-review/" },
    ],
    ultima_actualizacion: "2026-09-01",

    precio_msrp_eur: 130,
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-nike-sabrina-4-limelight-glow.html", precio_actual: 149.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: Limelight Glow, 4 tallas; enlazada por decisión del usuario aunque Nike sea más barata
      { tienda: "nike_es", url: "https://www.nike.com/es/t/sabrina-4-zapatillas-de-baloncesto-iicvCrwF/II0402-300", precio_actual: 129.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-09-06" },
    ],
  },

  // NIKE SABRINA 3 GS — versión junior de la signature de Ionescu
  {
    id: "nike-sabrina-3-gs",
    slug: "nike-sabrina-3-gs",
    marca: "Nike",
    modelo: "Sabrina 3 GS",
    generacion: 3,
    año_lanzamiento: 2025,
    genero: "gs",
    signature_player: "Sabrina Ionescu",
    tecnologia_clave: ["Cushlon 3.0 full-length", "Zoom Air unit en el antepié", "midfoot shank", "rubber outsole"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 320,
    altura: "low",
    horma: "estrecha",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 10, amortiguacion: 8, respuesta: 9,
      soporte_lateral: 10, estabilidad: 10, peso_score: 9,
      durabilidad_outdoor: 4, ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["low-top", "signature", "junior", "versatil"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [35, 65],
      estilos: ["equilibrado", "explosivo", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen:
      "Versión junior (Grade School) de la Sabrina 3, con el mismo Cushlon 3.0 + Zoom Air en el antepié y la tracción de élite del modelo adulto en tallaje niño. Una de las signatures más versátiles y completas del mercado, ahora para el junior que juega en serio.",
    pros: [
      "Misma tracción top y Zoom Air que la adulta",
      "Low-top ligero y versátil",
      "Estabilidad y soporte excelentes",
      "Signature real a precio junior",
    ],
    contras: [
      "Durabilidad outdoor pobre (solo pista cubierta)",
      "Tallaje GS: hasta EU 40 aprox.",
      "Cushion justo para juego muy físico",
    ],
    veredicto:
      "Para el junior de cualquier posición de perímetro que quiere lo mejor en pista cubierta: tracción, soporte y versatilidad de adulto en tallaje niño. Para exterior, busca otra cosa.",
    imagen_principal: "/shoes/nike-sabrina-3-gs.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-12",
    precio_msrp_eur: 110,
    links_compra: [
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/nike/sabrina-3-nino-sail-navy-atom-red-photo-blue", precio_actual: 109.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" },
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-nike-sabrina-3-gs-wnba.html", precio_actual: 109.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-19" }, // 2026-10-19: IR3207-100, 5 tallas GS, verificado 19-oct
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // NIKE A'ONE — Debut signature A'ja Wilson (WNBA MVP)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "nike-aone",
    slug: "nike-aone",
    marca: "Nike",
    modelo: "A'One",
    generacion: 1,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "A'ja Wilson",
    tecnologia_clave: ["Cushlon 3.0 foam full-length", "Phylon EVA carrier", "TPU midfoot torsional plate", "Nubs+grooves outsole", "Internal lateral lockdown"],
    predecesor_id: null,
    sucesor_id: "nike-atwo",

    peso_real_g: 366,
    altura: "low",
    horma: "estrecha",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",

    puntuaciones: {
      traccion: 8,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 9,
      estabilidad: 9,
      peso_score: 7,
      durabilidad_outdoor: 4,
      ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["mujer", "signature", "debut", "wnba", "value-premium", "moderna", "all-around"],

    ideal_para: {
      posiciones: ["alero", "escolta", "ala-pivot"],
      peso_jugador_kg: [65, 100],
      estilos: ["equilibrado", "potente"],
    },
    no_recomendada_para: {},

    resumen: "Debut signature de A'ja Wilson (3x MVP WNBA). WearTesters le da 8/10 — uno de los mejores bang-for-buck de 2025. Cushlon 3.0 full-length con cushion plush, tracción mordaz de cleat-style nubs, soporte locked-in con TPU midfoot plate, y precio accesible. Sorpresa del año.",
    pros: [
      "Tracción fantástica en pista cubierta (tacos tipo cleat)",
      "Cushion Cushlon 3.0 plush y reactivo",
      "Soporte locked-in con TPU midfoot + heel counter sculpted",
      "Precio increíble para el nivel de performance",
    ],
    contras: [
      "Materiales básicos — sin lujos premium",
      "Fit ajustado — probar talla si usas tobilleras",
      "Disponibilidad limitada en España al lanzamiento",
    ],
    veredicto: "WearTesters 8/10 — quizás la mejor relación calidad-precio de 2025. La A'One no es un experimento de marketing WNBA, es una zapatilla seria que compite con modelos más caros. Recomendada para cualquier jugador all-around.",

    imagen_principal: "/shoes/nike-aone.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-aone-review/" },
    ],
    ultima_actualizacion: "2026-06-05",

    precio_msrp_eur: 110, // tarifa europea (sneakerjagers, FZ8605-702 y 6 colorways más). Antes 130 sin fuente
    links_compra: [
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/nike/aone-lem-and-lime-mujer-volt-white-barely-volt", precio_actual: 76.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" },
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fnike-a-ja-wilson-a-one-all-star-women-s%2F2a0a5073-24e6-461d-9b70-5379fb3e323c%2Fc4", precio_actual: 116, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-05" },
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-nike-aone-mvps.html", precio_actual: 120, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-05" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=nike+a%27one+wilson&tag=canchazapa-21", precio_actual: 140, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-05" },
    ],
  },
  // ─────────────────────────────────────────────────────────────────
  // NIKE CAITLIN 1 — Debut signature Caitlin Clark (PRÓXIMAMENTE 2026)
  // ─────────────────────────────────────────────────────────────────
  {
    id: "nike-caitlin-1",
    slug: "nike-caitlin-1",
    marca: "Nike",
    modelo: "Caitlin 1",
    generacion: 1,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Caitlin Clark",
    tecnologia_clave: ["Cushlon", "Zoom Turbo en el antepié", "Upper Opticast mesh con nodos de TPU", "Doble contrafuerte de talón y placa de torsión"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 330,
    altura: "low",
    horma: "normal",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 10, amortiguacion: 9, respuesta: 9,
      soporte_lateral: 9, estabilidad: 9, peso_score: 9,
      durabilidad_outdoor: 5, ventilacion: 6,
    },
    categoria_principal: "responsive",
    tags: ["signature", "mujer", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [55, 90],
      estilos: ["explosivo", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen:
      "La Nike Caitlin 1 es la primera signature de Caitlin Clark, el mayor fenomeno del baloncesto femenino actual. Salió el 1 de octubre de 2026 y las primeras reviews la ponen entre las mejores del año: HoopsGeek agrega seis análisis expertos en un 8,9/10. Es una low para bases y escoltas rápidos: suela de espiga translúcida muy agarrada, Cushlon con Zoom Turbo en el antepié que despierta tras el rodaje, y mucha estabilidad (doble contrafuerte, outrigger y placa de torsión). El peso de la ficha es una estimación: aún no está medido.",
    pros: [
      "Tracción de las mejores del año en pista limpia (9,5 en HoopsGeek)",
      "Zoom Turbo en el antepié: primer paso con chispa una vez rodada",
      "Muy estable para ser low: doble contrafuerte, outrigger ancho y placa de torsión",
      "8,9/10 con seis reviews expertas (HoopsGeek)",
    ],
    contras: [
      "Sale firme y algo larga: pide rodaje y probarse la talla",
      "Transpirabilidad justa: el upper se calienta",
      "Suela de interior: en asfalto dura poco",
      "Peso aún sin medir (dato estimado)",
    ],
    veredicto:
      "Si juegas de base o escolta y priorizas agarre y un primer paso rápido, es de las mejores compras de 2026: las reviews la comparan con zapatillas bastante más caras. Dale unas sesiones de rodaje, pruébatela antes (va algo larga) y guárdala para pista cubierta.",
    imagen_principal: "/shoes/nike-caitlin-1.webp",
    imagenes: [],
    fuentes: [{ tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/nike-caitlin-1/", fecha: "2026-10-19" }],
    ultima_actualizacion: "2026-06-30",
    precio_msrp_eur: 140,
    links_compra: [
      { tienda: "nike_es", url: "https://www.nike.com/es/t/caitlin-1-caitlin-blue-zapatillas-de-baloncesto-VUSxa3ht/IH7423-400", precio_actual: 139.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-04" }, // 2026-10-04: ya a la venta en Nike ES, IH7423-400 adulto, 11 de 16 tallas
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/nike/caitlin-clark-1-racer-blue-multi-color", precio_actual: 129.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" }, // 2026-10-04: JSON-LD InStock, SKU IH7423-400
    ],
  },
  // ─────────────────────────────────────────────────────────────────
  // NIKE A'TWO — Segunda signature A'ja Wilson (WNBA MVP)
  // ─────────────────────────────────────────────────────────────────
  {
    id: "nike-atwo",
    slug: "nike-atwo",
    marca: "Nike",
    modelo: "A'Two",
    generacion: 2,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "A'ja Wilson",
    tecnologia_clave: ["Cushlon 3.0 de longitud completa", "Zoom Air en el antepié", "Upper textil con refuerzos moldeados", "Contrafuerte de talón externo"],
    predecesor_id: "nike-aone",
    sucesor_id: null,
    peso_real_g: 370,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "synthetic+tpu",
    puntuaciones: {
      traccion: 9, amortiguacion: 9, respuesta: 6,
      soporte_lateral: 8, estabilidad: 7, peso_score: 7,
      durabilidad_outdoor: 3, ventilacion: 5,
    },
    categoria_principal: "cushion-focused",
    tags: ["signature", "mujer", "moderna"],
    ideal_para: {
      posiciones: ["alero", "ala-pivot", "pivot"],
      peso_jugador_kg: [65, 110],
      estilos: ["equilibrado", "potente"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen:
      "La Nike A'Two es la segunda signature de A'ja Wilson (3x MVP WNBA), sucesora de la aclamada A'One (WearTesters 8/10). Mantiene la filosofia de cushion comodo y soporte para jugadoras y jugadores versatiles de interior, con Cushlon 3.0 de longitud completa y Zoom en el antepié. Las reviews (HoopsGeek la agrega en 8,4/10 con tres análisis) destacan su comodidad, la protección ante impactos y el agarre en pista limpia; lo que se le critica es que la espuma es blanda y poco reactiva, y que la suela no aguanta el exterior.",
    pros: [
      "Signature de A'ja Wilson, 3x MVP de la WNBA",
      "Amortiguación mullida y muy protectora ante impactos",
      "Gran tracción en pista limpia (paradas en seco)",
      "Talón bien sujeto con contrafuerte externo",
    ],
    contras: [
      "Espuma blanda: poco reactiva y algo inestable en el talón",
      "Coge polvo: hay que limpiar la suela a menudo",
      "Suela blanda que se gasta rápido en exterior",
      "Ventilación limitada",
    ],
    veredicto:
      "Si te gusto la A'One o buscas una signature comoda y con soporte para juego versatil de interior, la A'Two es la evolución natural: más mullida y protectora, a cambio de menos respuesta. Para aleros y jugadores de interior que valoran la comodidad; si eres un base explosivo, hay opciones más reactivas.",
    imagen_principal: "/shoes/nike-atwo.webp",
    imagenes: [],
    fuentes: [{ tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/nike-atwo/", fecha: "2026-10-19" }],
    ultima_actualizacion: "2026-06-30",
    precio_msrp_eur: 140,
    links_compra: [
      { tienda: "nike_es", url: "https://www.nike.com/es/t/atwo-apink-shoe-zapatillas-de-baloncesto-de-aja-wilson-ItyUbdSB/IH1135-600", precio_actual: 139.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-06-30" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=nike+a%27two+wilson&tag=canchazapa-21", precio_actual: 140, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-30" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 63. Jordan Tatum 4 — Tatum signature, cushion premium
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "jordan-tatum-4",
    slug: "jordan-tatum-4",
    marca: "Jordan",
    modelo: "Tatum 4",
    generacion: 4,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Jayson Tatum",
    tecnologia_clave: ["Full-length Cushlon 3.0", "Forefoot Zoom Air unit", "Synthetic upper"],
    predecesor_id: "jordan-tatum-3",
    sucesor_id: "jordan-tatum-5",

    peso_real_g: 351,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "synthetic",

    puntuaciones: {
      traccion: 8,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 8,
      durabilidad_outdoor: 5,
      ventilacion: 9,
    },
    categoria_principal: "balanced",
    tags: ["low-top", "signature", "cushion", "versatil", "reactiva"],

    ideal_para: {
      posiciones: ["alero", "escolta", "base"],
      peso_jugador_kg: [65, 100],
      estilos: ["equilibrado", "explosivo", "tirador"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },

    resumen:
      "La Jordan Tatum 4 es la zapatilla signature más madura de Jayson Tatum. Zoom Air en el antepié sobre Cushlon 3.0 de longitud completa y un upper sintético preciso. La combinación perfecta para aleros que necesitan un calzado versátil sin renunciar al cushion.",
    pros: [
      "Zoom Air de gran volumen en el antepié sobre Cushlon 3.0",
      "Knit upper: sujeción precisa sin puntos de presión",
      "Buen soporte lateral para un low-top",
      "Precio competitivo para su nivel tecnológico",
    ],
    contras: [
      "Sin versión mid — solo disponible como low-top",
      "Peso algo superior a otras opciones speed de Nike",
      "Outsole puede desgastarse rápido en exterior",
    ],
    veredicto:
      "Para aleros y escoltas que quieren un calzado con cushion serio sin el precio de la LeBron o la Kobe Protro. La Tatum 4 es una compra inteligente cuando se encuentra rebajada — probablemente la mejor relación calidad-precio de la línea Jordan signature en 2025.",

    imagen_principal: "/shoes/jordan-tatum-4.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/jordan-tatum-4-performance-review/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/jordan-tatum-4/" },
    ],
    ultima_actualizacion: "2026-06-13",

    precio_msrp_eur: 129.99,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA56002580%2F", precio_actual: 90.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-29" },
      { tienda: "amazon_es", url: "https://www.amazon.es/Tatum-Zapatillas-baloncesto-universitario-University/dp/B0GDJXDFTM?tag=canchazapa-21", precio_actual: 209.51, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: solo un vendedor de EE. UU. con entrega en noviembre (reventa)
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/jordan/tatum-4-green-glow-green-glow-black", precio_actual: 89.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 65. Nike Giannis Immortality 5 — Gama media Giannis, accesible
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-giannis-immortality-5",
    slug: "nike-giannis-immortality-5",
    marca: "Nike",
    modelo: "Giannis Immortality 5",
    generacion: 5,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Giannis Antetokounmpo",
    tecnologia_clave: ["foam cushion", "rubber outsole", "mesh upper"],
    predecesor_id: "nike-giannis-immortality-3",
    sucesor_id: null,

    peso_real_g: 383, // RunRepeat, laboratorio (2-nov-2026)
    altura: "low",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 8,
      amortiguacion: 7,
      respuesta: 7,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 7,
      durabilidad_outdoor: 8,
      ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["trending","low-top", "signature", "accesible", "gama-baja"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 100],
      estilos: ["equilibrado", "equilibrado", "equilibrado"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },

    resumen:
      "La Giannis Immortality 5 es la línea de entrada al ecosistema de calzado de Giannis. Sin tecnología Zoom Air, pero con foam decente, outsole de buen agarre y upper mesh transpirable. Perfecta para jugadores recreativos, principiantes o quienes tienen presupuesto ajustado.",
    pros: [
      "Precio excelente para una zapatilla con licencia NBA",
      "Outsole con buen agarre en pista cubierta",
      "Ligera para el precio",
      "Upper mesh transpirable",
    ],
    contras: [
      "Sin Zoom Air — cushion básico",
      "No apta para juego intensivo o jugadores pesados",
      "Soporte lateral mínimo",
    ],
    veredicto:
      "La mejor opción económica con respaldo de una marca premium. Para juego recreativo, entrenos o como segunda zapatilla, la Immortality 5 es una opción sólida y asequible. Para juego competitivo, invierte en la Freak 7 o la Tatum 4.",

    imagen_principal: "/shoes/nike-giannis-immortality-5.avif",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-giannis-immortality-5-review/" },
    ],
    ultima_actualizacion: "2026-05-29",

    oculto: true, // 22-nov: 1 talla en su única afiliada (ECI), 3 o menos desde el 10-nov
    precio_msrp_eur: 90,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA56814362%2F", precio_actual: 89.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-29" },
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fnike%2Fzapatillas-de-baloncesto-nike-giannis-immortality-5-hombre-amarillo-177952.html", precio_actual: 89.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 66. Nike GT Cut Academy 2 — Gama media del GT Cut, versátil
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-gt-cut-academy-2",
    slug: "nike-gt-cut-academy-2",
    marca: "Nike",
    modelo: "GT Cut Academy 2",
    generacion: 2,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: undefined,
    tecnologia_clave: ["Air Zoom unit en el antepié", "foam cushion", "rubber outsole multidireccional", "synthetic upper"],
    predecesor_id: null,
    sucesor_id: null,

    peso_real_g: 343,
    altura: "low",
    horma: "estrecha",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "synthetic",

    puntuaciones: {
      traccion: 9,
      amortiguacion: 7,
      respuesta: 7,
      soporte_lateral: 6,
      estabilidad: 6,
      peso_score: 8,
      durabilidad_outdoor: 6,
      ventilacion: 7,
    },
    categoria_principal: "responsive",
    tags: ["low-top", "accesible", "gama-media", "versatil", "agarre"],

    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 90],
      estilos: ["explosivo", "equilibrado", "equilibrado"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },

    resumen:
      "La GT Cut Academy 2 lleva el outsole herringbone multidireccional de la GT Cut 4 a un precio más accesible. Con una unidad Air Zoom solo en el antepié (sin ZoomX ni Strobel) y con agarre excepcional gracias al patrón de outsole del GT Cut. Ideal para jugadores que priorizan el agarre y la agilidad sin pagar precio premium.",
    pros: [
      "Outsole inspirado en el GT Cut 4: agarre multidireccional sobresaliente",
      "Precio muy competitivo",
      "Perfil bajo y ligero para jugadores de velocidad",
      "Buena durabilidad para el precio",
    ],
    contras: [
      "Solo una unidad Zoom en el antepié: cushion básico comparado con el GT Cut 4",
      "Upper sintético menos transpirable que mesh",
      "No tan reactiva como la versión premium",
    ],
    veredicto:
      "Si quieres el agarre del GT Cut 4 sin el gasto, la GT Cut Academy 2 es la respuesta. Perfecta para jugadores de velocidad con presupuesto ajustado o para uso en entrenos intensivos. La relación calidad-precio es excepcional a su precio.",

    imagen_principal: "/shoes/nike-gt-cut-academy-2.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-gt-cut-academy/" },
    ],
    ultima_actualizacion: "2026-05-29",
    oculto: true,

    precio_msrp_eur: 100,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA56001016%2F", precio_actual: 69.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-29" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=nike+gt+cut+academy+2&tag=canchazapa-21", precio_actual: 116.71, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-11-03" },
      { tienda: "amazon_es", url: "https://www.amazon.es/Phantom-Academy-Sneaker-Glacier-Black-Yellow/dp/B0B24ZMTX6/ref=sr_1_3?tag=canchazapa-21", precio_actual: 69, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-18" }, // w17 18-sep: es OTRO producto (la ficha enlazaba una busqueda)
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 67. Puma Stewie 4 — Breanna Stewart signature, versatil para interiores
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "puma-stewie-4",
    slug: "puma-stewie-4",
    marca: "Puma",
    modelo: "Stewie 4",
    generacion: 4,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Breanna Stewart",
    tecnologia_clave: ["NITROFOAM + ProFoam", "PWRTAPE (refuerzo del upper)", "engineered woven mesh upper", "patrón de tracción floral de alta abrasión"],
    predecesor_id: null,
    sucesor_id: "puma-stewie-5",

    peso_real_g: 385,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "synthetic",

    puntuaciones: {
      traccion: 9,
      amortiguacion: 9,
      respuesta: 8,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 7,
      durabilidad_outdoor: 8,
      ventilacion: 8,
    },
    categoria_principal: "cushion-focused",
    tags: ["mujer", "signature", "estable", "potente", "versatil"],

    ideal_para: {
      posiciones: ["alero", "ala-pivot", "pivot"],
      peso_jugador_kg: [65, 100],
      estilos: ["equilibrado", "potente", "potente"],
    },
    no_recomendada_para: {
      posiciones: ["base"],
      estilos: ["explosivo"],
    },

    resumen:
      "La Puma Stewie 4 es la zapatilla signature de Breanna Stewart (MVP WNBA), ahora disponible para todos. Nitrofoam para cushion consistente, outsole de patrón floral de alta abrasión para tracción en pista cubierta, y corte low. Una opción mid-range sólida para jugadores físicos.",
    pros: [
      "Nitrofoam: cushion reactivo y duradero",
      "Outsole de patrón floral con buen agarre en pista cubierta",
      "Low-top: soporte de tobillo justo",
      "Precio competitivo para zapatilla con Nitrofoam",
    ],
    contras: [
      "No tan ligera como las opciones speed",
      "Upper de malla tejida técnica (engineered woven mesh): correcto, sin destacar en ligereza",
      "Estética predominantemente femenina en algunos colorways",
    ],
    veredicto:
      "Una opción sólida y a menudo ignorada en el catálogo Puma. Si juegas en posiciones de interior y buscas Nitrofoam a un precio razonable, la Stewie 4 compite de tú a tú con la Freak 7 y la Curry 13. Merece más atención de la que recibe.",

    imagen_principal: "/shoes/puma-stewie-4.webp",
    imagenes: [],

    fuentes: [
      { tipo: "evaluacion-propia" },
    ],
    ultima_actualizacion: "2026-05-29",

    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0FGV6TSS8?tag=canchazapa-21", precio_actual: 58.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-08-06" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 68. Jordan Zion 4 — potencia y cushion para interiores grandes
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "jordan-zion-4",
    slug: "jordan-zion-4",
    marca: "Jordan",
    modelo: "Zion 4",
    generacion: 4,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Zion Williamson",
    tecnologia_clave: ["Cushlon 3.0 drop-in midsole", "Full-length parabolic Air Zoom strobel", "Computationally designed outsole", "reinforced upper"],
    predecesor_id: null,
    sucesor_id: null,

    peso_real_g: 408,
    altura: "low",
    horma: "estrecha",
    drop_mm: 7,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",

    puntuaciones: {
      traccion: 8,
      amortiguacion: 9,
      respuesta: 7,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 6,
      durabilidad_outdoor: 3,
      ventilacion: 8,
    },
    categoria_principal: "cushion-focused",
    tags: ["low-top", "signature", "potente", "interior", "amortiguacion-maxima"],

    ideal_para: {
      posiciones: ["ala-pivot", "pivot"],
      peso_jugador_kg: [90, 140],
      estilos: ["potente"],
    },
    no_recomendada_para: {
      posiciones: ["base", "escolta"],
      estilos: ["explosivo"],
    },

    resumen:
      "La Jordan Zion 4 está diseñada para jugadores corpulentos que necesitan máxima protección y estabilidad. Con Cushlon 3.0 drop-in sobre un Air Zoom strobel de largo completo y una base reforzada, ofrece el cushion que necesita un jugador físico. Ojo con la horma: es estrecha y de poco volumen, con pie ancho sube media talla. Precio muy competitivo en rebajas.",
    pros: [
      "Cushlon 3.0 drop-in + Air Zoom strobel de largo completo: mucho cushion para interiores pesados",
      "Base ultra estable para jugadores de más de 90 kg",
      "Base estable pensada para juego físico",
      "Excelente tracción (suela diseñada computacionalmente)",
      "Suele encontrarse rebajada — una de las mejores opciones para pivots",
    ],
    contras: [
      "Muy pesada (~425g) — no apta para jugadores de velocidad",
      "Respuesta limitada comparada con opciones más reactivas",
      "Ventilación justa para partidos largos",
      "Estética polarizadora",
      "Va estrecha y con poco volumen: con pie ancho, media talla o una más",
    ],
    veredicto:
      "Si juegas de pivot o ala-pivot y pesas más de 90 kg, la Zion 4 es una de las mejores protecciones para rodillas del mercado. No es para correr, es para dominar la pintura. Ojo con la talla: va estrecha, así que con pie ancho conviene probársela o subir media talla.",

    imagen_principal: "/shoes/jordan-zion-4.webp",
    imagenes: [],

    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/jordan-zion-4/" },
    ],
    ultima_actualizacion: "2026-05-29",
    oculto: true,

    precio_msrp_eur: 149.99,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/Nike-Zion-Zapatillas-baloncesto-FB1802-007/dp/B0DZVHLHXC?tag=canchazapa-21", precio_actual: 228.85, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-11" },
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012500269730.html", precio_actual: 115.39, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-07-01" }, // 18-sep: el item ya no existe en AliExpress
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 70. Jordan Luka 4 — Luka Doncic 4ª, versatilidad para guards/aleros
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "jordan-luka-4",
    slug: "jordan-luka-4",
    marca: "Jordan",
    modelo: "Luka 4",
    generacion: 4,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Luka Doncic",
    tecnologia_clave: ["Cushlon 3.0 midsole", "Forefoot Zoom Air unit", "IsoPlate", "Flightwire cables", "High-abrasion mesh upper", "herringbone outsole"],
    predecesor_id: "jordan-luka-3",
    sucesor_id: "jordan-luka-5",

    peso_real_g: 370,
    altura: "low",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",

    puntuaciones: {
      traccion: 10,
      amortiguacion: 9,
      respuesta: 9,
      soporte_lateral: 9,
      estabilidad: 9,
      peso_score: 7,
      durabilidad_outdoor: 6,
      ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["low-top", "signature", "equilibrado", "versatil", "zoom-air"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [70, 105],
      estilos: ["equilibrado", "tirador"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: [],
    },

    resumen:
      "La Jordan Luka 4 continúa la tradición de la línea Doncic: Zoom Air para cushion reactivo, upper de malla con Flightwire para comodidad, y soporte lateral sólido para ser low-top. Perfecta para guards y aleros que buscan un equilibrio entre amortiguación y respuesta. En rebajas es una auténtica ganga.",
    pros: [
      "Zoom Air: cushion reactivo y responsive",
      "Upper de malla con Flightwire: contención ligera y ajuste natural al pie",
      "Soporte lateral sólido para ser low-top",
      "Perfil equilibrado: serve para múltiples posiciones",
      "Suele encontrarse rebajada — excelente relación calidad-precio",
    ],
    contras: [
      "Algo más pesada que las opciones speed",
      "Upper de malla puede desgastarse más rápido en uso outdoor",
      "Respuesta no tan alta como Ja 3 o AE 3",
    ],
    veredicto:
      "Si buscas una zapatilla bien equilibrada para guards y aleros con Zoom Air a buen precio, la Luka 4 es difícil de superar en su rango de precio. La línea Doncic siempre ha ofrecido buen valor, y la 4ª edición no es excepción. Ideal para el jugador que busca confort y soporte sin sacrificar respuesta.",

    imagen_principal: "/shoes/jordan-luka-4.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/jordan-luka-4-review/" },
    ],
    ultima_actualizacion: "2026-05-29",

    precio_msrp_eur: 139.99,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA56824564%2F", precio_actual: 77.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-29" },
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-air-jordan-luka-4-gone-fishing.html", precio_actual: 109.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-23" },
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/jordan/luka-4-gone-ranching-summit-white-pine-green-canyon-gold", precio_actual: 90.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 71. Nike Book 1 — Devin Booker signature, shooter-oriented
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-book-1",
    slug: "nike-book-1",
    marca: "Nike",
    modelo: "Book 1",
    generacion: 1,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Devin Booker",
    tecnologia_clave: ["Zoom Air unit en el talón", "Cushlon foam", "herringbone outsole", "upper de cuero sintético tipo nubuck"],
    predecesor_id: null,
    sucesor_id: "nike-book-2",

    peso_real_g: 386,
    altura: "low",
    horma: "estrecha",
    drop_mm: 7,
    tipo_cierre: "cordones",
    material_superior: "leather+synthetic",

    puntuaciones: {
      traccion: 9,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 9,
      estabilidad: 8,
      peso_score: 7,
      durabilidad_outdoor: 7,
      ventilacion: 7,
    },
    categoria_principal: "responsive",
    tags: ["low-top", "signature", "tirador", "guards", "zoom-air"],

    ideal_para: {
      posiciones: ["escolta", "alero", "base"],
      peso_jugador_kg: [60, 90],
      estilos: ["tirador", "equilibrado"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },

    resumen:
      "La Nike Book 1 es la primera zapatilla signature de Devin Booker, diseñada para el jugador de perímetro que necesita respuesta, agarre y ligereza. Zoom Air en el talón, outsole herringbone y upper de cuero sintético tipo nubuck que abraza el pie. Suele encontrarse rebajada — una oportunidad increíble para su nivel de rendimiento.",
    pros: [
      "Zoom Air en el talón: buena protección de impacto para tiradores",
      "Outsole herringbone con excelente agarre en pista cubierta",
      "Upper de cuero sintético cómodo y de tacto premium",
      "Peso razonable para ser una low-top con Zoom",
      "Suele encontrarse rebajada — muy buen valor dentro del catálogo Nike",
    ],
    contras: [
      "Low-top: sin soporte de tobillo superior",
      "No ideal para jugadores físicos de más de 90 kg",
      "Amortiguación moderada (no es la prioridad en este modelo)",
    ],
    veredicto:
      "Si la encuentras rebajada, la Book 1 es probablemente una de las mejores compras del catálogo Nike para guards y escoltas. Zoom Air, tracción herringbone y comodidad del upper — todo lo que necesita un jugador de perímetro, a un precio que no tiene rival. El hecho de que sea la primera edición de Booker le da un punto de coleccionismo extra.",

    imagen_principal: "/shoes/nike-book-1.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-book-1-review/" },
    ],
    ultima_actualizacion: "2026-05-29",

    oculto: true, // 8-nov: menos de 4 tallas en su única afiliada
    precio_msrp_eur: 150, // tarifa europea (sneakerjagers, IM7615-001 y 10 colorways más). Antes 110 sin fuente
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-nike-book-1-valley.html", precio_actual: 129.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-05-31" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 72. Adidas Harden Vol 10 — James Harden, protección máxima para guards pesados
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "adidas-harden-vol-10",
    slug: "adidas-harden-vol-10",
    marca: "Adidas",
    modelo: "Harden Vol 10",
    generacion: 10,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "James Harden",
    tecnologia_clave: ["Light BOOST de longitud completa", "Lightstrike (borde)", "herringbone outsole", "mesh upper"],
    predecesor_id: "adidas-harden-vol-9",
    sucesor_id: "adidas-harden-vol-11",

    peso_real_g: 434,
    altura: "low",
    horma: "estrecha",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 10,
      amortiguacion: 9,
      respuesta: 9,
      soporte_lateral: 10,
      estabilidad: 10,
      peso_score: 5,
      durabilidad_outdoor: 6,
      ventilacion: 5,
    },
    categoria_principal: "cushion-focused",
    tags: ["trending","signature", "equilibrado", "guards"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [75, 110],
      estilos: ["equilibrado", "tirador"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: [],
    },

    resumen:
      "La Adidas Harden Vol 10 es la décima iteración de la línea de James Harden, con Light BOOST de longitud completa y un outsole herringbone que ofrece tracción sólida. Corte low (así la clasifica RunRepeat; HoopsGeek la da mid). Diseñada para el guard de físico que necesita cushion y soporte sin perder respuesta. Por precio compite en el segmento premium.",
    pros: [
      "Light BOOST: cushion cómodo con retorno suave y estable",
      "Soporte lateral elevado",
      "Outsole herringbone con buena tracción",
      "Diseño equilibrado para el guard de físico",
    ],
    contras: [
      "Precio premium para un modelo mid-range en prestaciones",
      "Algo más pesada que la competencia directa",
      "Estética que puede no gustar a todos",
    ],
    veredicto:
      "La Harden 10 es la zapatilla definitiva para el guard que pesa entre 85-105 kg y busca Light BOOST con buen soporte lateral. Compite con la Luka 5 y la Curry 13 en el mismo rango. Si valoras el equilibrio entre cushion, respuesta y soporte lateral, la Harden 10 es una elección sólida.",

    imagen_principal: "/shoes/adidas-harden-vol-10.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/adidas-harden-vol-10-performance-review/" },
    ],
    ultima_actualizacion: "2026-05-29",

    precio_msrp_eur: 159.99,
    links_compra: [
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fadidas-zapatilla-baloncesto-harden-volume-10-jq9422-1001111481-p", precio_actual: 94.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "adidas_es", url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Fzapatilla-harden-volume-10%2FKH9153.html", precio_actual: 160, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: 22 tallas en la página
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-adidas-harden-vol-10-aquamarine.html", precio_actual: 149.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-18" },
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-adidas-harden-vol-10-joker.html", precio_actual: 119.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: Joker, 4 tallas
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fadidas-zapatilla-baloncesto-harden-volume-10-ki1605-1001135121-p", precio_actual: 107.19, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: KI1605, 10 tallas
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 74. NIKE KD 17 — Durant signature, cushion equilibrado
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-kd-17",
    slug: "nike-kd-17",
    marca: "Nike",
    modelo: "KD 17",
    generacion: 17,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Kevin Durant",
    tecnologia_clave: ["Forefoot Zoom Air", "Air Strobel heel", "Engineered mesh upper with plastic overlays"],
    predecesor_id: null,
    sucesor_id: "nike-kd-18",
    peso_real_g: 391,
    altura: "low",
    horma: "normal",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 10,
      amortiguacion: 9,
      respuesta: 8,
      soporte_lateral: 9,
      estabilidad: 9,
      peso_score: 6,
      durabilidad_outdoor: 4,
      ventilacion: 9,
    },
    categoria_principal: "balanced",
    tags: ["signature", "tope-de-gama", "moderna"],
    ideal_para: {
      posiciones: ["alero", "escolta", "ala-pivot"],
      peso_jugador_kg: [70, 100],
      estilos: ["equilibrado", "tirador", "explosivo"],
      lesiones_compatibles: ["rodillas"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: [] },
    resumen: "La penúltima signature de Kevin Durant combina Zoom Air en el antepié y Air Strobel en el talón con un upper de malla y refuerzos de plástico. Muy equilibrada en todos los parámetros, perfecta para aleros versátiles.",
    pros: ["Muy equilibrada en todas las métricas", "Ligera para su cushion", "Cómoda desde el primer día"],
    contras: ["Durabilidad outdoor limitada", "Tracción puede perder agarre con polvo"],
    veredicto: "Una de las zapatillas más equilibradas del mercado. Ideal para aleros que quieren un poco de todo sin sacrificar nada.",
    imagen_principal: "/shoes/nike-kd-17.webp",
    imagenes: [],
    fuentes: [{ tipo: "weartesters", url: "https://weartesters.com/nike-kd-17-review/" }],
    ultima_actualizacion: "2026-05-18",
    oculto: true, // 8-nov: menos de 4 tallas en su única afiliada
    precio_msrp_eur: 160,
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-nike-kd-17-all-star.html", precio_actual: 149.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-23" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 75. NIKE D.O.N. ISSUE 6 — Donovan Mitchell, budget signature
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "adidas-don-issue-6",
    slug: "adidas-don-issue-6",
    marca: "Adidas",
    modelo: "D.O.N. Issue 6",
    generacion: 6,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Donovan Mitchell",
    tecnologia_clave: ["Lightstrike (talón y base)", "Lightstrike Pro (antepié)", "herringbone outsole"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 370,
    altura: "low",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 7,
      durabilidad_outdoor: 3,
      ventilacion: 7,
    },
    categoria_principal: "traction-king",
    tags: ["signature", "value-premium", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 90],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "Sexta entrega de la línea signature de Donovan Mitchell. Destaca por su tracción herringbone excepcional y su precio asequible para ser una firma de jugador NBA.",
    pros: ["Tracción de primer nivel", "Sujeción y soporte muy fiables", "Precio competitivo para signature"],
    contras: ["Algo pesada", "Cushion solo correcto, no destacado"],
    veredicto: "Para jugadores que priorizan el agarre en pista cubierta (para la calle no: su suela es de interior). Una de las mejores relaciones calidad-precio en signatures.",
    imagen_principal: "/shoes/adidas-don-issue-6.webp",
    imagenes: [],
    fuentes: [{ tipo: "weartesters", url: "https://weartesters.com/adidas-don-issue-6-review/" }],
    ultima_actualizacion: "2026-05-18",
    precio_msrp_eur: 130, // tarifa europea (sneakerjagers, JQ2249). Antes 110 sin fuente
    links_compra: [
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fzapatillas-de-baloncesto-adulto-adidas-d-o-n-issue-6-verde-blanco%2F372429%2Fm8968268", precio_actual: 71.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 76. PUMA SCOOT ZEROS — Scoot Henderson, ultra ligera
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "puma-scoot-zeros",
    slug: "puma-scoot-zeros",
    marca: "Puma",
    modelo: "Scoot Zeros",
    generacion: 1,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Scoot Henderson",
    tecnologia_clave: ["ProFoam EVA", "herringbone"],
    predecesor_id: null,
    sucesor_id: "puma-scoot-zeros-2",
    peso_real_g: 310,
    altura: "low",
    horma: "normal",
    drop_mm: 7,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 8,
      amortiguacion: 7,
      respuesta: 9,
      soporte_lateral: 6,
      estabilidad: 6,
      peso_score: 10,
      durabilidad_outdoor: 6,
      ventilacion: 9,
    },
    categoria_principal: "responsive",
    tags: ["signature", "ligera", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 85],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot", "ala-pivot"], estilos: ["potente"] },
    resumen: "Primera signature de Scoot Henderson, uno de los bases más explosivos de la NBA. Ultra ligera con una mediasuela de ProFoam EVA densa y estable: respuesta directa y court feel, con cushion modesto.",
    pros: ["Extremadamente ligera", "Muy buena ventilación", "Respuesta excelente para bases explosivos"],
    contras: ["Poco soporte lateral para jugadores grandes", "Durabilidad outdoor mejorable"],
    veredicto: "La elección perfecta para bases ligeros que buscan velocidad y respuesta. No apta para jugadores potentes.",
    imagen_principal: "/shoes/puma-scoot-zeros.webp",
    imagenes: [],
    fuentes: [{ tipo: "weartesters", url: "https://weartesters.com/puma-scoot-zero-review/" }],
    ultima_actualizacion: "2026-05-18",
    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0D7MD6CKV?tag=canchazapa-21", precio_actual: 58.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-03" },
      { tienda: "amazon_es", url: "https://www.amazon.es/PUMA-Scoot-Zeros-baloncesto-Aguamarina/dp/B0DLTHGWF1/ref=sr_1_1?tag=canchazapa-21", precio_actual: 82, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-18" }, // w17 18-sep: es OTRO producto (la ficha enlazaba una busqueda)
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 77. NIKE PG 7 — Paul George, budget traction king
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "adidas-dame-8",
    slug: "adidas-dame-8",
    marca: "Adidas",
    modelo: "Dame 8",
    generacion: 8,
    año_lanzamiento: 2023,
    genero: "unisex",
    signature_player: "Damian Lillard",
    tecnologia_clave: ["Bounce Pro (doble densidad)", "shank interno", "herringbone modificado"],
    predecesor_id: null,
    sucesor_id: "adidas-dame-9",
    peso_real_g: 410,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 8,
      amortiguacion: 8,
      respuesta: 9,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 6,
      durabilidad_outdoor: 7,
      ventilacion: 8,
    },
    categoria_principal: "responsive",
    tags: ["signature", "value-premium"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 85],
      estilos: ["explosivo", "tirador", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "La Dame 8 con Bounce Pro es una de las zapatillas más rápidas de Adidas. Reactiva y con buena tracción herringbone.",
    pros: ["Respuesta excelente", "Buena ventilación"],
    contras: ["Cushion modesto para jugadores pesados", "Soporte lateral básico"],
    veredicto: "Perfecta para bases tiradores que quieren velocidad y reactividad a buen precio.",
    imagen_principal: "/shoes/adidas-dame-8.webp",
    imagenes: [],
    fuentes: [{ tipo: "weartesters", url: "https://weartesters.com/adidas-dame-8-review/" }],
    ultima_actualizacion: "2026-05-18",
    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0B6GM83PV?tag=canchazapa-21", precio_actual: 65, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" }, // s52 21-sep: la ficha no tenia NI UN enlace. "adidas Dame 8, Zapatillas Unisex Adulto", Departamento Unisex adulto, add-to-cart-button, 68,25 EUR
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 79. NIKE ZOOM FREAK 5 — Giannis, balanced traction
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-zoom-freak-5",
    slug: "nike-zoom-freak-5",
    marca: "Nike",
    modelo: "Zoom Freak 5",
    generacion: 5,
    año_lanzamiento: 2023,
    genero: "unisex",
    signature_player: "Giannis Antetokounmpo",
    tecnologia_clave: ["Zoom Air", "herringbone", "wide base"],
    predecesor_id: null,
    sucesor_id: "nike-zoom-freak-6",
    peso_real_g: 345,
    altura: "low",
    horma: "estrecha",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 10,
      amortiguacion: 9,
      respuesta: 7,
      soporte_lateral: 9,
      estabilidad: 9,
      peso_score: 8,
      durabilidad_outdoor: 4,
      ventilacion: 6,
    },
    categoria_principal: "cushion-focused",
    tags: ["signature", "tope-de-gama"],
    ideal_para: {
      posiciones: ["ala-pivot", "pivot", "alero"],
      peso_jugador_kg: [85, 130],
      estilos: ["potente", "equilibrado"],
      lesiones_compatibles: ["rodillas"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen: "Diseñada para la potencia de Giannis. Base ultra ancha, soporte lateral masivo y tracción de élite. Para jugadores grandes que dominan la pintura.",
    pros: ["Soporte lateral excepcional", "Tracción de primer nivel", "Estabilidad máxima para jugadores pesados"],
    contras: ["Muy pesada", "Poco court feel", "No apta para juego explosivo"],
    veredicto: "La mejor opción para pívots y ala-pívots potentes que necesitan estabilidad máxima.",
    imagen_principal: "/shoes/nike-zoom-freak-5.webp",
    imagenes: [],
    fuentes: [{ tipo: "weartesters", url: "https://weartesters.com/nike-zoom-freak-5-review/" }],
    ultima_actualizacion: "2026-05-18",
    oculto: true, // 8-nov: menos de 4 tallas en su única afiliada
    precio_msrp_eur: 140,
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-nike-zoom-freak-5-antetokounmpo-oreo.html", precio_actual: 84.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-23" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 80. ADIDAS EXHIBIT A — budget responsive, escolta/alero
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "adidas-exhibit-a",
    slug: "adidas-exhibit-a",
    marca: "Adidas",
    modelo: "Exhibit A",
    generacion: 1,
    año_lanzamiento: 2022,
    genero: "unisex",
    tecnologia_clave: ["Lightstrike", "herringbone"],
    predecesor_id: null,
    sucesor_id: "adidas-exhibit-b",
    peso_real_g: 350,
    altura: "low",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 6,
      amortiguacion: 6,
      respuesta: 7,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 8,
      durabilidad_outdoor: 2,
      ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["budget", "moderna"],
    ideal_para: {
      posiciones: ["escolta", "alero", "base"],
      peso_jugador_kg: [65, 90],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "Zapatilla de gama media de Adidas muy equilibrada. Ligera, transpirable y con buena tracción herringbone. Una de las mejores opciones budget de la marca.",
    pros: ["Buen precio", "Muy transpirable", "Tracción sólida"],
    contras: ["Cushion básico", "No destaca en nada en concreto"],
    veredicto: "Buena opción para jugadores con presupuesto ajustado que buscan una zapatilla equilibrada y transpirable.",
    imagen_principal: "/shoes/adidas-exhibit-a.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia" },
    ],
    ultima_actualizacion: "2026-05-29",
    precio_msrp_eur: 80,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B097TW3DJ9?tag=canchazapa-21", precio_actual: 306.0, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: re-verificado
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=adidas+exhibit+a+baloncesto&tag=canchazapa-21", precio_actual: 67.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 81. ADIDAS EXHIBIT B — mid-budget responsive
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "adidas-exhibit-b",
    slug: "adidas-exhibit-b",
    marca: "Adidas",
    modelo: "Exhibit B",
    generacion: 2,
    año_lanzamiento: 2022,
    genero: "unisex",
    tecnologia_clave: ["Lightstrike", "herringbone"],
    predecesor_id: "adidas-exhibit-a",
    sucesor_id: null,
    peso_real_g: 340,
    altura: "mid",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 8,
      amortiguacion: 7,
      respuesta: 8,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 8,
      durabilidad_outdoor: 7,
      ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["value-premium", "moderna"],
    ideal_para: {
      posiciones: ["escolta", "alero", "base"],
      peso_jugador_kg: [65, 90],
      estilos: ["equilibrado", "explosivo", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "Versión mejorada del Exhibit A con Lightstrike. Más reactiva y ligera que su predecesora, manteniendo el buen precio.",
    pros: ["Mejor cushion que la Exhibit A", "Ligera y transpirable", "Precio muy competitivo"],
    contras: ["Cushion todavía modesto", "Soporte lateral básico"],
    veredicto: "El upgrade perfecto del Exhibit A. Más cushion y reactividad por poco más de precio.",
    imagen_principal: "/shoes/adidas-exhibit-b.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-18",
    precio_msrp_eur: 95,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B09RQG4VWL?tag=canchazapa-21", precio_actual: 119.91, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=adidas+exhibit+b+baloncesto&tag=canchazapa-21", precio_actual: 75, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 82. NIKE KYRIE INFINITY 2 — budget tracción alta
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-kyrie-infinity",
    slug: "nike-kyrie-infinity",
    marca: "Nike",
    modelo: "Kyrie Infinity",
    generacion: 1,
    año_lanzamiento: 2022,
    genero: "unisex",
    tecnologia_clave: ["Zoom Air", "360° traction"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 360,
    altura: "low",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9,
      amortiguacion: 9,
      respuesta: 9,
      soporte_lateral: 9,
      estabilidad: 8,
      peso_score: 8,
      durabilidad_outdoor: 8,
      ventilacion: 8,
    },
    categoria_principal: "traction-king",
    tags: ["value-premium", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 85],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "La Kyrie Infinity tiene la misma tracción 360° que hizo famosa la línea Kyrie. Gran opción budget para bases que priorizan agarre y reactividad.",
    pros: ["Tracción 360° excepcional", "Buena respuesta", "Precio accesible"],
    contras: ["Estabilidad algo baja en comparación con otras Kyrie", "Cushion básico"],
    veredicto: "Para bases que necesitan cambios de dirección rápidos y agarre constante a buen precio.",
    imagen_principal: "/shoes/nike-kyrie-infinity.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-kyrie-infinity-review/" },
    ],
    ultima_actualizacion: "2026-06-05",
    precio_msrp_eur: 130, // tarifa europea (sneakerjagers, «Aluminum», 2022). Antes 100 sin fuente
    links_compra: [
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fzapatillas-de-baloncesto-nike-kyrie-infinity-hombre%2F60c01261-32b4-4f18-a661-3eb55686beb4%2Fc1", precio_actual: 88, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-05" },
      { tienda: "joom", url: "https://www.joom.com/es/products/68c8408465f3e3012396c5e7", precio_actual: 131, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-06-05" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 83. JORDAN xxxviii (38) — alto cushion, alero/pivot ligero
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "jordan-xxxviii",
    slug: "jordan-xxxviii",
    marca: "Jordan",
    modelo: "Air Jordan 38",
    generacion: 38,
    año_lanzamiento: 2023,
    genero: "unisex",
    tecnologia_clave: ["Full-length Zoom Strobel", "Full-length Cushlon 3.0", "X-Plate", "Herringbone traction"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 396,
    altura: "high",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9,
      amortiguacion: 9,
      respuesta: 8,
      soporte_lateral: 9,
      estabilidad: 9,
      peso_score: 6,
      durabilidad_outdoor: 3,
      ventilacion: 8,
    },
    categoria_principal: "cushion-focused",
    tags: ["tope-de-gama", "moderna"],
    ideal_para: {
      posiciones: ["alero", "ala-pivot"],
      peso_jugador_kg: [75, 105],
      estilos: ["equilibrado", "potente"],
      lesiones_compatibles: ["rodillas"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen: "La línea Air Jordan en su 38ª edición ofrece Zoom Strobel completo con Cushlon 3.0 para un cushion premium. Ideal para aleros y ala-pívots que buscan protección y estilo.",
    pros: ["Cushion premium", "Muy buena estabilidad", "Icónico diseño Jordan"],
    contras: ["Algo pesada", "Durabilidad outdoor limitada", "Precio alto"],
    veredicto: "Para el jugador que quiere el look y el rendimiento Jordan en una posición versátil. Premium en todo.",
    imagen_principal: "/shoes/jordan-xxxviii.webp",
    imagenes: [],
    fuentes: [{ tipo: "weartesters", url: "https://weartesters.com/jordan-38-review/" }],
    ultima_actualizacion: "2026-05-18",
    oculto: true, // 22-oct: su único enlace era la AJ 38 Low (FD2325) y sin Marcas+
    precio_msrp_eur: 200, // tarifa europea (sneakerjagers, DZ3356-106 y 3 colorways más). Antes 180 sin fuente
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005008505878749.html", precio_actual: 118.39, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // 22-oct: FD2325-107 = AJ 38 LOW PF «Royalty» (otro corte) y tienda sin sello Marcas+
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 84. UA JET 23 — budget UA, tracción sólida
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "ua-jet-23",
    slug: "ua-jet-23",
    marca: "Under Armour",
    modelo: "Jet 23",
    generacion: 23,
    año_lanzamiento: 2023,
    genero: "unisex",
    tecnologia_clave: ["Full-length UA Micro G midsole", "Rubber outsole with anatomical traction pattern", "Mixed-material upper"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 380,
    altura: "low",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 8,
      amortiguacion: 7,
      respuesta: 6,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 7,
      durabilidad_outdoor: 8,
      ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["budget", "moderna"],
    ideal_para: {
      posiciones: ["alero", "ala-pivot", "escolta"],
      peso_jugador_kg: [70, 100],
      estilos: ["equilibrado", "potente"],
    },
    no_recomendada_para: { posiciones: [], estilos: ["explosivo"] },
    resumen: "La línea budget de Under Armour con buena durabilidad outdoor. UA Micro G ofrece cushion suficiente para el precio. Ideal para jugadores que buscan una zapatilla fiable sin gastar mucho.",
    pros: ["Excelente precio", "Buena durabilidad outdoor", "Tracción sólida"],
    contras: ["Cushion básico", "No destaca en respuesta", "Algo pesada"],
    veredicto: "La opción más asequible y fiable de UA. Para jugadores con presupuesto ajustado que juegan en pistas mixtas.",
    imagen_principal: "/shoes/ua-jet-23.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia" },
    ],
    ultima_actualizacion: "2026-05-29",
    oculto: true,
    precio_msrp_eur: 75,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0BGQQH4J2?tag=canchazapa-21", precio_actual: 41.95, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-08-06" }, // w17 18-sep: es otra variante (corte o segmento)
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Funder-armour%2Fzapatillas-de-baloncesto-under-armour-jet-23-negro-67594.html", precio_actual: 50.99, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: el producto ya no existe (redirige a la portada de la marca)
    ],
  },
  {
    id: "ua-jet-25",
    slug: "ua-jet-25",
    marca: "Under Armour",
    modelo: "Jet '25",
    generacion: 25,
    año_lanzamiento: 2025,
    genero: "unisex",
    tecnologia_clave: ["Micro G", "Suela de goma", "Malla transpirable"],
    predecesor_id: "ua-jet-23",
    sucesor_id: null,
    peso_real_g: 380,
    altura: "mid",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 8, amortiguacion: 7, respuesta: 6,
      soporte_lateral: 7, estabilidad: 7, peso_score: 7,
      durabilidad_outdoor: 8, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["budget", "equipo", "moderna"],
    ideal_para: {
      posiciones: ["alero", "ala-pivot", "pivot"],
      peso_jugador_kg: [65, 105],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: ["explosivo"] },
    resumen:
      "La UA Jet '25 es la zapatilla de baloncesto de iniciacion de Under Armour para 2025: confort, durabilidad y soporte de media cana a precio budget. Malla transpirable y suela de goma que resiste el desgaste, ideal para empezar, entrenar o jugar recreativo sin gastar mucho. Sucesora de la Jet 23.",
    pros: [
      "Precio de iniciacion muy ajustado",
      "Suela de goma resistente (aguanta exterior)",
      "Soporte de tobillo de media cana",
      "Malla transpirable",
    ],
    contras: [
      "Pesada y poco reactiva para guards",
      "Cushion basico sin espuma premium",
      "No para competicion de nivel",
    ],
    veredicto:
      "Para iniciacion, entrenamiento o juego recreativo con presupuesto ajustado, la Jet '25 cumple. Si buscas reactividad o rendimiento de competicion, sube de gama.",
    imagen_principal: "/shoes/ua-jet-25.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-12",
    precio_msrp_eur: 90,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA57852356%2F", precio_actual: 62.99, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-29" }, // ECI 16-sep: 404
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Funder-armour%2Fzapatillas-de-baloncesto-under-armour-jet-25-blanco-154243.html", precio_actual: 63, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0G2YPQSLR?tag=canchazapa-21", precio_actual: 51.49, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-08-06" },
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA57852354-verde-pr-zapatillas-de-baloncesto-de-adulto-ua-jet-25-under-armour%2F", precio_actual: 89.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-23" }, // 2026-09-23: "De Adulto". El ID A57852356 da 404, este es el nuevo. OJO solo 2 de 13 tallas reales. Verificado por w27
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Funder-armour%2Fzapatillas-de-baloncesto-under-armour-jet-25-negro-149810.html", precio_actual: 49.50, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: 4 tallas
    ],
  },
  {
    id: "nike-team-hustle-d-12",
    slug: "nike-team-hustle-d-12",
    marca: "Nike",
    modelo: "Team Hustle D 12",
    generacion: 12,
    año_lanzamiento: 2024,
    genero: "gs",
    tecnologia_clave: ["Amortiguacion Phylon", "Cierre mixto cordon + velcro", "Suela de goma resistente"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 300,
    altura: "mid",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",
    puntuaciones: {
      traccion: 7, amortiguacion: 7, respuesta: 6,
      soporte_lateral: 7, estabilidad: 7, peso_score: 10,
      durabilidad_outdoor: 8, ventilacion: 6,
    },
    categoria_principal: "balanced",
    tags: ["budget", "equipo", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero", "ala-pivot", "pivot"],
      peso_jugador_kg: [25, 65],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: ["explosivo"] },
    resumen:
      "La Nike Team Hustle D 12 es la zapatilla de baloncesto infantil/junior mas vendida de Nike: el estandar para los mas jovenes que empiezan a jugar. Cierre mixto de cordon + velcro (facil de poner), suela de goma resistente que aguanta el asfalto y soporte de tobillo de media cana. Robusta, duradera y a precio muy ajustado.",
    pros: [
      "La mas vendida en su segmento: fiabilidad probada",
      "Cierre cordon + velcro: facil para ninos",
      "Suela de goma muy resistente (aguanta exterior)",
      "Precio de iniciacion ajustado",
    ],
    contras: [
      "Solo tallaje junior (GS): no para adultos",
      "Cushion basico, sin espuma reactiva",
      "Pesada y poco reactiva para juego avanzado",
    ],
    veredicto:
      "Para ninos y jovenes que empiezan en el baloncesto, la Team Hustle D 12 es la opcion de referencia: duradera, comoda y barata. No busca rendimiento de competicion, sino aguantar temporadas de uso intenso sin gastar mucho.",
    imagen_principal: "/shoes/nike-team-hustle-d-12.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-29",
    precio_msrp_eur: 55,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA55064666%2F", precio_actual: 38.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-29" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=nike+team+hustle+d+12&tag=canchazapa-21", precio_actual: 50, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-29" },
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fnike%2Fzapatillas-de-baloncesto-nike-team-hustle-d-12-basketball-infantil-blanco-182584.html", precio_actual: 51.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-03" },
    ],
  },

  // UNDER ARMOUR JET '25 GS — versión junior de iniciación
  {
    id: "ua-jet-25-gs",
    slug: "ua-jet-25-gs",
    marca: "Under Armour",
    modelo: "Jet '25 GS",
    generacion: 1,
    año_lanzamiento: 2025,
    genero: "gs",
    tecnologia_clave: ["Micro G", "Suela de goma", "Malla transpirable"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 340,
    altura: "mid",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 8, amortiguacion: 7, respuesta: 6,
      soporte_lateral: 7, estabilidad: 7, peso_score: 8,
      durabilidad_outdoor: 8, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["junior", "budget", "outdoor"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero", "ala-pivot"],
      peso_jugador_kg: [35, 70],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: ["explosivo"] },
    resumen:
      "Versión junior de la UA Jet '25, la zapatilla de iniciación de Under Armour en tallaje niño. Micro G cómodo, suela de goma resistente al asfalto y media caña para sujeción: confort y durabilidad a precio budget.",
    pros: [
      "Micro G cómodo para empezar",
      "Aguanta bien el outdoor",
      "Mid-top con soporte de tobillo",
      "Precio de iniciación bajo",
    ],
    contras: [
      "Poco reactiva (no es de competición)",
      "Tallaje GS: hasta EU 40 aprox.",
      "Materiales sencillos",
    ],
    veredicto:
      "Para iniciar, entrenar o jugar recreativo el junior sin gastar mucho: cumple, dura y protege. Si compite en serio, sube de gama.",
    imagen_principal: "/shoes/ua-jet-25.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-12",
    precio_msrp_eur: 55,
    links_compra: [
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fzapatillas-de-baloncesto-under-armour-gs-jet-25-infantil-gris-171643.html", precio_actual: 43.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 85. PUMA ALL-PRO NITRO 2 — cushion premium, pivot
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "puma-all-pro-nitro-2",
    slug: "puma-all-pro-nitro-2",
    marca: "Puma",
    modelo: "All-Pro Nitro 2",
    generacion: 2,
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["Nitro foam doble densidad", "foam supercrítico", "PumaGrip outsole"],
    predecesor_id: "puma-all-pro-nitro",
    sucesor_id: null,
    peso_real_g: 386, // RunRepeat, laboratorio (2-nov-2026)
    altura: "low",
    horma: "estrecha",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 8,
      estabilidad: 9,
      peso_score: 7,
      durabilidad_outdoor: 4,
      ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["equilibrada", "nitrofoam", "guards", "buena-relacion-calidad-precio"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 95],
      estilos: ["explosivo", "equilibrado", "tirador"],
      lesiones_compatibles: ["rodillas"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "Segunda generación del All-Pro Nitro. Espuma Nitro de doble densidad encapsulada en foam supercrítico para un tacto mullido pero estable, y una de las mejores tracciones del mercado (PumaGrip). Ligera y flexible para guards y aleros.",
    pros: ["Tracción PumaGrip de élite", "Nitro foam de doble densidad: mullida y estable", "Flexible y ligera para juego rápido", "Upper transpirable", "Gran relación calidad-precio"],
    contras: ["Pensada para interior (durabilidad outdoor limitada)", "Soporte lateral podría ser más robusto", "Poca presencia en tiendas físicas españolas"],
    veredicto: "La mejor Puma de baloncesto para bases, escoltas y aleros: tracción de élite, cushion equilibrado y peso contenido a un precio muy competitivo frente a Nike/Adidas.",
    imagen_principal: "/shoes/puma-all-pro-nitro-2.webp",
    imagenes: [],
    fuentes: [{ tipo: "weartesters", url: "https://weartesters.com/puma-all-pro-nitro-2-performance-review/" }],
    ultima_actualizacion: "2026-05-18",
    precio_msrp_eur: 130,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA56028109%2F", precio_actual: 77.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-29" },
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fpuma-zapatilla-baloncesto-all-pro-nitro-2-312307-1001080242-p", precio_actual: 75.91, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fzapatillas-de-baloncesto-adulto-puma-all-pro-nitro-2-blanco-brillo-solar%2F362929%2Fm8998760", precio_actual: 104.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fpuma%2Fzapatillas-de-baloncesto-puma-all-pro-nitro-2for-all-time-red-ne-unisex-151574.html", precio_actual: 77.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 87. LI-NING SONIC 12 — traction king, mercado chino
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "lining-sonic-12",
    slug: "lining-sonic-12",
    marca: "Li-Ning",
    modelo: "Sonic 12",
    generacion: 12,
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["Li-Ning BOOM de longitud completa", "Light Foam Plus", "Pieza TPU grande para torsión", "Suela TUFF RB"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 340,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9,
      amortiguacion: 7,
      respuesta: 8,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 8,
      durabilidad_outdoor: 6,
      ventilacion: 8,
    },
    categoria_principal: "traction-king",
    tags: ["value-premium", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 90],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "Una de las mejores zapatillas de tracción por precio del mercado. La Sonic 12 de Li-Ning con BOOM y Light Foam Plus compite con marcas que doblan su precio.",
    pros: ["Tracción excelente", "Relación calidad-precio imbatible", "Ligera para su rendimiento"],
    contras: ["Durabilidad outdoor limitada", "Difícil de encontrar en tiendas físicas españolas"],
    veredicto: "La alternativa de presupuesto medio más sorprendente. Si no te importa comprar online, bate a zapatillas bastante más caras en tracción.",
    imagen_principal: "/shoes/lining-sonic-12.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia" },
    ],
    ultima_actualizacion: "2026-05-29",
    precio_msrp_eur: 100,
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012802290233.html", precio_actual: 76.69, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-18" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 88. NIKE GIANNIS IMMORTALITY 4 — budget Giannis, tracción
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-giannis-immortality-4",
    slug: "nike-giannis-immortality-4",
    marca: "Nike",
    modelo: "Giannis Immortality 4",
    generacion: 4,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Giannis Antetokounmpo",
    tecnologia_clave: ["Renew foam (full-length)", "herringbone", "top-loaded shank"],
    predecesor_id: "nike-giannis-immortality-3",
    sucesor_id: "nike-giannis-immortality-5",
    peso_real_g: 357,
    altura: "low",
    horma: "normal",
    drop_mm: 5,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9,
      amortiguacion: 7,
      respuesta: 7,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 8,
      durabilidad_outdoor: 7,
      ventilacion: 7,
    },
    categoria_principal: "traction-king",
    tags: ["signature", "budget"],
    ideal_para: {
      posiciones: ["pivot", "ala-pivot", "alero"],
      peso_jugador_kg: [80, 120],
      estilos: ["potente", "equilibrado"],
      lesiones_compatibles: [],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen: "La línea budget de Giannis en su cuarta iteración. Buena tracción, como la Freak, a precio mucho más asequible.",
    pros: ["Excelente precio para una signature", "Buena durabilidad outdoor"],
    contras: ["Muy pesada", "Cushion básico", "Sin tecnología premium"],
    veredicto: "La opción más asequible para jugadores de interior. La Freak budget que funciona.",
    imagen_principal: "/shoes/nike-giannis-immortality-4.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-giannis-immortality-4-review/" },
    ],
    ultima_actualizacion: "2026-05-29",
    precio_msrp_eur: 85,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA54981652%2F", precio_actual: 53.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-29" },
      { tienda: "amazon_es", url: "https://www.amazon.es/Nike-Giannis-Immortality-Basketball-Shoes/dp/B0FCHLF64L?tag=canchazapa-21", precio_actual: 107.82, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // 22-oct: #outOfStock en Amazon
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/nike/giannis-immortality-4-white-black-volt-wolf-grey-cool-grey-total-or", precio_actual: 75.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" },
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA56001339-gris-negro-pr-zapatillas-de-baloncesto-de-hombre-giannis-immortality-4-nike%2F", precio_actual: 62.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: 13 de 15 tallas
    ],
  },

  // NIKE GIANNIS IMMORTALITY 4 GS — versión junior budget de Giannis
  {
    id: "nike-giannis-immortality-4-gs",
    slug: "nike-giannis-immortality-4-gs",
    marca: "Nike",
    modelo: "Giannis Immortality 4 GS",
    generacion: 4,
    año_lanzamiento: 2024,
    genero: "gs",
    signature_player: "Giannis Antetokounmpo",
    tecnologia_clave: ["Renew foam (full-length)", "herringbone"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 310,
    altura: "low",
    horma: "normal",
    drop_mm: 5,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9, amortiguacion: 7, respuesta: 7,
      soporte_lateral: 7, estabilidad: 7, peso_score: 10,
      durabilidad_outdoor: 7, ventilacion: 7,
    },
    categoria_principal: "traction-king",
    tags: ["signature", "budget", "junior"],
    ideal_para: {
      posiciones: ["alero", "ala-pivot", "pivot"],
      peso_jugador_kg: [35, 70],
      estilos: ["potente", "equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: [] },
    resumen:
      "Versión junior (Grade School) de la Giannis Immortality 4, la signature budget de Giannis en tallaje niño. Tracción herringbone fiable y buena durabilidad outdoor: la opción signature más asequible y resistente para el junior.",
    pros: [
      "Tracción herringbone sólida",
      "Buena durabilidad outdoor (aguanta el asfalto)",
      "Signature a precio budget junior",
    ],
    contras: [
      "Cushion básico (Renew)",
      "Tallaje GS: hasta EU 40 aprox.",
      "Sin tecnología premium",
    ],
    veredicto:
      "La compra inteligente para el junior interior que juega dentro y fuera: signature de Giannis, resistente y barata. Si busca reactividad, hay opciones más técnicas.",
    imagen_principal: "/shoes/nike-giannis-immortality-4-gs.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-12",
    oculto: true, // 22-nov: 1 talla en su única afiliada (ECI), 3 o menos desde el 10-nov
    precio_msrp_eur: 65,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA56000750%2F", precio_actual: 52.49, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-29" },
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/nike/giannis-immortality-4-nino-dark-raisin-total-crimson-volt-sail", precio_actual: 59.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" },
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA56003244-negro-pr-zapatillas-baloncesto-de-ninos-giannis-immortality-4-gs-nike%2F", precio_actual: 56.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-23" }, // 2026-09-23: "(Gs)", Deportes>Niños. OJO solo 2 tallas (36,5 y 38). Verificado por w27
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 89. NIKE GT RUN 2 — cushion para corredores/tiradores
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // DELETED: nike-gt-run-2 (línea inexistente — Nike reorganizó la saga G.T. Run en G.T. Hustle)

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 90. JORDAN SUPER/FLY 10 — legacy budget Jordan
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // DELETED: jordan-super-fly-8 (línea Super.Fly discontinuada por Jordan tras el modelo 6/MVP)

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 91. PEAK TAICHI FLASH — Asian brand, cushion reactivo
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "peak-taichi-flash",
    slug: "peak-taichi-flash",
    marca: "Peak",
    modelo: "TaiChi Flash",
    generacion: 1,
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["TaiChi foam", "herringbone"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 330,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 8,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 9,
      durabilidad_outdoor: 6,
      ventilacion: 8,
    },
    categoria_principal: "responsive",
    tags: ["value-premium", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 85],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "Peak sorprende con el TaiChi Flash: un foam propio que combina cushion y respuesta a un precio muy competitivo. La opción premium de la marca asiática.",
    pros: ["Cushion y respuesta sorprendentes", "Ligera", "Precio muy competitivo"],
    contras: ["Difícil de encontrar en España", "Soporte lateral básico"],
    veredicto: "Para el jugador aventurero que quiere descubrir marcas asiáticas de calidad. Sorprende en todo por su precio.",
    imagen_principal: "/shoes/peak-taichi-flash.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia" },
    ],
    ultima_actualizacion: "2026-05-29",
    oculto: true,
    precio_msrp_eur: 90,
    links_compra: [
      { tienda: "aliexpress", url: "https://s.click.aliexpress.com/e/_c4tjkTxx", precio_actual: 75, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: en AliExpress solo está la Flash Taichi de media caña (E94451A)
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 92. NIKE ZOOM FREAK 6 — Giannis mid-gen
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-zoom-freak-6",
    slug: "nike-zoom-freak-6",
    marca: "Nike",
    modelo: "Zoom Freak 6",
    generacion: 6,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Giannis Antetokounmpo",
    tecnologia_clave: ["Zoom Air", "wide herringbone"],
    predecesor_id: "nike-zoom-freak-5",
    sucesor_id: "nike-giannis-freak-7",
    peso_real_g: 349, // RunRepeat, laboratorio (2-nov-2026)
    altura: "low",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 10,
      amortiguacion: 9,
      respuesta: 7,
      soporte_lateral: 9,
      estabilidad: 9,
      peso_score: 8,
      durabilidad_outdoor: 5,
      ventilacion: 6,
    },
    categoria_principal: "cushion-focused",
    tags: ["signature", "tope-de-gama"],
    ideal_para: {
      posiciones: ["ala-pivot", "pivot", "alero"],
      peso_jugador_kg: [85, 130],
      estilos: ["potente", "equilibrado"],
      lesiones_compatibles: ["rodillas"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen: "Versión mejorada de la Freak 5 con mejor Zoom Air y materiales más refinados. Sigue siendo la referencia para pivots y ala-pívots de gran envergadura.",
    pros: ["Soporte lateral excepcional", "Mejor cushion que la Freak 5", "Durabilidad outdoor sólida"],
    contras: ["Muy pesada", "Cara para su propuesta"],
    veredicto: "Para pívots y ala-pívots potentes que quieren la mejor protección de Nike a precio alto.",
    imagen_principal: "/shoes/nike-zoom-freak-6.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-18",
    oculto: true, // 8-nov: menos de 4 tallas en su única afiliada
    precio_msrp_eur: 150,
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-nike-zoom-freak-6-bold-berry.html", precio_actual: 119.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-23" },
      { tienda: "joom", url: "https://www.joom.com/es/products/68c9d4c3df066801b880be21", precio_actual: 77, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-05-31" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 93. ADIDAS CROSS EM UP 5 — budget all-round
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "adidas-cross-em-up-5",
    slug: "adidas-cross-em-up-5",
    marca: "Adidas",
    modelo: "Cross Em Up 5",
    generacion: 5,
    año_lanzamiento: 2023,
    genero: "unisex",
    tecnologia_clave: ["Cloudfoam", "herringbone"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 355,
    altura: "mid",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 7,
      amortiguacion: 6,
      respuesta: 7,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 8,
      durabilidad_outdoor: 8,
      ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["budget", "outdoor"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 90],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["explosivo"] },
    resumen: "Una de las opciones budget más populares de Adidas para baloncesto. Cloudfoam básico, buena tracción y durabilidad outdoor. Funcional y asequible para uso recreativo o entrenamiento. (Existe también en versión junior — ver Cross Em Up 5 GS.)",
    pros: ["Precio muy asequible", "Buena durabilidad outdoor", "Tracción sólida"],
    contras: ["Cushion básico", "Pesada", "Sin tecnología premium"],
    veredicto: "Una referencia budget fiable: funcional, duradera y resistente al asfalto. Para recreativo o entrenamiento cumple de sobra; para competir, sube de gama.",
    imagen_principal: "/shoes/adidas-cross-em-up-5.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia" },
    ],
    ultima_actualizacion: "2026-05-29",
    oculto: true,
    precio_msrp_eur: 65,
    links_compra: [
    ],
  },

  // ADIDAS CROSS EM UP 5 GS — versión junior (kids) de la budget all-round
  {
    id: "adidas-cross-em-up-5-gs",
    slug: "adidas-cross-em-up-5-gs",
    marca: "Adidas",
    modelo: "Cross Em Up 5 GS",
    generacion: 5,
    año_lanzamiento: 2023,
    genero: "gs",
    tecnologia_clave: ["Cloudfoam", "herringbone"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 300,
    altura: "mid",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 7, amortiguacion: 6, respuesta: 7,
      soporte_lateral: 7, estabilidad: 7, peso_score: 10,
      durabilidad_outdoor: 8, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["junior", "budget", "outdoor"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [35, 60],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "La zapatilla junior de Adidas más popular. Misma base Cloudfoam que la adulta en tallaje niño (versión K): buena tracción y durabilidad outdoor a precio mínimo. Perfecta para jóvenes jugadores que empiezan.",
    pros: ["Precio muy asequible para junior", "Buena durabilidad outdoor", "Tracción sólida", "Mid-top con soporte de tobillo"],
    contras: ["Cushion Cloudfoam básico", "Materiales sencillos", "Tallaje GS/K: hasta EU 38 aprox."],
    veredicto: "La referencia budget para el junior que empieza: funcional, duradera y barata. Si ya compite en serio, sube a la Dame X GS o a una signature junior.",
    imagen_principal: "/shoes/adidas-cross-em-up-5.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-12",
    precio_msrp_eur: 55,
    links_compra: [
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fzapatilla-cross-em-up-5-k-wide%2F846c989a-4d66-4e02-b858-ec0f24864fcb%2Fc1c249c24", precio_actual: 46.85, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 94. NIKE LEBRON WITNESS 8 — budget LeBron
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-lebron-witness-8",
    slug: "nike-lebron-witness-8",
    marca: "Nike",
    modelo: "LeBron Witness 8",
    generacion: 8,
    año_lanzamiento: 2023,
    genero: "unisex",
    tecnologia_clave: ["Air Max cushion", "herringbone"],
    predecesor_id: null,
    sucesor_id: "nike-lebron-witness-9",
    peso_real_g: 377,
    altura: "low", // s52 21-sep: RunRepeat (corte real, parte la zapa por la mitad) dice Top: Low; HoopsGeek dice Mid Top. Se contradicen -> gana el corte mas bajo (regla del proyecto: el error que hace dano es colar una low en el quiz de tobillos)
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 8,
      amortiguacion: 7,
      respuesta: 8,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 7,
      durabilidad_outdoor: 7,
      ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["budget", "moderna"],
    ideal_para: {
      posiciones: ["pivot", "ala-pivot", "alero"],
      peso_jugador_kg: [80, 120],
      estilos: ["potente", "equilibrado"],
      lesiones_compatibles: ["rodillas"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen: "La línea presupuesto de LeBron con Air Max. Ofrece la estética y cushion LeBron a un precio accesible. La Witness es la puerta de entrada al universo James.",
    pros: ["Precio muy asequible para la marca LeBron", "Buen cushion para su precio", "Duradera"],
    contras: ["Pesada", "Sin tecnología premium", "Tracción básica"],
    veredicto: "Para el fan de LeBron con presupuesto ajustado. Cushion correcto a precio justo.",
    imagen_principal: "/shoes/nike-lebron-witness-8.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-lebron-witness-8/" },
    ],
    ultima_actualizacion: "2026-05-29",
    precio_msrp_eur: 90,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=nike+lebron+witness+8&tag=canchazapa-21", precio_actual: 80, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 95. NEW BALANCE KAWHI 1 — signature Kawhi, traction
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nb-kawhi-1",
    slug: "nb-kawhi-1",
    marca: "New Balance",
    modelo: "Kawhi 1",
    generacion: 1,
    año_lanzamiento: 2020,
    genero: "unisex",
    signature_player: "Kawhi Leonard",
    tecnologia_clave: ["FuelCell foam", "herringbone"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 437,
    altura: "mid",
    horma: "estrecha",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 5,
      durabilidad_outdoor: 8,
      ventilacion: 8,
    },
    categoria_principal: "traction-king",
    tags: ["signature", "tope-de-gama", "moderna"],
    ideal_para: {
      posiciones: ["alero", "ala-pivot", "escolta"],
      peso_jugador_kg: [75, 105],
      estilos: ["equilibrado", "potente"],
      lesiones_compatibles: ["rodillas"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen: "Primera signature de Kawhi Leonard con New Balance. FuelCell foam con tracción herringbone de primer nivel. Refleja el juego metódico y potente de The Klaw.",
    pros: ["Tracción excepcional", "Cushion premium con FuelCell", "Durabilidad outdoor excelente"],
    contras: ["Algo pesada para aleros ágiles", "Precio alto para NB"],
    veredicto: "La primera y esperada signature de Kawhi no decepciona. Para aleros que quieren tracción y cushion a partes iguales.",
    imagen_principal: "/shoes/nb-kawhi-1.webp",
    imagenes: [],
    fuentes: [{ tipo: "weartesters", url: "https://weartesters.com/new-balance-kawhi-performance-review/" }],
    ultima_actualizacion: "2026-05-18",
    oculto: true,
    precio_msrp_eur: 150,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0BM3JSRHX?tag=canchazapa-21", precio_actual: 277.89, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // s52 21-sep: era una busqueda (286,70 EUR era de otra tarjeta); ficha real "New Balance Kawhi 1 - Zapatos para hombre", con add-to-cart-button, 185,80 EUR = 1,24x MSRP // 21-oct: sin buybox: solo un vendedor externo (reventa)
      { tienda: "amazon_es", url: "https://www.amazon.es/New-Balance-Kawhi-Zapatos-Granate/dp/B0BM41MZZP/ref=sr_1_1?tag=canchazapa-21", precio_actual: 379, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-18" }, // w17 18-sep: reventa (la ficha enlazaba una busqueda)
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 96. ANTA GORgordon HAY 1 — budget Anta, exterior
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "anta-shock-wave-5",
    slug: "anta-shock-wave-5",
    marca: "Anta",
    modelo: "Shock Wave 5",
    generacion: 5,
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["Nitrogen-based foam", "Carbon fiber plate", "Double shank"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 385,
    altura: "low",
    horma: "normal",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 10,
      amortiguacion: 9,
      respuesta: 9,
      soporte_lateral: 10,
      estabilidad: 10,
      peso_score: 7,
      durabilidad_outdoor: 9,
      ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["value-premium", "moderna"],
    ideal_para: {
      posiciones: ["alero", "escolta", "ala-pivot"],
      peso_jugador_kg: [70, 100],
      estilos: ["equilibrado", "potente"],
    },
    no_recomendada_para: { posiciones: [], estilos: ["explosivo"] },
    resumen: "Anta Shock Wave 5 con espuma de nitrógeno y placa de carbono: la mejor zapatilla de exterior de la marca china. Durabilidad outdoor excepcional y tracción constante en cualquier superficie.",
    pros: ["Durabilidad outdoor líder en su precio", "Tracción constante en exterior", "Buena relación calidad-precio"],
    contras: ["No destaca en rendimiento indoor premium", "Difícil de encontrar en tiendas físicas"],
    veredicto: "La zapatilla ideal para quien juega principalmente en pistas exteriores y quiere durabilidad máxima a precio razonable.",
    imagen_principal: "/shoes/anta-shock-wave-5.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/anta-shock-wave-5/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/anta-shock-wave-5/" },
    ],
    ultima_actualizacion: "2026-05-29",
    precio_msrp_eur: 90,
    links_compra: [
      { tienda: "joom", url: "https://www.joom.com/es/products/6999387eb21639012998da84", precio_actual: 61, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-06-03" },
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012884085615.html", precio_actual: 67.69, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-18" },
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-anta-shock-wave-5-pro-moon.html", precio_actual: 140, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-03" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 97. NIKE SABRINA 1 — signature Sabrina Ionescu gen 1
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-sabrina-1",
    slug: "nike-sabrina-1",
    marca: "Nike",
    modelo: "Sabrina 1",
    generacion: 1,
    año_lanzamiento: 2023,
    genero: "unisex",
    signature_player: "Sabrina Ionescu",
    tecnologia_clave: ["Zoom Air", "herringbone 360°"],
    predecesor_id: null,
    sucesor_id: "nike-sabrina-2",
    peso_real_g: 350,
    altura: "low",
    horma: "normal",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 8,
      durabilidad_outdoor: 4,
      ventilacion: 8,
    },
    categoria_principal: "traction-king",
    tags: ["mujer", "signature", "ligera", "women", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [50, 80],
      estilos: ["explosivo", "tirador", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "La primera signature de Sabrina Ionescu fue un éxito rotundo. Ligera, con tracción 360° y respuesta excelente. Pensada para bases explosivas pero unisex en la práctica.",
    pros: ["Ligera", "Tracción 360° excepcional", "Respuesta muy alta"],
    contras: ["Cushion modesto para jugadores pesados", "Poco soporte tobillo"],
    veredicto: "La zapatilla para bases explosivos (hombre o mujer) que quieren lo más rápido del mercado Nike.",
    imagen_principal: "/shoes/nike-sabrina-1.webp",
    imagenes: [],
    fuentes: [{ tipo: "weartesters", url: "https://weartesters.com/nike-sabrina-1-review/" }],
    ultima_actualizacion: "2026-05-18",
    precio_msrp_eur: 130, // tarifa europea (sneakerjagers, FQ3381-003). Antes 110 sin fuente
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0CMV8D852?tag=canchazapa-21", precio_actual: 160.39, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 99. NIKE KYRIE FLYTRAP 6 — ultra budget base/escolta
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-kyrie-flytrap-6",
    slug: "nike-kyrie-flytrap-6",
    marca: "Nike",
    modelo: "Kyrie Flytrap 6",
    generacion: 6,
    año_lanzamiento: 2023,
    genero: "unisex",
    tecnologia_clave: ["Phylon midsole", "forefoot Zoom Air (top-loaded)", "herringbone"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 375,
    altura: "low",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 8,
      amortiguacion: 6,
      respuesta: 7,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 7,
      durabilidad_outdoor: 8,
      ventilacion: 7,
    },
    categoria_principal: "traction-king",
    tags: ["budget"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 85],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "La opción más barata de la familia Kyrie. Tracción sólida y durabilidad outdoor para bases y escoltas que buscan el ADN Kyrie sin gastar mucho.",
    pros: ["Precio muy asequible", "Buena tracción", "Duradera en outdoor"],
    contras: ["Cushion básico", "Sin tecnología premium"],
    veredicto: "El punto de entrada a las Kyrie. Para jugadores de base con presupuesto ajustado que valoran el agarre.",
    imagen_principal: "/shoes/nike-kyrie-flytrap-6.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-kyrie-flytrap-6-performance-review/" },
    ],
    ultima_actualizacion: "2026-05-29",
    oculto: true,
    precio_msrp_eur: 70,
    links_compra: [
      { tienda: "nike_es", url: "https://www.nike.com/es/w?q=kyrie+flytrap+6&vst=kyrie+flytrap+6", precio_actual: 70, disponible: false, tiene_afiliado: false, ultima_verificacion: "2026-09-06" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 100. JORDAN LUKA 1 — primera signature Doncic
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "jordan-luka-1",
    slug: "jordan-luka-1",
    marca: "Jordan",
    modelo: "Luka 1",
    generacion: 1,
    año_lanzamiento: 2022,
    genero: "unisex",
    signature_player: "Luka Dončić",
    tecnologia_clave: ["Formula 23 foam (Phylon carrier)", "wide base", "herringbone"],
    predecesor_id: null,
    sucesor_id: "jordan-luka-2",
    peso_real_g: 368,
    altura: "low",
    horma: "ancha",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 8,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 8,
      estabilidad: 9,
      peso_score: 7,
      durabilidad_outdoor: 4,
      ventilacion: 8,
    },
    categoria_principal: "cushion-focused",
    tags: ["signature", "tope-de-gama"],
    ideal_para: {
      posiciones: ["alero", "ala-pivot", "escolta"],
      peso_jugador_kg: [80, 110],
      estilos: ["potente", "equilibrado"],
      lesiones_compatibles: ["rodillas"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen: "La primera signature de Luka Dončić sorprendió con una base ultra ancha y estabilidad excelente. Pensada para jugadores potentes y versátiles como el propio Luka.",
    pros: ["Estabilidad excepcional", "Horma ancha muy cómoda", "Cushion sólido"],
    contras: ["Pesada", "Respuesta baja para un alero ágil"],
    veredicto: "Para el jugador al estilo Luka: potente, técnico y que necesita una base sólida. Ahora a precios de outlet muy interesantes.",
    imagen_principal: "/shoes/jordan-luka-1.webp",
    imagenes: [],
    fuentes: [{ tipo: "weartesters", url: "https://weartesters.com/jordan-luka-1-review/" }],
    ultima_actualizacion: "2026-05-18",
    oculto: true, // 8-nov: menos de 4 tallas en su única afiliada
    precio_msrp_eur: 110, // tarifa europea (sneakerjagers, DN1772-305). Antes 140 sin fuente
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-air-jordan-luka-1-safari.html", precio_actual: 54.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-23" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 101. UA HOVR HAVOC 5 — cushion mid UA
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "ua-hovr-havoc-5",
    slug: "ua-hovr-havoc-5",
    marca: "Under Armour",
    modelo: "HOVR Havoc 5",
    generacion: 5,
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["UA HOVR foam", "herringbone"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 390,
    altura: "low",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 8,
      amortiguacion: 8,
      respuesta: 7,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 6,
      durabilidad_outdoor: 7,
      ventilacion: 7,
    },
    categoria_principal: "cushion-focused",
    tags: ["value-premium", "moderna"],
    ideal_para: {
      posiciones: ["alero", "ala-pivot", "escolta"],
      peso_jugador_kg: [75, 105],
      estilos: ["equilibrado", "potente"],
      lesiones_compatibles: ["rodillas"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen: "UA HOVR Havoc 5 con el foam HOVR mejorado. Cushion premium de UA para jugadores versátiles que buscan protección y estabilidad a precio razonable.",
    pros: ["HOVR foam excelente para cushion", "Buen soporte lateral", "Precio competitivo vs Nike/Adidas"],
    contras: ["Algo pesada", "Court feel reducido"],
    veredicto: "La alternativa UA más equilibrada para aleros y ala-pívots. Más barata que las grandes firmas con rendimiento similar.",
    imagen_principal: "/shoes/ua-hovr-havoc-5.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia" },
    ],
    ultima_actualizacion: "2026-05-29",
    oculto: true,
    precio_msrp_eur: 110,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0C2FZD6Y6?tag=canchazapa-21", precio_actual: 343.76, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // 22-oct: Amazon ya no la vende; solo 2 vendedores externos (343,76 y 424 €) = reventa → la web enseña el MSRP
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 102. NIKE AIR ZOOM CROSSOVER 2 — junior/youth budget
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-air-zoom-crossover-2",
    slug: "nike-air-zoom-crossover-2",
    marca: "Nike",
    modelo: "Air Zoom Crossover 2",
    generacion: 2,
    año_lanzamiento: 2023,
    genero: "gs",
    tecnologia_clave: ["Zoom Air", "herringbone"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 330,
    altura: "mid",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 7,
      amortiguacion: 7,
      respuesta: 7,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 9,
      durabilidad_outdoor: 7,
      ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["mujer", "budget", "junior"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [40, 70],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "La zapatilla junior de Nike con Zoom Air a precio accesible. Perfecta para jóvenes jugadores que quieren tecnología Nike sin el precio tope de gama.",
    pros: ["Zoom Air a buen precio", "Ligera para junior", "Buena tracción"],
    contras: ["No apta para adultos pesados", "Cushion básico para uso intensivo"],
    veredicto: "La mejor opción Nike para jugadores junior que quieren rendimiento real sin gastar mucho.",
    imagen_principal: "/shoes/nike-air-zoom-crossover-2.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-18",
    precio_msrp_eur: 75,
    links_compra: [
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fnike-zapatilla-baloncesto-ninos-nike-air-zoom-crossover-2-gs-fb2689-1000967527-p", precio_actual: 57.11, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 103. ADIDAS OWNTHEGAME 3 — ultra budget, iniciación
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "adidas-ownthegame-3",
    slug: "adidas-ownthegame-3",
    marca: "Adidas",
    modelo: "OwnTheGame 3",
    generacion: 3,
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["LIGHTMOTION midsole", "Adiwear rubber outsole"],
    predecesor_id: "adidas-ownthegame-2",
    sucesor_id: null,
    peso_real_g: 385,
    altura: "mid",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 6,
      amortiguacion: 6,
      respuesta: 5,
      soporte_lateral: 6,
      estabilidad: 6,
      peso_score: 7,
      durabilidad_outdoor: 7,
      ventilacion: 6,
    },
    categoria_principal: "balanced",
    tags: ["budget"],
    ideal_para: {
      posiciones: ["alero", "ala-pivot", "escolta"],
      peso_jugador_kg: [60, 95],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: ["explosivo"] },
    resumen: "La opción más económica de Adidas para baloncesto. Sin pretensiones: funcional, duradera y asequible para iniciación o uso recreativo.",
    pros: ["Precio imbatible", "Durable para el precio", "Disponible en cualquier tienda"],
    contras: ["Sin tecnología destacable", "Cushion y respuesta básicos", "No apta para competición seria"],
    veredicto: "Para el jugador recreativo o principiante que quiere estrenar marca Adidas sin gastar mucho.",
    imagen_principal: "/shoes/adidas-ownthegame-3.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia" },
    ],
    ultima_actualizacion: "2026-05-29",
    precio_msrp_eur: 65, // 21-oct: «Precio original» en adidas.es
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0F1XG42NZ?tag=canchazapa-21", precio_actual: 35.75, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: re-verificado
      { tienda: "adidas_es", url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Fzapatilla-own-the-game-3%2FIF4566.html", precio_actual: 39, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: solo 1 talla en la página
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=adidas+ownthegame+2+baloncesto&tag=canchazapa-21", precio_actual: 39.00, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // 22-oct: buscaba la OwnTheGame 2; la ficha ya tiene su /dp/
    ],
  },

  // ADIDAS OWNTHEGAME 3 GS — versión junior budget all-round
  {
    id: "adidas-ownthegame-3-gs",
    slug: "adidas-ownthegame-3-gs",
    marca: "Adidas",
    modelo: "OwnTheGame 3 GS",
    generacion: 3,
    año_lanzamiento: 2024,
    genero: "gs",
    tecnologia_clave: ["LIGHTMOTION midsole", "Adiwear rubber outsole"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 340,
    altura: "mid",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 6, amortiguacion: 6, respuesta: 5,
      soporte_lateral: 6, estabilidad: 6, peso_score: 8,
      durabilidad_outdoor: 7, ventilacion: 6,
    },
    categoria_principal: "balanced",
    tags: ["junior", "budget", "outdoor"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero", "ala-pivot"],
      peso_jugador_kg: [35, 70],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: ["explosivo"] },
    resumen:
      "Versión junior de la OwnTheGame 3, la opción más económica de adidas para baloncesto en tallaje niño. Sin pretensiones: funcional, durable y resistente al asfalto. La compra de iniciación más barata de adidas.",
    pros: [
      "Precio imbatible",
      "Durable, aguanta el outdoor",
      "Mid-top con soporte de tobillo",
      "Disponible en cualquier talla",
    ],
    contras: [
      "Cushion Lightmotion básico",
      "Materiales sintéticos sencillos",
      "Poco reactiva para juego rápido",
    ],
    veredicto:
      "Para iniciación o uso recreativo del junior sin gastar: cumple, dura y protege el tobillo. Si ya compite en serio, sube a la Dame X GS o a una signature.",
    imagen_principal: "/shoes/adidas-ownthegame-3.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-12",
    precio_msrp_eur: 50,
    links_compra: [
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fadidas-zapatilla-baloncesto-ninos-ownthegame-30-j-azve-js2177-1001075273-p", precio_actual: 41.27, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fadidas-zapatilla-baloncesto-ninos-ownthegame-30-jq7939-1001087254-p", precio_actual: 40.28, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-04" }, // 2026-10-04: JQ7939 niño, JSON-LD InStock, 6 tallas (36-39 1/3); el JS2177 sigue agotado
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fadidas%2Fzapatillas-de-baloncesto-adidas-ownthegame-30-infantil-negro-hiemet-rossho-176940.html", precio_actual: 44, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // 2026-10-04: JQ7941 infantil, 7 tallas (28-39 1/3)
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 104. NEW BALANCE OMN1S — retro performance, traction
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nb-omn1s",
    slug: "nb-omn1s",
    marca: "New Balance",
    modelo: "OMN1S",
    generacion: 1,
    año_lanzamiento: 2019,
    genero: "unisex",
    tecnologia_clave: ["FuelCell foam", "herringbone"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 370,
    altura: "high",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 7,
      durabilidad_outdoor: 7,
      ventilacion: 7,
    },
    categoria_principal: "traction-king",
    tags: ["value-premium"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 90],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "El clásico moderno de New Balance. La OMN1S fue el punto de inflexión de la marca en baloncesto. Tracción herringbone excepcional y FuelCell reactivo. Disponible a precios de outlet.",
    pros: ["Tracción de élite", "FuelCell reactivo", "Ahora muy asequible en outlet"],
    contras: ["Modelo antiguo (2019)", "Difícil de encontrar en tallas completas"],
    veredicto: "Si la encuentras en tu talla, es una de las mejores relaciones calidad-precio del mercado. Tracción imbatible.",
    imagen_principal: "/shoes/nb-omn1s.webp",
    imagenes: [],
    fuentes: [{ tipo: "weartesters", url: "https://weartesters.com/new-balance-omn1s-performance-review/" }],
    ultima_actualizacion: "2026-05-18",
    oculto: true,
    precio_msrp_eur: 130,
    links_compra: [
      { tienda: "nb_es", url: "https://www.newbalance.es/es/buscar/?q=omn1s", precio_actual: 90, disponible: false, tiene_afiliado: false, ultima_verificacion: "2026-09-05" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=new+balance+omn1s&tag=canchazapa-21", precio_actual: 80, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 105. PUMA PLAYMAKER PRO MID — budget Puma, soporte tobillo
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "puma-playmaker-pro-mid",
    slug: "puma-playmaker-pro-mid",
    marca: "Puma",
    modelo: "Playmaker Pro Mid",
    generacion: 1,
    año_lanzamiento: 2023,
    genero: "unisex",
    tecnologia_clave: ["ProFoam (EVA)", "TPU midsole support", "herringbone"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 370,
    altura: "mid",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 8,
      amortiguacion: 8,
      respuesta: 7,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 7,
      durabilidad_outdoor: 7,
      ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["value-premium"],
    ideal_para: {
      posiciones: ["alero", "escolta", "ala-pivot"],
      peso_jugador_kg: [70, 100],
      estilos: ["equilibrado"],
      lesiones_compatibles: ["tobillos"],
    },
    no_recomendada_para: { posiciones: [], estilos: ["explosivo"] },
    resumen: "Puma Playmaker Pro Mid con ProFoam (EVA). Buen soporte de tobillo gracias al corte mid, tracción sólida y precio muy competitivo para la tecnología que ofrece.",
    pros: ["ProFoam a precio asequible", "Buen soporte tobillo mid", "Tracción consistente"],
    contras: ["No destaca en ningún parámetro top", "Algo pesada"],
    veredicto: "Para jugadores con historial de torceduras que buscan soporte tobillo a precio medio sin gastar en tope de gama.",
    imagen_principal: "/shoes/puma-playmaker-pro-mid.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia" },
    ],
    ultima_actualizacion: "2026-05-29",
    precio_msrp_eur: 90,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0BM9FNJ29?tag=canchazapa-21", precio_actual: 70.10, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // s52 21-sep: era una busqueda; ficha real "PUMA Playmaker Pro Mid Laser, Zapatillas de basquetbol Hombre", con add-to-cart-button, 67,50 EUR
      { tienda: "amazon_es", url: "https://www.amazon.es/PUMA-Playmaker-Pro-deportivos-Gris-Lima/dp/B0B7CNKFBB/ref=sr_1_1?tag=canchazapa-21", precio_actual: 97, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-18" }, // w17 18-sep: es otra variante (corte o segmento) (la ficha enlazaba una busqueda)
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 106. LI-NING YU SHUAI 18 — premium chino, traction/responsive
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "lining-yu-shuai-18",
    slug: "lining-yu-shuai-18",
    marca: "Li-Ning",
    modelo: "Yu Shuai 18",
    generacion: 18,
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["CLOUD IV foam", "carbon plate", "herringbone"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 320,
    altura: "low",
    horma: "normal",
    drop_mm: 7,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9,
      amortiguacion: 7,
      respuesta: 8,
      soporte_lateral: 7,
      estabilidad: 6,
      peso_score: 9,
      durabilidad_outdoor: 6,
      ventilacion: 8,
    },
    categoria_principal: "responsive",
    tags: ["tope-de-gama", "ligera", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 85],
      estilos: ["explosivo", "tirador", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "La línea premium de Li-Ning para guard players. CLOUD IV foam con carbon plate, tracción excepcional y peso ultra reducido. Compite con las mejores Adidas y Nike del mercado.",
    pros: ["Rendimiento de élite a precio chino", "Ultra ligera con carbon plate", "Tracción y respuesta excepcionales"],
    contras: ["Difícil de encontrar en España", "Durabilidad outdoor mejorable", "Tallas asiáticas (suelen ser más pequeñas)"],
    veredicto: "Para el jugador dispuesto a comprar online y descubrir lo mejor del mercado asiático. Rendimiento de gama alta a un precio bastante menor.",
    imagen_principal: "/shoes/lining-yu-shuai-18.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia" },
    ],
    ultima_actualizacion: "2026-05-29",
    oculto: true,
    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012795321945.html", precio_actual: 91.39, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: item muerto: «Esta página no existe»
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 107. NIKE KD 16 — Durant pre-18, balanced
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-kd-16",
    slug: "nike-kd-16",
    marca: "Nike",
    modelo: "KD 16",
    generacion: 16,
    año_lanzamiento: 2023,
    genero: "unisex",
    signature_player: "Kevin Durant",
    tecnologia_clave: ["Zoom Air", "Cushlon foam"],
    predecesor_id: null,
    sucesor_id: "nike-kd-17",
    peso_real_g: 394,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9,
      amortiguacion: 9,
      respuesta: 9,
      soporte_lateral: 9,
      estabilidad: 10,
      peso_score: 6,
      durabilidad_outdoor: 5,
      ventilacion: 9,
    },
    categoria_principal: "balanced",
    tags: ["signature", "tope-de-gama"],
    ideal_para: {
      posiciones: ["alero", "escolta", "ala-pivot"],
      peso_jugador_kg: [70, 100],
      estilos: ["equilibrado", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: [] },
    resumen: "La KD 16 con Zoom Air sigue la tradición equilibrada de la línea Durant. Ahora disponible a precios de outlet muy atractivos.",
    pros: ["Muy equilibrada", "Ahora a precios reducidos de outlet", "Cómoda para aleros versátiles"],
    contras: ["Durabilidad outdoor básica", "Superada por la KD 17 en todo"],
    veredicto: "Si la encuentras de oferta, es una excelente zapatilla para aleros. La predecesora directa de la KD 17.",
    imagen_principal: "/shoes/nike-kd-16.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-kd-16-review/" },
    ],
    ultima_actualizacion: "2026-05-29",
    oculto: true, // 8-nov: menos de 4 tallas en su única afiliada
    precio_msrp_eur: 160,
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-nike-kd-16-ready-play.html", precio_actual: 129.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-23" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 108. ADIDAS AE 1.5 — Anthony Edwards mid-gen
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 109. CONVERSE ALL STAR PRO BB — retro performance
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "converse-all-star-pro-bb",
    slug: "converse-all-star-pro-bb",
    marca: "Converse",
    modelo: "All Star Pro BB",
    generacion: 1,
    año_lanzamiento: 2019,
    genero: "unisex",
    tecnologia_clave: ["Nike React (drop-in de longitud completa)", "goma translúcida"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 390,
    altura: "high",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 7,
      amortiguacion: 7,
      respuesta: 7,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 6,
      durabilidad_outdoor: 5,
      ventilacion: 6,
    },
    categoria_principal: "cushion-focused",
    tags: ["tope-de-gama"],
    ideal_para: {
      posiciones: ["escolta", "alero", "ala-pivot"],
      peso_jugador_kg: [75, 105],
      estilos: ["equilibrado", "potente"],
      lesiones_compatibles: ["tobillos"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen: "Converse vuelve al baloncesto de rendimiento con Nike React. Diseño high-top icónico con tecnología moderna. Para el jugador que quiere estilo y soporte tobillo premium.",
    pros: ["Soporte tobillo high-top excepcional", "Nike React integrado", "Diseño icónico único"],
    contras: ["Pesada", "Ventilación escasa (leather upper)", "Precio elevado para Converse"],
    veredicto: "Para jugadores con problemas de tobillo que también quieren el look más icónico del baloncesto con tecnología moderna.",
    imagen_principal: "/shoes/converse-all-star-pro-bb.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/converse-all-star-pro-bb-performance-review/" },
    ],
    ultima_actualizacion: "2026-05-29",
    oculto: true,
    precio_msrp_eur: 140,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=converse+all+star+pro+bb&tag=canchazapa-21", precio_actual: 110, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // 110. NIKE PRECISION 7 — entry-level Nike
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-precision-7",
    slug: "nike-precision-7",
    marca: "Nike",
    modelo: "Precision 7",
    generacion: 7,
    año_lanzamiento: 2023,
    genero: "unisex",
    tecnologia_clave: ["Phylon foam", "herringbone"],
    predecesor_id: null,
    sucesor_id: "nike-precision-8",
    peso_real_g: 329,
    altura: "low",
    horma: "normal",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 7,
      amortiguacion: 5,
      respuesta: 6,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 9,
      durabilidad_outdoor: 7,
      ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["budget"],
    ideal_para: {
      posiciones: ["alero", "ala-pivot", "escolta"],
      peso_jugador_kg: [65, 95],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: [], estilos: ["explosivo"] },
    resumen: "La línea de entrada de Nike para baloncesto. Sin pretensiones técnicas pero con el nombre y la calidad de construcción Nike a precio mínimo.",
    pros: ["Precio de entrada Nike más bajo", "Durable para uso recreativo", "Disponible en cualquier tienda"],
    contras: ["Sin tecnología destacable", "Solo para uso recreativo o entrenamiento básico"],
    veredicto: "Para el jugador que quiere estrenar Nike sin gastar mucho. La puerta de entrada a la marca.",
    imagen_principal: "/shoes/nike-precision-7.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-precision-7-performance-review/" },
    ],
    ultima_actualizacion: "2026-05-29",
    precio_msrp_eur: 75.99, // tarifa europea (sneakerjagers, FN4322-005). Antes 65 sin fuente
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA56003799%2F", precio_actual: 52.49, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-29" },
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0DLGZDKM8?tag=canchazapa-21", precio_actual: 124.97, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: solo vendedores externos (reventa)
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fnike%2Fzapatillas-de-baloncesto-nike-precision-7-basketball-shoes-hombre-blanco-162781.html", precio_actual: 50, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: 7 tallas
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // NIKE JA 1 — Traction king del guard explosivo
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-ja-1",
    slug: "nike-ja-1",
    marca: "Nike",
    modelo: "Ja 1",
    generacion: 1,
    año_lanzamiento: 2023,
    genero: "unisex",
    signature_player: "Ja Morant",
    tecnologia_clave: ["Phylon midsole", "Zoom Air unit en el antepié (top-loaded)", "herringbone traction"],
    predecesor_id: null,
    sucesor_id: "nike-ja-2",

    peso_real_g: 360,
    altura: "low",
    horma: "estrecha",
    drop_mm: 5,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 9,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 8,
      durabilidad_outdoor: 7,
      ventilacion: 8,
    },
    categoria_principal: "traction-king",
    tags: ["signature", "guard", "traction", "explosivo"],

    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 90],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },

    resumen: "La primera firma de Ja Morant destaca por una tracción de herringbone excepcional y una mediasuela de Phylon con Zoom Air en el antepié que da respuesta sin sacrificar court feel. Ligera, baja y diseñada para guards rápidos.",
    pros: [
      "Tracción herringbone de primer nivel",
      "Peso contenido para una signature",
      "Zoom Air en antepié da respuesta snappy",
      "Precio asequible para signature Nike",
    ],
    contras: [
      "Sin soporte de tobillo al ser low",
      "Phylon básico en talón, poco acolchado",
      "Durabilidad outdoor limitada",
    ],
    veredicto: "Para guards explosivos que priorizan tracción y velocidad sobre protección. La Ja 2 la supera en tech, pero la Ja 1 sigue siendo una ganga a precio reducido.",

    imagen_principal: "/shoes/nike-ja-1.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-ja-1/", fecha: "2023-04-01" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/nike-ja-1/", fecha: "2023-05-01" },
    ],
    ultima_actualizacion: "2026-05-19",
    precio_msrp_eur: 110,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0D1S5M6LG?tag=canchazapa-21", precio_actual: 141.43, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" }, // s52 21-sep: el ASIN anterior (B0D9KPGJW5) esta agotado. "Nike Tenis de baloncesto Ja 1 para hombre", Departamento Hombre, add-to-cart-button, 126,03 EUR
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0D9KPGJW5?tag=canchazapa-21", precio_actual: 160.41, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-20" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // ADIDAS TRAE YOUNG 3 — traction king del guard
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "adidas-trae-young-3",
    slug: "adidas-trae-young-3",
    marca: "Adidas",
    modelo: "Trae Young 3",
    generacion: 3,
    año_lanzamiento: 2023,
    genero: "unisex",
    signature_player: "Trae Young",
    tecnologia_clave: ["custom wedge foam", "dual-pattern traction", "Torsion System"],
    predecesor_id: null,
    sucesor_id: null,

    peso_real_g: 420,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "knit",

    puntuaciones: {
      traccion: 9,
      amortiguacion: 7,
      respuesta: 9,
      soporte_lateral: 9,
      estabilidad: 8,
      peso_score: 5,
      durabilidad_outdoor: 2,
      ventilacion: 8,
    },
    categoria_principal: "traction-king",
    tags: ["signature", "guard", "traction", "explosivo", "indoor"],

    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [55, 85],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot", "ala-pivot"], estilos: ["potente"] },

    resumen: "Tercera generación de la firma de Trae Young. Tracción dual excepcional con foam wedge reactivo a ras del suelo. Rápida y con lockdown de primer nivel para guards ágiles.",
    pros: [
      "Tracción indoor excepcional (dual-pattern)",
      "Muy reactiva y baja al suelo",
      "Lockdown y estabilidad sobresalientes con placa Torsion",
      "Low-top de perfil bajo para guards",
    ],
    contras: [
      "Poco cushion para jugadores pesados",
      "Requiere período de rodaje",
      "Tracción se degrada rápido en exterior",
    ],
    veredicto: "Para guards ágiles que viven en el perímetro y necesitan agarre y respuesta explosiva. La mejor Trae Young de la serie.",

    imagen_principal: "/shoes/adidas-trae-young-3.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/adidas-trae-young-3-review/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/adidas-trae-young-3/" },
    ],
    ultima_actualizacion: "2026-05-19",
    precio_msrp_eur: 150,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0C9NT9ZHY?tag=canchazapa-21", precio_actual: 248, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: hoy a 248 € (reventa); el 44,88 guardado era del 26-sep
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=adidas+trae+young+3+baloncesto&tag=canchazapa-21", precio_actual: 75, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-adidas-trae-young-3-cloud-white.html", precio_actual: 74.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: Cloud White, 4 tallas
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // NEW BALANCE TWO WXY v5 — el más versátil de NB
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nb-two-wxy-v5",
    slug: "nb-two-wxy-v5",
    marca: "New Balance",
    modelo: "TWO WXY v5",
    generacion: 5,
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["FuelCell foam", "Fresh Foam X", "suction-cup traction", "torsional plate"],
    predecesor_id: "nb-two-wxy-v4",
    sucesor_id: null,

    peso_real_g: 390,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 9,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 6,
      durabilidad_outdoor: 8,
      ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["positionless", "moderna", "tope-de-gama", "indoor"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero", "ala-pivot"],
      peso_jugador_kg: [65, 105],
      estilos: ["equilibrado", "explosivo", "potente"],
    },
    no_recomendada_para: {},

    resumen: "La quinta generación del TWO WXY combina FuelCell y Fresh Foam X en tándem con tracción suction-cup de primer nivel. El modelo más versátil del catálogo NB, apto para cualquier posición.",
    pros: [
      "Amortiguación dual FuelCell + Fresh Foam X muy completa",
      "Tracción suction-cup excepcional en cualquier pista",
      "Versátil para todas las posiciones",
      "Placa torsional da estabilidad premium",
    ],
    contras: [
      "Algo pesada (390g) para guards explosivos",
      "Upper puede sentirse estrecho al inicio",
    ],
    veredicto: "La opción más equilibrada del catálogo NB. Sirve para cualquier posición y nivel, con tracción y cushion de primer nivel.",

    imagen_principal: "/shoes/nb-two-wxy-v5.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/new-balance-two-wxy-v5/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/new-balance-two-wxy-v5/" },
    ],
    ultima_actualizacion: "2026-06-13",
    oculto: true,
    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fnew-balance%2Fzapatillas-de-baloncesto-new-balance-two-wxy-v5-team-navy-151094.html", precio_actual: 79.99, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: el producto ya no existe (redirige a la portada de la marca)
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fzapatillas-de-baloncesto-adulto-new-balance-two-wxy-azul-oscuro%2F362992%2Fc8m8967078", precio_actual: 79.99, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-12" }, // Decathlon 17-sep: redirige a la categoria (ficha retirada)
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/new-balance/two-wxy-v5-scarlet", precio_actual: 90, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-06-05" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=new+balance+two+wxy+v5+baloncesto&tag=canchazapa-21", precio_actual: 110, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // NIKE GT HUSTLE 3 — cushion máximo para pivots
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-gt-hustle-3",
    slug: "nike-gt-hustle-3",
    marca: "Nike",
    modelo: "GT Hustle 3",
    generacion: 3,
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["React foam midsole", "double-stacked Zoom Air en el antepié", "knit upper", "gum rubber outsole"],
    predecesor_id: null,
    sucesor_id: null,

    peso_real_g: 371,
    altura: "mid",
    horma: "normal",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "knit",

    puntuaciones: {
      traccion: 9,
      amortiguacion: 10,
      respuesta: 9,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 7,
      durabilidad_outdoor: 6,
      ventilacion: 8,
    },
    categoria_principal: "cushion-focused",
    tags: ["tope-de-gama", "cushion", "moderna", "indoor", "pivot"],

    ideal_para: {
      posiciones: ["pivot", "ala-pivot", "alero"],
      peso_jugador_kg: [85, 130],
      estilos: ["potente", "equilibrado"],
      lesiones_compatibles: ["rodillas"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },

    resumen: "La GT Hustle 3 empuja la amortiguación al máximo con doble Air Zoom stacked. Victor Wembanyama la usa en la NBA. La opción definitiva para pivots que buscan protección de impactos con un upper de punto ligero.",
    pros: [
      "Amortiguación Air Zoom doble stack excepcional",
      "81.5% de retorno energético (top del mercado)",
      "Upper de punto ligero y muy transpirable",
      "Ideal para rodillas castigadas",
    ],
    contras: [
      "Soporte lateral limitado para movimientos laterales explosivos",
      "Precio muy alto",
      "No apta para exterior (gum rubber)",
    ],
    veredicto: "La mejor Nike para pivots que quieren máxima protección de impactos. Si juegas bajo el aro y tienes rodillas castigadas, esta es tu zapatilla.",

    imagen_principal: "/shoes/nike-gt-hustle-3.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-zoom-gt-hustle-3-review/" },
      { tipo: "runrepeat-lab", url: "https://runrepeat.com/nike-gt-hustle-3" },
    ],
    ultima_actualizacion: "2026-05-19",
    precio_msrp_eur: 200, // tarifa europea (sneakerjagers, FV5953-008). Antes 185 sin fuente
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=nike+gt+hustle+3+baloncesto&tag=canchazapa-21", precio_actual: 131.32, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // NEW BALANCE KAWHI 2 — evolución ligera de The Klaw
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nb-kawhi-2",
    slug: "nb-kawhi-2",
    marca: "New Balance",
    modelo: "Kawhi 2",
    generacion: 2,
    año_lanzamiento: 2022,
    genero: "unisex",
    signature_player: "Kawhi Leonard",
    tecnologia_clave: ["FuelCell foam", "Fitweave Lite", "performance plate"],
    predecesor_id: "nb-kawhi-1",
    sucesor_id: null,

    peso_real_g: 437,
    altura: "mid",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",

    puntuaciones: {
      traccion: 9,
      amortiguacion: 9,
      respuesta: 9,
      soporte_lateral: 9,
      estabilidad: 8,
      peso_score: 5,
      durabilidad_outdoor: 8,
      ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["signature", "tope-de-gama", "moderna", "positionless"],

    ideal_para: {
      posiciones: ["alero", "ala-pivot", "escolta"],
      peso_jugador_kg: [75, 110],
      estilos: ["equilibrado", "potente"],
      lesiones_compatibles: ["tobillos"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },

    resumen: "Segunda signature de Kawhi Leonard con NB. Con upper Fitweave Lite, mantiene la tracción mordaz y añade FuelCell full-length con placa de rendimiento para cortes más explosivos.",
    pros: [
      "Soporte lateral muy sólido para cortes explosivos",
      "Tracción excepcional heredada de la primera",
      "FuelCell full-length muy reactivo",
      "Placa de rendimiento mejora los cortes laterales",
    ],
    contras: [
      "Cushion ligeramente menos plush que la Kawhi 1",
      "Horma algo estrecha al inicio",
    ],
    veredicto: "La evolución natural de la Kawhi 1. Más rápida sin sacrificar la tracción que hizo famosa a la primera. La mejor opción NB para aleros versátiles.",

    imagen_principal: "/shoes/nb-kawhi-2.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/new-balance-kawhi-2-review/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/new-balance-kawhi-2/" },
    ],
    ultima_actualizacion: "2026-05-19",
    oculto: true,
    precio_msrp_eur: 160,
    links_compra: [
      { tienda: "nb_es", url: "https://www.newbalance.es/es/buscar/?q=kawhi+2", precio_actual: 160, disponible: false, tiene_afiliado: false, ultima_verificacion: "2026-09-05" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=new+balance+kawhi+2+baloncesto&tag=canchazapa-21", precio_actual: 145, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
    ],
  },

  // ADIDAS TRAE UNLIMITED 2 — línea budget de Trae Young, chollo con buena tracción
  {
    id: "adidas-trae-unlimited-2",
    slug: "adidas-trae-unlimited-2",
    marca: "Adidas",
    modelo: "Trae Unlimited 2",
    generacion: 2,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Trae Young",
    tecnologia_clave: ["Lightstrike cushioning", "Herringbone + pods traction", "Upper textil ligero"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 360,
    altura: "low",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 8, amortiguacion: 7, respuesta: 7,
      soporte_lateral: 7, estabilidad: 7, peso_score: 8,
      durabilidad_outdoor: 5, ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["budget", "guard", "indoor"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [55, 90],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "La línea budget (takedown) de la firma de Trae Young. Sin ser una signature de gama alta, ofrece una tracción herringbone sorprendentemente buena en pista limpia y un Lightstrike blando con rebote decente. Una de las mejores relaciones calidad-precio de adidas.",
    pros: ["Tracción indoor muy sólida para su precio", "Lightstrike cómodo y ligero", "Excelente relación calidad-precio", "Upper textil transpirable"],
    contras: ["Suela fina: mala para outdoor", "Cushion algo plano en antepié", "Soporte justo para jugadores pesados o muy físicos"],
    veredicto: "Si buscas una zapatilla de pista interior económica con tracción fiable, la Trae Unlimited 2 es de las mejores compras budget del mercado. Para outdoor o juego muy físico, sube de gama.",
    imagen_principal: "/shoes/adidas-trae-unlimited-2.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/adidas-trae-unlimited/" },
      { tipo: "evaluacion-propia" },
    ],
    ultima_actualizacion: "2026-06-12",
    precio_msrp_eur: 100,
    links_compra: [
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fadidas%2Fzapatillas-de-baloncesto-adidas-trae-unlimited-2-rojo-84984.html", precio_actual: 40, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fadidas%2Fzapatillas-de-baloncesto-adidas-trae-unlimited-2-negro-88899.html", precio_actual: 50, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // JORDAN TATUM 2 — el alero versátil de Jayson
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "jordan-tatum-2",
    slug: "jordan-tatum-2",
    marca: "Jordan",
    modelo: "Tatum 2",
    generacion: 2,
    año_lanzamiento: 2023,
    genero: "unisex",
    signature_player: "Jayson Tatum",
    tecnologia_clave: ["Full-length Air Strobel", "Phylon/EVA foam midsole", "herringbone"],
    predecesor_id: null,
    sucesor_id: "jordan-tatum-3",
    peso_real_g: 366,
    altura: "low",
    horma: "estrecha",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 6,
      amortiguacion: 7,
      respuesta: 5,
      soporte_lateral: 7,
      estabilidad: 6,
      peso_score: 7,
      durabilidad_outdoor: 4,
      ventilacion: 6,
    },
    categoria_principal: "balanced",
    tags: ["signature", "alero", "moderna", "tope-de-gama"],
    ideal_para: {
      posiciones: ["alero", "ala-pivot", "escolta"],
      peso_jugador_kg: [75, 105],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "Segunda firma de Jayson Tatum con Jordan Brand. Air Strobel de largo completo sobre espuma Phylon/EVA para el alero versátil moderno. Predecesor directo de la popular Tatum 3.",
    pros: ["Amortiguación Air Strobel + Phylon: buena protección y tacto de pista", "Buena tracción herringbone", "Polivalente para todas las posiciones perimetrales", "Durabilidad outdoor decente"],
    contras: ["Superada por la Tatum 3 en tecnología", "Sin innovación destacada respecto a generaciones anteriores"],
    veredicto: "Una sólida signature para aleros que buscan equilibrio completo. Vale la pena buscarla a precio reducido frente a la Tatum 3.",
    imagen_principal: "/shoes/jordan-tatum-2.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/jordan-tatum-2-review/" },
    ],
    ultima_actualizacion: "2026-05-29",
    oculto: true,
    precio_msrp_eur: 130, // tarifa europea (sneakerjagers, FJ6457-300 «Vortex»). Antes 155 sin fuente
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=jordan+tatum+2+baloncesto&tag=canchazapa-21", precio_actual: 110, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // JORDAN ZION 3 — max cushion para el toro
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "jordan-zion-3",
    slug: "jordan-zion-3",
    marca: "Jordan",
    modelo: "Zion 3",
    generacion: 3,
    año_lanzamiento: 2023,
    genero: "unisex",
    signature_player: "Zion Williamson",
    tecnologia_clave: ["Drop-in midsole with Formula 23 foam", "Forefoot Zoom Air unit", "herringbone"],
    predecesor_id: null,
    sucesor_id: "jordan-zion-4",
    peso_real_g: 383,
    altura: "low",
    horma: "estrecha",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 7,
      amortiguacion: 7,
      respuesta: 7,
      soporte_lateral: 7,
      estabilidad: 6,
      peso_score: 7,
      durabilidad_outdoor: 5,
      ventilacion: 7,
    },
    categoria_principal: "cushion-focused",
    tags: ["signature", "pivot", "cushion", "tope-de-gama"],
    ideal_para: {
      posiciones: ["ala-pivot", "pivot", "alero"],
      peso_jugador_kg: [95, 140],
      estilos: ["potente", "explosivo"],
      lesiones_compatibles: ["rodillas"],
    },
    no_recomendada_para: { posiciones: ["base", "escolta"], estilos: ["equilibrado"] },
    resumen: "Tercera firma de Zion Williamson, diseñada para aguantar el impacto brutal de un jugador de 130kg. Formula 23 en mediasuela drop-in con Zoom Air en el antepié ofrecen una protección de impactos sólida con la menor altura de pila de la línea Zion.",
    pros: ["Protección de impactos sólida para jugadores muy pesados", "Sujeción segura una vez rodada", "Tracción herringbone agresiva", "Build quality premium"],
    contras: ["Peso medio-alto (383 g): no es la más ágil para guards", "Cara para lo que ofrece técnicamente", "Superada ya por la Zion 4", "Va estrecha: con pie ancho puede apretar en el antepié"],
    veredicto: "La opción definitiva para pivots y ala-pivots de más de 95kg. Si tu cuerpo pide mucha protección de impactos, esta es una de las opciones más completas de Jordan.",
    imagen_principal: "/shoes/jordan-zion-3.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/jordan-zion-3-review/" },
    ],
    ultima_actualizacion: "2026-05-29",
    precio_msrp_eur: 150, // tarifa europea del adulto (sneakerjagers, DR0675-002). Antes 185 sin fuente
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0CWCXM9TV?tag=canchazapa-21", precio_actual: 120.46, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // PUMA CLYDE ALL-PRO — NITRO versátil
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "puma-clyde-all-pro",
    slug: "puma-clyde-all-pro",
    marca: "Puma",
    modelo: "Clyde All-Pro",
    generacion: 1,
    año_lanzamiento: 2022,
    genero: "unisex",
    signature_player: "Clyde Drexler",
    tecnologia_clave: ["ProFoam+ de longitud completa", "Pebax puck en el talón", "patrón de tracción checkered"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 380,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 10,
      amortiguacion: 9,
      respuesta: 9,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 7,
      durabilidad_outdoor: 7,
      ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["versatil", "guard", "buena-relacion-calidad-precio"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 95],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "La Clyde All-Pro es la apuesta de Puma para competir en gama alta con ProFoam+ de longitud completa y un puck de Pebax en el talón. Ligera, versátil y con buena tracción — una sorpresa muy competitiva para guards y aleros.",
    pros: ["ProFoam+ con puck de Pebax: respuesta y amortiguación equilibradas", "Amortiguación y respuesta muy buenas", "Tracción fiable en interior", "Horma estándar — encaja con la mayoría de pies"],
    contras: ["Puma tiene menor presencia en España — difícil de encontrar", "Soporte de tobillo limitado al ser low", "Durabilidad outdoor no testeada extensivamente"],
    veredicto: "Opción muy sólida y algo infravalorada por la poca presencia de Puma en baloncesto. Si la encuentras a buen precio, es una compra muy inteligente para guards y aleros.",
    imagen_principal: "/shoes/puma-clyde-all-pro.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/puma-clyde-all-pro-performance-review/" },
    ],
    ultima_actualizacion: "2026-05-29",
    oculto: true,
    precio_msrp_eur: 130,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=puma+clyde+all+pro+baloncesto&tag=canchazapa-21", precio_actual: 63.03, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-11-03" },
      { tienda: "amazon_es", url: "https://www.amazon.es/Puma-All-Pro-Nitro-Team-Zapatillas/dp/B0CV9L1VSY/ref=sr_1_7?tag=canchazapa-21", precio_actual: 70, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-18" }, // w17 18-sep: es OTRO producto (la ficha enlazaba una busqueda)
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // NIKE LEBRON NXXT GEN — LeBron ligero y versátil
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "nike-lebron-nxxt-gen",
    slug: "nike-lebron-nxxt-gen",
    marca: "Nike",
    modelo: "LeBron NXXT Gen",
    generacion: 1,
    año_lanzamiento: 2022,
    genero: "unisex",
    signature_player: "LeBron James",
    tecnologia_clave: ["Cushlon foam", "Zoom Turbo unit en el antepié", "Zoom Air unit", "plastic shank plate"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 372, // RunRepeat, laboratorio (2-nov-2026)
    altura: "low",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9,
      amortiguacion: 9,
      respuesta: 9,
      soporte_lateral: 9,
      estabilidad: 9,
      peso_score: 7,
      durabilidad_outdoor: 6,
      ventilacion: 6,
    },
    categoria_principal: "cushion-focused",
    tags: ["signature", "versatil", "alero", "cushion", "lebron"],
    ideal_para: {
      posiciones: ["alero", "ala-pivot", "escolta"],
      peso_jugador_kg: [80, 120],
      estilos: ["potente", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen: "El LeBron NXXT Gen es la apuesta de Nike por un LeBron más ligero y accesible. Combina espuma Cushlon con unidades Zoom Turbo y Zoom Air y un shank de plástico con una construcción low que lo hace más versátil que sus predecesores. Menos monstruo, más polivalente.",
    pros: ["Cushion premium en toda la longitud del pie", "Construcción low — más versátil que LeBrons anteriores", "Ajuste ceñido que se adapta al pie sin rodaje", "Tracción fiable en pista cubierta"],
    contras: ["Pesado para un low (360g)", "Respuesta no al nivel de la línea Curry o GT Cut", "Precio elevado para lo que ofrece frente a rivales"],
    veredicto: "Buena opción para aleros y ala-pivots que quieren un LeBron sin renunciar a versatilidad. Si buscas máxima explosividad, mira otras opciones.",
    imagen_principal: "/shoes/nike-lebron-nxxt-gen.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-lebron-nxxt-gen-ampd-review/" },
    ],
    ultima_actualizacion: "2026-05-29",
    oculto: true,
    precio_msrp_eur: 170, // tarifa europea (sneakerjagers, DR8784-301 y FJ1566-102). Antes 200 sin fuente
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/Nike-Lebron-NXXT-Gen-baloncesto/dp/B0CRNL24GY?tag=canchazapa-21", precio_actual: 216.82, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // NIKE AIR ZOOM GT JUMP — Big man max cushion (Jokić, 2021)
  // ─────────────────────────────────────────────────────────────────
  {
    id: "nike-gt-jump-1",
    slug: "nike-gt-jump-1",
    marca: "Nike",
    modelo: "Air Zoom GT Jump",
    generacion: 1,
    año_lanzamiento: 2021,
    genero: "unisex",
    tecnologia_clave: ["Zoom Strobel full-length", "Zoom Air unit en el talón", "Zoom Turbo unit en el antepié", "upper Jumpwire"],
    predecesor_id: null,
    sucesor_id: "nike-gt-jump-2",
    peso_real_g: 390,
    altura: "high",
    horma: "estrecha",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 7, amortiguacion: 9, respuesta: 7,
      soporte_lateral: 9, estabilidad: 9, peso_score: 6,
      durabilidad_outdoor: 3, ventilacion: 6,
    },
    categoria_principal: "cushion-focused",
    tags: ["moderna"],
    ideal_para: {
      posiciones: ["ala-pivot", "pivot"],
      peso_jugador_kg: [85, 120],
      estilos: ["potente", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen:
      "La Nike Air Zoom GT Jump (la original de la saga 'Greater Than', 2021) fue uno de los mayores experimentos de amortiguacion de Nike: triple Zoom (Strobel full-length + unidad Zoom Air en el talon + Zoom Turbo en el antepie) para el maximo retorno de energia en saltos. La eligio Nikola Jokic. Pensada para hombres grandes que aterrizan con fuerza y quieren proteccion maxima sobre velocidad.",
    pros: [
      "Amortiguacion de las mas altas del mercado (triple Zoom)",
      "Estabilidad y soporte de tobillo excelentes",
      "Ideal para jugadores pesados e interiores",
      "Construccion robusta y duradera",
    ],
    contras: [
      "Peso medio-alto (390g): poco ágil",
      "Court feel casi nulo por la pila de cushion",
      "No apta para guards ni juego explosivo",
    ],
    veredicto:
      "Si eres pivot o ala-pivot pesado y priorizas amortiguacion y proteccion en los aterrizajes por encima de todo, la GT Jump original sigue siendo una bestia. Para guards o juego rapido, ni mirarla.",
    imagen_principal: "/shoes/nike-gt-jump-1.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-29",
    precio_msrp_eur: 200,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0BJ2RVFVS?tag=canchazapa-21", precio_actual: 279.67, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
    ],
  },
  // ─────────────────────────────────────────────────────────────────
  // NIKE GT JUMP ACADEMY — Version budget de la GT Jump
  // ─────────────────────────────────────────────────────────────────
  {
    id: "nike-gt-jump-academy",
    slug: "nike-gt-jump-academy",
    marca: "Nike",
    modelo: "GT Jump Academy",
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["Amortiguacion Phylon + Zoom Air", "Jaula de sujecion", "Suela de goma"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 380,
    altura: "low",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 7, amortiguacion: 7, respuesta: 6,
      soporte_lateral: 8, estabilidad: 8, peso_score: 7,
      durabilidad_outdoor: 7, ventilacion: 6,
    },
    categoria_principal: "balanced",
    tags: ["budget", "equipo", "moderna"],
    ideal_para: {
      posiciones: ["ala-pivot", "pivot"],
      peso_jugador_kg: [80, 115],
      estilos: ["equilibrado", "potente"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen:
      "La Nike GT Jump Academy es la version asequible de la linea GT Jump: recoge la idea de amortiguacion y estabilidad para jugadores grandes, pero con espuma Phylon (mas Zoom puntual) en lugar del costoso triple Zoom. Buena opcion budget para pivots y ala-pivots que quieren proteccion en los aterrizajes sin pagar el tope de gama.",
    pros: [
      "Estabilidad y soporte solidos para su precio",
      "Amortiguacion comoda para jugadores pesados",
      "Suela de goma resistente",
      "Precio muy contenido (gama Academy)",
    ],
    contras: [
      "Pesada y poco reactiva",
      "Sin el triple Zoom de la GT Jump original",
      "No para guards ni juego rapido",
    ],
    veredicto:
      "Para pivots y ala-pivots que buscan amortiguacion y estabilidad a precio budget, la GT Jump Academy cumple. Si quieres el maximo retorno de energia, sube a la GT Jump original o a la 2.",
    imagen_principal: "/shoes/nike-gt-jump-academy.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-29",
    precio_msrp_eur: 90,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA53976408%2F", precio_actual: 50.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-29" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=nike+gt+jump+academy&tag=canchazapa-21", precio_actual: 70, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-29" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // UNDER ARMOUR CURRY 11 — Flow ultraligero
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "ua-curry-11",
    slug: "ua-curry-11",
    marca: "Under Armour",
    modelo: "Curry 11",
    generacion: 11,
    año_lanzamiento: 2023,
    genero: "unisex",
    signature_player: "Stephen Curry",
    tecnologia_clave: ["Dual-density UA Flow foam", "UA Flow outsole", "Warp and knit upper"],
    predecesor_id: null,
    sucesor_id: "ua-curry-12",
    peso_real_g: 340, // RunRepeat, laboratorio (2-nov-2026)
    altura: "low",
    horma: "estrecha",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9,
      amortiguacion: 10,
      respuesta: 10,
      soporte_lateral: 10,
      estabilidad: 10,
      peso_score: 8,
      durabilidad_outdoor: 5,
      ventilacion: 9,
    },
    categoria_principal: "responsive",
    tags: ["signature", "guard", "traction", "explosivo", "tope-de-gama"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 90],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot", "ala-pivot"], estilos: ["potente"] },
    resumen: "La Curry 11 lleva la suela UA FLOW a su máxima expresión. Sin goma exterior separada, la suela es amortiguación y tracción a la vez. Increíblemente ligera y reactiva para un guard de élite.",
    pros: ["UA FLOW: amortiguación y tracción integradas", "Muy ligera para la tecnología que ofrece", "Respuesta excepcional al corte", "Continuación de la exitosa línea Curry"],
    contras: ["Horma estrecha — no apta para pies anchos", "Soporte de tobillo limitado al ser low", "Superada por la Curry 12"],
    veredicto: "Una de las mejores opciones para guards que buscan máxima respuesta con tecnología UA FLOW. Vale la pena encontrarla a precio rebajado.",
    imagen_principal: "/shoes/ua-curry-11.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/under-armour-curry-11-review/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/under-armour-curry-11/" },
    ],
    ultima_actualizacion: "2026-05-29",
    oculto: true,
    precio_msrp_eur: 160,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0CMK2W8HH?tag=canchazapa-21", precio_actual: 95, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" }, // s52 21-sep: era una busqueda; ficha real "Under Armour Curry 11 Domaine - Tenis para hombre", con add-to-cart-button, 95,00 EUR
      { tienda: "amazon_es", url: "https://www.amazon.es/Under-Armour-Tenis-baloncesto-Curry/dp/B0DNCSY6DK/ref=sr_1_1?tag=canchazapa-21", precio_actual: 0, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-18" }, // w17 18-sep: es otra variante (corte o segmento) (la ficha enlazaba una busqueda)
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // ADIDAS HARDEN VOL 8 — Predecesor del Vol 9
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "adidas-harden-vol-8",
    slug: "adidas-harden-vol-8",
    marca: "Adidas",
    modelo: "Harden Vol 8",
    generacion: 8,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "James Harden",
    tecnologia_clave: ["Boost de longitud completa (Jetboost)", "herringbone", "malla tejida"],
    predecesor_id: null,
    sucesor_id: "adidas-harden-vol-9",

    peso_real_g: 447,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 9,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 9,
      estabilidad: 9,
      peso_score: 4,
      durabilidad_outdoor: 2,
      ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["signature", "guard", "escolta", "tirador"],

    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [70, 100],
      estilos: ["tirador", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot", "ala-pivot"], estilos: ["potente"] },

    resumen: "La Harden Vol 8 consolida el uso de Boost de longitud completa en la línea signature de Harden. Tracción herringbone multidireccional fiable y perfil bajo que favorece el juego de manejo de balón y tiro exterior.",
    pros: [
      "Boost de longitud completa: buena relación amortiguación-respuesta",
      "Tracción herringbone multidireccional",
      "Buena ventilación gracias a la malla tejida",
    ],
    contras: [
      "Superada por la Vol 9 en todos los aspectos",
      "Soporte lateral básico",
      "Precio original elevado para lo que ofrece hoy",
    ],
    veredicto: "Una buena zapatilla de guard en su momento. Ahora se puede encontrar a buen precio de segunda mano o en outlets. Sólida si la encuentras rebajada.",

    imagen_principal: "/shoes/adidas-harden-vol-8.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/adidas-harden-vol-8-review/" },
    ],
    ultima_actualizacion: "2026-05-29",

    precio_msrp_eur: 160,
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-adidas-harden-vol-8-purple-burst.html", precio_actual: 84.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: Purple Burst, 5 tallas
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=adidas+harden+vol+8+baloncesto&tag=canchazapa-21", precio_actual: 80, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fadidas%2Fzapatillas-de-baloncesto-adidas-harden-volume-8-rojo-109405.html", precio_actual: 76.78, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    // JORDAN WHY NOT .6 — Russell Westbrook, mid
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "jordan-why-not-6",
    slug: "jordan-why-not-6",
    marca: "Jordan",
    modelo: "Why Not .6",
    generacion: 6,
    año_lanzamiento: 2022,
    genero: "unisex",
    signature_player: "Russell Westbrook",
    tecnologia_clave: ["Forefoot Zoom Air unit", "EVA/Phylon foam midsole", "herringbone", "low-top"],
    predecesor_id: null,
    sucesor_id: null,

    peso_real_g: 335,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",

    puntuaciones: {
      traccion: 7,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 9,
      durabilidad_outdoor: 3,
      ventilacion: 7,
    },
    categoria_principal: "responsive",
    tags: ["signature", "guard", "escolta", "explosivo", "low-top"],

    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [70, 100],
      estilos: ["explosivo", "equilibrado"],
      lesiones_compatibles: [],
    },
    no_recomendada_para: { posiciones: ["pivot", "ala-pivot"], estilos: ["potente"] },

    resumen: "La Why Not .6 refleja el estilo de juego explosivo y sin frenos de Russell Westbrook. Zoom Air en el antepié sobre espuma EVA/Phylon para respuesta en cada zancada. Es de corte low: prioriza agilidad, no sujeción de tobillo.",
    pros: [
      "Zoom Air en el antepié: respuesta inmediata",
      "Tracción herringbone multidireccional fiable",
      "Cushion equilibrado para el juego explosivo",
    ],
    contras: [
      "Firma de un jugador en declive — disponibilidad cayendo",
      "Algo pesada para ser una 'explosiva'",
      "No destaca en ninguna categoría de forma sobresaliente",
    ],
    veredicto: "Una zapatilla sólida para bases explosivos. Se puede encontrar a precio reducido dado que Westbrook ya no es el nombre que era.",

    imagen_principal: "/shoes/jordan-why-not-6.webp",
    imagenes: [],

    fuentes: [
      { tipo: "evaluacion-propia" },
    ],
    ultima_actualizacion: "2026-05-29",

    oculto: true,
    precio_msrp_eur: 110,
    links_compra: [
      { tienda: "nike_es", url: "https://www.nike.com/es/w?q=why+not+6&vst=why+not+6", precio_actual: 90, disponible: false, tiene_afiliado: false, ultima_verificacion: "2026-09-09" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=jordan+why+not+6+baloncesto&tag=canchazapa-21", precio_actual: 80, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // ADIDAS OWNTHEGAME 2.0 — Budget todo terreno
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  {
    id: "adidas-ownthegame-2",
    slug: "adidas-ownthegame-2",
    marca: "Adidas",
    modelo: "Ownthegame 2.0",
    generacion: 2,
    año_lanzamiento: 2021,
    genero: "unisex",
    tecnologia_clave: ["Bounce", "herringbone", "goma duradera"],
    predecesor_id: null,
    sucesor_id: "adidas-ownthegame-3",

    peso_real_g: 370,
    altura: "low",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 6,
      amortiguacion: 6,
      respuesta: 5,
      soporte_lateral: 6,
      estabilidad: 7,
      peso_score: 7,
      durabilidad_outdoor: 7,
      ventilacion: 6,
    },
    categoria_principal: "balanced",
    tags: ["budget", "entrenamiento", "todas-posiciones", "outdoor"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero", "ala-pivot", "pivot"],
      peso_jugador_kg: [60, 110],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { estilos: ["explosivo"] },

    resumen: "La Ownthegame 2.0 de Adidas es la opción budget más accesible de la marca alemana. Cushion básico y suela herringbone duradera que la convierten en una buena zapatilla de entrenamiento o de iniciación al baloncesto.",
    pros: [
      "Precio muy accesible",
      "Buena durabilidad para exterior",
      "Tracción herringbone básica pero funcional",
      "Disponible en muchas tallas y colores",
    ],
    contras: [
      "Cushion básico — no para competición seria",
      "Pesada para su nivel de prestaciones",
      "Superada por la Ownthegame 3",
    ],
    veredicto: "Perfecta como primera zapatilla de baloncesto o para entrenamientos casuales. No esperes rendimiento de competición, pero para iniciarse o entrenar es más que suficiente.",

    imagen_principal: "/shoes/adidas-ownthegame-2.webp",
    imagenes: [],

    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-20",

    oculto: true,
    precio_msrp_eur: 70,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=adidas+ownthegame+2.0+baloncesto&tag=canchazapa-21", precio_actual: 50, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fzapatilla-ownthegame-2-0-talla-42-gw5483-gris%2Fc4ab000b-b12b-40a2-91b3-84c32b724b7f%2Fc1c250", precio_actual: 81.4, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // w24 21-sep: ADULTO (GW5483), no el 3.0 ni el escolar. 1,16x MSRP y SOLO talla 42: opcion debil
    ],
  },

  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // UNDER ARMOUR ASSERT 10 — Budget UA entrenamiento
  // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  // DELETED: ua-assert-10 (zapatilla de running de UA, no de baloncesto)

  // ─────────────────────────────────────────────────────────────────────────
  // 131. NIKE KD 19 – Kevin Durant 19ª, Zoom Strobel + Cushlon 3.0, TPU dagger
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "nike-kd-19",
    slug: "nike-kd-19",
    marca: "Nike",
    modelo: "KD 19",
    generacion: 19,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Kevin Durant",
    tecnologia_clave: ["Zoom Strobel full-length", "Cushlon 3.0", "Midfoot TPU shank", "TPU dagger upper"],
    predecesor_id: "nike-kd-18",
    sucesor_id: null,

    peso_real_g: 440,
    altura: "low",
    horma: "estrecha",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "synthetic",

    puntuaciones: {
      traccion: 10,
      amortiguacion: 10,
      respuesta: 8,
      soporte_lateral: 9,
      estabilidad: 9,
      peso_score: 4,
      durabilidad_outdoor: 4,
      ventilacion: 8,
    },
    categoria_principal: "responsive",
    tags: ["signature", "tope-de-gama", "moderna", "low-top", "guards", "2025"],

    ideal_para: {
      posiciones: ["escolta", "alero", "base"],
      peso_jugador_kg: [70, 100],
      estilos: ["explosivo", "equilibrado", "tirador"],
      lesiones_compatibles: ["rodillas"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },

    resumen:
      "La Nike KD 19 marca un giro radical en la línea de Kevin Durant: abandona el knit y apuesta por una estructura TPU tipo 'daga' inspirada en su apodo 'Slim Reaper'. El Zoom Strobel full-length paired con Cushlon 3.0 ofrece el mejor balance respuesta-amortiguación de la línea hasta la fecha.",
    pros: [
      "Zoom Strobel full-length: bounce y respuesta top en 2025",
      "Cushlon 3.0 absorbe impactos sin sacrificar court feel",
      "Upper TPU estructurado: lockdown superior al knit",
      "Upper sólido que sujeta bien el pie",
      "Tracción herringbone sólida en pista interior",
    ],
    contras: [
      "Horma estrecha: incómoda para pies anchos o normales",
      "Upper TPU: menos transpirable que modelos de mesh o knit",
      "Durabilidad outdoor moderada",
      "Low-top: soporte de tobillo limitado",
    ],
    veredicto:
      "La mejor KD en años. Si eres escolta o alero, tienes pie estrecho y priorizas respuesta y bounce, la KD 19 es una de las compras más inteligentes de 2026. Para pies anchos, considera la KD 18 o la Air Jordan 40; si necesitas sujeción de tobillo, busca una mid.",

    imagen_principal: "/shoes/nike-kd-19.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-kd-19-review/" },
    ],
    ultima_actualizacion: "2026-05-25",

    precio_msrp_eur: 149.99,
    links_compra: [
      { tienda: "nike_es", url: "https://www.nike.com/es/t/kd19-zapatillas-de-baloncesto-kHLnTNgP/IH1117-400", precio_actual: 159.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=nike+kd+19+baloncesto&tag=canchazapa-21", precio_actual: 149.99, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 132. AIR JORDAN 40 – ZoomX + Zoom Strobel: primera en la historia Nike
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "jordan-40",
    slug: "jordan-40",
    marca: "Jordan",
    modelo: "Air Jordan 40",
    generacion: 40,
    año_lanzamiento: 2025,
    genero: "unisex",
    tecnologia_clave: ["ZoomX foam full-length", "Zoom Strobel", "6 internal webbing straps", "40° herringbone traction"],
    predecesor_id: null,
    sucesor_id: "jordan-41",

    peso_real_g: 439,
    altura: "low",
    horma: "estrecha",
    drop_mm: 5,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",

    puntuaciones: {
      traccion: 10,
      amortiguacion: 9,
      respuesta: 10,
      soporte_lateral: 9,
      estabilidad: 9,
      peso_score: 4,
      durabilidad_outdoor: 3,
      ventilacion: 8,
    },
    categoria_principal: "cushion-focused",
    tags: ["tope-de-gama", "moderna", "2025", "zoomx", "mainline-jordan"],

    ideal_para: {
      posiciones: ["escolta", "alero", "ala-pivot"],
      peso_jugador_kg: [75, 110],
      estilos: ["equilibrado", "potente", "tirador"],
      lesiones_compatibles: ["rodillas"],
    },
    no_recomendada_para: {
      posiciones: ["base"],
      estilos: ["explosivo"],
    },

    resumen:
      "La Air Jordan 40 es un hito en la historia de Nike: primera zapatilla que combina ZoomX foam full-length (85% energy return, la misma tecnología del Vaporfly) con Zoom Strobel. El resultado es la amortiguación más avanzada que Jordan Brand ha puesto en una zapatilla de baloncesto. Seis correas internas de sujeción y patrón herringbone de 40° completan un paquete premium.",
    pros: [
      "ZoomX + Zoom Strobel: combinación de cushion más avanzada de Jordan Brand",
      "85% energy return — el máximo en baloncesto",
      "6 correas internas: lockdown y contención lateral excepcionales",
      "Herringbone de 40° optimizado para arranques y frenadas",
      "Materiales premium que justifican el precio",
    ],
    contras: [
      "El ZoomX es imán de polvo: traction se degrada rápido sin limpiar",
      "Ligera inestabilidad en el antepié bajo carga lateral intensa",
      "Precio muy elevado",
      "Pesada para ser una zapatilla de guards",
    ],
    veredicto:
      "La Air Jordan 40 es la zapatilla mainline de Jordan Brand más impresionante en años. Si buscas el máximo cushion posible en un modelo Jordan, aquí está. Ideal para aleros y forwards que priorizan amortiguación sobre velocidad. Para bases, el ZoomX es excesivo y el precio no justifica el rendimiento extra.",

    imagen_principal: "/shoes/jordan-40.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/air-jordan-40-performance-review/" },
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/air-jordan-40/" },
    ],
    ultima_actualizacion: "2026-05-25",

    precio_msrp_eur: 199.99,
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012501438353.html", precio_actual: 193.39, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-24" }, // 18-sep: el item ya no existe en AliExpress
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=air+jordan+40+baloncesto&tag=canchazapa-21", precio_actual: 199.99, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
      // Nike ES SI la vende (199,99 EUR, verificado con navegador el 18-sep). No es afiliado
      // nuestro, asi que sale como "Ver precio en Nike" sin numero. Se repone aqui porque al
      // morir su item de AliExpress la ficha se quedo sin ninguna opcion de compra.
      { tienda: "nike_es", url: "https://www.nike.com/es/t/air-jordan-40-zapatillas-de-baloncesto-CNT7P4t3/IM8206-800", precio_actual: 199.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-09-18" },
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fjordan-40-dusty-rose%2Fbb604729-0161-4214-8cae-712df6278612%2Fc24", precio_actual: 155.49, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 2026-10-04: w28 Decathlon marketplace (W.Sneakers), Dusty Rose, 3 tallas (opción débil)
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 133. ADIDAS DAME X – Damian Lillard 10ª, primer modelo signature <100€
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "adidas-dame-x",
    slug: "adidas-dame-x",
    marca: "Adidas",
    modelo: "Dame X",
    generacion: 10,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Damian Lillard",
    tecnologia_clave: ["Lightstrike midsole", "Stretch-woven upper", "Generative rubber outsole"],
    predecesor_id: "adidas-dame-9",
    sucesor_id: null,

    peso_real_g: 414,
    altura: "low",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 9,
      amortiguacion: 9,
      respuesta: 9,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 5,
      durabilidad_outdoor: 3,
      ventilacion: 9,
    },
    categoria_principal: "balanced",
    tags: ["signature", "budget", "low-top", "guards", "2025", "valor"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 90],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },

    resumen:
      "La Adidas Dame X es el décimo modelo signature de Damian Lillard y el primero de la historia de adidas Basketball en tener un precio de entrada tan contenido. Sin sacrificar rendimiento: Lightstrike sólido, upper stretch-woven ligero y suela generativa multidireccional. Una propuesta honesta y bien ejecutada para guards con presupuesto ajustado.",
    pros: [
      "Una de las signature más económicas de adidas",
      "Tracción multidireccional fiable en pista interior",
      "Upper stretch-woven ligero y bien ventilado",
      "Cómoda desde el primer día",
      "Buena relación calidad-precio para guards y escoltas",
    ],
    contras: [
      "Lightstrike básico (no Pro): respuesta inferior a la AE 3",
      "Materiales de calidad más modesta que la Dame 9",
      "Sin función de cushion alta: no apta para jugadores >95kg",
      "Durabilidad outdoor limitada",
    ],
    veredicto:
      "La Dame X es el punto de entrada perfecto al catálogo signature de adidas. Por lo que cuesta ofrece más que muchos modelos genéricos de precio similar. Si eres base, escolta o alero, juegas en pista interior y no quieres gastar mucho, es una de las mejores opciones del mercado 2025.",

    imagen_principal: "/shoes/adidas-dame-x.webp",
    imagenes: [],

    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/adidas-dame-x/" },
    ],
    ultima_actualizacion: "2026-05-25",

    precio_msrp_eur: 90, // 21-oct: «Precio original» en adidas.es
    links_compra: [
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fzapatillas-de-baloncesto-adulto-adidas-dame-x-gris-plateado%2F373766%2Fm8998618", precio_actual: 33.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21", nota: "Solo queda la talla 47 1/3" },
      { tienda: "adidas_es", url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Fzapatilla-dame-x%2FKI5949.html", precio_actual: 45, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: solo 1 talla en la página
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0FCD64VTF?tag=canchazapa-21", precio_actual: 90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-08-06" },
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fadidas%2Fzapatillas-de-baloncesto-adidas-dame-x-rosa-144325.html", precio_actual: 50.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },

  // ADIDAS DAME X GS — versión junior de la signature budget de Lillard
  {
    id: "adidas-dame-x-gs",
    slug: "adidas-dame-x-gs",
    marca: "Adidas",
    modelo: "Dame X GS",
    generacion: 10,
    año_lanzamiento: 2025,
    genero: "gs",
    signature_player: "Damian Lillard",
    tecnologia_clave: ["Lightstrike midsole", "Stretch-woven upper", "Generative rubber outsole"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 360,
    altura: "low",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9, amortiguacion: 9, respuesta: 9,
      soporte_lateral: 8, estabilidad: 8, peso_score: 8,
      durabilidad_outdoor: 3, ventilacion: 9,
    },
    categoria_principal: "balanced",
    tags: ["signature", "junior", "budget"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [35, 65],
      estilos: ["equilibrado", "explosivo", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen:
      "Versión junior (Grade School) de la Dame X, la signature más económica de Lillard, en tallaje niño. Mismo Lightstrike sólido y suela generativa del adulto: muchísimo rendimiento por muy poco dinero.",
    pros: [
      "Lightstrike cómodo y reactivo",
      "Relación calidad-precio brutal para una signature",
      "Ligera y versátil",
      "Buena tracción multidireccional",
    ],
    contras: [
      "Tallaje GS: hasta EU 40 aprox.",
      "Materiales sencillos",
      "Outdoor correcto pero no ideal",
    ],
    veredicto:
      "La signature junior más rentable de adidas: por su precio ofrece más que muchas zapas más caras. Ideal para el junior de perímetro que empieza a competir.",
    imagen_principal: "/shoes/adidas-dame-x.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-12",
    precio_msrp_eur: 75,
    links_compra: [
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fadidas-zapatilla-baloncesto-ninos-dame-x-j-rone-jp8639-1001075060-p", precio_actual: 50.73, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 134. UA D. FOX 2 (Curry Brand) – De'Aaron Fox 2ª, Charged + UA Flow
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "ua-d-fox-2",
    slug: "ua-d-fox-2",
    marca: "Under Armour",
    modelo: "D. Fox 2",
    generacion: 2,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "De'Aaron Fox",
    tecnologia_clave: ["UA Flow (entresuela y suela en una pieza)", "Molded engineered strap", "External TPU heel counter"],
    predecesor_id: null,
    sucesor_id: null,

    peso_real_g: 340,
    altura: "low",
    horma: "estrecha",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 8,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 8,
      durabilidad_outdoor: 2,
      ventilacion: 8,
    },
    categoria_principal: "responsive",
    tags: ["signature", "low-top", "guards", "curry-brand", "2025", "ua-flow"],

    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [65, 95],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: {
      posiciones: ["pivot", "ala-pivot"],
      estilos: ["potente"],
    },

    resumen:
      "La UA D. Fox 2 es la segunda zapatilla signature de De'Aaron Fox bajo el paraguas de Curry Brand (Under Armour). Monta UA Flow de largo completo, que hace de entresuela y de suela a la vez, aportando una plataforma ligera, reactiva y con excelente durabilidad. El strap moldeado de ingeniería y el TPU heel counter exterior añaden lockdown sin penalizar el peso.",
    pros: [
      "UA Flow outsole: tracción firme y durabilidad superior al promedio",
      "UA Flow: responsive y confortable para guards",
      "Strap moldeado: lockdown y contención lateral excelentes",
      "Upper ligero y transpirable",
      "Precio razonable para un signature shoe premium",
    ],
    contras: [
      "Horma estrecha: no recomendada para pies anchos",
      "Low-top: soporte de tobillo limitado",
      "Cushion moderado: no ideal para jugadores >95kg",
      "Disponibilidad limitada en España",
    ],
    veredicto:
      "La mejor propuesta de Curry Brand en 2025 para bases explosivos. Si tu prioridad es un primer paso rápido, tracción fiable y lockdown excepcional, la D. Fox 2 compite directamente con la Nike Ja 3 y la AE 3. Para pies anchos o jugadores grandes, mejor mirar otra opción.",

    imagen_principal: "/shoes/ua-d-fox-2.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/curry-fox-2-performance-review/" },
    ],
    ultima_actualizacion: "2026-05-25",

    precio_msrp_eur: 119.99,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA57852858%2F", precio_actual: 129.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-21" }, // s52 21-sep: repuesta. "Zapatillas De Baloncesto De Adulto D. Fox 2 Under Armour - Coral", boton "Anadir a la cesta", 129,99 EUR (el 16-sep estaba SoldOut a 90,99)
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0G4J8HXXV?tag=canchazapa-21", precio_actual: 84.95, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 135. NIKE KOBE 9 HIGH PROTRO – Retro high, cushion Zoom Air
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "nike-kobe-9-high-protro",
    slug: "nike-kobe-9-high-protro",
    marca: "Nike",
    modelo: "Kobe 9 High Protro",
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Kobe Bryant",
    tecnologia_clave: ["Nike React foam drop-in (removable insole)", "Flyknit upper", "carbon fiber plate"],
    predecesor_id: "nike-kobe-8-protro",
    sucesor_id: null,

    peso_real_g: 398,
    altura: "high",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "knit",

    puntuaciones: {
      traccion: 10,
      amortiguacion: 9,
      respuesta: 9,
      soporte_lateral: 9,
      estabilidad: 9,
      peso_score: 6,
      durabilidad_outdoor: 8,
      ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["protro", "signature", "high-top", "kobe", "2024"],

    ideal_para: {
      posiciones: ["alero", "escolta", "ala-pivot"],
      peso_jugador_kg: [70, 105],
      estilos: ["equilibrado", "potente"],
      lesiones_compatibles: ["tobillos", "rodillas"],
    },
    no_recomendada_para: {
      posiciones: [],
      estilos: ["explosivo"],
    },

    resumen:
      "La Kobe 9 High Protro recupera el modelo más voluminoso de la línea Kobe con inserto drop-in de React y upper Flyknit, actualizado con suela moderna. La caña alta y el soporte lateral la hacen ideal para jugadores que buscan protección máxima de tobillo sin renunciar a tracción y cushion de primer nivel.",
    pros: [
      "Caña alta con excelente protección de tobillo",
      "React drop-in: cushion reactivo y bajo al suelo",
      "Tracción herringbone de muy alta calidad",
      "Upper Flyknit: ligero para ser high-top",
      "Icónica estética Kobe con actualización técnica",
    ],
    contras: [
      "385g — pesada para guards que priorizan velocidad",
      "Precio elevado como toda la línea Protro",
      "High-top puede sentirse rígido las primeras horas",
    ],
    veredicto:
      "La mejor Kobe Protro para jugadores que necesitan protección de tobillo. Aleros y ala-pívots con historial de esguinces encontrarán aquí un equilibrio excepcional entre estética retro y rendimiento moderno.",

    imagen_principal: "/shoes/nike-kobe-9-high-protro.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia" },
    ],
    ultima_actualizacion: "2026-05-26",
    precio_msrp_eur: 199.99,
    links_compra: [
      { tienda: "nike_es", url: "https://www.nike.com/es/w?q=kobe+9+protro&vst=kobe+9+protro", precio_actual: 199.99, disponible: false, tiene_afiliado: false, ultima_verificacion: "2026-09-09" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=nike+kobe+9+protro+baloncesto&tag=canchazapa-21", precio_actual: 199.99, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fzapatillas-kobe-9-elite-protro-halo%2F7e1cd57a-44ea-4efc-b0e3-a9f70c30f270%2Fc4", precio_actual: 274.10, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-21" }, // w24 21-sep: "Halo" SIN "Low" = la Elite alta; Decathlon lista la Low aparte. 1,37x MSRP, marketplace
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 136. ADIDAS HARDEN VOL. 10 – Lightstrike Pro, guard premium
  // Ya en catálogo como adidas-harden-vol-10 (imagen fija ahora)
  // 136. JORDAN SUPER FLY 10 – Verticalidad, pívots y aleros
  // ─────────────────────────────────────────────────────────────────────────
  // DELETED: jordan-super-fly-10 (línea Super.Fly discontinuada por Jordan)

  // ─────────────────────────────────────────────────────────────────────────
  // 137. PUMA MB.06 – LaMelo Ball, Nitro foam, guard explosivo
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "puma-mb-06",
    slug: "puma-mb-06",
    marca: "Puma",
    modelo: "MB.06",
    generacion: 6,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "LaMelo Ball",
    tecnologia_clave: ["Drop-in midsole", "Nitro foam (doble densidad)", "paredes laterales de soporte"],
    predecesor_id: "puma-mb05",
    sucesor_id: null,

    peso_real_g: 372,
    altura: "low",
    horma: "normal",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 9,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 7,
      durabilidad_outdoor: 7,
      ventilacion: 8,
    },
    categoria_principal: "responsive",
    tags: ["trending","signature", "low-top", "guards", "lamelo", "2025", "nitro"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 95],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },

    resumen:
      "La MB.06 es la sexta generación de la línea signature de LaMelo Ball con Puma. Midsole drop-in con Nitro foam y paredes laterales de soporte. Más reactiva que la MB.05 con mejor tracción en interior. La propuesta de Puma en el segmento guard explosivo de 2025.",
    pros: [
      "Nitro foam 2025: más reactivo y ligero que la generación anterior",
      "Midsole drop-in: más cerca de la pista",
      "Diseño llamativo — LaMelo tiene el mejor colorway game del mercado",
      "Buena ventilación para partidos largos",
      "Tracción sólida en interior",
    ],
    contras: [
      "Soporte lateral moderado — low-top sin TPU lateral",
      "Durabilidad outdoor limitada",
      "No compite con GT Cut 4 o AE 3 en rendimiento puro",
    ],
    veredicto:
      "La mejor MB de la línea hasta la fecha. Para guards de hasta 90kg que quieren una zapatilla reactiva, llamativa y con buena ventilación, la MB.06 es una alternativa sólida a la AE 3 y la Ja 3 en 2025.",

    imagen_principal: "/shoes/puma-mb-06.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia" },
    ],
    ultima_actualizacion: "2026-05-29",
    precio_msrp_eur: 125, // tarifa de Puma ES el 4-oct (JSON-LD de primer nivel); antes 139,99 estimado
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0HKNHGYQB?tag=canchazapa-21", precio_actual: 91.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: Shooting Star, Unisex adulto, carrito, 40-44,5 a 91,99
      { tienda: "puma_es", url: "https://eu.puma.com/es/es/pd/zapatillas-de-baloncesto-mb06-shooting-star-unisex/313624", precio_actual: 125, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-04" }, // 2026-10-04: Shooting Star unisex 313624, JSON-LD InStock, 13 de 16 tallas
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/puma/mb.06-shooting-star-dark-amethyst-lavender-alert", precio_actual: 124.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" }, // 2026-10-04: JSON-LD InStock, SKU 313624-01
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-puma-mb06-shooting-stars.html", precio_actual: 119.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: Shooting Stars, 9 tallas
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 138. ADIDAS PRO VISION – Budget court, exterior durable
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "adidas-pro-vision",
    slug: "adidas-pro-vision",
    marca: "Adidas",
    modelo: "Pro Vision",
    año_lanzamiento: 2018,
    genero: "unisex",
    tecnologia_clave: ["Bounce", "Rubber outsole", "Mesh upper"],
    predecesor_id: null,
    sucesor_id: null,

    peso_real_g: 425,
    altura: "mid",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 6,
      amortiguacion: 6,
      respuesta: 6,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 5,
      durabilidad_outdoor: 7,
      ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["budget", "outdoor", "mid-top", "2024", "adidas"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero", "ala-pivot"],
      peso_jugador_kg: [60, 100],
      estilos: ["equilibrado", "potente"],
    },
    no_recomendada_para: {
      posiciones: [],
      estilos: ["explosivo"],
    },

    resumen:
      "La Adidas Pro Vision es la zapatilla de entrada/mid-range de Adidas para 2024. Bounce básico, suela de goma robusta con buena durabilidad outdoor y horma mid-top versátil. Sin tecnología premium pero con el build quality típico de Adidas a un precio accesible. Perfecta como primera zapatilla o para uso outdoor moderado.",
    pros: [
      "Durabilidad outdoor alta — suela de goma resistente al asfalto",
      "Mid-top con soporte lateral decente",
      "Precio competitivo para el nivel Adidas",
      "Horma versátil — funciona para casi todas las posiciones",
    ],
    contras: [
      "Bounce básico — sin la respuesta del Lightstrike o Boost",
      "No apta para jugadores de alto rendimiento",
      "Peso alto para no tener tecnología premium",
    ],
    veredicto:
      "La opción de Adidas para quien busca una zapatilla fiable y económica con buena durabilidad outdoor. No es para alto rendimiento — para eso mira la AE 3 o Dame X. Pero para recreativo casual en interior y exterior, cumple bien.",

    imagen_principal: "/shoes/adidas-pro-vision.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/adidas-pro-vision/" },
    ],
    ultima_actualizacion: "2026-05-29",
    precio_msrp_eur: 74.99,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B07HF9YN5L?tag=canchazapa-21", precio_actual: 171.09, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-08-29" },
    ],
  },

  // ─── SESIÓN 8: 5 zapas nuevas ────────────────────────────────────────────────
  {
    id: "jordan-xxxix",
    slug: "jordan-xxxix",
    marca: "Jordan",
    modelo: "Air Jordan 39",
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["Full-length ZoomX foam", "Full-length Air Zoom", "Herringbone traction"],
    predecesor_id: "jordan-xxxviii",
    sucesor_id: null,

    peso_real_g: 394,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 9,
      amortiguacion: 10,
      respuesta: 10,
      soporte_lateral: 6,
      estabilidad: 7,
      peso_score: 6,
      durabilidad_outdoor: 2,
      ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["2024", "jordan", "low-top", "zoomx", "air-zoom", "signature", "paolo-banchero"],

    ideal_para: {
      posiciones: ["escolta", "alero", "ala-pivot"],
      peso_jugador_kg: [70, 105],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: [],
    },

    resumen:
      "La Air Jordan XXXIX es la primera zapatilla de baloncesto con ZoomX de longitud completa + Air Zoom de longitud completa combinados — un hito en cushioning de Jordan Brand. Debutada por Paolo Banchero en los playoffs 2024, ofrece un nivel de amortiguación sin precedentes en la línea Jordan sin sacrificar respuesta. La suela herringbone mantiene la tracción excelente de la línea.",
    pros: [
      "ZoomX full-length + Air Zoom full-length — el mejor cushion de la historia de Jordan Brand",
      "Tracción herringbone elite en interior",
      "Diseño premium — una de las mejor acabadas de 2024",
      "Versátil para escoltas, aleros y ala-pívots",
    ],
    contras: [
      "Precio muy elevado",
      "No apta para outdoor — suela suave ZoomX se desgasta rápido",
      "No la mejor para pívots con mucho impacto",
    ],
    veredicto:
      "La XXXIX es la cúspide de la tecnología Jordan en 2024. Si buscas el máximo cushion en una zapatilla Jordan sin renunciar a la tracción herringbone clásica, es la opción. Compite directamente con el LeBron 22 en amortiguación.",

    imagen_principal: "/shoes/jordan-xxxix.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/air-jordan-39-review/" },
    ],
    ultima_actualizacion: "2026-05-29",
    precio_msrp_eur: 200,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0B3T928QG?tag=canchazapa-21", precio_actual: 175.57, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-08-06" }, // w17 18-sep: es la Air Jordan 1 Mid (el 39 del titulo es la TALLA)
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fzapatillas-de-baloncesto-jordan-modelo-air-jordan-xxxix-noir-para-hombre%2F6f326410-da78-4abe-b31a-c87ad64c460b%2Fc1", precio_actual: 176.28, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-21" }, // w24 21-sep, verificado con navegador: marketplace (Stateside), 1 unidad, SOLO talla 42.5
    ],
  },




  {
    id: "puma-stewie-3",
    slug: "puma-stewie-3",
    marca: "Puma",
    modelo: "Stewie 3",
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["Drop-in midsole de ProFoam", "unidad Nitrofoam en antepié", "TPU shank plate", "patrón de tracción radial"],
    predecesor_id: null,
    sucesor_id: null,

    peso_real_g: 464,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 7,
      amortiguacion: 8,
      respuesta: 7,
      soporte_lateral: 9,
      estabilidad: 9,
      peso_score: 3,
      durabilidad_outdoor: 2,
      ventilacion: 7,
    },
    categoria_principal: "responsive",
    tags: ["2024", "puma", "low-top", "mujer", "breanna-stewart", "guards", "nitrofoam"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 85],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: {
      posiciones: ["pivot", "ala-pivot"],
      estilos: ["potente"],
    },

    resumen:
      "La Puma Stewie 3 es la tercera firma de Breanna Stewart (dos veces campeona WNBA). Combina un drop-in de ProFoam con una unidad de Nitrofoam en el antepié y una placa de TPU para estabilidad torsional. Su upper de malla tejida es más transpirable que generaciones anteriores. Diseñada específicamente para la anatomía del pie femenino — no es un modelo masculino recoloreado.",
    pros: [
      "Nitrofoam + ProFoam — drop-in con unidad Nitrofoam en el antepié",
      "Horma femenina real — superior al ajuste de modelos unisex",
      "Estabilidad y soporte lateral muy sólidos",
      "Tracción radial sólida en interior",
    ],
    contras: [
      "Cushion limitado para posiciones interiores",
      "Low-top — poca protección de tobillo",
      "Disponibilidad en España más limitada que Nike o Adidas",
    ],
    veredicto:
      "La Stewie 3 es una de las pocas zapatillas de baloncesto con diseño femenino real. Si juegas de base o escolta y quieres tecnología de primer nivel a buen precio, es una de las mejores opciones del mercado en 2024-2025.",

    imagen_principal: "/shoes/puma-stewie-3.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/puma-stewie-3-review/" },
      { tipo: "evaluacion-propia", url: "https://ballershoesdb.com/shoes/puma-stewie-3/" },
    ],
    ultima_actualizacion: "2026-05-26",
    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=Puma+Stewie+3+baloncesto&tag=canchazapa-21", precio_actual: 70.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-05-28" },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // ZAPAS RETRO / HISTÓRICAS — excluidas del quiz (es_retro: true)
  // Puntuaciones = rendimiento técnico real de su época, no valor coleccionismo
  // ═══════════════════════════════════════════════════════════════════════════

  // ─────────────────────────────────────────────────────────────────────────
  // R-01. AIR JORDAN 1 (1985)
  {
    id: "air-jordan-1",
    slug: "air-jordan-1",
    es_retro: true,
    marca: "Jordan",
    modelo: "Air Jordan 1",
    año_lanzamiento: 1985,
    genero: "unisex",
    signature_player: "Michael Jordan",
    tecnologia_clave: ["Cuero", "Nike Air (unidad oculta en la mediasuela)", "Foam midsole", "Alta caña"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 460,
    altura: "high",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 4,
      amortiguacion: 3,
      respuesta: 2,
      soporte_lateral: 5,
      estabilidad: 5,
      peso_score: 4,
      durabilidad_outdoor: 5,
      ventilacion: 3,
    },
    categoria_principal: "balanced",
    tags: ["retro", "iconic", "jordan", "leather", "high-top", "coleccionismo"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero", "ala-pivot", "pivot"],
      peso_jugador_kg: [50, 130],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: {
      lesiones: ["rodillas", "tobillos", "fascia"],
      posiciones: ["pivot"],
    },
    resumen: "La que lo empezó todo. La Air Jordan 1 de 1985 fue baneada por la NBA, calzó al mejor de todos los tiempos y redefinió lo que una zapatilla podía significar culturalmente. Tecnológicamente, por estándares actuales, es un cuero pesado con foam básico y una unidad Nike Air oculta en la mediasuela. Su score refleja eso — pero nadie la compra para jugar.",
    pros: [
      "Icono cultural absoluto — la zapatilla más influyente de la historia",
      "Construcción en cuero que dura décadas si se cuida",
      "Alta caña: algo de soporte de tobillo pasivo",
      "Disponible en cientos de colorways únicos",
    ],
    contras: [
      "Sin Air visible ni amortiguación moderna — foam básico",
      "Muy pesada para estándares actuales (460g+)",
      "Cero transpirabilidad en cuero completo",
      "No recomendada para jugar en serio con ella",
    ],
    veredicto: "Muy flojo en rendimiento, enorme en historia. Si vas a la pista con unas AJ1, hazlo por estilo, no por performance. Para colección, con atadura cultural incalculable.",
    imagen_principal: "/shoes/air-jordan-1.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-03",
    precio_msrp_eur: 180,
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fnike-air-jordan-1-retro-high-og-reverse-panda.html", precio_actual: 169.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
      { tienda: "amazon_es", url: "https://www.amazon.es/Air-Jordan-Retro-Low-OG/dp/B0CZHKXTZN/ref=sr_1_1?tag=canchazapa-21", precio_actual: 126.85, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-13" },
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA52028803-zapatillas-de-baloncesto-de-hombre-air-jordan-1-mid-jordan%2F", precio_actual: 70, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-29" }, // Air Jordan 1 MID: otro producto (la ficha es la 1 High)
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatilla/jordan/air-jordan-1-mid-sail-midnight-green-pure-platinum", precio_actual: 84, disponible: false, tiene_afiliado: false, ultima_verificacion: "2026-06-03" }, // Air Jordan 1 MID: otro producto (la ficha es la 1 High)
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatilla/jordan/air-jordan-1-mid-white-white-white", precio_actual: 98, disponible: false, tiene_afiliado: false, ultima_verificacion: "2026-06-05" }, // Air Jordan 1 MID: otro producto (la ficha es la 1 High)
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fzapatillas-1-retro-high-og-satin-bred%2Fd458e42d-95be-4b3d-ba9d-407bfd810831%2Fc14c1", precio_actual: 117, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-05" }, // Decathlon 17-sep: redirige a la categoria (ficha retirada)
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fzapatillas-1-high-og-lost-and-found%2F378773b8-208e-4fbf-88af-580b422fb96a%2Fc4", precio_actual: 270.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: hoy 270,90 € (revendedor)
      { tienda: "snipes_eu", url: "https://www.awin1.com/cread.php?awinmid=122628&awinaffid=2908587&ued=https%3A%2F%2Fwww.snipes.com%2Fes-es%2Fp%2Fjordan-air-jordan-1-mid-blanco-94681", precio_actual: 90, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-12" }, // Air Jordan 1 MID: otro producto (la ficha es la 1 High)
      { tienda: "snipes_eu", url: "https://www.awin1.com/cread.php?awinmid=122628&awinaffid=2908587&ued=https%3A%2F%2Fwww.snipes.com%2Fes-es%2Fp%2Fjordan-air-jordan-1-low-se-blanco-97780", precio_actual: 140, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-03" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=air+jordan+1+retro&tag=canchazapa-21", precio_actual: 190, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // R-02. AIR JORDAN 3 (1988)
  {
    id: "air-jordan-3",
    slug: "air-jordan-3",
    es_retro: true,
    marca: "Jordan",
    modelo: "Air Jordan 3",
    año_lanzamiento: 1988,
    genero: "unisex",
    signature_player: "Michael Jordan",
    tecnologia_clave: ["Visible Air heel", "Jumpman logo (debut)", "Elephant print", "Foam midsole"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 440,
    altura: "mid",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 6,
      amortiguacion: 4,
      respuesta: 3,
      soporte_lateral: 5,
      estabilidad: 5,
      peso_score: 4,
      durabilidad_outdoor: 6,
      ventilacion: 3,
    },
    categoria_principal: "balanced",
    tags: ["retro", "iconic", "jordan", "elephant-print", "jumpman", "coleccionismo"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero", "ala-pivot", "pivot"],
      peso_jugador_kg: [50, 130],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { lesiones: ["rodillas", "tobillos", "fascia"] },
    resumen: "La Air Jordan 3 de 1988 fue la primera con el logo Jumpman y la primera con Air visible en el talón. Diseñada por Tinker Hatfield, cambió el lenguaje visual del calzado deportivo. El estampado 'elephant print' sigue siendo uno de los más reconocibles 35 años después.",
    pros: [
      "Primera con Jumpman y Air visible — punto de inflexión histórico",
      "Outsole elephant print icónico con buen agarre en su época",
      "Construcción robusta en cuero premium",
      "Una de las favoritas absolutas de los coleccionistas",
    ],
    contras: [
      "Air unit mínima comparada con lo moderno",
      "Foam muy básico por estándares actuales",
      "Pesada y sin transpirabilidad moderna",
    ],
    veredicto: "El nacimiento del Jumpman. Llévala para mostrar historia, no para jugar 40 minutos. Floja en performance, pero emotivamente indiscutible.",
    imagen_principal: "/shoes/air-jordan-3.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    precio_msrp_eur: 200,
    links_compra: [
      { tienda: "joom", url: "https://www.joom.com/es/products/69019a8fee48940191417e70", precio_actual: 137, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-06-05" },
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fzapatillas-3-retro-og-rare-air%2F9427ddab-16c5-46e9-a38b-b63c97f90ec4%2Fc1", precio_actual: 187.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-23" }, // 2026-09-23: Decathlon marketplace (Limited Resell EU), "3 Retro OG Rare Air", 20 tallas 36,5-48,5, 0,94x MSRP. Verificado por w27
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0G2ZTZJ5F/?tag=canchazapa-21", precio_actual: 147, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-05" },
      { tienda: "snipes_eu", url: "https://www.awin1.com/cread.php?awinmid=122628&awinaffid=2908587&ued=https%3A%2F%2Fwww.snipes.com%2Fes-es%2Fp%2Fjordan-air-jordan-3-retro-og-worlds-best-dad-beige-98222", precio_actual: 170, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-05" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // R-03. AIR JORDAN 4 (1989) — "Cement"
  {
    id: "air-jordan-4",
    slug: "air-jordan-4",
    es_retro: true,
    marca: "Jordan",
    modelo: "Air Jordan 4",
    año_lanzamiento: 1989,
    genero: "unisex",
    signature_player: "Michael Jordan",
    tecnologia_clave: ["Air unit en talón", "Wings de soporte lateral", "Malla en lateral", "Cement outsole"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 435,
    altura: "mid",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 6,
      amortiguacion: 4,
      respuesta: 2,
      soporte_lateral: 6,
      estabilidad: 6,
      peso_score: 5,
      durabilidad_outdoor: 6,
      ventilacion: 3,
    },
    categoria_principal: "balanced",
    tags: ["retro", "iconic", "jordan", "cement", "coleccionismo", "do-the-right-thing"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero", "ala-pivot", "pivot"],
      peso_jugador_kg: [50, 130],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { lesiones: ["rodillas", "tobillos", "fascia"] },
    resumen: "La Jordan 4 'Cement' de 1989 es una de las más solicitadas de la historia. Fue la primera Jordan con malla en el lateral para ventilación y los icónicos 'wings' de soporte. La usó MJ para el 'The Shot' en Cleveland y se inmortalizó en 'Do The Right Thing' de Spike Lee.",
    pros: [
      "Wings laterales: soporte pasable para su época",
      "Malla en lateral: mejor ventilación que la AJ1/3",
      "Outsole 'cement' con patrón icónico y decente grip",
      "Colorways míticos: 'Fire Red', 'Bred', 'Cement' — valor enorme",
    ],
    contras: [
      "Air unit pequeña vs cualquier zapato moderno",
      "Pesada y con foam envejecido",
      "Suelas de foam duro — nada reactivo",
    ],
    veredicto: "La favorita de muchos coleccionistas. Floja en performance con tecnología de 1989, pero culturalmente una de las 5 zapatillas más importantes jamás creadas.",
    imagen_principal: "/shoes/air-jordan-4.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-03",
    precio_msrp_eur: 220,
    links_compra: [
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatilla/jordan/air-jordan-4-retro-og-flight-club-sail-black-univ-red", precio_actual: 167.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" },
      { tienda: "snipes_eu", url: "https://www.awin1.com/cread.php?awinmid=122628&awinaffid=2908587&ued=https%3A%2F%2Fwww.snipes.com%2Fes-es%2Fp%2Fjordan-air-jordan-4-retro-toro-bravo-rojo-98232", precio_actual: 170, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=air+jordan+4+retro&tag=canchazapa-21", precio_actual: 230, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-05-27" },
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0C53QY671?tag=canchazapa-21", precio_actual: 0, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-18" }, // w17 18-sep: es Big Kid (GS) (lo habia resuelto el scraper)
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // R-04. AIR JORDAN 6 (1991) — primer campeonato
  {
    id: "air-jordan-6",
    slug: "air-jordan-6",
    es_retro: true,
    marca: "Jordan",
    modelo: "Air Jordan 6",
    año_lanzamiento: 1991,
    genero: "unisex",
    signature_player: "Michael Jordan",
    tecnologia_clave: ["Air unit heel", "Internal heel counter", "Rubber outsole", "Strap en empeine"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 430,
    altura: "mid",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 6,
      amortiguacion: 5,
      respuesta: 4,
      soporte_lateral: 6,
      estabilidad: 6,
      peso_score: 5,
      durabilidad_outdoor: 6,
      ventilacion: 3,
    },
    categoria_principal: "balanced",
    tags: ["retro", "iconic", "jordan", "primer-titulo", "coleccionismo", "infrared"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero", "ala-pivot", "pivot"],
      peso_jugador_kg: [50, 130],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { lesiones: ["rodillas", "fascia"] },
    resumen: "Con la Air Jordan 6, Michael Jordan ganó su primer anillo en 1991. El counter interno de talón y la lengüeta pull-tab fueron innovaciones reales en su época. El colorway 'Infrared' original (blanco/negro/rojo) es uno de los más deseados de todos los tiempos.",
    pros: [
      "El anillo del primer campeonato — carga emocional máxima",
      "Heel counter interno: lockdown decente para 1991",
      "Air unit algo mayor que las Jordan anteriores",
      "Pull-tab de lengüeta: detalle funcional que se copió en toda la industria",
    ],
    contras: [
      "Foam envejecido por estándares modernos",
      "Pesada y sin transpirabilidad",
      "Sin el soporte lateral de diseños contemporáneos",
    ],
    veredicto: "La zapatilla del primer título de MJ. Performance justa — suficiente para ganar en 1991, insuficiente hoy. Para colección, un must absoluto.",
    imagen_principal: "/shoes/air-jordan-6.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    precio_msrp_eur: 210,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B06XMRLL3F?tag=canchazapa-21", precio_actual: 298.05, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: es la AJ6 Retro PRM Heiress (colorway de mujer, talla 36)
      { tienda: "snipes_eu", url: "https://www.awin1.com/cread.php?awinmid=122628&awinaffid=2908587&ued=https%3A%2F%2Fwww.snipes.com%2Fes-es%2Fp%2Fjordan-air-jordan-6-retro-infrared-salesman-negro-94676", precio_actual: 150, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B096RG6MQ4?tag=canchazapa-21", precio_actual: 234, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-03" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // R-05. AIR JORDAN 11 (1995) — patent leather, Space Jam
  {
    id: "air-jordan-11",
    slug: "air-jordan-11",
    es_retro: true,
    marca: "Jordan",
    modelo: "Air Jordan 11",
    año_lanzamiento: 1995,
    genero: "unisex",
    signature_player: "Michael Jordan",
    tecnologia_clave: ["Patent leather", "Ballistic mesh", "Carbon fiber shank", "Full-length Air"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 415,
    altura: "high",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 7,
      amortiguacion: 7,
      respuesta: 7,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 5,
      durabilidad_outdoor: 6,
      ventilacion: 6,
    },
    categoria_principal: "balanced",
    tags: ["retro", "iconic", "jordan", "space-jam", "patent-leather", "concord", "coleccionismo"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero", "ala-pivot", "pivot"],
      peso_jugador_kg: [50, 130],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { lesiones: ["rodillas"] },
    resumen: "La Air Jordan 11 de 1995 es la más vendida de la historia. La barniz de cuero patente, el hilo balístico en el upper y el shank de fibra de carbono fueron avanzados para su época. MJ la usó para volver al baloncesto en 1995 y para Space Jam en 1996. Cada año hay una colorway nueva que agota en minutos.",
    pros: [
      "Full-length Air: mejor amortiguación de su generación",
      "Carbon fiber shank: rigidez torsional real — innovación real en 1995",
      "Ballistic mesh: buena transpirabilidad para ser una zapatilla de cuero",
      "La más performante de todas las Jordan retro listadas aquí",
    ],
    contras: [
      "Patent leather: raya con facilidad, no es para pista",
      "Cuero patente resbala en pista mojada",
      "Precio desorbitado en fechas de lanzamiento retro",
    ],
    veredicto: "La única Jordan retro con la que todavía podrías jugar un pickup y no quedar en ridículo técnico. Rendimiento aceptable, pero culturalmente es la más codiciada del mercado.",
    imagen_principal: "/shoes/air-jordan-11.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-03",
    precio_msrp_eur: 220,
    links_compra: [
      { tienda: "snipes_eu", url: "https://www.awin1.com/cread.php?awinmid=122628&awinaffid=2908587&ued=https%3A%2F%2Fwww.snipes.com%2Fes-es%2Fp%2Fjordan-air-jordan-11-grand-finale-blanco-91854", precio_actual: 170, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-03" },
      { tienda: "snipes_eu", url: "https://www.awin1.com/cread.php?awinmid=122628&awinaffid=2908587&ued=https%3A%2F%2Fwww.snipes.com%2Fes-es%2Fp%2Fjordan-air-jordan-11-retro-low-university-blue-blanco-98223", precio_actual: 160, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fzapatillas-11-retro-rare-air%2F96423715-aec3-4328-bc0b-c9b5aa3153a0%2Fc5", precio_actual: 184.95, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-23" }, // 2026-09-23: Decathlon marketplace (Sports Lab ES), "11 Retro Rare Air", high, 8 tallas 38-48,5. Verificado por w27
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B08QCD8KJD?tag=canchazapa-21", precio_actual: 350, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-08-06" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // R-06. AIR JORDAN 13 (1997) — "Playoffs", pantera
  {
    id: "air-jordan-13",
    slug: "air-jordan-13",
    es_retro: true,
    marca: "Jordan",
    modelo: "Air Jordan 13",
    año_lanzamiento: 1997,
    genero: "unisex",
    signature_player: "Michael Jordan",
    tecnologia_clave: ["Zoom Air", "Carbon fiber plate", "Holographic eye", "Herringbone outsole"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 440,
    altura: "mid",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 8,
      amortiguacion: 7,
      respuesta: 6,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 4,
      durabilidad_outdoor: 6,
      ventilacion: 5,
    },
    categoria_principal: "traction-king",
    tags: ["retro", "iconic", "jordan", "playoffs", "pantera", "coleccionismo"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero", "ala-pivot", "pivot"],
      peso_jugador_kg: [50, 130],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { lesiones: ["rodillas"] },
    resumen: "Inspirada en la pantera negra, la Jordan 13 de 1997 tiene el 'ojo holográfico' en la parte trasera del zapato y el outsole con el mejor grip de todas las Jordan retro. MJ la llevó en los Playoffs del 98 — los últimos que ganó con los Bulls. Su outsole circular multidireccional fue un diseño genuinamente avanzado.",
    pros: [
      "Mejor tracción de todas las Jordan retro — outsole circular icónico",
      "Zoom Air + placa de fibra de carbono: combinación sólida para 1997",
      "El ojo holográfico es el detalle de diseño más único de cualquier retro",
      "Se puede jugar algún partido con ella sin quedar en evidencia",
    ],
    contras: [
      "Muy pesada para estándares actuales",
      "Foam de mediados de los 90 — sin energía de retorno",
    ],
    veredicto: "La Jordan retro más performante junto a la 11. Tracción real (la mejor de todas las Jordan retro) y un diseño bestial. Para jugar pickup ocasional o colección, es fantástica.",
    imagen_principal: "/shoes/air-jordan-13.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    precio_msrp_eur: 210,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0CZHS7L8J?tag=canchazapa-21", precio_actual: 274.55, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" }, // s52 21-sep: el ASIN anterior (B09WZH67PK) esta agotado. "Jordan Hombres 13 Retro Dune Red (DJ5982 601)", Departamento Hombre, add-to-cart-button, 271,49 EUR = 1,29x MSRP
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B09WZH67PK?tag=canchazapa-21", precio_actual: 300.01, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-20" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // R-06b. NIKE KOBE 1 PROTRO (Zoom Kobe 1 original 2006 / Protro re-edición 2018)
  {
    id: "nike-kobe-1-protro",
    slug: "nike-kobe-1-protro",
    es_retro: false,
    marca: "Nike",
    modelo: "Kobe 1 Protro",
    año_lanzamiento: 2018,
    genero: "unisex",
    signature_player: "Kobe Bryant",
    tecnologia_clave: ["Zoom Air full-length", "Herringbone outsole", "High-top", "Cuero y sintético"],
    predecesor_id: null,
    sucesor_id: "nike-kobe-4-protro",
    peso_real_g: 350,
    altura: "high",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 8,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 8,
      estabilidad: 7,
      peso_score: 8,
      durabilidad_outdoor: 6,
      ventilacion: 6,
    },
    categoria_principal: "balanced",
    tags: ["kobe", "protro", "nike", "81-points", "coleccionismo", "signature"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 100],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: { lesiones: ["tobillos"] },
    resumen: "La primera zapatilla signature de Kobe Bryant, ahora modernizada con tecnología Protro. El colorway '81 Points' rinde homenaje al partido histórico del 22 de enero de 2006 contra los Raptors — la segunda mayor anotación individual de la historia de la NBA. Zoom Air full-length y tracción herringbone actualizada hacen de esta Protro una zapatilla jugable de verdad.",
    pros: [
      "Zoom Air full-length: cushion reactivo y moderno",
      "Tracción herringbone actualizada — agarre fiable en pista",
      "Colorway '81 Points': uno de los más buscados de toda la saga Kobe",
      "350g — ligera para ser una high-top con historia",
    ],
    contras: [
      "Soporte de tobillo moderado para ser high-top: se mueve casi como una low",
      "Horma estrecha en la puntera — no apta para pie ancho",
      "Precio elevado para ser un retro",
    ],
    veredicto: "La Kobe 1 Protro es donde empieza la leyenda. buen rendimiento — totalmente jugable — y un storytelling inigualable. El '81 Points' es el colorway definitivo para cualquier fan de Kobe.",
    imagen_principal: "/shoes/nike-kobe-1-protro.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-03",
    oculto: true,
    precio_msrp_eur: 200,
    links_compra: [
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/nike/kobe-1-protro-81-points-white-black-court-purple", precio_actual: 160, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-06-03" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // NIKE KOBE 3 PROTRO (2008/retro 2026) — Mamba Mentality debut
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "nike-kobe-3-protro",
    slug: "nike-kobe-3-protro",
    es_retro: false,
    marca: "Nike",
    modelo: "Kobe 3 Protro",
    generacion: 3,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Kobe Bryant",
    tecnologia_clave: ["Cushlon 3.0 foam", "Zoom Strobel full-length", "Rubber cupsole", "High-top reforzado", "TPU midfoot plate"],
    predecesor_id: "nike-kobe-1-protro",
    sucesor_id: "nike-kobe-4-protro",

    peso_real_g: 400,
    altura: "high",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "leather+synthetic",

    puntuaciones: {
      traccion: 9,
      amortiguacion: 7,
      respuesta: 7,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 6,
      durabilidad_outdoor: 7,
      ventilacion: 5,
    },
    categoria_principal: "balanced",
    tags: ["protro", "signature", "kobe", "culto", "high-top"],

    ideal_para: {
      posiciones: ["escolta", "alero"],
      peso_jugador_kg: [70, 100],
      estilos: ["equilibrado", "potente"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },

    resumen: "La última Kobe high-top antes de la era low. Reedición 2025 con Cushlon 3.0 + Zoom Strobel full-length sobre cupsole de goma. WearTesters le da 7.5/10 — performance sólida pero requiere break-in importante. El ride firme y la altura del tobillo no son para todos.",
    pros: [
      "Tracción fantástica en forefoot — indoor y outdoor",
      "Cushion responsive después del break-in",
      "Upper duradero estilo tank",
      "Plataforma ancha en mediopié con plate TPU",
    ],
    contras: [
      "Periodo de break-in significativo (incómoda al principio)",
      "Ride más firme de lo esperado",
      "High-top muy restrictivo — no apto para quien venga de low",
      "Heel rounded — riesgo de roll en cortes laterales bruscos",
    ],
    veredicto: "Para el jugador potente que valora soporte high-top y construcción tank. WearTesters 7.5/10 — mejora con cada uso. Si te gustan las AJ12 después del break-in, te encantarán. Si prefieres low ágiles, paso.",

    imagen_principal: "/shoes/nike-kobe-3-protro.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-kobe-3-protro-performance-review/" },
    ],
    ultima_actualizacion: "2026-06-05",
    oculto: true,
    precio_msrp_eur: 200,
    links_compra: [
      { tienda: "joom", url: "https://www.joom.com/es/products/692e4fc35077f701b634fbab", precio_actual: 115, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-06-05" },
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fzapatillas-kobe-3-protro-halo%2Fd932e932-5e25-4d2d-b068-7c6fc8eead45%2Fc4", precio_actual: 132, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-05" }, // Decathlon 17-sep: redirige a la categoria (ficha retirada)
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/nike/kobe-3-protro-christmas-royal-pulse-chrome-white", precio_actual: 170, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-06-05" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=nike+kobe+3+protro&tag=canchazapa-21", precio_actual: 220, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-05" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // R-07. NIKE KOBE 4 PROTRO (2009/retro 2019)
  {
    id: "nike-kobe-4-protro",
    slug: "nike-kobe-4-protro",
    es_retro: true,
    marca: "Nike",
    modelo: "Kobe 4 Protro",
    año_lanzamiento: 2009,
    genero: "unisex",
    signature_player: "Kobe Bryant",
    tecnologia_clave: ["Zoom Air talón", "Phylon midsole", "Low-top", "Herringbone outsole", "Synthetic upper"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 300,
    altura: "low",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 10,
      amortiguacion: 9,
      respuesta: 10,
      soporte_lateral: 8,
      estabilidad: 9,
      peso_score: 10,
      durabilidad_outdoor: 6,
      ventilacion: 9,
    },
    categoria_principal: "responsive",
    tags: ["retro", "kobe", "low-top", "zoom-air", "coleccionismo", "wizenard", "ftb"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [50, 85],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
      lesiones: ["tobillos"],
    },
    resumen: "La Kobe 4 fue revolucionaria en 2009: la primera Kobe signature low-top cuando los jugadores aún usaban high-tops 'por seguridad'. Ligera, reactiva, con Zoom Air en el talón y espuma Phylon en el antepié. Kobe la llevó para ganar su primer título sin Shaq. La versión Protro (retro con materiales actualizados) es técnicamente competitiva todavía hoy.",
    pros: [
      "Zoom Air en el talón: respuesta real, con antepié más firme — sigue siendo competitiva hoy",
      "Outsole herringbone excelente — uno de los mejores grips de un retro",
      "Ligera para ser una retro (300g) gracias al upper sintético del Protro",
      "Fit ajustado y preciso: ideal para guards",
    ],
    contras: [
      "Low-top: riesgo de tobillo en jugadores con historial de esguince",
      "Durabilidad outdoor limitada — el outsole se desgasta rápido en asfalto",
      "Stock muy limitado en cada drop — precios de resale disparados",
    ],
    veredicto: "La Kobe Protro más jugable de todas. Con buen rendimiento, todavía puedes saltar a la pista sin vergüenza. Para guards explosivos y coleccionistas es la compra perfecta.",
    imagen_principal: "/shoes/nike-kobe-4-protro.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    oculto: true,
    precio_msrp_eur: 175,
    links_compra: [
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // R-08. NIKE KOBE 5 PROTRO (2010/retro 2020) — "Chaos", "Big Stage"
  {
    id: "nike-kobe-5-protro",
    slug: "nike-kobe-5-protro",
    es_retro: false,
    marca: "Nike",
    modelo: "Kobe 5 Protro",
    año_lanzamiento: 2020,
    genero: "unisex",
    signature_player: "Kobe Bryant",
    tecnologia_clave: ["Zoom Turbo antepié", "Cushlon full-length", "Low-top minimalista", "Herringbone outsole"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 290,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 10,
      amortiguacion: 9,
      respuesta: 10,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 10,
      durabilidad_outdoor: 9,
      ventilacion: 9,
    },
    categoria_principal: "responsive",
    tags: ["protro", "kobe", "low-top", "chaos", "big-stage", "coleccionismo"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [50, 85],
      estilos: ["explosivo"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      lesiones: ["tobillos"],
    },
    resumen: "La Kobe 5 fue aún más ligera y minimalista que la 4. Zoom Turbo en el antepié sobre espuma Cushlon de longitud completa y el upper más fino de la saga signature de Kobe. La llevó para ganar el segundo ring back-to-back. El colorway 'Chaos' del Joker es uno de los más buscados de la historia.",
    pros: [
      "La más ligera de todas las Kobe Protro (290g)",
      "Zoom Turbo + Cushlon: excelente para guards explosivos",
      "Outsole herringbone de alta calidad — grip fiable",
      "'Chaos', 'Big Stage', 'Prelude' — colorways míticos",
    ],
    contras: [
      "Upper muy fino: poco soporte lateral",
      "Low-top puro: no apta para jugadores con problemas de tobillo",
      "Durabilidad outdoor: outsole de Protro se desgasta rápido",
    ],
    veredicto: "La favorita de muchos guards reales para jugar. Rendimiento correcto — todavía funcional en pista interior. Y si encuentras un 'Chaos' en tu talla, es una reliquia.",
    imagen_principal: "/shoes/nike-kobe-5-protro.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    precio_msrp_eur: 175,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=Nike+Kobe+5+Protro&tag=canchazapa-21", precio_actual: 195, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-11" },
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fzapatillas-baloncesto-kobe-5-protro%2Ff50144bd-111e-4b32-8c54-d22f3e078118%2Fc218c148c45", precio_actual: 233.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-19" }, // 2026-10-19: Kobe 5 Protro X-Ray Deep Royal, WE HAVE IT, 7 tallas, verificado 19-oct
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // R-09. NIKE KOBE 6 PROTRO (2010/retro 2021) — "Grinch"
  {
    id: "nike-kobe-6-protro",
    slug: "nike-kobe-6-protro",
    es_retro: false,
    marca: "Nike",
    modelo: "Kobe 6 Protro",
    año_lanzamiento: 2021,
    genero: "unisex",
    signature_player: "Kobe Bryant",
    tecnologia_clave: ["Zoom Turbo antepié", "Cushlon foam", "Carbon fiber plate", "Low-top", "Herringbone outsole", "Upper de malla y textil con escamas fuse"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 295,
    altura: "low",
    horma: "estrecha",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 10,
      amortiguacion: 9,
      respuesta: 9,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 10,
      durabilidad_outdoor: 4,
      ventilacion: 10,
    },
    categoria_principal: "responsive",
    tags: ["protro", "kobe", "low-top", "grinch", "coleccionismo", "mambamentality"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [50, 90],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      lesiones: ["tobillos"],
    },
    resumen: "La Kobe 6 perfeccionó la fórmula de las 4 y 5. El upper de malla y textil con escamas fuse mejoró el soporte sin añadir peso. La versión 'Grinch' (verde navideño de 2010) es la zapatilla retro más deseada de la saga Kobe. Su Protro de 2021 agotó en segundos y se revende muy por encima de su precio oficial.",
    pros: [
      "La más equilibrada de las Kobe Protro — mejor combinación peso/soporte",
      "Zoom Turbo en el antepié con Cushlon — responsividad real en 2026",
      "Upper de malla y textil con escamas fuse: mejor fit que la 4 y 5",
      "'Grinch' 2021: uno de los drops más icónicos de la última década",
    ],
    contras: [
      "Stock prácticamente imposible en colorways populares",
      "Precio de resale muy por encima del MSRP en Grinch/Prelude",
      "Low-top: no apta para problemas de tobillo",
    ],
    veredicto: "La mejor de las Kobe Protro técnicamente. Rendimiento notable — si la encuentras en tu talla, puedes jugar con ella y no arrepentirte. El 'Grinch' es la unicornio absoluta.",
    imagen_principal: "/shoes/nike-kobe-6-protro.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    oculto: true,
    precio_msrp_eur: 175,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=Nike+Kobe+6+Protro&tag=canchazapa-21", precio_actual: 200, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-11" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // R-10. REEBOK SHAQ ATTAQ (1992)
  {
    id: "reebok-shaq-attaq",
    slug: "reebok-shaq-attaq",
    es_retro: true,
    marca: "Reebok",
    modelo: "Shaq Attaq",
    año_lanzamiento: 1992,
    genero: "unisex",
    signature_player: "Shaquille O'Neal",
    tecnologia_clave: ["Pump technology", "High-top", "Hexalite cushioning", "Cuero full-grain"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 570,
    altura: "high",
    horma: "ancha",
    drop_mm: 12,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 5,
      amortiguacion: 5,
      respuesta: 3,
      soporte_lateral: 6,
      estabilidad: 7,
      peso_score: 1,
      durabilidad_outdoor: 5,
      ventilacion: 3,
    },
    categoria_principal: "balanced",
    tags: ["retro", "shaq", "reebok", "pump", "high-top", "coleccionismo", "nba-1992"],
    ideal_para: {
      posiciones: ["pivot", "ala-pivot"],
      peso_jugador_kg: [85, 130],
      estilos: ["potente"],
    },
    no_recomendada_para: {
      estilos: ["explosivo"],
      lesiones: ["fascia"],
    },
    resumen: "La Shaq Attaq fue diseñada para el jugador más dominante físicamente de su generación. Con la tecnología Pump de Reebok y construcción en cuero masivo, pesaba más de medio kilo. Shaquille O'Neal la usó en el Orlando Magic. Hoy es un símbolo de los 90 y un objeto de colección puro.",
    pros: [
      "Tecnología Pump: inflado para ajuste — innovadora en 1992",
      "Hexalite en talón: amortiguación decente para pívots de su época",
      "Estabilidad brutal gracias al peso y la base ancha",
      "Icono visual de los 90 — inmediatamente reconocible",
    ],
    contras: [
      "570g — la más pesada de este catálogo. Literal como llevar dos ladrillos",
      "Sin energía de retorno — foam básico bajo el Hexalite",
      "Cuero completo: sin transpirabilidad",
      "Para jugar hoy con ella necesitas mucha tolerancia al dolor",
    ],
    veredicto: "Un rendimiento flojo que se justifica por lo brutal del contexto: Shaq la llevó en los 90. Para cualquier pivot alto que quiera un gag sobre el court. Para colección, una pieza de los 90 auténtica.",
    imagen_principal: "/shoes/reebok-shaq-attaq.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    precio_msrp_eur: 180, // tarifa europea (sneakerjagers, HR0499, 2023). Antes 150 sin fuente
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B09H5D6H93?tag=canchazapa-21", precio_actual: 210.00, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-22" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // R-10b. REEBOK SHAQNOSIS (1995) — el diseño hipnótico
  {
    id: "reebok-shaqnosis",
    slug: "reebok-shaqnosis",
    es_retro: true,
    marca: "Reebok",
    modelo: "Shaqnosis",
    año_lanzamiento: 1995,
    genero: "unisex",
    signature_player: "Shaquille O'Neal",
    tecnologia_clave: ["Hexalite cushioning", "Diseño óptico anillos", "High-top", "Cuero y sintético"],
    predecesor_id: "reebok-shaq-attaq",
    sucesor_id: null,
    peso_real_g: 520,
    altura: "high",
    horma: "ancha",
    drop_mm: 12,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 5,
      amortiguacion: 5,
      respuesta: 3,
      soporte_lateral: 6,
      estabilidad: 6,
      peso_score: 1,
      durabilidad_outdoor: 5,
      ventilacion: 3,
    },
    categoria_principal: "balanced",
    tags: ["retro", "shaq", "reebok", "high-top", "coleccionismo", "nba-1995", "iconic"],
    ideal_para: {
      posiciones: ["pivot", "ala-pivot"],
      peso_jugador_kg: [85, 130],
      estilos: ["potente"],
    },
    no_recomendada_para: {
      estilos: ["explosivo"],
      lesiones: ["fascia"],
    },
    resumen: "La Shaqnosis es una de las zapatillas más reconocibles de los 90 gracias a su diseño óptico de anillos concéntricos blanco y negro — un efecto casi hipnótico que le dio el nombre. Llevaba amortiguación Hexalite de Reebok y la calzó Shaquille O'Neal. Más estética que rendimiento, hoy es una pieza de culto absoluta del coleccionismo sneaker.",
    pros: [
      "Diseño óptico irrepetible — la más reconocible de Shaq junto a la Attaq",
      "Hexalite en mediasuela: amortiguación decente para su época",
      "Estabilidad sólida gracias a la base ancha",
      "Pieza de coleccionismo con re-releases muy buscadas",
    ],
    contras: [
      "520g — pesadísima para estándares modernos",
      "Sin retorno de energía — foam básico bajo el Hexalite",
      "Materiales poco transpirables",
      "No apta para juego moderno de alto impacto",
    ],
    veredicto: "Flojas en performance, pero enormes en iconicidad visual. Las Shaqnosis se compran por el diseño hipnótico y la conexión con Shaq, no para jugar. Una de las retros más llamativas del catálogo.",
    imagen_principal: "/shoes/reebok-shaqnosis.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-03",
    oculto: true,
    precio_msrp_eur: 130,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0FD432JNP/?tag=canchazapa-21", precio_actual: 150, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-03" }, // w17 18-sep: es la Shaqnosis LOW
      { tienda: "reebok_es", url: "https://www.reebok.eu/es-es/products/shaqnosis-low-unisex-sneakers-100244789-2294", precio_actual: 150, disponible: false, tiene_afiliado: false, ultima_verificacion: "2026-06-03" },
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FMP_0012975_100244789-blanco-pr-zapatillas-de-baloncesto-unisex-shaqnosis-low-reebok%2F", precio_actual: 105, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-07-12" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // R-11. REEBOK PUMP OMNI LITE (1989) — la Pump original de baloncesto
  {
    id: "reebok-pump-omni-lite",
    slug: "reebok-pump-omni-lite",
    es_retro: true,
    marca: "Reebok",
    modelo: "Pump Omni Lite",
    año_lanzamiento: 1989,
    genero: "unisex",
    signature_player: undefined,
    tecnologia_clave: ["Pump inflation system", "High-top", "Hexalite", "Cuero/sintético"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 490,
    altura: "high",
    horma: "normal",
    drop_mm: 12,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 5,
      amortiguacion: 5,
      respuesta: 3,
      soporte_lateral: 6,
      estabilidad: 5,
      peso_score: 2,
      durabilidad_outdoor: 5,
      ventilacion: 3,
    },
    categoria_principal: "balanced",
    tags: ["retro", "reebok", "pump", "high-top", "dee-brown", "coleccionismo", "1989"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [50, 100],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: {
      estilos: ["explosivo"],
      lesiones: ["fascia"],
    },
    resumen: "La Pump fue la gran innovación de Reebok: inflas la zapatilla con la pelotita de baloncesto en la lengüeta para un ajuste personalizado. Dee Brown la usó (y la infló) en el concurso de mates del All-Star 1991 — sin mirar la canasta — y ganó. Un momento televisivo mítico.",
    pros: [
      "Sistema Pump genuinamente innovador — inflado personalizado del ajuste",
      "Soporte lateral del tobillo mejorado gracias al ajuste de aire",
      "Un objeto de colección con narrativa cultural potentísima",
      "La pelotita de baloncesto en la lengüeta es el detalle más memorable de los 90",
    ],
    contras: [
      "490g — casi medio kilo por pie",
      "Sin energía de retorno real",
      "Foam de 1989 — amortiguación anticuada",
      "La cámara de aire puede pincharse con los años",
    ],
    veredicto: "Flojas en performance, pero la historia de Dee Brown en el All-Star vale más que cualquier score. Para coleccionistas de los 90, una pieza fundamental.",
    imagen_principal: "/shoes/reebok-pump-omni-lite.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    oculto: true,
    precio_msrp_eur: 160,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0FD42Z5HF?tag=canchazapa-21", precio_actual: 180, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // 22-oct: es la Pump Omni ZONE II (otro modelo) y además agotada; Amazon y reebok.eu no tienen la Omni Lite de adulto
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // R-12. NIKE AIR FOAMPOSITE ONE (1997) — Penny Hardaway
  {
    id: "nike-air-foamposite-one",
    slug: "nike-air-foamposite-one",
    es_retro: true,
    marca: "Nike",
    modelo: "Air Foamposite One",
    año_lanzamiento: 1997,
    genero: "unisex",
    signature_player: "Penny Hardaway",
    tecnologia_clave: ["Foamposite shell", "Zoom Air", "Herringbone circular", "Carbon fiber shank"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 530,
    altura: "high",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 6,
      amortiguacion: 7,
      respuesta: 6,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 1,
      durabilidad_outdoor: 7,
      ventilacion: 1,
    },
    categoria_principal: "balanced",
    tags: ["retro", "foamposite", "penny", "hardaway", "coleccionismo", "galaxy", "royal"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [50, 100],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: {
      estilos: ["explosivo"],
      lesiones: ["fascia", "rodillas"],
    },
    resumen: "La Foamposite es probablemente la zapatilla más extraña y más icónica de la historia del baloncesto. El upper es una sola pieza de plástico inyectado — como llevar un casco de moto en el pie. Sin costuras, sin malla. Penny Hardaway la usó en el Orlando Magic cuando era el segundo mejor jugador del mundo. Es increíblemente duradera y extremadamente incómoda.",
    pros: [
      "Durabilidad outdoor: el shell de Foamposite no se desgasta — casi indestructible",
      "Soporte lateral pasivo máximo — la carcasa rígida no cede",
      "Estabilidad excelente — no hay torsión posible con ese upper",
      "Zoom Air: buena amortiguación para su época",
      "El colorway 'Royal' es uno de los 5 más icónicos de la historia",
    ],
    contras: [
      "530g — tan pesada como una bota de montaña",
      "Ventilación: literalmente cero. Es plástico sólido",
      "Sin energía de retorno — foam básico debajo del Zoom",
      "Rigidez del shell: el pie tarda semanas en adaptarse",
    ],
    veredicto: "Casi nula ventilación, durabilidad notable, una leyenda del diseño. La Foamposite es la zapatilla más polarizante de la historia: o la amas o la odias. Con un rendimiento justo, es mejor para la vitrina que para el partido.",
    imagen_principal: "/shoes/nike-air-foamposite-one.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    precio_msrp_eur: 250,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=Nike+Air+Foamposite+One&tag=canchazapa-21", precio_actual: 207, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-05-27" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // R-13. CONVERSE CHUCK TAYLOR ALL STAR (1917) — la abuela de todas
  {
    id: "converse-chuck-taylor",
    slug: "converse-chuck-taylor",
    es_retro: true,
    marca: "Converse",
    modelo: "Chuck Taylor All Star",
    año_lanzamiento: 1917,
    genero: "unisex",
    signature_player: "Chuck Taylor",
    tecnologia_clave: ["Lona de algodón", "Suela de goma vulcanizada", "Punta de goma", "Ninguna otra tecnología"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 380,
    altura: "high",
    horma: "ancha",
    drop_mm: 0,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 3,
      amortiguacion: 1,
      respuesta: 1,
      soporte_lateral: 2,
      estabilidad: 4,
      peso_score: 7,
      durabilidad_outdoor: 3,
      ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["retro", "converse", "classica", "lona", "vintage", "coleccionismo", "hip-hop"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero", "ala-pivot", "pivot"],
      peso_jugador_kg: [50, 130],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: {
      lesiones: ["rodillas", "tobillos", "fascia"],
      posiciones: ["pivot"],
    },
    resumen: "La Chuck Taylor de 1917 fue LA zapatilla de baloncesto durante décadas. Se llevó en los JJOO de 1936 y dominó la NBA hasta los años 70. Hoy es una zapatilla de lifestyle pura — con 0mm de drop, amortiguación casi nula y soporte lateral mínimo, jugar con ellas es un acto de fe. Pero nadie supera su valor cultural.",
    pros: [
      "La zapatilla más vendida de la historia — más de 1.000 millones de pares",
      "Suela de goma vulcanizada: el origen de todo el baloncesto moderno",
      "Transpirabilidad máxima: es lona de algodón — el pie respira",
      "Precio accesible — la retro más económica del catálogo",
    ],
    contras: [
      "0mm de drop: sin amortiguación de ningún tipo",
      "Suela plana de goma fina: grip mínimo en cancha mojada",
      "Cushion casi nulo: el foam no existe — es lona y goma",
      "Para jugadores con más de 80kg: el impacto en rodillas es considerable",
    ],
    veredicto: "Tiene de los scores globales más bajos del catálogo. Pero si tienes que llevar solo una zapatilla en una isla desierta, posiblemente sea esta. No la uses para jugar en serio — úsala para todo lo demás.",
    imagen_principal: "/shoes/converse-chuck-taylor.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-03",
    precio_msrp_eur: 75,
    links_compra: [
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fbaskets-homme-baskets-converse-bordeaux-bordeaux-converse%2F2e9ddaaf-f8ab-47a3-93da-73d7d366f505%2Fc15", precio_actual: 43, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-14" },
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fconverse%2Fchuck-taylor-all-star-9755.html", precio_actual: 53, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-03" },
      { tienda: "amazon_es", url: "https://www.amazon.es/Converse-Taylor-Zapatillas-Unisex-adulto/dp/B002W7NP8S?tag=canchazapa-21", precio_actual: 52.13, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // R-14. NIKE AIR PENNY 2 (1996) — Penny Hardaway
  {
    id: "nike-air-penny-2",
    slug: "nike-air-penny-2",
    es_retro: true,
    marca: "Nike",
    modelo: "Air Penny 2",
    año_lanzamiento: 1996,
    genero: "unisex",
    signature_player: "Penny Hardaway",
    tecnologia_clave: ["Max Air heel", "Zoom Air forefoot", "Strap de sujeción", "Carbon fiber midfoot shank"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 420,
    altura: "mid",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 6,
      amortiguacion: 7,
      respuesta: 6,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 5,
      durabilidad_outdoor: 6,
      ventilacion: 3,
    },
    categoria_principal: "balanced",
    tags: ["retro", "penny", "hardaway", "nike", "coleccionismo", "orlando-magic"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [50, 95],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: {
      lesiones: ["rodillas"],
      posiciones: ["pivot"],
    },
    resumen: "La Air Penny 2 de 1996 fue la segunda de la saga de Anfernee 'Penny' Hardaway. El Max Air en el talón, el Zoom Air en el antepié y el strap de sujeción la convirtieron en una de las zapatillas más técnicas de su año. Penny era el favorito para suceder a Jordan — y sus zapas lo reflejaban.",
    pros: [
      "Zoom Air: buena responsividad para guards de su época",
      "Strap de empeine: lockdown real sin ser high-top",
      "Max Air en el talón y Zoom Air en el antepié",
      "Outsole con herringbone decente — tracción fiable",
    ],
    contras: [
      "Pesada para ser una mid-top (420g)",
      "Foam midsole de los 90 — sin energía de retorno",
      "Precio de resale elevado en buen estado",
    ],
    veredicto: "La segunda mejor signature de Penny y una de las más codiciadas de los 90. Su performance para 1996 era sobresaliente. Hoy es nostalgia pura — y válida para pickup si te apetece.",
    imagen_principal: "/shoes/nike-air-penny-2.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    precio_msrp_eur: 190, // tarifa europea (sneakerjagers, DV0817-001, 2023). Antes 160 sin fuente
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0BWM9Z36S/?tag=canchazapa-21", precio_actual: 133.85, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // R-15. NIKE ZOOM GENERATION (2003) — LeBron James rookie year
  {
    id: "nike-zoom-generation",
    slug: "nike-zoom-generation",
    es_retro: true,
    marca: "Nike",
    modelo: "Zoom Generation",
    año_lanzamiento: 2003,
    genero: "unisex",
    signature_player: "LeBron James",
    tecnologia_clave: ["Zoom Air full-length", "High-top", "Leather+mesh upper", "External heel counter"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 450,
    altura: "high",
    horma: "normal",
    drop_mm: 11,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 6,
      amortiguacion: 6,
      respuesta: 5,
      soporte_lateral: 6,
      estabilidad: 6,
      peso_score: 4,
      durabilidad_outdoor: 6,
      ventilacion: 4,
    },
    categoria_principal: "balanced",
    tags: ["retro", "lebron", "james", "rookie", "coleccionismo", "2003", "chosen-one"],
    ideal_para: {
      posiciones: ["alero", "ala-pivot"],
      peso_jugador_kg: [80, 120],
      estilos: ["potente", "equilibrado"],
    },
    no_recomendada_para: {
      lesiones: ["rodillas"],
      estilos: ["explosivo"],
    },
    resumen: "La Nike Zoom Generation fue la primera zapatilla signature de LeBron James, el rookie elegido número 1 en 2003. Nike le ofreció el mayor contrato de patrocinio de la historia para un jugador sin un solo partido en la NBA. La ZG era una high-top sólida con Zoom Air full-length — ambiciosa para el primer año de un jugador de 18 años.",
    pros: [
      "Zoom Air full-length: amortiguación decente para forwards de su generación",
      "High-top con contador de talón externo: soporte real",
      "La primera LeBron signature — valor histórico incalculable",
      "Upper cuero+malla: más transpirable que las Jordan de su época",
    ],
    contras: [
      "450g — boot de high-top clásico, pesada",
      "El diseño acusa los años — voluminosa para estándares actuales",
      "Muy difícil de encontrar en stock — principalmente resale",
    ],
    veredicto: "El inicio de la mayor saga de zapatillas del siglo XXI. Performance sólida para 2003, anticuada hoy. Para cualquier fan de LeBron es la pieza definitiva.",
    imagen_principal: "/shoes/nike-zoom-generation.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    precio_msrp_eur: 250, // tarifa europea (sneakerjagers, retro de 2023, DV7219-100). Antes 180 sin fuente
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0CJX8KW27?tag=canchazapa-21", precio_actual: 269.28, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-20" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────
  // RETROS NUEVOS — sesión 9
  // ─────────────────────────────────────────────────────────────────────

  {
    id: "air-jordan-5",
    slug: "air-jordan-5",
    marca: "Jordan",
    modelo: "Air Jordan 5 Retro",
    generacion: 5,
    año_lanzamiento: 1990,
    genero: "unisex",
    signature_player: "Michael Jordan",
    tecnologia_clave: ["Visible Air", "Lace lock", "Translucent outsole"],
    predecesor_id: "air-jordan-4",
    sucesor_id: "air-jordan-6",
    peso_real_g: 430,
    altura: "mid",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "lace-lock",
    material_superior: "leather",
    puntuaciones: {
      traccion: 5,
      amortiguacion: 5,
      respuesta: 6,
      soporte_lateral: 6,
      estabilidad: 6,
      peso_score: 5,
      durabilidad_outdoor: 6,
      ventilacion: 5,
    },
    categoria_principal: "balanced",
    tags: ["retro", "jordan", "icono", "mj", "clasico"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 95],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "Una Jordan con Air visible en el talón (la primera fue la 3) y el icónico sistema lace-lock. Las Jordan 5 son las favoritas de muchos coleccionistas por su diseño inspirado en los cazas de la WWII. Tracción herringbone clásica que sorprende bien en cancha.",
    pros: [
      "Icono absoluto del diseño de zapatillas deportivas",
      "Tracción herringbone todavía funcional",
      "Air visible en el talón, con Air también en el antepié",
      "Lace-lock único para ajuste seguro",
      "Muy disponible en retro a buen precio",
    ],
    contras: [
      "Amortiguación limitada para estándares actuales",
      "Pesada para juego moderno",
      "Cuero requiere mantenimiento",
      "Tecnología de 1990 — básica para high-impact",
    ],
    veredicto: "La Jordan más amada entre coleccionistas. Jugable, icónica, con herencia directa al parqué de 1991. Performance justa — superada por modelos modernos pero insustituible en cultura.",
    es_retro: true,
    imagen_principal: "/shoes/air-jordan-5.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    precio_msrp_eur: 210,
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-air-jordan-5-retro-og-fire-red.html", precio_actual: 229.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fair-jordan-5-retro-se-craft-light-orewood-brown-taille-eu%2F7b7897ea-561b-4730-9477-e6f5e7d85b97%2Fc27c20", precio_actual: 238.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-07-05" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=Air+Jordan+5+Retro&tag=canchazapa-21", precio_actual: 230, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0B57MM4SF?tag=canchazapa-21", precio_actual: 0, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-18" }, // w17 18-sep: es la AJ5 Retro LOW (lo habia resuelto el scraper)
    ],
  },

  {
    id: "air-jordan-7",
    slug: "air-jordan-7",
    marca: "Jordan",
    modelo: "Air Jordan 7 Retro",
    generacion: 7,
    año_lanzamiento: 1992,
    genero: "unisex",
    signature_player: "Michael Jordan",
    tecnologia_clave: ["Huarache inner bootie", "Air-Sole", "Encapsulated Air"],
    predecesor_id: "air-jordan-6",
    peso_real_g: 440,
    altura: "high",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 7,
      amortiguacion: 6,
      respuesta: 4,
      soporte_lateral: 6,
      estabilidad: 6,
      peso_score: 4,
      durabilidad_outdoor: 6,
      ventilacion: 5,
    },
    categoria_principal: "balanced",
    tags: ["retro", "jordan", "dream-team", "barcelona-92", "icono", "mj"],
    ideal_para: {
      posiciones: ["escolta", "alero", "ala-pivot"],
      peso_jugador_kg: [70, 100],
      estilos: ["equilibrado", "potente"],
    },
    no_recomendada_para: { estilos: ["explosivo"] },
    resumen: "El zapato del Dream Team de Barcelona 1992. Las Jordan 7 son las más elegantes de la era pre-visible Air — diseño limpio de Tinker Hatfield sin logotipo de Nike visible, solo Jumpman. Inner bootie Huarache para fit superior.",
    pros: [
      "Icono cultural — Dream Team Barcelona 1992",
      "Inner bootie Huarache para fit envolvente",
      "Diseño atemporal de Tinker Hatfield",
      "Soporte lateral alto excelente",
      "Alto tope para protección de tobillo",
    ],
    contras: [
      "Muy pesada para juego moderno (440g)",
      "Tracción básica para alto rendimiento",
      "Amortiguación limitada — Air-Sole es mínimo",
      "Difícil encontrar en buen estado por el precio",
    ],
    veredicto: "El zapato más histórico que puedes calzar — Dream Team, Magic, Bird y MJ. Performance técnica justa, historia de primer orden. Para el que quiere conectar con el momento más grande del baloncesto olímpico.",
    es_retro: true,
    imagen_principal: "/shoes/air-jordan-7.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    precio_msrp_eur: 219.99, // tarifa europea (sneakerjagers, último retro, «Miro» 2026). Antes 200 sin fuente
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=Air+Jordan+7+Retro&tag=canchazapa-21", precio_actual: 210, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-05-27" },
    ],
  },

  {
    id: "air-jordan-12",
    slug: "air-jordan-12",
    marca: "Jordan",
    modelo: "Air Jordan 12 Retro",
    generacion: 12,
    año_lanzamiento: 1996,
    genero: "unisex",
    signature_player: "Michael Jordan",
    tecnologia_clave: ["Full-length Zoom Air", "Carbon fiber shank"],
    predecesor_id: "air-jordan-11",
    peso_real_g: 440,
    altura: "mid",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 9,
      amortiguacion: 8,
      respuesta: 7,
      soporte_lateral: 7,
      estabilidad: 8,
      peso_score: 4,
      durabilidad_outdoor: 7,
      ventilacion: 6,
    },
    categoria_principal: "balanced",
    tags: ["retro", "jordan", "space-jam", "flu-game", "icono", "mj", "clasico"],
    ideal_para: {
      posiciones: ["escolta", "alero", "ala-pivot"],
      peso_jugador_kg: [70, 105],
      estilos: ["equilibrado", "potente"],
    },
    no_recomendada_para: { estilos: ["explosivo"] },
    resumen: "La Jordan del Flu Game de 1997 — MJ jugó con fiebre y ganó el partido 5. Diseño inspirado en las banderas del mundo y el kimono japones, Zoom Air por primera vez en una Jordan de forma completa. Técnicamente la mejor Jordan retro jugable.",
    pros: [
      "Mejor Jordan retro en términos de performance real",
      "Zoom Air — responsiva para ser de 1996",
      "Tracción herringbone muy buena",
      "Soporte lateral y estabilidad excelentes",
      "Historia: Flu Game, Space Jam",
    ],
    contras: [
      "Muy pesada (440g) para juego moderno rápido",
      "Precio elevado en retros recientes",
      "Cuero requiere cuidado",
      "No apta para juego explosivo vertical",
    ],
    veredicto: "La Jordan retro más completa técnicamente. Si vas a jugar con una Jordan retro, la 12 es la mejor opción — Zoom Air real, tracción buena, soporte sólido. Notable para su época.",
    es_retro: true,
    imagen_principal: "/shoes/air-jordan-12.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/air-jordan-project-air-jordan-xii-retro-performance-review/" },
    ],
    ultima_actualizacion: "2026-05-27",
    oculto: true, // 2-nov-2026: Amazon sin carrito; lo demás es reventa a 2,2× MSRP o de niño (BG)
    precio_msrp_eur: 220,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0FPJRVL47?tag=canchazapa-21", precio_actual: 244.91, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
    ],
  },

  {
    id: "air-jordan-14",
    slug: "air-jordan-14",
    marca: "Jordan",
    modelo: "Air Jordan 14 Retro",
    generacion: 14,
    año_lanzamiento: 1998,
    genero: "unisex",
    signature_player: "Michael Jordan",
    tecnologia_clave: ["Zoom Air", "Carbon fiber shank", "Herringbone"],
    predecesor_id: "air-jordan-13",
    peso_real_g: 415,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 8,
      amortiguacion: 6,
      respuesta: 6,
      soporte_lateral: 6,
      estabilidad: 6,
      peso_score: 5,
      durabilidad_outdoor: 6,
      ventilacion: 6,
    },
    categoria_principal: "balanced",
    tags: ["retro", "jordan", "last-shot", "campeon-6", "icono", "mj", "clasico"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 95],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { lesiones: ["tobillos"] },
    resumen: "El zapato del Last Shot de 1998 — el tiro que le dio a MJ su sexto campeonato. Inspirado en el Ferrari F355 que Jordan conducía, la 14 es la low-top más icónica de la historia. Zoom Air responsive y buena tracción para ser de 1998.",
    pros: [
      "Historia pura: el Last Shot del sexto anillo",
      "La mejor low-top Jordan de su era",
      "Zoom Air genuinamente responsivo",
      "Diseño Ferrari F355 atemporal",
      "Buen balance peso/rendimiento para retro",
    ],
    contras: [
      "Low-top — soporte de tobillo limitado",
      "Cuero rígido hasta el rodaje",
      "Amortiguación básica por encima del Zoom",
      "No recomendada si tienes historial de esguinces",
    ],
    veredicto: "El zapato del fin de una era. Si hay una sola Jordan retro que calzarte para jugar y para vivir, la 14 tiene el mejor balance diseño-rendimiento. Empata con la 12 en técnica.",
    es_retro: true,
    imagen_principal: "/shoes/air-jordan-14.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/air-jordan-project-air-jordan-xiv-retro-performance-review/" },
    ],
    ultima_actualizacion: "2026-05-27",
    oculto: true,
    precio_msrp_eur: 210,
    links_compra: [
    ],
  },

  {
    id: "nike-air-force-1",
    slug: "nike-air-force-1",
    marca: "Nike",
    modelo: "Air Force 1",
    año_lanzamiento: 1982,
    genero: "unisex",
    signature_player: undefined,
    tecnologia_clave: ["Encapsulated Air", "Herringbone outsole", "Full-grain leather"],
    peso_real_g: 460,
    altura: "high",
    horma: "ancha",
    drop_mm: 7,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 5,
      amortiguacion: 4,
      respuesta: 4,
      soporte_lateral: 6,
      estabilidad: 7,
      peso_score: 4,
      durabilidad_outdoor: 6,
      ventilacion: 3,
    },
    categoria_principal: "balanced",
    tags: ["retro", "icono", "clasico", "nike", "primera-air", "lifestyle"],
    ideal_para: {
      posiciones: ["pivot", "ala-pivot"],
      peso_jugador_kg: [80, 130],
      estilos: ["potente"],
    },
    no_recomendada_para: { estilos: ["explosivo"] },
    resumen: "La primera zapatilla de baloncesto con tecnología Air de Nike, diseñada por Bruce Kilgore en 1982. Tan revolucionaria que fue la primera zapatilla de baloncesto con Air de Nike. Hoy es la zapatilla lifestyle más vendida del mundo.",
    pros: [
      "La primera Nike Air — historia total de la industria",
      "Estabilidad y soporte lateral excepcionales",
      "Tracción herringbone muy duradera",
      "Durabilidad en exterior imbatible",
      "Disponibilidad universal — fácil encontrar a buen precio",
    ],
    contras: [
      "Entre las más pesadas de la colección retro",
      "Cero ventilacion — cuero full-grain impermeable",
      "Respuesta nula para juego vertical moderno",
      "Horma muy ancha — no apta para pie estrecho",
    ],
    veredicto: "No es para jugar serio en 2026 — pero si quieres calzar historia, la AF1 es el origen de todo. Flojo en performance, enorme en legado. La zapatilla de baloncesto mas importante de la historia de Nike.",
    es_retro: true,
    imagen_principal: "/shoes/nike-air-force-1.webp",
    imagenes: [],
    fuentes: [
      { tipo: "evaluacion-propia" },
    ],
    ultima_actualizacion: "2026-06-03",
    oculto: true,
    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "snipes_eu", url: "https://www.awin1.com/cread.php?awinmid=122628&awinaffid=2908587&ued=https%3A%2F%2Fwww.snipes.com%2Fes-es%2Fp%2Fnike-air-force-1-07-lv8-azul-92119%2F436442", precio_actual: 90, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-03" }, // w17 18-sep: es otra variante (corte o segmento)
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B08QBFY9K8/?tag=canchazapa-21", precio_actual: 110, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-03" }, // w17 18-sep: es la AF1 MID
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B08QBB56BV/?tag=canchazapa-21", precio_actual: 130, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-03" }, // w17 18-sep: es la AF1 MID
    ],
  },

  {
    id: "converse-weapon",
    slug: "converse-weapon",
    marca: "Converse",
    modelo: "Weapon",
    año_lanzamiento: 1986,
    genero: "unisex",
    signature_player: undefined,
    tecnologia_clave: ["Leather upper", "Rubber cupsole", "Ankle strap"],
    peso_real_g: 420,
    altura: "high",
    horma: "normal",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 6,
      amortiguacion: 4,
      respuesta: 4,
      soporte_lateral: 6,
      estabilidad: 5,
      peso_score: 5,
      durabilidad_outdoor: 7,
      ventilacion: 5,
    },
    categoria_principal: "balanced",
    tags: ["retro", "icono", "clasico", "converse", "bird", "magic", "celtics", "lakers"],
    ideal_para: {
      posiciones: ["escolta", "alero", "ala-pivot"],
      peso_jugador_kg: [70, 100],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { estilos: ["explosivo", "potente"] },
    resumen: "El zapato de la rivalidad Bird vs Magic. La Converse Weapon fue calzada por Larry Bird (Celtics) y Magic Johnson (Lakers) simultáneamente en los 80s en colores diferentes — la mayor jugada de marketing de Converse y el símbolo de la era dorada de la NBA.",
    pros: [
      "El zapato de Bird y Magic — icono de la rivalidad mas epica",
      "Cuero de alta calidad y larga durabilidad",
      "Traccion de goma solida para el estilo de juego de la era",
      "Soporte de tobillo alto clasico",
      "Muy disponible en retro a precio razonable",
    ],
    contras: [
      "Sin tecnologia de amortiguacion (goma maciza)",
      "No apta para juego moderno de alto impacto",
      "Pesada y rigida hasta el rodaje",
      "Muy basica en cushion comparada con cualquier zapatilla moderna",
    ],
    veredicto: "El zapato que representa la era dorada de la NBA mejor que ninguno. Performance limitada, pero caminar con la Weapon es caminar con Bird y Magic. Para el historico del baloncesto.",
    es_retro: true,
    imagen_principal: "/shoes/converse-weapon.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    precio_msrp_eur: 110,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0F5RLM2R7/?tag=canchazapa-21", precio_actual: 72, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-converse-weapon-og-mid-black-ivory.html", precio_actual: 130, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-03" },
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fzapatillas-converse-weapon-blanco-hombre%2F26e292fc-d118-4769-b9a3-4f6c1a3eb2a6%2Fc4", precio_actual: 136, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-03" },
    ],
  },

  {
    id: "air-jordan-2",
    slug: "air-jordan-2",
    marca: "Jordan",
    modelo: "Air Jordan 2 Retro",
    generacion: 2,
    año_lanzamiento: 1986,
    genero: "unisex",
    signature_player: "Michael Jordan",
    tecnologia_clave: ["Nike Air", "Full-grain leather", "Made in Italy"],
    predecesor_id: "air-jordan-1",
    sucesor_id: "air-jordan-3",
    peso_real_g: 425,
    altura: "high",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 4,
      amortiguacion: 4,
      respuesta: 4,
      soporte_lateral: 5,
      estabilidad: 5,
      peso_score: 5,
      durabilidad_outdoor: 6,
      ventilacion: 3,
    },
    categoria_principal: "balanced",
    tags: ["retro", "jordan", "mj", "made-in-italy", "clasico", "lujo"],
    ideal_para: {
      posiciones: ["escolta", "alero"],
      peso_jugador_kg: [65, 95],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { estilos: ["explosivo", "potente"] },
    resumen: "La mas lujosa de todas las Jordans — fabricada en Italia, sin Swoosh visible, con acabados de cuero premium. La Jordan 2 fue diseñada para ser la zapatilla de baloncesto mas cara del mundo en 1986. Unica en la saga por su caracter europeo y su ausencia total de branding visible.",
    pros: [
      "Fabricada en Italia — calidad de cuero imbatible",
      "Sin Swoosh — la Jordan mas discreta y sofisticada",
      "Soporte de tobillo solido en high-top",
      "Piezas de coleccion en colorways originales",
      "Disponible en retro a precios razonables",
    ],
    contras: [
      "Air encapsulado de longitud completa, pero tecnología de 1986 muy básica",
      "Traccion limitada para cancha moderna",
      "Rigida hasta el rodaje completo",
      "Performance muy por debajo de modelos actuales",
    ],
    veredicto: "La Jordan mas italiana. No es la mas tecnica ni la mas historica en cancha, pero si la mas elegante de toda la saga. Performance modesta — su valor esta en el craftsmanship y en ser la unica Jordan hecha en Europa.",
    es_retro: true,
    imagen_principal: "/shoes/air-jordan-2.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    oculto: true,
    precio_msrp_eur: 185,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B01E8FT648?tag=canchazapa-21", precio_actual: 149.99, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-08-06" }, // w17 18-sep: es la AJ2 Retro LOW
    ],
  },

  {
    id: "air-jordan-8",
    slug: "air-jordan-8",
    marca: "Jordan",
    modelo: "Air Jordan 8 Retro",
    generacion: 8,
    año_lanzamiento: 1993,
    genero: "unisex",
    signature_player: "Michael Jordan",
    tecnologia_clave: ["Air-Sole", "Crossover straps", "Herringbone outsole"],
    predecesor_id: "air-jordan-7",
    sucesor_id: "air-jordan-11",
    peso_real_g: 450,
    altura: "high",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 7,
      amortiguacion: 6,
      respuesta: 5,
      soporte_lateral: 8,
      estabilidad: 7,
      peso_score: 4,
      durabilidad_outdoor: 6,
      ventilacion: 3,
    },
    categoria_principal: "balanced",
    tags: ["retro", "jordan", "mj", "bugs-bunny", "three-peat", "clasico"],
    ideal_para: {
      posiciones: ["escolta", "alero", "ala-pivot"],
      peso_jugador_kg: [70, 105],
      estilos: ["equilibrado", "potente"],
    },
    no_recomendada_para: { estilos: ["explosivo"] },
    resumen: "El zapato del primer three-peat de los Bulls (1993) y el que MJ uso en Space Jam con el colorway Bugs Bunny. Las correas cruzadas del tobillo son el elemento mas caracteristico — maxima sujecion lateral de toda la era clasica de Jordan. Traccion herringbone todavia funcional.",
    pros: [
      "Correas cruzadas — el mejor soporte lateral de la saga clasica",
      "Traccion herringbone muy solida",
      "Icono cultural: three-peat + Space Jam Bugs Bunny",
      "Alta estabilidad para jugadores potentes",
      "Excelente fit gracias al sistema de correas",
    ],
    contras: [
      "Entre las más pesadas de las Jordans clasicas",
      "Correas requieren ajuste cada partido",
      "Air-Sole muy basico — sin Zoom todavia",
      "Muy voluminosa para estetica moderna",
    ],
    veredicto: "La Jordan con mas soporte lateral de la historia clasica. El sistema de correas era revolucionario en 1993 y sigue funcionando hoy. Sólida para retro, iconica por el three-peat y Bugs Bunny.",
    es_retro: true,
    imagen_principal: "/shoes/air-jordan-8.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    oculto: true,
    precio_msrp_eur: 200,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=Air+Jordan+8+Retro&tag=canchazapa-21", precio_actual: 210, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-11-03" },
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0BKR56DGB?tag=canchazapa-21", precio_actual: 0, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-18" }, // w17 18-sep: Departamento Mujer (lo habia resuelto el scraper)
    ],
  },

  {
    id: "nike-air-penny-1",
    slug: "nike-air-penny-1",
    marca: "Nike",
    modelo: "Air Penny 1",
    generacion: 1,
    año_lanzamiento: 1995,
    genero: "unisex",
    signature_player: "Penny Hardaway",
    tecnologia_clave: ["Max Air heel (Air Max2 dual-pressure)", "Zoom Air forefoot (Tensile Air en el original)", "Phylon support wing"],
    sucesor_id: "nike-air-penny-2",
    peso_real_g: 380,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 8,
      amortiguacion: 6,
      respuesta: 7,
      soporte_lateral: 5,
      estabilidad: 6,
      peso_score: 7,
      durabilidad_outdoor: 5,
      ventilacion: 5,
    },
    categoria_principal: "responsive",
    tags: ["retro", "penny", "hardaway", "icono", "clasico", "nike"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [65, 90],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], lesiones: ["tobillos"] },
    resumen: "El zapato original de Penny Hardaway — el jugador que se decia que iba a destronar a Jordan. La Air Penny 1 incorpora Max Air en el talón y Zoom Air en la parte delantera. Mas ligera y reactiva que la Air Penny 2, y con un perfil mas bajo muy del gusto actual.",
    pros: [
      "Zoom Air forefoot — respuesta real para guards",
      "Perfil bajo mas versatil que la Penny 2",
      "Traccion muy buena en parquet",
      "Ligera para ser un retro de 1995",
      "Estetica muy cotizada — mas discreta que la Penny 2",
    ],
    contras: [
      "Low-top — menos soporte de tobillo que la Penny 2",
      "Upper de Durabuck más flexible que el de la Foamposite",
      "Disponibilidad limitada — mas dificil de encontrar que la Penny 2",
      "Cushion insuficiente para jugadores de mas de 90 kg",
    ],
    veredicto: "La Penny 1 es mas pura que la 2 — mas ligera, mas reactiva, mas limpia en diseno. Performance correcta. Para el guard explosivo que quiere el legado completo de Hardaway desde el principio.",
    es_retro: true,
    imagen_principal: "/shoes/nike-air-penny-1.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    oculto: true,
    precio_msrp_eur: 150,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=Nike+Air+Penny+1+Hardaway&tag=canchazapa-21", precio_actual: 160, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-11" },
    ],
  },

  {
    id: "nike-air-more-uptempo",
    slug: "nike-air-more-uptempo",
    marca: "Nike",
    modelo: "Air More Uptempo",
    año_lanzamiento: 1996,
    genero: "unisex",
    signature_player: "Scottie Pippen",
    tecnologia_clave: ["Full-length visible Max Air", "Leather upper"],
    peso_real_g: 490,
    altura: "high",
    horma: "ancha",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 7,
      amortiguacion: 7,
      respuesta: 4,
      soporte_lateral: 6,
      estabilidad: 7,
      peso_score: 2,
      durabilidad_outdoor: 6,
      ventilacion: 4,
    },
    categoria_principal: "cushion-focused",
    tags: ["retro", "pippen", "icono", "clasico", "nike", "air", "bulls", "lifestyle"],
    ideal_para: {
      posiciones: ["ala-pivot", "pivot"],
      peso_jugador_kg: [85, 130],
      estilos: ["potente"],
    },
    no_recomendada_para: { estilos: ["explosivo"] },
    resumen: "El zapato de Scottie Pippen en el three-peat del 96. Disenada por Wilson Smith, la Air More Uptempo tiene la palabra AIR escrita en letras gigantes en el lateral — la apuesta mas audaz de Nike en los 90s. El volumen de Air es el mayor de cualquier zapatilla de baloncesto de su epoca. Brutal en estabilidad y cushion, pesadisima.",
    pros: [
      "El mayor volumen de Air de la era clasica de Nike",
      "Estabilidad y soporte lateral excepcionales",
      "Icono visual absoluto — las letras AIR son inconfundibles",
      "Amortiguacion superior a la media retro",
      "Muy durable incluso en exterior",
    ],
    contras: [
      "Entre las más pesadas del catalogo retro",
      "Cero respuesta — Air de gran volumen es lento",
      "Sin ventilacion — cuero+Air atrapan el calor",
      "No apta para juego rapido o vertical",
    ],
    veredicto: "La zapatilla mas espectacular de los 90s. Scottie Pippen la convirtio en simbolo de la era dorada de los Bulls. Performance tecnica justa — su valor esta en el volumen de Air y en el impacto visual. Para jugadores potentes que quieren historia.",
    es_retro: true,
    imagen_principal: "/shoes/nike-air-more-uptempo.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    oculto: true,
    precio_msrp_eur: 160,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0DGTYTW9L/?tag=canchazapa-21", precio_actual: 153, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-03" }, // w17 18-sep: es la Uptempo LOW
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fzapatillas-air-more-uptempo-low-dark-grey-light-crimson%2F8094b496-dc1b-4c51-937f-e2123b6b4bdf%2Fc14", precio_actual: 178, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-03" },
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-nike-air-more-uptempo-96-olympic.html", precio_actual: 190, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
    ],
  },

  {
    id: "adidas-forum-84",
    slug: "adidas-forum-84",
    marca: "Adidas",
    modelo: "Forum 84",
    año_lanzamiento: 1984,
    genero: "unisex",
    signature_player: undefined,
    tecnologia_clave: ["Leather upper", "Ankle strap", "Cupsole"],
    peso_real_g: 400,
    altura: "high",
    horma: "normal",
    drop_mm: 7,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 6,
      amortiguacion: 3,
      respuesta: 3,
      soporte_lateral: 5,
      estabilidad: 5,
      peso_score: 6,
      durabilidad_outdoor: 7,
      ventilacion: 4,
    },
    categoria_principal: "balanced",
    tags: ["retro", "adidas", "icono", "clasico", "forum", "lifestyle", "oldschool"],
    ideal_para: {
      posiciones: ["ala-pivot", "pivot"],
      peso_jugador_kg: [75, 110],
      estilos: ["potente", "equilibrado"],
    },
    no_recomendada_para: { estilos: ["explosivo"] },
    resumen: "El icono de Adidas Basketball de los 80s. El Forum fue el zapato oficial de los Juegos Olimpicos de Los Angeles 1984 — la competicion en la que MJ gano su primer oro olimpico. La correa del tobillo es su rasgo mas caracteristico y su principal ventaja funcional. Disenado para ser el rival directo de la Air Force 1 de Nike.",
    pros: [
      "Icono Olimpico 1984 — LA Gold Medal",
      "Soporte lateral y tobillo excepcional con la correa",
      "Alta estabilidad para juego bajo el aro",
      "Cuero durable y de alta calidad",
      "Mas ligero que la Air Force 1 de la misma epoca",
    ],
    contras: [
      "Sin tecnologia de cushion — goma maciza",
      "Traccion basica para cancha moderna",
      "La correa puede resultar incomoda si no esta bien ajustada",
      "Performance muy limitada para estandares actuales",
    ],
    veredicto: "El rival clasico de la Air Force 1. Mejor soporte de tobillo que la AF1 gracias a la correa, pero sin Air. Performance floja. Para el fan de Adidas que quiere representar la era dorada del baloncesto pre-Air.",
    es_retro: true,
    imagen_principal: "/shoes/adidas-forum-84.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    precio_msrp_eur: 140, // tarifa europea (sneakerjagers, la High, IF9675). Antes 100 sin fuente
    links_compra: [
      { tienda: "adidas_es", url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Fzapatilla-forum-84-low-adv%2FFY7998.html", precio_actual: 120, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: la ficha ya no existe en adidas.es
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0CH4875SK?tag=canchazapa-21", precio_actual: 165.06, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: Forum 84 HIGH (la búsqueda devolvía Low y Mid)
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0CLW3R96Z?tag=canchazapa-21", precio_actual: 0, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-18" }, // w17 18-sep: es la Forum 84 LOW (lo habia resuelto el scraper)
    ],
  },

  {
    id: "puma-clyde",
    slug: "puma-clyde",
    marca: "Puma",
    modelo: "Clyde",
    año_lanzamiento: 1973,
    genero: "unisex",
    signature_player: "Walt Frazier",
    tecnologia_clave: ["Suede upper", "Rubber outsole", "Low-top"],
    peso_real_g: 320,
    altura: "low",
    horma: "normal",
    drop_mm: 5,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 6,
      amortiguacion: 3,
      respuesta: 3,
      soporte_lateral: 4,
      estabilidad: 5,
      peso_score: 9,
      durabilidad_outdoor: 6,
      ventilacion: 5,
    },
    categoria_principal: "balanced",
    tags: ["retro", "puma", "icono", "clasico", "frazier", "knicks", "oldschool", "lifestyle"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 85],
      estilos: ["equilibrado", "tirador"],
    },
    no_recomendada_para: { estilos: ["potente", "explosivo"], posiciones: ["pivot", "ala-pivot"] },
    resumen: "La primera zapatilla signature del baloncesto — creada en 1973 para Walt Frazier, el base de los Knicks conocido como Clyde por su estilo elegante off-court. La Puma Clyde es la abuela de todas las signature modernas. Sin tecnologia de cushion real, pero con un suede premium que envejecio mejor que cualquier otra.",
    pros: [
      "La primera signature de la historia del baloncesto",
      "Entre las más ligeras del catalogo retro",
      "Suede premium de alta calidad",
      "Muy versatil — cancha y calle por igual",
      "Precio accesible para ser un icono historico",
    ],
    contras: [
      "La amortiguacion mas basica del catalogo (goma plana de 1973)",
      "Soporte de tobillo nulo — low-top sin estructura",
      "No apta para juego de alto impacto",
      "Suede manchable — mantenimiento constante",
    ],
    veredicto: "La madre de todas las zapatillas signature. Jogar con la Clyde es conectar con el origen de todo — Walt Frazier, 1973, Madison Square Garden. Limitadisima tecnicamente, pero enorme en historia del baloncesto.",
    es_retro: true,
    imagen_principal: "/shoes/puma-clyde.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    oculto: true,
    precio_msrp_eur: 110, // tarifa europea (sneakerjagers, 395374-01). Antes 80 sin fuente
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0C6D3Z2XH?tag=canchazapa-21", precio_actual: 78.43, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: es la Puma Rebound Layup Winter, otro producto
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=Puma+Clyde+baloncesto&tag=canchazapa-21", precio_actual: 75, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-11-03" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // RETROS SESIÓN 14 — 14 nuevas históricas
  // ─────────────────────────────────────────────────────────────────────────

  // R-31. AIR JORDAN 9 (1993)
  {
    id: "air-jordan-9",
    slug: "air-jordan-9",
    es_retro: true,
    marca: "Jordan",
    modelo: "Air Jordan 9",
    año_lanzamiento: 1993,
    genero: "unisex",
    signature_player: "Michael Jordan",
    tecnologia_clave: ["Air sole unit", "Cuero premium", "Outsole con 23 idiomas", "Alta caña"],
    predecesor_id: "air-jordan-8",
    sucesor_id: "air-jordan-10",
    peso_real_g: 445,
    altura: "high",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 7,
      amortiguacion: 5,
      respuesta: 4,
      soporte_lateral: 6,
      estabilidad: 6,
      peso_score: 4,
      durabilidad_outdoor: 6,
      ventilacion: 4,
    },
    categoria_principal: "balanced",
    tags: ["retro", "jordan", "mj", "icono", "clasico", "1993"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 100],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { lesiones: ["rodillas", "tobillos"], posiciones: ["pivot"] },
    resumen: "La Air Jordan 9 salió en 1993, el año del primer retiro de Jordan. Nunca la llevó en un partido de la NBA — las usó jugando al béisbol. Por eso es la única Jordan de la era clásica sin presencia en cancha real. El outsole tiene 'Jordan' escrito en 23 idiomas. Air sole en talón, upper en cuero premium. Técnicamente sólida para 1993, culturalmente una rareza única.",
    pros: [
      "La única Jordan clásica que MJ nunca usó en la NBA — rareza histórica",
      "Outsole con el apellido Jordan en 23 idiomas — detalle icónico",
      "Construcción en cuero de alta calidad, durable",
      "Alta caña con buen soporte pasivo de tobillo",
    ],
    contras: [
      "Air solo en talón — amortiguación mínima para estándares actuales",
      "Muy pesada (445g)",
      "Sin la presencia on-court que tienen otras Jordans",
      "Difícil de encontrar en tallas europeas a buen precio",
    ],
    veredicto: "Rendimiento justo, gran rareza histórica. La Jordan que Jordan nunca jugó. Para coleccionistas es una pieza especial; para jugar, hay mejores opciones incluso dentro del catálogo retro.",
    imagen_principal: "/shoes/air-jordan-9.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    oculto: true,
    precio_msrp_eur: 210, // tarifa europea (sneakerjagers, último retro, «Flint Grey» 2026). Antes 190 sin fuente
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0CZHG6GP9?tag=canchazapa-21", precio_actual: 204.11, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
    ],
  },

  // R-32. AIR JORDAN 10 (1994)
  {
    id: "air-jordan-10",
    slug: "air-jordan-10",
    es_retro: true,
    marca: "Jordan",
    modelo: "Air Jordan 10",
    año_lanzamiento: 1994,
    genero: "unisex",
    signature_player: "Michael Jordan",
    tecnologia_clave: ["Full-length Air", "Phylon midsole", "Cuero premium", "Outsole con logros de Jordan", "Alta caña"],
    predecesor_id: "air-jordan-9",
    sucesor_id: null,
    peso_real_g: 450,
    altura: "high",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 7,
      amortiguacion: 5,
      respuesta: 4,
      soporte_lateral: 6,
      estabilidad: 6,
      peso_score: 4,
      durabilidad_outdoor: 6,
      ventilacion: 4,
    },
    categoria_principal: "balanced",
    tags: ["retro", "jordan", "mj", "icono", "clasico", "1994"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 100],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { lesiones: ["rodillas", "tobillos"], posiciones: ["pivot"] },
    resumen: "La Air Jordan 10 de 1994 salió también sin Jordan en la pista — seguía con el béisbol. El outsole lleva impresos los 10 mayores logros de su carrera hasta entonces. Tinker Hatfield volvió a diseñarla con líneas más limpias que la 9. La llevó durante su vuelta en 1995, convirtiéndola en la Jordan del retorno.",
    pros: [
      "La Jordan del retorno — MJ la llevó en su vuelta en 1995",
      "Outsole con los 10 grandes logros de Jordan — detalle único",
      "Diseño más limpio y atemporal que otras Jordans de la era",
      "Alta caña con soporte de tobillo sólido",
    ],
    contras: [
      "Tecnología de 1994 — Air de longitud completa pero básico, sin Zoom",
      "Pesada para jugar en serio",
      "Menos icónica visualmente que la 3, 4, 5 u 11",
      "Precio de resale elevado para lo que ofrece en rendimiento",
    ],
    veredicto: "Performance justa — tecnología de 1994 con cuero y Air básico. Su valor real está en ser la Jordan del regreso de MJ. Para coleccionistas es obligatoria; para jugar, la Air Jordan 5 Retro ofrece más.",
    imagen_principal: "/shoes/air-jordan-10.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    oculto: true,
    precio_msrp_eur: 190,
    links_compra: [
    ],
  },

  // R-33. ADIDAS CRAZY 8 (1998) — "The Kobe"
  {
    id: "adidas-crazy-8",
    slug: "adidas-crazy-8",
    es_retro: true,
    marca: "Adidas",
    modelo: "Crazy 8",
    año_lanzamiento: 1998,
    genero: "unisex",
    signature_player: "Kobe Bryant",
    tecnologia_clave: ["Adiprene cushion", "Upper sintético reforzado", "Mid-top", "Herringbone outsole"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 380,
    altura: "mid",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 7,
      amortiguacion: 6,
      respuesta: 7,
      soporte_lateral: 5,
      estabilidad: 6,
      peso_score: 7,
      durabilidad_outdoor: 5,
      ventilacion: 6,
    },
    categoria_principal: "responsive",
    tags: ["retro", "kobe", "adidas", "icono", "1998", "clasico", "signature"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 90],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot", "ala-pivot"], estilos: ["potente"] },
    resumen: "Antes de Nike, Kobe Bryant firmó con Adidas. La Crazy 8 — originalmente llamada 'The Kobe' — fue su zapatilla signature en la temporada 1997-98, cuando Bryant tenía 19 años y ya era All-Star. Mid-top de perfil ligero para su época, Adiprene en talón, upper sintético ligero. La más ligera del catálogo Adidas retro. Cuando Kobe se fue a Nike en 2003, Adidas la rebautizó como Crazy 8 y siguió retroeándola.",
    pros: [
      "La zapatilla signature de Kobe antes de Nike — pieza histórica irrepetible",
      "Más ligera y ágil que la mayoría de sus contemporáneas (380g)",
      "Adiprene: mejor amortiguación que Nike Air de la época en algunos aspectos",
      "Diseño atemporal — funciona perfectamente en 2026 como lifestyle",
    ],
    contras: [
      "Upper sintético envejecido — no respira como cuero ni como mesh moderno",
      "Soporte lateral mínimo para los estándares actuales",
      "Sin Max Air ni Zoom — Adiprene básico",
      "Kobe la dejó atrás — la narrativa histórica la eclipsa la línea Nike",
    ],
    veredicto: "Buen rendimiento para su época — competitiva con lo mejor de 1998. Su valor real es histórico: la última zapatilla signature de Kobe antes de Nike. Para fans de Bryant, es obligatoria. Para jugar, sorprende gratamente para ser de 1998.",
    imagen_principal: "/shoes/adidas-crazy-8.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    precio_msrp_eur: 160, // tarifa europea (sneakerjagers, IG3739 e IF4521). Antes 110 sin fuente
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0FL7WTKW8?tag=canchazapa-21", precio_actual: 106.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
    ],
  },

  // R-34. ADIDAS SUPERSTAR (1969)
  {
    id: "adidas-superstar",
    slug: "adidas-superstar",
    es_retro: true,
    marca: "Adidas",
    modelo: "Superstar",
    año_lanzamiento: 1969,
    genero: "unisex",
    signature_player: undefined,
    tecnologia_clave: ["Shell toe", "Cuero premium", "Suela de goma", "Low-top"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 401,
    altura: "low",
    horma: "normal",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 4,
      amortiguacion: 2,
      respuesta: 2,
      soporte_lateral: 3,
      estabilidad: 4,
      peso_score: 6,
      durabilidad_outdoor: 4,
      ventilacion: 3,
    },
    categoria_principal: "balanced",
    tags: ["retro", "adidas", "shell-toe", "icono", "1969", "clasico", "hiphop", "nba-clasico"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [55, 85],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { lesiones: ["rodillas", "tobillos", "fascia"], posiciones: ["pivot", "ala-pivot"], estilos: ["potente", "explosivo"] },
    resumen: "La Adidas Superstar nació en 1969 como zapatilla de baloncesto — la primera con shell toe de goma para proteger los dedos. La llevaron Kareem Abdul-Jabbar, Walt Frazier y la mitad de la NBA de los 70. En los 80 se convirtió en la zapatilla del hip-hop (Run-DMC). Es imposiblemente icónica y tecnológicamente arcaica — goma plana, cuero rígido, zero amortiguación moderna.",
    pros: [
      "Una de las 5 zapatillas más icónicas de la historia — baloncesto y cultura",
      "Shell toe: el detalle de diseño más copiado de los últimos 50 años",
      "Cuero premium que dura décadas con cuidado",
      "La llevaron Kareem, Frazier y Run-DMC — legado inigualable",
    ],
    contras: [
      "Tecnología de 1969 — goma plana, cero amortiguación moderna",
      "Sin soporte lateral real para cancha",
      "No apta para juego serio en ningún contexto",
      "Low-top sin estructura para movimientos de cancha",
    ],
    veredicto: "Rendimiento muy bajo — diseñada para una época sin biomecánica deportiva moderna. Su valor es puramente cultural e histórico. Nadie debería jugar baloncesto serio con una Superstar, pero todos deberían tener una en el zapatero.",
    imagen_principal: "/shoes/adidas-superstar.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    precio_msrp_eur: 100,
    links_compra: [
      { tienda: "adidas_es", url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Fsearch%3Fq%3Dsuperstar", precio_actual: 100, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-01" },
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0FHFFNTLK?tag=canchazapa-21", precio_actual: 89.16, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-08-06" },
    ],
  },

  // R-35. ADIDAS TOP TEN (1979)
  {
    id: "adidas-top-ten",
    slug: "adidas-top-ten",
    es_retro: true,
    marca: "Adidas",
    modelo: "Top Ten",
    año_lanzamiento: 1979,
    genero: "unisex",
    signature_player: undefined,
    tecnologia_clave: ["Cuero premium", "Alta caña", "Herringbone outsole", "Foam básico"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 420,
    altura: "high",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 6,
      amortiguacion: 3,
      respuesta: 3,
      soporte_lateral: 5,
      estabilidad: 6,
      peso_score: 5,
      durabilidad_outdoor: 6,
      ventilacion: 3,
    },
    categoria_principal: "balanced",
    tags: ["retro", "adidas", "high-top", "icono", "1979", "clasico", "nba-clasico"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 100],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { lesiones: ["rodillas", "tobillos"], posiciones: ["pivot"] },
    resumen: "La Adidas Top Ten de 1979 fue durante años la referencia de zapatillas de baloncesto antes de que Air Jordan lo cambiara todo. Alta caña en cuero premium, herringbone clásico, construcción robusta. La llevaron los mejores de la NBA pre-Jordan: Kareem Abdul-Jabbar, Julius Erving, Magic Johnson. Cuando salió la Air Jordan 1 en 1985, la Top Ten quedó eclipsada culturalmente — pero técnicamente era competitiva.",
    pros: [
      "La referencia NBA antes de Air Jordan — usada por Kareem y Magic",
      "Alta caña en cuero premium con excelente soporte pasivo",
      "Herringbone outsole: tracción clásica que sigue funcionando",
      "Construcción que dura décadas — cuero sólido",
    ],
    contras: [
      "Foam básico sin tecnología de amortiguación real",
      "Muy pesada para estándares modernos",
      "Cero transpirabilidad en cuero completo",
      "Eclipsada culturalmente por Air Jordan — difícil de encontrar en tiendas españolas",
    ],
    veredicto: "Rendimiento modesto — tecnología estándar de los 70s. Su lugar en la historia es indiscutible como la zapatilla NBA dominante pre-Jordan. Para coleccionistas de la era pre-sneaker-culture, es una joya.",
    imagen_principal: "/shoes/adidas-top-ten.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    precio_msrp_eur: 110,
    links_compra: [
      { tienda: "adidas_es", url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Fsearch%3Fq%3Dtop%2Bten", precio_actual: 110, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-01" },
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0C3MVN4V2?tag=canchazapa-21", precio_actual: 83.07, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-08-06" },
    ],
  },

  // R-36. ADIDAS PRO MODEL (1965)
  {
    id: "adidas-pro-model",
    slug: "adidas-pro-model",
    es_retro: true,
    marca: "Adidas",
    modelo: "Pro Model",
    año_lanzamiento: 1965,
    genero: "unisex",
    signature_player: undefined,
    tecnologia_clave: ["Cuero full-grain", "Alta caña", "Suela de goma vulcanizada"],
    predecesor_id: null,
    sucesor_id: "adidas-top-ten",
    peso_real_g: 430,
    altura: "high",
    horma: "normal",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 3,
      amortiguacion: 2,
      respuesta: 2,
      soporte_lateral: 3,
      estabilidad: 3,
      peso_score: 5,
      durabilidad_outdoor: 5,
      ventilacion: 2,
    },
    categoria_principal: "balanced",
    tags: ["retro", "adidas", "high-top", "icono", "1965", "clasico", "vintage", "nba-clasico"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 100],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { lesiones: ["rodillas", "tobillos", "fascia"], posiciones: ["pivot"] },
    resumen: "La Adidas Pro Model de 1965 es la abuela de todas las zapatillas de baloncesto modernas. Cuero full-grain, alta caña, suela vulcanizada. Diseñada en la era en que el baloncesto aún se jugaba con zapatillas de lona. La usaron los primeros grandes de la NBA cuando Adidas empezó a dominar el mercado deportivo europeo y empezaba a penetrar en América. Sin tecnología de cushion real — diseño puramente estructural.",
    pros: [
      "La zapatilla de baloncesto Adidas más antigua del catálogo — historia pura",
      "Cuero full-grain de máxima calidad — dura décadas",
      "Alta caña con soporte estructural real para su época",
      "Diseño minimalista que envejeció mejor que muchas de sus contemporáneas",
    ],
    contras: [
      "Tecnología de 1965 — sin amortiguación real de ningún tipo",
      "La más pesada y rígida del catálogo retro",
      "Cero transpirabilidad",
      "Solo para coleccionistas — imposible jugar bien con ella",
    ],
    veredicto: "Rendimiento muy bajo — tecnología de los años 60 sin cushion ni soporte biomecánico moderno. Un artefacto histórico: la zapatilla que precedió a todo lo que vino después. Para coleccionistas de la historia del deporte, es una pieza única.",
    imagen_principal: "/shoes/adidas-pro-model.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    precio_msrp_eur: 95,
    links_compra: [
      { tienda: "adidas_es", url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Fzapatilla-pro-model-adv%2FIE6593.html", precio_actual: 120, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: redirige a /classics: ya no existe
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=adidas+pro+model+baloncesto&tag=canchazapa-21", precio_actual: 90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-05-27" },
    ],
  },

  // R-37. NIKE SHOX BB4 (2000) — Vince Carter
  {
    id: "nike-shox-bb4",
    slug: "nike-shox-bb4",
    es_retro: true,
    marca: "Nike",
    modelo: "Shox BB4",
    año_lanzamiento: 2000,
    genero: "unisex",
    signature_player: "Vince Carter",
    tecnologia_clave: ["Nike Shox pillars", "Foam midsole", "Alta caña", "Herringbone outsole"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 410,
    altura: "high",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 7,
      amortiguacion: 6,
      respuesta: 6,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 6,
      durabilidad_outdoor: 6,
      ventilacion: 6,
    },
    categoria_principal: "cushion-focused",
    tags: ["retro", "nike", "vince-carter", "shox", "icono", "2000", "olympics", "dunks"],
    ideal_para: {
      posiciones: ["escolta", "alero"],
      peso_jugador_kg: [70, 100],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["tirador"] },
    resumen: "La Nike Shox BB4 es la zapatilla del dunk más famoso de la historia olímpica. Vince Carter las llevó en los Juegos de Sydney 2000 cuando se colgó del aro saltando por encima de un jugador de 2,18m. La tecnología Shox — cuatro pilares de foam de alta densidad en el talón — fue la respuesta de Nike al Air Max: amortiguación visible y reactiva. La BB4 fue la primera Shox de baloncesto, y la más icónica.",
    pros: [
      "La zapatilla del dunk olímpico más famoso de la historia — VC en Sydney 2000",
      "Shox: amortiguación en talón genuinamente buena para el año 2000",
      "Diseño aspiracional — sigue siendo visualmente impactante",
      "Alta caña con buen soporte lateral para su época",
    ],
    contras: [
      "Shox no envejeció bien — los pilares se degradan con el tiempo en los retroes",
      "Muy pesada para estándares actuales (410g+)",
      "La respuesta del Shox es lenta comparada con Zoom o Boost",
      "Precio de resale elevado — difícil encontrar en buen estado",
    ],
    veredicto: "Buen rendimiento para 2000 — la mejor amortiguación disponible ese año junto al Air Max. Culturalmente, lleva la carga del dunk más épico de la historia olímpica. Si encuentras unas en buen estado, son una joya.",
    imagen_principal: "/shoes/nike-shox-bb4.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    oculto: true,
    precio_msrp_eur: 160,
    links_compra: [
      { tienda: "joom", url: "https://www.joom.com/es/products/68f85c62278ded010e92dda1", precio_actual: 171, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-06-03" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=nike+shox+bb4+vince+carter&tag=canchazapa-21", precio_actual: 165, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-03" },
    ],
  },

  // R-38. NIKE AIR FLIGHT HUARACHE (1992)
  {
    id: "nike-air-flight-huarache",
    slug: "nike-air-flight-huarache",
    es_retro: true,
    marca: "Nike",
    modelo: "Air Flight Huarache",
    año_lanzamiento: 1992,
    genero: "unisex",
    signature_player: undefined,
    tecnologia_clave: ["Huarache inner sleeve", "Air sole unit", "Low/mid cut", "Neopreno interior"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 390,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 7,
      amortiguacion: 6,
      respuesta: 6,
      soporte_lateral: 6,
      estabilidad: 6,
      peso_score: 6,
      durabilidad_outdoor: 5,
      ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["retro", "nike", "huarache", "pippen", "1992", "clasico", "dream-team"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 90],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], lesiones: ["tobillos"] },
    resumen: "La Nike Air Flight Huarache de 1992 revolucionó el concepto de ajuste. El sistema Huarache — un interior de neopreno que abraza el pie como un calcetín — era una tecnología completamente nueva que Nike aplicaría durante décadas. Scottie Pippen y Grant Hill la hicieron famosa. Más ligera que las Air Jordan de su época, con Air en talón y el sistema de fit más avanzado de 1992.",
    pros: [
      "Sistema Huarache: el mejor ajuste de su época — concepto vigente hoy",
      "Más ligera y transpirable que las Jordan de 1992",
      "Air sole: amortiguación real en talón",
      "Adelantada a su tiempo — el inner bootie que todos copiarían después",
    ],
    contras: [
      "Air mínimo — solo en talón, nada en antepié",
      "Soporte lateral limitado para un low-cut",
      "El neopreno interior puede degradarse en retroes viejos",
      "Menos icónica que las Jordan de su misma época",
    ],
    veredicto: "Rendimiento correcto para 1992 — genuinamente buena para su año. El sistema Huarache era revolucionario. La llevaron el Dream Team y los mejores aleros de la era. Para los que buscan algo diferente a Jordan en los 90s.",
    imagen_principal: "/shoes/nike-air-flight-huarache.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    precio_msrp_eur: 130,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0CW5V4GFZ?tag=canchazapa-21", precio_actual: 213.57, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-08-29" },
    ],
  },

  // R-39. NIKE AIR MAX CB 34 (1994) — Charles Barkley
  {
    id: "nike-air-max-cb-34",
    slug: "nike-air-max-cb-34",
    es_retro: true,
    marca: "Nike",
    modelo: "Air Max CB 34",
    año_lanzamiento: 1994,
    genero: "unisex",
    signature_player: "Charles Barkley",
    tecnologia_clave: ["Air Max heel unit", "Alta caña", "Cuero premium", "Herringbone outsole"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 470,
    altura: "high",
    horma: "ancha",
    drop_mm: 12,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 7,
      amortiguacion: 7,
      respuesta: 4,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 3,
      durabilidad_outdoor: 6,
      ventilacion: 3,
    },
    categoria_principal: "cushion-focused",
    tags: ["retro", "nike", "charles-barkley", "air-max", "icono", "1994", "pivot", "clasico"],
    ideal_para: {
      posiciones: ["ala-pivot", "pivot"],
      peso_jugador_kg: [90, 130],
      estilos: ["potente", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo", "tirador"] },
    resumen: "La Nike Air Max CB 34 fue diseñada para Charles Barkley, el ala-pívot más explosivo de los 90. Air Max en talón con la unidad más grande disponible en 1994, alta caña con soporte masivo, horma ancha para el pie de Barkley. Pesada como un ladrillo, pero con el mejor cushion disponible ese año para jugadores grandes. El número 34 es el dorsal de Barkley.",
    pros: [
      "Air Max: la mejor amortiguación para pívots en 1994",
      "Alta caña con soporte lateral excepcional para su época",
      "Horma ancha — ideal para pies anchos que no encajan en Nike modernas",
      "Diseño de Barkley que transmite potencia y presencia",
    ],
    contras: [
      "Entre las más pesadas del catálogo retro — no apta para guards",
      "Sin respuesta ni reactividad — cushion de absorción, no de devolución",
      "Cero transpirabilidad en cuero completo",
      "Muy difícil de encontrar en tallas europeas a buen precio",
    ],
    veredicto: "Notable para pívots de 1994 — el mejor cushion del año para jugadores grandes. Floja para cualquier otra posición — demasiado pesada y sin respuesta. La zapatilla de Barkley captura su estilo de juego: potencia brutal sobre elegancia técnica.",
    imagen_principal: "/shoes/nike-air-max-cb-34.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    oculto: true,
    precio_msrp_eur: 150,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=nike+air+max+cb+34+barkley&tag=canchazapa-21", precio_actual: 155, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-06" },
    ],
  },

  // R-40. NIKE AIR PIPPEN 1 (1997) — Scottie Pippen
  {
    id: "nike-air-pippen",
    slug: "nike-air-pippen",
    es_retro: true,
    marca: "Nike",
    modelo: "Air Pippen 1",
    año_lanzamiento: 1997,
    genero: "unisex",
    signature_player: "Scottie Pippen",
    tecnologia_clave: ["Full-length Max Air", "Upper sintético/cuero", "Mid-top", "Herringbone outsole"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 400,
    altura: "mid",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 7,
      amortiguacion: 6,
      respuesta: 6,
      soporte_lateral: 6,
      estabilidad: 6,
      peso_score: 6,
      durabilidad_outdoor: 5,
      ventilacion: 5,
    },
    categoria_principal: "balanced",
    tags: ["retro", "nike", "scottie-pippen", "bulls", "1997", "clasico", "signature"],
    ideal_para: {
      posiciones: ["escolta", "alero"],
      peso_jugador_kg: [70, 100],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: { posiciones: ["pivot"], lesiones: ["tobillos"] },
    resumen: "Scottie Pippen fue el segundo mejor jugador del mundo durante los 90 y nunca tuvo el reconocimiento que merecía. Su signature Nike de 1997 refleja eso: técnicamente sólida, bien equilibrada, sin el hype exagerado de Jordan. Mid-top, Air de longitud completa, upper mixto sintético-cuero. La zapatilla de alero perfecta para 1997 — versátil, estable, funcional.",
    pros: [
      "La signature de Scottie Pippen — seis campeonatos con Jordan, merecida",
      "Equilibrio real entre cushion, soporte y peso para un alero",
      "Mid-top: el compromiso perfecto entre movilidad y soporte",
      "Air de longitud completa sólido para 1997",
    ],
    contras: [
      "Eclipsada por Air Jordan siempre — difícil encontrar en tiendas europeas",
      "Upper sintético envejecido comparado con cuero",
      "Menos icónica visualmente que las Jordan o Penny de su época",
      "Retroes escasos — principalmente mercado americano y resale",
    ],
    veredicto: "Rendimiento correcto — la zapatilla de alero más equilibrada de 1997. Pippen era el jugador más completo de su generación y su signature lo refleja. Para fans de los Bulls de los 90 o de Scottie Pippen, es una pieza obligatoria.",
    imagen_principal: "/shoes/nike-air-pippen.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    oculto: true,
    precio_msrp_eur: 140,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=nike+air+pippen+scottie&tag=canchazapa-21", precio_actual: 145, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-11" },
    ],
  },

  // R-41. FILA GRANT HILL 1 (1995)
  {
    id: "fila-grant-hill-1",
    slug: "fila-grant-hill-1",
    es_retro: true,
    marca: "FILA",
    modelo: "Grant Hill 1",
    año_lanzamiento: 1995,
    genero: "unisex",
    signature_player: "Grant Hill",
    tecnologia_clave: ["FILA foam midsole", "Upper cuero premium", "Alta caña", "Herringbone outsole"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 420,
    altura: "high",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 7,
      amortiguacion: 6,
      respuesta: 6,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 5,
      durabilidad_outdoor: 6,
      ventilacion: 5,
    },
    categoria_principal: "balanced",
    tags: ["retro", "fila", "grant-hill", "icono", "1995", "clasico", "signature", "90s"],
    ideal_para: {
      posiciones: ["escolta", "alero"],
      peso_jugador_kg: [70, 100],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: { posiciones: ["pivot"], lesiones: ["tobillos"] },
    resumen: "La FILA Grant Hill 1 de 1995 es una de las zapatillas más icónicas de los 90 y de las más infravaloradas históricamente. Grant Hill era el único jugador que amenazaba el dominio cultural de Jordan — elegante, completo, con un juego casi perfecto. Su primera signature con FILA fue un bombazo: cuero premium, alta caña, soporte excepcional. En 1995 fue la zapatilla más vendida de la NBA, por delante de Air Jordan.",
    pros: [
      "La zapatilla más vendida de la NBA en 1995 — por delante de Air Jordan",
      "Cuero premium de primera calidad — construcción excepcional",
      "Soporte lateral y de tobillo entre los mejores de su generación",
      "Grant Hill: el jugador más completo de los 90 antes de sus lesiones",
    ],
    contras: [
      "FILA desapareció del baloncesto — retroes escasos y caros",
      "Foam básico — no hay Air ni Boost ni Shox",
      "Muy pesada para estándares actuales",
      "La historia de lesiones de Hill eclipsó el legado de la zapatilla",
    ],
    veredicto: "Buen rendimiento para 1995 — entre las mejores de su año en soporte y construcción. Culturalmente, es una de las grandes zapatillas de los 90 que la historia olvidó injustamente. Para cualquier fan del baloncesto de esa era, es imprescindible.",
    imagen_principal: "/shoes/fila-grant-hill-1.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    oculto: true,
    precio_msrp_eur: 130,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0BGJPSMJY?tag=canchazapa-21", precio_actual: 139.95, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: es la Grant Hill 1 x Trailpacer de mujer, un híbrido distinto
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=fila+grant+hill+1+1995&tag=canchazapa-21", precio_actual: 130, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-11-03" },
    ],
  },

  // R-42. REEBOK KAMIKAZE I (1994) — Shawn Kemp
  {
    id: "reebok-kamikaze-1",
    slug: "reebok-kamikaze-1",
    es_retro: true,
    marca: "Reebok",
    modelo: "Kamikaze I",
    año_lanzamiento: 1994,
    genero: "unisex",
    signature_player: "Shawn Kemp",
    tecnologia_clave: ["Hexalite cushion", "Upper cuero", "Alta caña", "Herringbone outsole"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 440,
    altura: "high",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 7,
      amortiguacion: 7,
      respuesta: 6,
      soporte_lateral: 6,
      estabilidad: 6,
      peso_score: 4,
      durabilidad_outdoor: 6,
      ventilacion: 3,
    },
    categoria_principal: "cushion-focused",
    tags: ["retro", "reebok", "shawn-kemp", "icono", "1994", "clasico", "signature", "sonics", "dunks"],
    ideal_para: {
      posiciones: ["ala-pivot", "pivot", "alero"],
      peso_jugador_kg: [80, 120],
      estilos: ["potente", "explosivo"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["tirador"] },
    resumen: "La Reebok Kamikaze I de 1994 es la zapatilla de uno de los dunkers más espectaculares de la historia. Shawn Kemp hacía volar el pabellón en Seattle y la Kamikaze reflejaba eso — alta caña, soporte masivo, Hexalite en talón. El colorway original Sonics (verde/dorado/azul) es uno de los más reconocibles de los 90. Una zapatilla para jugadores grandes que necesitan cushion y no quieren ceder en soporte.",
    pros: [
      "La zapatilla de Shawn Kemp — uno de los 5 mejores dunkers de la historia",
      "Hexalite: amortiguación ligera y efectiva de Reebok para pívots",
      "Alta caña con soporte lateral excepcional para juego interior",
      "Colorways icónicos — especialmente el original Sonics verde/dorado",
    ],
    contras: [
      "Muy pesada para estándares modernos (440g+)",
      "Hexalite envejece peor que Air o Boost — se comprime con el tiempo",
      "Reebok tiene menos presencia en España — difícil de encontrar",
      "Retroes menos frecuentes que Reebok Question o Answer",
    ],
    veredicto: "Rendimiento correcto para pívots de 1994 — soporte y cushion sólidos. Shawn Kemp era la fuerza bruta del baloncesto de los 90 y la Kamikaze I lo refleja perfectamente. Para fans de los Sonics o del juego interior explosivo, es una pieza imprescindible.",
    imagen_principal: "/shoes/reebok-kamikaze-1.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    oculto: true,
    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "reebok_es", url: "https://www.reebok.eu/es-es/search?q=kamikaze", precio_actual: 120, disponible: false, tiene_afiliado: false, ultima_verificacion: "2026-09-11" },
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B01FUHB0VU?tag=canchazapa-21", precio_actual: 186.06, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-08-06" }, // w17 18-sep: es la Kamikaze II Mid, otra generacion
    ],
  },

  // R-43. CONVERSE PRO LEATHER (1976)
  {
    id: "converse-pro-leather",
    slug: "converse-pro-leather",
    es_retro: true,
    marca: "Converse",
    modelo: "Pro Leather",
    año_lanzamiento: 1976,
    genero: "unisex",
    signature_player: undefined,
    tecnologia_clave: ["Cuero full-grain", "Alta caña", "Suela vulcanizada", "Inner foam básico"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 400,
    altura: "high",
    horma: "normal",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 4,
      amortiguacion: 3,
      respuesta: 2,
      soporte_lateral: 4,
      estabilidad: 4,
      peso_score: 6,
      durabilidad_outdoor: 5,
      ventilacion: 3,
    },
    categoria_principal: "balanced",
    tags: ["retro", "converse", "dr-j", "magic-johnson", "larry-bird", "1976", "clasico", "nba-clasico", "cuero"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [55, 90],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { lesiones: ["rodillas", "tobillos", "fascia"], posiciones: ["pivot"] },
    resumen: "La Converse Pro Leather de 1976 fue la zapatilla que llevaron Dr. J, Magic Johnson y Larry Bird — la generación que salvó la NBA antes de Jordan. Primera Converse en cuero en vez de lona, con una construcción considerablemente mejor que el Chuck Taylor de la época. Magic y Bird la llevaron en la famosa final universitaria de 1979 que los convirtió en leyenda. Luego la adoptaron en la NBA y el resto es historia.",
    pros: [
      "La zapatilla de Magic Johnson, Larry Bird y Julius Erving — leyenda pura",
      "Primera Converse en cuero — salto cualitativo enorme sobre la lona",
      "Construcción sólida que dura décadas",
      "Disponible en retroes periódicos — más accesible que otros clásicos",
    ],
    contras: [
      "Tecnología de 1976 — sin amortiguación real, solo foam básico",
      "Pesada para ser un high-top de cuero sin tecnología moderna",
      "Cero transpirabilidad",
      "No apta para jugar en serio — solo lifestyle y colección",
    ],
    veredicto: "Rendimiento muy bajo para 2026 — tecnología de los 70s sin cushion ni soporte biomecánico. Su valor es histórico: la zapatilla de la generación pre-Jordan que definió el baloncesto moderno. Magic, Bird y Dr. J la convirtieron en una pieza de museo.",
    imagen_principal: "/shoes/converse-pro-leather.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    oculto: true,
    precio_msrp_eur: 90,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=converse+pro+leather+hi&tag=canchazapa-21", precio_actual: 85, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-11-03" },
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0DBRCL6HL?tag=canchazapa-21", precio_actual: 0, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-18" }, // w17 18-sep: es la Pro Blaze Strap, otro producto, y ademas sin stock
    ],
  },

  // R-44. PUMA SKY LX (1973) — Walt Frazier
  {
    id: "puma-sky-lx",
    slug: "puma-sky-lx",
    es_retro: true,
    marca: "Puma",
    modelo: "Sky LX",
    año_lanzamiento: 1973,
    genero: "unisex",
    signature_player: "Walt Frazier",
    tecnologia_clave: ["Suede/cuero", "Alta caña", "Suela de goma básica"],
    predecesor_id: "puma-clyde",
    sucesor_id: null,
    peso_real_g: 380,
    altura: "high",
    horma: "normal",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 5,
      amortiguacion: 2,
      respuesta: 2,
      soporte_lateral: 4,
      estabilidad: 5,
      peso_score: 7,
      durabilidad_outdoor: 4,
      ventilacion: 4,
    },
    categoria_principal: "balanced",
    tags: ["retro", "puma", "walt-frazier", "clyde", "icono", "1973", "clasico", "nba-clasico", "suede", "knicks"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 90],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { lesiones: ["rodillas", "tobillos", "fascia"], posiciones: ["pivot", "ala-pivot"], estilos: ["potente", "explosivo"] },
    resumen: "La Puma Sky LX de 1973 es la versión high-top de la Clyde, diseñada para Walt Frazier pero con caña alta para dar más soporte en cancha. Suede premium, goma básica, zero amortiguación moderna — pero con una elegancia atemporal que ninguna zapatilla de baloncesto actual iguala. Frazier era conocido como 'Clyde' por su estilo impecable dentro y fuera de la cancha, y la Sky LX captura eso.",
    pros: [
      "La Clyde high-top — la versión de cancha de la más elegante de los 70s",
      "Suede Puma de primera calidad — envejecimiento excelente",
      "Alta caña con soporte pasivo real, mejor que la Clyde low",
      "Walt Frazier: el base más elegante de la historia de la NBA",
    ],
    contras: [
      "Tecnología de 1973 — goma plana sin amortiguación de ningún tipo",
      "Suede manchable — requiere mantenimiento constante",
      "Muy difícil de encontrar en España",
      "No apta para jugar — solo lifestyle y colección",
    ],
    veredicto: "Rendimiento muy bajo — tecnología de principios de los 70 sin cushion real. Pero en elegancia pura, ninguna zapatilla de baloncesto de la historia la supera. La Sky LX de Walt Frazier es un artefacto de la era más estilosa de la NBA.",
    imagen_principal: "/shoes/puma-sky-lx.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-27",
    oculto: true,
    precio_msrp_eur: 85,
    links_compra: [
      { tienda: "puma_es", url: "https://eu.puma.com/es/es/search?q=sky+lx", precio_actual: 85, disponible: false, tiene_afiliado: false, ultima_verificacion: "2026-09-06" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=puma+sky+lx+frazier&tag=canchazapa-21", precio_actual: 80, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-09" },
    ],
  },

  // R-45. NIKE AIR ZOOM FLIGHT 95 (1995) — Jason Kidd
  {
    id: "nike-air-zoom-flight-95",
    slug: "nike-air-zoom-flight-95",
    es_retro: true,
    marca: "Nike",
    modelo: "Air Zoom Flight 95",
    año_lanzamiento: 1995,
    genero: "unisex",
    signature_player: "Jason Kidd",
    tecnologia_clave: ["Zoom Air talón", "Upper sintético", "Mid-top", "Herringbone outsole"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 420,
    altura: "mid",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 7, amortiguacion: 7, respuesta: 7, soporte_lateral: 7,
      estabilidad: 7, peso_score: 5, durabilidad_outdoor: 5, ventilacion: 5,
    },
    categoria_principal: "balanced",
    tags: ["retro", "nike", "jason-kidd", "zoom-air", "1995", "guards", "clasico", "nba-clasico"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 90],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: { lesiones: ["rodillas"], posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "La Nike Air Zoom Flight 95 fue la zapatilla de Jason Kidd en su segunda temporada NBA. Zoom Air en el talón, mid-top, herringbone outsole clásico. Una de las zapatillas de guards de los 90 más técnicas y mejor diseñadas de Nike, con un perfil limpio que envejeció muy bien.",
    pros: [
      "Zoom Air en talón — uno de los primeros retros con tecnología de resorte real",
      "Herringbone outsole — tracción competitiva en interior limpio",
      "Diseño mid-top equilibrado — soporte sin exceso de peso",
      "Envejecimiento excelente — el diseño no ha datado",
    ],
    contras: [
      "Peso elevado para los estándares actuales — 420g",
      "Cushion modesto para el antepié — sin protección en zona de impacto de saltos",
      "Disponibilidad limitada en España",
      "Imagen inferior a Jordan/Kobe retros — menos valor de recolección",
    ],
    veredicto: "Buen rendimiento retro — una de las mejores relaciones calidad-precio del mercado retro de Nike. El Zoom Air del talón la diferencia de retros sin tecnología de cushion real. Para jugadores de guards que quieren algo distinto a los Air Jordan clásicos.",
    imagen_principal: "/shoes/nike-air-zoom-flight-95.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-28",
    precio_msrp_eur: 160, // tarifa europea (sneakerjagers, DM0523-001). Antes 130 sin fuente
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0C1GXMH9X?tag=canchazapa-21", precio_actual: 217.43, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
    ],
  },

  // R-46. ADIDAS EQT BASKETBALL 93 (1993)
  {
    id: "adidas-eqt-basketball",
    slug: "adidas-eqt-basketball",
    es_retro: true,
    marca: "Adidas",
    modelo: "EQT Basketball 93",
    año_lanzamiento: 1993,
    genero: "unisex",
    signature_player: undefined,
    tecnologia_clave: ["Torsion Bar", "Upper de cuero", "High-top", "Herringbone outsole"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 450,
    altura: "high",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 7, amortiguacion: 6, respuesta: 5, soporte_lateral: 7,
      estabilidad: 9, peso_score: 4, durabilidad_outdoor: 5, ventilacion: 4,
    },
    categoria_principal: "balanced",
    tags: ["retro", "adidas", "eqt", "torsion", "1993", "high-top", "clasico", "90s", "minimalismo"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 95],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { lesiones: ["rodillas"], posiciones: ["pivot"], estilos: ["explosivo"] },
    resumen: "La Adidas Equipment Basketball 93 es la síntesis del minimalismo funcional de los 90. EQT (Equipment) era la línea de Adidas para rendimiento puro sin exceso: sin logos grandes, sin colores llamativos. Solo funcionalidad. Torsion Bar en la entresuela para torsión controlada, cuero premium y la silueta más limpia del mercado en 1993.",
    pros: [
      "Diseño minimalista atemporal — el más limpio de todos los retros Adidas",
      "Torsion Bar — soporte de torsión pasivo real, aún efectivo",
      "Cuero de alta calidad — soporte lateral excelente en high-top",
      "Alta caña con soporte de tobillo real",
    ],
    contras: [
      "Peso alto — 450g para un jugador moderno es mucho",
      "Sin Boost ni espuma moderna — cushion básico de 1993",
      "Disponibilidad muy limitada en España",
      "No apta para outdoor — suela original no resiste el asfalto",
    ],
    veredicto: "Rendimiento retro correcto — el Torsion Bar y el cuero high-top hacen de la EQT Basketball una opción funcional para indoor casual. El diseño es el mejor argumento: minimalismo 90s que ningún modelo actual ha replicado. Para coleccionistas de Adidas retro, es una pieza imprescindible.",
    imagen_principal: "/shoes/adidas-eqt-basketball.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-28",
    oculto: true,
    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=adidas+eqt+basketball+93+retro&tag=canchazapa-21", precio_actual: 120, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-06" },
    ],
  },

  // R-47. REEBOK BLAST (1990)
  {
    id: "reebok-blast",
    slug: "reebok-blast",
    es_retro: true,
    marca: "Reebok",
    modelo: "Blast",
    año_lanzamiento: 1990,
    genero: "unisex",
    signature_player: undefined,
    tecnologia_clave: ["Hexalite cushion", "High-top", "Cuero premium", "Suela herringbone"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 460,
    altura: "mid", // s52 21-sep: RunRepeat (corte real) dice Top: Mid. Es retro, no entra al quiz, pero el dato estaba mal
    horma: "ancha",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 6, amortiguacion: 6, respuesta: 5, soporte_lateral: 7,
      estabilidad: 8, peso_score: 4, durabilidad_outdoor: 4, ventilacion: 4,
    },
    categoria_principal: "balanced",
    tags: ["retro", "reebok", "blast", "hexalite", "1990", "mid-top", "clasico", "90s", "big-shoe"],
    ideal_para: {
      posiciones: ["pivot", "ala-pivot"],
      peso_jugador_kg: [75, 115],
      estilos: ["potente", "equilibrado"],
    },
    no_recomendada_para: { lesiones: ["rodillas"], posiciones: ["base"], estilos: ["explosivo"] },
    resumen: "La Reebok Blast de 1990 es uno de los grandes clásicos olvidados de la era. Hexalite cushion (celdas hexagonales comprimibles) en el talón, cuero premium de alta caña, suela herringbone. La estética era característica de los 90 early: grande, cuadrada, con presencia. Hoy es una pieza de colección difícil de encontrar.",
    pros: [
      "Hexalite cushion — tecnología de amortiguación real para 1990",
      "Cuero de primera y corte mid: buena sujeción de tobillo",
      "Horma ancha — cómoda para pies anchos",
      "Estética 90s early sin igual — uno de los diseños más auténticos de la era",
    ],
    contras: [
      "Peso elevado — 460g para estándares modernos",
      "Disponibilidad muy limitada — difícil de encontrar en talla y buen estado",
      "Sin amortiguación de antepié — solo talón",
      "Precio alto en mercado secundario para una marca sin la caché de Jordan o Kobe",
    ],
    veredicto: "Rendimiento retro correcto — la Reebok Blast es para coleccionistas de la era pre-Iverson de Reebok. Funcional para indoor casual a pesar de la edad. Para jugadores que quieren el retro Reebok más auténtico posible más allá de la Question Mid.",
    imagen_principal: "/shoes/reebok-blast.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-28",
    oculto: true,
    precio_msrp_eur: 110,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=reebok+blast+retro+baloncesto&tag=canchazapa-21", precio_actual: 110, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-06" },
    ],
  },

  // R-48. NIKE HYPERDUNK 2008 — Kobe, Juegos Olímpicos Pekín
  {
    id: "nike-hyperdunk-2008",
    slug: "nike-hyperdunk-2008",
    es_retro: true,
    marca: "Nike",
    modelo: "Hyperdunk 2008",
    año_lanzamiento: 2008,
    genero: "unisex",
    signature_player: "Kobe Bryant",
    tecnologia_clave: ["Zoom Air antepié", "Flywire cables", "Mid-top", "Herringbone outsole"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 390,
    altura: "mid",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 8, amortiguacion: 7, respuesta: 8, soporte_lateral: 8,
      estabilidad: 8, peso_score: 6, durabilidad_outdoor: 5, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["retro", "nike", "kobe", "hyperdunk", "2008", "beijing", "olimpicos", "team-usa", "clasico"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 95],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { lesiones: [], posiciones: ["pivot"], estilos: ["potente"] },
    resumen: "La Nike Hyperdunk 2008 es la zapatilla con la que Team USA (y Kobe Bryant) ganó el oro olímpico en Pekín. Fue la primera zapatilla de baloncesto con tecnología Flywire (cables de alta tensión que reemplazaban el upper pesado), Zoom Air en el antepié y perfil mid-top ultraligero para su época. Una revolución técnica que definió el diseño de baloncesto hasta 2015.",
    pros: [
      "Zoom Air antepié — respuesta real y cushion equilibrado",
      "Flywire cables — soporte ligero, el primer upper de ingeniería de Nike",
      "Herringbone outsole — tracción muy buena en interior, aún competitiva",
      "El oro olímpico de Kobe y Team USA 2008 — narrativa inmejorable",
    ],
    contras: [
      "Upper sintético que puede sentirse rígido en los primeros usos",
      "Disponibilidad irregular en España — retro con reediciones no constantes",
      "Peso medio para estándares actuales",
      "Sin heel Zoom — el antepié está bien, el talón es foam básico",
    ],
    veredicto: "Muy buen rendimiento retro — la Hyperdunk 2008 es técnicamente la mejor de esta lista. El Zoom Air + Flywire aún compite con zapatillas modernas de gama media. Si buscas el retro más funcional de Nike de la era 2000-2010, esta es la elección clara.",
    imagen_principal: "/shoes/nike-hyperdunk-2008.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-28",
    oculto: true,
    precio_msrp_eur: 150,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=nike+hyperdunk+2008+retro&tag=canchazapa-21", precio_actual: 150, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-06" },
    ],
  },

  // R-49. CONVERSE LARRY JOHNSON ALL STAR (1993) — Charlotte Hornets
  {
    id: "converse-larry-johnson",
    slug: "converse-larry-johnson",
    es_retro: true,
    marca: "Converse",
    modelo: "Aero Jam",
    año_lanzamiento: 1993,
    genero: "unisex",
    signature_player: "Larry Johnson",
    tecnologia_clave: ["REACT Juice (cámaras líquidas en talón y tobillo, solo en el original de 1993)", "High-top", "Cuero", "Suela herringbone"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 470,
    altura: "high",
    horma: "ancha",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 7, amortiguacion: 6, respuesta: 5, soporte_lateral: 7,
      estabilidad: 8, peso_score: 3, durabilidad_outdoor: 5, ventilacion: 4,
    },
    categoria_principal: "balanced",
    tags: ["retro", "converse", "larry-johnson", "hornets", "1993", "high-top", "clasico", "nba-clasico", "all-star"],
    ideal_para: {
      posiciones: ["ala-pivot", "alero", "pivot"],
      peso_jugador_kg: [80, 120],
      estilos: ["potente", "equilibrado"],
    },
    no_recomendada_para: { lesiones: ["rodillas"], posiciones: ["base"], estilos: ["explosivo"] },
    resumen: "La Converse Aero Jam de 1993, la signature de Larry Johnson (la de los anuncios de la Grandmama), pertenece a la era dorada de los Charlotte Hornets — el equipo más popular del early 90s con Alonzo Mourning y Larry Johnson. La zapatilla tiene el DNA Converse All Star pero en versión performance: cuero high-top grueso, suela herringbone, horma ancha. Johnson era el ala-pívot más espectacular de la era.",
    pros: [
      "Charlotte Hornets early 90s — una de las estéticas más queridas de la NBA",
      "Cuero high-top con soporte lateral real para jugadores físicos",
      "Horma ancha — cómoda para pies anchos",
      "Herringbone suela — tracción funcional en interior limpio",
    ],
    contras: [
      "Peso elevado — 470g, de las más pesadas de la lista",
      "Cushion básico de 1993 — no apta para impactos intensos",
      "Disponibilidad muy escasa — difícil encontrar en España y en buen estado",
      "Narrativa inferior a Jordan/Kobe en valor de colección",
    ],
    veredicto: "Rendimiento retro correcto — funcional para indoor casual en jugadores físicos gracias al cuero high-top y la suela herringbone. El valor real es cultural: los Hornets de Larry Johnson y Alonzo Mourning son nostalgia pura. Para coleccionistas del early 90s NBA.",
    imagen_principal: "/shoes/converse-larry-johnson.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-05-28",
    oculto: true,
    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=converse+aero+jam&tag=canchazapa-21", precio_actual: 120, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-06" },
    ],
  },

  // R-50. FILA GRANT HILL 2 (1996) — la sucesora de la zapa más vendida del 95
  {
    id: "fila-grant-hill-2",
    slug: "fila-grant-hill-2",
    es_retro: true,
    marca: "FILA",
    modelo: "Grant Hill 2",
    año_lanzamiento: 1996,
    genero: "unisex",
    signature_player: "Grant Hill",
    tecnologia_clave: ["FILA foam midsole", "Upper mesh+cuero", "Mid-top", "Herringbone outsole"],
    predecesor_id: "fila-grant-hill-1",
    sucesor_id: null,
    peso_real_g: 400,
    altura: "mid",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh+leather",
    puntuaciones: {
      traccion: 7,
      amortiguacion: 6,
      respuesta: 6,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 6,
      durabilidad_outdoor: 6,
      ventilacion: 6,
    },
    categoria_principal: "balanced",
    tags: ["retro", "fila", "grant-hill", "1996", "clasico", "signature", "90s"],
    ideal_para: {
      posiciones: ["escolta", "alero"],
      peso_jugador_kg: [70, 100],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: { posiciones: ["pivot"] },
    resumen: "La FILA Grant Hill 2 de 1996 es la continuación natural del fenómeno comercial que fue la GH1. FILA aligeró la construcción (mesh+cuero en lugar de cuero macizo), bajó la caña a mid-top y mantuvo la suela herringbone. Salió cuando Grant Hill era el rostro joven de la NBA — un All-Star elegante y completo que muchos veían como heredero de Jordan. Más respirable y versátil que la GH1, aunque perdió algo de la presencia high-top icónica.",
    pros: [
      "Mesh+cuero — más ligera y respirable que la GH1",
      "Mid-top con buen soporte sin la torpeza de la high-top",
      "Diseño limpio en blanco/navy/rojo — colorway icónica de Pistons",
      "Mucho más accesible que la GH1 en mercado retro",
    ],
    contras: [
      "FILA discontinuó el baloncesto — disponibilidad inestable",
      "Foam básico del 96 — sin Air, sin Boost",
      "Eclipsada culturalmente por la GH1 (la del 95 vendió más)",
      "Lesiones de Hill cortaron la saga antes de tiempo",
    ],
    veredicto: "Buen rendimiento retro — una mid-top sólida y razonablemente ligera para ser de 1996. Para fans del Grant Hill prime, es la opción más usable día a día que la GH1, sin perder el ADN FILA de los 90.",
    imagen_principal: "/shoes/fila-grant-hill-2.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-08",
    precio_msrp_eur: 110,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0CZHDWB7B?tag=canchazapa-21", precio_actual: 137.16, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
    ],
  },

  // R-51. FILA MB (1996) — Jamal Mashburn signature
  {
    id: "fila-mb",
    slug: "fila-mb",
    es_retro: true,
    marca: "FILA",
    modelo: "MB",
    año_lanzamiento: 1996,
    genero: "unisex",
    signature_player: "Jamal Mashburn",
    tecnologia_clave: ["FILA foam midsole", "Upper cuero+sintético", "Mid-top", "Diseño geométrico"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 425,
    altura: "mid",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "leather",
    puntuaciones: {
      traccion: 7,
      amortiguacion: 6,
      respuesta: 6,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 5,
      durabilidad_outdoor: 6,
      ventilacion: 5,
    },
    categoria_principal: "balanced",
    tags: ["retro", "fila", "mashburn", "1996", "clasico", "signature", "90s", "underrated"],
    ideal_para: {
      posiciones: ["alero", "ala-pivot"],
      peso_jugador_kg: [80, 110],
      estilos: ["potente", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen: "La FILA MB es la signature de Jamal Mashburn, el alero scorer de los Dallas Mavericks que en 1996 estaba en su pico (24.1 ppg). FILA, en pleno boom Grant Hill, le dio a Mashburn una zapa propia con diseño geométrico agresivo, cuero premium y mid-top. Nunca tuvo el éxito comercial de las GH, pero es de las grandes joyas escondidas del catálogo FILA 90s — culto absoluto entre coleccionistas.",
    pros: [
      "Diseño geométrico único — una de las estéticas más reconocibles del 96",
      "Cuero premium — construcción robusta típica de FILA de la era",
      "Mid-top con soporte para jugadores físicos",
      "Joya de culto — narrativa Mashburn + Mavs es nicho pero adorada",
    ],
    contras: [
      "FILA discontinuó el baloncesto — retros caros y escasos",
      "Pesada (425g) y rígida los primeros usos",
      "Foam básico — cushion limitado vs Air/Hexalite de la competencia",
      "Mashburn nunca llegó a la fama de Hill o Jordan",
    ],
    veredicto: "Rendimiento retro correcto — funcional para alero potente en pista cubierta limpia. El valor real es de coleccionismo y nostalgia FILA 90s: si te gustaba la GH pero quieres algo menos obvio, la MB es la elección.",
    imagen_principal: "/shoes/fila-mb.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-08",
    precio_msrp_eur: 110,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0BCXJ5X33?tag=canchazapa-21", precio_actual: 133.91, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // NIKE KOBE 9 ELITE LOW PROTRO — Re-edición Protro 2024
  // ─────────────────────────────────────────────────────────────────
  {
    id: "nike-kobe-9-elite-low-protro",
    slug: "nike-kobe-9-elite-low-protro",
    marca: "Nike",
    modelo: "Kobe 9 Elite Low Protro",
    generacion: 9,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Kobe Bryant",
    tecnologia_clave: ["Flyknit upper", "Zoom Air heel", "Cushlon midsole"],
    predecesor_id: null,
    peso_real_g: 380,
    altura: "low",
    horma: "estrecha",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "knit",
    puntuaciones: {
      traccion: 10, amortiguacion: 10, respuesta: 10,
      soporte_lateral: 10, estabilidad: 9, peso_score: 7,
      durabilidad_outdoor: 4, ventilacion: 9,
    },
    categoria_principal: "responsive",
    tags: ["signature", "retro-protro", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 95],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"] },
    resumen:
      "Re-edición Protro de la legendaria Kobe 9 Elite Low. Flyknit upper, Zoom Air en talón + Cushlon. HG le da 8.6 global con tracción 9.3 y soporte 8.8. Conserva el ADN Kobe (low court feel, lockdown excepcional) con tecnología actualizada. Solo indoor — outdoor durabilidad muy pobre (HG 8%).",
    pros: [
      "Tracción excepcional (HG 9.3/10)",
      "Soporte lateral premium para una low-top",
      "Flyknit conforming a pie, lockdown sólido",
      "Court feel directo, ideal para guards técnicos",
    ],
    contras: [
      "Outdoor casi nulo (HG 8% — solo indoor)",
      "Cushion limitado para jugadores pesados",
      "Precio alto cuando se encuentra",
    ],
    veredicto:
      "Para puristas Kobe y guards técnicos que juegan exclusivamente indoor. Si te apasiona el legado Kobe y quieres una Low Protro moderna, es candidata clara.",
    imagen_principal: "/shoes/nike-kobe-9-elite-low-protro.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/nike-kobe-9-elite-low-protro/" },
    ],
    ultima_actualizacion: "2026-06-02",
    precio_msrp_eur: 190,
    links_compra: [
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/nike/kobe-9-elite-low-em-protro-light-silver-steam-summit-white", precio_actual: 179.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" }, // s52 21-sep: JSON-LD "Kobe 9 Elite Low Em Protro", SKU IH1401-003 (= Kobe 9 Elite Low Protro), InStock, 12 tallas
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0GFJSL965?tag=canchazapa-21", precio_actual: 243.55, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-08-06" }, // w17 18-sep: es la Kobe 9 Low EM Protro, no la Elite Low
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-nike-kobe-9-elite-low-em-proto-university-red.html", precio_actual: 179.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-19" }, // 2026-10-19: IH1401 600 (Elite Low Protro, EM = nomenclatura), 7 tallas, verificado 19-oct
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // UNDER ARMOUR EMBIID 1 — Signature debut Joel Embiid (Pívot)
  // ─────────────────────────────────────────────────────────────────
  {
    id: "ua-embiid-1",
    slug: "ua-embiid-1",
    marca: "Under Armour",
    modelo: "Embiid 1",
    generacion: 1,
    año_lanzamiento: 2020,
    genero: "unisex",
    signature_player: "Joel Embiid",
    tecnologia_clave: ["Full-length Micro G midsole", "HOVR heel puck", "TPU heel counter"],
    predecesor_id: null,
    peso_real_g: 410,
    altura: "mid",
    horma: "ancha",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 8, amortiguacion: 9, respuesta: 7,
      soporte_lateral: 8, estabilidad: 8, peso_score: 6,
      durabilidad_outdoor: 6, ventilacion: 8,
    },
    categoria_principal: "cushion-focused",
    tags: ["signature", "horma-ancha", "soporte-tobillo"],
    ideal_para: {
      posiciones: ["pivot", "ala-pivot", "alero"],
      peso_jugador_kg: [85, 130],
      estilos: ["potente", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen:
      "Debut signature de Joel Embiid con UA. Pensada para jugadores grandes: amortiguación Micro G + puck HOVR en el talón para impactos pesados, horma ancha y soporte mid-top. HG le da 8.1 global con cushion 8.6. 410g de peso refleja su construcción robusta para pívots.",
    pros: [
      "Cushion Micro G + HOVR en el talón excelente para impactos pesados (HG 8.6)",
      "Soporte y estabilidad ideales para pívots",
      "Horma ancha cómoda para pies grandes",
      "Build quality premium, durable",
    ],
    contras: [
      "Pesada (410g) — no apta para guards/aleros rápidos",
      "Respuesta limitada por el peso",
      "Tracción correcta pero no excepcional (HG 7.8)",
    ],
    veredicto:
      "Si juegas de pívot/ala-pívot y necesitas máxima protección de impactos con horma ancha, la Embiid 1 es una de las opciones más sólidas del mercado. Para jugadores que prefieren peso a ligereza.",
    imagen_principal: "/shoes/ua-embiid-1.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/under-armour-embiid-1/" },
    ],
    ultima_actualizacion: "2026-06-02",
    oculto: true,
    precio_msrp_eur: 160,
    links_compra: [
      { tienda: "joom", url: "https://www.joom.com/es/products/68c7f7aca04d000170748283?variant_id=68c7f7aca04d009070748287", precio_actual: 81, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-06-02" },
      { tienda: "ua_es", url: "https://www.underarmour.es/es-es/search?q=embiid+1", precio_actual: 160, disponible: false, tiene_afiliado: false, ultima_verificacion: "2026-09-11" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=under+armour+embiid+1&tag=canchazapa-21", precio_actual: 160, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-02" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // NEW BALANCE KAWHI 4 — Última gen signature Kawhi Leonard
  // ─────────────────────────────────────────────────────────────────
  {
    id: "nb-kawhi-4",
    slug: "nb-kawhi-4",
    marca: "New Balance",
    modelo: "Kawhi 4",
    generacion: 4,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Kawhi Leonard",
    tecnologia_clave: ["FuelCell", "TPU midfoot shank", "Engineered mesh"],
    predecesor_id: "nb-kawhi-2",
    peso_real_g: 405,
    altura: "low",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 10, amortiguacion: 10, respuesta: 10,
      soporte_lateral: 9, estabilidad: 9, peso_score: 6,
      durabilidad_outdoor: 4, ventilacion: 9,
    },
    categoria_principal: "balanced",
    tags: ["signature", "tope-de-gama", "moderna"],
    ideal_para: {
      posiciones: ["alero", "escolta", "ala-pivot"],
      peso_jugador_kg: [75, 105],
      estilos: ["equilibrado", "potente", "tirador"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen:
      "Cuarta signature de Kawhi con NB. HG le da 8.4 global con tracción 8.9 y cushion 8.8 (FuelCell potente). 400g, low-top, pensada para aleros/wings que priorizan cushion y soporte sobre ligereza. Outdoor durability pobre (HG 14% — solo indoor).",
    pros: [
      "Cushion FuelCell muy bueno (HG 8.8/10)",
      "Tracción muy fiable indoor (HG 8.9)",
      "Build quality premium NB",
      "Soporte sólido para aleros potentes",
    ],
    contras: [
      "Outdoor casi nulo (HG 14%)",
      "Pesa 400g — no para guards rápidos",
      "Disponibilidad limitada fuera de USA",
    ],
    veredicto:
      "Si te gusta Kawhi y juegas como él (wing potente, equilibrado, indoor): la Kawhi 4 es candidata seria. Para fans del estilo y cushion FuelCell.",
    imagen_principal: "/shoes/nb-kawhi-4.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/new-balance-kawhi-4/" },
    ],
    ultima_actualizacion: "2026-06-02",
    precio_msrp_eur: 150,
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-new-balance-kawhi-4-third-eye.html", precio_actual: 129.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-02" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=new+balance+kawhi+4+basketball&tag=canchazapa-21", precio_actual: 150, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-02" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // ADIDAS D.O.N. ISSUE 7 — Donovan Mitchell signature 2025
  // ─────────────────────────────────────────────────────────────────
  {
    id: "adidas-don-issue-7",
    slug: "adidas-don-issue-7",
    marca: "Adidas",
    modelo: "D.O.N. Issue 7",
    generacion: 7,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Donovan Mitchell",
    tecnologia_clave: ["Lightstrike (longitud completa)", "Lightstrike Pro (antepié)", "shank TPU con alas laterales", "nylon lace cables"],
    predecesor_id: null,
    sucesor_id: "adidas-don-issue-8",
    peso_real_g: 397,
    altura: "low",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9, amortiguacion: 9, respuesta: 8,
      soporte_lateral: 9, estabilidad: 9, peso_score: 6,
      durabilidad_outdoor: 2, ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["signature", "value", "tope-de-gama"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [70, 100],
      estilos: ["explosivo", "equilibrado", "potente"],
    },
    no_recomendada_para: { posiciones: ["pivot"] },
    resumen:
      "Séptima D.O.N. Issue de Donovan Mitchell. HG le da 8.7 global con tracción 9.2 y fit 8.8. Lightstrike con Lightstrike Pro en el antepié: cushion premium y tracción excepcional. Precio de salida contenido — value pick claro. Outdoor pobre (HG 7%) limita uso a indoor.",
    pros: [
      "Tracción excepcional (HG 9.2/10)",
      "Cushion Lightstrike Pro premium",
      "Fit clavado (HG 8.8) sin necesidad de break-in",
      "Soporte y estabilidad sobresalientes",
    ],
    contras: [
      "Outdoor casi nulo (HG 7%) — solo indoor",
      "Peso 400g — algo pesada",
      "Disponibilidad puede ser irregular",
    ],
    veredicto:
      "Una de las mejores compras del año en signature shoes. Si juegas indoor de base/escolta/alero y quieres tope de gama a precio razonable: la D.O.N. 7 es candidata firme. Para fans de Spida.",
    imagen_principal: "/shoes/adidas-don-issue-7.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/adidas-don-issue-7/" },
    ],
    ultima_actualizacion: "2026-06-02",
    precio_msrp_eur: 120, // 21-oct: «Precio original» en adidas.es
    links_compra: [
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fzapatillas-de-baloncesto-adulto-d-o-n-issue-7-ice-spida-blanco%2F373782%2Fm9010565", precio_actual: 72.49, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-24" }, // Decathlon 17-sep: redirige a la categoria (ficha retirada)
      { tienda: "adidas_es", url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Fd.o.n.-issue-7%2FJR9503.html", precio_actual: 74.4, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: AGOTADA en la página de adidas.es
      { tienda: "amazon_es", url: "https://www.amazon.es/adidas-N-Issue-JR9503-Talla/dp/B0GKLT9SNP?tag=canchazapa-21", precio_actual: 89, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-11-03" },
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-adidas-don-issue-7-all-star.html", precio_actual: 109.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-18" },
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fadidas-zapatilla-baloncesto-don-issue-7-veaz-jr9502-1001064477-p", precio_actual: 78.11, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: JR9502, 4 tallas
    ],
  },

  // ADIDAS D.O.N. ISSUE 7 GS — versión junior de la signature de Mitchell
  {
    id: "adidas-don-issue-7-gs",
    slug: "adidas-don-issue-7-gs",
    marca: "Adidas",
    modelo: "D.O.N. Issue 7 GS",
    generacion: 7,
    año_lanzamiento: 2025,
    genero: "gs",
    signature_player: "Donovan Mitchell",
    tecnologia_clave: ["Lightstrike (longitud completa)", "Lightstrike Pro (antepié)", "shank TPU con alas laterales", "nylon lace cables"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 300,
    altura: "low",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9, amortiguacion: 9, respuesta: 8,
      soporte_lateral: 9, estabilidad: 9, peso_score: 10,
      durabilidad_outdoor: 2, ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["signature", "junior"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [35, 65],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen:
      "Versión junior (Grade School) de la D.O.N. Issue 7 de Donovan Mitchell, con el mismo Lightstrike (y Lightstrike Pro en el antepié) y la misma suela del modelo adulto en tallaje niño. Una de las mejores relaciones rendimiento-precio del segmento junior: cushion premium y tracción de élite indoor.",
    pros: [
      "Mismo Lightstrike Pro premium que la adulta",
      "Suela con tracción de élite en pista",
      "Soporte y estabilidad sobresalientes",
      "Signature real a precio junior",
    ],
    contras: [
      "Durabilidad outdoor muy pobre (solo pista cubierta)",
      "Tallaje GS: hasta EU 40 aprox.",
      "Algo pesada para su categoría",
    ],
    veredicto:
      "Para el junior de perímetro que juega en pabellón y quiere cushion premium con tracción top: de lo mejor del segmento. Para exterior, se gasta rápido — busca otra cosa.",
    imagen_principal: "/shoes/adidas-don-issue-7.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-12",
    oculto: true, // 15-dic: agotada en Forum; FuikaOmar solo tiene 1 talla junior
    precio_msrp_eur: 90,
    links_compra: [
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fadidas-zapatilla-baloncesto-ninos-don-issue-7-azne-jq6836-1001075090-p", precio_actual: 70.19, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },
  // ADIDAS D.O.N. ISSUE 8 — sucesora de la 7 (alta: 21-oct-2026)
  {
    id: "adidas-don-issue-8",
    slug: "adidas-don-issue-8",
    marca: "Adidas",
    modelo: "D.O.N. Issue 8",
    generacion: 8,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Donovan Mitchell",
    tecnologia_clave: ["Lightstrike Pro en el antepié (desbloqueado, sin carcasa)", "Lightstrike Pro en el talón", "carcasa de EVA", "plantilla de Boost", "shank TPU del mediopié al antepié"],
    predecesor_id: "adidas-don-issue-7",
    sucesor_id: null,
    peso_real_g: 371, // RunRepeat, laboratorio (2-nov-2026)
    altura: "low",
    horma: "normal",
    drop_mm: 9, // sin dato oficial: heredado de la D.O.N. Issue 7
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9, amortiguacion: 10, respuesta: 9,
      soporte_lateral: 9, estabilidad: 9, peso_score: 7,
      durabilidad_outdoor: 2, ventilacion: 8,
    },
    categoria_principal: "cushion-focused",
    tags: ["trending", "signature", "value", "tope-de-gama"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [70, 100],
      estilos: ["explosivo", "equilibrado", "potente"],
    },
    no_recomendada_para: { posiciones: ["pivot"] },
    resumen:
      "Octava D.O.N. Issue de Donovan Mitchell. WearTesters le da un 9/10 y la ve candidata a mejor zapatilla del año: el Lightstrike Pro del antepié va desbloqueado, sin carcasa de EVA encima ni debajo, y la amortiguación es la mejor de la línea. Tracción de interior excelente; en exterior la goma blanda dura poco.",
    pros: [
      "Amortiguación sobresaliente: Lightstrike Pro desbloqueado en el antepié (WearTesters 9/10)",
      "Tracción de interior excelente, con dibujo en tela de araña multidireccional",
      "Mucho soporte: shank TPU, base plana y laterales de la entresuela elevados",
      "Plantilla de Boost, muy por encima de las habituales de adidas",
    ],
    contras: [
      "Nada apta para exterior: la goma es blanda y el dibujo se gasta rápido",
      "El acolchado del talón aprieta el tendón de Aquiles al principio",
      "La plantilla no tiene soporte de arco",
    ],
    veredicto:
      "La mejor D.O.N. hasta la fecha. Si juegas en interior de base, escolta o alero y quieres una amortiguación de gama alta sin pagar precio de gama alta, es de las compras más claras del momento. Talla habitual.",
    imagen_principal: "/shoes/adidas-don-issue-8.webp",
    imagenes: [],
    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/adidas-don-issue-8-review/" },
    ],
    ultima_actualizacion: "2026-10-21",
    precio_msrp_eur: 120, // precio en adidas.es
    links_compra: [
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fadidas-zapatilla-baloncesto-don-issue-8-nars-ki9287-1001102096-p", precio_actual: 77.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // KI9287, 11 tallas
      { tienda: "adidas_es", url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Fzapatilla-don-issue-8%2FKI9287.html", precio_actual: 120, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: 19 tallas en la página
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-adidas-don-issue-8-panama.html", precio_actual: 119.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // Panama, 5 tallas
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // NIKE LEBRON NXXT GENISUS — Signature secundario LeBron
  // ─────────────────────────────────────────────────────────────────
  {
    id: "nike-lebron-nxxt-genisus",
    slug: "nike-lebron-nxxt-genisus",
    marca: "Nike",
    modelo: "LeBron NXXT Genisus",
    generacion: 1,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "LeBron James",
    tecnologia_clave: ["Zoom Air unit solo en el antepié", "espuma densa tipo Phylon", "Rubber outsole"],
    predecesor_id: null,
    peso_real_g: 410,
    altura: "mid",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 8, amortiguacion: 8, respuesta: 7,
      soporte_lateral: 9, estabilidad: 8, peso_score: 6,
      durabilidad_outdoor: 5, ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["signature", "value", "soporte-tobillo"],
    ideal_para: {
      posiciones: ["alero", "ala-pivot", "escolta"],
      peso_jugador_kg: [80, 110],
      estilos: ["equilibrado", "potente", "explosivo"],
    },
    no_recomendada_para: { posiciones: ["base"] },
    resumen:
      "Línea secundaria LeBron (NXXT GEN se renombró a NXXT Genisus). HG le da 8.2 global con soporte 8.7. 410g, mid-top, ideal para forwards potentes. Outdoor durabilidad media (HG 50%). Es el value pick LeBron sin pagar lo de la 22.",
    pros: [
      "Soporte lateral premium para wing-forwards (HG 8.7)",
      "Cushion sólido: Zoom Air solo en el antepié + espuma densa",
      "Mucho más barata que LeBron 22",
      "Outdoor decente para jugadores recreacionales",
    ],
    contras: [
      "Pesa 410g (no para guards rápidos)",
      "Tracción correcta pero no excepcional (HG 7.9)",
      "Estética genérica vs LeBron 22 signature",
    ],
    veredicto:
      "Si te gusta LeBron pero no quieres pagar lo que cuesta la 22, la NXXT Genisus ofrece la mayor parte de la receta por bastante menos dinero. Para wings y forwards potentes.",
    imagen_principal: "/shoes/nike-lebron-nxxt-genisus.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/nike-lebron-nxxt-genisus/" },
    ],
    ultima_actualizacion: "2026-06-02",
    oculto: true, // 22-nov: 1 talla en su única afiliada (ECI), 3 o menos desde el 10-nov
    precio_msrp_eur: 125,
    links_compra: [
      { tienda: "joom", url: "https://www.joom.com/es/products/68c9ed62e0ccc2018213d7db?variant_id=68c9ed62e0ccc2358213d7de", precio_actual: 79, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-06-02" },
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0D9V6CTD1?tag=canchazapa-21", precio_actual: 90.51, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-02" }, // w17 18-sep: es la NXXT Gen AMPD, otro modelo
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA53976764-zapatillas-de-baloncesto-hombre-lbj-nxxt-genisus-nike%2F", precio_actual: 149.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-29" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // UNDER ARMOUR CURRY 10 — Saga Curry (entre 9 y 11)
  // ─────────────────────────────────────────────────────────────────
  {
    id: "ua-curry-10",
    slug: "ua-curry-10",
    marca: "Under Armour",
    modelo: "Curry 10",
    generacion: 10,
    año_lanzamiento: 2023,
    genero: "unisex",
    signature_player: "Stephen Curry",
    tecnologia_clave: ["UA FLOW", "Warp upper", "Extended shank"],
    predecesor_id: null,
    peso_real_g: 350,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "knit",
    puntuaciones: {
      traccion: 9, amortiguacion: 9, respuesta: 9,
      soporte_lateral: 9, estabilidad: 10, peso_score: 8,
      durabilidad_outdoor: 4, ventilacion: 9,
    },
    categoria_principal: "responsive",
    tags: ["signature", "tope-de-gama", "ligera", "tirador"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 90],
      estilos: ["tirador", "explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen:
      "Décima signature de Curry. HG le da 8.8 global con tracción 9.6 (¡casi perfecta!) y fit 8.8. UA FLOW: amortiguación y tracción integradas sin goma exterior. 350g, low-top, una de las mejores zapas para guards técnicos de los últimos años. Outdoor pobre (HG 7%) — solo indoor.",
    pros: [
      "Tracción excepcional UA FLOW (HG 9.6/10 — casi perfecta)",
      "Fit clavado (HG 8.8) sin break-in",
      "Soporte y estabilidad premium para low-top",
      "Reactividad inmediata para tiradores",
    ],
    contras: [
      "Outdoor muy pobre (HG 7% — solo indoor)",
      "Cushion limitada para jugadores pesados (>90kg)",
      "Disponibilidad irregular en España",
    ],
    veredicto:
      "Una de las mejores Curry de toda la saga (mejor que la 11 incluso según HG). Si juegas indoor de base/escolta y eres tirador, es candidata clara. Suele encontrarse con descuento.",
    imagen_principal: "/shoes/ua-curry-10.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/under-armour-curry-10/" },
    ],
    ultima_actualizacion: "2026-06-02",
    oculto: true,
    precio_msrp_eur: 160,
    links_compra: [
      { tienda: "joom", url: "https://www.joom.com/es/products/6952597cc263e701ec4f1b2d?variant_id=6952597cc263e7c3ec4f1b30", precio_actual: 81, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-06-02" },
      { tienda: "ua_es", url: "https://www.underarmour.es/es-es/search?q=curry+10", precio_actual: 160, disponible: false, tiene_afiliado: false, ultima_verificacion: "2026-09-11" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=under+armour+curry+10&tag=canchazapa-21", precio_actual: 160, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-02" },
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0D8382V11/?tag=canchazapa-21", precio_actual: 140.02, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-23" }, // 2026-09-23: Departamento Hombre. "Curry Flow 10 Team" es colorway (mismo modelo 3026624). OJO solo 1 talla (47). Verificado por w27
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // LI-NING WAY OF WADE ALL CITY 12 — Predecesora del 13
  // ─────────────────────────────────────────────────────────────────
  {
    id: "lining-wow-allcity-12",
    slug: "lining-wow-allcity-12",
    marca: "Li-Ning",
    modelo: "Way of Wade All City 12",
    generacion: 12,
    año_lanzamiento: 2023,
    genero: "unisex",
    signature_player: "Dwyane Wade",
    tecnologia_clave: ["BOOM foam de longitud completa", "Doble shank (dos placas) con jaula de plástico en el mediopié", "Suela TUFF RB"],
    predecesor_id: null,
    peso_real_g: 440,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9, amortiguacion: 9, respuesta: 9,
      soporte_lateral: 9, estabilidad: 8, peso_score: 4,
      durabilidad_outdoor: 8, ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["signature", "value-premium", "china-brand", "tope-de-gama"],
    ideal_para: {
      posiciones: ["alero", "ala-pivot", "escolta"],
      peso_jugador_kg: [75, 105],
      estilos: ["equilibrado", "explosivo", "potente"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["tirador"] },
    resumen:
      "Penúltima All City antes de la 13. HG la considera mejor incluso que algunas WoW flagship: 8.9 global con cushion 9.4 (¡casi perfecto!) y tracción 9.3. BOOM foam + doble shank por debajo del precio mid-tier. Pesa 440g (la más pesada de la línea), por eso no es para guards rápidos. Outdoor excelente (HG 83%) — apta para asfalto.",
    pros: [
      "Cushion BOOM excepcional (HG 9.4/10)",
      "Tracción premium (HG 9.3)",
      "Outdoor durability brutal para una zapa con foam premium (HG 83%)",
      "Sigue siendo barata por ser modelo de 2023",
    ],
    contras: [
      "440g — pesada para guards rápidos",
      "Disponibilidad limitada (importación)",
      "Estética polariza",
    ],
    veredicto:
      "Si juegas indoor/outdoor de alero o ala-pívot y quieres una zapa con cushion BOOM a precio razonable, la AC12 sigue siendo candidata seria en 2026. La 14 es mejor en ratings pero la 12 se sigue vendiendo más barata.",
    imagen_principal: "/shoes/lining-wow-allcity-12.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/li-ning-way-of-wade-all-city-12/" },
    ],
    ultima_actualizacion: "2026-06-02",
    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012505780207.html", precio_actual: 96.39, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: item muerto: «Esta página no existe»
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012505088993.html", precio_actual: 120.69, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: item muerto («Esta página no existe»)
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005013093597583.html", precio_actual: 89.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: POIZON, ABAU015-5, 89,99-197,69 según talla (casi todas 96,39), 18 tallas (antes item 1005006830773488 a 102,39)
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=way+of+wade+all+city+12&tag=canchazapa-21", precio_actual: 120, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-02" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // LI-NING WADE DLO 1 — Signature secundario Wade, BOOM + ligera
  // ─────────────────────────────────────────────────────────────────
  {
    id: "lining-wade-dlo-1",
    slug: "lining-wade-dlo-1",
    marca: "Li-Ning",
    modelo: "Wade DLo 1",
    generacion: 1,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "D'Angelo Russell",
    tecnologia_clave: ["BOOM foam de longitud completa con Light Foam Ultra en el talón", "Probar Loc TPU midfoot shank", "Suela Tough RB"],
    predecesor_id: null,
    sucesor_id: "lining-wade-dlo-2",
    peso_real_g: 360,
    altura: "low",
    horma: "estrecha",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9, amortiguacion: 9, respuesta: 8,
      soporte_lateral: 8, estabilidad: 8, peso_score: 8,
      durabilidad_outdoor: 7, ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["signature", "value-premium", "china-brand", "ligera"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 95],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"] },
    resumen:
      "Primera Wade DLo, la línea de D'Angelo Russell dentro de Way of Wade (Li-Ning). HG le da 8.4 global con tracción 9.0 y cushion 9.0 (BOOM foam). Low-top, línea secundaria respecto a la Way of Wade flagship. Outdoor decente (HG 63%) — apta para uso mixto. Una alternativa más asequible a la WoW 12.",
    pros: [
      "Tracción premium (HG 9.0/10)",
      "Cushion BOOM de primer nivel — al nivel de modelos flagship",
      "Foam BOOM muy completo para su gama",
      "Outdoor decente para una zapa con foam premium (HG 63%)",
    ],
    contras: [
      "Horma estrecha: con pie ancho, media talla más (WearTesters)",
      "Fit puede necesitar break-in (HG 7.8)",
      "Disponibilidad limitada en España",
      "Marca y modelo poco conocidos en Europa",
    ],
    veredicto:
      "Si te gusta la línea WoW pero quieres algo más barato, la DLo 1 es candidata seria. Cushion BOOM + tracción premium a un precio contenido — value pick brutal para guards/aleros.",
    imagen_principal: "/shoes/lining-wade-dlo-1.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/li-ning-wade-dlo-1/" },
      { tipo: "weartesters", url: "https://weartesters.com/way-of-wade-dlo-1-review/" },
    ],
    ultima_actualizacion: "2026-06-02",
    precio_msrp_eur: 110,
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012795507567.html", precio_actual: 61.39, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: POIZON, ABPV009-14, 61,39-104,69 según talla, 16 tallas (antes item 1005012269555144 a 119,69)
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=li-ning+wade+dlo+1&tag=canchazapa-21", precio_actual: 120, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-02" },
    ],
  },
  // LI-NING WADE DLO 2 — sucesora de la DLo 1 (alta: 21-oct-2026)
  {
    id: "lining-wade-dlo-2",
    slug: "lining-wade-dlo-2",
    marca: "Li-Ning",
    modelo: "Wade DLo 2",
    generacion: 2,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "D'Angelo Russell",
    tecnologia_clave: ["BOOM de longitud completa con carcasa de Light Foam Ultra", "contrafuerte exterior cosido con piezas de TPU", "shank en la base", "suela de goma dura"],
    predecesor_id: "lining-wade-dlo-1",
    sucesor_id: null,
    peso_real_g: 360, // ESTIMADO: sin dato publicado; se toma el de la DLo 1
    altura: "low",
    horma: "normal",
    drop_mm: 8, // sin dato oficial: heredado de la DLo 1
    tipo_cierre: "cordones",
    material_superior: "knit", // knit con refuerzos sintéticos
    puntuaciones: {
      traccion: 9, amortiguacion: 9, respuesta: 8,
      soporte_lateral: 9, estabilidad: 9, peso_score: 8,
      durabilidad_outdoor: 9, ventilacion: 6,
    },
    categoria_principal: "balanced",
    tags: ["signature", "value", "china-brand", "outdoor"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 95],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"] },
    resumen:
      "Segunda Wade DLo, la línea de D'Angelo Russell dentro de Way of Wade. HoopsGeek le da un 8,5 con 6 análisis y la ve mejor que la DLo 1 en tracción, amortiguación, horma y soporte. BOOM de longitud completa, pegada al suelo, y una goma dura que el 100 % de los analistas ve apta para exterior.",
    pros: [
      "Tracción muy buena en interior y en exterior, sin apenas limpiar la suela",
      "BOOM de longitud completa: algo de rebote sin perder contacto con la pista",
      "Mucha estabilidad torsional y buena contención lateral",
      "Suela de goma dura: aguanta la calle",
    ],
    contras: [
      "Materiales justos: algunas piezas sintéticas se notan baratas",
      "Transpira poco",
      "Antepié estrecho al principio; con pie ancho, media talla más",
    ],
    veredicto:
      "Una de las compras más claras para jugar en la calle sin renunciar a una amortiguación seria. Si eres base o escolta, te gusta ir pegado al suelo y tu pie no es ancho, rinde como zapatillas que cuestan el doble.",
    imagen_principal: "/shoes/lining-wade-dlo-2.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/li-ning-wade-dlo-2/" },
      { tipo: "weartesters", url: "https://weartesters.com/way-of-wade-dlo-2-review/" },
    ],
    ultima_actualizacion: "2026-10-21",
    precio_msrp_eur: 110, // $119 de tarifa (HoopsGeek), mismo criterio que la DLo 1
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005013159306235.html", precio_actual: 62.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // POIZON, ABPW013-11, 62,99-76,39 según talla
    ],
  },
  // LI-NING WADE 808 5 ULTRA V2 (alta: 21-oct-2026)
  {
    id: "lining-wade-808-5-ultra-v2",
    slug: "lining-wade-808-5-ultra-v2",
    marca: "Li-Ning",
    modelo: "Wade 808 5 Ultra V2",
    generacion: 5,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Dwyane Wade",
    tecnologia_clave: ["Super BOOM de longitud completa (drop-in)", "placa de fibra de carbono", "chasis de TPU y shank envolvente", "suela de goma GCU y Tuff RB"],
    predecesor_id: null,
    sucesor_id: "lining-wade-808-6-ultra",
    peso_real_g: 360, // ESTIMADO: sin dato publicado; en la franja de las Li-Ning de gama alta con Super BOOM (WoW 12 346 g, All City 14 370 g)
    altura: "low",
    horma: "estrecha",
    drop_mm: 8, // sin dato oficial
    tipo_cierre: "cordones",
    material_superior: "synthetic+tpu",
    puntuaciones: {
      traccion: 9, amortiguacion: 10, respuesta: 9,
      soporte_lateral: 9, estabilidad: 9, peso_score: 8,
      durabilidad_outdoor: 8, ventilacion: 5,
    },
    categoria_principal: "cushion-focused",
    tags: ["signature", "value-premium", "china-brand", "cushion"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 90],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"] },
    resumen:
      "Segunda versión de la Wade 808 5 Ultra de Li-Ning: la misma media suela de Super BOOM con otra parte de arriba, más rígida y duradera. HoopsGeek le da un 8,8 con 6 análisis y un 9,8 en amortiguación, de las más altas que publica. Horma estrecha y poca ventilación.",
    pros: [
      "Amortiguación de primer nivel: Super BOOM de longitud completa, con mucho rebote",
      "Tracción muy buena en interior, con espiga y goma GCU",
      "Mucha contención: chasis de TPU y placa de carbono",
      "La suela aguanta bien el exterior",
    ],
    contras: [
      "Transpira poco: la parte de arriba es una carcasa de TPU",
      "Horma estrecha en el antepié; con pie muy ancho, mejor otra",
      "Los jugadores pesados pueden notar que la espuma se hunde antes",
    ],
    veredicto:
      "Para bases, escoltas y aleros ligeros que quieren la amortiguación con más rebote del mercado a menos precio que una signature de Nike. Si tu pie es ancho o juegas en pabellones calurosos, mira otra.",
    imagen_principal: "/shoes/lining-wade-808-5-ultra-v2.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/li-ning-wade-808-5-ultra-v2/" },
    ],
    ultima_actualizacion: "2026-10-21",
    precio_msrp_eur: 145, // $158,99 de tarifa (HoopsGeek)
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012511194515.html", precio_actual: 102.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // POIZON, ABAV045-11, 102,99-121,99 según talla, 12 tallas
    ],
  },
  // LI-NING WADE FLASH 2 (alta: 21-oct-2026)
  {
    id: "lining-wade-flash-2",
    slug: "lining-wade-flash-2",
    marca: "Li-Ning",
    modelo: "Wade Flash 2",
    generacion: 2,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Dwyane Wade",
    tecnologia_clave: ["BOOM de longitud completa", "suela de espiga de goma de interior", "parte de arriba textil con pocos refuerzos"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 340, // ESTIMADO: sin dato publicado; los análisis la describen como ligera
    altura: "low",
    horma: "estrecha",
    drop_mm: 8, // sin dato oficial
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 10, amortiguacion: 9, respuesta: 8,
      soporte_lateral: 7, estabilidad: 7, peso_score: 8,
      durabilidad_outdoor: 6, ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["signature", "value", "china-brand", "ligera"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [55, 85],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot", "ala-pivot"] },
    resumen:
      "Zapatilla de base de la línea Way of Wade, barata y ligera. HoopsGeek le da un 8,3 con 4 análisis y un 9,5 en tracción: agarra en pistas limpias y algo polvorientas casi sin limpiar la suela. BOOM de longitud completa, mullido y con rebote. Lo flojo es el soporte y una horma estrecha que además talla pequeña.",
    pros: [
      "Tracción excelente, incluso con algo de polvo (HoopsGeek 9,5)",
      "BOOM de longitud completa: mullida y con rebote",
      "Ligera y fresca",
    ],
    contras: [
      "Horma estrecha y talla pequeña: casi todos recomiendan media talla más",
      "Soporte justo: parte de arriba fina y con pocos refuerzos",
      "La goma es más blanda que en las anteriores: en la calle se gastará antes",
    ],
    veredicto:
      "Para bases y escoltas ligeros que juegan en pabellón y quieren mucho agarre y una amortiguación cómoda gastando poco. Pide media talla más, y si tu pie es ancho o necesitas sujeción, mira otra.",
    imagen_principal: "/shoes/lining-wade-flash-2.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/li-ning-wade-flash-2/" },
    ],
    ultima_actualizacion: "2026-10-21",
    precio_msrp_eur: 110, // $119,99 de tarifa (HoopsGeek), mismo criterio que la DLo
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012810981397.html", precio_actual: 51.69, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // POIZON, ABPV013-5, 51,69-55,99 según talla, 12 tallas
    ],
  },
  // LI-NING WADE SHADOW 7 (alta: 21-oct-2026)
  {
    id: "lining-wade-shadow-7",
    slug: "lining-wade-shadow-7",
    marca: "Li-Ning",
    modelo: "Wade Shadow 7",
    generacion: 7,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Dwyane Wade",
    tecnologia_clave: ["BOOM de doble densidad con Light Foam Ultra, de longitud completa", "placa de TPU de longitud completa", "contrafuertes de talón interno y externo"],
    predecesor_id: null,
    sucesor_id: "lining-wade-shadow-8",
    peso_real_g: 340, // ESTIMADO: sin dato publicado; los análisis la describen como ligera
    altura: "low",
    horma: "normal",
    drop_mm: 8, // sin dato oficial
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",
    puntuaciones: {
      traccion: 8, amortiguacion: 9, respuesta: 8,
      soporte_lateral: 8, estabilidad: 9, peso_score: 8,
      durabilidad_outdoor: 6, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["signature", "value", "china-brand", "ligera"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 95],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"] },
    resumen:
      "Séptima Wade Shadow, la gama media de Way of Wade. HoopsGeek le da un 8,2 con 5 análisis, todos entre 8,0 y 8,4: ligera, con mucha sujeción y estabilidad gracias a una placa de TPU de longitud completa, y una amortiguación de BOOM que gana con el uso. En pistas con polvo agarra menos.",
    pros: [
      "Mucha estabilidad: placa de TPU de longitud completa y doble contrafuerte",
      "BOOM de doble densidad: con rebote y buena protección en el antepié",
      "Ligera sin perder sujeción",
    ],
    contras: [
      "Tracción floja en pistas con polvo",
      "Algunos materiales se notan baratos",
      "Mediopié estrecho; con pie ancho, media talla más",
    ],
    veredicto:
      "Una compra sólida para quien quiere una zapatilla ligera pero estable, sin pagar una signature de gama alta. Mejor en pabellones limpios que en pistas con polvo.",
    imagen_principal: "/shoes/lining-wade-shadow-7.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/li-ning-wade-shadow-7/" },
    ],
    ultima_actualizacion: "2026-10-21",
    precio_msrp_eur: 110, // $119,99 de tarifa (HoopsGeek), mismo criterio que la DLo
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012802172966.html", precio_actual: 63.39, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // POIZON, ABPV011-7, 63,39-116,69 según talla, 13 tallas
    ],
  },
  // LI-NING WADE 808 6 ULTRA — sucesora de la 808 5 Ultra V2 (alta: 22-oct-2026)
  {
    id: "lining-wade-808-6-ultra",
    slug: "lining-wade-808-6-ultra",
    marca: "Li-Ning",
    modelo: "Wade 808 6 Ultra",
    generacion: 6,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Dwyane Wade",
    tecnologia_clave: ["Super BOOM drop-in de longitud completa, con una cápsula más blanda en el talón", "shank de fibra de carbono", "placa de TPU en el antepié con outrigger", "suela GCU de longitud completa"],
    predecesor_id: "lining-wade-808-5-ultra-v2",
    sucesor_id: null,
    peso_real_g: 322, // HoopsGeek
    altura: "low",
    horma: "normal",
    drop_mm: 8, // sin dato oficial
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 10, amortiguacion: 10, respuesta: 9,
      soporte_lateral: 9, estabilidad: 9, peso_score: 9,
      durabilidad_outdoor: 6, ventilacion: 8,
    },
    categoria_principal: "cushion-focused",
    tags: ["signature", "value-premium", "china-brand", "cushion"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 95],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"] },
    resumen:
      "Sexta 808 de Way of Wade. WearTesters le da un 9/10: tracción de élite en interior, una media suela drop-in de Super BOOM con muchísimo rebote y protección, y una sujeción de primera gracias al shank de carbono y la placa de TPU del antepié. La comparan con la Kobe 8 original, y en amortiguación la ven mejor.",
    pros: [
      "Tracción excelente en interior, esté como esté la pista",
      "Super BOOM drop-in: mucho rebote y protección de impactos",
      "Muy sujeta: shank de carbono, placa de TPU y outrigger en el antepié",
      "Parte de arriba ligera y transpirable; horma fiel, sin puntos de presión",
    ],
    contras: [
      "La goma no es la más duradera: en la calle se gastará antes",
      "El talón puede resultar demasiado blando para algunos",
      "Al ser drop-in no admite plantillas ortopédicas propias",
    ],
    veredicto:
      "De lo mejor que se puede comprar para jugar en pabellón si te gustan las zapatillas rápidas y con mucho rebote, a bastante menos que una signature de Nike. Si juegas sobre todo en la calle o usas plantillas ortopédicas, mira otra.",
    imagen_principal: "/shoes/lining-wade-808-6-ultra.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/li-ning-wade-808-6-ultra/" },
      { tipo: "weartesters", url: "https://weartesters.com/way-of-wade-808-6-ultra-performance-review/" },
    ],
    ultima_actualizacion: "2026-10-22",
    precio_msrp_eur: 145, // $159 de tarifa (WearTesters), mismo criterio que la 808 5 Ultra V2
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005013095155140.html", precio_actual: 122.39, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // POIZON, ABAW009-6, 122,39-126,99 según talla, 12 tallas
    ],
  },
  // LI-NING WAY OF WADE ALL CITY 14 ENCORE (alta: 22-oct-2026)
  {
    id: "lining-wow-allcity-14-encore",
    slug: "lining-wow-allcity-14-encore",
    marca: "Li-Ning",
    modelo: "Way of Wade All City 14 Encore",
    generacion: 14,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Dwyane Wade",
    tecnologia_clave: ["Super BOOM de longitud completa con capa de Light Foam Ultra", "placa de torsión Probar Loc", "outrigger lateral Euro Plate", "suela TUFF RB con GCU en el talón"],
    predecesor_id: "lining-wow-allcity-14",
    sucesor_id: null,
    peso_real_g: 370, // ESTIMADO: sin dato publicado; el de la All City 14 (la Encore pierde el ala lateral)
    altura: "low",
    horma: "normal",
    drop_mm: 8, // sin dato oficial
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 10, amortiguacion: 9, respuesta: 8,
      soporte_lateral: 10, estabilidad: 9, peso_score: 7,
      durabilidad_outdoor: 9, ventilacion: 9,
    },
    categoria_principal: "balanced",
    tags: ["signature", "value-premium", "china-brand", "outdoor"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero", "ala-pivot"],
      peso_jugador_kg: [60, 105],
      estilos: ["explosivo", "equilibrado", "potente", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"] },
    resumen:
      "Revisión de la All City 14 con Super BOOM de longitud completa y una parte de arriba más ligera. WearTesters le da un 9/10 y la ve de las que mejor equilibran protección y contacto con la pista. Tracción excelente en cualquier pista y estado, soporte de élite y una suela TUFF RB que aguanta la calle.",
    pros: [
      "Tracción excelente dentro y fuera, con goma TUFF RB",
      "Gran protección de impactos sin perder contacto con la pista",
      "Soporte de élite: placa Probar Loc y outrigger Euro Plate",
      "Parte de arriba muy ligera y transpirable",
    ],
    contras: [
      "El antepié amortigua menos que en la All City 14",
    ],
    veredicto:
      "Una de las más completas del catálogo, para pabellón y para la calle, a precio de gama media. Si buscas el máximo rebote en el antepié, la All City 14 normal da algo más.",
    imagen_principal: "/shoes/lining-wow-allcity-14-encore.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/li-ning-way-of-wade-all-city-14-encore/" },
      { tipo: "weartesters", url: "https://weartesters.com/way-of-wade-all-city-14-encore-performance-review/" },
    ],
    ultima_actualizacion: "2026-10-22",
    precio_msrp_eur: 140, // $149 de tarifa (WearTesters), igual que la All City 14
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012818174010.html", precio_actual: 88.39, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // POIZON, ABAW037-8, 88,39-131,99 según talla, 16 tallas
    ],
  },
  // LI-NING WADE SHADOW 8 — sucesora de la Shadow 7 (alta: 22-oct-2026)
  {
    id: "lining-wade-shadow-8",
    slug: "lining-wade-shadow-8",
    marca: "Li-Ning",
    modelo: "Wade Shadow 8",
    generacion: 8,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Dwyane Wade",
    tecnologia_clave: ["BOOM de longitud completa", "placa de torsión Probar Loc", "cables en el mediopié", "suela TUFF RB"],
    predecesor_id: "lining-wade-shadow-7",
    sucesor_id: null,
    peso_real_g: 340, // ESTIMADO: sin dato publicado; el de la Shadow 7
    altura: "low",
    horma: "estrecha",
    drop_mm: 8, // sin dato oficial
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9, amortiguacion: 8, respuesta: 8,
      soporte_lateral: 8, estabilidad: 9, peso_score: 8,
      durabilidad_outdoor: 6, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["signature", "value", "china-brand", "outdoor"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [60, 95],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"] },
    resumen:
      "Octava Wade Shadow, la gama media de Way of Wade. WearTesters le da un 8,5/10 y la ve con la mejor amortiguación de su rango de precio: BOOM de longitud completa, algo firme en el antepié. Suela TUFF RB apta para la calle y mucha estabilidad. Su pega: el antepié es estrecho.",
    pros: [
      "BOOM de longitud completa: de lo mejor en amortiguación a este precio",
      "Suela TUFF RB que aguanta la calle",
      "Muy estable y con buena sujeción gracias a los cables del mediopié",
      "Plantilla extraíble: admite plantillas ortopédicas",
    ],
    contras: [
      "Antepié estrecho: con pie ancho, mejor otra",
      "Materiales sencillos",
    ],
    veredicto:
      "Muy buena compra para jugar en pabellón y en la calle gastando poco, si tu pie no es ancho. Con pie ancho, WearTesters recomienda la 808 6 Ultra o la WoW 12.",
    imagen_principal: "/shoes/lining-wade-shadow-8.webp",
    imagenes: [],
    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/li-ning-wade-shadow-8/" },
      { tipo: "weartesters", url: "https://weartesters.com/way-of-wade-shadow-8-performance-review/" },
    ],
    ultima_actualizacion: "2026-10-22",
    precio_msrp_eur: 110, // $119 de tarifa (WearTesters), igual que la Shadow 7
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005013332503336.html", precio_actual: 70.39, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-22" }, // POIZON, ABPW023-5, 70,39-118,39 según talla, 12 tallas
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // SESIÓN 24 — Marcas nicho (361°, Rigorer, Skechers): nuevo nicho SEO de alta conversión
  // ═══════════════════════════════════════════════════════════════════════════

  // 361° JOKER 1 — Nikola Jokić signature, big-man cushion
  {
    id: "361-joker-1",
    slug: "361-joker-1",
    marca: "361°",
    modelo: "Joker 1",
    generacion: 1,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Nikola Jokić",
    tecnologia_clave: ["CQT foam", "Plastic shank", "Herringbone outsole"],
    predecesor_id: null,
    sucesor_id: "361-joker-2",
    peso_real_g: 420,
    altura: "mid",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 8, amortiguacion: 9, respuesta: 8,
      soporte_lateral: 9, estabilidad: 9, peso_score: 5,
      durabilidad_outdoor: 4, ventilacion: 8,
    },
    categoria_principal: "cushion-focused",
    tags: ["signature", "china-brand", "big-man", "value-premium"],
    ideal_para: {
      posiciones: ["pivot", "ala-pivot", "alero"],
      peso_jugador_kg: [85, 130],
      estilos: ["potente", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen:
      "La 361° Joker 1 es la firma debut de Nikola Jokić (MVP NBA) con la marca china. Espuma CQT + shank de plástico y un talón firme para el pívot. Pensada para jugadores grandes que castigan la zapatilla: aleros pesados y pívots móviles. Precio brutal para llevar la signature del MVP.",
    pros: [
      "Signature de Nikola Jokić — el MVP NBA",
      "Espuma CQT + shank de plástico = empuje real",
      "Talón firme y shank de plástico: estabilidad para pívots",
      "Precio competitivo frente a flagships de Nike y adidas",
    ],
    contras: [
      "Distribución limitada en España (importar)",
      "420g — no apta para guards",
      "Marca aún poco conocida — sin red post-venta local",
    ],
    veredicto:
      "Si juegas de pívot o ala-pívot pesado y quieres la signature del MVP sin pagar lo de una flagship, la Joker 1 es candidata seria. Compite con la LeBron 22 y la Freak 7 en rendimiento bruto por bastante menos dinero.",
    imagen_principal: "/shoes/361-joker-1.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-09",
    precio_msrp_eur: 140,
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005010194753497.html", precio_actual: 97.89, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-18" },
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/361/joker-1-denver-blue-white", precio_actual: 89.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" },
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012114784807.html", precio_actual: 146.69, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: item muerto («Esta página no existe»)
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0DSJB58JQ?tag=canchazapa-21", precio_actual: 113, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-11-03" },
    ],
  },

  // 361° JOKER 2 — Nikola Jokić signature 2ª gen, cushion + estabilidad torsional
  {
    id: "361-joker-2",
    slug: "361-joker-2",
    marca: "361°",
    modelo: "Joker 2",
    generacion: 2,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Nikola Jokić",
    tecnologia_clave: ["CQT Qu!k Tech", "QU!KLIGHT", "Espuma supercrítica en el talón", "Diamond Grip", "3 paneles de torsión TPU"],
    predecesor_id: "361-joker-1",
    sucesor_id: null,
    peso_real_g: 390,
    altura: "low",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",
    puntuaciones: {
      traccion: 8, amortiguacion: 9, respuesta: 8,
      soporte_lateral: 9, estabilidad: 9, peso_score: 6,
      durabilidad_outdoor: 5, ventilacion: 7,
    },
    categoria_principal: "cushion-focused",
    tags: ["trending","signature", "china-brand", "big-man", "value-premium"],
    ideal_para: {
      posiciones: ["pivot", "ala-pivot", "alero", "escolta"],
      peso_jugador_kg: [75, 130],
      estilos: ["potente", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen:
      "La 361° Joker 2 arregla lo que lastraba a la Joker 1: el upper rígido. Baja a low-top, pierde 30 g y cambia la espuma CQT sencilla por un doble sistema CQT Qu!k Tech + QU!KLIGHT con espuma supercrítica en el talón. La suela Diamond Grip sale pegajosa de caja y los tres paneles de torsión (medial, lateral e inferior) la dejan rígida como una tabla en torsión. WearTesters la puntúa 8/10 y HoopsGeek 8,6 sobre 5 reviews expertas: es la mejor zapatilla que ha hecho 361° para jugadores grandes.",
    pros: [
      "Protección de impacto de élite en el talón — para pívots que caen mucho",
      "Base ancha y plana + 3 paneles de torsión: estabilidad de las mejores del mercado",
      "Corrige el upper rígido de la Joker 1: ahora flexiona con el pie",
      "8/10 en WearTesters y 8,6 en HoopsGeek a tarifa oficial",
    ],
    contras: [
      "Ranuras de tracción poco profundas: se atasca de polvo y NO es para exterior",
      "En España solo llega por importación",
      "Horma más estrecha que la Joker 1 — pie ancho, media talla más",
      "390 g: sigue siendo pesada para un base puro",
    ],
    veredicto:
      "El salto de la Joker 1 a la Joker 2 es real: mismo colchón de pívot, mucha más flexibilidad y 30 g menos. Si juegas dentro y en pista cubierta, compite de tú a tú con la Freak 8 y la LeBron 23 por bastante menos dinero. Si juegas en asfalto, ni la mires: las ranuras se comen el polvo y la goma no está pensada para ahí.",
    imagen_principal: "/shoes/361-joker-2.webp",
    imagenes: [],
    fuentes: [
      {
        tipo: "weartesters",
        url: "https://weartesters.com/361-joker-2-performance-review/",
      },
      {
        tipo: "hoops-geek",
        url: "https://www.thehoopsgeek.com/shoe-reviews/361-joker-2/",
      },
    ],
    ultima_actualizacion: "2026-08-26",
    precio_msrp_eur: 150,
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005011771667705.html", precio_actual: 184.1, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-08-26" },
    ],
  },

  // 361° JOKER 2 GT — tier premium de la Joker 2: supercrítica a lo largo + placa QU!KBONE
  {
    id: "361-joker-2-gt",
    slug: "361-joker-2-gt",
    marca: "361°",
    modelo: "Joker 2 GT",
    generacion: 2,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Nikola Jokić",
    tecnologia_clave: ["CQTEXTREME supercrítica de longitud completa", "QU!KLIGHT doble", "Placa QU!KBONE carbono+TPU", "DIAMOND SHELL + KPU", "Suela RPU"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 390,
    altura: "low",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 10, amortiguacion: 9, respuesta: 9,
      soporte_lateral: 9, estabilidad: 9, peso_score: 6,
      durabilidad_outdoor: 6, ventilacion: 7,
    },
    categoria_principal: "responsive",
    tags: ["signature", "china-brand", "big-man", "buque-insignia"],
    ideal_para: {
      posiciones: ["pivot", "ala-pivot", "alero", "escolta"],
      peso_jugador_kg: [75, 130],
      estilos: ["potente", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["base"] },
    resumen:
      "La GT no es un colorway de la Joker 2: es otra zapatilla. Donde la normal lleva CQT Qu!k Tech con espuma supercrítica solo en el talón, la GT monta CQTEXTREME supercrítica de longitud completa con QU!KLIGHT doble en antepié y talón, y 361° reclama un 16% más de eficiencia de propulsión. La placa QU!KBONE de carbono va fusionada con el TPU en una sola pieza (sin adhesivo) para el control de torsión, y el upper cambia a DIAMOND SHELL con exoesqueleto de KPU microinyectado. La suela pasa de la Diamond Grip de la normal a RPU de gran superficie, más resistente al desgaste.",
    pros: [
      "Supercrítica a lo largo de todo el pie, no solo en el talón como la normal",
      "Placa QU!KBONE de carbono+TPU en una pieza: rigidez torsional sin peso extra",
      "Upper DIAMOND SHELL con KPU: sujeción 3D y más ventilación que la Joker 1",
      "En AliExpress sale por debajo de su tarifa oficial",
    ],
    contras: [
      "Su tarifa se sale del terreno value que hizo famosa a 361°",
      "Algunas zonas del upper son finas, y tras el rodaje queda más holgada",
      "El peso (390 g) es dato de fabricante, no de laboratorio",
      "Igual que la normal, no está pensada para asfalto",
    ],
    veredicto:
      "Es la Joker 2 que querrías si la amortiguación de la normal se te queda corta en el antepié: misma familia, pero con supercrítica de punta a punta y placa de carbono de verdad. HoopsGeek agrega seis reviews expertas en un 8,9/10 y la coloca entre las mejores de 2026, con una tracción de 9,7. Por su tarifa no es barata, pero rinde como las flagships de ese precio; con descuento sobre tarifa es una compra muy recomendable.",
    imagen_principal: "/shoes/361-joker-2-gt.webp",
    imagenes: [],
    fuentes: [{ tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/361-joker-2-gt/", fecha: "2026-10-19" }],
    ultima_actualizacion: "2026-08-26",
    precio_msrp_eur: 200,
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012413955051.html", precio_actual: 182.36, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-18" },
    ],
  },

  // 361° BIG3 6.0 PRO — Guards, reactiva, value flagship histórico
  {
    id: "361-big3-6-pro",
    slug: "361-big3-6-pro",
    marca: "361°",
    modelo: "Big3 6.0 Pro",
    generacion: 6,
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["Entresuela Qu!kCQTECH (CQT)", "Placa de fibra de carbono Qu!kBONE y TPU", "Upper tejido Jiaozong"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 365,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 10, amortiguacion: 9, respuesta: 8,
      soporte_lateral: 9, estabilidad: 9, peso_score: 7,
      durabilidad_outdoor: 8, ventilacion: 8,
    },
    categoria_principal: "responsive",
    tags: ["china-brand", "value-premium", "guards", "buque-insignia"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [65, 90],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen:
      "La Big3 6.0 Pro es la línea de rendimiento histórica de 361°, ahora en su sexta iteración Pro. Low-top ligero, placa de carbono Qu!kBONE + TPU, entresuela Qu!kCQTECH con buena reactividad. Diseñada para bases y escoltas eléctricos que necesitan cambios de ritmo y respuesta inmediata. Compite cara a cara con las gamas medias-altas tradicionales.",
    pros: [
      "Carbon plate + TPU = respuesta de élite",
      "Tracción multidireccional excelente en interior",
      "Peso contenido (365g) para llevar tantísima tecnología",
      "Precio competitivo — value premium real",
    ],
    contras: [
      "Distribución limitada en España",
      "Outdoor moderado — pensada para indoor",
      "Marca poco conocida — fit puede sorprender",
    ],
    veredicto:
      "Para guards explosivos que quieren tecnología flagship sin pagar precio de flagship. Si entras en 361° por primera vez, la Big3 6.0 Pro es la mejor carta de presentación de la marca.",
    imagen_principal: "/shoes/361-big3-6-pro.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-09",
    precio_msrp_eur: 105,
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fwholesale%3FSearchText%3D361%2Bbig3%2B6%2Bpro", precio_actual: 105, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-09" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=361+big3+pro+baloncesto&tag=canchazapa-21", precio_actual: 110, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-09" },
    ],
  },

  // 361° ZEN 7 — Equilibrada outdoor, calidad-precio
  {
    id: "361-zen-7",
    slug: "361-zen-7",
    marca: "361°",
    modelo: "Zen 7",
    generacion: 7,
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["Amortiguación CQT de longitud completa", "Zona de propulsión Soaring Area", "Goma blanda de baja dureza", "Shank/placa de torsión completa y talonera TPU grande"],
    predecesor_id: null,
    sucesor_id: "361-zen-8",
    peso_real_g: 395,
    altura: "low",
    horma: "normal",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 8, amortiguacion: 7, respuesta: 7,
      soporte_lateral: 8, estabilidad: 7, peso_score: 6,
      durabilidad_outdoor: 9, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["china-brand", "outdoor", "value", "todas-posiciones"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero", "ala-pivot"],
      peso_jugador_kg: [70, 100],
      estilos: ["equilibrado", "potente"],
    },
    no_recomendada_para: { estilos: ["explosivo"] },
    resumen:
      "La 361° Zen 7 es el punto dulce del catálogo asiático: tecnología decente con suela de goma ultra resistente típica del lab chino. Pensada para uso mixto interior/exterior, materiales sólidos y precio bajo. Una de las pocas opciones técnicas económicas que no se desintegra en asfalto.",
    pros: [
      "Suela de goma gruesa — aguanta asfalto sin descomponerse",
      "Equilibrada para todas las posiciones",
      "Precio agresivo — el mejor calidad/precio de 361°",
      "Construcción mesh+TPU sólida",
    ],
    contras: [
      "La espuma CQT es más básica que la de la gama alta de 361°",
      "Cushion limitado para jugadores >90kg",
      "Estética sobria — no llama la atención",
    ],
    veredicto:
      "Si juegas outdoor regularmente y quieres una zapa técnica sin gastar de más, la Zen 7 es la respuesta. Para el jugador pragmático que pone durabilidad por encima de hype.",
    imagen_principal: "/shoes/361-zen-7.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-09",
    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005013092315194.html", precio_actual: 77.69, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-06" }, // 18-sep: el item ya no existe en AliExpress
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=361+zen+7+baloncesto&tag=canchazapa-21", precio_actual: 95, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-09" },
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005013092357004.html", precio_actual: 81.39, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-23" }, // 2026-09-23: Zen 7 caña baja 572531101-2 (el item anterior murio el 18-sep). Verificado por w27
    ],
  },

  // RIGORER AR3 — Austin Reaves signature, tracción extrema
  {
    id: "rigorer-ar3",
    slug: "rigorer-ar3",
    marca: "Rigorer",
    modelo: "AR3",
    generacion: 3,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Austin Reaves",
    tecnologia_clave: ["Espuma ETPU Showtime de longitud completa", "Placas TPU internas y externas", "Shank moldeado", "Suela de espiga gruesa de goma firme", "Outrigger ancho"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 360,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9, amortiguacion: 8, respuesta: 8,
      soporte_lateral: 9, estabilidad: 9, peso_score: 8,
      durabilidad_outdoor: 7, ventilacion: 8,
    },
    categoria_principal: "responsive",
    tags: ["trending","signature", "china-brand", "guards", "tracción", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [65, 95],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen:
      "La Rigorer AR3 es la tercera signature de Austin Reaves (Lakers), la más refinada de la saga. Suela mejorada que muerde en parqué de forma brutal, sujeción lateral renovada y cushion Showtime (ETPU) más estable. Marca china que ha ido subiendo cada año el nivel — la AR3 es su pico técnico.",
    pros: [
      "Tracción multidireccional excepcional en interior",
      "Sujeción lateral muy mejorada vs AR1/AR2",
      "Las placas TPU aportan estabilidad y respuesta",
      "Signature de Austin Reaves a precio asequible",
    ],
    contras: [
      "Sizing irregular — pide media talla más si tienes pie ancho",
      "Disponibilidad limitada en España (importar)",
      "Outdoor moderado",
    ],
    veredicto:
      "Si quieres ser de los primeros en España con una signature NBA poco común, la AR3 es brutal. Tracción y soporte de élite a precio contenido.",
    imagen_principal: "/shoes/rigorer-ar3.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-09",
    precio_msrp_eur: 95,
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005010696055283.html", precio_actual: 113.39, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: re-verificado
      { tienda: "decathlon", url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Fp%2Fmp%2Fzapatillas-de-baloncesto-rigorer-ar3-hitman%2F5a220446-8725-471a-8f6d-010c644fff75%2Fc4", precio_actual: 103.50, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-24" },
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012216803460.html", precio_actual: 145.39, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-20" },
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005011799546879.html", precio_actual: 121.99, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: item muerto («Esta página no existe»)
    ],
  },
  {
    id: "asics-unpre-ars-2",
    slug: "asics-unpre-ars-2",
    marca: "Asics",
    modelo: "Unpre Ars 2",
    generacion: 2,
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["FLYTEFOAM PROPEL", "Rearfoot GEL", "Upper de malla PU con paredes laterales de esponja dura", "Suela N.C. Rubber con patrón X-groove"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 400,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 8, amortiguacion: 7, respuesta: 8,
      soporte_lateral: 9, estabilidad: 9, peso_score: 6,
      durabilidad_outdoor: 8, ventilacion: 6,
    },
    categoria_principal: "balanced",
    tags: ["trending", "guards", "estabilidad", "outdoor", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [65, 100],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen:
      "La Asics Unpre Ars 2 (Unpre Ars Low 2) es la joya nicho del baloncesto japones, la que calza Yuki Kawamura. Low-top centrada en estabilidad lateral: upper de PU rigido con paneles laterales que hacen casi imposible que se te doble el pie, amortiguacion Rearfoot GEL y outsole X-groove de goma dura muy resistente. Muy cotizada por bases y escoltas que priorizan seguridad de apoyo y court feel.",
    pros: [
      "Estabilidad lateral y contencion de elite",
      "Suela X-groove durisima, aguanta outdoor",
      "Court feel bajo y directo para guards",
      "Calidad Asics a precio de gama media",
    ],
    contras: [
      "Pesada para ser low-top (~400g)",
      "Amortiguacion justa (FLYTEFOAM PROPEL + Rearfoot GEL)",
      "Upper de PU poco transpirable",
      "Dificil de conseguir en Espana (importar)",
    ],
    veredicto:
      "Si eres base o escolta y te tuerces los tobillos con facilidad, pocas low-top sujetan como esta. Joya importada para quien busca estabilidad por encima de todo.",
    imagen_principal: "/shoes/asics-unpre-ars-2.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-12",
    oculto: true,
    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=asics+unpre+ars+2&tag=canchazapa-21", precio_actual: 130, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },
  {
    id: "asics-gelhoop-v17",
    slug: "asics-gelhoop-v17",
    marca: "Asics",
    modelo: "Gelhoop V17",
    generacion: 17,
    año_lanzamiento: 2025,
    genero: "unisex",
    tecnologia_clave: ["FlyteFoam", "GEL", "Herringbone", "Version Extra Wide"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 335,
    altura: "mid",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",
    puntuaciones: {
      traccion: 8, amortiguacion: 8, respuesta: 8,
      soporte_lateral: 8, estabilidad: 8, peso_score: 9,
      durabilidad_outdoor: 6, ventilacion: 8,
    },
    categoria_principal: "responsive",
    tags: ["guards", "traccion", "ligera", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 90],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen:
      "La Asics Gelhoop V17 es la zapatilla de rendimiento de cabecera de Asics para guards: ligera, court feel directo y traccion herringbone que muerde el parquet. Combina espuma FlyteFoam y GEL para una respuesta rapida sin renunciar a algo de amortiguacion. Existe ademas en version Extra Wide, rara en baloncesto, ideal para pie ancho.",
    pros: [
      "Muy ligera y reactiva para guards",
      "Traccion herringbone de primer nivel en interior",
      "Version Extra Wide disponible (pie ancho)",
      "Court feel bajo y preciso",
    ],
    contras: [
      "Amortiguacion justa para jugadores pesados",
      "Outdoor moderado",
      "Dificil de conseguir en Espana (importar)",
    ],
    veredicto:
      "Para bases y escoltas que priorizan ligereza, traccion y sentir la pista, es de lo mejor de Asics. Y la version Extra Wide la hace unica para pie ancho.",
    imagen_principal: "/shoes/asics-gelhoop-v17.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-12",
    oculto: true,
    precio_msrp_eur: 125,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=asics+gelhoop+v17&tag=canchazapa-21", precio_actual: 140, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },
  {
    id: "asics-glide-nova-ff-4",
    slug: "asics-glide-nova-ff-4",
    marca: "Asics",
    modelo: "Glide Nova FF 4",
    generacion: 4,
    año_lanzamiento: 2025,
    genero: "unisex",
    tecnologia_clave: ["FLYTEFOAM", "TPU TRUSSTIC en el mediopié de la suela", "Lengueta partida"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 365,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",
    puntuaciones: {
      traccion: 8, amortiguacion: 9, respuesta: 8,
      soporte_lateral: 8, estabilidad: 8, peso_score: 7,
      durabilidad_outdoor: 7, ventilacion: 8,
    },
    categoria_principal: "cushion-focused",
    tags: ["versatil", "cushion", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [70, 100],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen:
      "La Asics Glide Nova FF 4 es la opcion mas amortiguada de la linea de baloncesto de Asics. Su espuma FlyteFoam ofrece una mezcla de comodidad y respuesta para jugar rapido por toda la pista, con una lengueta partida que mejora el ajuste. Una todoterreno comoda para guards y aleros que quieren mas cushion que la Gelhoop.",
    pros: [
      "Amortiguacion FlyteFoam comoda y versatil",
      "Buen equilibrio cushion/respuesta",
      "Ajuste seguro con lengueta partida",
      "Ligera para lo amortiguada que es",
    ],
    contras: [
      "Court feel menos directo que la Gelhoop",
      "Outdoor moderado",
      "Dificil de conseguir en Espana (importar)",
    ],
    veredicto:
      "Si quieres una Asics mas amortiguada y todoterreno que la Gelhoop, la Glide Nova FF 4 es la eleccion comoda para guards y aleros que juegan muchos minutos.",
    imagen_principal: "/shoes/asics-glide-nova-ff-4.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-12",
    oculto: true,
    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=asics+glide+nova+ff+4&tag=canchazapa-21", precio_actual: 135, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },

  // RIGORER AR1 — La viral, estilo Kobe, long-tail SEO
  {
    id: "rigorer-ar1",
    slug: "rigorer-ar1",
    marca: "Rigorer",
    modelo: "AR1",
    generacion: 1,
    año_lanzamiento: 2023,
    genero: "unisex",
    signature_player: "Austin Reaves",
    tecnologia_clave: ["Showtime foam en el antepié", "Talón de EVA y Phylon", "Suela radial multidireccional de goma flexible"],
    predecesor_id: null,
    sucesor_id: "rigorer-ar3",
    peso_real_g: 320,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 9, amortiguacion: 7, respuesta: 8,
      soporte_lateral: 8, estabilidad: 7, peso_score: 9,
      durabilidad_outdoor: 6, ventilacion: 8,
    },
    categoria_principal: "responsive",
    tags: ["signature", "china-brand", "guards", "ligera", "viral", "estilo-kobe"],
    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 85],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot", "ala-pivot"], estilos: ["potente"] },
    resumen:
      "La Rigorer AR1 puso a la marca en el mapa global. Inspirada estéticamente en la Kobe (low-top minimalista), 320g, comodidad sorprendente desde el primer uso. Decenas de colorways virales (Ice Cream, Milky Way, Valentine) que reventaron TikTok. Ahora rebajada en plataformas de importación.",
    pros: [
      "Ultra ligera (320g) — sensación Kobe",
      "Comodidad inmediata — cero break-in",
      "Colorways virales — estética que destaca",
      "Tracción sorprendentemente sólida en interior limpio",
    ],
    contras: [
      "Outdoor pobre — la suela se gasta rápido en asfalto",
      "Cushion limitado para jugadores >80kg",
      "Estabilidad lateral inferior a la AR3",
    ],
    veredicto:
      "Una de las zapatillas long-tail más interesantes del mercado en 2026. Si te gusta el feel Kobe pero no quieres pagar Protro, la AR1 rebajada es la respuesta.",
    imagen_principal: "/shoes/rigorer-ar1.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-09",
    precio_msrp_eur: 92, // $100 de lanzamiento (sneakernews y StockX, todas las colorways); HoopsGeek dice $139,99. Antes 75 sin fuente
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005010661945986.html", precio_actual: 91.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-22", nota: "Se envía sin caja" }, // 22-oct: RIGORER Basketball Pro Store, «San Valentín», 91,99 en 40-50 (11 tallas). Antes item 1005010661844381 (LARANZIA, 119,39)
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=rigorer+ar1+austin+reaves&tag=canchazapa-21", precio_actual: 85, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-09" },
    ],
  },

  // SKECHERS SKX JE1 — Joel Embiid signature
  {
    id: "skechers-skx-je1",
    slug: "skechers-skx-je1",
    marca: "Skechers",
    modelo: "SKX JE1",
    generacion: 1,
    año_lanzamiento: 2024,
    genero: "unisex",
    signature_player: "Joel Embiid",
    tecnologia_clave: ["5Gen foam midsole", "Shank interno de torsión en la mediasuela", "Goodyear Performance Outsole", "Jaula háptica 3D impresa que baja hasta la suela", "Plantilla Move Foam"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 405,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 8, amortiguacion: 9, respuesta: 8,
      soporte_lateral: 9, estabilidad: 9, peso_score: 6,
      durabilidad_outdoor: 7, ventilacion: 8,
    },
    categoria_principal: "cushion-focused",
    tags: ["signature", "big-man", "moderna", "premium"],
    ideal_para: {
      posiciones: ["pivot", "ala-pivot", "alero"],
      peso_jugador_kg: [85, 130],
      estilos: ["potente", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["explosivo"] },
    resumen:
      "La Skechers SKX JE1 es la primera signature real de Joel Embiid (MVP NBA) tras dejar Under Armour. 5Gen foam con shank de torsión + suela Goodyear Performance (marca de neumáticos). Pensada para jugadores grandes que castigan la zapatilla. Skechers entra fuerte en NBA performance.",
    pros: [
      "Signature del MVP Joel Embiid — gancho cultural",
      "5Gen foam con shank de torsión — cushion estable y reactivo",
      "Goodyear outsole — tracción y durabilidad serias",
      "Precio muy competitivo para signature MVP",
    ],
    contras: [
      "Skechers aún se asocia con casual — algunos prejuicios",
      "Pesada (405g) — solo para juego interior potente",
      "Distribución en España limitada a Amazon/El Corte Inglés",
    ],
    veredicto:
      "Si juegas de pívot o ala-pívot y quieres la signature del MVP por bastante menos de lo que cuesta una LeBron, la JE1 es la mejor compra del mercado en 2024. Cushion + tracción + soporte de élite.",
    imagen_principal: "/shoes/skechers-skx-je1.avif",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-09",
    precio_msrp_eur: 130,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/Skechers-Performance-SKX-JE-baloncesto/dp/B0FWKGNPYW?tag=canchazapa-21", precio_actual: 86.79, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fskechers%2Fzapatillas-skechers-skx-je-1-hombre-blanco-negro-160188.html", precio_actual: 106.21, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },

  // SKECHERS SKX RESAGRIP — Tracción Goodyear de élite, guards
  {
    id: "skechers-skx-resagrip",
    slug: "skechers-skx-resagrip",
    marca: "Skechers",
    modelo: "SKX Resagrip",
    generacion: 1,
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["Goodyear Resagrip outsole", "Hyper Burst foam", "Engineered mesh"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 360,
    altura: "low",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 10, amortiguacion: 8, respuesta: 8,
      soporte_lateral: 8, estabilidad: 8, peso_score: 8,
      durabilidad_outdoor: 7, ventilacion: 8,
    },
    categoria_principal: "traction-king",
    tags: ["tracción", "guards", "ligera", "moderna"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 90],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen:
      "La Skechers SKX Resagrip lleva la tecnología de neumáticos Goodyear Resagrip a la suela: agarre brutal en parqué incluso con polvo. Usada por Julius Randle y Terance Mann. Low-top ligera, Hyper Burst foam para reactividad. La elección del jugador exigente que valora la tracción por encima de todo.",
    pros: [
      "Tracción Goodyear Resagrip — top 3 del mercado",
      "Hyper Burst foam reactivo en el antepié",
      "Peso moderado (360g) — no penaliza la velocidad",
      "Usada por jugadores NBA reales (Randle, T. Mann)",
    ],
    contras: [
      "Cushion en talón básico — guards mejor",
      "Estética sobria — falta hype",
      "Skechers basketball aún poco distribuida en España",
    ],
    veredicto:
      "La mejor tracción del mercado entre las marcas no tradicionales. Si juegas en pabellones con polvo y resbalas con Nike, la Resagrip resuelve el problema de raíz.",
    imagen_principal: "/shoes/skechers-skx-resagrip.avif",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-09",
    precio_msrp_eur: 145,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=skechers+skx+resagrip&tag=canchazapa-21", precio_actual: 145, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-06-09" },
      { tienda: "amazon_es", url: "https://www.amazon.es/Skechers-Snoop-Dogg-Resagrip-Boss-hombre/dp/B0D4F9D84X/ref=sr_1_1?tag=canchazapa-21", precio_actual: 67.64, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" }, // es la colab Snoop Dogg "Resagrip-Boss" (lifestyle, caña media), no la SKX Resagrip 253007
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fmoda-deportiva-para-hombre%2Fzapatillas-de-baloncesto-skechers-skx-resagrip-hombre-negro-rojo-160197.html", precio_actual: 144.95, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-12" },
    ],
  },

  // SKECHERS SKX LEAGUE — Budget bajo 100€
  {
    id: "skechers-skx-league",
    slug: "skechers-skx-league",
    marca: "Skechers",
    modelo: "SKX League",
    generacion: 1,
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["Espuma 5GEN en la mediasuela", "Plantilla Move Foam", "Suela de goma no marcante", "Upper perforado"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 395,
    altura: "high",
    horma: "normal",
    drop_mm: 10,
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",
    puntuaciones: {
      traccion: 7, amortiguacion: 7, respuesta: 7,
      soporte_lateral: 7, estabilidad: 7, peso_score: 6,
      durabilidad_outdoor: 8, ventilacion: 6,
    },
    categoria_principal: "balanced",
    tags: ["budget", "presupuesto", "iniciacion"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero", "ala-pivot"],
      peso_jugador_kg: [60, 100],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { estilos: ["explosivo", "potente"] },
    resumen:
      "La SKX League es la opción budget de Skechers Basketball: high-top con espuma 5GEN y plantilla Move Foam. Pensada para baloncesto recreativo, entrenamientos de escuela o adolescentes empezando. Comodidad inmediata, sin pretensiones de élite.",
    pros: [
      "Comodidad legendaria Skechers desde el primer uso",
      "Precio agresivo",
      "Outdoor decente — suela duradera",
      "Construcción high-top con soporte aceptable",
    ],
    contras: [
      "Cushion no reactivo — no apta para competición",
      "Tracción básica — sin tecnología Goodyear",
      "Falta de hype — no atrae al sneakerhead",
    ],
    veredicto:
      "Si empiezas en baloncesto, juegas casualmente, o son las primeras zapatillas de tu hijo en extraescolares, la League es la opción comodidad/precio. Sin pretensiones, cero quejas.",
    imagen_principal: "/shoes/skechers-skx-league.avif",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-09",
    precio_msrp_eur: 95,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0CWWL4MFK?tag=canchazapa-21", precio_actual: 73.73, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-08-29" },
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fskechers%2Fzapatillas-skechers-skx-league-hombre-negro-knit-156825.html", precio_actual: 71.96, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: 4 tallas
    ],
  },

  // SKECHERS SKX FLOAT — Max cushion para forwards/pivots móviles
  {
    id: "skechers-skx-float",
    slug: "skechers-skx-float",
    marca: "Skechers",
    modelo: "SKX Float",
    generacion: 1,
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["Mediasuela Hyper Burst de doble densidad", "Plantilla Hyper Burst Pro", "Goodyear Performance Outsole", "TPU de bloqueo del pie", "Swirl Tech (flexibilidad)"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 380,
    altura: "mid",
    horma: "normal",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",
    puntuaciones: {
      traccion: 9, amortiguacion: 10, respuesta: 8,
      soporte_lateral: 9, estabilidad: 9, peso_score: 7,
      durabilidad_outdoor: 7, ventilacion: 7,
    },
    categoria_principal: "cushion-focused",
    tags: ["trending","max-cushion", "premium", "moderna", "rodillas-amigable"],
    ideal_para: {
      posiciones: ["alero", "ala-pivot", "pivot", "escolta"],
      peso_jugador_kg: [80, 120],
      estilos: ["potente", "equilibrado"],
    },
    no_recomendada_para: { estilos: ["explosivo"] },
    resumen:
      "La Skechers SKX Float es la apuesta de Skechers por la máxima protección contra impactos. mediasuela Hyper Burst + plantilla Hyper Burst Pro + TPU de sujeción + suela Goodyear. Pensada para aleros pesados y pívots móviles que necesitan cushion plush sin sacrificar respuesta. El gancho: comodidad de LeBron 22 con la ligereza de una zapa mid-top.",
    pros: [
      "Amortiguación excelente — la mejor de Skechers para basket",
      "El TPU de sujeción aporta estabilidad a una zapa de cushion",
      "Goodyear outsole — tracción + durabilidad",
      "Alternativa real a LeBron 22 a precio inferior",
    ],
    contras: [
      "Pesada-ish (380g) — no apta para guards rápidos",
      "Hype bajo vs gama LeBron — branding tradicional",
      "Distribución limitada — pedir online",
    ],
    veredicto:
      "Si terminas los partidos con las rodillas destrozadas y no quieres pagar lo que cuesta una LeBron, la SKX Float es la mejor compra de 2026 en max-cushion. Tecnología comparable a la flagship Nike, por menos dinero.",
    imagen_principal: "/shoes/skechers-skx-float.avif",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-09",
    oculto: true,
    precio_msrp_eur: 155,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0DC5JHFF5?tag=canchazapa-21", precio_actual: 92.7, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: SKX FLOAT-253000, cordones, «Caña media», en stock
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0DQ67VQV6?tag=canchazapa-21", precio_actual: 71.7, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-10-20" }, // 20-oct: 253001 es OTRA variante (cierre elástico; Skechers la describe «Low top collar»)
    ],
  },


  // ─── MOOLAH KICKS — marca 100% femenina (horma anatomica). genero=women.
  // No se venden en tiendas espanolas (solo moolahkicks.com EE.UU.) → enlace directo sin afiliado.
  {
    id: "moolah-neovolt-pro-v3",
    slug: "moolah-neovolt-pro-v3",
    marca: "Moolah Kicks",
    modelo: "Neovolt Pro V3",
    generacion: 3,
    año_lanzamiento: 2026,
    genero: "women",
    tecnologia_clave: ["Horma 100% femenina (talón estrecho, arco elevado)", "Cushion reactivo", "Tracción multidireccional"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 300,
    altura: "mid", // moolahkicks.com: "a mid-top profile"
    horma: "estrecha",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 8, amortiguacion: 7, respuesta: 8,
      soporte_lateral: 8, estabilidad: 8, peso_score: 10,
      durabilidad_outdoor: 6, ventilacion: 7,
    },
    categoria_principal: "responsive",
    tags: ["mujer", "moderna", "performance"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [45, 85],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen:
      "El modelo performance de referencia de Moolah Kicks, la única marca de baloncesto diseñada 100% sobre la anatomía del pie femenino: talón estrecho que evita el deslizamiento al saltar, arco elevado y horma slim. La V3 mejora cushion y tracción. La elección de la jugadora que quiere una zapatilla pensada para ella, no una de hombre reducida.",
    pros: ["Horma femenina real (talón estrecho, arco elevado): cero deslizamiento", "Court feel y reactividad de competición", "Tracción multidireccional fiable en parqué", "Diseñada por y para jugadoras"],
    contras: ["No se vende en tiendas españolas (compra en moolahkicks.com, EE.UU.)", "Sin programa de afiliados en España", "Horma 100% mujer: no apta para pie masculino"],
    veredicto:
      "Si eres jugadora y nunca has probado una zapatilla con horma femenina real, la diferencia en el ajuste del talón es enorme. La mejor opción anatómica del mercado — pero hay que importarla de EE.UU.",
    imagen_principal: "/shoes/moolah-neovolt-pro-v3.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-12",
    oculto: true,
    precio_msrp_eur: 125,
    links_compra: [
      { tienda: "moolahkicks", url: "https://moolahkicks.com/products/neovolt-pro-v3-cobalt-reign", precio_actual: 125, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-06-12" },
    ],
  },
  {
    id: "moolah-evolyte-elite",
    slug: "moolah-evolyte-elite",
    marca: "Moolah Kicks",
    modelo: "Evolyte Elite",
    generacion: 1,
    año_lanzamiento: 2026,
    genero: "women",
    tecnologia_clave: ["Horma 100% femenina (talón estrecho, arco elevado)", "Cushion premium", "Upper de altas prestaciones"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 310,
    altura: "low",
    horma: "estrecha",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",
    puntuaciones: {
      traccion: 8, amortiguacion: 8, respuesta: 8,
      soporte_lateral: 8, estabilidad: 8, peso_score: 10,
      durabilidad_outdoor: 6, ventilacion: 8,
    },
    categoria_principal: "responsive",
    tags: ["mujer", "moderna", "performance", "premium"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [45, 85],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen:
      "El tope de gama de Moolah Kicks: la propuesta premium de la marca 100% femenina, con la misma horma anatómica (talón estrecho, arco elevado) y materiales y cushion de mayor nivel. Para la jugadora que quiere lo mejor del mercado pensado para su pie.",
    pros: ["Horma femenina real con materiales premium", "Cushion y respuesta de gama alta", "Soporte y estabilidad de competición", "Construcción de calidad superior"],
    contras: ["Precio alto e importación desde EE.UU.", "No disponible en tiendas españolas ni con afiliado", "Horma 100% mujer: no apta para pie masculino"],
    veredicto:
      "La opción premium para la jugadora exigente que busca horma femenina real sin renunciar a materiales top. Si el presupuesto y la importación no son problema, es lo más completo del segmento mujer.",
    imagen_principal: "/shoes/moolah-evolyte-elite.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-12",
    oculto: true,
    precio_msrp_eur: 170,
    links_compra: [
      { tienda: "moolahkicks", url: "https://moolahkicks.com/products/evolyte-elite-cobalt-reign", precio_actual: 170, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-06-12" },
    ],
  },
  {
    id: "moolah-triple-double",
    slug: "moolah-triple-double",
    marca: "Moolah Kicks",
    modelo: "Triple Double",
    generacion: 1,
    año_lanzamiento: 2025,
    genero: "women",
    tecnologia_clave: ["Horma 100% femenina (talón estrecho, arco elevado)", "Cushion EVA", "Suela de goma"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 320,
    altura: "high", // moolahkicks.com: "the high-top Triple Double"
    horma: "estrecha",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 7, amortiguacion: 7, respuesta: 7,
      soporte_lateral: 7, estabilidad: 7, peso_score: 9,
      durabilidad_outdoor: 7, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["mujer", "budget"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [45, 85],
      estilos: ["equilibrado"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen:
      "El modelo de gama media de Moolah Kicks: misma horma 100% femenina de la marca a precio más accesible, con un perfil alto y estética llamativa. La puerta de entrada al calzado anatómico de mujer.",
    pros: ["Horma femenina real a precio medio", "High-top con soporte de tobillo", "Estética versátil y llamativa", "Buena durabilidad para uso regular"],
    contras: ["Cushion básico frente a la Neovolt/Evolyte", "Importación desde EE.UU. (sin venta ni afiliado en España)", "Horma 100% mujer: no apta para pie masculino"],
    veredicto:
      "La forma más asequible de probar la horma femenina de Moolah. Para la jugadora que quiere un ajuste pensado para su pie sin ir al tope de gama. El freno sigue siendo la importación.",
    imagen_principal: "/shoes/moolah-triple-double.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-12",
    oculto: true,
    precio_msrp_eur: 125,
    links_compra: [
      { tienda: "moolahkicks", url: "https://moolahkicks.com/products/triple-double-white-multi", precio_actual: 125, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-06-12" },
    ],
  },

  // ADIDAS EXHIBIT SELECT — línea 100% femenina de adidas (horma anatómica). genero=women.
  {
    id: "adidas-exhibit-select",
    slug: "adidas-exhibit-select",
    marca: "Adidas",
    modelo: "Exhibit Select Mid",
    generacion: 1,
    año_lanzamiento: 2024,
    genero: "women",
    tecnologia_clave: ["Horma 100% femenina (talón estrecho, arco elevado)", "Bounce full-length", "Bootie de neopreno", "Stretch bands midfoot"],
    predecesor_id: null,
    sucesor_id: null,
    peso_real_g: 320,
    altura: "mid",
    horma: "estrecha",
    drop_mm: 9,
    tipo_cierre: "cordones",
    material_superior: "synthetic",
    puntuaciones: {
      traccion: 7, amortiguacion: 7, respuesta: 7,
      soporte_lateral: 8, estabilidad: 8, peso_score: 9,
      durabilidad_outdoor: 6, ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["mujer", "estabilidad"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [45, 85],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen:
      "La respuesta de adidas al baloncesto femenino técnico: diseñada con mapas de presión y datos de movimiento de jugadoras WNBA sobre una horma anatómica femenina (más estrecha, menos volumen en antepié, arco elevado). Bootie de neopreno que abraza el empeine y Bounce full-length flexible desde el primer minuto, sin necesidad de rodaje. Es la zapatilla con la que adidas calza a sus jugadoras sin línea propia.",
    pros: [
      "Horma femenina real (estrecha, arco elevado)",
      "Flexible desde el primer uso (sin domar)",
      "Bounce cómodo y estable",
      "Disponible en España (Amazon)",
    ],
    contras: [
      "Cushion correcto pero no de gama alta",
      "Durabilidad outdoor moderada",
      "Horma estrecha: no apta para pie ancho",
    ],
    veredicto:
      "La opción de una multinacional con horma 100% femenina y disponibilidad real en España. Para la jugadora que quiere estabilidad y un ajuste pensado para su pie sin importar de EE.UU. Una de las pocas mujer-exclusivas que puedes comprar aquí.",
    imagen_principal: "/shoes/adidas-exhibit-select.webp",
    imagenes: [],
    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-06-13",
    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=adidas+exhibit+select+mid+mujer+baloncesto&tag=canchazapa-21", precio_actual: 87.88, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-13" },
    ],
  },

  // JORDAN HEIR SERIES — primera signature 100% femenina de Jordan Brand. genero=women.
  {
    id: "jordan-heir-series",
    slug: "jordan-heir-series",
    marca: "Jordan",
    modelo: "Heir Series",
    generacion: 1,
    año_lanzamiento: 2024,
    genero: "unisex",
    tecnologia_clave: ["Diseño basado en jugadoras WNBA", "Perfil bajo (court feel)", "Drop-in Cushlon 3.0 midsole", "Exterior foam layer", "Rubber herringbone traction"],
    predecesor_id: null,
    sucesor_id: "jordan-heir-series-2",
    peso_real_g: 320,
    altura: "low",
    horma: "estrecha",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "mesh",
    puntuaciones: {
      traccion: 8, amortiguacion: 7, respuesta: 9,
      soporte_lateral: 8, estabilidad: 8, peso_score: 9,
      durabilidad_outdoor: 6, ventilacion: 9,
    },
    categoria_principal: "responsive",
    tags: ["mujer", "moderna", "low-top"],
    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [45, 85],
      estilos: ["explosivo", "equilibrado", "tirador"],
    },
    no_recomendada_para: { posiciones: ["pivot"], estilos: ["potente"] },
    resumen:
      "La primera zapatilla de baloncesto 100% femenina de Jordan Brand: una silueta nueva creada exclusivamente con los insights de jugadoras de la WNBA, no una de hombre adaptada. Perfil bajo pegado al suelo para court feel y cortes rápidos, pensada para el juego de velocidad y agilidad del baloncesto femenino. Se vende como Women's (no unisex).",
    pros: [
      "Diseñada desde cero para el pie y el juego femenino",
      "Perfil bajo: court feel y cambios de ritmo rápidos",
      "Ligera y reactiva para guards",
      "Disponible en España (Forum Sport, Amazon)",
    ],
    contras: [
      "Cushion fino (Cushlon 3.0 drop-in): poca protección de impacto",
      "Tracción sufre con polvo: hay que limpiar la suela",
      "Corte bajo: soporte de tobillo justo",
    ],
    veredicto:
      "WearTesters la nombró la mejor Jordan de baloncesto de la temporada 2024-25 (8/10): ligera, reactiva, low-to-ground y con court feel y soporte de sobra. Una signature de mujer de verdad — y a buen precio en Forum, una compra redonda para la jugadora rápida de perímetro.",
    imagen_principal: "/shoes/jordan-heir-series.webp",
    imagenes: [],
    fuentes: [{ tipo: "weartesters", url: "https://weartesters.com/air-jordan-heir-review/" }],
    ultima_actualizacion: "2026-06-13",
    precio_msrp_eur: 110,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA54982068%2F", precio_actual: 87.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-29" },
      { tienda: "forumsport_es", url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fnike-zapatilla-baloncesto-jordan-heir-series-nero-fq3858-1001068836-p", precio_actual: 65.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-06-13" },
      { tienda: "amazon_es", url: "https://www.amazon.es/NIKE-Jordan-Sneaker-Mujer-Electric/dp/B0DP2TBZ6L?tag=canchazapa-21", precio_actual: 94.56, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-09-11" }, // w17 18-sep: Departamento Mujer (Wmns Heir Series)
    ],
  },

  // NUEVAS 2026 (sesion 38) - sucesoras de flagships que ya estaban en catalogo.
  // Scores: Ja 4 anclada a WearTesters 7.5; el resto estimacion editorial
  // (sin review numerica publicada a 24-ago-2026).

  // AIR JORDAN 41 - 41a signature, flagship Jordan Brand 2026-27
  {
    id: "jordan-41",
    slug: "jordan-41",
    marca: "Jordan",
    modelo: "Air Jordan 41",
    generacion: 41,
    año_lanzamiento: 2026,
    genero: "unisex",
    tecnologia_clave: ["ZoomX de longitud completa", "Zoom Strobel de longitud completa", "Zoom Air en el talón", "Placa de carbono + TPU", "Suela HART", "Upper 3D Nano Print Mesh"],
    predecesor_id: "jordan-40",
    sucesor_id: null,

    peso_real_g: 397,
    altura: "low",
    horma: "estrecha",
    drop_mm: 5,
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 10,
      amortiguacion: 10,
      respuesta: 9,
      soporte_lateral: 9,
      estabilidad: 8,
      peso_score: 6,
      durabilidad_outdoor: 8,
      ventilacion: 6,
    },
    categoria_principal: "cushion-focused",
    tags: ["signature", "tope-de-gama", "moderna"],

    ideal_para: {
      posiciones: ["alero", "escolta", "ala-pivot"],
      peso_jugador_kg: [70, 105],
      estilos: ["equilibrado", "explosivo", "potente"],
      lesiones_compatibles: ["rodillas"],
    },
    no_recomendada_para: {
      posiciones: ["base"],
    },

    resumen:
      "La 41ª de la saga, con tracción de las mejores del mercado y una amortiguación muy reactiva: ZoomX de longitud completa, Zoom Air en el talón y Zoom Strobel encima. Más viva y menos blanda que la 39 y la 40. Su punto débil es la placa, que llega demasiado al antepié y le quita flexibilidad.",
    pros: [
      "Tracción de primer nivel en cualquier estado de pista (WearTesters la compara con la Kobe 9 y la Air Jordan XX8)",
      "ZoomX + Zoom Strobel: rebote rápido, menos blando que el de la 39 y la 40",
      "Upper fino, flexible y cómodo gracias al acolchado interior",
      "Suela HART, resistente también en exterior",
    ],
    contras: [
      "La placa de torsión entra en el antepié y resta flexibilidad",
      "Calce ceñido: si tienes el pie ancho, pruébatela antes de comprar",
      "Algún deslizamiento ocasional del talón",
      "El acolchado del upper limita la ventilación",
    ],
    veredicto:
      "Si buscas agarre y amortiguación es de lo mejor del año, y WearTesters le da un 9/10. Si prefieres un antepié que se doble con libertad, mira otra: esa rigidez es lo que le impide ser redonda. Se vende en la tienda de Nike en España, sin afiliado nuestro.",

    imagen_principal: "/shoes/jordan-41.webp",
    imagenes: [],

    fuentes: [{ tipo: "weartesters", url: "https://weartesters.com/air-jordan-41-performance-review/", score_original: "9/10", fecha: "2026-11-02" }],
    ultima_actualizacion: "2026-11-02",
    precio_msrp_eur: 199.99,
    links_compra: [
      { tienda: "nike_es", url: "https://www.nike.com/es/t/air-jordan-41-ruby-zapatillas-de-baloncesto-7tNpGhRr/HV6474-601", precio_actual: 199.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-11-02" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=air+jordan+41+baloncesto&tag=canchazapa-21", precio_actual: 209.99, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-08-24" },
    ],
  },

  // JORDAN TATUM 5 y LEBRON WITNESS X: sin reseñas a 2-nov-2026, nota editorial anclada a su predecesora
  {
    id: "jordan-tatum-5",
    slug: "jordan-tatum-5",
    marca: "Jordan",
    modelo: "Tatum 5",
    generacion: 5,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Jayson Tatum",
    tecnologia_clave: ["Cushlon 3.0", "Air Zoom en el antepié", "Correa de estabilidad en el mediopié", "Upper moldeado + malla", "Suela de espiga"],
    predecesor_id: "jordan-tatum-4",
    sucesor_id: null,

    peso_real_g: 369, // dato de Nike para la versión PF (UK 8, «approx. 368.5 g»); sin laboratorio
    altura: "low",
    horma: "estrecha",
    drop_mm: 8, // HEREDADO de la Tatum 4, Nike no lo publica
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",

    puntuaciones: {
      traccion: 8,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 7,
      durabilidad_outdoor: 5,
      ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["trending","low-top", "signature", "versatil", "reactiva"],

    ideal_para: {
      posiciones: ["alero", "escolta", "base"],
      peso_jugador_kg: [65, 100],
      estilos: ["equilibrado", "explosivo", "tirador"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
    },

    resumen:
      "La quinta de Jayson Tatum mantiene la receta de la 4, Cushlon 3.0 con Air Zoom en el antepié, y estrena la primera correa de la línea: pasa bajo los cordones, sujeta la lengüeta y refuerza los cortes. WearTesters destaca su amortiguación y su agarre, y avisa de que el mediopié puede apretar.",
    pros: [
      "Air Zoom en el antepié sobre Cushlon 3.0, la combinación que funcionó en la Tatum 4",
      "Correa de mediopié ajustable para una sujeción más firme",
      "Suela de espiga, un dibujo clásico de tracción",
      "La vende El Corte Inglés, con todas las tallas de adulto habituales",
    ],
    contras: [
      "El mediopié puede llegar a hacer daño: conviene probarla antes",
      "Materiales sintéticos sencillos para su precio",
      "Las suelas translúcidas cogen polvo: hay que limpiarlas",
    ],
    veredicto:
      "Buena opción para aleros y escoltas que quieren amortiguación y agarre, siempre que el ajuste del mediopié no les moleste.",

    imagen_principal: "/shoes/jordan-tatum-5.webp",
    imagenes: [],

    fuentes: [{ tipo: "weartesters", url: "https://weartesters.com/jordan-tatum-5-performance-review/" }],
    ultima_actualizacion: "2026-12-15",

    precio_msrp_eur: 129.99,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA58882916-negro-pr-zapatillas-de-baloncesto-de-adulto-jordan-tatum-5-jordan%2F", precio_actual: 129.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
    ],
  },
  {
    id: "nike-lebron-witness-10",
    slug: "nike-lebron-witness-10",
    marca: "Nike",
    modelo: "LeBron Witness X",
    generacion: 10,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "LeBron James",
    tecnologia_clave: ["Cushlon 3.0", "Suela de goma perforada", "Upper minimalista"],
    predecesor_id: "nike-lebron-witness-9",
    sucesor_id: null,

    peso_real_g: 428, // ESTIMADO: el de laboratorio de la Witness 9; Nike no publica el de la X
    altura: "low",
    horma: "normal",
    drop_mm: 6, // HEREDADO de la Witness 9, Nike no lo publica
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 8,
      amortiguacion: 8,
      respuesta: 7,
      soporte_lateral: 7,
      estabilidad: 8,
      peso_score: 5,
      durabilidad_outdoor: 5,
      ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["signature", "presupuesto", "value-premium"],

    ideal_para: {
      posiciones: ["alero", "ala-pivot", "pivot"],
      peso_jugador_kg: [75, 110],
      estilos: ["potente", "equilibrado"],
    },
    no_recomendada_para: {
      estilos: ["explosivo"],
    },

    resumen:
      "La Witness más sencilla de los últimos años: upper minimalista y mediasuela de Cushlon 3.0, en lugar del ReactX de la Witness 9, sobre una suela de goma perforada para que la espuma trabaje. Todavía sin reseñas de rendimiento.",
    pros: [
      "Mediasuela Cushlon 3.0 de longitud completa",
      "Upper minimalista que Nike plantea para moverse con libertad",
      "Precio contenido para una zapatilla de LeBron",
    ],
    contras: [
      "Todavía SIN review de rendimiento publicada: la nota es una estimación",
      "Peso sin confirmar: el dato es el de la Witness 9",
      "Sin unidad Air Zoom",
    ],
    veredicto:
      "La opción económica de la línea LeBron, con una receta distinta a la de la Witness 9. La nota es una estimación nuestra basada en su predecesora y en los datos de Nike; la revisaremos cuando WearTesters o HoopsGeek la analicen.",

    imagen_principal: "/shoes/nike-lebron-witness-10.webp",
    imagenes: [],

    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-11-02",

    precio_msrp_eur: 99.99,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA58884383-negro-pr-zapatillas-de-baloncesto-de-adulto-lebron-witness-10-nike%2F", precio_actual: 99.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
    ],
  },

  // NIKE JA 4 - 4a signature de Ja Morant, guard 2026
  {
    id: "nike-ja-4",
    slug: "nike-ja-4",
    marca: "Nike",
    modelo: "Ja 4",
    generacion: 4,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Ja Morant",
    tecnologia_clave: ["Cushlon 3.0 full-length", "Sockliner ZoomX", "TPU JA-Frame", "Tracción multidireccional"],
    predecesor_id: "nike-ja-3",
    sucesor_id: null,

    peso_real_g: 392,
    altura: "low",
    horma: "estrecha",
    drop_mm: 8,
    tipo_cierre: "cordones",
    material_superior: "synthetic+tpu",

    puntuaciones: {
      traccion: 9,
      amortiguacion: 6,
      respuesta: 9,
      soporte_lateral: 9,
      estabilidad: 9,
      peso_score: 6,
      durabilidad_outdoor: 5,
      ventilacion: 5,
    },
    categoria_principal: "responsive",
    tags: ["signature", "guard", "explosivo", "moderna"],

    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 90],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: {
      posiciones: ["pivot", "ala-pivot"],
      estilos: ["potente"],
      lesiones: ["rodillas"],
    },

    resumen:
      "WearTesters le da 7.5/10. La Ja 4 cambia de prioridad respecto a la Ja 3: gana muchísimo en contención (TPU JA-Frame, outrigger lateral, upper de doble horma) y pierde en amortiguación, porque el ZoomX se queda solo en la plantilla y la mediasuela pasa a ser Cushlon 3.0 a secas. Más firme y más estable, menos viva.",
    pros: [
      "Tracción excelente en pista (nubs triangulares por toda la suela)",
      "Salto enorme en soporte lateral y contención frente a la Ja 3",
      "Muy estable: placa TPU de mediopié + outrigger",
      "Sale más barata que la Ja 3 en Nike ES",
    ],
    contras: [
      "Amortiguación recortada: el ZoomX baja a plantilla, ya no va en mediasuela",
      "Materiales poco premium para el precio",
      "Ventilación escasa",
      "Horma estrecha de antepié: pie ancho debe subir media talla",
      "No recomendada para outdoor continuado",
    ],
    veredicto:
      "Si buscas bloqueo lateral y sensación firme de pista, es una mejora clara sobre la Ja 3. Si lo que te gustaba de la Ja 3 era el rebote del ZoomX, ésta te va a saber a poco.",

    imagen_principal: "/shoes/nike-ja-4.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/nike-ja-4-review/", score_original: "7.5/10" },
    ],
    ultima_actualizacion: "2026-08-24",
    precio_msrp_eur: 129.99,
    links_compra: [
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-nike-ja-4-phantom.html", precio_actual: 149.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: Phantom, 8 tallas; enlazada por decisión del usuario aunque Nike sea más barata
      { tienda: "nike_es", url: "https://www.nike.com/es/t/ja-4-nightmare-zapatillas-de-baloncesto-XqVUV1MG/IM4135-405", precio_actual: 129.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-08-24" },
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=nike+ja+4+baloncesto&tag=canchazapa-21", precio_actual: 129.99, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-08-24" },
    ],
  },

  // NIKE GIANNIS FREAK 8 - 8a signature de Giannis, ReactX de largo completo
  {
    id: "nike-giannis-freak-8",
    slug: "nike-giannis-freak-8",
    marca: "Nike",
    modelo: "Giannis Freak 8",
    generacion: 8,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Giannis Antetokounmpo",
    tecnologia_clave: ["ReactX full-length", "Contrafuerte de talón reforzado", "Tracción Giannis"],
    predecesor_id: "nike-giannis-freak-7",
    sucesor_id: null,

    peso_real_g: 375,
    altura: "low",
    horma: "normal",
    drop_mm: 6,
    tipo_cierre: "cordones",
    material_superior: "synthetic",

    puntuaciones: {
      traccion: 9,
      amortiguacion: 8,
      respuesta: 7,
      soporte_lateral: 8,
      estabilidad: 9,
      peso_score: 7,
      durabilidad_outdoor: 5,
      ventilacion: 7,
    },
    categoria_principal: "balanced",
    tags: ["trending","signature", "value", "moderna"],

    ideal_para: {
      posiciones: ["alero", "ala-pivot", "pivot"],
      peso_jugador_kg: [75, 110],
      estilos: ["potente", "equilibrado"],
      lesiones_compatibles: ["rodillas"],
    },
    no_recomendada_para: {
      posiciones: ["base"],
    },

    resumen:
      "Giro de receta en la saga: la Freak 8 sustituye el Cushlon 3.0 de la Freak 7 por ReactX de largo completo (13% más retorno de energía que el React clásico). Más ligera y más blanda, pero sin unidad Zoom ni placa, así que pierde chispa. Salió el 1 de agosto de 2026 y sigue siendo la flagship más barata de Nike.",
    pros: [
      "Relación tech/precio difícil de batir en una signature",
      "ReactX de largo completo: más blanda que la Freak 7",
      "Base ancha y baja: muy estable para jugadores grandes",
    ],
    contras: [
      "Sin Zoom Air ni placa: respuesta más apagada por la espuma blanda",
      "Corte low: poca sujeción de tobillo",
      "Goma de interior: el outdoor la castiga",
      "Sin review de rendimiento publicada: score estimado",
    ],
    veredicto:
      "El value pick de Nike para aleros y pívots que priorizan amortiguación a buen precio. Si lo tuyo es la respuesta, la Freak 7 (o su rebaja) sigue siendo mejor compra.",

    imagen_principal: "/shoes/nike-giannis-freak-8.webp",
    imagenes: [],

    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/nike-giannis-freak-8/" },{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-08-24",
    precio_msrp_eur: 114.99,
    links_compra: [
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA58884313-azul-pr-zapatillas-de-baloncesto-de-adulto-giannis-freak-8-nike%2F", precio_actual: 114.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
      { tienda: "nike_es", url: "https://www.nike.com/es/t/giannis-freak-8-zapatillas-de-baloncesto-UnMjh9X7/IQ7703-400", precio_actual: 114.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-12-15" }, // 15-dic: 17 tallas en Nike ES; El Corte Inglés agotada
      { tienda: "amazon_es", url: "https://www.amazon.es/s?k=nike+giannis+freak+8&tag=canchazapa-21", precio_actual: 114.99, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-08-24" },
      { tienda: "elcorteingles_es", url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdeportes%2FA200906839-negro-pr-zapatillas-de-baloncesto-de-hombre-giannis-freak-8-nike%2F", precio_actual: 114.99, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-04" }, // 2026-10-04: w28 ECI adulto, 10 de 13 tallas
    ],
  },

  // ADIDAS AE 3 - 3a de Anthony Edwards. PROXIMAMENTE: sale el 15-sep-2026.
  // OJO: en la sesion 26 se borro una "AE 3" fantasma que entonces NO existia.
  // Esta si es real (adidas la anuncio en 2026). No confundir con aquella.
  {
    id: "adidas-ae-3",
    slug: "adidas-ae-3",
    marca: "Adidas",
    modelo: "AE 3",
    generacion: 3,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Anthony Edwards",
    tecnologia_clave: ["Hyperboost", "Placa de mediopié", "Upper mesh + jaula TPU"],
    predecesor_id: "adidas-ae-2",
    sucesor_id: null,

    peso_real_g: 425, // RunRepeat, laboratorio (2-nov-2026)
    altura: "low",
    horma: "normal",
    drop_mm: 7,
    tipo_cierre: "cordones",
    material_superior: "mesh+tpu",

    puntuaciones: {
      traccion: 9,
      amortiguacion: 9,
      respuesta: 9,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 5,
      durabilidad_outdoor: 3,
      ventilacion: 8,
    },
    categoria_principal: "responsive",
    tags: ["trending","signature", "guard", "explosivo", "moderna"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [65, 100],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
    },

    resumen:
      "La primera zapatilla de baloncesto del mercado con Hyperboost, la espuma nueva de adidas: perlas supercríticas fusionadas que dan un 22% más de retorno de energía que el Lightstrike Pro. Abandona el Lightstrike de la AE 1 y la AE 2, va en corte low y suma placa de mediopié. Debuta el 15 de septiembre de 2026 en el colorway Cold Blooded.",
    pros: [
      "Estreno de Hyperboost en baloncesto: +22% de retorno frente a Lightstrike Pro",
      "Placa de mediopié para dar snap y torsión controlada",
      "Precio contenido para una flagship signature",
      "La AE 1 y la AE 2 son de lo mejor puntuado del catálogo; la plataforma viene avalada",
    ],
    contras: [
      "Evolución continuista: si ya tienes la AE 2, el salto es pequeño",
      "Corte low: poca sujeción de tobillo",
      "Hyperboost pesa más que Lightstrike, y el peso de la ficha sigue sin medir",
    ],
    veredicto:
      "Es una evolución, no una revolución: cambia el diseño y estrena Hyperboost, pero conserva la horma y el equilibrio entre amortiguación y estabilidad que hicieron buena a la línea. WearTesters le da un 8,5/10 y la ve como la tercera acertada seguida de la saga. Para bases y escoltas que quieren una low reactiva y fiable.",

    imagen_principal: "/shoes/adidas-ae-3.webp",
    imagenes: [],

    fuentes: [
      { tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/adidas-ae-3/" },{ tipo: "weartesters", url: "https://weartesters.com/adidas-anthony-edwards-3-review/", score_original: "8.5/10", fecha: "2026-10-19" }],
    ultima_actualizacion: "2026-08-24",
    precio_msrp_eur: 130,
    links_compra: [
      { tienda: "adidas_es", url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Fzapatilla-anthony-edwards-3%2FKH8537.html", precio_actual: 130, disponible: false, tiene_afiliado: true, ultima_verificacion: "2026-12-15" }, // 15-dic: AGOTADA en la página de adidas.es
      { tienda: "fuikaomar_es", url: "https://deals.fuikaomar.es/c?c=37834&m=12&a=511170&r=&u=https%3A%2F%2Fwww.fuikaomar.es%2Fzapatillas-adidas-anthony-edwards-3-snow-camo.html", precio_actual: 129.9, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-04" }, // 2026-10-04: colorway Snow Camo, caña baja, 6 tallas (41 1/3-46 2/3)
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/adidas/anthony-edwards-3-cold-blooded-sky-tint-bliss-blue-tech-grey-met.", precio_actual: 129.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" }, // 2026-10-04: JSON-LD InStock, SKU KH8537
      { tienda: "atmosfera_sport", url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fadidas%2Fzapatillas-de-baloncesto-adidas-anthony-edwards-3-rojo-hombre-184985.html", precio_actual: 109.90, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-10-21" }, // 21-oct: 10 tallas (41 1/3 a 47 1/3)
    ],
  },

  {
    id: "361-zen-8",
    slug: "361-zen-8",
    marca: "361°",
    modelo: "Zen 8",
    generacion: 8,
    año_lanzamiento: 2026,
    genero: "unisex",
    tecnologia_clave: ["Upper de punto biomimético", "Mediasuela dual (hasta 70% de rebote)", "Suela reforzada para exterior"],
    predecesor_id: "361-zen-7",
    sucesor_id: null,

    // ⚠ Peso ESTIMADO: 361sport.com no publica el dato en la ficha del
    // producto. Estimación editorial a partir de la Zen 7 (395g, medida de
    // fabricante), ajustada al alza por la mediasuela DUAL nueva (más
    // volumen de espuma que el QU!KFOAM Lite de una sola capa).
    peso_real_g: 400,
    altura: "low",
    horma: "normal",
    drop_mm: 9, // heredado de la Zen 7: 361° tampoco lo publica para la Zen 8
    tipo_cierre: "cordones",
    material_superior: "knit",

    puntuaciones: {
      traccion: 8, amortiguacion: 8, respuesta: 8,
      soporte_lateral: 8, estabilidad: 7, peso_score: 6,
      durabilidad_outdoor: 9, ventilacion: 8,
    },
    categoria_principal: "balanced",
    tags: ["china-brand", "outdoor", "value", "todas-posiciones"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero", "ala-pivot"],
      peso_jugador_kg: [70, 100],
      estilos: ["equilibrado", "potente"],
    },
    no_recomendada_para: { estilos: ["explosivo"] },

    resumen:
      "Sucesora directa de la Zen 7: sube a un upper de punto biomimético y estrena una mediasuela DUAL con hasta un 70% de rebote, sin perder la vocación todoterreno interior/exterior de la línea. 361° la vende en su tienda oficial (361sport.com/es-es) con 8 colorways de lanzamiento, pero todavía no ha llegado a ninguna tienda afiliada en España.",
    pros: [
      "Mediasuela DUAL con hasta 70% de rebote — mejora directa sobre la espuma CQT de la Zen 7",
      "Upper de punto biomimético: más transpirable que el mesh+TPU de la generación anterior",
      "Construcción pensada para exterior, como toda la línea Zen",
      "8 colorways de lanzamiento ya disponibles en tienda oficial",
    ],
    contras: [
      "Peso ESTIMADO: 361sport no publica el dato de fábrica",
      "Sin tienda afiliada en España todavía — solo se puede comprar en 361sport.com",
      "Sin review independiente (WearTesters/RunRepeat/HoopsGeek), score editorial",
    ],
    veredicto:
      "Si la Zen 7 te convenció por su durabilidad en exterior, la Zen 8 es una mejora directa en cushion y transpirabilidad. Sin tienda afiliada en España todavía: toca comprar en la web oficial de 361° y asumir el IVA de importación.",

    imagen_principal: "/shoes/361-zen-8.webp",
    imagenes: [],

    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-09-11",
    precio_msrp_eur: 130,
    links_compra: [
      { tienda: "361sport", url: "https://361sport.com/es-es/products/zen-8-be-water", precio_actual: 130, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22", nota: "Envía desde fuera de la UE y sin IOSS: el IVA (21%) y la gestión de aduana los pagas al recibir, aparte del precio." }, // w25 21-sep: tienda oficial de la marca. JSON-LD de primer nivel, InStock, 14 de 19 tallas
    ],
  },

  {
    id: "361-ag-6",
    slug: "361-ag-6",
    marca: "361°",
    modelo: "AG 6",
    generacion: 6,
    año_lanzamiento: 2026,
    genero: "unisex",
    signature_player: "Aaron Gordon",
    tecnologia_clave: ["Suela Diamond Grip", "Zonas de rebote Soaring Area en antepié", "Mediasuela C-Flow", "Chasis TPU anti-torsión 3D"],
    predecesor_id: null,
    sucesor_id: "361-ag-7",

    // ⚠ Peso ESTIMADO: 361sport.com no publica el dato en la ficha del
    // producto, y es línea nueva (sin AG 5 en catálogo del que partir).
    // Estimación editorial anclada al resto de modelos 361° del catálogo
    // (Joker 1/2, Zen 7: 390-395g de fabricante).
    peso_real_g: 390,
    altura: "low",
    horma: "normal",
    drop_mm: 9, // sin dato oficial: heredado del resto del catálogo 361° (Zen/Joker)
    tipo_cierre: "cordones",

    puntuaciones: {
      traccion: 8, amortiguacion: 8, respuesta: 9,
      soporte_lateral: 9, estabilidad: 9, peso_score: 6,
      durabilidad_outdoor: 9, ventilacion: 6,
    },
    categoria_principal: "responsive",
    tags: ["china-brand", "signature", "explosivo"],

    ideal_para: {
      posiciones: ["alero", "ala-pivot", "pivot"],
      peso_jugador_kg: [80, 110],
      estilos: ["explosivo", "potente"],
    },
    no_recomendada_para: { posiciones: ["base"], estilos: ["tirador"] },

    resumen:
      "Sexta signature de Aaron Gordon con 361°, que fichó a Gordon como embajador junto a Nikola Jokić. Suela Diamond Grip para paradas y cambios de dirección en toda la cancha, zonas de rebote 'Soaring Area' en el antepié pensadas para el despegue explosivo, mediasuela C-Flow que reduce el impacto en la rodilla, y chasis TPU anti-torsión 3D para estabilidad. Verificada en venta en 361sport.com/es-es (tienda oficial), con varios colorways de lanzamiento (incluido un 'Black Mamba').",
    pros: [
      "Suela Diamond Grip pensada específicamente para paradas y cambios de dirección",
      "Zonas de rebote en el antepié para el juego explosivo de Gordon",
      "Chasis TPU anti-torsión 3D — soporte lateral fuerte sobre el papel",
      "Precio de signature shoe contenido",
    ],
    contras: [
      "Peso ESTIMADO: 361sport no publica el dato de fábrica",
      "Sin tienda afiliada en España todavía — solo se puede comprar en 361sport.com",
      "Tracción sensible al polvo: hay que limpiar la suela a menudo",
      "Pisada firme: no es mullida para jugadores pesados",
      "Línea nueva sin generaciones anteriores en el catálogo con las que comparar",
    ],
    veredicto:
      "Con suela Diamond Grip, zonas de rebote explosivo y un chasis anti-torsión, apunta a un perfil de alero/ala-pívot potente y explosivo — coherente con el juego de Aaron Gordon. HoopsGeek la agrega en 8,3/10 con cuatro reviews: muy estable y con buena sujeción, amortiguación firme y reactiva, y una suela de goma dura que aguanta bien el exterior. Sin tienda afiliada en España: toca comprar en 361sport.com y asumir el IVA de importación.",

    imagen_principal: "/shoes/361-ag-6.webp",
    imagenes: [],

    fuentes: [{ tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/361-ag-6/", fecha: "2026-10-19" }],
    ultima_actualizacion: "2026-09-11",
    precio_msrp_eur: 110,
    links_compra: [
      { tienda: "361sport", url: "https://361sport.com/es-es/products/ag-6-ag-ion", precio_actual: 110, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22", nota: "Envía desde fuera de la UE y sin IOSS: el IVA (21%) y la gestión de aduana los pagas al recibir, aparte del precio." }, // w25: colorway "Ion AG", 9 de 15 tallas. El "Black Mamba" vale lo mismo pero solo le quedan 2
    ],
  },

  // ─────────────────────────────────────────────────────────
  // 245. REEBOK ANGEL REESE 1 — Debut de signature femenina
  // ─────────────────────────────────────────────────────────
  {
    id: "reebok-angel-reese-1",
    slug: "reebok-angel-reese-1",
    marca: "Reebok",
    modelo: "Angel Reese 1",
    generacion: 1,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Angel Reese",
    tecnologia_clave: ["ERS (Energy Return System) nitrogen-infused foam", "Doble pod de amortiguación en EVA", "Herringbone modificado"],
    predecesor_id: null,
    sucesor_id: null,

    // ⚠ Peso ESTIMADO: WearTesters no publica el dato en gramos y Reebok
    // tampoco lo lista en ficha. Anclado a reebok-engine-a (400g, misma
    // plataforma ERS nitrogen foam) ajustado a la baja por ser un perfil
    // algo más bajo de caña.
    peso_real_g: 385,
    altura: "low",
    horma: "normal",
    drop_mm: 8, // sin dato oficial: heredado de reebok-engine-a, misma plataforma ERS
    tipo_cierre: "cordones",
    material_superior: "mesh+synthetic",

    puntuaciones: {
      traccion: 8,
      amortiguacion: 9,
      respuesta: 8,
      soporte_lateral: 7,
      estabilidad: 7,
      peso_score: 7,
      durabilidad_outdoor: 6,
      ventilacion: 8,
    },
    categoria_principal: "cushion-focused",
    tags: ["signature", "moderna", "reebok-performance", "angel-reese", "cushion", "mujer"],

    ideal_para: {
      posiciones: ["alero", "ala-pivot", "escolta"],
      peso_jugador_kg: [70, 100],
      estilos: ["equilibrado", "potente"],
    },
    no_recomendada_para: {
      posiciones: ["base"],
      estilos: ["explosivo"],
    },

    resumen:
      "Debut de Angel Reese como signature de Reebok. Monta el sistema ERS con foam infusionado en nitrógeno de la Engine A, repartido en dos grandes pods en antepié y talón, sobre una suela de estilo EVA con patrón de tracción muy similar al de la Engine A. WearTesters la valora en 9/10: la amortiguación es 'la característica estrella' del modelo, con una sensación cómoda y protegida sin sentirse blanda ni lenta.",
    pros: [
      "Amortiguación ERS nitrogen foam muy protegida, la mejor cualidad del modelo",
      "Tracción fiable en pista cubierta gracias al patrón heredado de la Engine A",
      "Upper transpirable que mezcla diseño moderno y clásico",
      "Precio de signature contenido frente a las grandes marcas",
    ],
    contras: [
      "Peso estimado: la marca no lo publica",
      "Soporte lateral algo justo — le falta rigidez torsional según WearTesters",
      "Calza grande: conviene bajar media talla",
      "Goma de exterior blanda, se desgasta rápido fuera de pista cubierta",
    ],
    veredicto:
      "Un debut sólido para Reebok y para Angel Reese: la cushioning ERS convence y la tracción es de fiar, aunque el soporte lateral pide un pelín más de firmeza. Buena opción para aleros y ala-pívots que priorizan comodidad y protección de impacto sobre reactividad pura.",

    imagen_principal: "/shoes/reebok-angel-reese-1.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/reebok-angel-reese-1-performance-review/", score_original: "9/10" },
    ],
    ultima_actualizacion: "2026-09-14",
    precio_msrp_eur: 140,
    links_compra: [
      { tienda: "reebok_es", url: "https://www.reebok.eu/es-es/products/angel-reese-1-100272893-272893", precio_actual: 140, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-09-18" },
      { tienda: "amazon_es", url: "https://www.amazon.es/dp/B0FBFY4L1M?tag=canchazapa-21", precio_actual: 68.14, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-11-02" },
    ],
  },

  // ─────────────────────────────────────────────────────────
  // 246. EQLZ 247 NXT — Marca nueva, plataforma Pebax de bajo perfil
  // ─────────────────────────────────────────────────────────
  {
    id: "eqlz-247-nxt",
    slug: "eqlz-247-nxt",
    marca: "EQLZ",
    modelo: "247 NXT",
    año_lanzamiento: 2026,
    genero: "unisex",
    tecnologia_clave: ["Pebax supercritical foam (EVA carrier)", "Plataforma de bajo perfil", "Goma de tracción de agarre alto"],
    predecesor_id: null,
    sucesor_id: null,

    // ⚠ Peso ESTIMADO: ni EQLZ ni WearTesters publican el dato en gramos.
    // Es marca nueva sin generación anterior en catálogo; estimado por
    // categoría (low-top responsive, plataforma cercana al suelo).
    peso_real_g: 325,
    altura: "low",
    horma: "normal",
    drop_mm: 7, // sin dato oficial: estimado por la plataforma Pebax de bajo perfil, sin generación anterior en catálogo
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 9,
      amortiguacion: 8,
      respuesta: 9,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 9,
      durabilidad_outdoor: 5,
      ventilacion: 7,
    },
    categoria_principal: "responsive",
    tags: ["marca-nueva", "moderna", "value-premium", "explosivo"],

    ideal_para: {
      posiciones: ["base", "escolta"],
      peso_jugador_kg: [60, 90],
      estilos: ["explosivo", "equilibrado"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },

    resumen:
      "La 247 NXT de la marca emergente EQLZ mantiene el foam Pebax supercrítico con carcasa de EVA de la 247 original pero baja la plataforma para dar más sensación de pista, sin sacrificar apenas protección de impacto. WearTesters le da 9/10 y destaca 'tracción excelente' y un ajuste y soporte de primer nivel.",
    pros: [
      "Tracción excelente según WearTesters",
      "Buen equilibrio entre protección de impacto y sensación de pista",
      "Ajuste y soporte destacados para el segmento",
      "Precio competitivo dentro de las marcas emergentes",
    ],
    contras: [
      "Peso estimado: la marca no lo publica",
      "Goma de exterior poco durable en pistas rugosas",
      "Disponibilidad muy limitada en España — solo importación o KicksCrew",
      "Marca sin trayectoria: sin historial de durabilidad a largo plazo",
    ],
    veredicto:
      "WearTesters le da 9/10: tracción de primer nivel y un conjunto muy equilibrado para bases y escoltas que buscan reactividad. El freno es la disponibilidad — hoy solo se compra importando o vía KicksCrew.",

    imagen_principal: "/shoes/eqlz-247-nxt.webp",
    imagenes: [],

    fuentes: [
      { tipo: "weartesters", url: "https://weartesters.com/eqlz-247-nxt-performance-review/", score_original: "9/10" },
    ],
    ultima_actualizacion: "2026-09-14",
    oculto: true,
    precio_msrp_eur: 104.95,
    links_compra: [
    ],
  },

  // ─────────────────────────────────────────────────────────
  // 247. LI-NING JB4 — Signature de Jimmy Butler, Boom + carbono
  // ─────────────────────────────────────────────────────────
  {
    id: "lining-jb4",
    slug: "lining-jb4",
    marca: "Li-Ning",
    modelo: "JB4",
    generacion: 4,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Jimmy Butler",
    tecnologia_clave: ["Li-Ning BOOM foam de longitud completa", "Placa de carbono", "Caña baja"],
    predecesor_id: null,
    sucesor_id: null,

    // ⚠ Peso ESTIMADO: ni Li-Ning ni las tiendas publican el dato en gramos.
    // Anclado a lining-gamma-2 (280g), misma plataforma BOOM foam + placa
    // de carbono de longitud completa.
    peso_real_g: 280,
    altura: "low",
    horma: "estrecha",
    drop_mm: 7, // sin dato oficial: heredado de lining-gamma-2, misma plataforma BOOM + carbono
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 10,
      amortiguacion: 9,
      respuesta: 9,
      soporte_lateral: 10,
      estabilidad: 9,
      peso_score: 10,
      durabilidad_outdoor: 2,
      ventilacion: 6,
    },
    categoria_principal: "responsive",
    tags: ["signature", "china-brand", "moderna", "explosivo"],

    ideal_para: {
      posiciones: ["base", "escolta", "alero"],
      peso_jugador_kg: [70, 110],
      estilos: ["explosivo", "equilibrado", "potente"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: [],
    },

    resumen:
      "Cuarta signature de Jimmy Butler con Li-Ning. Monta BOOM foam de longitud completa con placa de carbono, la misma familia tecnológica que la Gamma 2, en un perfil de caña baja. Se vende en España en Basketball Emotion y AliExpress.",
    pros: [
      "BOOM foam de longitud completa + placa de carbono, tecnología de gama alta",
      "Se vende en España con stock real (Basketball Emotion)",
      "Precio muy competitivo para la tecnología que monta",
      "Perfil de caña baja pensado para explosividad",
    ],
    contras: [
      "Peso estimado: ni la marca ni las tiendas lo publican",
      "Upper rígido y poco flexible; horma estrecha con puntera afilada",
      "No sirve para exterior: suela de surcos poco profundos",
      "Marca poco conocida en Europa, sin red de servicio técnico local",
          ],
    veredicto:
      "Con la misma base que hizo destacar a la Gamma 2 (BOOM de longitud completa y placa de carbono entera), las reviews la sitúan entre las más agarradas y estables del mercado: HoopsGeek, 8,7/10 con cuatro análisis y un 9,8 en tracción. Rinde para jugadores pesados y cortes agresivos; a cambio, upper rígido, horma estrecha y nada de exterior. Se compra hoy en España sin necesidad de importar.",

    imagen_principal: "/shoes/lining-jb4.webp",
    imagenes: [],

    fuentes: [{ tipo: "hoops-geek", url: "https://www.thehoopsgeek.com/shoe-reviews/li-ning-jb-4/", fecha: "2026-10-19" }],
    ultima_actualizacion: "2026-09-14",
    // ⚠ MSRP ESTIMADO: no hay tarifa oficial en € (1199 CNY sin confirmar
    // en tienda oficial). Aproximado al precio real de venta en España.
    precio_msrp_eur: 120,
    links_compra: [
      { tienda: "basketballemotion_es", url: "https://www.basketballemotion.com/es/comprar/zapatillas/li-ning/jimmy-butler-4-robin-blue", precio_actual: 98.99, disponible: true, tiene_afiliado: false, ultima_verificacion: "2026-10-22" },
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005012876628910.html", precio_actual: 122.39, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-14" },
    ],
  },

  // ─────────────────────────────────────────────────────────
  // 248. PEAK AW4 — Signature de Andrew Wiggins, plataforma TaiChi
  // ─────────────────────────────────────────────────────────
  {
    id: "peak-aw4",
    slug: "peak-aw4",
    marca: "Peak",
    modelo: "AW4",
    generacion: 4,
    año_lanzamiento: 2025,
    genero: "unisex",
    signature_player: "Andrew Wiggins",
    tecnologia_clave: ["Plataforma TaiChi de amortiguación", "Caña baja"],
    predecesor_id: null,
    sucesor_id: null,

    // ⚠ Peso ESTIMADO: Peak no publica el dato en gramos. Anclado a
    // peak-taichi-flash (330g, misma plataforma TaiChi) ajustado al alza
    // por ser un signature de ala pensado para
    // más peso/impacto que la Flash.
    peso_real_g: 345,
    altura: "low",
    horma: "normal",
    drop_mm: 8, // sin dato oficial: heredado de peak-taichi-flash, misma plataforma TaiChi
    tipo_cierre: "cordones",
    material_superior: "mesh",

    puntuaciones: {
      traccion: 8,
      amortiguacion: 8,
      respuesta: 8,
      soporte_lateral: 8,
      estabilidad: 8,
      peso_score: 8,
      durabilidad_outdoor: 6,
      ventilacion: 7,
    },
    categoria_principal: "responsive",
    tags: ["signature", "china-brand", "moderna", "equilibrado"],

    ideal_para: {
      posiciones: ["alero", "escolta"],
      peso_jugador_kg: [75, 100],
      estilos: ["equilibrado", "explosivo"],
    },
    no_recomendada_para: {
      posiciones: ["pivot"],
      estilos: ["potente"],
    },

    resumen:
      "Cuarta signature de Andrew Wiggins con Peak, construida sobre la plataforma de amortiguación TaiChi de la marca (la misma familia de la TaiChi Flash), en un perfil de caña baja. Se compra en España a través de AliExpress (tienda oficial de Peak).",
    pros: [
      "Plataforma TaiChi, la tecnología de amortiguación de gama alta de Peak",
      "Precio contenido para una signature",
          ],
    contras: [
      "Peso estimado: la marca no lo publica",
      "Sin review independiente (WearTesters/RunRepeat/HoopsGeek), score editorial",
      "Un único vendedor (AliExpress) — sin alternativa si se agota el stock",
      "Marca poco conocida en Europa, sin red de servicio técnico local",
    ],
    veredicto:
      "Sobre la plataforma TaiChi, apunta a aleros y escoltas equilibrados que buscan reactividad sin pagar precio de marca occidental. Sin review independiente todavía y dependiente de un único vendedor en AliExpress, pero hoy se puede comprar en España.",

    imagen_principal: "/shoes/peak-aw4.webp",
    imagenes: [],

    fuentes: [{ tipo: "evaluacion-propia" }],
    ultima_actualizacion: "2026-09-14",
    // ⚠ MSRP ESTIMADO: no hay tarifa oficial en € ni en CNY. Convertido
    // desde el rango de precio regular en tiendas de importación, $139,99-159,99.
    precio_msrp_eur: 140,
    links_compra: [
      { tienda: "aliexpress", url: "https://www.awin1.com/cread.php?awinmid=11640&awinaffid=2908587&ued=https%3A%2F%2Fes.aliexpress.com%2Fitem%2F1005013155833508.html", precio_actual: 119.39, disponible: true, tiene_afiliado: true, ultima_verificacion: "2026-09-18" },
    ],
  },

];

/**
 * Catálogo con precios actualizados por el scraper (precios.json).
 * Si precios.json está vacío, se usan los precios editoriales de _rawZapatillas.
 */
export const zapatillasTodas: Zapatilla[] = mergePricesIntoShoes(
  _rawZapatillas,
  preciosJson as PreciosJson
);

/**
 * Lo que el sitio ENSEÑA: el catálogo sin las ocultas (`oculto: true`, ver el
 * campo en types.ts). El filtro va aquí, en el único sitio del que cuelgan todos
 * los listados —catálogo, rankings, quiz, home, comparador, buscador e índice del
 * chat—, para que ocultar una zapa no dependa de acordarse de 20 páginas.
 *
 * La ficha individual NO usa este export: sigue sirviéndose de `zapatillasTodas`
 * y responde 200, que es lo que permite rescatarla sin recuperar nada.
 */
export const zapatillas: Zapatilla[] = zapatillasTodas.filter((z) => !z.oculto);

/**
 * Catálogo SIN fusionar: los datos tal cual los escribió una sesión, antes del
 * merge con precios.json. Lo usa `audit-enlaces.ts` para la sección "Posibles
 * reposiciones" — comparar qué dice la FICHA (`disponible:false` a propósito)
 * contra qué tiene `precios.json` sin que el merge ya haya decidido por ella.
 */
export const zapatillasEditorial: Zapatilla[] = _rawZapatillas;

/**
 * Helper para encontrar una zapatilla por slug (usado en páginas de detalle).
 */
export function getZapatillaBySlug(slug: string): Zapatilla | undefined {
  // Busca también entre las ocultas: su ficha sigue viva a propósito.
  return zapatillasTodas.find((z) => z.slug === slug);
}

/**
 * Helper para listar todas las zapatillas (usado en /catalogo y motor de scoring).
 */
export function getAllZapatillas(): Zapatilla[] {
  return zapatillas;
}

