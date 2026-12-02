import { createContext, useContext, useState } from 'react';
import * as authService from '../services/authService.js';
import { CHAVE_TOKEN, CHAVE_USUARIO } from '../services/api.js';

const AuthContext = createContext(null);

function lerUsuarioSalvo() {
  try {
    const token = localStorage.getItem(CHAVE_TOKEN);
    const usuario = localStorage.getItem(CHAVE_USUARIO);
    return token && usuario ? JSON.parse(usuario) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(lerUsuarioSalvo);

  function salvarSessao({ token, nome, email }) {
    const dados = { nome, email };
    localStorage.setItem(CHAVE_TOKEN, token);
    localStorage.setItem(CHAVE_USUARIO, JSON.stringify(dados));
    setUsuario(dados);
  }

  async function entrar(email, senha) {
    salvarSessao(await authService.login(email, senha));
  }

  async function registrar(nome, email, senha) {
    salvarSessao(await authService.registrar(nome, email, senha));
  }

  function sair() {
    localStorage.removeItem(CHAVE_TOKEN);
    localStorage.removeItem(CHAVE_USUARIO);
    setUsuario(null);
  }

  const valor = { usuario, autenticado: usuario !== null, entrar, registrar, sair };

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const contexto = useContext(AuthContext);
  if (!contexto) {
    throw new Error('useAuth deve ser usado dentro de <AuthProvider>');
  }
  return contexto;
}
