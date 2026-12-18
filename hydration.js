// Pure hydration helpers shared by the Electron main process and automated tests.
function dateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function validateWaterAmount(amountMl) {
  const amount = Number(amountMl);
  if (!Number.isInteger(amount) || amount < 1 || amount > 2000) {
    throw new Error("Water amount must be a whole number between 1 and 2000 ml.");
  }
  return amount;
}

function validateDailyGoal(goalMl) {
  const goal = Number(goalMl);
  if (!Number.isInteger(goal) || goal < 250 || goal > 10000) {
    throw new Error("Daily goal must be between 250 and 10000 ml.");
  }
  return goal;
}

function safeEntries(entries) {
  return Array.isArray(entries) ? entries.filter(entry =>
    entry && Number.isInteger(Number(entry.amountMl)) && Number(entry.amountMl) > 0 &&
    typeof entry.timestamp === "string" && !Number.isNaN(Date.parse(entry.timestamp))
  ) : [];
}

function summarizeDay(entries) {
  const valid = safeEntries(entries);
  return {
    totalMl: valid.reduce((sum, item) => sum + Number(item.amountMl), 0),
    entries: valid.length
  };
}

function toCsv(history) {
  const rows = ["date,timestamp,amount_ml"];
  Object.keys(history || {}).sort().forEach(day => {
    safeEntries(history[day]).forEach(entry => {
      const timestamp = `"${entry.timestamp.replace(/"/g, '""')}"`;
      rows.push(`${day},${timestamp},${Number(entry.amountMl)}`);
    });
  });
  return `${rows.join("\r\n")}\r\n`;
}

module.exports = { dateKey, validateWaterAmount, validateDailyGoal, safeEntries, summarizeDay, toCsv };
