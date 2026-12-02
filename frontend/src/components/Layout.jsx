import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import LogoutIcon from '@mui/icons-material/Logout';
import { useAuth } from '../context/AuthContext.jsx';

const links = [
  { para: '/', rotulo: 'Início', exato: true },
  { para: '/produtos', rotulo: 'Produtos' },
  { para: '/categorias', rotulo: 'Categorias' },
];

export default function Layout() {
  const { usuario, sair } = useAuth();
  const navigate = useNavigate();

  function aoSair() {
    sair();
    navigate('/login');
  }

  return (
    <Box sx={{ minHeight: '100vh' }}>
      <AppBar position="static">
        <Toolbar sx={{ gap: 1, flexWrap: 'wrap' }}>
          <Inventory2Icon />
          <Typography variant="h6" sx={{ mr: 3 }}>
            Catálogo
          </Typography>

          <Box sx={{ display: 'flex', gap: 0.5, flexGrow: 1 }}>
            {links.map((link) => (
              <Button
                key={link.para}
                component={NavLink}
                to={link.para}
                end={link.exato}
                color="inherit"
                sx={{ '&.active': { bgcolor: 'rgba(255,255,255,0.18)' } }}
              >
                {link.rotulo}
              </Button>
            ))}
          </Box>

          <Typography variant="body2" sx={{ display: { xs: 'none', sm: 'block' } }}>
            {usuario?.nome}
          </Typography>
          <Button color="inherit" startIcon={<LogoutIcon />} onClick={aoSair}>
            Sair
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Outlet />
      </Container>
    </Box>
  );
}
