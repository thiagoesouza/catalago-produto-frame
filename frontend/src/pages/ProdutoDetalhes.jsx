import { useEffect, useState } from 'react';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { Box, Button, Chip, Divider, Paper, Typography } from '@mui/material';
import Carregando from '../components/Carregando.jsx';
import MensagemErro from '../components/MensagemErro.jsx';
import { buscarProduto } from '../services/produtoService.js';
import { mensagemDeErro } from '../utils/erro.js';
import { formatarPreco } from '../utils/formato.js';

export default function ProdutoDetalhes() {
  const { id } = useParams();
  const [produto, setProduto] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    setCarregando(true);
    setErro('');

    buscarProduto(id)
      .then((dados) => setProduto(dados))
      .catch((e) => setErro(mensagemDeErro(e)))
      .finally(() => setCarregando(false));
  }, [id]);

  if (carregando) {
    return <Carregando />;
  }

  if (erro) {
    return (
      <>
        <MensagemErro mensagem={erro} />
        <Button component={RouterLink} to="/produtos">
          Voltar para produtos
        </Button>
      </>
    );
  }

  return (
    <Paper sx={{ p: 4, maxWidth: 720 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', mb: 1 }}>
        <Typography variant="h4" sx={{ flexGrow: 1 }}>
          {produto.nome}
        </Typography>
        <Chip label={produto.categoria.nome} color="primary" variant="outlined" />
      </Box>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        {produto.descricao || 'Sem descrição.'}
      </Typography>

      <Divider sx={{ mb: 3 }} />

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, mb: 4 }}>
        <div>
          <Typography variant="body2" color="text.secondary">
            Preço
          </Typography>
          <Typography variant="h5">{formatarPreco(produto.preco)}</Typography>
        </div>
        <div>
          <Typography variant="body2" color="text.secondary">
            Estoque
          </Typography>
          <Typography variant="h5">
            {produto.estoque === 0 ? 'Sem estoque' : `${produto.estoque} un.`}
          </Typography>
        </div>
      </Box>

      <Box sx={{ display: 'flex', gap: 2 }}>
        <Button variant="contained" component={RouterLink} to={`/produtos/${produto.id}/editar`}>
          Editar
        </Button>
        <Button component={RouterLink} to="/produtos">
          Voltar
        </Button>
      </Box>
    </Paper>
  );
}
