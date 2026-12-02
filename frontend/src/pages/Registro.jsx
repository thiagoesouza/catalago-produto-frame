import { useState } from 'react';
import { Link as RouterLink, Navigate, useNavigate } from 'react-router-dom';
import { Button, Link, Stack, TextField, Typography } from '@mui/material';
import CartaoAuth from '../components/CartaoAuth.jsx';
import MensagemErro from '../components/MensagemErro.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { mensagemDeErro } from '../utils/erro.js';

export default function Registro() {
  const { autenticado, registrar } = useAuth();
  const navigate = useNavigate();

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');

  if (autenticado) {
    return <Navigate to="/" replace />;
  }

  async function aoEnviar(evento) {
    evento.preventDefault();
    setErro('');
    setEnviando(true);
    try {
      await registrar(nome, email, senha);
      navigate('/', { replace: true });
    } catch (e) {
      setErro(mensagemDeErro(e));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <CartaoAuth titulo="Criar conta">
      <MensagemErro mensagem={erro} />
      <form onSubmit={aoEnviar}>
        <Stack spacing={2}>
          <TextField
            label="Nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
            autoFocus
            fullWidth
          />
          <TextField
            label="E-mail"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            fullWidth
          />
          <TextField
            label="Senha"
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            helperText="Mínimo de 6 caracteres"
            required
            fullWidth
          />
          <Button type="submit" variant="contained" size="large" disabled={enviando}>
            {enviando ? 'Cadastrando...' : 'Cadastrar'}
          </Button>
          <Typography variant="body2">
            Já tem conta?{' '}
            <Link component={RouterLink} to="/login">
              Entrar
            </Link>
          </Typography>
        </Stack>
      </form>
    </CartaoAuth>
  );
}
