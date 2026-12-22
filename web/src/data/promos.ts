// ─────────────────────────────────────────────────────────────────────
// Promos de tiendas afiliadas — CANCHA.ZAPA
//
// Fuente única de promociones. La activación por fecha se hace EN CLIENTE
// (la web es estática: un check en build no se "encendería" solo el día de
// inicio sin re-desplegar). Los componentes serializan PROMOS a JSON y un
// script decide qué mostrar según la fecha del navegador.
//
// Para añadir una promo nueva (llega por email de Awin/AliExpress):
//   1. Copia un objeto de abajo y rellena tienda, fechas, código(s) y nota.
//   2. Nada más: aparece sola al llegar `desde` y desaparece tras `hasta`.
// ─────────────────────────────────────────────────────────────────────

export interface PromoCodigo {
  code: string;
  descuento: number; // € de descuento
  minCompra: number; // compra mínima en €
}

export interface Promo {
  id: string;
  tienda: string; // debe coincidir con LinkCompra.tienda (p.ej. "aliexpress")
  tiendaLabel: string;
  titulo: string;
  desde: string; // ISO con zona, p.ej. "2026-06-15T00:00:00+02:00"
  hasta: string; // ISO con zona (fin inclusive)
  url?: string; // enlace de afiliado a la tienda (home/campaña)
  /** Códigos escalonados por importe (estilo AliExpress). */
  codigos?: PromoCodigo[];
  /** Código único simple (estilo Forum Sport "25MIN"). */
  codigo?: string;
  /** Texto corto del descuento, p.ej. "25% en ropa y calzado". */
  descuentoTexto?: string;
  /** Restricciones / letra pequeña, mostrada honestamente. */
  nota?: string;
  color?: string; // color de acento del banner
}

