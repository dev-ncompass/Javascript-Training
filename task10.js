const xlsx = require('xlsx');
const mysql = require('mysql2/promise');

// STEP 1: Read test data from users.xlsx
const workbook = xlsx.readFile('users.xlsx');
const sheet = workbook.Sheets[workbook.SheetNames[0]]; //first sheet in the workbook
const testData = xlsx.utils.sheet_to_json(sheet); // converts the sheet into an array of javascript objects.

// STEP 2: Connect to MySQL and validate
async function validateUsers() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'kalimpong',
    database: 'user_validation'
  });

  const results = []; // empty array to store validation results

  for (const row of testData) {
    const { userId, expectedName, expectedEmail } = row;
    let status = 'Pass';
    let reason = '';

    try {
      const [dbRows] = await connection.execute(
        'SELECT name, email FROM users WHERE id = ?',
        [userId]
      );

      const dbData = dbRows[0];

      if (!dbData) {
        status = 'Fail';
        reason = 'User not found in DB';
      } else {
        if (dbData.name !== expectedName) {
          status = 'Fail';
          reason += 'Name mismatch. ';
        }
        if (dbData.email !== expectedEmail) {
          status = 'Fail';
          reason += 'Email mismatch.';
        }
      }
    } catch (err) {
      status = 'Fail';
      reason = `DB error: ${err.message}`;
    }

    results.push({
      userId,
      expectedName,
      expectedEmail,
      status,
      reason: reason.trim()
    });
  }

  await connection.end();


  const resultSheet = xlsx.utils.json_to_sheet(results);
  const resultWorkbook = xlsx.utils.book_new();
  xlsx.utils.book_append_sheet(resultWorkbook, resultSheet, 'ValidationResults');
  xlsx.writeFile(resultWorkbook, 'results.xlsx');

  console.log('Validation complete. Results saved to results.xlsx');
}

validateUsers();

