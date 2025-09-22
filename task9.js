const today = new Date();

// Format DD-MM-YYYY
const formatDate = (date) =>
  `${date.getDate().toString().padStart(2, '0')}-${(date.getMonth()+1).toString().padStart(2, '0')}-${date.getFullYear()}`;

console.log("Today:", formatDate(today));

// Add 7 days
const plus7 = new Date(today);
plus7.setDate(today.getDate() + 7);
console.log("After 7 days:", formatDate(plus7));

// Subtract 5 days
const minus5 = new Date(today);
minus5.setDate(today.getDate() - 5);
console.log("5 days ago:", formatDate(minus5));

// Previous and next month
const prevMonth = new Date(today);
prevMonth.setMonth(today.getMonth() - 1);
console.log("Previous month:", formatDate(prevMonth));

const nextMonth = new Date(today);
nextMonth.setMonth(today.getMonth() + 1);
console.log("Next month:", formatDate(nextMonth));

// Timestamp
console.log("Timestamp:", today.toISOString());