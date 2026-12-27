import type { ProjectCase } from "@/data/project-cases";

export const oficinaNodeCase: ProjectCase = {
  slug: "oficinanode",
  title: "OficinaNode",
  eyebrow: "Gestão para oficinas de carro e moto",
  status: "MVP funcional",
  category: "Sistema",
  summary:
    "Plataforma de gestão para oficinas, reunindo ordens de serviço, financeiro, estoque, clientes, veículos, agenda e rotina operacional em um único ambiente.",
  coverImage: "/projetos/oficinanode/home.jpg",
  coverWidth: 800,
  coverHeight: 500,
  liveUrl: "https://oficinanode.vercel.app",
  liveLabel: "Conhecer OficinaNode",
  tags: ["Oficinas", "Ordens de serviço", "Financeiro", "Estoque"],
  overview:
    "O OficinaNode nasceu de uma necessidade simples de controle de estoque e evoluiu para uma plataforma operacional voltada à rotina completa de oficinas de carro e moto.",
  challenge:
    "Oficinas pequenas e médias costumam espalhar informações entre papel, WhatsApp, planilhas e sistemas isolados. Isso dificulta acompanhar serviços, pagamentos, peças, clientes, veículos e o andamento da operação.",
  solution:
    "A solução centraliza o fluxo da oficina em módulos conectados: ordens de serviço, cadastro de clientes e veículos, financeiro, estoque, compras, agenda, documentos e acompanhamento operacional. A evolução do produto é feita a partir de uso real e feedback de oficinas.",
  highlights: [
    "Ordens de serviço com fluxo comercial e acompanhamento da execução.",
    "Financeiro com recebimentos, despesas, pagamentos parciais e múltiplas formas de pagamento.",
    "Estoque integrado a peças e insumos, com leitura de código de barras por câmera.",
    "Cadastro de clientes, veículos, serviços e histórico operacional.",
    "Agendamento público e recursos de relacionamento com o cliente.",
    "Base preparada para operação multiempresa, relatórios e evolução como SaaS.",
  ],
  result:
    "O projeto deixou de ser um controle isolado de estoque e passou a funcionar como uma base de gestão de oficina, já utilizada em cenário real e preparada para continuar evoluindo comercialmente.",
  results: [
    "Mais processos reunidos em uma única plataforma.",
    "Produto validado em rotina real de oficina.",
    "Base técnica pronta para ampliar módulos e atender novas oficinas.",
  ],
  gallerySection: {
    title: "O orçamento que o cliente aprova no celular",
    description: "Dados de demonstração. O cliente recebe o link, autoriza serviço por serviço e a decisão fica registrada na OS.",
  },
  gallery: [
    {
      src: "/projetos/oficinanode/etapas-da-os.png",
      width: 1240,
      height: 804,
      alt: "Ordem de serviço do OficinaNode com etapas, histórico e peças",
      title: "Cada OS com suas etapas",
      caption: "Diagnóstico, orçamento, aprovação, execução e entrega, com histórico registrado.",
      layout: "full",
    },
    {
      src: "/projetos/oficinanode/orcamento-cliente.jpg",
      width: 809,
      height: 907,
      alt: "Orçamento digital do OficinaNode aberto no celular do cliente",
      caption: "Orçamento digital com serviços, peças e valores.",
      layout: "third",
    },
    {
      src: "/projetos/oficinanode/orcamento-autorizado.jpg",
      width: 800,
      height: 896,
      alt: "Cliente autorizando o serviço no orçamento digital",
      caption: "O cliente autoriza cada serviço e vê o total.",
      layout: "third",
    },
    {
      src: "/projetos/oficinanode/orcamento-confirmado.jpg",
      width: 800,
      height: 896,
      alt: "Confirmação da decisão registrada no orçamento digital",
      caption: "Decisão confirmada e registrada com data e hora.",
      layout: "third",
    },
  ],
  stack: [
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Express",
    "PostgreSQL",
  ],
  seo: {
    title: "OficinaNode | Gestão para Oficinas",
    description:
      "Case do OficinaNode, plataforma da San_Node para gestão de oficinas com ordens de serviço, financeiro, estoque, clientes, veículos e operação integrada.",
    openGraphDescription:
      "Gestão integrada para oficinas de carro e moto, com ordens de serviço, financeiro, estoque, clientes, veículos e agenda.",
    twitterDescription:
      "Case do OficinaNode: gestão integrada para oficinas de carro e moto.",
  },
};

