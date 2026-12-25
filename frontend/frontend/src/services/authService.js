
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

  const responseData = await response.json();

  if (!response.ok) {
    throw new Error(
      responseData.message || "Login failed. Please try again."
    );
  }

  // Return only the JWT token
  return responseData.token;
};
