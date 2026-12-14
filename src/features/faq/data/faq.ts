import type { FaqItem } from "../types";

// Conteúdo informativo, sem promessa de resultado, prazo ou valor.
export const faqItems: readonly FaqItem[] = [
  {
    id: "primeiro-contato",
    question: "O primeiro contato tem algum custo?",
    answer:
      "A primeira conversa serve para entender o que aconteceu e explicar, em linguagem simples, quais caminhos existem. Qualquer questão sobre honorários é esclarecida de forma transparente, antes de qualquer decisão.",
  },
  {
    id: "beneficio-negado",
    question: "Meu benefício foi negado pelo INSS. Ainda vale a pena procurar o escritório?",
    answer:
      "Uma negativa não encerra a discussão. Em muitos casos ela pode ser analisada e questionada na via administrativa ou judicial, e cada situação exige a leitura dos documentos e do motivo da negativa. Não é possível prometer resultado, mas é possível avaliar os caminhos com cuidado.",
  },
  {
    id: "atendimento",
    question: "Preciso ir até o escritório ou posso ser atendido à distância?",
    answer:
      "Atendemos presencialmente no Recife e à distância, por WhatsApp e chamada, para clientes de todo o Pernambuco.",
  },
  {
    id: "documentos",
    question: "Que documentos devo ter em mãos?",
    answer:
      "Documento com foto, CPF e, se houver, a carta de negativa do INSS. Também ajudam laudos, carteira de trabalho e comprovantes ligados à sua situação. Não é preciso reunir tudo antes da primeira conversa.",
  },
  {
    id: "prazo",
    question: "Quanto tempo leva para o INSS responder?",
    answer:
      "O prazo varia conforme o benefício, a documentação e a análise do INSS. Por isso não prometemos prazos, mas mantemos você informado a cada etapa.",
  },
  {
    id: "sem-advogado",
    question: "Posso pedir o benefício sozinho, sem advogado?",
    answer:
      "Sim, o pedido pode ser feito pelo Meu INSS ou pela central 135. O acompanhamento jurídico ajuda a organizar os documentos, conferir os requisitos e lidar com eventuais negativas.",
  },
];
