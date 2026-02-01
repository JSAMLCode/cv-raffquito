import { useEffect, useRef, useState } from 'react';
import { GraduationCap, Award, BookOpen, Calendar } from 'lucide-react';

const education = [
  {
    type: 'degree',
    title: 'Licenciatura en Ingeniería Industrial y de Sistemas',
    institution: 'UIP Panamá',
    year: '2012',
    icon: GraduationCap
  },
  {
    type: 'degree',
    title: 'Bachiller en Ciencia, Letras y Filosofía',
    institution: 'Colegio Javier - Panamá',
    year: '2003',
    icon: BookOpen
  }
];

const courses = [
  {
    title: 'Programación y Análisis Estadístico con Python',
    institution: 'CICEID',
    year: '2024',
    icon: Award
  },
  {
    title: 'Programación y Análisis Estadístico con Lenguaje R',
    institution: 'CICEID',
    year: '2024',
    icon: Award
  },
  {
    title: 'Análisis Predictivo en Alteryx',
    institution: 'EXCIBIT',
    year: '2022',
    icon: Award
  },
  {
    title: 'ISO 31000 - Gestión de Riesgos',
    institution: 'C&D Consultores, S.A.',
    year: '2017',
    icon: Award
  },
  {
    title: 'Diseño e Implementación de Sistemas de Prevención de Blanqueo de Capitales',
    institution: 'U. Latina',
    year: '2017',
    icon: Award
  }
];

export function Education() {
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
      id="educacion" 
      className="py-24 md:py-32 bg-slate-50"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className={`mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="text-sm font-medium text-slate-500 tracking-widest uppercase mb-4 block">
              Formación
            </span>
            <h2 className="text-4xl md:text-5xl font-semibold text-slate-900">
              Educación
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Formal Education */}
            <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h3 className="text-2xl font-semibold text-slate-900 mb-8 flex items-center gap-3">
                <GraduationCap className="w-6 h-6 text-slate-600" />
                Formación Académica
              </h3>
              <div className="space-y-6">
                {education.map((item, index) => (
                  <div 
                    key={index}
                    className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-slate-900 mb-1">
                          {item.title}
                        </h4>
                        <p className="text-slate-600 mb-2">
                          {item.institution}
                        </p>
                        <div className="flex items-center gap-2 text-slate-500 text-sm">
                          <Calendar className="w-4 h-4" />
                          <span>{item.year}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Languages */}
              <div className="mt-8 bg-white rounded-2xl p-6 shadow-sm">
                <h4 className="text-lg font-semibold text-slate-900 mb-4">
                  Idiomas
                </h4>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                    <span className="text-sm font-bold text-slate-700">EN</span>
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">Inglés</p>
                    <p className="text-sm text-slate-600">Profesional</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Courses & Certifications */}
            <div className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h3 className="text-2xl font-semibold text-slate-900 mb-8 flex items-center gap-3">
                <Award className="w-6 h-6 text-slate-600" />
                Cursos y Certificaciones
              </h3>
              <div className="space-y-4">
                {courses.map((course, index) => (
                  <div 
                    key={index}
                    className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <course.icon className="w-5 h-5 text-slate-700" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-900 mb-1 leading-tight">
                          {course.title}
                        </h4>
                        <p className="text-sm text-slate-600 mb-1">
                          {course.institution}
                        </p>
                        <div className="flex items-center gap-2 text-slate-500 text-xs">
                          <Calendar className="w-3 h-3" />
                          <span>{course.year}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
