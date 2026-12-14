export interface QuizQuestion {
  readonly id: string;
  readonly shortLabel: string;
  readonly title: string;
  readonly options: readonly string[];
}

export const benefitQuizContent = {
  eyebrow: "Orientação inicial",
  title: "Descubra por onde começar",
  description:
    "Responda três perguntas rápidas. Ao final, enviamos suas respostas para a equipe pelo WhatsApp, para uma conversa mais objetiva.",
  questions: [
    {
      id: "situacao",
      shortLabel: "Situação",
      title: "Qual é a sua situação hoje?",
      options: [
        "Estou sem conseguir trabalhar por doença ou acidente",
        "Quero me aposentar",
        "Perdi um familiar e quero saber sobre pensão",
        "Preciso de apoio para idoso ou pessoa com deficiência com baixa renda",
        "Meu benefício foi negado ou cortado",
      ],
    },
    {
      id: "contribuicao",
      shortLabel: "Contribuição ao INSS",
      title: "Você já contribuiu para o INSS?",
      options: ["Sim, por muitos anos", "Sim, por pouco tempo", "Nunca contribuí", "Não sei dizer"],
    },
    {
      id: "pedido",
      shortLabel: "Pedido no INSS",
      title: "Já fez algum pedido no INSS?",
      options: ["Ainda não", "Fiz e estou aguardando", "Fiz e foi negado"],
    },
  ] satisfies readonly QuizQuestion[],
  resultTitle: "Obrigado! Já temos o essencial",
  resultText:
    "Envie suas respostas pelo WhatsApp e a equipe analisa o seu caso com atenção.",
  resultCta: "Enviar respostas no WhatsApp",
  restart: "Refazer",
  back: "Voltar",
  disclaimer:
    "Este questionário é apenas um primeiro contato, não substitui uma consulta jurídica e não garante resultado.",
} as const;