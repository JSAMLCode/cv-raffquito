import { useEffect, useRef, useState } from 'react';
import { 
  Brain, 
  LineChart, 
  ShieldCheck, 
  Lock, 
  Cog, 
  Users, 
  Presentation, 
  Lightbulb 
} from 'lucide-react';

const skillCategories = [
  {
    icon: Brain,
    title: 'Inteligencia de Datos y Analítica Avanzada',
    description: 'Transformación de datos en insights estratégicos para la toma de decisiones'
  },
  {
    icon: LineChart,
    title: 'Modelado Predictivo y Análisis Estadístico',
    description: 'Desarrollo de modelos predictivos y análisis estadístico avanzado'
  },
  {
    icon: ShieldCheck,
    title: 'Gestión de Riesgos y Cumplimiento Normativo',
    description: 'Implementación de marcos de gestión de riesgos y compliance'
  },
  {
    icon: Lock,
    title: 'Prevención de Blanqueo de Capitales (AML)',
    description: 'Programas de prevención de lavado de activos y due diligence'
  },
  {
    icon: Cog,
    title: 'Automatización y Optimización de Procesos',
    description: 'Automatización de procesos y mejora continua operativa'
  },
  {
    icon: Users,
    title: 'Liderazgo de Equipos Analíticos',
    description: 'Gestión y desarrollo de equipos multidisciplinarios'
  },
  {
    icon: Presentation,
    title: 'Visualización de Datos para Alta Dirección',
    description: 'Dashboards y reportes ejecutivos para toma de decisiones'
  },
  {
    icon: Lightbulb,
    title: 'Toma de Decisiones Basada en Datos',
    description: 'Enfoque data-driven para la estrategia organizacional'
  }
];

const technologies = [
  'Python', 'R', 'Alteryx', 'Machine Learning', 'SQL', 
  'Power BI', 'Tableau', 'Excel Avanzado', 'ISO 31000', 
  'Análisis Predictivo', 'Estadística', 'Data Mining'
];

export function Skills() {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="habilidades" 
      className="py-24 md:py-32 bg-white"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className={`mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="text-sm font-medium text-slate-500 tracking-widest uppercase mb-4 block">
              Competencias
            </span>
            <h2 className="text-4xl md:text-5xl font-semibold text-slate-900">
              Habilidades
            </h2>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {skillCategories.map((skill, index) => (
              <div 
                key={index}
                className={`group p-6 md:p-8 bg-slate-50 rounded-2xl hover:bg-slate-900 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 100 + 200}ms` }}
              >
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 bg-slate-900 group-hover:bg-white rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-500">
                    <skill.icon className="w-7 h-7 text-white group-hover:text-slate-900 transition-colors duration-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 group-hover:text-white mb-2 transition-colors duration-500">
                      {skill.title}
                    </h3>
                    <p className="text-slate-600 group-hover:text-slate-300 text-sm leading-relaxed transition-colors duration-500">
                      {skill.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Technologies */}
          <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h3 className="text-xl font-semibold text-slate-900 mb-6">
              Tecnologías y Herramientas
            </h3>
            <div className="flex flex-wrap gap-3">
              {technologies.map((tech, index) => (
                <span 
                  key={index}
                  className="px-5 py-2.5 bg-slate-100 text-slate-700 text-sm font-medium rounded-full hover:bg-slate-900 hover:text-white transition-all duration-300 cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
