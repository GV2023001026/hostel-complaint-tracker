export const CATEGORIES = ['Electrical', 'Plumbing', 'Internet', 'Cleaning', 'Other'];
export const STATUSES = ['Open', 'In Progress', 'Resolved'];

// Field rules: [minimum length, maximum length]
const TEXT_RULES = { title: [3, 100], room: [1, 20], description: [10, 500] };

export function validateComplaint(body = {}) {
  const errors = [];
  const data = {};

  for (const [field, [min, max]] of Object.entries(TEXT_RULES)) {
    const value = typeof body[field] === 'string' ? body[field].trim() : '';
    if (value.length < min || value.length > max) {
      errors.push(`${field} must be ${min}-${max} characters`);
    }
    data[field] = value;
  }

  if (!CATEGORIES.includes(body.category)) {
    errors.push(`category must be one of: ${CATEGORIES.join(', ')}`);
  }
  data.category = body.category;

  // Only the fields above are returned, so a client cannot set status on create.
  return { errors, data };
}

// A complaint can only move one step forward.
export function canChangeStatus(from, to) {
  return STATUSES.indexOf(to) === STATUSES.indexOf(from) + 1;
}
