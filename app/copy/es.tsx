import { DAILY_QUESTIONS, LETTER_COUNT, STORY_COUNT, UNIT_COUNT } from '../facts';
import { STUDIO_URL } from '../site';
import {
  ALPHABET,
  APP_NAME,
  CROSSWORD,
  GREETINGS_UNIT,
  MARKET_UNIT,
  PAIRS,
  PROVERB,
  ROAD_HOME,
  STORIES,
  TONE_MARKS,
  WORD_SEARCH,
} from '../yoruba';
import type { Copy } from './types';
import { Yo } from './yo';

// Spanish for Latin America (the app's es-419), in the app's voice: "tú", and
// the app's own words for its screens and units (odu/src/i18n/ui/es.ts).
export const es: Copy = {
  lang: 'es',
  language: 'yorùbá',
  meta: {
    title: 'Odù: aprende yorùbá, tono a tono',
    description:
      'Odù es un curso de yorùbá para Android que enseña los tonos junto con las palabras, en español. Gratis para empezar en Google Play.',
  },
  nav: {
    home: `Inicio de ${APP_NAME}`,
    inside: 'Qué trae',
    pro: 'Gratis y Pro',
    questions: 'Preguntas',
    play: 'Google Play',
    language: 'Idioma',
  },
  hero: {
    eyebrow: 'Un curso de yorùbá para Android',
    title: 'En yorùbá, el tono es la palabra.',
    body: (
      <>
        Di una palabra en el tono equivocado y habrás dicho otra palabra. {APP_NAME} enseña los tonos junto con
        el vocabulario, para que lo que digas signifique lo que quieres decir. Con {APP_NAME} Pro, una voz de IA
        hecha para el yorùbá pronuncia cada palabra.
      </>
    ),
    free: (
      <>
        Gratis para empezar. <span className="text-gold">{APP_NAME} Pro</span> abre el curso completo.
      </>
    ),
    listing: 'Ver la ficha en Google Play',
    androidOnly: `Solo en Android por ahora. ${APP_NAME} todavía no está en iPhone.`,
  },
  toneCard: {
    label: 'Marcas de tono',
    footer: 'Las mismas letras, tres palabras. Las marcas de tono deciden.',
    meanings: ['canoa, vehículo', 'esposo', 'azada'],
    pitch: { high: 'alto', mid: 'medio', low: 'bajo' },
  },
  words: {
    eyebrow: 'Palabras de todos los días',
    title: 'Empieza por lo que la gente dice cada día.',
    body: 'Un saludo para la mañana, un gracias, la palabra para tu mamá. Cada una está en el curso, escrita como se escribe el yorùbá: con sus marcas de tono.',
    tap: 'Toca una palabra para oírla.',
    meanings: ['Buenos días', 'Gracias', 'Bienvenido', 'Madre', 'Amigo', 'Mercado'],
    units: ['Saludos', 'Saludos', 'Saludos', 'Familia', 'Familia', 'El mercado'],
  },
  languages: {
    eyebrow: 'Tu idioma',
    title: 'Aprende yorùbá desde el español, el inglés, el francés o el portugués.',
    body: `Elige tu idioma la primera vez que abras ${APP_NAME}. Las lecciones, las pistas, los significados y las historias están escritos en ese idioma, y el yorùbá queda tal como es.`,
    lines: {
      en: 'Learn Yorùbá from English',
      fr: 'Apprendre le yorùbá en français',
      es: 'Aprender yorùbá en español',
      pt: 'Aprender iorubá em português',
    },
    note: 'Puedes cambiarlo cuando quieras en Perfil, en la fila Idioma.',
  },
  inside: {
    eyebrow: 'Qué trae',
    title: `${UNIT_COUNT} unidades. ${LETTER_COUNT} letras. Tres tonos.`,
    note: 'Estas pantallas son de la app tal como está hoy en Google Play, en inglés. En español, las mismas pantallas están en español.',
    parts: [
      {
        label: 'Lecciones',
        alt: `La pantalla de Lecciones: la lista del curso, que empieza con la unidad de saludos, ${GREETINGS_UNIT}.`,
        body: (
          <>
            {UNIT_COUNT} unidades temáticas, de <Yo>{GREETINGS_UNIT}</Yo> (los saludos) a <Yo>{MARKET_UNIT}</Yo> (el
            mercado).
          </>
        ),
      },
      {
        label: 'Alfabeto',
        alt: 'La guía del alfabeto: la letra A con su sonido y una cuadrícula de letras.',
        body: <>Las {LETTER_COUNT} letras y sus sonidos. No hay C, Q, V, X ni Z, y GB es una sola letra.</>,
      },
      {
        label: 'Curso de tonos',
        alt: 'El curso de tonos: tono alto, medio y bajo, cada uno con su marca.',
        body: <>Alto, medio y bajo, cada marca explicada, y luego pares de palabras que cambian en una sola marca.</>,
      },
      {
        label: 'Juegos',
        alt: `La pantalla de Juegos, con ${ROAD_HOME}, el camino a casa, arriba.`,
        body: (
          <>
            <Yo>{ROAD_HOME}</Yo> (el camino a casa), <Yo>{WORD_SEARCH}</Yo> (sopa de letras), <Yo>{CROSSWORD}</Yo>{' '}
            (crucigrama) y <Yo>{PAIRS}</Yo>, sesenta segundos de parejas.
          </>
        ),
      },
      {
        label: 'Historias',
        alt: 'Una página de historia: la fundación del pueblo yorùbá, compuesta como un libro impreso.',
        body: <>{STORY_COUNT} lecturas cortas: historia, leyenda y los cuentos que se cuentan a la luz de la luna.</>,
      },
    ],
  },
  habit: {
    eyebrow: 'Un hábito diario',
    title: 'Diez preguntas al día.',
    body: 'Un poco cada día, y se queda. La app gira en torno a una práctica corta y una razón para volver mañana.',
    facts: [
      [
        'Práctica diaria',
        <>
          {DAILY_QUESTIONS} preguntas al día, con palabras de todo el curso. Se vuelve más difícil a medida que
          aprendes, nunca más larga.
        </>,
      ],
      ['Tu racha', <>Practica días seguidos y la cuenta sube. Si faltas un día, vuelve a empezar en uno.</>],
      [
        'Recordatorios por la tarde',
        <>
          Si tienes una racha y todavía no practicaste, {APP_NAME} te avisa a las 5&nbsp;p.&nbsp;m. y otra vez a
          las 9&nbsp;p.&nbsp;m. También puedes poner un recordatorio diario a la hora que elijas.
        </>,
      ],
    ],
    homeAlt:
      'La pantalla de Inicio: una racha de doce días, los días de práctica de la semana marcados y el botón para empezar la práctica de hoy.',
  },
  pro: {
    eyebrow: 'Gratis y Pro',
    title: 'Gratis para empezar. Sin tarjeta.',
    body: `${APP_NAME} Pro es una suscripción. El precio lo fija Google Play y la app lo muestra antes de que pagues nada.`,
    seeOnPlay: `Ver ${APP_NAME} en Google Play`,
    free: 'Gratis',
    freeItems: [
      <>Práctica diaria, {DAILY_QUESTIONS} preguntas al día</>,
      <>
        <Yo>{GREETINGS_UNIT}</Yo>, toda la unidad de saludos
      </>,
      <>
        <Yo>{STORIES}</Yo>, las {STORY_COUNT} historias
      </>,
      <>Los cuatro juegos</>,
      <>
        La palabra del día y el <Yo>{PROVERB}</Yo> (refrán) del día, con su significado
      </>,
    ],
    proItems: [
      <>Las otras {UNIT_COUNT - 1} unidades del curso</>,
      <>Una voz de IA de texto a voz para el yorùbá en las palabras de las lecciones, el alfabeto, el curso de tonos, la palabra del día y el refrán</>,
      <>
        <Yo>{ALPHABET}</Yo>, la guía del alfabeto
      </>,
      <>
        <Yo>{TONE_MARKS}</Yo>, el curso de tonos
      </>,
      <>Un escudo de racha gratis cada semana</>,
    ],
  },
  faq: {
    eyebrow: 'Preguntas',
    title: 'Antes de descargar.',
    items: [
      {
        q: `¿${APP_NAME} es gratis?`,
        a: (
          <>
            Gratis para empezar, y puedes quedarte en la parte gratuita todo el tiempo que quieras: la práctica
            diaria, la unidad de saludos <Yo>{GREETINGS_UNIT}</Yo>, las historias y los juegos. {APP_NAME} Pro es
            una suscripción que abre el resto del curso. Su precio está en Google Play.
          </>
        ),
      },
      {
        q: '¿Tengo que saber algo de yorùbá antes?',
        a: (
          <>
            No. El curso empieza con los saludos. Las primeras lecciones usan una ortografía sencilla, y la
            ortografía con marcas de tono llega a medida que avanzas.
          </>
        ),
      },
      {
        q: '¿La voz habla yorùbá de verdad?',
        a: (
          <>
            Es una voz de IA de texto a voz hecha para el yorùbá, así que pronuncia los tonos. No es la grabación
            de una persona, ni la voz integrada de tu teléfono, que lee las palabras en yorùbá como si fueran
            inglés. La voz viene con {APP_NAME} Pro.
          </>
        ),
      },
      {
        q: '¿Funciona sin conexión?',
        a: (
          <>
            En parte. Las palabras y los ejercicios están guardados en la app. Necesitas conexión para iniciar
            sesión, para mantener tu progreso igual en todos tus dispositivos y, con {APP_NAME} Pro, para oír una
            palabra por primera vez. Después, el audio de esa palabra queda en tu teléfono.
          </>
        ),
      },
      {
        q: '¿Hay versión para iPhone?',
        a: <>Todavía no. {APP_NAME} está solo en Android por ahora, y no tenemos una fecha para darte.</>,
      },
      {
        q: '¿Es apta para niños?',
        a: (
          <>
            {APP_NAME} está pensada para personas de 13 años en adelante, y se puede usar en familia con la guía
            de un padre o una madre. No está dirigida a menores de 13 años. No hay anuncios en la app.
          </>
        ),
      },
      {
        q: '¿Cómo elimino mi cuenta?',
        a: (
          <>
            En la app, abre Perfil, entra en Cuenta y datos y toca Eliminar la cuenta. Si no puedes entrar en la
            app, la{' '}
            <a href="/delete-account" className="text-link" hrefLang="en">
              página para eliminar la cuenta
            </a>{' '}
            (en inglés) explica la otra forma.
          </>
        ),
      },
    ],
  },
  closing: {
    body: 'Quiere decir bienvenido, y está en la primera unidad. Los saludos son gratis, y la práctica diaria también. Empieza por ahí.',
    androidOnly: `Solo en Android por ahora. ${APP_NAME} todavía no está en iPhone.`,
  },
  footer: {
    tagline: 'Aprende yorùbá, tono a tono.',
    privacy: 'Política de privacidad',
    deleteAccount: 'Eliminar la cuenta',
    contact: 'Contacto',
    legalNote: 'La política de privacidad y la página para eliminar la cuenta están en inglés.',
    product: (year) => (
      <>
        © {year} {APP_NAME}, un producto de{' '}
        <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer" className="text-link">
          AX3 Media
        </a>
        .
      </>
    ),
  },
  client: {
    playAlt: 'Disponible en Google Play',
    iosTitle: `${APP_NAME} está solo en Android por ahora.`,
    iosBody: 'Envía esta página a un teléfono Android de la familia.',
    share: 'Compartir',
    shareLink: 'Compartir el enlace',
    copied: 'Enlace copiado.',
    copyThis: 'Copia esto:',
    shareTitle: `${APP_NAME}: aprende yorùbá`,
    shareText: `${APP_NAME}, un curso de yorùbá para Android.`,
    getApp: `Obtener ${APP_NAME}`,
    androidOnlyShort: 'Solo en Android',
    freeToStart: 'Gratis para empezar',
    hear: 'Escuchar',
    stop: 'Detener',
    playFailed: 'No se pudo reproducir. Revisa tu conexión.',
  },
};
