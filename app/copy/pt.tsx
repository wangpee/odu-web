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

// Brazilian Portuguese (the app's pt-BR), in the app's voice: "você", and the
// app's own words for its screens and units (odu/src/i18n/ui/pt.ts). Portuguese
// writes the language's name as iorubá; the Yorùbá words themselves keep their
// tone marks.
export const pt: Copy = {
  lang: 'pt',
  language: 'iorubá',
  meta: {
    title: 'Odù: aprenda iorubá, tom por tom',
    description:
      'Odù é um curso de iorubá para Android que ensina os tons junto com as palavras, em português. Grátis para começar no Google Play.',
  },
  nav: {
    home: `Início do ${APP_NAME}`,
    inside: 'O que tem',
    pro: 'Grátis e Pro',
    questions: 'Perguntas',
    play: 'Google Play',
    language: 'Idioma',
  },
  hero: {
    eyebrow: 'Um curso de iorubá para Android',
    title: 'Em iorubá, o tom é a palavra.',
    body: (
      <>
        Diga uma palavra no tom errado e você disse outra palavra. O {APP_NAME} ensina os tons junto com o
        vocabulário, para que o que você diz signifique o que você quer dizer. Com o {APP_NAME} Pro, uma voz de IA
        feita para o iorubá pronuncia cada palavra.
      </>
    ),
    free: (
      <>
        Grátis para começar. O <span className="text-gold">{APP_NAME} Pro</span> abre o curso completo.
      </>
    ),
    listing: 'Ver a página no Google Play',
    androidOnly: `Só no Android por enquanto. O ${APP_NAME} ainda não está no iPhone.`,
  },
  toneCard: {
    label: 'Marcas de tom',
    footer: 'As mesmas letras, três palavras. As marcas de tom decidem.',
    meanings: ['canoa, veículo', 'marido', 'enxada'],
    pitch: { high: 'alto', mid: 'médio', low: 'baixo' },
  },
  words: {
    eyebrow: 'Palavras do dia a dia',
    title: 'Comece pelo que as pessoas dizem todo dia.',
    body: 'Um bom-dia, um obrigado, a palavra para sua mãe. Cada uma está no curso, escrita do jeito que o iorubá se escreve: com as marcas de tom.',
    tap: 'Toque numa palavra para ouvir.',
    meanings: ['Bom dia', 'Obrigado', 'Bem-vindo', 'Mãe', 'Amigo', 'Feira / Mercado'],
    units: ['Saudações', 'Saudações', 'Saudações', 'Família', 'Família', 'A feira'],
  },
  languages: {
    eyebrow: 'Seu idioma',
    title: 'Aprenda iorubá a partir do português, do inglês, do francês ou do espanhol.',
    body: `Escolha seu idioma na primeira vez que abrir o ${APP_NAME}. As lições, as dicas, os significados e as histórias são escritos nele, e o iorubá fica exatamente como é.`,
    lines: {
      en: 'Learn Yorùbá from English',
      fr: 'Apprendre le yorùbá en français',
      es: 'Aprender yorùbá en español',
      pt: 'Aprender iorubá em português',
    },
    note: 'Troque quando quiser em Perfil, na linha Idioma.',
  },
  inside: {
    eyebrow: 'O que tem',
    title: `${UNIT_COUNT} unidades. ${LETTER_COUNT} letras. Três tons.`,
    note: 'Estas telas são do app como ele está hoje no Google Play, em inglês. Em português, as mesmas telas aparecem em português.',
    parts: [
      {
        label: 'Lições',
        alt: `A tela de Lições: a lista do curso, que começa pela unidade de saudações, ${GREETINGS_UNIT}.`,
        body: (
          <>
            {UNIT_COUNT} unidades temáticas, de <Yo>{GREETINGS_UNIT}</Yo> (saudações) a <Yo>{MARKET_UNIT}</Yo> (a
            feira).
          </>
        ),
      },
      {
        label: 'Alfabeto',
        alt: 'O guia do alfabeto: a letra A com o seu som e uma grade com as letras.',
        body: <>As {LETTER_COUNT} letras e seus sons. Sem C, Q, V, X ou Z, e GB é uma letra só.</>,
      },
      {
        label: 'Curso de tons',
        alt: 'O curso de tons: tom alto, médio e baixo, cada um com sua marca.',
        body: <>Alto, médio e baixo, cada marca explicada, e depois pares de palavras que mudam numa só marca.</>,
      },
      {
        label: 'Jogos',
        alt: `A tela de Jogos, com ${ROAD_HOME}, o caminho de casa, no topo.`,
        body: (
          <>
            <Yo>{ROAD_HOME}</Yo> (o caminho de casa), <Yo>{WORD_SEARCH}</Yo> (caça-palavras), <Yo>{CROSSWORD}</Yo>{' '}
            (palavras cruzadas) e <Yo>{PAIRS}</Yo>, sessenta segundos de pares.
          </>
        ),
      },
      {
        label: 'Histórias',
        alt: 'Uma página de história: a fundação do povo iorubá, composta como um livro impresso.',
        body: <>{STORY_COUNT} leituras curtas: história, lenda e os contos contados ao luar.</>,
      },
    ],
  },
  habit: {
    eyebrow: 'Um hábito diário',
    title: 'Dez perguntas por dia.',
    body: 'Um pouco por dia, e fica. O app gira em torno de uma prática curta e de um motivo para voltar amanhã.',
    facts: [
      [
        'Prática diária',
        <>
          {DAILY_QUESTIONS} perguntas por dia, com palavras de todo o curso. Fica mais difícil conforme você
          aprende, nunca mais longa.
        </>,
      ],
      ['Sua sequência', <>Pratique em dias seguidos e a contagem sobe. Perdeu um dia, ela recomeça do um.</>],
      [
        'Lembretes à noite',
        <>
          Se você tem uma sequência e ainda não praticou, o {APP_NAME} avisa às 17h e de novo às 21h. Você também
          pode criar um lembrete diário no horário que escolher.
        </>,
      ],
    ],
    homeAlt:
      'A tela inicial: uma sequência de doze dias, os dias de prática da semana marcados e o botão para começar a prática de hoje.',
  },
  pro: {
    eyebrow: 'Grátis e Pro',
    title: 'Grátis para começar. Sem cartão.',
    body: `O ${APP_NAME} Pro é uma assinatura. O preço é definido no Google Play e mostrado no app antes de você pagar qualquer coisa.`,
    seeOnPlay: `Ver o ${APP_NAME} no Google Play`,
    free: 'Grátis',
    freeItems: [
      <>Prática diária, {DAILY_QUESTIONS} perguntas por dia</>,
      <>
        <Yo>{GREETINGS_UNIT}</Yo>, a unidade de saudações inteira
      </>,
      <>
        <Yo>{STORIES}</Yo>, as {STORY_COUNT} histórias
      </>,
      <>Os quatro jogos</>,
      <>
        A palavra do dia e o <Yo>{PROVERB}</Yo> (provérbio) do dia, com o significado
      </>,
    ],
    proItems: [
      <>As outras {UNIT_COUNT - 1} unidades do curso</>,
      <>Uma voz de IA de texto para fala para o iorubá nas palavras das lições, no alfabeto, no curso de tons, na palavra do dia e no provérbio</>,
      <>
        <Yo>{ALPHABET}</Yo>, o guia do alfabeto
      </>,
      <>
        <Yo>{TONE_MARKS}</Yo>, o curso de tons
      </>,
      <>Um escudo de sequência grátis toda semana</>,
    ],
  },
  faq: {
    eyebrow: 'Perguntas',
    title: 'Antes de baixar.',
    items: [
      {
        q: `O ${APP_NAME} é grátis?`,
        a: (
          <>
            Grátis para começar, e você pode ficar na parte grátis o tempo que quiser: a prática diária, a unidade
            de saudações <Yo>{GREETINGS_UNIT}</Yo>, as histórias e os jogos. O {APP_NAME} Pro é uma assinatura que
            abre o resto do curso. O preço está no Google Play.
          </>
        ),
      },
      {
        q: 'Preciso saber algo de iorubá antes?',
        a: (
          <>
            Não. O curso começa pelas saudações. As primeiras lições usam a grafia simples, e a grafia com as
            marcas de tom vem aos poucos.
          </>
        ),
      },
      {
        q: 'A voz fala iorubá de verdade?',
        a: (
          <>
            É uma voz de IA de texto para fala feita para o iorubá, então ela pronuncia os tons. Não é a gravação
            de uma pessoa, nem a voz embutida do seu celular, que lê as palavras em iorubá como se fossem inglês.
            A voz vem com o {APP_NAME} Pro.
          </>
        ),
      },
      {
        q: 'Funciona sem internet?',
        a: (
          <>
            Em parte. As palavras e os exercícios ficam guardados no app. Você precisa de conexão para entrar,
            para manter seu progresso igual em todos os aparelhos e, no {APP_NAME} Pro, para ouvir uma palavra
            pela primeira vez. Depois, o áudio dessa palavra fica no seu celular.
          </>
        ),
      },
      {
        q: 'Tem versão para iPhone?',
        a: <>Ainda não. O {APP_NAME} está só no Android por enquanto, e não temos uma data para dar.</>,
      },
      {
        q: 'É adequado para crianças?',
        a: (
          <>
            O {APP_NAME} é feito para pessoas a partir de 13 anos e pode ser usado em família com a orientação de
            um responsável. Não é direcionado a menores de 13 anos. Não há anúncios no app.
          </>
        ),
      },
      {
        q: 'Como excluo minha conta?',
        a: (
          <>
            No app, abra Perfil, vá em Conta e dados e toque em Excluir conta. Se você não consegue entrar no app,
            a{' '}
            <a href="/delete-account" className="text-link" hrefLang="en">
              página de exclusão de conta
            </a>{' '}
            (em inglês) explica o outro jeito.
          </>
        ),
      },
    ],
  },
  closing: {
    body: 'Quer dizer bem-vindo, e está na primeira unidade. As saudações são grátis, e a prática diária também. Comece por aí.',
    androidOnly: `Só no Android por enquanto. O ${APP_NAME} ainda não está no iPhone.`,
  },
  footer: {
    tagline: 'Aprenda iorubá, tom por tom.',
    privacy: 'Política de privacidade',
    deleteAccount: 'Excluir conta',
    contact: 'Contato',
    legalNote: 'A política de privacidade e a página de exclusão de conta estão em inglês.',
    product: (year) => (
      <>
        © {year} {APP_NAME}, um produto da{' '}
        <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer" className="text-link">
          AX3 Media
        </a>
        .
      </>
    ),
  },
  client: {
    playAlt: 'Disponível no Google Play',
    iosTitle: `O ${APP_NAME} está só no Android por enquanto.`,
    iosBody: 'Mande esta página para um celular Android da família.',
    share: 'Compartilhar',
    shareLink: 'Compartilhar o link',
    copied: 'Link copiado.',
    copyThis: 'Copie isto:',
    shareTitle: `${APP_NAME}: aprenda iorubá`,
    shareText: `${APP_NAME}, um curso de iorubá para Android.`,
    getApp: `Baixar o ${APP_NAME}`,
    androidOnlyShort: 'Só no Android',
    freeToStart: 'Grátis para começar',
    hear: 'Ouvir',
    stop: 'Parar',
    playFailed: 'Não deu para tocar. Verifique sua conexão.',
  },
};
