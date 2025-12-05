function loginUser(userRole , password) {
  let roleVar = userRole; // Function scope variable

  if (password) {
    if (roleVar === "Admin") {
      let roleVar = "Admin";

      // Ensure this block-scope variable is not accessible outside
      console.log(`Block scope role is ${roleVar}`);
      return `${roleVar} access granted`;
    } else if (roleVar === "Editor") {
      let roleVar = "Editor";

      // Ensure this block-scope variable is not accessible outside
      console.log(`Block scope role is ${roleVar}`);
      return `${roleVar} access granted`;
    } else if (roleVar === "Viewer") {
      let roleVar = "Viewer";

      // Ensure this block-scope variable is not accessible outside
      console.log(`Block scope role is ${roleVar}`);
      return `${roleVar} access granted`;
    } else {
      let roleVar = "User";

      // Ensure this block-scope variable is not accessible outside
      console.log(`Block scope role is ${roleVar}`);
      return `${roleVar} access granted`;
    }
  }

  //Ensure the user credentials are only accessible within the function scope of loginUser
  console.log(`Function scope role is ${roleVar}`);
}

//Test case
console.log(loginUser("admin", "1234")); // Expected Result: "Admin access granted"
console.log(loginUser("user", "password")); // Expected Result: "User access granted"