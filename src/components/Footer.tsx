import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-foreground text-background">
    <div className="max-w-7xl mx-auto section-padding py-16">
      <div className="grid md:grid-cols-4 gap-12">
        <div>
          <span className="font-display font-bold text-2xl">
            <span className="text-primary-foreground">Vale</span>
            <span className="text-secondary">Mais+</span>
          </span>
          <p className="mt-4 text-sm opacity-70 leading-relaxed">
            Cuidado de verdade, ao alcance de um toque. Saúde para você, proteção para todos.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider opacity-50">Navegação</h4>
          <div className="flex flex-col gap-3">
            <Link to="/" className="text-sm opacity-70 hover:opacity-100 transition-opacity">Home</Link>
            <Link to="/planos" className="text-sm opacity-70 hover:opacity-100 transition-opacity">Planos</Link>
            <Link to="/franqueado" className="text-sm opacity-70 hover:opacity-100 transition-opacity">Franqueado</Link>
            <Link to="/empresas" className="text-sm opacity-70 hover:opacity-100 transition-opacity">Empresas</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider opacity-50">Contato</h4>
          <div className="flex flex-col gap-3 text-sm opacity-70">
            <span>contato@valemais.com.br</span>
            <span>(11) 99999-0000</span>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider opacity-50">Legal</h4>
          <div className="flex flex-col gap-3 text-sm opacity-70">
            <span>Termos de Uso</span>
            <span>Política de Privacidade</span>
          </div>
        </div>
      </div>
      <div className="border-t border-background/10 mt-12 pt-8 text-center text-xs opacity-40">
        © 2026 ValeMais+. Todos os direitos reservados.
      </div>
    </div>
  </footer>
);

export default Footer;
