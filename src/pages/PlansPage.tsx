import { useSite } from "@/contexts/SiteContext";
import ScrollReveal from "@/components/ScrollReveal";
import { Link } from "react-router-dom";
import { Check, Star } from "lucide-react";

const plans = [
  {
    name: "Essencial",
    price: "29,90",
    profile: "Ideal para jovens, estudantes e quem procura agilidade digital.",
    features: ["Telemedicina 24h ilimitada (Clínico Geral e Pediatria)", "Receitas e Atestados Digitais"],
    highlight: "Saúde na palma da mão por menos de R$ 1,00 por dia.",
    featured: false,
  },
  {
    name: "Cuidar +",
    price: "49,90",
    profile: "O primeiro passo para a segurança da sua família.",
    features: ["Tudo do Plano Essencial", "Seguro de Vida Individual", "Assistência Funeral Completa"],
    highlight: "Proteção para si e tranquilidade para quem ama.",
    featured: false,
  },
  {
    name: "Vida Plena",
    price: "69,90",
    profile: "Para quem considera o seu Pet como um membro da família.",
    features: ["Tudo do Plano Cuidar +", "Assistência Veterinária Especializada"],
    highlight: "Cuidado humano e carinho animal no mesmo plano.",
    featured: false,
  },
  {
    name: "Master Mais",
    price: "79,90",
    profile: "A blindagem 360º para quem não abre mão de nada.",
    features: ["Telemedicina 24h", "Seguro de Vida", "Assistência Pet", "Plano Odontológico Completo"],
    highlight: "A nossa oferta mais completa para o seu bem-estar total.",
    featured: true,
    badge: "O QUERIDINHO",
  },
  {
    name: "Premium Care",
    price: "99,90",
    profile: "Focado no cuidado compartilhado.",
    features: ["Telemedicina estendida para a família", "Seguro de Vida para o titular"],
    highlight: "A sua família ligada ao melhor da medicina digital.",
    featured: false,
  },
  {
    name: "Infinity",
    price: "199,90",
    profile: "A proteção de elite para o clã.",
    features: ["Todos os benefícios", "Saúde, Odonto, Pet e Seguros", "Estendido para titular e dependentes"],
    highlight: "A blindagem definitiva para as gerações da sua família.",
    featured: false,
  },
];

const PlansPage = () => {
  const { texts: t } = useSite();

  return (
    <div className="pt-16">
      <section className="py-24 section-padding">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h1 className="font-display text-4xl md:text-6xl font-bold max-w-3xl leading-[1.05]">
              {t["plans.headline"]}
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">
              {t["plans.experience"]}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={180}>
            <div className="mt-12 grid sm:grid-cols-2 md:grid-cols-4 gap-4">
              {[
                "Sem Carências para Telemedicina",
                "Atendimento Nacional",
                "Inclusividade Pet",
                "Segurança Financeira",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-secondary/10 rounded-xl">
                  <Star size={16} className="text-secondary shrink-0" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="pb-24 section-padding">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <ScrollReveal key={i} delay={i * 80}>
              <div
                className={`relative rounded-2xl p-8 border h-full flex flex-col transition-shadow hover:shadow-lg ${
                  plan.featured
                    ? "bg-primary text-primary-foreground border-primary shadow-xl shadow-primary/20"
                    : "bg-card"
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-6 bg-secondary text-secondary-foreground text-xs font-bold px-3 py-1 rounded-full">
                    {plan.badge}
                  </span>
                )}
                <h3 className="font-display font-bold text-2xl">{plan.name}</h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-sm opacity-70">R$</span>
                  <span className="text-4xl font-display font-bold">{plan.price}</span>
                  <span className="text-sm opacity-70">/mês</span>
                </div>
                <p className={`mt-4 text-sm leading-relaxed ${plan.featured ? "opacity-80" : "text-muted-foreground"}`}>
                  {plan.profile}
                </p>
                <div className="mt-6 flex-1 space-y-3">
                  {plan.features.map((f, fi) => (
                    <div key={fi} className="flex items-start gap-2">
                      <Check size={16} className={`mt-0.5 shrink-0 ${plan.featured ? "text-secondary" : "text-primary"}`} />
                      <span className="text-sm">{f}</span>
                    </div>
                  ))}
                </div>
                <p className={`mt-6 text-xs italic ${plan.featured ? "opacity-70" : "text-muted-foreground"}`}>
                  "{plan.highlight}"
                </p>
                <button
                  className={`mt-6 w-full py-3 rounded-xl font-semibold text-sm transition-all active:scale-[0.97] ${
                    plan.featured
                      ? "bg-secondary text-secondary-foreground hover:opacity-90"
                      : "bg-primary text-primary-foreground hover:opacity-90"
                  }`}
                >
                  Contratar
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="py-16 section-padding bg-card">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <h2 className="font-display text-2xl font-bold mb-4">Benefícios em todos os planos</h2>
            <div className="grid sm:grid-cols-3 gap-6 mt-8">
              {[
                "Prescrições Digitais aceitas em todas as farmácias",
                "Histórico completo no App",
                "Suporte 24/7 sempre pronto",
              ].map((b, i) => (
                <div key={i} className="p-6 rounded-xl bg-background">
                  <p className="text-sm font-medium">{b}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default PlansPage;
