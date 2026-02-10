import { TESTIMONIALS } from "../data/mock";
import { Star, Quote } from "lucide-react";

export const TestimonialsSection = () => {
  return (
    <section id="depoimentos" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-[#0a0a14]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center_top,_rgba(37,136,232,0.04)_0%,_transparent_60%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-[#2588e8] text-sm font-semibold tracking-widest uppercase">
            Depoimentos
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white/95">
            O Que Nossos Clientes Dizem
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto text-lg">
            A satisfação dos nossos clientes é o nosso maior reconhecimento.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-[#0e0e1a] border border-white/5 rounded-2xl p-8 space-y-6 transition-all duration-500 hover:border-[#2588e8]/15 hover:shadow-xl hover:shadow-[#2588e8]/5"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-[#2588e8]/30" />

              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-amber-400/90 text-amber-400/90"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-white/50 leading-relaxed text-sm">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="pt-4 border-t border-white/5">
                <p className="text-white/80 font-semibold text-sm">
                  {testimonial.name}
                </p>
                <p className="text-white/30 text-xs mt-1">
                  {testimonial.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
