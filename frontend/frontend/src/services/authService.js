
const API_BASE_URL = "http://localhost:8080";

// Login API
export const loginUser = async (username, password) => {
  const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username: username,
      password: password,
    }),
  });

  // Backend returns JWT as a plain string
  const token = await response.text();

  if (!response.ok) {
    throw new Error(token || "Login failed");
  }

  return token.trim();
};
