import { Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 bg-slate-950 text-slate-500">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm">
            <span className="font-medium text-slate-400">Raff Adolfo Quito G.</span>
            <span className="mx-2">·</span>
            <span>Gerente de Inteligencia de Datos</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <span>© {currentYear}</span>
            <span className="mx-1">·</span>
            <span className="flex items-center gap-1">
              Hecho con <Heart className="w-3 h-3 text-red-500 fill-red-500" /> en Panamá
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
