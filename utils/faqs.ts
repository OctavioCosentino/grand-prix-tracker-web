export interface FaqItem {
  id: number;
  number: string;
  tag: string;
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    id: 1,
    number: "01",
    tag: "REGISTRO // ACCESO",
    question: "¿Necesito confirmar mi email al registrarme?",
    answer:
      "No en el entorno actual: al completar las 4 reglas de contraseña y presionar Confirmar registro, entrás directamente con tu sesión iniciada.",
  },
  {
    id: 2,
    number: "02",
    tag: "OAUTH // SESIÓN",
    question: "¿Puedo entrar con Google?",
    answer:
      "Todavía no; el botón aparece marcado como En desarrollo. Usá correo y contraseña.",
  },
  {
    id: 3,
    number: "03",
    tag: "SERVIDORES // RENDER",
    question: "¿Por qué a veces tarda ~50 segundos la primera carga?",
    answer:
      "Los servidores gratuitos se suspenden tras 15 minutos sin actividad. Podés despertarlos antes en /calentando-motores tocando Arrancar motores.",
  },
  {
    id: 4,
    number: "04",
    tag: "LOGÍSTICA // VUELOS",
    question: "¿Por qué algunas carreras no muestran vuelos en el Paso 3?",
    answer:
      "Los vuelos están cargados para fechas futuras desde Buenos Aires (EZE). Elegí un GP próximo (como Abu Dabi o fechas 2027) para armar el paquete completo.",
  },
  {
    id: 5,
    number: "05",
    tag: "PAQUETES // CHECKOUT",
    question: "¿Tengo que comprar hotel, entrada y vuelo obligatoriamente?",
    answer:
      "No. Podés usar Saltear paso en cualquiera de los tres, siempre que incluyas al menos un servicio y selecciones un medio de pago.",
  },
  {
    id: 6,
    number: "06",
    tag: "PASARELA // DEMO",
    question: "¿Me cobran de verdad en la tarjeta?",
    answer:
      "No. La pasarela del Paso 4 es simulada y sirve para pruebas y demostraciones; usá datos ficticios.",
  },
  {
    id: 7,
    number: "07",
    tag: "STOCK // CONCURRENCIA",
    question: '¿Qué significa "Bandera amarilla" al pagar?',
    answer:
      "Que otro usuario agotó segundos antes las últimas unidades de algún ítem que elegiste. La app te devuelve al paso afectado y resalta en rojo qué ajustar.",
  },
  {
    id: 8,
    number: "08",
    tag: "TRANSACCIÓN // BOXES",
    question: '¿Qué hago si aparece "Incidencia en Boxes"?',
    answer:
      "Usá Reintentar compra o Intentar más tarde; antes de repetir el pago, verificá en Historial de Pista que la reserva no haya quedado registrada.",
  },
  {
    id: 9,
    number: "09",
    tag: "TELEMETRÍA // PERFIL",
    question:
      "¿Por qué no escucho el sonido de notificaciones o no veo el cambio de neumático guardado?",
    answer:
      "Para el sonido, el navegador exige al menos un clic previo en la página; para el neumático en TireShelfPicker, acordate de presionar Actualizar Setup antes de salir de Telemetría.",
  },
];
