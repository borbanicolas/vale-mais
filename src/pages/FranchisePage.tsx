import { useSite } from "@/contexts/SiteContext";
import ScrollReveal from "@/components/ScrollReveal";
import { TrendingUp, Users, Laptop, Megaphone, MessageSquare, BarChart3, Headphones } from "lucide-react";

const FranchisePage = () => {
  const { texts: t } = useSite();

  const support = [
    { icon: Laptop, title: "Sua Própria Landing Page", value: "R$ 5.000,00", desc: "Página exclusiva com sua foto, contatos e sistema de captura de leads." },
    { icon: Megaphone, title: "Marketing Profissional Vitalício", value: "R$ 19.200,00", desc: "10 artes de alta conversão todos os meses para redes sociais." },
    { icon: Users, title: "Mentoria Comercial Quinzenal", value: "R$ 24.000,00", desc: "Duas reuniões por mês com a diretoria para ajustar seu funil." },
    { icon: BarChart3, title: "Sistema de Gestão Completo", value: "R$ 3.600,00", desc: "Dashboard em tempo real para controle de vendas e CRM." },
    { icon: Headphones, title: "Suporte Humano Dedicado", value: "R$ 7.200,00", desc: "WhatsApp exclusivo durante todo o horário comercial." },
  ];

  const earnings = [
    { title: "Venda Direta", desc: "20% sobre o valor do plano, todos os meses, enquanto o cliente pagar." },
    { title: "Indicação N1", desc: "R$ 298,50 (15%) por cada amigo que abrir uma franquia." },
    { title: "Indicação N2", desc: "R$ 99,50 (5%) quando seu indicado trouxer um novo parceiro." },
    { title: "Comissão Indireta", desc: "5% sobre todas as vidas vendidas pela sua rede direta." },
  ];

  return (
    <div className="pt-16">
      <section className="py-24 section-padding">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h1 className="font-display text-4xl md:text-6xl font-bold max-w-4xl leading-[1.05]">
              {t["franchise.headline"]}
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">
              {t["franchise.reality"]}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Numbers */}
      <section className="py-20 section-padding bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-12">A Análise Matemática</h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-8">
            <ScrollReveal delay={80}>
              <div>
                <p className="text-sm uppercase tracking-wider opacity-50 mb-2">Investimento Único</p>
                <p className="font-display text-4xl font-bold text-secondary">R$ 1.990,00</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={160}>
              <div>
                <p className="text-sm uppercase tracking-wider opacity-50 mb-2">Valor de Mercado do Suporte</p>
                <p className="font-display text-4xl font-bold">R$ 57.750,00</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={240}>
              <div>
                <p className="text-sm uppercase tracking-wider opacity-50 mb-2">Você Economiza</p>
                <p className="font-display text-4xl font-bold text-secondary">R$ 55.760,00</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Support */}
      <section className="py-24 section-padding">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-12">O Que Está Incluso</h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {support.map((item, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div className="p-8 rounded-2xl bg-card border hover:shadow-md transition-shadow h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <item.icon size={22} className="text-primary" />
                  </div>
                  <h3 className="font-display font-bold text-lg">{item.title}</h3>
                  <p className="text-secondary font-bold text-sm mt-1">Valor: {item.value}</p>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Earnings */}
      <section className="py-24 section-padding bg-card">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-12">Modelo de Ganhos</h2>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 gap-6">
            {earnings.map((item, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div className="p-6 rounded-xl bg-background border">
                  <div className="flex items-center gap-3 mb-3">
                    <TrendingUp size={18} className="text-secondary" />
                    <h3 className="font-display font-bold">{item.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={400}>
            <div className="mt-12 p-8 rounded-2xl bg-secondary/10 border border-secondary/20">
              <p className="text-sm"><strong>Prazo de Ativação:</strong> Em apenas 5 dias úteis, você recebe seus logins, sua página e seu material.</p>
              <p className="text-sm mt-2"><strong>Meta Saudável:</strong> Com apenas 50 vidas ativas (R$ 1.500 de receita), você já mantém sua operação no topo.</p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={480}>
            <div className="mt-8">
              <button className="bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold text-sm hover:opacity-90 active:scale-[0.97] transition-all">
                QUERO GARANTIR MINHA VAGA NA PRÓXIMA MENTORIA
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default FranchisePage;
