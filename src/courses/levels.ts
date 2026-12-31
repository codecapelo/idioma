/** Os seis níveis da escala europeia (QECR), do que a pessoa consegue fazer em cada um. */
export const LEVELS = [
  {
    id: "A1",
    name: "Iniciante",
    can: "Usa frases básicas do dia a dia, se apresenta e responde a perguntas simples quando falam devagar.",
  },
  {
    id: "A2",
    name: "Básico",
    can: "Se vira em rotinas simples: compras, dados pessoais e conversas diretas sobre o que já conhece.",
  },
  {
    id: "B1",
    name: "Intermediário",
    can: "Acompanha conversas claras sobre trabalho, estudo e viagens, conta experiências e explica uma opinião.",
  },
  {
    id: "B2",
    name: "Independente",
    can: "Lê textos mais complexos, conversa com nativos com naturalidade e trabalha em espanhol.",
  },
  {
    id: "C1",
    name: "Avançado",
    can: "Entende textos longos e o que fica implícito, e fala com fluência no estudo e no trabalho.",
  },
  {
    id: "C2",
    name: "Domínio pleno",
    can: "Entende praticamente tudo, resume fontes diferentes e percebe as nuances mais finas.",
  },
] as const;

export type LevelId = (typeof LEVELS)[number]["id"];
