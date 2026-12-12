import { registerUser, getUsers } from "./userService.js";

try {
  registerUser({
    username: "sparsh_dev",
    email: "sparsh@example.com",
    age: 21
  });

  console.log("Registered users:", getUsers());
} catch (error) {
  console.error("Registration failed:", error.message);
}
