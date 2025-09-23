const today = new Date();

const formatDate = (date) =>
  `${date.getDate().toString().padStart(2, '0')}-${(date.getMonth()+1).toString().padStart(2, '0')}-${date.getFullYear()}`;

console.log("Today:", formatDate(today));

const plus7 = new Date(today);
plus7.setDate(today.getDate() + 7);
console.log("After 7 days:", formatDate(plus7));


const minus5 = new Date(today);
minus5.setDate(today.getDate() - 5);
console.log("5 days ago:", formatDate(minus5));

const prevMonth = new Date(today);
prevMonth.setMonth(today.getMonth() - 1);
console.log("Previous month:", formatDate(prevMonth));

const nextMonth = new Date(today);
nextMonth.setMonth(today.getMonth() + 1);
console.log("Next month:", formatDate(nextMonth));

console.log("Timestamp:", today.toISOString());