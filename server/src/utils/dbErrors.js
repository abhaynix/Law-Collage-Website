// drizzle-orm >= 0.44 wraps driver errors in DrizzleQueryError and keeps the original pg error in `cause`.
const getPgErrorCode = (error) => {
  for (let current = error, depth = 0; current && depth < 5; current = current.cause, depth += 1) {
    if (typeof current.code === 'string' && /^[0-9A-Z]{5}$/.test(current.code)) return current.code;
  }
  return null;
};

const isUniqueViolation = (error) => getPgErrorCode(error) === '23505';

module.exports = { getPgErrorCode, isUniqueViolation };
