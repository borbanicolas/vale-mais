import { useSite } from "@/contexts/SiteContext";
import ScrollReveal from "@/components/ScrollReveal";
import { Link } from "react-router-dom";
import {
  Phone, Shield, Heart, Stethoscope, Clock, CheckCircle2,
  XCircle, Smartphone, FileText, Video, ArrowDown,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import doctorAnimation from "@/assets/Doctor.lottie";

const HomePage = () => {
  const { texts: t } = useSite();

  const specialties = [
    "Clínico Geral (24h)", "Pediatria (24h)", "Cardiologia", "Dermatologia",
    "Endocrinologia", "Gastroenterologia", "Geriatria", "Ginecologia", "e mais",
  ];

  const beforeItems = [
    { icon: XCircle, text: "Horas na fila do Pronto Socorro." },
    { icon: XCircle, text: "Exposição a doenças em salas de espera." },
    { icon: XCircle, text: "Consultas particulares caríssimas." },
    { icon: XCircle, text: "Incerteza e falta de suporte 24h." },
  ];

  const afterItems = [
    { icon: CheckCircle2, text: "Atendimento em minutos pelo celular." },
    { icon: CheckCircle2, text: "Conforto e segurança da sua casa." },
    { icon: CheckCircle2, text: "Preço fixo mensal que cabe no orçamento." },
    { icon: CheckCircle2, text: "Médico sempre disponível, na palma da mão." },
  ];

  const steps = [
    { icon: Heart, title: "Escolha com carinho", desc: "Selecione o plano que faz sentido para sua vida." },
    { icon: Smartphone, title: "Baixe o nosso App", desc: "É leve, fácil de usar e está sempre à mão." },
    { icon: Video, title: "Converse com o médico", desc: "Por vídeo, com toda a atenção que você merece." },
    { icon: FileText, title: "Tudo na mão", desc: "Receitas e orientações chegam direto no seu celular." },
  ];

  const faqs = [
    { q: "Como funciona o atendimento 24h?", a: "Você clica no botão do app e fala com um médico em poucos minutos." },
    { q: "As receitas valem na farmácia da minha rua?", a: "Sim, nossas receitas digitais têm assinatura certificada e validade nacional." },
    { q: "Preciso pagar algo a mais pela consulta?", a: "Não, as consultas de telemedicina nos planos indicados são ilimitadas e sem custo extra." },
  ];

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="min-h-[90vh] grid md:grid-cols-[1.3fr_0.7fr] items-center px-6 md:px-12 lg:px-16 max-w-[1650px] mx-auto gap-8 lg:gap-16">
        <div className="flex flex-col justify-center">
          <ScrollReveal>
            <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.05]">
              {t["hero.title"]}
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              {t["hero.subtitle"]}
            </p>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="mt-4 font-display font-bold text-secondary text-xl">
              {t["hero.slogan"]}
            </p>
          </ScrollReveal>
          <ScrollReveal delay={280}>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/planos"
                className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-sm hover:opacity-90 active:scale-[0.97] transition-all"
              >
                {t["hero.cta"]}
              </Link>
              <Link
                to="/franqueado"
                className="border-2 border-primary text-primary px-8 py-4 rounded-lg font-semibold text-sm hover:bg-primary/5 active:scale-[0.97] transition-all"
              >
                {t["hero.cta2"]}
              </Link>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={400}>
            <div className="mt-16 flex items-center gap-3 text-muted-foreground text-xs uppercase tracking-widest font-medium">
              <div className="w-12 h-px bg-border" />
              Scroll para explorar
              <ArrowDown size={14} />
            </div>
          </ScrollReveal>
        </div>
        <div className="hidden md:flex justify-center items-center">
          <ScrollReveal delay={300}>
            <div className="w-full aspect-square">
              <DotLottieReact
                src={doctorAnimation}
                autoplay
                loop
                speed={0.6}
                style={{ width: '100%', height: '100%' }}
                className="w-full h-full transform scale-110 lg:scale-125"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Offer */}
      <section className="py-24 section-padding bg-card">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-5xl font-bold">{t["offer.title"]}</h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="mt-6 text-muted-foreground max-w-2xl text-lg leading-relaxed">{t["offer.text"]}</p>
          </ScrollReveal>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[t["offer.item1"], t["offer.item2"], t["offer.item3"]].map((item, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div className="bg-background p-8 rounded-2xl border shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center mb-4">
                    {[Clock, Shield, Phone][i] && (() => {
                      const Icon = [Clock, Shield, Phone][i];
                      return <Icon size={22} className="text-secondary" />;
                    })()}
                  </div>
                  <p className="font-semibold text-lg">{item}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Specialists */}
      <section className="py-24 section-padding">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-5xl font-bold">{t["specialists.title"]}</h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="mt-4 text-muted-foreground text-lg max-w-2xl">{t["specialists.text"]}</p>
          </ScrollReveal>
          <ScrollReveal delay={180}>
            <div className="mt-10 flex flex-wrap gap-3">
              {specialties.map((s) => (
                <span key={s} className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  {s}
                </span>
              ))}
            </div>
          </ScrollReveal>
          <ScrollReveal delay={250}>
            <div className="mt-10 grid sm:grid-cols-2 md:grid-cols-4 gap-4">
              {["Receitas digitais", "Atestados válidos", "Pedidos de exames", "Histórico no app"].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-muted">
                  <Stethoscope size={18} className="text-accent shrink-0" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Compare */}
      <section className="py-24 section-padding bg-card">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-12">{t["compare.title"]}</h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-8">
            <ScrollReveal delay={80}>
              <div className="p-8 rounded-2xl bg-destructive/5 border border-destructive/10">
                <h3 className="font-display font-bold text-lg mb-6 text-destructive">Antes da ValeMais+</h3>
                <div className="space-y-4">
                  {beforeItems.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <item.icon size={18} className="text-destructive mt-0.5 shrink-0" />
                      <span className="text-sm">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <div className="p-8 rounded-2xl bg-primary/5 border border-primary/10">
                <h3 className="font-display font-bold text-lg mb-6 text-primary">Com a ValeMais+</h3>
                <div className="space-y-4">
                  {afterItems.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <item.icon size={18} className="text-primary mt-0.5 shrink-0" />
                      <span className="text-sm">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 section-padding">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-12">{t["howItWorks.title"]}</h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-secondary/20 flex items-center justify-center mb-5">
                    <step.icon size={24} className="text-secondary" />
                  </div>
                  <span className="absolute top-0 right-0 text-5xl font-display font-bold text-muted/60">{i + 1}</span>
                  <h3 className="font-display font-bold text-lg mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantee */}
      <section className="py-24 section-padding bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-5xl font-bold">{t["guarantee.title"]}</h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="mt-6 text-lg max-w-2xl leading-relaxed opacity-90">{t["guarantee.text"]}</p>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 section-padding">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-12">{t["faq.title"]}</h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="border rounded-xl px-6">
                  <AccordionTrigger className="text-left font-semibold">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
