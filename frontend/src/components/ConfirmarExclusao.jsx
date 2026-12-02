import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material';

export default function ConfirmarExclusao({ aberto, nome, excluindo, aoConfirmar, aoCancelar }) {
  return (
    <Dialog open={aberto} onClose={excluindo ? undefined : aoCancelar}>
      <DialogTitle>Confirmar exclusão</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Deseja excluir <strong>{nome}</strong>? Esta ação não pode ser desfeita.
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={aoCancelar} disabled={excluindo}>
          Cancelar
        </Button>
        <Button color="error" variant="contained" onClick={aoConfirmar} disabled={excluindo}>
          {excluindo ? 'Excluindo...' : 'Excluir'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
