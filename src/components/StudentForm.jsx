import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Sparkles, UserPlus, UserRoundPen, X } from 'lucide-react';
import {
  COURSES,
  EMPTY_FORM_VALUES,
  STATUS_OPTIONS,
  YEAR_OPTIONS,
} from '../data/initialStudents';
import { validateField, validateStudentForm } from '../utils/validation';

function buildNextStudentId(existingStudents) {
  const year = new Date().getFullYear();
  let maxSeq = 0;

  for (const student of existingStudents) {
    const match = student.studentId.match(/(\d+)$/);
    if (match) {
      const parsed = Number.parseInt(match[1], 10);
      if (!Number.isNaN(parsed) && parsed > maxSeq) {
        maxSeq = parsed;
      }
    }
  }

  return `STU-${year}-${String(maxSeq + 1).padStart(3, '0')}`;
}

export function StudentForm({
  editingStudent,
  existingStudents,
  onSave,
  onCancelEdit,
  focusTrigger,
}) {
  const headingId = useId();
  const fullNameRef = useRef(null);
  const fieldRefs = useRef({});

  const [values, setValues] = useState(EMPTY_FORM_VALUES);
  const [touched, setTouched] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const isEditing = Boolean(editingStudent);

  useEffect(() => {
    if (editingStudent) {
      setValues({
        fullName: editingStudent.fullName,
        studentId: editingStudent.studentId,
        email: editingStudent.email,
        phone: editingStudent.phone,
        course: editingStudent.course,
        year: editingStudent.year,
        status: editingStudent.status,
        gpa: editingStudent.gpa,
        address: editingStudent.address,
      });
    } else {
      setValues(EMPTY_FORM_VALUES);
    }
    setTouched({});
    setHasSubmitted(false);
  }, [editingStudent]);

  useEffect(() => {
    if (focusTrigger > 0) {
      fullNameRef.current?.focus();
    }
  }, [focusTrigger]);

  const validationContext = useMemo(
    () => ({
      existingStudents,
      editingId: editingStudent?.id ?? null,
    }),
    [existingStudents, editingStudent]
  );

  const errors = useMemo(
    () => validateStudentForm(values, validationContext),
    [values, validationContext]
  );

  const isFieldInvalid = (name) => Boolean((touched[name] || hasSubmitted) && errors[name]);
  const isFieldValid = (name) =>
    Boolean((touched[name] || hasSubmitted) && !errors[name] && String(values[name]).trim() !== '');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleChoiceChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleGenerateId = () => {
    const generated = buildNextStudentId(existingStudents);
    setValues((prev) => ({ ...prev, studentId: generated }));
    setTouched((prev) => ({ ...prev, studentId: true }));
  };

  const handleReset = () => {
    if (isEditing) {
      onCancelEdit();
    } else {
      setValues(EMPTY_FORM_VALUES);
      setTouched({});
      setHasSubmitted(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setHasSubmitted(true);

    const orderedFields = [
      'fullName',
      'studentId',
      'email',
      'phone',
      'course',
      'year',
      'status',
      'gpa',
      'address',
    ];

    const firstInvalidField = orderedFields.find((field) =>
      Boolean(validateField(field, values[field], validationContext))
    );

    if (firstInvalidField) {
      const target = fieldRefs.current[firstInvalidField];
      target?.focus();
      return;
    }

    onSave(values);
    if (!isEditing) {
      setValues(EMPTY_FORM_VALUES);
      setTouched({});
      setHasSubmitted(false);
    }
  };

  const registerRef = (name) => (node) => {
    fieldRefs.current[name] = node;
    if (name === 'fullName') {
      fullNameRef.current = node;
    }
  };

  const buildDescribedBy = (fieldName, hintId) => {
    const ids = [];
    if (hintId) ids.push(hintId);
    if (isFieldInvalid(fieldName)) ids.push(`${fieldName}-error`);
    return ids.length > 0 ? ids.join(' ') : undefined;
  };

  return (
    <section className="panel form-panel" aria-labelledby={headingId}>
      <div className="panel__header">
        <div className="panel__title-group">
          <span className={`panel__badge ${isEditing ? 'panel__badge--edit' : ''}`} aria-hidden="true">
            {isEditing ? <UserRoundPen size={18} /> : <UserPlus size={18} />}
          </span>
          <div>
            <h2 id={headingId} className="panel__title">
              {isEditing ? 'Edit Student Record' : 'Register New Student'}
            </h2>
            <p className="panel__subtitle">
              {isEditing
                ? `Updating profile for ${editingStudent.fullName}`
                : 'Complete all required fields to enroll a student.'}
            </p>
          </div>
        </div>

        {isEditing && (
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={onCancelEdit}
          >
            <X size={15} aria-hidden="true" />
            <span>Cancel</span>
          </button>
        )}
      </div>

      <form
        className="student-form"
        aria-labelledby={headingId}
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="form-group">
          <label htmlFor="fullName" className="form-label">
            Full Name <span className="required-mark" aria-hidden="true">*</span>
          </label>
          <span id="fullName-hint" className="field-hint">
            Enter student’s legal full name (2–80 characters).
          </span>
          <input
            ref={registerRef('fullName')}
            id="fullName"
            name="fullName"
            type="text"
            value={values.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            minLength={2}
            maxLength={80}
            autoComplete="name"
            enterKeyHint="next"
            aria-invalid={isFieldInvalid('fullName') ? 'true' : 'false'}
            aria-describedby={buildDescribedBy('fullName', 'fullName-hint')}
            className={
              isFieldInvalid('fullName')
                ? 'is-invalid'
                : isFieldValid('fullName')
                  ? 'is-valid'
                  : ''
            }
          />
          {isFieldInvalid('fullName') && (
            <p id="fullName-error" className="error-msg">
              <AlertCircle size={15} aria-label="Error" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div className="form-row">
          <div className="form-group">
            <div className="form-label-row">
              <label htmlFor="studentId" className="form-label">
                Student ID <span className="required-mark" aria-hidden="true">*</span>
              </label>
              {!isEditing && (
                <button
                  type="button"
                  className="inline-action"
                  onClick={handleGenerateId}
                >
                  <Sparkles size={13} aria-hidden="true" />
                  <span>Auto-generate</span>
                </button>
              )}
            </div>
            <span id="studentId-hint" className="field-hint">
              Format: STU-2026-007 (unique)
            </span>
            <input
              ref={registerRef('studentId')}
              id="studentId"
              name="studentId"
              type="text"
              value={values.studentId}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              maxLength={20}
              autoCorrect="off"
              autoCapitalize="characters"
              spellCheck={false}
              enterKeyHint="next"
              aria-invalid={isFieldInvalid('studentId') ? 'true' : 'false'}
              aria-describedby={buildDescribedBy('studentId', 'studentId-hint')}
              className={
                isFieldInvalid('studentId')
                  ? 'is-invalid'
                  : isFieldValid('studentId')
                    ? 'is-valid'
                    : ''
              }
            />
            {isFieldInvalid('studentId') && (
              <p id="studentId-error" className="error-msg">
                <AlertCircle size={15} aria-label="Error" />
                <span>{errors.studentId}</span>
              </p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="gpa" className="form-label">
              GPA (0.00 – 4.00) <span className="required-mark" aria-hidden="true">*</span>
            </label>
            <span id="gpa-hint" className="field-hint">
              Up to 2 decimal places (e.g. 3.75)
            </span>
            <input
              ref={registerRef('gpa')}
              id="gpa"
              name="gpa"
              type="text"
              inputMode="decimal"
              value={values.gpa}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              maxLength={4}
              enterKeyHint="next"
              aria-invalid={isFieldInvalid('gpa') ? 'true' : 'false'}
              aria-describedby={buildDescribedBy('gpa', 'gpa-hint')}
              className={
                isFieldInvalid('gpa')
                  ? 'is-invalid'
                  : isFieldValid('gpa')
                    ? 'is-valid'
                    : ''
              }
            />
            {isFieldInvalid('gpa') && (
              <p id="gpa-error" className="error-msg">
                <AlertCircle size={15} aria-label="Error" />
                <span>{errors.gpa}</span>
              </p>
            )}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email Address <span className="required-mark" aria-hidden="true">*</span>
          </label>
          <span id="email-hint" className="field-hint">
            Format: student@university.edu
          </span>
          <input
            ref={registerRef('email')}
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            aria-invalid={isFieldInvalid('email') ? 'true' : 'false'}
            aria-describedby={buildDescribedBy('email', 'email-hint')}
            className={
              isFieldInvalid('email')
                ? 'is-invalid'
                : isFieldValid('email')
                  ? 'is-valid'
                  : ''
            }
          />
          {isFieldInvalid('email') && (
            <p id="email-error" className="error-msg">
              <AlertCircle size={15} aria-label="Error" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="phone" className="form-label">
              Phone Number <span className="required-mark" aria-hidden="true">*</span>
            </label>
            <span id="phone-hint" className="field-hint">
              10–15 digits (e.g. +91 98765 43210)
            </span>
            <input
              ref={registerRef('phone')}
              id="phone"
              name="phone"
              type="tel"
              inputMode="tel"
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              autoComplete="tel"
              enterKeyHint="next"
              aria-invalid={isFieldInvalid('phone') ? 'true' : 'false'}
              aria-describedby={buildDescribedBy('phone', 'phone-hint')}
              className={
                isFieldInvalid('phone')
                  ? 'is-invalid'
                  : isFieldValid('phone')
                    ? 'is-valid'
                    : ''
              }
            />
            {isFieldInvalid('phone') && (
              <p id="phone-error" className="error-msg">
                <AlertCircle size={15} aria-label="Error" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="course" className="form-label">
              Course / Program <span className="required-mark" aria-hidden="true">*</span>
            </label>
            <span id="course-hint" className="field-hint">
              Primary degree department
            </span>
            <select
              ref={registerRef('course')}
              id="course"
              name="course"
              value={values.course}
              onChange={handleChoiceChange}
              onBlur={handleBlur}
              required
              aria-invalid={isFieldInvalid('course') ? 'true' : 'false'}
              aria-describedby={buildDescribedBy('course', 'course-hint')}
              className={
                isFieldInvalid('course')
                  ? 'is-invalid'
                  : isFieldValid('course')
                    ? 'is-valid'
                    : ''
              }
            >
              <option value="">Select a course...</option>
              {COURSES.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
            {isFieldInvalid('course') && (
              <p id="course-error" className="error-msg">
                <AlertCircle size={15} aria-label="Error" />
                <span>{errors.course}</span>
              </p>
            )}
          </div>
        </div>

        <fieldset className="form-fieldset">
          <legend className="form-label">
            Academic Year <span className="required-mark" aria-hidden="true">*</span>
          </legend>
          <div className="radio-pill-grid">
            {YEAR_OPTIONS.map((yearOption, idx) => {
              const optionId = `year-${idx}`;
              return (
                <div key={yearOption} className="radio-pill">
                  <input
                    ref={idx === 0 ? registerRef('year') : undefined}
                    id={optionId}
                    type="radio"
                    name="year"
                    value={yearOption}
                    checked={values.year === yearOption}
                    onChange={handleChoiceChange}
                    required
                  />
                  <label htmlFor={optionId}>{yearOption}</label>
                </div>
              );
            })}
          </div>
          {isFieldInvalid('year') && (
            <p id="year-error" className="error-msg">
              <AlertCircle size={15} aria-label="Error" />
              <span>{errors.year}</span>
            </p>
          )}
        </fieldset>

        <fieldset className="form-fieldset">
          <legend className="form-label">
            Enrollment Status <span className="required-mark" aria-hidden="true">*</span>
          </legend>
          <div className="radio-pill-grid radio-pill-grid--3">
            {STATUS_OPTIONS.map((statusOption, idx) => {
              const optionId = `status-${idx}`;
              return (
                <div key={statusOption} className="radio-pill">
                  <input
                    ref={idx === 0 ? registerRef('status') : undefined}
                    id={optionId}
                    type="radio"
                    name="status"
                    value={statusOption}
                    checked={values.status === statusOption}
                    onChange={handleChoiceChange}
                    required
                  />
                  <label htmlFor={optionId}>{statusOption}</label>
                </div>
              );
            })}
          </div>
          {isFieldInvalid('status') && (
            <p id="status-error" className="error-msg">
              <AlertCircle size={15} aria-label="Error" />
              <span>{errors.status}</span>
            </p>
          )}
        </fieldset>

        <div className="form-group">
          <label htmlFor="address" className="form-label">
            Residential Address <span className="required-mark" aria-hidden="true">*</span>
          </label>
          <span id="address-hint" className="field-hint">
            Street, city, and postal code (5–250 characters).
          </span>
          <textarea
            ref={registerRef('address')}
            id="address"
            name="address"
            rows={3}
            value={values.address}
            onChange={handleChange}
            onBlur={handleBlur}
            required
            minLength={5}
            maxLength={250}
            autoComplete="street-address"
            enterKeyHint="done"
            aria-invalid={isFieldInvalid('address') ? 'true' : 'false'}
            aria-describedby={buildDescribedBy('address', 'address-hint')}
            className={
              isFieldInvalid('address')
                ? 'is-invalid'
                : isFieldValid('address')
                  ? 'is-valid'
                  : ''
            }
          />
          {isFieldInvalid('address') && (
            <p id="address-error" className="error-msg">
              <AlertCircle size={15} aria-label="Error" />
              <span>{errors.address}</span>
            </p>
          )}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn--primary">
            <CheckCircle2 size={18} aria-hidden="true" />
            <span>{isEditing ? 'Save Changes' : 'Register Student'}</span>
          </button>
          <button type="button" className="btn btn--secondary" onClick={handleReset}>
            {isEditing ? 'Discard Edit' : 'Clear Form'}
          </button>
        </div>
      </form>
    </section>
  );
}
