import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  Server, 
  Mail, 
  Phone, 
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Youtube
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to={createPageUrl('Home')} className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                <Server className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">TechRedes</span>
            </Link>
            <p className="text-sm leading-relaxed mb-5">
              Transformando carreiras através da educação em tecnologia. 
              Cursos práticos e atualizados para o mercado de TI.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-slate-800 hover:bg-pink-600 rounded-lg flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-slate-800 hover:bg-blue-700 rounded-lg flex items-center justify-center transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-slate-800 hover:bg-red-600 rounded-lg flex items-center justify-center transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-5">Cursos</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to={createPageUrl('Courses') + '?category=redes'} className="hover:text-white transition-colors">Redes de Computadores</Link></li>
              <li><Link to={createPageUrl('Courses') + '?category=seguranca'} className="hover:text-white transition-colors">Segurança da Informação</Link></li>
              <li><Link to={createPageUrl('Courses') + '?category=cloud'} className="hover:text-white transition-colors">Cloud Computing</Link></li>
              <li><Link to={createPageUrl('Courses') + '?category=devops'} className="hover:text-white transition-colors">DevOps</Link></li>
              <li><Link to={createPageUrl('Courses') + '?filter=free'} className="hover:text-white transition-colors">Cursos Gratuitos</Link></li>
            </ul>
          </div>

          {/* Institucional */}
          <div>
            <h4 className="text-white font-semibold mb-5">Institucional</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Sobre Nós</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Seja um Instrutor</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Política de Privacidade</a></li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="text-white font-semibold mb-5">Contato</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-blue-500" />
                <span>contato@techredes.com.br</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-blue-500" />
                <span>(11) 99999-9999</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-blue-500 mt-0.5" />
                <span>São Paulo, SP - Brasil</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm">
          <p>© {new Date().getFullYear()} TechRedes. Todos os direitos reservados.</p>
          <p className="mt-2 text-slate-500">Trabalho de Curso Técnico - Desenvolvimento de Sites</p>
        </div>
      </div>
    </footer>
  );
}