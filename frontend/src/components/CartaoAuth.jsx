import { Box, Paper, Typography } from '@mui/material';
import Inventory2Icon from '@mui/icons-material/Inventory2';

export default function CartaoAuth({ titulo, children }) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Paper elevation={3} sx={{ p: 4, width: '100%', maxWidth: 420 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <Inventory2Icon color="primary" />
          <Typography variant="h6" color="primary">
            Catálogo de Produtos
          </Typography>
        </Box>
        <Typography variant="h5" sx={{ mb: 3 }}>
          {titulo}
        </Typography>
        {children}
      </Paper>
    </Box>
  );
}
