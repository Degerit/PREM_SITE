import { useRef, useState, useEffect } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Handshake, Target, TrendingUp, Zap } from './Icons';

export function Partnership() {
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

  const benefits = [
    {
      icon: Target,
      title: 'Индивидуальные условия',
      description: 'Персональные скидки и гибкая система расчётов для постоянных партнёров',
    },
    {
      icon: TrendingUp,
      title: 'Растущий доход',
      description: 'Программа лояльности с накопительными бонусами и специальными предложениями',
    },
    {
      icon: Zap,
      title: 'Приоритетное обслуживание',
      description: 'Быстрая обработка заказов и первоочерёдная доставка для партнёров',
    },
    {
      icon: Handshake,
      title: 'Долгосрочное сотрудничество',
      description: 'Прозрачные договорные отношения и поддержка на всех этапах',
    },
  ];

  const stats = [
    { value: '200+', label: 'Активных партнёров' },
    { value: '5 лет', label: 'Средний срок сотрудничества' },
    { value: '24/7', label: 'Техническая поддержка' },
  ];

  return (
    <section id="partnership" ref={ref} className="py-32 bg-[#0a0a0f] relative overflow-hidden">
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
      `}</style>

      {/* Decorative Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#c9a961]/5 blur-[150px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content - Image */}
          <div className="relative" style={{ animation: isVisible ? 'fadeInLeft 0.8s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
            <div className="relative h-[600px] overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1745847768380-2caeadbb3b71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBhcnRuZXJzaGlwJTIwaGFuZHNoYWtlfGVufDF8fHx8MTc1OTY3NDE0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Partnership"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-transparent to-transparent" />
              
              {/* Floating Stats */}
              <div className="absolute bottom-8 left-8 right-8">
                <div className="grid grid-cols-3 gap-4">
                  {stats.map((stat, index) => (
                    <div
                      key={stat.label}
                      className="bg-[#0a0a0f]/90 backdrop-blur-md border border-[#c9a961]/30 p-4 text-center"
                      style={{ animation: isVisible ? `fadeInUp 0.6s ${0.8 + index * 0.1}s ease-out forwards` : 'none', opacity: isVisible ? 1 : 0 }}
                    >
                      <div className="text-2xl text-[#c9a961] mb-1">{stat.value}</div>
                      <div className="text-xs text-[#9ca3af]">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Decorative Element */}
            <div className="absolute -top-6 -right-6 w-32 h-32 border-2 border-[#c9a961]/20" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-2 border-[#c9a961]/20" />
          </div>

          {/* Right Content - Text */}
          <div style={{ animation: isVisible ? 'fadeInRight 0.8s 0.2s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
            <div className="inline-block mb-6 px-4 py-2 border border-[#c9a961]/30 bg-[#c9a961]/5" style={{ animation: isVisible ? 'fadeIn 0.6s 0.3s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
              <span className="text-[#c9a961] text-xs tracking-widest uppercase">
                Партнёрство
              </span>
            </div>

            <h2 className="text-white mb-6" style={{ animation: isVisible ? 'fadeInUp 0.8s 0.4s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
              Станьте нашим партнёром
            </h2>

            <p className="text-[#9ca3af] mb-8" style={{ animation: isVisible ? 'fadeInUp 0.8s 0.5s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
              Мы ценим долгосрочные отношения и предлагаем выгодные условия сотрудничества
              для архитекторов, дизайнеров интерьеров, строительных компаний и
              корпоративных клиентов.
            </p>

            {/* Benefits */}
            <div className="space-y-6 mb-8">
              {benefits.map((benefit, index) => (
                <div
                  key={benefit.title}
                  className="flex items-start gap-4 group"
                  style={{ animation: isVisible ? `fadeInRight 0.6s ${0.6 + index * 0.1}s ease-out forwards` : 'none', opacity: isVisible ? 1 : 0 }}
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-[#c9a961]/10 flex items-center justify-center group-hover:bg-[#c9a961]/20 transition-colors">
                    <benefit.icon className="text-[#c9a961]" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white mb-1">{benefit.title}</h4>
                    <p className="text-sm text-[#9ca3af]">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4" style={{ animation: isVisible ? 'fadeInUp 0.8s 1s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
              <button
                onClick={() => document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-[#c9a961] text-[#0a0a0f] hover:bg-[#d4b776] transition-all duration-300"
              >
                Стать партнёром
              </button>
              <button className="px-8 py-4 border border-[#c9a961] text-[#c9a961] hover:bg-[#c9a961] hover:text-[#0a0a0f] transition-all duration-300">
                Условия сотрудничества
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
