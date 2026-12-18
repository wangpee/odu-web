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

// French, in the app's voice: "tu", and the app's own words for its screens
// and units (odu/src/i18n/ui/fr.ts). Before ? : and ; French sets a
// non-breaking space (U+00A0, in the file as the character itself) so it cannot wrap.
export const fr: Copy = {
  lang: 'fr',
  language: 'yorùbá',
  meta: {
    title: 'Odù : apprendre le yorùbá, ton par ton',
    description:
      'Odù est un cours de yorùbá pour Android qui enseigne les tons avec les mots, en français. Gratuit pour commencer sur Google Play.',
  },
  nav: {
    home: `Accueil ${APP_NAME}`,
    inside: 'Le contenu',
    pro: 'Gratuit et Pro',
    questions: 'Questions',
    play: 'Google Play',
    language: 'Langue',
  },
  hero: {
    eyebrow: 'Un cours de yorùbá pour Android',
    title: 'En yorùbá, le ton fait le mot.',
    body: (
      <>
        Dis un mot sur la mauvaise hauteur et tu dis un autre mot. {APP_NAME} enseigne les tons en même temps que
        le vocabulaire, pour que tes mots veuillent dire ce que tu veux dire. Avec {APP_NAME} Pro, une voix IA
        conçue pour le yorùbá prononce chaque mot.
      </>
    ),
    free: (
      <>
        Gratuit pour commencer. <span className="text-gold">{APP_NAME} Pro</span> ouvre tout le cours.
      </>
    ),
    listing: 'Voir la fiche sur Google Play',
    androidOnly: `Android uniquement pour l’instant. ${APP_NAME} n’est pas encore sur iPhone.`,
  },
  toneCard: {
    label: 'Signes de ton',
    footer: 'Les mêmes lettres, trois mots. Les signes de ton décident.',
    meanings: ['pirogue, véhicule', 'mari', 'houe'],
    pitch: { high: 'haut', mid: 'moyen', low: 'bas' },
  },
  words: {
    eyebrow: 'Les mots de tous les jours',
    title: 'Commence par ce qu’on dit chaque jour.',
    body: 'Un salut du matin, un merci, le mot pour ta mère. Chacun est dans le cours, écrit comme s’écrit le yorùbá : avec ses signes de ton.',
    tap: 'Touche un mot pour l’entendre.',
    meanings: ['Bonjour (le matin)', 'Merci', 'Bienvenue', 'Mère', 'Ami', 'Marché'],
    units: ['Salutations', 'Salutations', 'Salutations', 'Famille', 'Famille', 'Le marché'],
  },
  languages: {
    eyebrow: 'Ta langue',
    title: 'Apprends le yorùbá en français, en anglais, en espagnol ou en portugais.',
    body: `Choisis ta langue la première fois que tu ouvres ${APP_NAME}. Les leçons, les indices, les sens des mots et les histoires sont écrits dans cette langue, et le yorùbá reste tel qu’il est.`,
    lines: {
      en: 'Learn Yorùbá from English',
      fr: 'Apprendre le yorùbá en français',
      es: 'Aprender yorùbá en español',
      pt: 'Aprender iorubá em português',
    },
    note: 'Tu peux en changer quand tu veux dans Profil, à la ligne Langue.',
  },
  inside: {
    eyebrow: 'Le contenu',
    title: `${UNIT_COUNT} unités. ${LETTER_COUNT} lettres. Trois tons.`,
    note: 'Ces écrans viennent de l’application telle qu’elle est sur Google Play aujourd’hui, en anglais. En français, les mêmes écrans sont écrits en français.',
    parts: [
      {
        label: 'Leçons',
        alt: `L’écran Leçons : la liste du cours, qui commence par l’unité des salutations, ${GREETINGS_UNIT}.`,
        body: (
          <>
            {UNIT_COUNT} unités à thème, de <Yo>{GREETINGS_UNIT}</Yo> (les salutations) à <Yo>{MARKET_UNIT}</Yo>{' '}
            (le marché).
          </>
        ),
      },
      {
        label: 'Alphabet',
        alt: 'Le guide de l’alphabet : la lettre A avec son son, et une grille des lettres.',
        body: (
          <>
            Les {LETTER_COUNT} lettres et leurs sons. Pas de C, Q, V, X ni Z, et GB est une seule lettre.
          </>
        ),
      },
      {
        label: 'Cours sur les tons',
        alt: 'Le cours sur les tons : ton haut, moyen et bas, chacun avec son signe.',
        body: <>Haut, moyen et bas, chaque signe expliqué, puis des paires de mots qui ne diffèrent que d’un signe.</>,
      },
      {
        label: 'Jeux',
        alt: `L’écran Jeux, avec ${ROAD_HOME}, le chemin de la maison, en haut.`,
        body: (
          <>
            <Yo>{ROAD_HOME}</Yo> (le chemin de la maison), <Yo>{WORD_SEARCH}</Yo> (mots cachés),{' '}
            <Yo>{CROSSWORD}</Yo> (mots croisés) et <Yo>{PAIRS}</Yo>, soixante secondes de paires.
          </>
        ),
      },
      {
        label: 'Histoires',
        alt: 'Une page d’histoire : la fondation du peuple yorùbá, composée comme un livre imprimé.',
        body: <>{STORY_COUNT} courtes lectures : l’histoire, la légende et les contes dits au clair de lune.</>,
      },
    ],
  },
  habit: {
    eyebrow: 'Une habitude quotidienne',
    title: 'Dix questions par jour.',
    body: 'Un peu chaque jour, et ça reste. L’application est construite autour d’une courte pratique et d’une raison de revenir demain.',
    facts: [
      [
        'La pratique du jour',
        <>
          {DAILY_QUESTIONS} questions par jour, avec des mots pris dans tout le cours. Elle devient plus difficile à
          mesure que tu apprends, jamais plus longue.
        </>,
      ],
      [
        'Ta série',
        <>Pratique plusieurs jours de suite et le compteur monte. Un jour manqué, et il repart à un.</>,
      ],
      [
        'Rappels du soir',
        <>
          Si tu as une série en cours et que tu n’as pas encore pratiqué, {APP_NAME} te le rappelle à 17&nbsp;h puis
          à 21&nbsp;h. Tu peux aussi choisir l’heure d’un rappel quotidien.
        </>,
      ],
    ],
    homeAlt:
      'L’écran d’accueil : une série de douze jours, les jours de pratique de la semaine cochés, et le bouton pour commencer la pratique du jour.',
  },
  pro: {
    eyebrow: 'Gratuit et Pro',
    title: 'Gratuit pour commencer. Sans carte.',
    body: `${APP_NAME} Pro est un abonnement. Le prix est fixé dans Google Play et affiché dans l’application avant que tu paies quoi que ce soit.`,
    seeOnPlay: `Voir ${APP_NAME} sur Google Play`,
    free: 'Gratuit',
    freeItems: [
      <>La pratique du jour, {DAILY_QUESTIONS} questions par jour</>,
      <>
        <Yo>{GREETINGS_UNIT}</Yo>, toute l’unité des salutations
      </>,
      <>
        <Yo>{STORIES}</Yo>, les {STORY_COUNT} histoires
      </>,
      <>Les quatre jeux</>,
      <>
        Le mot du jour et le <Yo>{PROVERB}</Yo> (proverbe) du jour, avec leur sens
      </>,
    ],
    proItems: [
      <>Les {UNIT_COUNT - 1} autres unités du cours</>,
      <>Une voix IA de synthèse vocale pour le yorùbá sur les mots des leçons, l’alphabet, le cours sur les tons, le mot du jour et le proverbe</>,
      <>
        <Yo>{ALPHABET}</Yo>, le guide de l’alphabet
      </>,
      <>
        <Yo>{TONE_MARKS}</Yo>, le cours sur les tons
      </>,
      <>Un bouclier de série gratuit chaque semaine</>,
    ],
  },
  faq: {
    eyebrow: 'Questions',
    title: 'Avant de télécharger.',
    items: [
      {
        q: `${APP_NAME} est-il gratuit ?`,
        a: (
          <>
            Gratuit pour commencer, et tu peux rester sur la partie gratuite aussi longtemps que tu veux : la
            pratique du jour, l’unité des salutations <Yo>{GREETINGS_UNIT}</Yo>, les histoires et les jeux.{' '}
            {APP_NAME} Pro est un abonnement qui ouvre le reste du cours. Son prix est sur Google Play.
          </>
        ),
      },
      {
        q: 'Faut-il déjà connaître un peu de yorùbá ?',
        a: (
          <>
            Non. Le cours commence par les salutations. Les premières leçons utilisent une orthographe simple, et
            l’orthographe avec les signes de ton arrive au fur et à mesure.
          </>
        ),
      },
      {
        q: 'La voix parle-t-elle un vrai yorùbá ?',
        a: (
          <>
            C’est une voix IA de synthèse vocale conçue pour le yorùbá, elle prononce donc les tons. Ce n’est pas
            l’enregistrement d’une personne, ni la voix intégrée de ton téléphone, qui lit les mots yorùbá comme
            s’ils étaient anglais. La voix est incluse dans {APP_NAME} Pro.
          </>
        ),
      },
      {
        q: 'Est-ce que ça marche hors ligne ?',
        a: (
          <>
            En partie. Les mots et les exercices sont stockés dans l’application. Il faut une connexion pour te
            connecter, pour garder ta progression à jour sur tes appareils et, avec {APP_NAME} Pro, pour entendre
            un mot la première fois. Ensuite, le son de ce mot reste sur ton téléphone.
          </>
        ),
      },
      {
        q: 'Existe-t-il une version iPhone ?',
        a: <>Pas encore. {APP_NAME} est seulement sur Android pour l’instant, et nous n’avons pas de date à te donner.</>,
      },
      {
        q: 'Est-ce adapté aux enfants ?',
        a: (
          <>
            {APP_NAME} s’adresse aux personnes de 13&nbsp;ans et plus, et convient à un usage en famille sous la
            conduite d’un parent. Il ne s’adresse pas aux enfants de moins de 13&nbsp;ans. Il n’y a pas de publicité
            dans l’application.
          </>
        ),
      },
      {
        q: 'Comment supprimer mon compte ?',
        a: (
          <>
            Dans l’application, ouvre Profil, va dans Compte et données et touche Supprimer le compte. Si tu ne
            peux pas ouvrir l’application, la{' '}
            <a href="/delete-account" className="text-link" hrefLang="en">
              page de suppression du compte
            </a>{' '}
            (en anglais) explique l’autre façon de faire.
          </>
        ),
      },
    ],
  },
  closing: {
    body: 'Ça veut dire bienvenue, et c’est dans la première unité. Les salutations sont gratuites, tout comme la pratique du jour. Commence par là.',
    androidOnly: `Android uniquement pour l’instant. ${APP_NAME} n’est pas encore sur iPhone.`,
  },
  footer: {
    tagline: 'Le yorùbá, ton par ton.',
    privacy: 'Politique de confidentialité',
    deleteAccount: 'Supprimer le compte',
    contact: 'Contact',
    legalNote: 'La politique de confidentialité et la page de suppression du compte sont en anglais.',
    product: (year) => (
      <>
        © {year} {APP_NAME}, un produit{' '}
        <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer" className="text-link">
          AX3 Media
        </a>
        .
      </>
    ),
  },
  client: {
    playAlt: 'Disponible sur Google Play',
    iosTitle: `${APP_NAME} est seulement sur Android pour l’instant.`,
    iosBody: 'Envoie cette page à un téléphone Android de la famille.',
    share: 'Partager',
    shareLink: 'Partager le lien',
    copied: 'Lien copié.',
    copyThis: 'Copie ceci :',
    shareTitle: `${APP_NAME} : apprendre le yorùbá`,
    shareText: `${APP_NAME}, un cours de yorùbá pour Android.`,
    getApp: `Obtenir ${APP_NAME}`,
    androidOnlyShort: 'Android uniquement',
    freeToStart: 'Gratuit pour commencer',
    hear: 'Écouter',
    stop: 'Arrêter',
    playFailed: 'Lecture impossible. Vérifie ta connexion.',
  },
};
