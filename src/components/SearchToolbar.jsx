import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { COURSES, STATUS_OPTIONS } from '../data/initialStudents';

export function SearchToolbar({
  searchQuery,
  onSearchChange,
  courseFilter,
  onCourseFilterChange,
  statusFilter,
  onStatusFilterChange,
  totalCount,
  filteredCount,
  onClearFilters,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== '' || courseFilter !== 'ALL' || statusFilter !== 'ALL';

  return (
    <search className="toolbar" aria-label="Search and filter students">
      <div className="toolbar__row">
        <div className="toolbar__search-field">
          <label htmlFor="student-search" className="visually-hidden">
            Search students by name, ID, email, phone, or course
          </label>
          <span className="toolbar__search-icon" aria-hidden="true">
            <Search size={18} />
          </span>
          <input
            id="student-search"
            name="q"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by name, Student ID, email, phone, or course..."
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="search"
          />
          {searchQuery && (
            <button
              type="button"
              className="toolbar__clear-input"
              onClick={() => onSearchChange('')}
              aria-label="Clear search text"
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="toolbar__filters">
          <div className="toolbar__filter-group">
            <label htmlFor="course-filter" className="toolbar__filter-label">
              <SlidersHorizontal size={14} aria-hidden="true" />
              <span>Course</span>
            </label>
            <select
              id="course-filter"
              value={courseFilter}
              onChange={(e) => onCourseFilterChange(e.target.value)}
            >
              <option value="ALL">All courses</option>
              {COURSES.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
          </div>

          <div className="toolbar__filter-group">
            <label htmlFor="status-filter" className="toolbar__filter-label">
              <span>Status</span>
            </label>
            <select
              id="status-filter"
              value={statusFilter}
              onChange={(e) => onStatusFilterChange(e.target.value)}
            >
              <option value="ALL">All statuses</option>
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="toolbar__meta">
        <p className="toolbar__count" aria-live="polite">
          Showing <strong>{filteredCount}</strong> of <strong>{totalCount}</strong>{' '}
          {totalCount === 1 ? 'student' : 'students'}
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={onClearFilters}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Reset filters</span>
          </button>
        )}
      </div>
    </search>
  );
}
