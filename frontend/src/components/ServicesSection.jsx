import { SERVICES } from "../data/mock";
import * as LucideIcons from "lucide-react";

const ServiceIcon = ({ name }) => {
  const Icon = LucideIcons[name];
  if (!Icon) return null;
  return <Icon className="w-6 h-6" />;
};

export const ServicesSection = () => {
  return (
    <section id="servicos" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-[#080810]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(37,136,232,0.03)_0%,_transparent_70%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-[#2588e8] text-sm font-semibold tracking-widest uppercase">
            Nossos Serviços
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white/95">
            Soluções Elétricas Completas
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg">
            Serviços profissionais com certificação e conformidade com as normas
            da ABNT para sua segurança.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <div
              key={service.id}
              className="group relative bg-[#0e0e1a] border border-white/5 rounded-2xl overflow-hidden transition-all duration-500 hover:border-[#2588e8]/20 hover:shadow-xl hover:shadow-[#2588e8]/5 hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e1a] via-[#0e0e1a]/50 to-transparent" />
                {/* Icon badge */}
                <div className="absolute top-4 left-4 bg-[#2588e8]/10 backdrop-blur-md border border-[#2588e8]/20 rounded-xl p-3 text-[#2588e8] transition-all duration-300 group-hover:bg-[#2588e8]/20">
                  <ServiceIcon name={service.icon} />
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-3">
                <h3 className="text-lg font-bold text-white/90 group-hover:text-white transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
