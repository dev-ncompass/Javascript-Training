//1. promises
function getUserData(userId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`User ${userId}: John Doe`), 2000);
  });
}

getUserData(101).then(console.log);

//2
function simulateUserFetch(userId) {
  return new Promise((resolve, reject) => {
    console.log("Status: Pending...");

    setTimeout(() => {
      if (userId === 0) {
        reject("Error: Invalid user ID");
      } else {
        resolve(`Success: Fetched user ${userId}`);
      }
    }, 2000); 
  });
}
simulateUserFetch(101) 
  .then((result) => console.log(result))
  .catch((error) => console.error(error));

simulateUserFetch(0) 
  .then((result) => console.log(result))
  .catch((error) => console.error(error));

// 3. Async/Await
async function fetchUser(userId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`User ${userId}: Jane Smith`), 2000);
  });
}

(async () => {
  console.log(await fetchUser(102));
})();

function simulateUserFetch(userId) {
  return new Promise((resolve, reject) => {
    console.log("Status: Pending...");

    setTimeout(() => {
      if (userId === 0) {
        reject( "Error: Invalid user ID");
      } else {
        resolve(`Success: Fetched user ${userId}`);
      }
    }, 2000); 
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
handleUserFetch(101); 

handleUserFetch(0); 


async function a(){
  return 1;
}

const abc=  a()
console.log(abc);