/*
 * Common mistakes when working with async / await
 */

// Simulated API
async function getUserFromApi(): Promise<{ id: number; name: string }> {
  return { id: 1, name: "Carlos" };
}

/* --------------------------------------------------
 * Error 1: Forgetting await
 * -------------------------------------------------- */

const userPromise = getUserFromApi();
// console.log(userPromise.name); // ❌ Error: userPromise is a Promise

// Correct
async function correctUsage() {
  const user = await getUserFromApi();
  console.log(user.name);
}

/* --------------------------------------------------
 * Error 2: Using async without try / catch
 * -------------------------------------------------- */

async function getUser(id: number): Promise<string> {
  if (id !== 1) {
    throw new Error("User not found");
  }
  return "Valid user";
}

// ❌ This can break the app if an error occurs
// await getUser(2);

// ✅ Correct
async function safeExecution() {
  try {
    const user = await getUser(2);
    console.log(user);
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message);
    }
  }
}

/* --------------------------------------------------
 * Error 3: Mixing then with await
 * -------------------------------------------------- */

// ❌ Bad practice
// await getUserFromApi().then(user => console.log(user));

// ✅ Use one style only (recommended: async / await)
async function cleanAsyncStyle() {
  const user = await getUserFromApi();
  console.log(user);
}

/* --------------------------------------------------
 * Error 4: Not typing promises
 * -------------------------------------------------- */

// ⚠️ This works, but is not good practice in a course
async function getData() {
  return 123;
}

// ✅ Correct
async function getTypedData(): Promise<number> {
  return 123;
}

/* --------------------------------------------------
 * FINAL SUMMARY
 * --------------------------------------------------
 *
 * - async always returns Promise<T>
 * - await gets the real value from a Promise
 * - try / catch handles async errors correctly
 * - Promise.all improves performance
 * - APIs are consumed asynchronously
 * - Avoiding common mistakes makes you a better developer
 */
