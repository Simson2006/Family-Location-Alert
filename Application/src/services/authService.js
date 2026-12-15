// Mock authentication: no real backend login yet.
// Demo credentials: admin@family.com / password123

const MOCK_EMAIL = import.meta.env.MOCK_EMAIL;
const MOCK_PASSWORD = import.meta.env.MOCK_PASSWORD;

export function login(email, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email === MOCK_EMAIL && password === MOCK_PASSWORD) {
        // Only the login flag is stored here. Location data always comes from the API.
        localStorage.setItem("isLoggedIn", "true");
        resolve({ email });
      } else {
        reject(new Error("Invalid email or password."));
      }
    }, 800);
  });
}

export function logout() {
  localStorage.removeItem("isLoggedIn");
}

export function isLoggedIn() {
  return localStorage.getItem("isLoggedIn") === "true";
}
