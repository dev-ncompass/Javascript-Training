// Sample 1: Promises
function getUserData(userId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`User ${userId}: John Doe`), 2000);
  });
}

getUserData(101).then(console.log);

//sample 2
function simulateUserFetch(userId) {
  return new Promise((resolve, reject) => {
    console.log("Status: Pending...");

    setTimeout(() => {
      if (userId === 0) {
        reject("Error: Invalid user ID");
      } else {
        resolve(`Success: Fetched user ${userId}`);
      }
    }, 2000); // Simulate 2-second delay
  });
}
simulateUserFetch(101) // successful fetch
  .then((result) => console.log(result))
  .catch((error) => console.error(error));

simulateUserFetch(0) // Failed fetch
  .then((result) => console.log(result))
  .catch((error) => console.error(error));

// Sample 3: Async/Await
async function fetchUser(userId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`User ${userId}: Jane Smith`), 2000);
  });
}

(async () => {
  console.log(await fetchUser(102));
})();

// Sample 4
function simulateUserFetch(userId) {
  return new Promise((resolve, reject) => {
    console.log("Status: Pending...");

    setTimeout(() => {
      if (userId === 0) {
        reject( "Error: Invalid user ID");
      } else {
        resolve(`Success: Fetched user ${userId}`);
      }
    }, 2000); // Simulate 2-second delay
  });
}

async function handleUserFetch(userId) {
  try {
    const result = await simulateUserFetch(userId);
    console.log(result);
  } catch (error) {
    console.error(error);
  }
}
handleUserFetch(101); // Successful fetch

handleUserFetch(0); // Failed fetch


async function a(){
  return 1;
}

const abc=  a()
console.log(abc);