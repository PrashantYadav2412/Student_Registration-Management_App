import { useEffect, useRef } from 'react';
import { Award, BookOpen, Calendar, Mail, MapPin, Pencil, Phone, X } from 'lucide-react';
import { getInitials } from '../utils/validation';

function formatTimestamp(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

export function StudentDetailModal({ student, onClose, onEdit }) {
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
    if (dialog) {
      dialog.returnValue = '';
    }
    onClose();
  };

  const handleBackdropPointerDown = (event) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    const isOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    if (isOutside && !('closedBy' in HTMLDialogElement.prototype)) {
      dialog.close();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="app-dialog detail-dialog"
      aria-labelledby="detail-dialog-title"
      closedby="any"
      onClose={handleClose}
      onPointerDown={handleBackdropPointerDown}
    >
      {student && (
        <div className="dialog-card">
          <div className="dialog-card__header">
            <div className="dialog-profile">
              <span className="avatar avatar--lg" aria-hidden="true">
                {getInitials(student.fullName)}
              </span>
              <div>
                <h1 id="detail-dialog-title" className="dialog-card__title">
                  {student.fullName}
                </h1>
                <div className="dialog-profile__badges">
                  <span className="id-chip">{student.studentId}</span>
                  <span
                    className={`status-badge status-badge--${student.status.toLowerCase()}`}
                  >
                    {student.status}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="dialog-close-btn"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close student details"
              autoFocus
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <dl className="detail-grid">
            <div className="detail-item">
              <dt>
                <BookOpen size={15} aria-hidden="true" />
                <span>Course &amp; Year</span>
              </dt>
              <dd>
                {student.course} · {student.year}
              </dd>
            </div>

            <div className="detail-item">
              <dt>
                <Award size={15} aria-hidden="true" />
                <span>Cumulative GPA</span>
              </dt>
              <dd className="mono-value">{student.gpa} / 4.00</dd>
            </div>

            <div className="detail-item">
              <dt>
                <Mail size={15} aria-hidden="true" />
                <span>Email Address</span>
              </dt>
              <dd>
                <a href={`mailto:${student.email}`} className="detail-link">
                  {student.email}
                </a>
              </dd>
            </div>

            <div className="detail-item">
              <dt>
                <Phone size={15} aria-hidden="true" />
                <span>Phone Number</span>
              </dt>
              <dd>
                <a href={`tel:${student.phone}`} className="detail-link">
                  {student.phone}
                </a>
              </dd>
            </div>

            <div className="detail-item detail-item--full">
              <dt>
                <MapPin size={15} aria-hidden="true" />
                <span>Residential Address</span>
              </dt>
              <dd>{student.address}</dd>
            </div>

            <div className="detail-item">
              <dt>
                <Calendar size={15} aria-hidden="true" />
                <span>Registered On</span>
              </dt>
              <dd>{formatTimestamp(student.createdAt)}</dd>
            </div>

            <div className="detail-item">
              <dt>
                <Calendar size={15} aria-hidden="true" />
                <span>Last Updated</span>
              </dt>
              <dd>{formatTimestamp(student.updatedAt)}</dd>
            </div>
          </dl>

          <div className="dialog-card__footer">
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => dialogRef.current?.close()}
            >
              Close
            </button>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => {
                dialogRef.current?.close();
                onEdit(student);
              }}
            >
              <Pencil size={16} aria-hidden="true" />
              <span>Edit Record</span>
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
