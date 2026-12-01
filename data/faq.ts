export type FaqItem = { question: string; answer: string };

/** Perguntas que clientes fazem antes de contratar. Usadas na home e no FAQPage JSON-LD. */
export const homeFaq: FaqItem[] = [
  {
    question: "Como faço para tirar meu negócio do papel?",
    answer:
      "Você me conta no WhatsApp como o negócio funciona hoje: o que anota no caderno, na planilha ou nas mensagens. A partir disso eu proponho um site, um sistema ou uma automação, com escopo, prazo e valor claros antes de começar.",
  },
  {
    question: "Que tipo de site, sistema ou automação vocês fazem?",
    answer:
      "Sites que geram contato pelo WhatsApp, sistemas web sob medida para controlar clientes, pedidos, estoque ou agenda, e automações para planilhas e tarefas repetitivas.",
  },
  {
    question: "Quanto custa e quanto tempo leva?",
    answer:
      "Depende do que o seu negócio precisa. Depois de uma conversa rápida eu passo valor e prazo por escrito, antes de qualquer desenvolvimento.",
  },
  {
    question: "A San_Node atende fora de Natal?",
    answer:
      "Sim. A San_Node fica em Natal, RN, e o trabalho é feito online para negócios de todo o Brasil.",
  },
  {
    question: "Quem vai fazer o meu projeto?",
    answer:
      "Eu mesmo, Flávio. Você fala direto com quem desenvolve, sem intermediários.",
  },
  {
    question: "E depois que o projeto fica pronto?",
    answer:
      "Eu publico, ensino a usar e sigo ajustando conforme o uso, para o projeto continuar acompanhando o seu negócio.",
  },
];
