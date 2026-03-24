import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const SiteNav = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const links = [
    { to: "/", label: "Home" },
    { to: "/planos", label: "Planos" },
    { to: "/franqueado", label: "Franqueado" },
    { to: "/empresas", label: "Empresas" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16 section-padding">
        <Link to="/" className="font-display font-bold text-xl tracking-tight">
          <span className="text-primary">Vale</span>
          <span className="text-secondary">Mais+</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                pathname === l.to ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/planos"
            className="bg-primary text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 active:scale-[0.97] transition-all"
          >
            Contratar
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 hover:bg-muted rounded-lg active:scale-95 transition-transform"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-card border-b animate-fade-in">
          <div className="flex flex-col gap-1 p-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  pathname === l.to ? "bg-primary/10 text-primary" : "hover:bg-muted"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/planos"
              onClick={() => setOpen(false)}
              className="mt-2 bg-primary text-primary-foreground px-4 py-3 rounded-lg text-sm font-semibold text-center"
            >
              Contratar
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default SiteNav;
