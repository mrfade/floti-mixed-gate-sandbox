// Formats a box label as "name - YYYY-MM-DD".
// `date` is a Date (local calendar day) or a string that already starts with YYYY-MM-DD.
function formatLabel(name, date) {
  let day;
  if (date instanceof Date) {
    const pad = (n) => String(n).padStart(2, '0');
    day = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  } else {
    day = String(date).slice(0, 10);
  }
  return `${name} - ${day}`;
}

module.exports = { formatLabel };
