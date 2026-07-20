import type { Locale } from "@/lib/i18n/config";

export interface ArticleSection {
  heading: string;
  body: string;
}

export interface ArticleContent {
  title: string;
  excerpt: string;
  category: string;
  intro: string;
  sections: ArticleSection[];
  closing: string;
}

export interface Article {
  slug: string;
  date: string; // ISO
  minutes: number;
  image: string;
  imageAlt: string;
  content: Record<Locale, ArticleContent>;
}

export const articles: Article[] = [
  {
    slug: "future-of-work-angola",
    date: "2026-06-10",
    minutes: 6,
    image:
      "https://images.unsplash.com/photo-1573497491208-6b1acb260507?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Professional working in a modern office",
    content: {
      en: {
        title: "The Future of Work in Angola",
        excerpt:
          "Demographics, digital adoption and diversification are reshaping the Angolan labour market. Here is what employers and professionals should prepare for.",
        category: "Workforce",
        intro:
          "Angola's labour market is at a turning point. A young population, accelerating digital adoption and a national push for economic diversification are converging — and the organisations that understand these forces early will hire better, retain longer and grow faster.",
        sections: [
          {
            heading: "A young workforce, ready to be developed",
            body: "Angola has one of the youngest populations in the world, with most citizens under the age of 25. This is a generational opportunity: a large, motivated pool of future professionals. The challenge is readiness — the gap between formal education and the practical skills employers need. Organisations that invest in structured onboarding and training consistently outperform those that expect finished talent to appear.",
          },
          {
            heading: "Digital skills are becoming baseline",
            body: "From banking to logistics, Angolan businesses are digitising core operations. Comfort with productivity software, digital communication and data literacy is shifting from an advantage to an expectation. For professionals, this is the clearest, most accessible path to standing out in a competitive job market.",
          },
          {
            heading: "Diversification is redrawing demand",
            body: "While Oil & Gas remains central, sustained national investment in agriculture, manufacturing, tourism and infrastructure is creating demand for new profiles: production supervisors, hospitality managers, project coordinators, technicians. Career opportunities are broadening beyond the traditional sectors — for those prepared to move with them.",
          },
          {
            heading: "Soft skills decide who advances",
            body: "As technical skills spread, employers increasingly differentiate on communication, reliability, leadership and service culture. In our work with employers across sectors, these are the attributes most often cited in hiring decisions — and the ones most often missing.",
          },
        ],
        closing:
          "The future of work in Angola belongs to organisations that develop people deliberately, and to professionals who treat learning as a career strategy. Both are choices available today.",
      },
      pt: {
        title: "O Futuro do Trabalho em Angola",
        excerpt:
          "Demografia, adopção digital e diversificação estão a transformar o mercado de trabalho angolano. Eis o que empregadores e profissionais devem preparar.",
        category: "Mercado de Trabalho",
        intro:
          "O mercado de trabalho angolano está num ponto de viragem. Uma população jovem, a adopção digital acelerada e o esforço nacional de diversificação económica estão a convergir — e as organizações que compreenderem cedo estas forças vão contratar melhor, reter por mais tempo e crescer mais depressa.",
        sections: [
          {
            heading: "Uma força de trabalho jovem, pronta a ser desenvolvida",
            body: "Angola tem uma das populações mais jovens do mundo, com a maioria dos cidadãos abaixo dos 25 anos. É uma oportunidade geracional: um grande grupo motivado de futuros profissionais. O desafio é a prontidão — a distância entre a educação formal e as competências práticas de que os empregadores precisam. As organizações que investem em integração estruturada e formação superam consistentemente as que esperam que o talento apareça pronto.",
          },
          {
            heading: "As competências digitais tornam-se o ponto de partida",
            body: "Da banca à logística, as empresas angolanas estão a digitalizar operações centrais. O à-vontade com software de produtividade, comunicação digital e literacia de dados está a passar de vantagem a expectativa. Para os profissionais, este é o caminho mais claro e acessível para se destacarem num mercado competitivo.",
          },
          {
            heading: "A diversificação está a redesenhar a procura",
            body: "Embora o Petróleo & Gás continue central, o investimento nacional sustentado em agricultura, indústria, turismo e infra-estruturas está a criar procura por novos perfis: supervisores de produção, gestores de hotelaria, coordenadores de projecto, técnicos. As oportunidades de carreira alargam-se para além dos sectores tradicionais — para quem estiver preparado para as acompanhar.",
          },
          {
            heading: "As competências humanas decidem quem progride",
            body: "À medida que as competências técnicas se generalizam, os empregadores diferenciam cada vez mais pela comunicação, fiabilidade, liderança e cultura de serviço. No nosso trabalho com empregadores de vários sectores, são estes os atributos mais citados nas decisões de contratação — e os que mais frequentemente faltam.",
          },
        ],
        closing:
          "O futuro do trabalho em Angola pertence às organizações que desenvolvem pessoas deliberadamente e aos profissionais que tratam a aprendizagem como estratégia de carreira. Ambas são escolhas disponíveis hoje.",
      },
    },
  },
  {
    slug: "angola-market-entry-guide",
    date: "2026-05-14",
    minutes: 7,
    image:
      "https://images.unsplash.com/photo-1676379631346-6688e1408dcf?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Modern office tower in central Luanda",
    content: {
      en: {
        title: "Entering the Angolan Market: A Practical Guide",
        excerpt:
          "The essentials international organisations should address before establishing operations in Angola — from local partners to people strategy.",
        category: "Market Entry",
        intro:
          "Angola rewards preparation. Organisations that enter with local knowledge, the right relationships and a realistic people strategy consistently outperform those that transplant a playbook from another market. This guide covers the fundamentals we walk through with every new client.",
        sections: [
          {
            heading: "Understand the regulatory landscape first",
            body: "Entity formation, licensing, sector-specific requirements and local content rules all shape what your operation can look like. Timelines and documentation requirements are manageable — but only when they are understood before commitments are made, not after. Budget time for institutional processes and build them into your launch plan.",
          },
          {
            heading: "Relationships are infrastructure",
            body: "In Angola, trusted introductions and institutional relationships materially change outcomes — from how quickly issues are resolved to which opportunities you hear about at all. A credible local partner or representative is not a convenience; it is part of your operating infrastructure.",
          },
          {
            heading: "Plan your people strategy early",
            body: "Talent decisions are market-entry decisions. Which roles must be local hires? Where will you find certified technical staff? What will onboarding and training require? Companies that treat recruitment as an afterthought routinely face delays measured in months. Those that map their workforce needs alongside their legal setup launch faster and operate more smoothly.",
          },
          {
            heading: "Language is an operational issue, not a detail",
            body: "Portuguese is the language of administration, contracts and most daily business. International teams need a deliberate language plan — professional interpretation for negotiations, certified translation for documents, and ideally, Portuguese training for staff who will be here long term.",
          },
          {
            heading: "Start focused, then expand",
            body: "The most successful entries we see share a pattern: a clearly scoped initial operation, delivered well, then expanded on the strength of proven local credibility. Angola is a market where reputation compounds.",
          },
        ],
        closing:
          "Market entry is not a form-filling exercise — it is a series of informed decisions. Make them with people who know the terrain.",
      },
      pt: {
        title: "Entrar no Mercado Angolano: Um Guia Prático",
        excerpt:
          "O essencial que as organizações internacionais devem tratar antes de estabelecer operações em Angola — dos parceiros locais à estratégia de pessoas.",
        category: "Entrada no Mercado",
        intro:
          "Angola recompensa a preparação. As organizações que entram com conhecimento local, as relações certas e uma estratégia de pessoas realista superam consistentemente as que transplantam um manual de outro mercado. Este guia cobre os fundamentos que percorremos com cada novo cliente.",
        sections: [
          {
            heading: "Compreenda primeiro o quadro regulatório",
            body: "A constituição de empresas, o licenciamento, os requisitos sectoriais e as regras de conteúdo local moldam o que a sua operação pode ser. Os prazos e requisitos documentais são geríveis — mas apenas quando compreendidos antes de assumir compromissos, não depois. Reserve tempo para os processos institucionais e integre-os no seu plano de arranque.",
          },
          {
            heading: "As relações são infra-estrutura",
            body: "Em Angola, apresentações de confiança e relações institucionais mudam materialmente os resultados — desde a rapidez com que os problemas se resolvem até às oportunidades de que chega sequer a ouvir falar. Um parceiro ou representante local credível não é uma conveniência; é parte da sua infra-estrutura operacional.",
          },
          {
            heading: "Planeie cedo a estratégia de pessoas",
            body: "As decisões de talento são decisões de entrada no mercado. Que funções devem ser contratações locais? Onde encontrará pessoal técnico certificado? O que exigirá a integração e a formação? As empresas que tratam o recrutamento como um pormenor enfrentam habitualmente atrasos medidos em meses. As que mapeiam as necessidades de equipa a par da constituição legal arrancam mais depressa e operam com mais fluidez.",
          },
          {
            heading: "A língua é uma questão operacional, não um detalhe",
            body: "O português é a língua da administração, dos contratos e da maioria dos negócios diários. As equipas internacionais precisam de um plano linguístico deliberado — interpretação profissional para negociações, tradução certificada para documentos e, idealmente, formação em português para quem ficará a longo prazo.",
          },
          {
            heading: "Comece focado, depois expanda",
            body: "As entradas mais bem-sucedidas que observamos partilham um padrão: uma operação inicial claramente delimitada, bem executada, depois expandida com base em credibilidade local comprovada. Angola é um mercado onde a reputação se acumula.",
          },
        ],
        closing:
          "A entrada no mercado não é um exercício de preenchimento de formulários — é uma série de decisões informadas. Tome-as com quem conhece o terreno.",
      },
    },
  },
  {
    slug: "hiring-best-practices-angola",
    date: "2026-04-08",
    minutes: 5,
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Handshake at a professional meeting",
    content: {
      en: {
        title: "Hiring Well in Angola: Best Practices for Employers",
        excerpt:
          "What international hiring managers need to know about sourcing, assessing and retaining talent in the Angolan market.",
        category: "Hiring",
        intro:
          "Hiring in an unfamiliar market multiplies uncertainty: unfamiliar institutions, different signals on CVs, different salary norms. These practices — drawn from our recruitment work across sectors — reduce that uncertainty to something manageable.",
        sections: [
          {
            heading: "Assess for trajectory, not just credentials",
            body: "Formal qualifications matter, but in a young labour market, learning speed and professional attitude are often better predictors of performance. Structured interviews and practical assessments reveal more than certificates do. The strongest hires are frequently candidates whose potential outruns their CV.",
          },
          {
            heading: "Benchmark compensation locally",
            body: "Importing salary structures from other markets — in either direction — creates problems. Overpaying distorts your cost base and internal equity; underpaying guarantees churn. Ground offers in current, local, sector-specific benchmarks.",
          },
          {
            heading: "Invest in onboarding like it is part of hiring",
            body: "The first ninety days determine whether a good hire becomes a good employee. Clear expectations, a structured induction and early training investment dramatically improve retention — and signal that yours is an employer worth staying with.",
          },
          {
            heading: "Retention is built on development",
            body: "Angolan professionals consistently rank growth opportunities among the top reasons to join and stay. Employers that offer visible development paths — training, mentorship, promotion criteria — win the talent competition over those competing on salary alone.",
          },
        ],
        closing:
          "Good hiring in Angola is entirely achievable — with local benchmarks, structured assessment and genuine investment in people. Employers that get this right build teams their competitors envy.",
      },
      pt: {
        title: "Contratar Bem em Angola: Boas Práticas para Empregadores",
        excerpt:
          "O que os gestores internacionais de contratação precisam de saber sobre atrair, avaliar e reter talento no mercado angolano.",
        category: "Contratação",
        intro:
          "Contratar num mercado desconhecido multiplica a incerteza: instituições diferentes, sinais diferentes nos CVs, normas salariais diferentes. Estas práticas — retiradas do nosso trabalho de recrutamento em vários sectores — reduzem essa incerteza a algo gerível.",
        sections: [
          {
            heading: "Avalie a trajectória, não apenas as credenciais",
            body: "As qualificações formais contam, mas num mercado de trabalho jovem, a velocidade de aprendizagem e a atitude profissional são muitas vezes melhores indicadores de desempenho. Entrevistas estruturadas e avaliações práticas revelam mais do que os certificados. As melhores contratações são frequentemente candidatos cujo potencial ultrapassa o CV.",
          },
          {
            heading: "Referencie a remuneração localmente",
            body: "Importar estruturas salariais de outros mercados — em qualquer direcção — cria problemas. Pagar acima distorce a base de custos e a equidade interna; pagar abaixo garante rotatividade. Baseie as propostas em referências actuais, locais e sectoriais.",
          },
          {
            heading: "Invista na integração como parte da contratação",
            body: "Os primeiros noventa dias determinam se uma boa contratação se torna um bom colaborador. Expectativas claras, uma indução estruturada e investimento precoce em formação melhoram drasticamente a retenção — e sinalizam que a sua empresa vale a pena.",
          },
          {
            heading: "A retenção constrói-se com desenvolvimento",
            body: "Os profissionais angolanos colocam consistentemente as oportunidades de crescimento entre as principais razões para entrar e ficar. Os empregadores que oferecem percursos visíveis de desenvolvimento — formação, mentoria, critérios de promoção — vencem a competição pelo talento face aos que competem apenas no salário.",
          },
        ],
        closing:
          "Contratar bem em Angola é perfeitamente alcançável — com referências locais, avaliação estruturada e investimento genuíno nas pessoas. Os empregadores que acertam nisto constroem equipas que a concorrência inveja.",
      },
    },
  },
  {
    slug: "filda-exhibitions-guide",
    date: "2026-03-12",
    minutes: 5,
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Large professional conference hall",
    content: {
      en: {
        title: "Making the Most of FILDA and Angola's Trade Fairs",
        excerpt:
          "Trade fairs are where Angolan business relationships begin. How to prepare, staff and follow up for real results.",
        category: "Events",
        intro:
          "FILDA — Luanda's international trade fair — and Angola's growing calendar of sector exhibitions are among the most efficient ways to build presence in this market. But results come from preparation, not attendance. Here is how experienced exhibitors approach it.",
        sections: [
          {
            heading: "Define what success looks like before you book",
            body: "Leads, distributor conversations, institutional visibility, market research — each demands a different stand, staffing plan and budget. Exhibitors who define one primary objective consistently report better outcomes than those who come to 'be present'.",
          },
          {
            heading: "Staff your stand bilingually",
            body: "Visitors will approach in Portuguese. A stand that can only respond in English quietly loses most of its conversations. Trained bilingual hosts — briefed on your offer, not just the language — are the single highest-leverage investment for international exhibitors.",
          },
          {
            heading: "The fair is the beginning, not the event",
            body: "Angolan business culture values relationships built over time. The contacts you make matter far less than the follow-up they receive. Plan your post-fair sequence — calls, meetings, proposals — before the fair opens, and mobilise it within days, not weeks.",
          },
        ],
        closing:
          "Approached deliberately, a single well-run exhibition can compress months of market development into a week. Approached casually, it is an expensive brochure stand. The difference is preparation and people.",
      },
      pt: {
        title: "Tirar o Máximo da FILDA e das Feiras de Angola",
        excerpt:
          "As feiras são onde começam as relações de negócio em Angola. Como preparar, dotar de equipa e dar seguimento para resultados reais.",
        category: "Eventos",
        intro:
          "A FILDA — a feira internacional de Luanda — e o crescente calendário de exposições sectoriais de Angola estão entre as formas mais eficientes de construir presença neste mercado. Mas os resultados vêm da preparação, não da presença. Eis como os expositores experientes a abordam.",
        sections: [
          {
            heading: "Defina o sucesso antes de reservar",
            body: "Contactos comerciais, conversas com distribuidores, visibilidade institucional, pesquisa de mercado — cada objectivo exige um stand, uma equipa e um orçamento diferentes. Os expositores que definem um objectivo principal reportam consistentemente melhores resultados do que os que vêm apenas 'marcar presença'.",
          },
          {
            heading: "Dote o seu stand de equipa bilingue",
            body: "Os visitantes vão abordar em português. Um stand que só responde em inglês perde silenciosamente a maioria das suas conversas. Anfitriões bilingues formados — informados sobre a sua oferta, não apenas sobre a língua — são o investimento de maior alavancagem para expositores internacionais.",
          },
          {
            heading: "A feira é o princípio, não o evento",
            body: "A cultura de negócios angolana valoriza relações construídas ao longo do tempo. Os contactos que faz importam muito menos do que o seguimento que recebem. Planeie a sequência pós-feira — chamadas, reuniões, propostas — antes de a feira abrir, e mobilize-a em dias, não semanas.",
          },
        ],
        closing:
          "Abordada com método, uma única exposição bem executada pode comprimir meses de desenvolvimento de mercado numa semana. Abordada casualmente, é um expositor de brochuras caro. A diferença está na preparação e nas pessoas.",
      },
    },
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
