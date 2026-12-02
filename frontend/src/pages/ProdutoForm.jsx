import { useEffect, useState } from 'react';
import { Link as RouterLink, useNavigate, useParams } from 'react-router-dom';
import { Alert, Box, Button, MenuItem, Paper, Stack, TextField, Typography } from '@mui/material';
import Carregando from '../components/Carregando.jsx';
import MensagemErro from '../components/MensagemErro.jsx';
import { atualizarProduto, buscarProduto, criarProduto } from '../services/produtoService.js';
import { listarCategorias } from '../services/categoriaService.js';
import { mensagemDeErro } from '../utils/erro.js';

const formularioVazio = { nome: '', descricao: '', preco: '', estoque: '', categoriaId: '' };

export default function ProdutoForm() {
  const { id } = useParams();
  const editando = Boolean(id);
  const navigate = useNavigate();

  const [formulario, setFormulario] = useState(formularioVazio);
  const [categorias, setCategorias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregar() {
      setCarregando(true);
      setErro('');
      try {
        setCategorias(await listarCategorias());

        if (editando) {
          const produto = await buscarProduto(id);
          setFormulario({
            nome: produto.nome,
            descricao: produto.descricao || '',
            preco: String(produto.preco),
            estoque: String(produto.estoque),
            categoriaId: produto.categoria.id,
          });
        } else {
          setFormulario(formularioVazio);
        }
      } catch (e) {
        setErro(mensagemDeErro(e));
      } finally {
        setCarregando(false);
      }
    }

    carregar();
  }, [id]);

  function aoAlterar(evento) {
    const { name, value } = evento.target;
    setFormulario((atual) => ({ ...atual, [name]: value }));
  }

  async function aoEnviar(evento) {
    evento.preventDefault();
    setErro('');
    setSalvando(true);

    const dados = {
      nome: formulario.nome,
      descricao: formulario.descricao,
      preco: Number(formulario.preco),
      estoque: Number(formulario.estoque),
      categoriaId: Number(formulario.categoriaId),
    };

    try {
      if (editando) {
        await atualizarProduto(id, dados);
      } else {
        await criarProduto(dados);
      }
      navigate('/produtos');
    } catch (e) {
      setErro(mensagemDeErro(e));
    } finally {
      setSalvando(false);
    }
  }

  if (carregando) {
    return <Carregando />;
  }

  return (
    <>
      <Typography variant="h4" sx={{ mb: 3 }}>
        {editando ? 'Editar produto' : 'Novo produto'}
      </Typography>

      <MensagemErro mensagem={erro} aoFechar={() => setErro('')} />

      {categorias.length === 0 && !erro && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          Cadastre uma categoria antes de criar produtos.
        </Alert>
      )}

      <Paper sx={{ p: 3, maxWidth: 640 }}>
        <form onSubmit={aoEnviar}>
          <Stack spacing={2}>
            <TextField
              label="Nome"
              name="nome"
              value={formulario.nome}
              onChange={aoAlterar}
              required
              fullWidth
            />
            <TextField
              label="Descrição"
              name="descricao"
              value={formulario.descricao}
              onChange={aoAlterar}
              multiline
              minRows={3}
              fullWidth
            />
            <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
              <TextField
                label="Preço (R$)"
                name="preco"
                type="number"
                value={formulario.preco}
                onChange={aoAlterar}
                slotProps={{ htmlInput: { min: 0, step: '0.01' } }}
                required
              />
              <TextField
                label="Estoque"
                name="estoque"
                type="number"
                value={formulario.estoque}
                onChange={aoAlterar}
                slotProps={{ htmlInput: { min: 0, step: 1 } }}
                required
              />
            </Box>
            <TextField
              select
              label="Categoria"
              name="categoriaId"
              value={formulario.categoriaId}
              onChange={aoAlterar}
              required
              fullWidth
            >
              {categorias.map((categoria) => (
                <MenuItem key={categoria.id} value={categoria.id}>
                  {categoria.nome}
                </MenuItem>
              ))}
            </TextField>

            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button type="submit" variant="contained" disabled={salvando}>
                {salvando ? 'Salvando...' : 'Salvar'}
              </Button>
              <Button component={RouterLink} to="/produtos" disabled={salvando}>
                Cancelar
              </Button>
            </Box>
          </Stack>
        </form>
      </Paper>
    </>
  );
}