export const agendaNodeCase: ProjectCase = {
  slug: "agendanode",
  title: "AgendaNode",
  eyebrow: "Agenda e gestão para negócios de beleza",
  status: "MVP funcional",
  category: "Sistema",
  summary:
    "SaaS multiempresa para agendamento e gestão de profissionais autônomos, barbearias, salões, estética, tranças, unhas e outros negócios de atendimento.",
  coverImage: "/projetos/agendanode/home.jpg",
  coverWidth: 800,
  coverHeight: 505,
  liveUrl: "https://agendanode-gamma.vercel.app",
  liveLabel: "Conhecer AgendaNode",
  tags: ["Agendamento", "Beleza", "SaaS", "Multiempresa"],
  overview:
    "O AgendaNode foi estruturado para negócios que dependem de agenda, equipe e atendimento recorrente, mas precisam de mais controle do que uma agenda isolada consegue oferecer.",
  challenge:
    "Organizar serviços, profissionais, horários, clientes, pagamentos e disponibilidade sem criar uma operação pesada para quem trabalha diretamente com atendimento.",
  solution:
    "A plataforma combina agendamento público e operacional com clientes, serviços, profissionais, horários, bloqueios, caixa, estoque, relatórios e recursos multiempresa. O produto também possui onboarding, permissões por função e backoffice da San_Node para administração da plataforma.",
  highlights: [
    "Agendamento público, manual e reagendamento com regras de disponibilidade.",
    "Serviços, categorias, profissionais, horários e bloqueios configuráveis.",
    "Clientes com histórico, exportação e recursos de privacidade.",
    "Caixa com pagamentos parciais, estornos e despesas.",
    "Estoque, relatórios e módulos habilitados por estabelecimento.",
    "Arquitetura multiempresa com RBAC, onboarding e Backoffice San_Node.",
  ],
  result:
    "O AgendaNode chegou a uma base SaaS funcional, com núcleo operacional, controles de segurança e estrutura preparada para implantação em diferentes negócios de beleza e atendimento.",
  results: [
    "Fluxo de agenda e atendimento centralizado.",
    "Estrutura multiempresa pronta para diferentes operações.",
    "Base preparada para implantação, planos e evolução comercial.",
  ],
  stack: [
    "Next.js",
    "React",
    "TypeScript",
    "Prisma",
    "PostgreSQL",
    "Neon",
  ],
  seo: {
    title: "AgendaNode | Agendamento e Gestão para Beleza",
    description:
      "Case do AgendaNode, SaaS da San_Node para agendamento e gestão de profissionais, salões, barbearias, estética e outros negócios de atendimento.",
    openGraphDescription:
      "Agenda, clientes, profissionais, caixa, estoque e gestão multiempresa para negócios de beleza e atendimento.",
    twitterDescription:
      "Case do AgendaNode: agendamento e gestão para negócios de beleza e atendimento.",
  },
};

export const vitrineNodeCase: ProjectCase = {
  "slug": "vitrinenode",
  "title": "VitrineNode",
  "eyebrow": "Loja online com pedido pelo WhatsApp",
  "status": "MVP funcional",
  "category": "Sistema",
  "summary": "Vitrine de produtos para pequenos negócios: o cliente monta o carrinho e o pedido chega pronto no WhatsApp da loja.",
  "coverImage": "/projetos/vitrinenode/home.jpg",
  "coverWidth": 1440,
  "coverHeight": 900,
  "liveUrl": "https://vitrinenode.vercel.app",
  "liveLabel": "Conhecer VitrineNode",
  "tags": [
    "Vitrine",
    "WhatsApp",
    "Pedidos",
    "Multiloja"
  ],
  "overview": "Cada lojista cria a sua loja, ganha um endereço próprio de vitrine e um painel para cuidar dos produtos e dos pedidos.",
  "challenge": "Quem vende pelo WhatsApp costuma responder preço e foto um por um e montar o pedido à mão na conversa.",
  "solution": "Uma vitrine com fotos, categorias, promoção e carrinho. O pedido chega organizado no WhatsApp e fica salvo no painel. O pagamento é combinado direto com o cliente.",
  "highlights": [
    "Produtos com até 4 fotos, categorias, promoção e marcação de esgotado.",
    "Pedidos salvos no painel, com acompanhamento de status.",
    "Horário de funcionamento, taxa de entrega e pedido mínimo.",
    "Link com prévia no WhatsApp e QR Code da loja."
  ],
  "result": "Produto publicado e pronto para receber as primeiras lojas.",
  "results": [
    "Pedido chega montado, com itens e total.",
    "Cada loja enxerga apenas os próprios dados."
  ],
  "stack": [
    "Next.js",
    "TypeScript",
    "Prisma",
    "PostgreSQL",
    "Neon"
  ],
  "seo": {
    "title": "VitrineNode | Loja online com pedido pelo WhatsApp",
    "description": "Vitrine de produtos da San_Node com carrinho e pedido direto no WhatsApp da loja."
  }
};

export const repNodeCase: ProjectCase = {
  "slug": "repnode",
  "title": "RepNode",
  "eyebrow": "CRM para representantes comerciais",
  "status": "Em desenvolvimento",
  "category": "Sistema",
  "summary": "Carteira de clientes, pedidos e comissões para quem representa várias indústrias.",
  "coverImage": "/projetos/repnode/home.jpg",
  "coverWidth": 1440,
  "coverHeight": 900,
  "tags": [
    "Representação comercial",
    "CRM",
    "Pedidos",
    "Comissões"
  ],
  "overview": "O RepNode reúne em um só lugar a rotina do representante que vende para várias representadas, pelo computador ou pelo celular.",
  "challenge": "Clientes, visitas, pedidos e comissões de cada representada acabam espalhados em planilhas e conversas.",
  "solution": "Um sistema web instalável no celular para organizar a carteira, montar pedidos e acompanhar quanto há a receber de cada representada.",
  "highlights": [
    "Clientes, contatos e visitas em um só lugar.",
    "Pedido montado pelo celular.",
    "Comissões por representada.",
    "Acesso por convite e verificação em duas etapas."
  ],
  "result": "Sistema web publicado, em evolução.",
  "results": [
    "Carteira, pedidos e comissões conectados.",
    "Dados separados por conta."
  ],
  "stack": [
    "Next.js",
    "React",
    "TypeScript",
    "Prisma",
    "PostgreSQL",
    "Neon"
  ],
  "seo": {
    "title": "RepNode | CRM para representantes comerciais",
    "description": "CRM da San_Node para representantes: carteira, pedidos e comissões."
  }
};

export const productCases = [oficinaNodeCase, agendaNodeCase, vitrineNodeCase, repNodeCase] as const;
