import { COMPANY, NAV_LINKS } from "../data/mock";
import { MapPin, Phone, Mail, ArrowUp } from "lucide-react";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#060610] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-5 lg:col-span-1">
            <div className="flex items-center gap-3">
              <img
                src={COMPANY.logo}
                alt={COMPANY.name}
                className="h-10 w-10 object-contain"
              />
              <span className="text-lg font-bold tracking-wider text-white/80 font-heading">
                SMART<span className="text-[#2588e8]">VOLT</span>
              </span>
            </div>
            <p className="text-white/35 text-sm leading-relaxed">
              Eletricista profissional certificado em Belo Horizonte e região
              metropolitana. Segurança e qualidade em cada projeto.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-5">
            <h4 className="text-white/70 font-semibold text-sm tracking-wider uppercase">
              Navegação
            </h4>
            <nav className="space-y-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-white/35 text-sm hover:text-white/60 transition-colors duration-300"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-5">
            <h4 className="text-white/70 font-semibold text-sm tracking-wider uppercase">
              Serviços
            </h4>
            <div className="space-y-3">
              {[
                "Quadros Elétricos",
                "Iluminação LED",
                "Troca de Fiação",
                "Tomadas e Interruptores",
                "Projetos NBR 5410",
                "Automação Residencial",
                "Carregador Veicular",
              ].map((s) => (
                <p key={s} className="text-white/35 text-sm">
                  {s}
                </p>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-5">
            <h4 className="text-white/70 font-semibold text-sm tracking-wider uppercase">
              Contato
            </h4>
            <div className="space-y-4">
              <a
                href={COMPANY.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/35 text-sm hover:text-[#25D366] transition-colors duration-300"
              >
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>(31) 99591-2263</span>
              </a>
              <div className="flex items-center gap-3 text-white/35 text-sm">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>{COMPANY.email}</span>
              </div>
              <div className="flex items-start gap-3 text-white/35 text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>Belo Horizonte e Região Metropolitana, MG</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-sm">
            © {new Date().getFullYear()} SmartVolt. Todos os direitos reservados.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-white/25 text-sm hover:text-white/50 transition-colors duration-300"
          >
            Voltar ao topo
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
