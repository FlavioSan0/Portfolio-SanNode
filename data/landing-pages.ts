export type LandingPage = {
  slug: string;
  /** Título da aba/Google (até ~60 caracteres). */
  title: string;
  /** Descrição do resultado de busca (até ~155 caracteres). */
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  /** Nome do serviço usado nos dados estruturados. */
  serviceName: string;
  problems: { title: string; text: string }[];
  deliverables: string[];
  faq: { question: string; answer: string }[];
  ctaTitle: string;
  whatsappMessage: string;
  related: string[];
};

export const landingPages: LandingPage[] = [
  {
    slug: "site-para-empresa-em-natal",
    title: "Criação de site para empresa em Natal, RN",
    description:
      "Site profissional para empresas de Natal e todo o Brasil: rápido, no celular e com botão de WhatsApp para o cliente chamar. Orçamento direto com quem faz.",
    eyebrow: "Sites em Natal, RN",
    h1: "Site para empresa em Natal que faz o cliente chamar no WhatsApp.",
    intro:
      "Se hoje seu negócio só existe no Instagram ou no boca a boca, um site próprio coloca você nas buscas do Google e passa mais confiança antes do primeiro contato. Eu crio o site, publico e deixo tudo pronto para o cliente falar com você.",
    serviceName: "Criação de site para empresa",
    problems: [
      {
        title: "Quem pesquisa não encontra você",
        text: "Sem um site, quem procura seu serviço no Google acaba chegando no concorrente que tem página própria.",
      },
      {
        title: "O Instagram não explica tudo",
        text: "Preço, horário, como funciona e onde fica ficam espalhados. No site, tudo fica em um lugar só.",
      },
      {
        title: "O contato se perde",
        text: "Com botão de WhatsApp em cada parte da página, o cliente chama sem precisar procurar o número.",
      },
    ],
    deliverables: [
      "Site que abre rápido e funciona bem no celular",
      "Textos pensados para quem busca o seu serviço",
      "Botão de WhatsApp e formulário de contato",
      "Cadastro no Google (Search Console e Meu Negócio) para você aparecer nas buscas",
      "Publicação no ar e ajuda para configurar o seu domínio próprio",
    ],
    faq: [
      {
        question: "Vocês atendem só Natal?",
        answer:
          "A San_Node fica em Natal, RN, mas o trabalho é todo online e atende negócios de qualquer cidade do Brasil.",
      },
      {
        question: "Quanto custa um site para a minha empresa?",
        answer:
          "Depende do que o seu negócio precisa. Depois de uma conversa rápida no WhatsApp eu passo escopo, prazo e valor antes de começar qualquer desenvolvimento.",
      },
      {
        question: "Eu consigo pedir ajustes depois?",
        answer:
          "Sim. Depois de publicar eu sigo ajustando conforme o uso, e ensino você a mexer no que for simples.",
      },
    ],
    ctaTitle: "Vamos colocar seu negócio no Google?",
    whatsappMessage: "Oi, Flávio! Vi a página de site para empresa em Natal e quero um orçamento.",
    related: ["sistema-sob-medida-para-pequenas-empresas", "automacao-de-planilhas-e-processos"],
  },
  {
    slug: "sistema-sob-medida-para-pequenas-empresas",
    title: "Sistema sob medida para pequenas empresas",
    description:
      "Sistema web sob medida para tirar o negócio do papel e da planilha: controle de clientes, pedidos, estoque e agenda do jeito que a sua empresa trabalha.",
    eyebrow: "Sistemas sob medida",
    h1: "Quer tirar seu negócio do papel? Um sistema feito do jeito que você trabalha.",
    intro:
      "Caderno, planilha e mensagens soltas funcionam até o negócio crescer. Eu desenvolvo sistemas simples e sob medida para organizar clientes, pedidos, estoque ou agenda, sem você ter de se adaptar a um programa pronto.",
    serviceName: "Desenvolvimento de sistema sob medida",
    problems: [
      {
        title: "Tudo anotado no caderno",
        text: "Informação em papel se perde, não gera relatório e só quem anotou consegue achar.",
      },
      {
        title: "Planilhas que ninguém entende",
        text: "Quando cada pessoa mexe de um jeito, a planilha quebra e os números não batem.",
      },
      {
        title: "Programas prontos que não encaixam",
        text: "Sistema de prateleira cobra por recursos que você não usa e não tem o que você precisa.",
      },
    ],
    deliverables: [
      "Sistema web que abre no celular e no computador",
      "Cadastros, controle e relatórios do que importa para o seu negócio",
      "Acesso por login para você e sua equipe",
      "Treinamento rápido para usar no dia a dia",
      "Acompanhamento depois da entrega, com ajustes conforme o uso",
    ],
    faq: [
      {
        question: "Preciso saber de tecnologia para usar?",
        answer:
          "Não. O sistema é montado em cima da sua rotina e eu ensino a usar. A ideia é ficar mais simples que o caderno.",
      },
      {
        question: "Que tipo de negócio pode ter um sistema?",
        answer:
          "Oficinas, restaurantes, agendas de serviço, controle de estoque e financeiro, entre outros. Veja alguns exemplos nos trabalhos publicados no site.",
      },
      {
        question: "Dá para começar pequeno?",
        answer:
          "Dá. Dá para começar pelo que mais dói hoje, como pedidos ou agenda, e ir crescendo o sistema depois.",
      },
    ],
    ctaTitle: "Vamos tirar seu negócio do papel?",
    whatsappMessage: "Oi, Flávio! Quero tirar meu negócio do papel e ver como um sistema sob medida funcionaria.",
    related: ["automacao-de-planilhas-e-processos", "site-para-empresa-em-natal"],
  },
  {
    slug: "automacao-de-planilhas-e-processos",
    title: "Automação de planilhas e processos para empresas",
    description:
      "Automatize planilhas, formulários e tarefas repetitivas do seu negócio e ganhe tempo. Automações sob medida para pequenas empresas, com suporte direto.",
    eyebrow: "Automação",
    h1: "Automação de planilhas e processos para você parar de fazer tudo na mão.",
    intro:
      "Copiar dado de um lugar para outro, montar relatório e responder as mesmas perguntas todo dia toma horas. Eu automatizo essas tarefas para o seu time gastar o tempo no que realmente dá retorno.",
    serviceName: "Automação de processos e planilhas",
    problems: [
      {
        title: "Retrabalho todo dia",
        text: "Digitar a mesma informação em dois lugares gera erro e cansa quem faz.",
      },
      {
        title: "Relatório demorado",
        text: "Juntar números de várias planilhas para montar um relatório consome horas toda semana.",
      },
      {
        title: "Informação espalhada",
        text: "Pedidos no WhatsApp, valores na planilha, prazos na cabeça: nada se conversa.",
      },
    ],
    deliverables: [
      "Mapeamento do que é repetitivo na sua rotina",
      "Automações em planilhas, formulários e ferramentas que você já usa",
      "Relatórios e painéis que se atualizam sozinhos",
      "Documentação simples de como tudo funciona",
      "Suporte para ajustar quando o processo mudar",
    ],
    faq: [
      {
        question: "Preciso trocar as ferramentas que já uso?",
        answer:
          "Na maioria dos casos não. Eu parto do que você já usa, como planilhas e formulários, e automatizo em cima disso.",
      },
      {
        question: "Que tarefas dá para automatizar?",
        answer:
          "Cadastros, envio de avisos, consolidação de dados, relatórios e controles de equipe, por exemplo. Na conversa inicial eu identifico o que vale a pena.",
      },
      {
        question: "Como sei se compensa?",
        answer:
          "Antes de começar eu estimo o tempo que a tarefa consome hoje, para você decidir com clareza se faz sentido automatizar.",
      },
    ],
    ctaTitle: "Qual tarefa você quer parar de fazer na mão?",
    whatsappMessage: "Oi, Flávio! Quero automatizar tarefas e planilhas do meu negócio. Podemos conversar?",
    related: ["sistema-sob-medida-para-pequenas-empresas", "site-para-empresa-em-natal"],
  },
];

export function getLandingPage(slug: string) {
  return landingPages.find((page) => page.slug === slug);
}
