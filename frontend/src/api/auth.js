import { api } from "./client";

// REGISTER USER
export function registerUser(details) {
  return api("/auth/register", {
    method: "POST",
    body: details,
  });
}

// LOGIN USER
export function loginUser(credentials) {
  return api("/auth/login", {
    method: "POST",
    body: credentials,
  });
}

// LOGOUT USER
export function logoutUser() {
  localStorage.removeItem("token");
}

// GET CURRENT USER
export function getCurrentUser() {
  return api("/auth/me");
}

// UPLOAD PROFILE PICTURE
export async function uploadProfilePicture(file) {
  const formData = new FormData();

  formData.append("profile_picture", file);

  const token = localStorage.getItem("token");

  const response = await fetch(
    "http://localhost:8000/api/auth/me/profile-picture",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Profile picture upload failed");
  }

  return data;
}