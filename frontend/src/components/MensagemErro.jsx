import { Alert, Button } from '@mui/material';

export default function MensagemErro({ mensagem, aoTentarNovamente, aoFechar }) {
  if (!mensagem) {
    return null;
  }

  return (
    <Alert
      severity="error"
      sx={{ mb: 2 }}
      onClose={aoFechar}
      action={
        aoTentarNovamente ? (
          <Button color="inherit" size="small" onClick={aoTentarNovamente}>
            Tentar novamente
          </Button>
        ) : undefined
      }
    >
      {mensagem}
    </Alert>
  );
}
