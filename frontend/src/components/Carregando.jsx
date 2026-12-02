import { Box, CircularProgress, Typography } from '@mui/material';

export default function Carregando({ texto = 'Carregando...' }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, py: 6 }}>
      <CircularProgress />
      <Typography color="text.secondary">{texto}</Typography>
    </Box>
  );
}
