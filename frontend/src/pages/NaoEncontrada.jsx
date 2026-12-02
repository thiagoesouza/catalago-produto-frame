import { Link as RouterLink } from 'react-router-dom';
import { Button, Typography } from '@mui/material';

export default function NaoEncontrada() {
  return (
    <>
      <Typography variant="h4" sx={{ mb: 1 }}>
        Página não encontrada
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        O endereço acessado não existe.
      </Typography>
      <Button variant="contained" component={RouterLink} to="/">
        Voltar ao início
      </Button>
    </>
  );
}
