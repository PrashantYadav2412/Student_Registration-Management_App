import { useEffect, useRef } from 'react';
import { AlertTriangle, Trash2 } from 'lucide-react';

export function DeleteConfirmModal({ student, onCancel, onConfirm }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (student && !dialog.open) {
      dialog.showModal();
    } else if (!student && dialog.open) {
      dialog.close();
    }
  }, [student]);

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const action = dialog.returnValue;
    dialog.returnValue = '';

    if (action === 'delete' && student) {
      onConfirm(student.id);
    } else {
      onCancel();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="app-dialog confirm-dialog"
      aria-labelledby="delete-dialog-title"
      aria-describedby="delete-dialog-desc"
      onClose={handleClose}
    >
      {student && (
        <div className="dialog-card dialog-card--compact">
          <div className="confirm-dialog__icon" aria-hidden="true">
            <AlertTriangle size={24} />
          </div>
          <h1 id="delete-dialog-title" className="dialog-card__title">
            Delete student record?
          </h1>
          <p id="delete-dialog-desc" className="confirm-dialog__desc">
            You are about to permanently remove <strong>{student.fullName}</strong> (
            <span className="mono-inline">{student.studentId}</span>) from the student
            directory. This action cannot be undone.
          </p>

          <form method="dialog" className="dialog-card__footer">
            <button
              type="submit"
              value="cancel"
              className="btn btn--secondary"
              autoFocus
            >
              Cancel
            </button>
            <button type="submit" value="delete" className="btn btn--danger">
              <Trash2 size={16} aria-hidden="true" />
              <span>Delete Student</span>
            </button>
          </form>
        </div>
      )}
    </dialog>
  );
}
