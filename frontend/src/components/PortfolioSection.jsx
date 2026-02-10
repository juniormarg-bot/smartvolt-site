import { useState } from "react";
import { PORTFOLIO, COMPANY } from "../data/mock";
import { MapPin, ArrowRight, Phone } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

export const PortfolioSection = () => {
  const [activeFilter, setActiveFilter] = useState("Todos");
  const filters = ["Todos", "Residencial", "Comercial"];

  const filteredProjects =
    activeFilter === "Todos"
      ? PORTFOLIO
      : PORTFOLIO.filter((p) => p.category === activeFilter);

  return (
    <section id="portfolio" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-[#0a0a14]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(37,136,232,0.04)_0%,_transparent_60%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-[#2588e8] text-sm font-semibold tracking-widest uppercase">
            Portfólio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white/95">
            Trabalhos Realizados
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg">
            Confira alguns dos nossos projetos executados com excelência em BH e
            região metropolitana.
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-[#2588e8]/15 text-[#2588e8] border border-[#2588e8]/30"
                  : "text-white/40 hover:text-white/60 border border-white/5 hover:border-white/10"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-[#0e0e1a] border border-white/5 rounded-2xl overflow-hidden transition-all duration-500 hover:border-[#2588e8]/20 hover:shadow-xl hover:shadow-[#2588e8]/5"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e1a] via-transparent to-transparent opacity-80" />
                <Badge className="absolute top-4 right-4 bg-[#2588e8]/10 backdrop-blur-md text-[#2588e8] border-[#2588e8]/20 hover:bg-[#2588e8]/20">
                  {project.category}
                </Badge>
              </div>

              {/* Content */}
              <div className="p-6 space-y-3">
                <h3 className="text-lg font-bold text-white/90 group-hover:text-white transition-colors">
                  {project.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex items-center gap-2 text-white/30 text-xs">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{project.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a
            href={COMPANY.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold px-8 py-5 text-base rounded-xl inline-flex items-center gap-3 transition-all duration-300 hover:shadow-xl hover:shadow-[#25D366]/20 hover:-translate-y-0.5">
              <Phone className="w-5 h-5" />
              Solicite Seu Orçamento
              <ArrowRight className="w-4 h-4" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};
