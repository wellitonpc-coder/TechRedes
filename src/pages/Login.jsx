import React, { useState, useEffect } from 'react';
import { supabase } from '@/api/supabaseClient';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/lib/AuthContext';
import { Loader2 } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  
  // Verifica se a URL tem "?mode=register" para abrir direto no Criar Conta
  const isRegisterMode = new URLSearchParams(location.search).get('mode') === 'register';

  const [isLogin, setIsLogin] = useState(!isRegisterMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Se já estiver logado, manda pra Home
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      if (isLogin) {
        // Fluxo de ENTRAR
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate('/'); // Redireciona para home com sucesso
      } else {
        // Fluxo de CRIAR CONTA
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        
        setMessage({ 
          type: 'success', 
          text: 'Conta criada com sucesso! Você já pode fazer login.' 
        });
        setIsLogin(true); // Volta para a tela de login
      }
    } catch (error) {
      // Traduzindo alguns erros comuns do Supabase
      let errorMsg = error.message;
      if (errorMsg === 'Invalid login credentials') errorMsg = 'E-mail ou senha incorretos.';
      if (errorMsg === 'User already registered') errorMsg = 'Este e-mail já está cadastrado.';
      if (errorMsg.includes('Password should be at least')) errorMsg = 'A senha deve ter pelo menos 6 caracteres.';
      
      setMessage({ type: 'error', text: errorMsg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      
      {/* Logo / Botão voltar */}
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-blue-600 flex items-center gap-2 justify-center">
          <div className="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center">
            {/* Ícone de servidor genérico igual ao seu logo */}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>
          </div>
          TechRedes
        </h2>
      </div>

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="p-8">
          <h1 className="text-2xl font-bold text-slate-900 mb-2 text-center">
            {isLogin ? 'Bem-vindo de volta!' : 'Crie sua conta'}
          </h1>
          <p className="text-slate-500 text-center mb-8">
            {isLogin ? 'Faça login para acessar seus cursos.' : 'Junte-se a nós e comece a aprender.'}
          </p>

          {message.text && (
            <div className={`p-3 mb-6 rounded text-sm ${message.type === 'error' ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-emerald-50 text-emerald-600 border border-emerald-200'}`}>
              {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">E-mail</label>
              <input 
                type="email" 
                required
                placeholder="seu@email.com" 
                className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)} 
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Senha</label>
              <input 
                type="password" 
                required
                placeholder={isLogin ? "Sua senha" : "Crie uma senha forte (mínimo 6 caracteres)"} 
                className="w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)} 
                minLength={6}
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-blue-600 text-white font-medium p-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center disabled:bg-blue-400 mt-2"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (isLogin ? 'Entrar' : 'Criar Conta')}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button 
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setMessage({ type: '', text: '' });
              }}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              {isLogin ? 'Não tem uma conta? Crie aqui.' : 'Já tem uma conta? Faça login.'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}