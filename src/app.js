import { registerUser, getUsers } from "./userService.js";

try {
  registerUser({
    username: "sparsh_dev",
    email: "sparsh@example.com",
    age: 21
  });

  console.log("PRism failure-notification test initiated:", getUsers());
} catch (error) {
  console.error("Registration failed:", error.message);
}
