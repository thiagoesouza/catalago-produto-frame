import api from './api.js';

export async function listarCategorias() {
  const resposta = await api.get('/api/categorias');
  return resposta.data;
}

export async function criarCategoria(categoria) {
  const resposta = await api.post('/api/categorias', categoria);
  return resposta.data;
}

export async function atualizarCategoria(id, categoria) {
  const resposta = await api.put(`/api/categorias/${id}`, categoria);
  return resposta.data;
}

export async function excluirCategoria(id) {
  await api.delete(`/api/categorias/${id}`);
}
