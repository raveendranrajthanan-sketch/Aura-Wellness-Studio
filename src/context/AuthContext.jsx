
import React, {
  createContext,
  useContext,
  useState
} from "react";

const AuthContext = createContext(null);

const USERS_KEY = "auraUsers";
const SESSION_KEY = "auraCurrentUser";

const getSavedUsers = () => {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];

    // Remove previously stored passwords
    const safeUsers = users.map(({ password, ...user }) => user);

    localStorage.setItem(USERS_KEY, JSON.stringify(safeUsers));

    return safeUsers;
  } catch {
    return [];
  }
};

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

  // Demo customer registration
  const signUp = async ({ fullName, email }) => {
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
      user_metadata: {
        full_name: fullName.trim()
      },
      role: "customer"
    };

    localStorage.setItem(
      USERS_KEY,
      JSON.stringify([...users, newUser])
    );

    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify(newUser)
    );

    setUser(newUser);

    return { data: newUser, error: null };
  };

  // Demo login: email lookup only, no password authentication
  const signIn = async ({ email }) => {
    const users = getSavedUsers();
    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = users.find(
      (u) => u.email === normalizedEmail
    );

    if (!existingUser) {
      return {
        error: {
          message: "Account not found. Please register first."
        }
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
