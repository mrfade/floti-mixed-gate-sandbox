// Builds a shipping-box label: "name - YYYY-MM-DD" (local calendar date).
function formatLabel(name, date) {
  const d = date instanceof Date ? date : new Date(date);
  const pad = (n) => String(n).padStart(2, '0');
  const day = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  return `${name} - ${day}`;
}

module.exports = { formatLabel };
