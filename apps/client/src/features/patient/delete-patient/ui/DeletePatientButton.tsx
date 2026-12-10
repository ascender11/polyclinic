import { Button } from '@/shared/ui/button';

interface DeletePatientButtonProps {
  isDeleting: boolean;
  onDelete: () => void;
}

export const DeletePatientButton = ({ isDeleting, onDelete }: DeletePatientButtonProps) => (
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
