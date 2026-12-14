import { formatCurrencyBRL } from "@/lib/formatters";
import type { Benefit } from "../types";
import { legalValues } from "./legal-values";

const minimumWage = formatCurrencyBRL(legalValues.minimumWage);
const bpcIncomeLimit = formatCurrencyBRL(legalValues.bpcPerCapitaIncomeLimit);
const prisonAidIncomeLimit = formatCurrencyBRL(legalValues.prisonAidIncomeLimit);
const year = legalValues.referenceYear;

// Conteúdo informativo. Revisar com a advogada responsável antes de publicar.
export const benefits: readonly Benefit[] = [
  {
    id: "auxilio-acidente",
    title: "Auxílio-acidente",
    icon: "activity",
    summary: "Indenização mensal para quem ficou com sequela permanente depois de um acidente.",
    subtitle: "Indenização mensal para quem ficou com sequela permanente depois de um acidente.",
    whatItIs:
      "É uma indenização mensal paga pelo INSS ao segurado que sofreu um acidente e ficou com sequelas permanentes que reduzem a sua capacidade para o trabalho habitual.",
    whoHasRight: [
      "Segurado empregado, inclusive empregado doméstico e trabalhador avulso, urbano ou rural.",
      "Segurado especial, como o produtor rural em economia familiar.",
      "Quem teve a sequela permanente confirmada em perícia médica do INSS.",
      "Não há tempo mínimo de contribuição (carência) para este benefício.",
    ],
    value:
      "Corresponde a 50% do salário de benefício, calculado sobre a média dos salários de contribuição. Pode ser recebido junto com o salário, quando a atividade é compatível com a sequela.",
    notice:
      "Não é devido ao contribuinte individual nem ao segurado facultativo, e em regra deixa de ser pago com a aposentadoria. A concessão depende de perícia médica, e a negativa pode ser discutida na via administrativa ou judicial.",
    whatsappMessage: "Olá! Gostaria de conversar sobre o auxílio-acidente.",
  },
  {
    id: "bpc-loas",
    title: "BPC/LOAS",
    icon: "heartHandshake",
    summary:
      "Um salário mínimo por mês para pessoas com deficiência e idosos em situação de vulnerabilidade.",
    subtitle: "Benefício assistencial para idosos e pessoas com deficiência de baixa renda.",
    whatItIs:
      "O Benefício de Prestação Continuada garante um salário mínimo por mês a quem não tem meios de se manter nem de ser mantido pela família. Não é aposentadoria e não exige contribuição ao INSS.",
    whoHasRight: [
      "Pessoa idosa com 65 anos ou mais.",
      "Pessoa com deficiência de qualquer idade, com impedimento de longo prazo (de pelo menos 2 anos).",
      `Renda familiar de até 1/4 do salário mínimo por pessoa (${bpcIncomeLimit} em ${year}).`,
      "Família inscrita e com os dados atualizados no CadÚnico.",
    ],
    value: `Um salário mínimo por mês (${minimumWage} em ${year}), reajustado junto com o salário mínimo.`,
    notice:
      "O cálculo da renda familiar tem regras próprias: o BPC ou o benefício de até um salário mínimo de outro idoso ou pessoa com deficiência da família, e certos gastos com tratamento médico, podem ser tratados de forma diferente. A análise é feita caso a caso.",
    whatsappMessage: "Olá! Gostaria de conversar sobre o BPC/LOAS.",
  },
  {
    id: "auxilio-reclusao",
    title: "Auxílio-reclusão",
    icon: "lock",
    summary: "Proteção para a família do segurado de baixa renda que está preso.",
    subtitle: "Benefício pago à família do segurado de baixa renda preso em regime fechado.",
    whatItIs:
      "É um benefício pago aos dependentes do segurado do INSS que está preso em regime fechado. O valor não é pago à pessoa presa, e sim à família que dependia dela.",
    whoHasRight: [
      "Dependentes do segurado, como cônjuge, companheiro(a) e filhos.",
      "Segurado preso em regime fechado, com qualidade de segurado na data da prisão.",
      `Pelo menos ${legalValues.prisonAidMinContributions} contribuições mensais antes da prisão.`,
      `Média dos salários de contribuição dos 12 meses anteriores à prisão de até ${prisonAidIncomeLimit} (limite de ${year}).`,
    ],
    value: `Um salário mínimo por mês (${minimumWage} em ${year}), dividido igualmente entre os dependentes habilitados.`,
    notice:
      "O segurado preso não pode estar recebendo salário nem certos benefícios do INSS. Desde a Lei 15.358/2026, o pagamento é vedado aos dependentes de presos por crimes ligados a organizações criminosas ultraviolentas, grupos paramilitares e milícias. Cada situação depende de análise.",
    whatsappMessage: "Olá! Gostaria de conversar sobre o auxílio-reclusão.",
  },
  {
    id: "aposentadoria-rural",
    title: "Aposentadoria rural",
    icon: "wheat",
    summary: "Aposentadoria por idade para quem trabalha no campo ou na pesca artesanal.",
    subtitle: "Aposentadoria por idade, com idade reduzida, para quem vive do trabalho rural.",
    whatItIs:
      "É a aposentadoria por idade de quem trabalha no campo, na pesca artesanal ou em atividade extrativista. A idade mínima é cinco anos menor do que a exigida do trabalhador urbano.",
    whoHasRight: [
      "Agricultor familiar, pescador artesanal e indígena que trabalha em regime de economia familiar (segurado especial).",
      `${legalValues.ruralRetirement.minAgeMen} anos de idade, se homem, ou ${legalValues.ruralRetirement.minAgeWomen} anos, se mulher.`,
      `Pelo menos ${legalValues.ruralRetirement.minMonths / 12} anos (${legalValues.ruralRetirement.minMonths} meses) de atividade rural comprovada.`,
      "Autodeclaração do segurado especial e documentos que comprovem o trabalho no campo.",
    ],
    value: `Para o segurado especial, um salário mínimo por mês (${minimumWage} em ${year}), sem exigência de contribuição mensal ao INSS.`,
    notice:
      "Quem trabalhou também na cidade pode somar os períodos, mas, nesse caso, a idade mínima é maior e as regras mudam. A comprovação da atividade rural costuma ser o ponto central do pedido, por isso vale reunir os documentos com antecedência.",
    whatsappMessage: "Olá! Gostaria de conversar sobre a aposentadoria rural.",
  },
  {
    id: "salario-maternidade",
    title: "Salário-maternidade",
    icon: "baby",
    summary: "Renda por 120 dias para quem tem um filho, adota ou recebe guarda para adoção.",
    subtitle: "Benefício pago pelo INSS no nascimento, na adoção ou na guarda para adoção.",
    whatItIs: `Benefício pago pelo INSS durante ${legalValues.maternityDurationDays} dias em caso de parto, adoção ou guarda judicial para fins de adoção. Também existe em caso de aborto não criminoso, por período menor.`,
    whoHasRight: [
      "Seguradas do INSS: empregadas, domésticas, avulsas, contribuintes individuais, MEI, facultativas e seguradas especiais.",
      "Mães por parto, inclusive em caso de natimorto, e desempregadas que ainda mantêm a qualidade de segurada.",
      "Adotantes, homens ou mulheres, e quem tem guarda judicial para adoção de criança de até 12 anos.",
      "Em regra, sem carência após decisão do STF, mas é preciso ter a qualidade de segurada.",
    ],
    value: `Depende da categoria: empregadas recebem a remuneração, contribuintes individuais, MEI e facultativas recebem a média dos últimos 12 salários de contribuição, e seguradas especiais recebem um salário mínimo (${minimumWage} em ${year}).`,
    notice:
      "A exigência de carência mudou após decisão do STF, mas o INSS pode analisar cada pedido de forma diferente. O pedido pode ser feito em até 5 anos após o parto. Confirme o seu caso antes de tomar qualquer decisão.",
    whatsappMessage: "Olá! Gostaria de conversar sobre o salário-maternidade.",
  },
];
