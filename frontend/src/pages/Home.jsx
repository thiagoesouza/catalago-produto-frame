import { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Paper, Typography } from '@mui/material';
import Carregando from '../components/Carregando.jsx';
import MensagemErro from '../components/MensagemErro.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { listarProdutos } from '../services/produtoService.js';
import { listarCategorias } from '../services/categoriaService.js';
import { mensagemDeErro } from '../utils/erro.js';
import { formatarPreco } from '../utils/formato.js';

function Indicador({ rotulo, valor }) {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="body2" color="text.secondary">
        {rotulo}
      </Typography>
      <Typography variant="h4">{valor}</Typography>
    </Paper>
  );
}

export default function Home() {
  const { usuario } = useAuth();
  const [resumo, setResumo] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  async function carregar() {
    setCarregando(true);
    setErro('');
    try {
      const [produtos, categorias] = await Promise.all([listarProdutos(), listarCategorias()]);

      setResumo({
        totalProdutos: produtos.length,
        totalCategorias: categorias.length,
        semEstoque: produtos.filter((p) => p.estoque === 0).length,
        valorEmEstoque: produtos.reduce((soma, p) => soma + Number(p.preco) * p.estoque, 0),
      });
    } catch (e) {
      setErro(mensagemDeErro(e));
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  return (
    <>
      <Typography variant="h4" sx={{ mb: 1 }}>
        Olá, {usuario?.nome}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Resumo do catálogo de produtos.
      </Typography>

      <MensagemErro mensagem={erro} aoTentarNovamente={carregar} />

      {carregando && <Carregando />}

      {!carregando && resumo && (
        <Box
          sx={{
            display: 'grid',
            gap: 2,
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' },
            mb: 4,
          }}
        >
          <Indicador rotulo="Produtos cadastrados" valor={resumo.totalProdutos} />
          <Indicador rotulo="Categorias" valor={resumo.totalCategorias} />
          <Indicador rotulo="Produtos sem estoque" valor={resumo.semEstoque} />
          <Indicador rotulo="Valor em estoque" valor={formatarPreco(resumo.valorEmEstoque)} />
        </Box>
      )}

      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <Button variant="contained" component={RouterLink} to="/produtos">
          Ver produtos
        </Button>
        <Button variant="outlined" component={RouterLink} to="/produtos/novo">
          Cadastrar produto
        </Button>
        <Button variant="outlined" component={RouterLink} to="/categorias">
          Gerenciar categorias
        </Button>
      </Box>
    </>
  );
}
