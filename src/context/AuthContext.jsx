
import React, {
  createContext,
  useContext,
  useState
} from "react";

const AuthContext = createContext(null);

const USERS_KEY = "auraUsers";
const SESSION_KEY = "auraCurrentUser";

// Default Admin Credentials
const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "admin@123";

// Get saved users and create default admin
const getSavedUsers = () => {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];

    const adminExists = users.some(
      (u) => u.email === ADMIN_EMAIL
    );

    if (!adminExists) {
      users.push({
        id: "AURA-ADMIN-001",
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
        user_metadata: {
          full_name: "Aura Administrator"
        },
        role: "admin"
      });

      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }

    return users;
  } catch {
    return [];
  }
};

// Get logged-in user
const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY)) || null;
  } catch {
    return null;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getCurrentUser);
  const [loading] = useState(false);

  const profile = user
    ? {
        id: user.id,
        full_name: user.user_metadata?.full_name || "",
        role: user.role || "customer"
      }
    : null;

  // Register new customer
  const signUp = async ({ fullName, email, password }) => {
    const users = getSavedUsers();

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = users.find(
      (u) => u.email === normalizedEmail
    );

    if (existingUser) {
      return {
        error: { message: "This email is already registered." }
      };
    }

    const newUser = {
      id: `AURA-USER-${Date.now()}`,
      email: normalizedEmail,
      password,
      user_metadata: {
        full_name: fullName.trim()
      },
      role: "customer"
    };

    localStorage.setItem(
      USERS_KEY,
      JSON.stringify([...users, newUser])
    );

    const loggedInUser = {
      id: newUser.id,
      email: newUser.email,
      user_metadata: newUser.user_metadata,
      role: newUser.role
    };

    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify(loggedInUser)
    );

    setUser(loggedInUser);

    return { data: loggedInUser, error: null };
  };

  // Login customer or admin
  const signIn = async ({ email, password }) => {
    const users = getSavedUsers();

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = users.find(
      (u) =>
        u.email === normalizedEmail &&
        u.password === password
    );

    if (!existingUser) {
      return {
        error: { message: "Invalid email or password." }
      };
    }

    const loggedInUser = {
      id: existingUser.id,
      email: existingUser.email,
      user_metadata: existingUser.user_metadata,
      role: existingUser.role || "customer"
    };

    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify(loggedInUser)
    );

    setUser(loggedInUser);

    return { data: loggedInUser, error: null };
  };

  // Logout
  const signOut = async () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        signUp,
        signIn,
        signOut,
        configured: true
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
