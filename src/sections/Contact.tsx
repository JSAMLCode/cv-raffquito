import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Send, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: 'ing.raffquito@gmail.com',
    href: 'mailto:ing.raffquito@gmail.com'
  },
  {
    icon: Phone,
    label: 'Teléfono',
    value: '+507 6995 8771',
    href: 'tel:+50769958771'
  },
  {
    icon: MapPin,
    label: 'Ubicación',
    value: 'Panamá',
    href: 'https://maps.google.com/?q=Panama'
  }
];

export function Contact() {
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
      id="contacto" 
      className="py-24 md:py-32 bg-slate-900 text-white"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Section Header */}
          <div className={`mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="text-sm font-medium text-slate-400 tracking-widest uppercase mb-4 block">
              Conectemos
            </span>
            <h2 className="text-4xl md:text-5xl font-semibold mb-6">
              ¿Hablamos?
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Estoy abierto a nuevas oportunidades profesionales y colaboraciones en proyectos de inteligencia de datos y analítica avanzada.
            </p>
          </div>

          {/* Contact Methods */}
          <div className={`grid md:grid-cols-3 gap-6 mb-12 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {contactMethods.map((method, index) => (
              <a
                key={index}
                href={method.href}
                target={method.label === 'Ubicación' ? '_blank' : undefined}
                rel={method.label === 'Ubicación' ? 'noopener noreferrer' : undefined}
                className="group p-6 bg-slate-800 rounded-2xl hover:bg-slate-700 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-slate-700 group-hover:bg-slate-600 rounded-xl flex items-center justify-center mx-auto mb-4 transition-colors duration-300">
                  <method.icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-sm text-slate-400 mb-1">{method.label}</p>
                <p className="text-white font-medium">{method.value}</p>
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className={`flex flex-wrap justify-center gap-4 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <Button 
              variant="default" 
              className="bg-white text-slate-900 hover:bg-slate-100 px-8 py-6 rounded-full text-base font-medium transition-all duration-300 hover:shadow-lg"
              onClick={() => window.open('mailto:ing.raffquito@gmail.com', '_blank')}
            >
              <Send className="w-5 h-5 mr-2" />
              Enviar Email
            </Button>
            <Button 
              variant="outline" 
              className="border-slate-600 text-white hover:bg-slate-800 px-8 py-6 rounded-full text-base font-medium transition-all duration-300"
              onClick={() => window.open('https://linkedin.com', '_blank')}
            >
              <Linkedin className="w-5 h-5 mr-2" />
              LinkedIn
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
