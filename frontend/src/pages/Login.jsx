import { useState } from 'react';
import { Link as RouterLink, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Button, Link, Stack, TextField, Typography } from '@mui/material';
import CartaoAuth from '../components/CartaoAuth.jsx';
import MensagemErro from '../components/MensagemErro.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { mensagemDeErro } from '../utils/erro.js';

export default function Login() {
  const { autenticado, entrar } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');

  const destino = location.state?.origem || '/';

  if (autenticado) {
    return <Navigate to={destino} replace />;
  }

  async function aoEnviar(evento) {
    evento.preventDefault();
    setErro('');
    setEnviando(true);
    try {
      await entrar(email, senha);
      navigate(destino, { replace: true });
    } catch (e) {
      setErro(mensagemDeErro(e));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <CartaoAuth titulo="Entrar">
      <MensagemErro mensagem={erro} />
      <form onSubmit={aoEnviar}>
        <Stack spacing={2}>
          <TextField
            label="E-mail"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoFocus
            fullWidth
          />
          <TextField
            label="Senha"
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
            fullWidth
          />
          <Button type="submit" variant="contained" size="large" disabled={enviando}>
            {enviando ? 'Entrando...' : 'Entrar'}
          </Button>
          <Typography variant="body2">
            Ainda não tem conta?{' '}
            <Link component={RouterLink} to="/registro">
              Cadastre-se
            </Link>
          </Typography>
        </Stack>
      </form>
    </CartaoAuth>
  );
}
