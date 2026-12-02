import { createTheme } from '@mui/material/styles';

const tema = createTheme({
  palette: {
    primary: { main: '#1f4e79' },
    secondary: { main: '#c0641a' },
    background: { default: '#f4f6f8' },
  },
  shape: { borderRadius: 8 },
  typography: {
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
  },
});

export default tema;
