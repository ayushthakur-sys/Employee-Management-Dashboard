const API_URL = "https://dummyjson.com/users";

export async function getEmployees({ signal } = {}) {
  const response = await fetch(`${API_URL}?limit=0`, { signal });
  if (!response.ok)
    throw new Error(
      `Could not load employees (${response.status}). Please try again.`,
    );
  const data = await response.json();
  return data.users ?? [];
}

export async function createEmployee(employee, { signal } = {}) {
  const response = await fetch(`${API_URL}/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(employee),
    signal,
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(
      data.message ||
        `Could not add employee (${response.status}). Please try again.`,
    );
  }
  return response.json();
}
