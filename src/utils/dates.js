// Today's date as "YYYY-MM-DD", the format <input type="date"> uses
export function todayISO() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Turn "YYYY-MM-DD" into a Date at local midnight
export function parseDate(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}

// Show a date as DD/MM/YYYY
export function formatDate(date) {
  if (!date) return "-";
  const d = typeof date === "string" ? parseDate(date) : date;
  return d.toLocaleDateString("en-GB");
}