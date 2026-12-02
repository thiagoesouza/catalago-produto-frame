import api from './api.js';

export async function login(email, senha) {
  const resposta = await api.post('/auth/login', { email, senha });
  return resposta.data;
}

export async function registrar(nome, email, senha) {
  const resposta = await api.post('/auth/register', { nome, email, senha });
  return resposta.data;
}
