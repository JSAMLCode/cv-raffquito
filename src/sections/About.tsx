import { useEffect, useRef, useState } from 'react';
import { TrendingUp, Shield, Users, BarChart3 } from 'lucide-react';

const highlights = [
  {
    icon: BarChart3,
    title: '15+ Años',
    description: 'De experiencia profesional'
  },
  {
    icon: TrendingUp,
    title: 'Data Driven',
    description: 'Toma de decisiones basada en datos'
  },
  {
    icon: Shield,
    title: 'Compliance',
    description: 'Gestión de riesgos y cumplimiento'
  },
  {
    icon: Users,
    title: 'Liderazgo',
    description: 'Equipos analíticos multidisciplinarios'
  }
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="sobre-mi" 
      className="py-24 md:py-32 bg-white"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className={`mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="text-sm font-medium text-slate-500 tracking-widest uppercase mb-4 block">
              Perfil Profesional
            </span>
            <h2 className="text-4xl md:text-5xl font-semibold text-slate-900">
              Sobre Mí
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Main Description */}
            <div className={`space-y-6 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <p className="text-lg text-slate-700 leading-relaxed">
                Ingeniero Industrial y de Sistemas con más de <span className="font-semibold text-slate-900">15 años de experiencia profesional</span>, especializado en Inteligencia de Datos, Analítica Avanzada, Gestión de Riesgos y Cumplimiento Normativo, con sólida trayectoria en el sector bancario y corporativo.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                Actualmente me desempeño como <span className="font-semibold text-slate-900">Gerente de Inteligencia de Datos</span>, liderando la transformación de datos en insights estratégicos que fortalecen la toma de decisiones ejecutivas y el desempeño organizacional.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                Experto en análisis estadístico, modelado predictivo, automatización, machine learning e inteligencia artificial, con capacidad para integrar datos complejos en soluciones prácticas orientadas a resultados.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                He liderado equipos multidisciplinarios, optimizado procesos críticos, fortalecido modelos de detección de riesgos y contribuido a la reducción de pérdidas operativas y regulatorias mediante enfoques analíticos avanzados.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className={`grid grid-cols-2 gap-6 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              {highlights.map((item, index) => (
                <div 
                  key={index}
                  className="group p-6 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
