import { useRef, useState, useEffect } from 'react';
import { Award, Users, TrendingUp, Shield } from './Icons';

export function About() {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const features = [
    {
      icon: Award,
      title: 'Премиум качество',
      description: 'Только проверенные бренды и материалы высшего качества',
    },
    {
      icon: Users,
      title: 'Индивидуальный подход',
      description: 'Персональное обслуживание и консультации для каждого клиента',
    },
    {
      icon: TrendingUp,
      title: '15+ лет опыта',
      description: 'Более полутора десятилетий успешной работы на рынке',
    },
    {
      icon: Shield,
      title: 'Гарантии',
      description: 'Полная гарантия на всю продукцию и услуги',
    },
  ];

  return (
    <section id="about" ref={ref} className="py-32 bg-[#0a0a0f] relative overflow-hidden">
      <style>{`
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-in {
          animation-fill-mode: forwards;
        }
      `}</style>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-[#c9a961]/5 blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-[#c9a961]/5 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className={isVisible ? 'animate-in' : ''} style={{ animation: isVisible ? 'fadeInLeft 0.8s ease-out forwards' : 'none' }}>
            <div className={isVisible ? 'animate-in' : ''} style={{ animation: isVisible ? 'fadeIn 0.6s 0.2s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
              <div className="inline-block mb-6 px-4 py-2 border border-[#c9a961]/30 bg-[#c9a961]/5">
                <span className="text-[#c9a961] text-xs tracking-widest uppercase">
                  О компании
                </span>
              </div>
            </div>

            <h2 className="mb-6 text-white" style={{ animation: isVisible ? 'fadeInUp 0.8s 0.3s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
              Создаём идеальное бизнес-пространство
            </h2>

            <p className="mb-6 text-[#9ca3af]" style={{ animation: isVisible ? 'fadeInUp 0.8s 0.4s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
              КанцФлор — ведущий поставщик премиальных канцелярских товаров и напольных
              покрытий для корпоративного сектора. Мы специализируемся на комплексном
              оснащении офисов, предлагая продукцию только от проверенных производителей.
            </p>

            <p className="text-[#9ca3af]" style={{ animation: isVisible ? 'fadeInUp 0.8s 0.5s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
              Наша миссия — создавать вдохновляющие рабочие пространства, где каждая
              деталь отражает статус и успешность вашего бизнеса. От эксклюзивных
              письменных принадлежностей до элитных напольных покрытий — мы предлагаем
              только лучшее.
            </p>

            <div className="mt-8 flex items-center gap-8" style={{ animation: isVisible ? 'fadeInUp 0.8s 0.6s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
              <div className="border-l-2 border-[#c9a961] pl-6">
                <div className="text-4xl text-white mb-1">500+</div>
                <div className="text-sm text-[#9ca3af]">Довольных клиентов</div>
              </div>
              <div className="border-l-2 border-[#c9a961] pl-6">
                <div className="text-4xl text-white mb-1">98%</div>
                <div className="text-sm text-[#9ca3af]">Повторных заказов</div>
              </div>
            </div>
          </div>

          {/* Right Content - Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" style={{ animation: isVisible ? 'fadeInRight 0.8s 0.3s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group bg-[#141419] border border-white/10 p-6 hover:border-[#c9a961]/50 transition-all duration-300"
                style={{ 
                  animation: isVisible ? `fadeInUp 0.6s ${0.4 + index * 0.1}s ease-out forwards` : 'none',
                  opacity: isVisible ? 1 : 0
                }}
              >
                <div className="w-12 h-12 bg-[#c9a961]/10 flex items-center justify-center mb-4 group-hover:bg-[#c9a961]/20 transition-colors">
                  <feature.icon className="text-[#c9a961]" size={24} />
                </div>
                <h4 className="text-white mb-2">{feature.title}</h4>
                <p className="text-sm text-[#9ca3af]">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
