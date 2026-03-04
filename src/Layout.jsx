import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useAuth } from '@/lib/AuthContext'; // IMPORTANDO NOSSO NOVO AUTH
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Server, 
  Menu, 
  X, 
  User, 
  LogOut,
  GraduationCap
} from 'lucide-react';
import Footer from '@/components/Footer';

export default function Layout({ children, currentPageName }) {
  // SUBSTITUINDO O ESTADO MANUAL PELO NOSSO CONTEXTO
  const { user, isAuthenticated, logout } = useAuth();
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHomePage = currentPageName === 'Home';
  const headerBg = isHomePage && !isScrolled 
    ? 'bg-transparent' 
    : 'bg-white/95 backdrop-blur-md shadow-sm';
  const textColor = isHomePage && !isScrolled ? 'text-white' : 'text-slate-700';
  const logoColor = isHomePage && !isScrolled ? 'text-white' : 'text-slate-900';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBg}`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to={createPageUrl('Home')} className="flex items-center gap-2">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                <Server className="w-5 h-5 text-white" />
              </div>
              <span className={`text-xl font-bold ${logoColor}`}>TechRedes</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              <Link 
                to={createPageUrl('Home')} 
                className={`font-medium hover:text-blue-500 transition-colors ${textColor}`}
              >
                Início
              </Link>
              <Link 
                to={createPageUrl('Courses')} 
                className={`font-medium hover:text-blue-500 transition-colors ${textColor}`}
              >
                Cursos
              </Link>
              <Link 
                to={createPageUrl('Courses') + '?filter=free'} 
                className={`font-medium hover:text-blue-500 transition-colors ${textColor}`}
              >
                Gratuitos
              </Link>
            </nav>

            {/* Auth/User Desktop */}
            <div className="hidden md:flex items-center gap-3">
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className={`${textColor} hover:bg-slate-100`}>
                      <User className="w-5 h-5 mr-2" />
                      {/* Pegando o email do usuário caso não tenha nome */}
                      {user?.email?.split('@')[0] || 'Minha Conta'}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem asChild>
                      <Link to={createPageUrl('MyCourses')} className="flex items-center w-full cursor-pointer">
                        <GraduationCap className="w-4 h-4 mr-2" />
                        Meus Cursos
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem 
                      onClick={() => logout()} // USANDO O LOGOUT DO SUPABASE
                      className="text-red-600 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Sair
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="flex items-center gap-3">
                  <Link to="/login">
                    <Button 
                      variant="ghost" 
                      className={textColor}
                    >
                      Entrar
                    </Button>
                  </Link>
                  <Link to="/login?mode=register">
                    <Button 
                      className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl"
                    >
                      Criar Conta
                    </Button>
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button 
              className={`md:hidden ${textColor}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t shadow-lg">
            <div className="container mx-auto px-4 py-4 space-y-3">
              <Link 
                to={createPageUrl('Home')} 
                className="block py-2 text-slate-700 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Início
              </Link>
              <Link 
                to={createPageUrl('Courses')} 
                className="block py-2 text-slate-700 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Cursos
              </Link>
              <Link 
                to={createPageUrl('Courses') + '?filter=free'} 
                className="block py-2 text-slate-700 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Cursos Gratuitos
              </Link>
              
              {isAuthenticated ? (
                <>
                  <Link 
                    to={createPageUrl('MyCourses')} 
                    className="block py-2 text-slate-700 font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <GraduationCap className="w-4 h-4 inline mr-2" />
                    Meus Cursos
                  </Link>
                  <button 
                    onClick={() => {
                      logout();
                      setIsMenuOpen(false);
                    }}
                    className="block py-2 text-red-600 font-medium w-full text-left"
                  >
                    <LogOut className="w-4 h-4 inline mr-2" />
                    Sair
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-2 mt-4 border-t pt-4">
                  <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                    <Button variant="outline" className="w-full">
                      Entrar
                    </Button>
                  </Link>
                  <Link to="/login?mode=register" onClick={() => setIsMenuOpen(false)}>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      Criar Conta
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      <main className={currentPageName === 'Home' ? '' : 'pt-20'}>
        {children}
      </main>

      <Footer />
    </div>
  );
}