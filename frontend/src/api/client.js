const API_URL = import.meta.env.VITE_API_URL;

export async function api(path, { method = "GET", body } = {}) {
  let response;

  const token = localStorage.getItem("token");
  const headers = {};

  if (body) {
    headers["Content-Type"] = "application/json";
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Cannot reach the server. Is the backend running?");
  }

  let data;

  try {
    data = await response.json();
  } catch {
    // Response is not valid JSON
  }

  if (!response.ok) {
    const error = new Error(
      data?.errors?.join(", ") || data?.message || "Something went wrong"
    );
    error.status = response.status;
    throw error;
  }

  return data;
}