export const PROMOS: Promo[] = [
  {
    id: "aliexpress-mitad-ano-2026",
    tienda: "aliexpress",
    tiendaLabel: "AliExpress",
    titulo: "Promo Mitad de Año",
    desde: "2026-06-15T00:00:00+02:00",
    hasta: "2026-06-20T23:59:59+02:00",
    codigos: [
      { code: "ESMYS02", descuento: 2, minCompra: 15 },
      { code: "ESMYS04", descuento: 4, minCompra: 30 },
      { code: "ESMYS09", descuento: 9, minCompra: 65 },
      { code: "ESMYS15", descuento: 15, minCompra: 120 },
      { code: "ESMYS25", descuento: 25, minCompra: 209 },
      { code: "ESMYS40", descuento: 40, minCompra: 329 },
      { code: "ESMYS55", descuento: 55, minCompra: 449 },
    ],
    nota: "Solo en productos con el sello “Promo Mitad de Año” · envíos a España · no acumulable con otras promos",
    color: "#ff4747",
  },
  {
    id: "aliexpress-dia-de-marcas-2026-06",
    tienda: "aliexpress",
    tiendaLabel: "AliExpress",
    titulo: "Día de marcas",
    desde: "2026-06-22T00:00:00+02:00",
    hasta: "2026-06-26T23:59:59+02:00",
    codigos: [
      { code: "BDES04", descuento: 4, minCompra: 35 },
      { code: "BDES08", descuento: 8, minCompra: 69 },
      { code: "BDES12", descuento: 12, minCompra: 109 },
      { code: "BDES25", descuento: 25, minCompra: 209 },
      { code: "BDES40", descuento: 40, minCompra: 329 },
    ],
    nota: "Solo en productos con el sello “Día de marcas” · envíos a España · no acumulable con otras promos",
    color: "#ff4747",
  },
  {
    id: "decathlon-rebajas-verano-2026",
    tienda: "decathlon",
    tiendaLabel: "Decathlon",
    titulo: "Rebajas",
    desde: "2026-06-29T00:00:00+02:00",
    hasta: "2026-07-31T23:59:59+02:00",
    url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2Fes%2Flp%2Fc%2Frebajas",
    descuentoTexto: "Rebajas en gran selección",
    nota: "Descuento aplicado directamente en la web · selección de productos",
    color: "#0082c3",
  },
  {
    id: "forumsport-rebajas-2026",
    tienda: "forumsport_es",
    tiendaLabel: "Forum Sport",
    titulo: "Rebajas hasta 50%",
    desde: "2026-06-25T00:00:00+02:00",
    hasta: "2026-07-15T23:59:59+02:00",
    url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2F",
    descuentoTexto: "hasta 50% en selección",
    nota: "Descuento aplicado directamente en el precio · productos seleccionados · exclusivo online",
    color: "#facc15",
  },
  {
    id: "adidas-end-of-season-2026",
    tienda: "adidas_es",
    tiendaLabel: "adidas",
    titulo: "End of Season Sales",
    desde: "2026-06-26T00:00:00+02:00",
    hasta: "2026-07-20T23:59:59+02:00",
    url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Foutlet",
    descuentoTexto: "hasta 30% en selección",
    nota: "Descuentos aplicados directamente en la web · selección de artículos · no acumulable",
    color: "#9fd0ff",
  },
  {
    id: "atmosfera-rebajas-2026-07",
    tienda: "atmosfera_sport",
    tiendaLabel: "Atmósfera Sport",
    titulo: "Rebajas hasta 60%",
    desde: "2026-07-01T00:00:00+02:00",
    hasta: "2026-07-26T23:59:59+02:00",
    url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Frebajas-material-deportivo-1349",
    descuentoTexto: "hasta 60% en calzado, ropa y equipamiento",
    nota: "Descuento aplicado directamente en la web · calzado, ropa y equipamiento deportivo · selección de productos",
    color: "#12a5e5",
  },
  {
    id: "aliexpress-ahorros-verano-2026-07",
    tienda: "aliexpress",
    tiendaLabel: "AliExpress",
    titulo: "Ahorros de verano",
    desde: "2026-07-01T00:00:00+02:00",
    hasta: "2026-07-07T23:59:59+02:00",
    codigos: [
      { code: "ESCD02", descuento: 2, minCompra: 18 },
      { code: "ESCD06", descuento: 6, minCompra: 45 },
      { code: "ESCD11", descuento: 11, minCompra: 79 },
      { code: "ESCD20", descuento: 20, minCompra: 149 },
      { code: "ESCD30", descuento: 30, minCompra: 239 },
      { code: "ESCD45", descuento: 45, minCompra: 359 },
      { code: "ESCD60", descuento: 60, minCompra: 479 },
    ],
    nota: "Códigos no válidos en productos virtuales · envíos a España · no acumulable con otras promos",
    color: "#ff4747",
  },
  {
    id: "aliexpress-venta-vacaciones-2026-07",
    tienda: "aliexpress",
    tiendaLabel: "AliExpress",
    titulo: "Venta de vacaciones",
    desde: "2026-07-13T00:00:00+02:00",
    hasta: "2026-07-19T23:59:59+02:00",
    codigos: [
      { code: "VSES01", descuento: 2, minCompra: 18 },
      { code: "VSES02", descuento: 6, minCompra: 45 },
      { code: "VSES03", descuento: 11, minCompra: 79 },
      { code: "VSES04", descuento: 20, minCompra: 149 },
      { code: "VSES05", descuento: 30, minCompra: 239 },
      { code: "VSES06", descuento: 45, minCompra: 359 },
      { code: "VSES07", descuento: 60, minCompra: 479 },
    ],
    nota: "Solo en productos con el sello “Venta de vacaciones” · envíos a España · no acumulable con otras promos",
    color: "#ff4747",
  },
  {
    id: "forumsport-segundas-rebajas-2026-07",
    tienda: "forumsport_es",
    tiendaLabel: "Forum Sport",
    titulo: "Segundas Rebajas",
    desde: "2026-07-15T12:51:00+02:00",
    hasta: "2026-07-29T23:59:59+02:00",
    url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2F",
    descuentoTexto: "hasta 50% en selección",
    nota: "Descuento aplicado directamente en el precio · productos seleccionados · exclusivo online",
    color: "#facc15",
  },
  {
    id: "elcorteingles-rebajas-verano-2026",
    tienda: "elcorteingles_es",
    tiendaLabel: "El Corte Inglés",
    titulo: "Rebajas de Verano",
    desde: "2026-07-17T00:00:00+02:00",
    hasta: "2026-08-31T23:59:59+02:00",
    url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fsearch-nwx%2F%3Fs%3Dzapatillas%2Bde%2Bbaloncesto%26sorting%3DdiscountDesc",
    descuentoTexto: "hasta 50% en zapatillas de baloncesto",
    nota: "Descuento aplicado directamente en la web · selección de calzado de baloncesto · ordenado por mayor descuento",
    color: "#7cb342",
  },
  {
    id: "snipes-rebajas-verano-2026-07",
    tienda: "snipes_eu",
    tiendaLabel: "Snipes",
    titulo: "Ofertas Flash",
    desde: "2026-07-26T00:00:00+02:00",
    hasta: "2026-08-07T10:00:00+02:00",
    url: "https://www.awin1.com/cread.php?awinmid=122628&awinaffid=2908587&ued=https%3A%2F%2Fwww.snipes.com%2Fes-es%2Fc%2Frebajas-660",
    descuentoTexto: "hasta 20% en selección",
    nota: "Descuento aplicado directamente en la web · artículos seleccionados · rebajas de verano",
    color: "#ff8a3d",
  },
  {
    id: "elcorteingles-ofertas-limite-deportes-2026-07",
    tienda: "elcorteingles_es",
    tiendaLabel: "El Corte Inglés",
    titulo: "Ofertas Límite en Deportes",
    desde: "2026-07-30T12:56:00+02:00",
    hasta: "2026-08-02T23:59:59+02:00",
    url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Flimite-48-horas%2Fdeportes%2F",
    descuentoTexto: "hasta 60% en material deportivo",
    nota: "Descuento aplicado directamente en la web · selección de artículos de deporte · solo hasta el 2 de agosto",
    color: "#7cb342",
  },
  {
    id: "aliexpress-dia-envio-local-2026-08",
    tienda: "aliexpress",
    tiendaLabel: "AliExpress",
    titulo: "Día de envío local",
    desde: "2026-08-01T00:00:00+02:00",
    hasta: "2026-08-07T23:59:59+02:00",
    codigos: [
      { code: "ESSC02", descuento: 2, minCompra: 18 },
      { code: "ESSC06", descuento: 6, minCompra: 45 },
      { code: "ESSC11", descuento: 11, minCompra: 79 },
      { code: "ESSC20", descuento: 20, minCompra: 149 },
      { code: "ESSC30", descuento: 30, minCompra: 239 },
      // ESSC45 (45€/359€) y ESSC60 (60€/479€) RETIRADOS: AliExpress avisó el
      // 4-ago de que están "agotados temporalmente". Mostrar un código que no
      // funciona es justo lo que la web promete no hacer.
    ],
    nota: "Productos con stock local (envío desde España/UE en 3-7 días) · no válidos en productos virtuales · no acumulable con otras promos, pero SÍ con los cupones PayPal (8€ desde 100€ · 15€ desde 150€)",
    color: "#ff4747",
  },
  {
    id: "adidas-time-to-treat-yourself-2026-08",
    tienda: "adidas_es",
    tiendaLabel: "adidas",
    titulo: "Time to Treat Yourself",
    desde: "2026-08-20T00:00:00+02:00",
    hasta: "2026-08-25T23:59:59+02:00",
    url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Foutlet",
    descuentoTexto: "hasta 25% en selección",
    nota: "Descuento aplicado directamente en la web · selección de artículos",
    color: "#9fd0ff",
  },
  {
    id: "forumsport-flash-48h-2026-08",
    tienda: "forumsport_es",
    tiendaLabel: "Forum Sport",
    titulo: "Flash 48H",
    desde: "2026-08-09T00:00:00+02:00",
    hasta: "2026-08-10T23:59:59+02:00",
    // ⚠ El enlace que venía en el email de Awin llevaba awinaffid=1797816, que
    // NO es nuestro: con ese ID la comisión se la lleva otro publisher.
    // Reconstruido con el nuestro (2908587). Comprobar SIEMPRE el awinaffid de
    // los enlaces que mandan por correo antes de pegarlos.
    url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2F",
    descuentoTexto: "7% extra en compras desde 77€",
    nota: "Descuento extra aplicado en la web · solo el 9 y 10 de agosto · compra mínima 77€",
    color: "#facc15",
  },
  {
    id: "elcorteingles-ofertas-limite-deportes-2026-08",
    tienda: "elcorteingles_es",
    tiendaLabel: "El Corte Inglés",
    titulo: "Ofertas Límite en Deportes",
    desde: "2026-08-20T00:00:00+02:00",
    hasta: "2026-08-23T23:59:59+02:00",
    // ⚠ En el email de Awin del 20-ago esta oferta venía titulada "Juguetes".
    // Solo el tracking link (/limite-48-horas-3/deportes/) y las condiciones
    // ("artículos deportivos seleccionados") delatan que es de deporte. Leer
    // SIEMPRE la URL y los términos, no el titular del correo.
    url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Flimite-48-horas-3%2Fdeportes%2F",
    descuentoTexto: "hasta 60% en material deportivo",
    nota: "Descuento aplicado directamente en la web · artículos deportivos seleccionados",
    color: "#7cb342",
  },
  {
    id: "forumsport-rebajas-ultima-semana-2026-08",
    tienda: "forumsport_es",
    tiendaLabel: "Forum Sport",
    titulo: "Rebajas Última Semana",
    desde: "2026-08-23T00:00:00+02:00",
    hasta: "2026-08-24T23:59:59+02:00",
    url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2F",
    descuentoTexto: "hasta 60% en selección",
    nota: "Descuento aplicado directamente en el precio · productos seleccionados · solo domingo 23 y lunes 24",
    color: "#facc15",
  },
  {
    id: "aliexpress-dia-envio-local-2026-09",
    tienda: "aliexpress",
    tiendaLabel: "AliExpress",
    titulo: "Día de envío local",
    desde: "2026-09-01T00:00:00+02:00",
    hasta: "2026-09-07T23:59:59+02:00",
    // OJO: los tramos NO son los mismos que en la edición de agosto (ESSC*).
    // Aquí el de 12€ pide 99€ de compra y aparece uno de 18€ desde 149€.
    codigos: [
      { code: "ESFS02", descuento: 2, minCompra: 18 },
      { code: "ESFS06", descuento: 6, minCompra: 45 },
      { code: "ESFS12", descuento: 12, minCompra: 99 },
      { code: "ESFS18", descuento: 18, minCompra: 149 },
      { code: "ESFS30", descuento: 30, minCompra: 239 },
      { code: "ESFS45", descuento: 45, minCompra: 359 },
      { code: "ESFS60", descuento: 60, minCompra: 479 },
    ],
    nota: "Productos con stock local (envío desde España/UE) · no válidos en productos virtuales · no acumulable con otras promos, pero SÍ con los cupones PayPal (8€ desde 100€ · 15€ desde 150€)",
    color: "#ff4747",
  },
  {
    id: "aliexpress-rebajas-otono-2026-09",
    tienda: "aliexpress",
    tiendaLabel: "AliExpress",
    titulo: "Rebajas de otoño",
    desde: "2026-09-14T00:00:00+02:00",
    hasta: "2026-09-20T23:59:59+02:00",
    // Tramos del correo de Awin del 11-sep. OJO: prefijo FSES, distinto del ESFS de la edicion anterior.
    codigos: [
      { code: "FSES02", descuento: 2, minCompra: 18 },
      { code: "FSES06", descuento: 6, minCompra: 45 },
      { code: "FSES12", descuento: 12, minCompra: 89 },
      { code: "FSES20", descuento: 20, minCompra: 159 },
      { code: "FSES30", descuento: 30, minCompra: 239 },
      { code: "FSES45", descuento: 45, minCompra: 355 },
      { code: "FSES60", descuento: 60, minCompra: 479 },
    ],
    nota: "Todos los pedidos enviados a España · no válidos en productos virtuales · no acumulable con otras promos",
    color: "#ff4747",
  },
  {
    id: "adidas-bundle-2-por-20-2026-09",
    tienda: "adidas_es",
    tiendaLabel: "adidas",
    titulo: "Llévate 2 y ahorra un 20%",
    desde: "2026-09-17T00:00:00+02:00",
    hasta: "2026-09-20T23:59:59+02:00",
    url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2F",
    descuentoTexto: "20% al comprar 2 productos",
    nota: "Descuento aplicado en el carrito · sin código · condiciones en la web de adidas",
    color: "#7cb342",
  },
  {
    id: "elcorteingles-flash-adidas-2026-09",
    tienda: "elcorteingles_es",
    tiendaLabel: "El Corte Inglés",
    titulo: "Oferta Flash adidas",
    desde: "2026-09-17T00:00:00+02:00",
    hasta: "2026-09-20T23:59:59+02:00",
    url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fexclusivo-online-adidas%2Fdeportes%2F",
    descuentoTexto: "hasta 40% en adidas",
    nota: "Exclusivo online · descuento aplicado en el precio · selección de artículos",
    color: "#7cb342",
  },
  {
    id: "forumsport-20min-2026-09",
    tienda: "forumsport_es",
    tiendaLabel: "Forum Sport",
    titulo: "20% mínimo en ropa y calzado",
    desde: "2026-09-15T00:00:00+02:00",
    hasta: "2026-09-19T23:59:59+02:00",
    url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2Fpromociones%2Fdescuento-20-minimo-P14-c",
    codigo: "20MIN",
    descuentoTexto: "20% mínimo en ropa y calzado",
    nota: "Compras superiores a 60€ · código 20MIN · condiciones en la web de Forum Sport",
    color: "#facc15",
  },
  {
    id: "snipes-weekend-deal-2026-09",
    tienda: "snipes_eu",
    tiendaLabel: "Snipes",
    titulo: "Weekend Deal",
    desde: "2026-09-19T20:00:00+02:00",
    hasta: "2026-09-21T10:00:00+02:00",
    url: "https://www.awin1.com/cread.php?awinmid=122628&awinaffid=2908587&ued=https%3A%2F%2Fwww.snipes.com%2Fes-es%2Fc%2Fsale-660",
    descuentoTexto: "hasta 20% en selección",
    // Correo de Awin del 18-sep. El código WD-20 del correo es SOLO para Polonia:
    // en España el descuento va aplicado, así que la promo va sin código.
    nota: "Sin código: el descuento va aplicado · artículos seleccionados · termina el lunes a las 10:00",
    color: "#ff8a3d",
  },
  {
    id: "forumsport-flash-48h-2026-09-20",
    tienda: "forumsport_es",
    tiendaLabel: "Forum Sport",
    titulo: "Flash 48H",
    desde: "2026-09-20T00:00:00+02:00",
    hasta: "2026-09-21T23:59:59+02:00",
    url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2F",
    descuentoTexto: "hasta 30% en +15.000 productos",
    nota: "Sin código: el descuento va aplicado · solo online · productos seleccionados · no acumulable",
    color: "#facc15",
  },
  {
    id: "aliexpress-dia-de-marcas-2026-09",
    tienda: "aliexpress",
    tiendaLabel: "AliExpress",
    titulo: "Día de marcas",
    desde: "2026-09-21T00:00:00+02:00",
    hasta: "2026-09-23T23:59:59+02:00",
    // Tramos del correo de Awin del 18-sep. Prefijo BDES.
    codigos: [
      { code: "BDES04", descuento: 4, minCompra: 35 },
      { code: "BDES06", descuento: 6, minCompra: 59 },
      { code: "BDES10", descuento: 10, minCompra: 99 },
      { code: "BDES15", descuento: 15, minCompra: 139 },
      { code: "BDES30", descuento: 30, minCompra: 269 },
    ],
    // Restricción propia de esta edición: los códigos SOLO valen en artículos con el
    // sello "Promo", que no son todos. Va en la nota para no prometer de más.
    nota: "Solo en productos con el sello Promo · pedidos enviados a España · no válidos en productos virtuales · no acumulable",
    color: "#ff4747",
  },
  {
    id: "adidas-midseason-sales-2026-09",
    tienda: "adidas_es",
    tiendaLabel: "adidas",
    titulo: "MidSeason Sales",
    // Correos de Awin del 21 y 25-sep. Dan días, no horas: 00:00 y 23:59:59 son la
    // convención de las promos de adidas por día suelto.
    desde: "2026-09-25T00:00:00+02:00",
    hasta: "2026-10-13T23:59:59+02:00",
    url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Foutlet",
    descuentoTexto: "hasta 30% en selección",
    nota: "Sin código: el descuento va aplicado · selección de artículos · condiciones en la web de adidas",
    color: "#7cb342",
  },
  {
    id: "snipes-deal-weeks-2026-09",
    tienda: "snipes_eu",
    tiendaLabel: "Snipes",
    titulo: "Deal Weeks",
    desde: "2026-09-25T16:00:00+02:00",
    hasta: "2026-10-05T10:00:00+02:00",
    // Correo de Awin del 24-sep. El enlace del correo apunta a /de-de: aquí se usa
    // la misma sección de rebajas de la tienda española.
    url: "https://www.awin1.com/cread.php?awinmid=122628&awinaffid=2908587&ued=https%3A%2F%2Fwww.snipes.com%2Fes-es%2Fc%2Fsale-660",
    descuentoTexto: "hasta 50% en selección",
    nota: "Sin código: el descuento va aplicado · +5% extra para miembros · algunos artículos excluidos",
    color: "#ff8a3d",
  },
  {
    id: "aliexpress-choice-day-envio-local-2026-10",
    tienda: "aliexpress",
    tiendaLabel: "AliExpress",
    titulo: "Choice Day: envío local",
    desde: "2026-10-01T00:00:00+02:00",
    hasta: "2026-10-07T23:59:59+02:00",
    // Tramos del correo de Awin del 28-sep. Prefijo ESLD.
    codigos: [
      { code: "ESLD02", descuento: 2, minCompra: 18 },
      { code: "ESLD06", descuento: 6, minCompra: 45 },
      { code: "ESLD11", descuento: 11, minCompra: 79 },
      { code: "ESLD20", descuento: 20, minCompra: 159 },
      { code: "ESLD30", descuento: 30, minCompra: 239 },
      { code: "ESLD45", descuento: 45, minCompra: 359 },
      { code: "ESLD60", descuento: 60, minCompra: 469 },
    ],
    nota: "Todos los pedidos enviados a España · no válidos en productos virtuales · no acumulable con otras promos",
    color: "#ff4747",
  },
  {
    id: "forumsport-suprime-day-2026-10",
    tienda: "forumsport_es",
    tiendaLabel: "Forum Sport",
    titulo: "SuPRIME Day: sin IVA",
    desde: "2026-10-04T00:00:00+02:00",
    hasta: "2026-10-07T23:59:59+02:00",
    url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2F",
    codigo: "SINIVA",
    descuentoTexto: "te descuentan el IVA",
    // Correo de Awin del 2-oct: solo socios, así que la nota lo dice.
    nota: "Solo para socios de Forum Sport · código SINIVA · productos seleccionados · sobre el precio ya rebajado · no acumulable",
    color: "#facc15",
  },
  {
    id: "snipes-flash-deal-2026-10",
    tienda: "snipes_eu",
    tiendaLabel: "Snipes",
    titulo: "Flash Deal",
    // Correo de Awin del 12-oct. Da días, no horas. El enlace del correo apunta a
    // /de-de: aquí se usa la sección de rebajas de la tienda española.
    desde: "2026-10-12T00:00:00+02:00",
    hasta: "2026-10-29T23:59:59+01:00",
    url: "https://www.awin1.com/cread.php?awinmid=122628&awinaffid=2908587&ued=https%3A%2F%2Fwww.snipes.com%2Fes-es%2Fc%2Fsale-660",
    descuentoTexto: "hasta 30% en selección",
    nota: "Sin código: el descuento va aplicado · artículos seleccionados · algunos excluidos",
    color: "#ff8a3d",
  },
  {
    id: "forumsport-flash-48h-2026-10",
    tienda: "forumsport_es",
    tiendaLabel: "Forum Sport",
    titulo: "Flash 48H",
    // Correo de Awin del 16-oct (horario de París). Enlace del correo con nuestro awinaffid.
    desde: "2026-10-18T00:00:00+02:00",
    hasta: "2026-10-19T23:59:59+02:00",
    url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2F",
    descuentoTexto: "hasta 30% extra",
    nota: "Descuento aplicado directamente en el precio final · productos seleccionados · solo el 18 y 19 de octubre",
    color: "#facc15",
  },
  {
    id: "forumsport-flash-night-2026-10",
    tienda: "forumsport_es",
    tiendaLabel: "Forum Sport",
    titulo: "Flash Night",
    // Correo de Awin del 21-oct: de 21-oct 18:00 a 22-oct 10:00 (París). Enlace con nuestro awinaffid.
    desde: "2026-10-21T18:00:00+02:00",
    hasta: "2026-10-22T10:00:00+02:00",
    url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2F",
    codigo: "20MIN",
    descuentoTexto: "20% mínimo en ropa y calzado",
    nota: "Compras superiores a 60€ · sobre el precio inicial, en productos seleccionados · solo hasta el 22-oct a las 10:00",
    color: "#facc15",
  },
  {
    id: "aliexpress-ofertas-invierno-2026-10",
    tienda: "aliexpress",
    tiendaLabel: "AliExpress",
    titulo: "Ofertas de Invierno",
    desde: "2026-10-13T00:00:00+02:00",
    hasta: "2026-10-16T23:59:59+02:00",
    // Tramos del correo de Awin del 13-oct. Prefijo WOES.
    codigos: [
      { code: "WOES02", descuento: 2, minCompra: 19 },
      { code: "WOES07", descuento: 7, minCompra: 59 },
      { code: "WOES13", descuento: 13, minCompra: 109 },
      { code: "WOES29", descuento: 29, minCompra: 239 },
      { code: "WOES39", descuento: 39, minCompra: 329 },
    ],
    // Igual que el Día de marcas: solo en productos con la etiqueta "Promo".
    nota: "Solo en productos con el sello Promo · pedidos enviados a España · no válidos en productos virtuales · no acumulable",
    color: "#ff4747",
  },
  {
    id: "amazon-prime-big-deal-days-2026-10",
    tienda: "amazon_es",
    tiendaLabel: "Amazon",
    titulo: "Prime Big Deal Days",
    desde: "2026-10-06T00:00:00+02:00",
    hasta: "2026-10-07T23:59:59+02:00",
    url: "https://www.amazon.es/deals?tag=canchazapa-21",
    descuentoTexto: "48 h de ofertas",
    // Fechas del correo de Amazon del 16-sep. No hay código: el descuento va
    // aplicado y SOLO para clientes Prime, así que se dice en la nota.
    nota: "Solo para clientes Prime · 6 y 7 de octubre · las ofertas cambian por producto, comprueba el precio en la ficha",
    color: "#ff9900",
  },
  {
    id: "aliexpress-11-11-2026",
    tienda: "aliexpress",
    tiendaLabel: "AliExpress",
    titulo: "Promo del 11.11",
    desde: "2026-11-01T00:00:00+01:00",
    hasta: "2026-11-18T23:59:59+01:00",
    // Tramos del correo de Awin del 27-oct. Prefijo ESD11. Sin los de 500 y 600 €: solo valen
    // el 1-3 y el 11-12 de noviembre y ninguna zapa llega a ese mínimo.
    codigos: [
      { code: "ESD1103", descuento: 3, minCompra: 18 },
      { code: "ESD1108", descuento: 8, minCompra: 45 },
      { code: "ESD1112", descuento: 12, minCompra: 69 },
      { code: "ESD1123", descuento: 23, minCompra: 135 },
      { code: "ESD1139", descuento: 39, minCompra: 230 },
      { code: "ESD1158", descuento: 58, minCompra: 325 },
      { code: "ESD1175", descuento: 75, minCompra: 429 },
    ],
    // Cupones de PayPal del mismo correo: el correo dice que sí se suman a los códigos.
    nota: "Pedidos enviados a España · no válidos en productos virtuales · no acumulable con otras promociones · pagando con PayPal se suman 9 € desde 99 €, 20 € desde 199 € o 40 € desde 299 €",
    color: "#ff4747",
  },
  {
    id: "forumsport-flash-24h-2026-11",
    tienda: "forumsport_es",
    tiendaLabel: "Forum Sport",
    titulo: "Flash 24H",
    // Calendario del correo de Awin del 3-nov. No da códigos. Sin el Singles Day del 11-nov: «11x90» no dice qué descuento es.
    desde: "2026-11-08T00:00:00+01:00",
    hasta: "2026-11-08T23:59:59+01:00",
    url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2F",
    descuentoTexto: "hasta 40% extra",
    nota: "Solo el 8 de noviembre · condiciones en la web de Forum Sport",
    color: "#facc15",
  },
  {
    id: "forumsport-singles-week-2026-11",
    tienda: "forumsport_es",
    tiendaLabel: "Forum Sport",
    titulo: "Singles Week",
    desde: "2026-11-12T00:00:00+01:00",
    hasta: "2026-11-13T23:59:59+01:00",
    url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2F",
    descuentoTexto: "hasta 30% extra",
    nota: "Solo el 12 y 13 de noviembre · condiciones en la web de Forum Sport",
    color: "#facc15",
  },
  {
    id: "forumsport-black-days-2026-11",
    tienda: "forumsport_es",
    tiendaLabel: "Forum Sport",
    titulo: "Black Days",
    desde: "2026-11-22T00:00:00+01:00",
    hasta: "2026-11-25T23:59:59+01:00",
    url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2F",
    descuentoTexto: "40% mínimo en selección",
    nota: "Del 22 al 25 de noviembre · productos seleccionados · condiciones en la web de Forum Sport",
    color: "#facc15",
  },
  {
    id: "forumsport-black-friday-2026-11",
    tienda: "forumsport_es",
    tiendaLabel: "Forum Sport",
    titulo: "Black Friday",
    desde: "2026-11-27T00:00:00+01:00",
    hasta: "2026-11-27T23:59:59+01:00",
    url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2F",
    descuentoTexto: "10% extra",
    nota: "Solo el 27 de noviembre · condiciones en la web de Forum Sport",
    color: "#facc15",
  },
  {
    id: "forumsport-cyber-monday-2026-11",
    tienda: "forumsport_es",
    tiendaLabel: "Forum Sport",
    titulo: "Cyber Monday",
    desde: "2026-11-30T00:00:00+01:00",
    hasta: "2026-11-30T23:59:59+01:00",
    url: "https://www.awin1.com/cread.php?awinmid=23805&awinaffid=2908587&ued=https%3A%2F%2Fwww.forumsport.com%2Fes-es%2F",
    descuentoTexto: "descuento equivalente al IVA",
    nota: "Solo el 30 de noviembre · condiciones en la web de Forum Sport",
    color: "#facc15",
  },
  {
    id: "snipes-black-week-2026-11",
    tienda: "snipes_eu",
    tiendaLabel: "Snipes",
    titulo: "Black Week",
    // Correo de Awin del 18-nov: del 18-11 a las 20:00 al 1-12 a las 10:00.
    desde: "2026-11-18T20:00:00+01:00",
    hasta: "2026-12-01T10:00:00+01:00",
    url: "https://www.awin1.com/cread.php?awinmid=122628&awinaffid=2908587&ued=https%3A%2F%2Fwww.snipes.com%2Fes-es",
    descuentoTexto: "hasta 50% · 5% extra para miembros del club",
    nota: "Descuento aplicado directamente en la web · artículos seleccionados excluidos",
    color: "#ff8a3d",
  },
  {
    id: "adidas-black-friday-week-2026-11",
    tienda: "adidas_es",
    tiendaLabel: "adidas",
    titulo: "Black Friday Week",
    // Correo de Awin del 20-nov: del 20 al 26 de noviembre.
    desde: "2026-11-20T00:00:00+01:00",
    hasta: "2026-11-26T23:59:59+01:00",
    url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Fblack_Friday",
    descuentoTexto: "hasta 50% en selección",
    nota: "Solo para miembros registrados en el club de adidas · descuento aplicado directamente en la web · selección de productos",
    color: "#9fd0ff",
  },
  {
    id: "adidas-black-friday-weekend-2026-11",
    tienda: "adidas_es",
    tiendaLabel: "adidas",
    titulo: "Black Friday Weekend",
    // Correo de Awin del 25-nov: del 27 al 29 de noviembre.
    desde: "2026-11-27T00:00:00+01:00",
    hasta: "2026-11-29T23:59:59+01:00",
    url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Fblack_Friday",
    descuentoTexto: "hasta 50% en selección",
    nota: "Del 27 al 29 de noviembre · descuento aplicado directamente en la web · selección de productos",
    color: "#9fd0ff",
  },
  {
    id: "decathlon-black26-2026-11",
    tienda: "decathlon",
    tiendaLabel: "Decathlon",
    titulo: "Black Friday",
    // Correo de Awin del 20-nov: código BLACK26, hasta un 20 % en la app, del 20 al 30 de noviembre.
    desde: "2026-11-20T00:00:00+01:00",
    hasta: "2026-11-30T23:59:59+01:00",
    url: "https://www.awin1.com/cread.php?awinmid=105405&awinaffid=2908587&ued=https%3A%2F%2Fwww.decathlon.es%2F",
    codigo: "BLACK26",
    descuentoTexto: "hasta 20% con código en la app",
    nota: "Solo en la app de Decathlon · del 20 al 30 de noviembre · condiciones en la app",
    color: "#0082c3",
  },
  {
    id: "atmosfera-black-friday-2026-11",
    tienda: "atmosfera_sport",
    tiendaLabel: "Atmósfera Sport",
    titulo: "Black Friday",
    // Correo de Awin del 20-nov: empieza el domingo 22-nov. No dice cuándo acaba: se corta el 30-nov (Cyber Monday)
    // y la nota no promete fecha de fin.
    desde: "2026-11-22T00:00:00+01:00",
    hasta: "2026-11-30T23:59:59+01:00",
    url: "https://www.awin1.com/cread.php?awinmid=26255&awinaffid=2908587&ued=https%3A%2F%2Fwww.atmosferasport.es%2Fblack-friday-atmosfera-sport-1246",
    descuentoTexto: "hasta 60% en calzado, ropa y equipamiento",
    nota: "Desde el 22 de noviembre · selección de productos · condiciones en la web de Atmósfera Sport",
    color: "#12a5e5",
  },
  {
    id: "aliexpress-black-friday-cyber-monday-2026-11",
    tienda: "aliexpress",
    tiendaLabel: "AliExpress",
    titulo: "Black Friday y Cyber Monday",
    // Correos de Awin del 20 y 25-nov (el segundo cambia ESBF10/20/50 por AEES10/20/50 y añade ESBF06): válidos del 19-nov a las 00:00 al 3-dic a las 23:59:59, pedidos enviados a España.
    desde: "2026-11-19T00:00:00+01:00",
    hasta: "2026-12-03T23:59:59+01:00",
    codigos: [
      { code: "ESBF02", descuento: 2, minCompra: 13 },
      { code: "ESBF06", descuento: 6, minCompra: 39 },
      { code: "AEES10", descuento: 10, minCompra: 65 },
      { code: "AEES20", descuento: 20, minCompra: 119 },
      { code: "ESBF35", descuento: 35, minCompra: 209 },
      { code: "AEES50", descuento: 50, minCompra: 309 },
      { code: "ESBF68", descuento: 68, minCompra: 419 },
    ],
    // Cupones de PayPal del mismo correo: el correo dice que sí se suman a los códigos.
    nota: "Pedidos enviados a España · no válidos en productos virtuales · no acumulable con otras promociones · pagando con PayPal se suman 9 € desde 99 €, 20 € desde 199 € o 40 € desde 299 €",
    color: "#ff4747",
  },
  {
    id: "elcorteingles-black-friday-deportes-2026-11",
    tienda: "elcorteingles_es",
    tiendaLabel: "El Corte Inglés",
    titulo: "Black Friday en Deportes",
    // Correo de Awin del 20-nov: del 22-nov a las 22:00 al 29-nov a las 23:59.
    desde: "2026-11-22T22:00:00+01:00",
    hasta: "2026-11-29T23:59:59+01:00",
    url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fblack-friday%2Fdeportes%2F",
    descuentoTexto: "ofertas de Black Friday en deportes",
    nota: "Del 22 al 29 de noviembre · condiciones en la web de El Corte Inglés",
    color: "#7cb342",
  },
  {
    id: "aliexpress-ofertas-nieve-2026-12",
    tienda: "aliexpress",
    tiendaLabel: "AliExpress",
    titulo: "Ofertas de nieve",
    // Correo de Awin del 11-dic: del 15 al 18 de diciembre, pedidos enviados a España.
    desde: "2026-12-15T00:00:00+01:00",
    hasta: "2026-12-18T23:59:59+01:00",
    codigos: [
      { code: "SNES02", descuento: 2, minCompra: 19 },
      { code: "SNES07", descuento: 7, minCompra: 59 },
      { code: "SNES13", descuento: 13, minCompra: 109 },
      { code: "SNES29", descuento: 29, minCompra: 239 },
      { code: "SNES39", descuento: 39, minCompra: 329 },
    ],
    nota: "Solo en productos con la etiqueta «Promo» · pedidos enviados a España · no acumulable",
    color: "#ff4747",
  },
  {
    id: "aliexpress-dia-de-marcas-2026-12",
    tienda: "aliexpress",
    tiendaLabel: "AliExpress",
    titulo: "Día de las marcas",
    // Correos de Awin del 18 y 21-dic: del 21-dic a las 00:00 al 23-dic a las 23:59:59, pedidos enviados a España.
    desde: "2026-12-21T00:00:00+01:00",
    hasta: "2026-12-23T23:59:59+01:00",
    codigos: [
      { code: "BDES02", descuento: 2, minCompra: 18 },
      { code: "BDES04", descuento: 4, minCompra: 35 },
      { code: "BDES06", descuento: 6, minCompra: 59 },
      { code: "BDES10", descuento: 10, minCompra: 99 },
      { code: "BDES15", descuento: 15, minCompra: 139 },
      { code: "BDES30", descuento: 30, minCompra: 269 },
    ],
    nota: "Solo en productos con código disponible · pedidos enviados a España · no válidos en productos virtuales · no acumulable con otras promociones",
    color: "#ff4747",
  },
  {
    id: "elcorteingles-nos-gusta-la-navidad-deportes-2026-12",
    tienda: "elcorteingles_es",
    tiendaLabel: "El Corte Inglés",
    titulo: "Nos gusta la Navidad en Deportes",
    // Correo de Awin del 17-dic: del 17-dic al 24-dic a las 23:59 (hora de París = Madrid).
    desde: "2026-12-17T09:28:00+01:00",
    hasta: "2026-12-24T23:59:59+01:00",
    url: "https://www.awin1.com/cread.php?awinmid=13075&awinaffid=2908587&ued=https%3A%2F%2Fwww.elcorteingles.es%2Fdescuentos%2Fdeportes%2F",
    descuentoTexto: "hasta 30% en deportes",
    nota: "Hasta el 24 de diciembre · artículos seleccionados · condiciones en la web de El Corte Inglés",
    color: "#7cb342",
  },
  {
    id: "adidas-rebajas-fin-temporada-2026-12",
    tienda: "adidas_es",
    tiendaLabel: "adidas",
    titulo: "Rebajas de fin de temporada",
    // Correo de Awin del 18-dic: del 24-12-2026 al 25-01-2027.
    desde: "2026-12-24T00:00:00+01:00",
    hasta: "2027-01-25T23:59:59+01:00",
    url: "https://www.awin1.com/cread.php?awinmid=77008&awinaffid=2908587&ued=https%3A%2F%2Fwww.adidas.es%2Foutlet",
    descuentoTexto: "hasta 25% en selección",
    nota: "Descuentos aplicados directamente en la web · selección de artículos",
    color: "#9fd0ff",
  },  {
    id: "snipes-rebajas-invierno-2027-01",
    tienda: "snipes_eu",
    tiendaLabel: "Snipes",
    titulo: "Rebajas de invierno",
    // Correo de Awin del 2-dic (España): del 7-ene al 7-feb de 2027.
    desde: "2027-01-07T00:00:00+01:00",
    hasta: "2027-02-07T23:59:59+01:00",
    url: "https://www.awin1.com/cread.php?awinmid=122628&awinaffid=2908587&ued=https%3A%2F%2Fwww.snipes.com%2Fes-es%2Fc%2Fsale-660",
    descuentoTexto: "hasta 70% en selección",
    nota: "Del 7 de enero al 7 de febrero · artículos seleccionados",
    color: "#ff8a3d",
  },
];

/** Promos activas a una fecha dada (por defecto, ahora). */
export function promosActivas(now: Date = new Date()): Promo[] {
  const t = now.getTime();
  return PROMOS.filter((p) => t >= new Date(p.desde).getTime() && t <= new Date(p.hasta).getTime());
}

/**
 * Promos que aún no han acabado (activas o futuras). Es lo que se mete en el HTML: la web se
 * reconstruye al menos cada noche (el commit del scraper de precios), y meter TODAS las promos
 * desde junio en cada página eran 15 KB × ~380 páginas por despliegue. La activación por fecha
 * la sigue haciendo el cliente.
 */
export function promosNoCaducadas(now: Date = new Date()): Promo[] {
  const t = now.getTime();
  return PROMOS.filter((p) => new Date(p.hasta).getTime() >= t);
}

/** Mejor código aplicable a un precio (el de mayor descuento que cumpla la compra mínima). */
export function mejorCodigo(promo: Promo, precio: number): PromoCodigo | null {
  if (!promo.codigos?.length) return null;
  const aplicables = promo.codigos
    .filter((c) => precio >= c.minCompra)
    .sort((a, b) => b.descuento - a.descuento);
  return aplicables[0] ?? null;
}
