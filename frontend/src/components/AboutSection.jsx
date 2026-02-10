import { COMPANY, CERTIFICATIONS, SERVICE_AREAS } from "../data/mock";
import { ShieldCheck, Award, MapPin, CheckCircle } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="sobre" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-[#080810]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(37,136,232,0.04)_0%,_transparent_60%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left - About */}
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-[#2588e8] text-sm font-semibold tracking-widest uppercase">
                Sobre Nós
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white/95">
                Quem é o <span className="text-[#2588e8]">Junior</span>
              </h2>
              <p className="text-white/45 text-lg leading-relaxed">
                Sou eletricista profissional certificado, atuando em Belo Horizonte
                e região metropolitana. Meu compromisso é entregar serviços
                elétricos de alta qualidade, sempre seguindo as normas da ABNT,
                especialmente a <strong className="text-white/70">NBR 5410</strong>, que
                garante a segurança das instalações elétricas de baixa tensão.
              </p>
              <p className="text-white/45 text-lg leading-relaxed">
                Cada projeto é executado com atenção aos detalhes, materiais de
                qualidade e total transparência com o cliente. Sua segurança é minha
                prioridade.
              </p>
            </div>

            {/* Photo + info card */}
            <div className="flex items-center gap-6 bg-[#0e0e1a] border border-white/5 rounded-2xl p-6">
              <img
                src={COMPANY.ownerPhoto}
                alt={COMPANY.owner}
                className="w-20 h-20 rounded-xl object-cover border border-white/10"
              />
              <div>
                <h3 className="text-white font-bold text-lg">{COMPANY.owner}</h3>
                <p className="text-[#2588e8] text-sm font-medium">Eletricista Profissional</p>
                <p className="text-white/35 text-sm mt-1">SmartVolt · BH e Região</p>
              </div>
            </div>

            {/* Certifications */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-[#2588e8]" />
                <h3 className="text-white/90 font-bold text-lg">Certificações</h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {CERTIFICATIONS.map((cert, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 bg-[#0e0e1a] border border-white/5 rounded-xl p-4 transition-all duration-300 hover:border-[#2588e8]/15"
                  >
                    <ShieldCheck className="w-5 h-5 text-[#2588e8] mt-0.5 flex-shrink-0" />
                    <span className="text-white/55 text-sm leading-snug">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Service Areas */}
          <div className="space-y-8">
            <div className="bg-[#0e0e1a] border border-white/5 rounded-2xl p-8 space-y-6">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#2588e8]" />
                <h3 className="text-white/90 font-bold text-xl">Áreas de Atendimento</h3>
              </div>
              <p className="text-white/40 text-sm">
                Atendemos toda a região de Belo Horizonte e municípios da região
                metropolitana.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {SERVICE_AREAS.map((area, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 text-white/50 text-sm group transition-colors duration-300 hover:text-white/70"
                  >
                    <CheckCircle className="w-4 h-4 text-[#2588e8]/60 flex-shrink-0" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: "500+", label: "Serviços" },
                { value: "100%", label: "Clientes Satisfeitos" },
                { value: "5★", label: "Avaliação" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="bg-[#0e0e1a] border border-white/5 rounded-xl p-6 text-center transition-all duration-300 hover:border-[#2588e8]/15"
                >
                  <div className="text-2xl sm:text-3xl font-bold text-[#2588e8]">
                    {stat.value}
                  </div>
                  <div className="text-white/40 text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* NBR 5410 highlight */}
            <div className="bg-[#2588e8]/5 border border-[#2588e8]/15 rounded-2xl p-8 space-y-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-8 h-8 text-[#2588e8]" />
                <h3 className="text-white/90 font-bold text-xl">NBR 5410</h3>
              </div>
              <p className="text-white/45 text-sm leading-relaxed">
                Todas as instalações elétricas são executadas em conformidade com
                a norma ABNT NBR 5410, que estabelece as condições mínimas de
                segurança para instalações elétricas de baixa tensão. Isso
                garante a proteção de pessoas, equipamentos e edificações.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
