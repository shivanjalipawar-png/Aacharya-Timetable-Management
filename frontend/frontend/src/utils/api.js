
const API_BASE_URL = "http://localhost:8080";

export const apiRequest = async (endpoint, options = {}) => {
  const token = sessionStorage.getItem("token");

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));

    let errorMessage = "Something went wrong. Please try again.";

    if (response.status === 409 && endpoint.startsWith("/api/students")) {
      errorMessage =
        "This email address is already registered. Please use a different email address.";
    } else if (response.status === 400) {
      errorMessage = "Invalid details. Please check the entered information.";
    } else if (response.status === 401) {
      errorMessage = "Your session has expired. Please log in again.";
    } else if (response.status === 403) {
      errorMessage = "You do not have permission to perform this action.";
    } else if (response.status === 404) {
      errorMessage = "The requested record was not found.";
    }

    throw new Error(errorMessage);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
};
