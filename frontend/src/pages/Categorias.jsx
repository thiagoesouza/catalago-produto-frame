import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Paper,
  Stack,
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
import Carregando from '../components/Carregando.jsx';
import ConfirmarExclusao from '../components/ConfirmarExclusao.jsx';
import MensagemErro from '../components/MensagemErro.jsx';
import {
  atualizarCategoria,
  criarCategoria,
  excluirCategoria,
  listarCategorias,
} from '../services/categoriaService.js';
import { mensagemDeErro } from '../utils/erro.js';

const formularioVazio = { id: null, nome: '', descricao: '' };

export default function Categorias() {
  const [categorias, setCategorias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const [formularioAberto, setFormularioAberto] = useState(false);
  const [formulario, setFormulario] = useState(formularioVazio);
  const [salvando, setSalvando] = useState(false);
  const [erroFormulario, setErroFormulario] = useState('');

  const [paraExcluir, setParaExcluir] = useState(null);
  const [excluindo, setExcluindo] = useState(false);

  async function carregar() {
    setCarregando(true);
    setErro('');
    try {
      setCategorias(await listarCategorias());
    } catch (e) {
      setErro(mensagemDeErro(e));
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  function abrirFormulario(categoria) {
    setFormulario(
      categoria
        ? { id: categoria.id, nome: categoria.nome, descricao: categoria.descricao || '' }
        : formularioVazio
    );
    setErroFormulario('');
    setFormularioAberto(true);
  }

  async function aoSalvar(evento) {
    evento.preventDefault();
    setErroFormulario('');
    setSalvando(true);

    const dados = { nome: formulario.nome, descricao: formulario.descricao };

    try {
      if (formulario.id) {
        await atualizarCategoria(formulario.id, dados);
      } else {
        await criarCategoria(dados);
      }
      setFormularioAberto(false);
      await carregar();
    } catch (e) {
      setErroFormulario(mensagemDeErro(e));
    } finally {
      setSalvando(false);
    }
  }

  async function confirmarExclusao() {
    setExcluindo(true);
    try {
      await excluirCategoria(paraExcluir.id);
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
          Categorias
        </Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => abrirFormulario(null)}>
          Nova categoria
        </Button>
      </Box>

      <MensagemErro mensagem={erro} aoFechar={() => setErro('')} />

      {carregando && <Carregando texto="Carregando categorias..." />}

      {!carregando && !erro && categorias.length === 0 && (
        <Alert severity="info">Nenhuma categoria cadastrada.</Alert>
      )}

      {!carregando && categorias.length > 0 && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Nome</TableCell>
                <TableCell>Descrição</TableCell>
                <TableCell align="right">Ações</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {categorias.map((categoria) => (
                <TableRow key={categoria.id} hover>
                  <TableCell>{categoria.nome}</TableCell>
                  <TableCell>{categoria.descricao}</TableCell>
                  <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                    <Tooltip title="Editar">
                      <IconButton
                        onClick={() => abrirFormulario(categoria)}
                        aria-label={`Editar ${categoria.nome}`}
                      >
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Excluir">
                      <IconButton
                        color="error"
                        onClick={() => setParaExcluir(categoria)}
                        aria-label={`Excluir ${categoria.nome}`}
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

      <Dialog
        open={formularioAberto}
        onClose={salvando ? undefined : () => setFormularioAberto(false)}
        fullWidth
        maxWidth="sm"
      >
        <form onSubmit={aoSalvar}>
          <DialogTitle>{formulario.id ? 'Editar categoria' : 'Nova categoria'}</DialogTitle>
          <DialogContent>
            <MensagemErro mensagem={erroFormulario} />
            <Stack spacing={2} sx={{ mt: 1 }}>
              <TextField
                label="Nome"
                value={formulario.nome}
                onChange={(e) => setFormulario((atual) => ({ ...atual, nome: e.target.value }))}
                required
                autoFocus
                fullWidth
              />
              <TextField
                label="Descrição"
                value={formulario.descricao}
                onChange={(e) => setFormulario((atual) => ({ ...atual, descricao: e.target.value }))}
                multiline
                minRows={2}
                fullWidth
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setFormularioAberto(false)} disabled={salvando}>
              Cancelar
            </Button>
            <Button type="submit" variant="contained" disabled={salvando}>
              {salvando ? 'Salvando...' : 'Salvar'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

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
