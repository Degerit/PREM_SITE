import { ChevronDown } from './Icons';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1636098290783-3e721b7748a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBvZmZpY2UlMjBkZXNrfGVufDF8fHx8MTc1OTY5MDg1Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Luxury Office"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f]/95 via-[#0a0a0f]/85 to-[#0a0a0f]/70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,169,97,0.1),transparent_50%)]" />
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInScale {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(10px); }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .animate-fadeInScale {
          animation: fadeInScale 0.6s ease-out forwards;
        }
        .animate-bounce {
          animation: bounce 2s ease-in-out infinite;
        }
      `}</style>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <div className="animate-fadeInUp" style={{ animationDelay: '0.3s', opacity: 0 }}>
          <div className="animate-fadeInScale inline-block mb-6 px-4 py-2 border border-[#c9a961]/30 bg-[#c9a961]/5 backdrop-blur-sm" style={{ animationDelay: '0.5s', opacity: 0 }}>
            <span className="text-[#c9a961] text-xs tracking-widest uppercase">
              Премиальное качество с 2010 года
            </span>
          </div>

          <h1 className="mb-6 animate-fadeInUp" style={{ animationDelay: '0.6s', opacity: 0 }}>
            <span className="block text-white">Канцелярия и напольные</span>
            <span className="block text-white">покрытия для </span>
            <span className="block text-[#c9a961]">элитных офисов</span>
          </h1>

          <p className="max-w-2xl mx-auto mb-12 text-lg text-[#9ca3af] animate-fadeInUp" style={{ animationDelay: '0.8s', opacity: 0 }}>
            Превосходное качество, внимание к деталям и индивидуальный подход
            для вашего бизнес-пространства
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeInUp" style={{ animationDelay: '1s', opacity: 0 }}>
            <button
              onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-[#c9a961] text-[#0a0a0f] hover:bg-[#d4b776] transition-all duration-300 group relative overflow-hidden"
            >
              <span className="relative z-10">Смотреть каталог</span>
              <div className="absolute inset-0 bg-white/20 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
            <button
              onClick={() => document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 border border-[#c9a961] text-[#c9a961] hover:bg-[#c9a961] hover:text-[#0a0a0f] transition-all duration-300"
            >
              Связаться с нами
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-fadeInUp"
        style={{ animationDelay: '1.5s', opacity: 0 }}
      >
        <div className="flex flex-col items-center gap-2 text-[#c9a961] cursor-pointer group animate-bounce">
          <span className="text-xs tracking-widest uppercase opacity-70 group-hover:opacity-100 transition-opacity">
            Узнать больше
          </span>
          <ChevronDown size={20} className="opacity-70 group-hover:opacity-100 transition-opacity" />
        </div>
      </button>
    </section>
  );
}
