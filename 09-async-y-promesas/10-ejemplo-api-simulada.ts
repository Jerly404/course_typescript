/*
 * Why simulate an API?
 *
 * In a course:
 * - You don't always have a backend
 * - You need to practice real async behavior
 * - setTimeout simulates network delay
 */

// Simulated API response type
interface User {
  id: number;
  name: string;
}

// Simulated API function
function getUserFromApi(): Promise<User> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: 1, name: "Carlos" });
    }, 1500); // Simulates network delay
  });
}

// Consume the simulated API
async function showUser() {
  const user = await getUserFromApi();
  console.log(user.name);
}

// Execute
showUser();

/*
 * This is exactly the same way you would
 * consume a real API using fetch or axios
 */
