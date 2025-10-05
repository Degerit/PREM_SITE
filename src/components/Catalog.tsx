import { useRef, useState, useEffect } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { FileText, Package, Grid3x3, ArrowRight } from './Icons';

export function Catalog() {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');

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

  const categories = [
    { id: 'all', label: 'Все', icon: Grid3x3 },
    { id: 'stationery', label: 'Канцелярия', icon: FileText },
    { id: 'flooring', label: 'Напольные покрытия', icon: Package },
  ];

  const products = [
    {
      id: 1,
      category: 'stationery',
      title: 'Премиум канцелярия',
      description: 'Эксклюзивные письменные принадлежности и аксессуары для руководителей',
      image: 'https://images.unsplash.com/photo-1749133581229-ea10d588f414?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBzdXBwbGllcyUyMHByZW1pdW18ZW58MXx8fHwxNzU5NjkwODUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      tags: ['Ручки', 'Блокноты', 'Органайзеры'],
    },
    {
      id: 2,
      category: 'flooring',
      title: 'Элитный паркет',
      description: 'Натуральные напольные покрытия из ценных пород дерева',
      image: 'https://images.unsplash.com/photo-1594910137478-e0f5d906ac6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBmbG9vcmluZyUyMGludGVyaW9yfGVufDF8fHx8MTc1OTY5MDg1Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      tags: ['Паркет', 'Ламинат', 'Винил'],
    },
    {
      id: 3,
      category: 'stationery',
      title: 'Офисная мебель',
      description: 'Системы хранения и организации рабочего пространства',
      image: 'https://images.unsplash.com/photo-1695891583421-3cbbf1c2e3bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBvZmZpY2UlMjBzcGFjZXxlbnwxfHx8fDE3NTk2OTA4NTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      tags: ['Столы', 'Шкафы', 'Полки'],
    },
    {
      id: 4,
      category: 'flooring',
      title: 'Ковровые покрытия',
      description: 'Дизайнерские ковры и ковровая плитка для офисов',
      image: 'https://images.unsplash.com/photo-1636098290783-3e721b7748a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBvZmZpY2UlMjBkZXNrfGVufDF8fHx8MTc1OTY5MDg1Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      tags: ['Ковры', 'Плитка', 'Дорожки'],
    },
  ];

  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <section id="catalog" ref={ref} className="py-32 bg-[#141419] relative overflow-hidden">
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #c9a961 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16" style={{ animation: isVisible ? 'fadeInUp 0.8s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
          <div className="inline-block mb-6 px-4 py-2 border border-[#c9a961]/30 bg-[#c9a961]/5" style={{ animation: isVisible ? 'fadeIn 0.6s 0.2s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
            <span className="text-[#c9a961] text-xs tracking-widest uppercase">Наша продукция</span>
          </div>

          <h2 className="text-white mb-4" style={{ animation: isVisible ? 'fadeInUp 0.8s 0.3s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
            Каталог премиальных решений
          </h2>

          <p className="max-w-2xl mx-auto text-[#9ca3af]" style={{ animation: isVisible ? 'fadeInUp 0.8s 0.4s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
            Широкий ассортимент продукции для создания идеального бизнес-пространства
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16" style={{ animation: isVisible ? 'fadeInUp 0.8s 0.5s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 px-6 py-3 border transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-[#c9a961] border-[#c9a961] text-[#0a0a0f]'
                  : 'border-white/10 text-[#9ca3af] hover:border-[#c9a961]/50 hover:text-[#c9a961]'
              }`}
            >
              <category.icon size={18} />
              <span>{category.label}</span>
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className="group relative overflow-hidden bg-[#0a0a0f] border border-white/10 hover:border-[#c9a961]/50 transition-all duration-500"
              style={{ animation: isVisible ? `fadeInUp 0.6s ${0.6 + index * 0.1}s ease-out forwards` : 'none', opacity: isVisible ? 1 : 0 }}
            >
              {/* Image */}
              <div className="relative h-80 overflow-hidden">
                <ImageWithFallback
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 border border-[#c9a961]/30 text-[#c9a961]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-white mb-3">{product.title}</h3>
                <p className="text-[#9ca3af] mb-6">{product.description}</p>

                <button className="flex items-center gap-2 text-[#c9a961] group-hover:gap-4 transition-all duration-300">
                  <span className="text-sm">Подробнее</span>
                  <ArrowRight size={16} />
                </button>
              </div>

              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#c9a961]/10 transform translate-x-12 -translate-y-12 rotate-45 group-hover:translate-x-6 group-hover:-translate-y-6 transition-transform duration-500" />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16" style={{ animation: isVisible ? 'fadeInUp 0.8s 0.9s ease-out forwards' : 'none', opacity: isVisible ? 1 : 0 }}>
          <button className="px-8 py-4 bg-transparent border border-[#c9a961] text-[#c9a961] hover:bg-[#c9a961] hover:text-[#0a0a0f] transition-all duration-300 inline-flex items-center gap-3">
            <span>Скачать полный каталог</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
