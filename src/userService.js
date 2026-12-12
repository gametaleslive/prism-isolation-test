import {
  isValidEmail,
  isValidUsername,
  isValidAge
} from "./validators.js";

const users = [];

export function registerUser({ username, email, age }) {
  if (!isValidUsername(username)) {
    throw new Error("Invalid username");
  }

  if (!isValidEmail(email)) {
    throw new Error("Invalid email");
  }

  if (!isValidAge(age)) {
    throw new Error("Invalid age");
  }

  const user = {
    id: users.length + 1,
    username,
    email,
    age
  };

  users.push(user);
  return user;
}

export function getUsers() {
  return [...users];
}
