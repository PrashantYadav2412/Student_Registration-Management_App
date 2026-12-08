import { ArrowDown, ArrowUp, ArrowUpDown, Eye, Pencil, RotateCcw, Trash2, Users } from 'lucide-react';
import { getInitials } from '../utils/validation';

function SortIndicator({ columnKey, sortConfig }) {
  if (sortConfig.key !== columnKey) {
    return <ArrowUpDown size={14} className="sort-icon sort-icon--idle" aria-hidden="true" />;
  }
  return sortConfig.direction === 'asc' ? (
    <ArrowUp size={14} className="sort-icon sort-icon--active" aria-hidden="true" />
  ) : (
    <ArrowDown size={14} className="sort-icon sort-icon--active" aria-hidden="true" />
  );
}

function getAriaSort(columnKey, sortConfig) {
  if (sortConfig.key !== columnKey) return 'none';
  return sortConfig.direction === 'asc' ? 'ascending' : 'descending';
}

export function StudentTable({
  students,
  totalCount,
  sortConfig,
  onSort,
  onView,
  onEdit,
  onDelete,
  editingId,
  onClearFilters,
  onRestoreDemo,
}) {
  if (totalCount === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state__icon" aria-hidden="true">
          <Users size={28} />
        </div>
        <h3>No students registered yet</h3>
        <p>
          Use the registration form to add your first student, or load sample student
          records to explore the directory.
        </p>
        <button type="button" className="btn btn--secondary" onClick={onRestoreDemo}>
          <RotateCcw size={16} aria-hidden="true" />
          <span>Load Sample Students</span>
        </button>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state__icon" aria-hidden="true">
          <Users size={28} />
        </div>
        <h3>No matching students found</h3>
        <p>Try adjusting your search query, course selection, or status filter.</p>
        <button type="button" className="btn btn--secondary" onClick={onClearFilters}>
          <RotateCcw size={16} aria-hidden="true" />
          <span>Reset Search &amp; Filters</span>
        </button>
      </div>
    );
  }

  return (
    <div
      tabIndex={0}
      role="region"
      aria-labelledby="students-table-caption"
      className="table-wrapper"
    >
      <table className="student-table">
        <caption id="students-table-caption" className="visually-hidden">
          Registered student directory
        </caption>
        <thead>
          <tr>
            <th scope="col" aria-sort={getAriaSort('fullName', sortConfig)}>
              <button
                type="button"
                className="sort-btn"
                onClick={() => onSort('fullName')}
              >
                <span>Student</span>
                <SortIndicator columnKey="fullName" sortConfig={sortConfig} />
              </button>
            </th>
            <th scope="col" aria-sort={getAriaSort('studentId', sortConfig)}>
              <button
                type="button"
                className="sort-btn"
                onClick={() => onSort('studentId')}
              >
                <span>Student ID</span>
                <SortIndicator columnKey="studentId" sortConfig={sortConfig} />
              </button>
            </th>
            <th scope="col" aria-sort={getAriaSort('course', sortConfig)}>
              <button
                type="button"
                className="sort-btn"
                onClick={() => onSort('course')}
              >
                <span>Course &amp; Year</span>
                <SortIndicator columnKey="course" sortConfig={sortConfig} />
              </button>
            </th>
            <th scope="col">Contact</th>
            <th scope="col" aria-sort={getAriaSort('gpa', sortConfig)}>
              <button
                type="button"
                className="sort-btn"
                onClick={() => onSort('gpa')}
              >
                <span>GPA</span>
                <SortIndicator columnKey="gpa" sortConfig={sortConfig} />
              </button>
            </th>
            <th scope="col" aria-sort={getAriaSort('status', sortConfig)}>
              <button
                type="button"
                className="sort-btn"
                onClick={() => onSort('status')}
              >
                <span>Status</span>
                <SortIndicator columnKey="status" sortConfig={sortConfig} />
              </button>
            </th>
            <th scope="col" className="th-actions">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => {
            const isBeingEdited = student.id === editingId;
            return (
              <tr
                key={student.id}
                className={isBeingEdited ? 'is-editing-row' : undefined}
              >
                <th scope="row" className="student-cell">
                  <div className="student-identity">
                    <span className="avatar" aria-hidden="true">
                      {getInitials(student.fullName)}
                    </span>
                    <div className="student-identity__meta">
                      <span className="student-identity__name">{student.fullName}</span>
                      <span className="student-identity__sub">{student.email}</span>
                    </div>
                  </div>
                </th>
                <td data-label="Student ID" className="mono-cell">
                  <span className="id-chip">{student.studentId}</span>
                </td>
                <td data-label="Course & Year">
                  <div className="course-cell">
                    <span className="course-cell__name">{student.course}</span>
                    <span className="course-cell__year">{student.year}</span>
                  </div>
                </td>
                <td data-label="Contact" className="contact-cell">
                  <span>{student.phone}</span>
                </td>
                <td data-label="GPA" className="mono-cell">
                  <strong>{student.gpa}</strong>
                </td>
                <td data-label="Status">
                  <span
                    className={`status-badge status-badge--${student.status.toLowerCase()}`}
                  >
                    {student.status}
                  </span>
                </td>
                <td data-label="Actions" className="actions-cell">
                  <div className="row-actions">
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => onView(student)}
                      aria-label={`View details for ${student.fullName}`}
                      title="View details"
                    >
                      <Eye size={16} aria-hidden="true" />
                      <span className="row-actions__label">View</span>
                    </button>
                    <button
                      type="button"
                      className="icon-btn icon-btn--edit"
                      onClick={() => onEdit(student)}
                      aria-label={`Edit ${student.fullName}`}
                      title="Edit student"
                    >
                      <Pencil size={16} aria-hidden="true" />
                      <span className="row-actions__label">Edit</span>
                    </button>
                    <button
                      type="button"
                      className="icon-btn icon-btn--delete"
                      onClick={() => onDelete(student)}
                      aria-label={`Delete ${student.fullName}`}
                      title="Delete student"
                    >
                      <Trash2 size={16} aria-hidden="true" />
                      <span className="row-actions__label">Delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
