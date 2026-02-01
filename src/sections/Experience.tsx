import { useEffect, useRef, useState } from 'react';
import { Briefcase, ChevronRight } from 'lucide-react';

const experiences = [
  {
    title: 'Gerente de Inteligencia de Datos',
    company: 'GLOBAL BANK CORPORATION',
    period: 'Ene. 2022 - Actualidad',
    achievements: [
      'Lidero la estrategia de inteligencia de datos para la organización, alineando la analítica con los objetivos corporativos.',
      'Diseño e implemento modelos predictivos que apoyan la toma de decisiones gerenciales y la gestión del riesgo.',
      'Integro herramientas de machine learning e inteligencia artificial para mejorar la detección de patrones y anomalías.',
      'Optimizo procesos analíticos, reduciendo tiempos de análisis y mejorando la calidad de los insights entregados a la alta dirección.'
    ]
  },
  {
    title: 'Líder de Analítica, Detección e Investigación',
    company: 'BANISTMO',
    period: 'Ene. 2021 - Dic. 2022',
    achievements: [
      'Lideré equipos analíticos enfocados en detección e investigación de riesgos financieros.',
      'Implementé modelos de monitoreo que fortalecieron la identificación temprana de eventos críticos.',
      'Apoyé procesos de cumplimiento y control interno mediante análisis de datos avanzados.'
    ]
  },
  {
    title: 'Oficial de Cumplimiento',
    company: 'GLOBAL BANK CORPORATION',
    period: 'Ene. 2016 - Dic. 2020',
    achievements: [
      'Gestioné programas de cumplimiento normativo y prevención de blanqueo de capitales.',
      'Analicé riesgos transaccionales y elaboré reportes regulatorios estratégicos.',
      'Fortalecí controles internos y apoyé auditorías, contribuyendo a la mitigación de riesgos operativos y reputacionales.'
    ]
  },
  {
    title: 'Auditor de Procesos',
    company: 'CABLE ONDA',
    period: 'Ene. 2016 - Dic. 2016',
    achievements: [
      'Ejecuté auditorías de procesos operativos y administrativos.',
      'Identifiqué oportunidades de mejora que optimizaron la eficiencia operativa.'
    ]
  },
  {
    title: 'Gerente de Operaciones',
    company: 'IMEXSATEC',
    period: 'Ene. 2014 - Dic. 2016',
    achievements: [
      'Dirigí operaciones y optimicé procesos organizacionales.',
      'Implementé controles de gestión e indicadores de desempeño.'
    ]
  },
  {
    title: 'Especialista de Planeación y Programación',
    company: 'MIBUS',
    period: 'Ene. 2013 - Dic. 2014',
    achievements: [
      'Planeación operativa y programación de recursos.',
      'Control y seguimiento de operaciones.'
    ]
  },
  {
    title: 'Analista de Inventarios y Logística',
    company: 'HOPSA',
    period: 'Ene. 2011 - Dic. 2013',
    achievements: [
      'Gestión de inventarios, logística y control de abastecimiento.',
      'Optimización de procesos logísticos.'
    ]
  },
  {
    title: 'Asesor de Ventas',
    company: 'UIP',
    period: 'Ene. 2008 - Dic. 2011',
    achievements: [
      'Gestión comercial y atención al cliente.'
    ]
  }
];

export function Experience() {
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
      id="experiencia" 
      className="py-24 md:py-32 bg-slate-50"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className={`mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="text-sm font-medium text-slate-500 tracking-widest uppercase mb-4 block">
              Trayectoria
            </span>
            <h2 className="text-4xl md:text-5xl font-semibold text-slate-900">
              Experiencia Laboral
            </h2>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-slate-300" />

            {/* Experience Items */}
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div 
                  key={index}
                  className={`relative pl-8 md:pl-20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
                  style={{ transitionDelay: `${index * 100 + 200}ms` }}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-0 md:left-8 top-2 -translate-x-1/2 w-4 h-4 bg-slate-900 rounded-full border-4 border-slate-50" />
                  
                  {/* Content Card */}
                  <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-lg transition-shadow duration-300">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <Briefcase className="w-5 h-5 text-slate-500" />
                          <h3 className="text-xl md:text-2xl font-semibold text-slate-900">
                            {exp.title}
                          </h3>
                        </div>
                        <p className="text-lg text-slate-700 font-medium">
                          {exp.company}
                        </p>
                      </div>
                      <span className="inline-flex items-center px-4 py-2 bg-slate-100 text-slate-700 text-sm font-medium rounded-full whitespace-nowrap">
                        {exp.period}
                      </span>
                    </div>

                    {/* Achievements */}
                    <ul className="space-y-3">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li 
                          key={achIndex}
                          className="flex items-start gap-3 text-slate-600"
                        >
                          <ChevronRight className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
