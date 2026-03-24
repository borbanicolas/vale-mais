import { useSite } from "@/contexts/SiteContext";
import ScrollReveal from "@/components/ScrollReveal";
import { Building2, TrendingDown, Zap, Trophy, LayoutDashboard, HeartPulse, Award, Phone, FileText, Shield, PawPrint, ClipboardList, Send, Rocket } from "lucide-react";

const BusinessPage = () => {
  const { texts: t } = useSite();

  const whyItems = [
    { icon: TrendingDown, title: "Redução Drástica do Absenteísmo", desc: "80% dos problemas de saúde podem ser resolvidos via telemedicina." },
    { icon: Building2, title: "Custo sob Controle", desc: "Planos de R$ 9,90 a R$ 29,90 por vida conforme o volume." },
    { icon: Zap, title: "Ativação em 24 Horas", desc: "Sem burocracia, sem exames admissionais e sem carência." },
    { icon: Trophy, title: "Diferencial Competitivo", desc: "Atraia e retenha talentos com suporte médico 24h." },
  ];

  const companyBenefits = [
    { icon: LayoutDashboard, title: "Painel de Gestão Completo", desc: "Controle total de inclusões, exclusões e faturamento." },
    { icon: HeartPulse, title: "Saúde Preventiva", desc: "Acesso a médicos, nutricionistas e psicólogos." },
    { icon: Award, title: "Marca Empregadora", desc: "Mostre que sua empresa se preocupa com o bem-estar real." },
  ];

  const employeeBenefits = [
    { icon: Phone, title: "Médico 24h", desc: "Atendimento imediato por vídeo, onde quer que esteja." },
    { icon: FileText, title: "Receitas e Atestados Digitais", desc: "Tudo direto no celular com validade nacional." },
    { icon: Shield, title: "Segurança para a Família", desc: "Seguro de vida e assistência funeral inclusos." },
    { icon: PawPrint, title: "Cuidado Pet Integrado", desc: "Bem-estar do pet influencia na felicidade do dono." },
  ];

  const steps = [
    { icon: ClipboardList, title: "Solicite uma Proposta", desc: "Analisamos o tamanho da sua equipe." },
    { icon: Send, title: "Envio da Base de Vidas", desc: "Envie a lista de colaboradores via planilha." },
    { icon: Rocket, title: "Ativação Digital", desc: "Em até 24h, sua equipe já pode começar a usar." },
  ];

  return (
    <div className="pt-16">
      <section className="py-24 section-padding">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h1 className="font-display text-4xl md:text-6xl font-bold max-w-4xl leading-[1.05]">
              {t["business.headline"]}
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">
              {t["business.subtitle"]}
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-20 section-padding bg-card">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-12">Por que contratar a ValeMais+?</h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 gap-6">
            {whyItems.map((item, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div className="p-8 rounded-2xl bg-background border hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center mb-4">
                    <item.icon size={22} className="text-secondary" />
                  </div>
                  <h3 className="font-display font-bold text-lg">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 section-padding">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <ScrollReveal>
              <h2 className="font-display text-2xl font-bold mb-8">Para a Empresa</h2>
            </ScrollReveal>
            <div className="space-y-6">
              {companyBenefits.map((item, i) => (
                <ScrollReveal key={i} delay={i * 80}>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon size={18} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
          <div>
            <ScrollReveal>
              <h2 className="font-display text-2xl font-bold mb-8">Para o Colaborador</h2>
            </ScrollReveal>
            <div className="space-y-6">
              {employeeBenefits.map((item, i) => (
                <ScrollReveal key={i} delay={i * 80}>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0">
                      <item.icon size={18} className="text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 section-padding bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="font-display text-3xl font-bold mb-12">Como contratar</h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center shrink-0">
                    <step.icon size={22} className="text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg">{step.title}</h3>
                    <p className="text-sm opacity-80 mt-1">{step.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={400}>
            <button className="mt-12 bg-secondary text-secondary-foreground px-8 py-4 rounded-xl font-semibold text-sm hover:opacity-90 active:scale-[0.97] transition-all">
              QUERO UMA PROPOSTA PERSONALIZADA PARA MINHA EMPRESA
            </button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default BusinessPage;
