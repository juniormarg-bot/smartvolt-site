import { COMPANY } from "../data/mock";
import { Phone, ArrowDown, ShieldCheck, Award, MapPin } from "lucide-react";
import { Button } from "./ui/button";

export const HeroSection = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#060610]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(37,136,232,0.08)_0%,_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(37,136,232,0.05)_0%,_transparent_50%)]" />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center pt-24 pb-16">
          {/* Text Content */}
          <div className="space-y-8 animate-fadeInUp">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#2588e8]/10 border border-[#2588e8]/20 rounded-full px-4 py-2">
              <ShieldCheck className="w-4 h-4 text-[#2588e8]" />
              <span className="text-sm text-[#2588e8] font-medium">
                Certificado NR-10 & NBR 5410
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-white/95">Eletricista</span>
                <br />
                <span className="text-white/95">Profissional em </span>
                <span className="text-[#2588e8]">BH</span>
              </h1>
              <p className="text-lg sm:text-xl text-white/50 max-w-lg leading-relaxed">
                {COMPANY.description}
              </p>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-[#2588e8]/70" />
                <span className="text-sm text-white/50">Profissional Certificado</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#2588e8]/70" />
                <span className="text-sm text-white/50">BH e Região Metropolitana</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#2588e8]/70" />
                <span className="text-sm text-white/50">Norma NBR 5410</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <a
                href={COMPANY.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold px-8 py-6 text-base rounded-xl flex items-center gap-3 transition-all duration-300 hover:shadow-xl hover:shadow-[#25D366]/20 hover:-translate-y-0.5">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Solicitar Orçamento
                </Button>
              </a>
              <a href="#servicos">
                <Button
                  variant="outline"
                  className="border-white/10 text-white/70 hover:text-white hover:bg-white/5 px-8 py-6 text-base rounded-xl transition-all duration-300"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#servicos")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Ver Serviços
                  <ArrowDown className="w-4 h-4 ml-2" />
                </Button>
              </a>
            </div>
          </div>

          {/* Photo */}
          <div className="relative flex justify-center lg:justify-end animate-fadeInRight">
            <div className="relative">
              {/* Glow behind photo */}
              <div className="absolute -inset-4 bg-[#2588e8]/10 rounded-3xl blur-3xl" />
              <div className="relative w-80 h-96 sm:w-96 sm:h-[480px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50">
                <img
                  src={COMPANY.ownerPhoto}
                  alt={`${COMPANY.owner} - Eletricista Profissional SmartVolt`}
                  className="w-full h-full object-cover"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080810] via-transparent to-transparent opacity-60" />
                {/* Name badge */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-[#0c0c18]/80 backdrop-blur-md rounded-xl p-4 border border-white/10">
                    <p className="text-white font-bold text-lg">{COMPANY.owner}</p>
                    <p className="text-[#2588e8] text-sm font-medium">Eletricista Profissional</p>
                    <p className="text-white/40 text-xs mt-1">SmartVolt · BH e Região</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-5 h-5 text-white/20" />
      </div>
    </section>
  );
};
