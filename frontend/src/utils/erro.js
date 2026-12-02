export function mensagemDeErro(erro) {
  if (erro.response?.data?.mensagem) {
    return erro.response.data.mensagem;
  }
  if (erro.response) {
    return `Erro inesperado (HTTP ${erro.response.status}).`;
  }
  return 'Não foi possível conectar à API. Verifique se o backend está em execução.';
}
