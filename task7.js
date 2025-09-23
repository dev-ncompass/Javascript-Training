// Sample 1
const salaries = [30000, 40000, 50000, 60000];
salaries.forEach(s => console.log("Salary:", s));
console.log("10% hike:", salaries.map(s => s * 1.1));
console.log("Above 40k:", salaries.filter(s => s > 40000));
console.log("Total:", salaries.reduce((a, b) => a + b, 0));
console.log("First > 45k:", salaries.find(s => s > 45000));
console.log("Index of 50k:", salaries.findIndex(s => s === 50000));
console.log("Any > 70k:", salaries.some(s => s > 70000));
console.log("All > 25k:", salaries.every(s => s > 25000));
console.log("Ascending:", [...salaries].sort((a, b) => a - b));
console.log("Descending:", [...salaries].sort((a, b) => b - a));
console.log("Includes 40k:", salaries.includes(40000));

// Sample 2
const nums = [10, 20, 30, 40];
nums.forEach(n => console.log("Num:", n*n));
console.log("Squared:", nums.map(n => n * n));
console.log("Greater than 15:", nums.filter(n => n > 15));
console.log("Sum:", nums.reduce((a, b) => a + b, 0));
console.log("First > 25:", nums.find(n => n > 25));
console.log("Index of 30:", nums.findIndex(n => n === 30));
console.log("Any > 50:", nums.some(n => n > 50));
console.log("All > 5:", nums.every(n => n > 5));
console.log("Ascending:", [...nums].sort((a, b) => a - b));
console.log("Descending:", [...nums].sort((a, b) => b - a));
console.log("Includes 20:", nums.includes(20));
