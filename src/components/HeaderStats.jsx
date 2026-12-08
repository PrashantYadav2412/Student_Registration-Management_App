import { Award, BookOpen, GraduationCap, Users } from 'lucide-react';

export function HeaderStats({ students }) {
  const totalStudents = students.length;
  const activeCount = students.filter((s) => s.status === 'Active').length;
  const uniqueCourses = new Set(students.map((s) => s.course)).size;

  const avgGpa =
    totalStudents > 0
      ? (
          students.reduce((sum, student) => sum + Number.parseFloat(student.gpa || 0), 0) /
          totalStudents
        ).toFixed(2)
      : '0.00';

  const stats = [
    {
      label: 'Total Students',
      value: totalStudents,
      icon: Users,
      tone: 'indigo',
    },
    {
      label: 'Active Enrolled',
      value: activeCount,
      icon: GraduationCap,
      tone: 'emerald',
    },
    {
      label: 'Courses Active',
      value: uniqueCourses,
      icon: BookOpen,
      tone: 'sky',
    },
    {
      label: 'Average GPA',
      value: avgGpa,
      icon: Award,
      tone: 'amber',
    },
  ];

  return (
    <section className="stats-grid" aria-label="Enrollment summary">
      {stats.map(({ label, value, icon: Icon, tone }) => (
        <article key={label} className={`stat-card stat-card--${tone}`}>
          <div className="stat-card__icon" aria-hidden="true">
            <Icon size={20} strokeWidth={2} />
          </div>
          <div className="stat-card__body">
            <p className="stat-card__label">{label}</p>
            <p className="stat-card__value">{value}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
