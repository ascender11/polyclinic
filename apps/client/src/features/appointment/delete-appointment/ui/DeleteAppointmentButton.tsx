import { Button } from '@/shared/ui/button';

interface DeleteAppointmentButtonProps {
  isDeleting: boolean;
  onDelete: () => void;
}

export const DeleteAppointmentButton = ({ isDeleting, onDelete }: DeleteAppointmentButtonProps) => (
  <Button
    type="button"
    variant="ghost"
    size="sm"
    onClick={onDelete}
    disabled={isDeleting}
    className="text-destructive hover:bg-destructive/10 hover:text-destructive"
  >
    {isDeleting ? 'Удаление...' : 'Удалить'}
  </Button>
);
