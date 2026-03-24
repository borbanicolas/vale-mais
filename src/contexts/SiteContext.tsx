import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface SiteColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  foreground: string;
}

const defaultColors: SiteColors = {
  primary: "270 51% 35%",
  secondary: "40 92% 52%",
  accent: "270 30% 48%",
  background: "260 20% 97%",
  foreground: "270 30% 12%",
};

export interface SiteTexts {
  [key: string]: string;
}

const defaultTexts: SiteTexts = {
  "hero.title": "Saúde de qualidade e benefícios que cabem no seu bolso.",
  "hero.subtitle": "Ter um médico 24h à sua disposição nunca foi tão fácil. Com a ValeMais+, você cuida da sua saúde, protege sua família e ainda garante o bem-estar do seu pet. Sem filas, sem burocracia e com todo o respeito que você merece.",
  "hero.slogan": "ValeMais+ — Benefício para todos.",
  "hero.cta": "QUERO CONTRATAR AGORA",
  "hero.cta2": "QUERO SER UM FRANQUEADO",

  "offer.title": "A Melhor Oferta de Saúde do Brasil",
  "offer.text": "Nós unimos tudo o que você precisa em um único lugar. Não é apenas uma consulta, é um ecossistema de cuidado criado para democratizar o acesso à saúde digna.",
  "offer.item1": "Atendimento sem carência.",
  "offer.item2": "Preço justo (menos de R$ 1,00/dia).",
  "offer.item3": "Sem limites de uso para telemedicina.",

  "specialists.title": "Especialistas e Tudo que Inclui",
  "specialists.text": "Acesso direto a profissionais capacitados para cuidar de você em todas as frentes.",

  "compare.title": "Compare e Decida",
  "howItWorks.title": "Como Funciona",
  "guarantee.title": "Garantia Total, Sem Riscos",
  "guarantee.text": "Sua satisfação e tranquilidade são nossa prioridade número um. Acreditamos tanto no nosso cuidado que garantimos transparência total: sem letras miúdas, sem taxas escondidas e com cancelamento facilitado caso você não se sinta acolhido.",
  "faq.title": "Perguntas Frequentes",

  "plans.headline": "Sua saúde não é um pacote fechado. É um cuidado que se adapta à sua vida.",
  "plans.experience": "Aqui você não é apenas um número de contrato. Você faz parte de uma comunidade que prioriza o bem-estar real, com acesso imediato e sem letras miúdas. O nosso compromisso é que o cuidado chegue antes da preocupação.",

  "franchise.headline": "Saia do mercado de vendas e entre no mercado de recorrência. Construa seu império com a ValeMais+.",
  "franchise.reality": "Você não está comprando um 'kit de vendas'. Está adquirindo uma infraestrutura de saúde digital pronta para rodar, com suporte que você não encontraria nem em franquias de 100 mil reais.",

  "business.headline": "Sua empresa é feita de pessoas. Cuide delas com a inteligência que o mercado exige.",
  "business.subtitle": "Ofereça o benefício de saúde mais completo e acessível do Brasil. Reduza o absenteísmo, aumente o engajamento e proteja o seu time de ponta a ponta.",
};

interface SiteContextType {
  colors: SiteColors;
  texts: SiteTexts;
  updateColor: (key: keyof SiteColors, value: string) => void;
  updateText: (key: string, value: string) => void;
  resetAll: () => void;
}

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export const SiteProvider = ({ children }: { children: ReactNode }) => {
  const [colors, setColors] = useState<SiteColors>(() => {
    const saved = localStorage.getItem("valemais-colors");
    return saved ? JSON.parse(saved) : defaultColors;
  });

  const [texts, setTexts] = useState<SiteTexts>(() => {
    const saved = localStorage.getItem("valemais-texts");
    return saved ? { ...defaultTexts, ...JSON.parse(saved) } : defaultTexts;
  });

  useEffect(() => {
    localStorage.setItem("valemais-colors", JSON.stringify(colors));
    const root = document.documentElement;
    root.style.setProperty("--primary", colors.primary);
    root.style.setProperty("--secondary", colors.secondary);
    root.style.setProperty("--accent", colors.accent);
    root.style.setProperty("--background", colors.background);
    root.style.setProperty("--foreground", colors.foreground);
  }, [colors]);

  useEffect(() => {
    localStorage.setItem("valemais-texts", JSON.stringify(texts));
  }, [texts]);

  const updateColor = (key: keyof SiteColors, value: string) => {
    setColors((prev) => ({ ...prev, [key]: value }));
  };

  const updateText = (key: string, value: string) => {
    setTexts((prev) => ({ ...prev, [key]: value }));
  };

  const resetAll = () => {
    setColors(defaultColors);
    setTexts(defaultTexts);
    localStorage.removeItem("valemais-colors");
    localStorage.removeItem("valemais-texts");
  };

  return (
    <SiteContext.Provider value={{ colors, texts, updateColor, updateText, resetAll }}>
      {children}
    </SiteContext.Provider>
  );
};

export const useSite = () => {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used within SiteProvider");
  return ctx;
};

export { defaultColors, defaultTexts };
