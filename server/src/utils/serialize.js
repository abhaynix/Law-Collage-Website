// API responses keep the identifier shape the client already uses: every record exposes both `id`
// and `_id` (the identifier name used before the Postgres move), so no client change is needed.
const serializeRow = (row) => (row ? { ...row, id: row.id, _id: row.id } : row);
const serializeRows = (rows) => rows.map(serializeRow);

module.exports = { serializeRow, serializeRows };
