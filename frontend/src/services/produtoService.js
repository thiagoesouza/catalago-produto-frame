import api from './api.js';

export async function listarProdutos(categoriaId) {
  const params = categoriaId ? { categoriaId } : {};
  const resposta = await api.get('/api/produtos', { params });
  return resposta.data;
}

export async function buscarProduto(id) {
  const resposta = await api.get(`/api/produtos/${id}`);
  return resposta.data;
}

export async function criarProduto(produto) {
  const resposta = await api.post('/api/produtos', produto);
  return resposta.data;
}

export async function atualizarProduto(id, produto) {
  const resposta = await api.put(`/api/produtos/${id}`, produto);
  return resposta.data;
}

export async function excluirProduto(id) {
  await api.delete(`/api/produtos/${id}`);
}
