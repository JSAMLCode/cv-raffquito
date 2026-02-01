import { MapPin, Phone, Mail, Download, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-slate-100 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-slate-200/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-slate-300/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Name */}
          <h1 className="text-5xl md:text-7xl font-semibold text-slate-900 tracking-tight mb-4 animate-fade-in-up">
            Raff Adolfo
            <span className="block text-slate-700">Quito G.</span>
          </h1>
          
          {/* Title */}
          <p className="text-xl md:text-2xl text-slate-600 font-light mb-8 animate-fade-in-up delay-100">
            Gerente de Inteligencia de Datos
          </p>
          
          {/* Divider */}
          <div className="w-24 h-px bg-slate-400 mx-auto mb-8 animate-fade-in delay-200" />
          
          {/* Contact Info */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-12 animate-fade-in-up delay-200">
            <a 
              href="https://maps.google.com/?q=Panama" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
            >
              <MapPin className="w-4 h-4" />
              <span className="text-sm">Panamá</span>
            </a>
            <a 
              href="tel:+50769958771" 
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm">+507 6995 8771</span>
            </a>
            <a 
              href="mailto:ing.raffquito@gmail.com" 
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span className="text-sm">ing.raffquito@gmail.com</span>
            </a>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up delay-300">
            <Button 
              variant="default" 
              className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-5 rounded-full transition-all duration-300 hover:shadow-lg"
              onClick={() => window.print()}
            >
              <Download className="w-4 h-4 mr-2" />
              Descargar CV
            </Button>
            <Button 
              variant="outline" 
              className="border-slate-300 hover:bg-slate-100 text-slate-700 px-6 py-5 rounded-full transition-all duration-300"
              onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Linkedin className="w-4 h-4 mr-2" />
              Contactar
            </Button>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce no-print">
        <div className="w-6 h-10 border-2 border-slate-300 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-slate-400 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
