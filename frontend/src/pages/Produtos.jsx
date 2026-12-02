import { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  Chip,
  IconButton,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import Carregando from '../components/Carregando.jsx';
import ConfirmarExclusao from '../components/ConfirmarExclusao.jsx';
import MensagemErro from '../components/MensagemErro.jsx';
import { excluirProduto, listarProdutos } from '../services/produtoService.js';
import { listarCategorias } from '../services/categoriaService.js';
import { mensagemDeErro } from '../utils/erro.js';
import { formatarPreco } from '../utils/formato.js';

export default function Produtos() {
  const [produtos, setProdutos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [categoriaId, setCategoriaId] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const [paraExcluir, setParaExcluir] = useState(null);
  const [excluindo, setExcluindo] = useState(false);

  async function carregar() {
    setCarregando(true);
    setErro('');
    try {
      setProdutos(await listarProdutos(categoriaId));
    } catch (e) {
      setErro(mensagemDeErro(e));
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregar();
  }, [categoriaId]);

  useEffect(() => {
    listarCategorias()
      .then(setCategorias)
      .catch((e) => setErro(mensagemDeErro(e)));
  }, []);

  async function confirmarExclusao() {
    setExcluindo(true);
    try {
      await excluirProduto(paraExcluir.id);
      setParaExcluir(null);
      await carregar();
    } catch (e) {
      setParaExcluir(null);
      setErro(mensagemDeErro(e));
    } finally {
      setExcluindo(false);
    }
  }

  return (
    <>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', mb: 3 }}>
        <Typography variant="h4" sx={{ flexGrow: 1 }}>
          Produtos
        </Typography>

        <TextField
          select
          size="small"
          label="Categoria"
          value={categoriaId}
          onChange={(e) => setCategoriaId(e.target.value)}
          sx={{ minWidth: 200 }}
        >
          <MenuItem value="">Todas</MenuItem>
          {categorias.map((categoria) => (
            <MenuItem key={categoria.id} value={categoria.id}>
              {categoria.nome}
            </MenuItem>
          ))}
        </TextField>

        <Button variant="contained" startIcon={<AddIcon />} component={RouterLink} to="/produtos/novo">
          Novo produto
        </Button>
      </Box>

      <MensagemErro mensagem={erro} aoTentarNovamente={carregar} />

      {carregando && <Carregando texto="Carregando produtos..." />}

      {!carregando && !erro && produtos.length === 0 && (
        <Alert severity="info">Nenhum produto encontrado.</Alert>
      )}

      {!carregando && produtos.length > 0 && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Nome</TableCell>
                <TableCell>Categoria</TableCell>
                <TableCell align="right">Preço</TableCell>
                <TableCell align="right">Estoque</TableCell>
                <TableCell align="right">Ações</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {produtos.map((produto) => (
                <TableRow key={produto.id} hover>
                  <TableCell>{produto.nome}</TableCell>
                  <TableCell>
                    <Chip size="small" label={produto.categoria.nome} />
                  </TableCell>
                  <TableCell align="right">{formatarPreco(produto.preco)}</TableCell>
                  <TableCell align="right">
                    {produto.estoque === 0 ? (
                      <Chip size="small" color="warning" label="Sem estoque" />
                    ) : (
                      produto.estoque
                    )}
                  </TableCell>
                  <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                    <Tooltip title="Detalhes">
                      <IconButton
                        component={RouterLink}
                        to={`/produtos/${produto.id}`}
                        aria-label={`Ver detalhes de ${produto.nome}`}
                      >
                        <VisibilityIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Editar">
                      <IconButton
                        component={RouterLink}
                        to={`/produtos/${produto.id}/editar`}
                        aria-label={`Editar ${produto.nome}`}
                      >
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Excluir">
                      <IconButton
                        color="error"
                        onClick={() => setParaExcluir(produto)}
                        aria-label={`Excluir ${produto.nome}`}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <ConfirmarExclusao
        aberto={paraExcluir !== null}
        nome={paraExcluir?.nome}
        excluindo={excluindo}
        aoConfirmar={confirmarExclusao}
        aoCancelar={() => setParaExcluir(null)}
      />
    </>
  );
}
