import { COMPANY } from "../data/mock";
import { Phone, ArrowRight, Zap, Clock, ShieldCheck } from "lucide-react";
import { Button } from "./ui/button";

export const CTASection = () => {
  return (
    <section id="contato" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-[#080810]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(37,136,232,0.06)_0%,_transparent_50%)]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-[#0e0e1a]/80 backdrop-blur-xl border border-white/5 rounded-3xl p-10 sm:p-16 space-y-8">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#2588e8]/10 border border-[#2588e8]/20 rounded-2xl">
            <Zap className="w-8 h-8 text-[#2588e8]" />
          </div>

          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white/95">
              Precisa de um
              <span className="text-[#2588e8]"> Eletricista</span>?
            </h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              Entre em contato agora pelo WhatsApp e solicite seu orçamento.
              Atendimento rápido e profissional em BH e região metropolitana.
            </p>
          </div>

          {/* Features */}
          <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <Clock className="w-4 h-4 text-[#2588e8]/70" />
              <span>Resposta Rápida</span>
            </div>
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <ShieldCheck className="w-4 h-4 text-[#2588e8]/70" />
              <span>Orçamento Gratuito</span>
            </div>
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <Phone className="w-4 h-4 text-[#2588e8]/70" />
              <span>Atendimento Direto</span>
            </div>
          </div>

          {/* CTA Button */}
          <a
            href={COMPANY.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block"
          >
            <Button className="bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold px-10 py-6 text-lg rounded-xl inline-flex items-center gap-3 transition-all duration-300 hover:shadow-xl hover:shadow-[#25D366]/25 hover:-translate-y-0.5">
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Fale Conosco pelo WhatsApp
              <ArrowRight className="w-5 h-5" />
            </Button>
          </a>

          <p className="text-white/25 text-sm">
            Horário de atendimento: Segunda a Sábado, 7h às 19h
          </p>
        </div>
      </div>
    </section>
  );
};
