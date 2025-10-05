import { useRef, useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, Instagram, Facebook, Linkedin } from './Icons';

export function Footer() {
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

  const contactInfo = [
    {
      icon: Phone,
      label: 'Телефон',
      value: '+7 (495) 123-45-67',
      link: 'tel:+74951234567',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'info@kantsflor.ru',
      link: 'mailto:info@kantsflor.ru',
    },
    {
      icon: MapPin,
      label: 'Адрес',
      value: 'Москва, Пресненская наб., 12',
      link: '#',
    },
  ];

  const socialLinks = [
    { icon: Instagram, label: 'Instagram', link: '#' },
    { icon: Facebook, label: 'Facebook', link: '#' },
    { icon: Linkedin, label: 'LinkedIn', link: '#' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.');
  };

  return (
    <footer id="contacts" ref={ref} className="bg-[#0a0a0f] relative overflow-hidden">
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

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-[#c9a961]/5 blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[#c9a961]/5 blur-[150px]" />

      {/* Contact Form Section */}
      <div className="py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left Content */}
            <div style={{ animation: isVisible ? 'fadeInLeft 0.8s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
              <div className="inline-block mb-6 px-4 py-2 border border-[#c9a961]/30 bg-[#c9a961]/5" style={{ animation: isVisible ? 'fadeIn 0.6s 0.2s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
                <span className="text-[#c9a961] text-xs tracking-widest uppercase">
                  Контакты
                </span>
              </div>

              <h2 className="text-white mb-6" style={{ animation: isVisible ? 'fadeInUp 0.8s 0.3s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
                Свяжитесь с нами
              </h2>

              <p className="text-[#9ca3af] mb-12" style={{ animation: isVisible ? 'fadeInUp 0.8s 0.4s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
                Готовы обсудить ваш проект? Наши специалисты ответят на все вопросы
                и помогут подобрать оптимальное решение для вашего бизнеса.
              </p>

              {/* Contact Info */}
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <a
                    key={info.label}
                    href={info.link}
                    className="flex items-start gap-4 group hover:translate-x-2 transition-transform duration-300"
                    style={{ animation: isVisible ? `fadeInLeft 0.6s ${0.5 + index * 0.1}s ease-out forwards` : 'none', opacity: isVisible ? 1 : 0 }}
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-[#c9a961]/10 flex items-center justify-center group-hover:bg-[#c9a961]/20 transition-colors">
                      <info.icon className="text-[#c9a961]" size={20} />
                    </div>
                    <div>
                      <div className="text-sm text-[#9ca3af] mb-1">{info.label}</div>
                      <div className="text-white">{info.value}</div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Social Links */}
              <div className="mt-12" style={{ animation: isVisible ? 'fadeInUp 0.8s 0.8s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
                <div className="text-[#9ca3af] text-sm mb-4">Мы в социальных сетях</div>
                <div className="flex items-center gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.link}
                      aria-label={social.label}
                      className="w-10 h-10 border border-white/10 flex items-center justify-center text-[#9ca3af] hover:border-[#c9a961] hover:text-[#c9a961] transition-all duration-300"
                    >
                      <social.icon size={18} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Content - Contact Form */}
            <div className="bg-[#141419] border border-white/10 p-8" style={{ animation: isVisible ? 'fadeInRight 0.8s 0.3s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-white mb-2">
                    Ваше имя
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 bg-[#0a0a0f] border border-white/10 text-white placeholder-[#9ca3af] focus:border-[#c9a961] focus:outline-none transition-colors"
                    placeholder="Иван Иванов"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-white mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-[#0a0a0f] border border-white/10 text-white placeholder-[#9ca3af] focus:border-[#c9a961] focus:outline-none transition-colors"
                    placeholder="ivan@company.ru"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-white mb-2">
                    Телефон
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 bg-[#0a0a0f] border border-white/10 text-white placeholder-[#9ca3af] focus:border-[#c9a961] focus:outline-none transition-colors"
                    placeholder="+7 (___) ___-__-__"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-white mb-2">
                    Сообщение
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="w-full px-4 py-3 bg-[#0a0a0f] border border-white/10 text-white placeholder-[#9ca3af] focus:border-[#c9a961] focus:outline-none transition-colors resize-none"
                    placeholder="Расскажите о вашем проекте..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-[#c9a961] text-[#0a0a0f] hover:bg-[#d4b776] transition-all duration-300 flex items-center justify-center gap-3 group"
                >
                  <span>Отправить сообщение</span>
                  <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-white/10 relative z-10">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3" style={{ animation: isVisible ? 'fadeIn 0.8s 1s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
              <div className="w-8 h-8 bg-[#c9a961] flex items-center justify-center">
                <span className="text-[#0a0a0f] text-sm">КФ</span>
              </div>
              <span className="text-white">КанцФлор</span>
            </div>

            <div className="text-[#9ca3af] text-sm" style={{ animation: isVisible ? 'fadeIn 0.8s 1.1s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
              © 2025 КанцФлор. Все права защищены.
            </div>

            <div className="flex items-center gap-6 text-sm" style={{ animation: isVisible ? 'fadeIn 0.8s 1.2s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
              <a href="#" className="text-[#9ca3af] hover:text-[#c9a961] transition-colors">
                Политика конфиденциальности
              </a>
              <a href="#" className="text-[#9ca3af] hover:text-[#c9a961] transition-colors">
                Условия использования
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
