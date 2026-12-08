import { COURSES, STATUS_OPTIONS, YEAR_OPTIONS } from '../data/initialStudents';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const STUDENT_ID_REGEX = /^[A-Za-z0-9][A-Za-z0-9-]{2,18}[A-Za-z0-9]$/;
const NAME_REGEX = /^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]{1,79}$/u;
const PHONE_ALLOWED_REGEX = /^\+?[\d\s().-]+$/;
const GPA_REGEX = /^\d(\.\d{1,2})?$/;

export function validateField(name, rawValue, context = {}) {
  const value = typeof rawValue === 'string' ? rawValue.trim() : '';
  const { existingStudents = [], editingId = null } = context;

  switch (name) {
    case 'fullName': {
      if (!value) return 'Full name is required.';
      if (value.length < 2) return 'Enter at least 2 characters for the student name.';
      if (value.length > 80) return 'Full name must be 80 characters or fewer.';
      if (!NAME_REGEX.test(value)) {
        return 'Use letters, spaces, hyphens, periods, or apostrophes only.';
      }
      return '';
    }

    case 'studentId': {
      if (!value) return 'Student ID is required.';
      if (!STUDENT_ID_REGEX.test(value)) {
        return 'Use 4–20 letters, numbers, or hyphens (e.g., STU-2026-007).';
      }
      const duplicate = existingStudents.some(
        (student) =>
          student.id !== editingId &&
          student.studentId.toLowerCase() === value.toLowerCase()
      );
      if (duplicate) {
        return 'This Student ID is already assigned to another student.';
      }
      return '';
    }

    case 'email': {
      if (!value) return 'Email address is required.';
      if (!EMAIL_REGEX.test(value)) {
        return 'Enter an email address in the format name@domain.com.';
      }
      const duplicate = existingStudents.some(
        (student) =>
          student.id !== editingId &&
          student.email.toLowerCase() === value.toLowerCase()
      );
      if (duplicate) {
        return 'This email address is already registered.';
      }
      return '';
    }

    case 'phone': {
      if (!value) return 'Phone number is required.';
      if (!PHONE_ALLOWED_REGEX.test(value)) {
        return 'Enter digits only, optionally with +, spaces, hyphens, or parentheses.';
      }
      const digitsOnly = value.replace(/\D/g, '');
      if (digitsOnly.length < 10 || digitsOnly.length > 15) {
        return 'Phone number must contain between 10 and 15 digits.';
      }
      return '';
    }

    case 'course': {
      if (!value) return 'Select a course or academic program.';
      if (!COURSES.includes(value)) return 'Select a valid course from the list.';
      return '';
    }

    case 'year': {
      if (!value || !YEAR_OPTIONS.includes(value)) {
        return 'Select the student’s current academic year.';
      }
      return '';
    }

    case 'status': {
      if (!value || !STATUS_OPTIONS.includes(value)) {
        return 'Select an enrollment status.';
      }
      return '';
    }

    case 'gpa': {
      if (!value) return 'GPA is required.';
      if (!GPA_REGEX.test(value)) {
        return 'Enter a GPA between 0.00 and 4.00 (up to 2 decimal places).';
      }
      const numeric = Number.parseFloat(value);
      if (Number.isNaN(numeric) || numeric < 0 || numeric > 4) {
        return 'GPA must be between 0.00 and 4.00.';
      }
      return '';
    }

    case 'address': {
      if (!value) return 'Residential address is required.';
      if (value.length < 5) return 'Enter a complete address (at least 5 characters).';
      if (value.length > 250) return 'Address must be 250 characters or fewer.';
      return '';
    }

    default:
      return '';
  }
}

export function validateStudentForm(values, context = {}) {
  const errors = {};
  const fieldNames = [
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

  for (const field of fieldNames) {
    const error = validateField(field, values[field], context);
    if (error) {
      errors[field] = error;
    }
  }

  return errors;
}

export function normalizeStudentData(values) {
  const numericGpa = Number.parseFloat(values.gpa.trim());
  return {
    fullName: values.fullName.trim().replace(/\s+/g, ' '),
    studentId: values.studentId.trim().toUpperCase(),
    email: values.email.trim().toLowerCase(),
    phone: values.phone.trim().replace(/\s+/g, ' '),
    course: values.course.trim(),
    year: values.year.trim(),
    status: values.status.trim(),
    gpa: numericGpa.toFixed(2),
    address: values.address.trim().replace(/\s+/g, ' '),
  };
}

export function getInitials(fullName = '') {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
