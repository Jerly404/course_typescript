
// Fake async functions (simulating API calls)
async function getUser() {
  return "User data";
}

async function getPosts() {
  return ["Post 1", "Post 2"];
}

async function getComments() {
  return ["Comment 1", "Comment 2"];
}

// Sequential execution (slow)
async function runSequentially() {
  const user = await getUser();
  const posts = await getPosts();
  const comments = await getComments();

  console.log("Sequential result:", user, posts, comments);
}

// Parallel execution (fast)
async function runInParallel() {
  try {
    const [user, posts, comments] = await Promise.all([
      getUser(),
      getPosts(),
      getComments(),
    ]);

    console.log("Parallel result:", user, posts, comments);
  } catch (error) {
    if (error instanceof Error) {
      console.error("One request failed:", error.message);
    }
  }
}

// Execute
runSequentially();
runInParallel();
