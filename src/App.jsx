import { useEffect, useMemo, useRef, useState } from 'react';
import { GraduationCap, UserPlus } from 'lucide-react';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import { HeaderStats } from './components/HeaderStats';
import { SearchToolbar } from './components/SearchToolbar';
import { StudentDetailModal } from './components/StudentDetailModal';
import { StudentForm } from './components/StudentForm';
import { StudentTable } from './components/StudentTable';
import { Toast } from './components/Toast';
import { INITIAL_STUDENTS } from './data/initialStudents';
import { normalizeStudentData } from './utils/validation';

const STORAGE_KEY = 'campusreg_students_v1';

function loadInitialStudents() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STUDENTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_STUDENTS;
  } catch {
    return INITIAL_STUDENTS;
  }
}

function createRecordId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `stu-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

export function App() {
  const [students, setStudents] = useState(loadInitialStudents);
  const [editingStudent, setEditingStudent] = useState(null);
  const [viewingStudent, setViewingStudent] = useState(null);
  const [deletingStudent, setDeletingStudent] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [courseFilter, setCourseFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [sortConfig, setSortConfig] = useState({ key: 'fullName', direction: 'asc' });

  const [toast, setToast] = useState(null);
  const [focusTrigger, setFocusTrigger] = useState(0);

  const formColumnRef = useRef(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts.
    }
  }, [students]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message, tone = 'success') => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ message, tone });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const focusFormSection = () => {
    formColumnRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setFocusTrigger((count) => count + 1);
  };

  const handleSaveStudent = (rawValues) => {
    const normalized = normalizeStudentData(rawValues);
    const now = new Date().toISOString();

    if (editingStudent) {
      setStudents((prev) =>
        prev.map((student) =>
          student.id === editingStudent.id
            ? { ...student, ...normalized, updatedAt: now }
            : student
        )
      );
      setEditingStudent(null);
      showToast(`Updated profile for ${normalized.fullName}.`);
      return;
    }

    const newStudent = {
      id: createRecordId(),
      ...normalized,
      createdAt: now,
      updatedAt: now,
    };

    setStudents((prev) => [newStudent, ...prev]);
    showToast(`Registered ${normalized.fullName} (${normalized.studentId}).`);
  };

  const handleStartEdit = (student) => {
    setEditingStudent(student);
    focusFormSection();
  };

  const handleCancelEdit = () => {
    setEditingStudent(null);
    showToast('Edit cancelled.', 'info');
  };

  const handleConfirmDelete = (studentId) => {
    const target = students.find((s) => s.id === studentId);
    setStudents((prev) => prev.filter((s) => s.id !== studentId));
    setDeletingStudent(null);

    if (editingStudent?.id === studentId) {
      setEditingStudent(null);
    }
    if (viewingStudent?.id === studentId) {
      setViewingStudent(null);
    }
    if (target) {
      showToast(`Removed ${target.fullName} from directory.`, 'info');
    }
  };

  const handleSort = (columnKey) => {
    setSortConfig((prev) => {
      if (prev.key === columnKey) {
        return {
          key: columnKey,
          direction: prev.direction === 'asc' ? 'desc' : 'asc',
        };
      }
      return { key: columnKey, direction: 'asc' };
    });
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setCourseFilter('ALL');
    setStatusFilter('ALL');
  };

  const handleRestoreDemo = () => {
    setStudents(INITIAL_STUDENTS);
    handleClearFilters();
    showToast('Loaded sample student directory.', 'info');
  };

  const filteredAndSortedStudents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = students.filter((student) => {
      const matchesCourse =
        courseFilter === 'ALL' || student.course === courseFilter;
      const matchesStatus =
        statusFilter === 'ALL' || student.status === statusFilter;

      if (!matchesCourse || !matchesStatus) return false;
      if (!query) return true;

      return (
        student.fullName.toLowerCase().includes(query) ||
        student.studentId.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.phone.toLowerCase().includes(query) ||
        student.course.toLowerCase().includes(query) ||
        student.year.toLowerCase().includes(query)
      );
    });

    const sorted = [...filtered].sort((a, b) => {
      const { key, direction } = sortConfig;
      const multiplier = direction === 'asc' ? 1 : -1;

      if (key === 'gpa') {
        return (Number.parseFloat(a.gpa) - Number.parseFloat(b.gpa)) * multiplier;
      }

      return (
        String(a[key]).localeCompare(String(b[key]), undefined, {
          numeric: true,
          sensitivity: 'base',
        }) * multiplier
      );
    });

    return sorted;
  }, [students, searchQuery, courseFilter, statusFilter, sortConfig]);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="app-header">
        <div className="app-header__inner">
          <div className="brand">
            <span className="brand__mark" aria-hidden="true">
              <GraduationCap size={24} strokeWidth={2.2} />
            </span>
            <div>
              <h1 className="brand__title">CampusReg</h1>
              <p className="brand__tagline">
                Student Registration &amp; Academic Directory
              </p>
            </div>
          </div>

          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              setEditingStudent(null);
              focusFormSection();
            }}
          >
            <UserPlus size={18} aria-hidden="true" />
            <span>New Registration</span>
          </button>
        </div>
      </header>

      <main id="main-content" className="app-main">
        <HeaderStats students={students} />

        <div className="workspace-grid">
          <div ref={formColumnRef} className="workspace-grid__form">
            <StudentForm
              editingStudent={editingStudent}
              existingStudents={students}
              onSave={handleSaveStudent}
              onCancelEdit={handleCancelEdit}
              focusTrigger={focusTrigger}
            />
          </div>

          <section
            className="panel directory-panel"
            aria-labelledby="directory-heading"
          >
            <div className="panel__header">
              <div>
                <h2 id="directory-heading" className="panel__title">
                  Student Directory
                </h2>
                <p className="panel__subtitle">
                  Search, sort, inspect, edit, or remove enrolled student records.
                </p>
              </div>
            </div>

            <SearchToolbar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              courseFilter={courseFilter}
              onCourseFilterChange={setCourseFilter}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              totalCount={students.length}
              filteredCount={filteredAndSortedStudents.length}
              onClearFilters={handleClearFilters}
            />

            <StudentTable
              students={filteredAndSortedStudents}
              totalCount={students.length}
              sortConfig={sortConfig}
              onSort={handleSort}
              onView={setViewingStudent}
              onEdit={handleStartEdit}
              onDelete={setDeletingStudent}
              editingId={editingStudent?.id ?? null}
              onClearFilters={handleClearFilters}
              onRestoreDemo={handleRestoreDemo}
            />
          </section>
        </div>
      </main>

      <StudentDetailModal
        student={viewingStudent}
        onClose={() => setViewingStudent(null)}
        onEdit={handleStartEdit}
      />

      <DeleteConfirmModal
        student={deletingStudent}
        onCancel={() => setDeletingStudent(null)}
        onConfirm={handleConfirmDelete}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

export default App;
