import React, { createContext, useContext, useState, useEffect } from "react";
import { decryptPassword, encryptPassword } from "../utils/security";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loggedInUser = localStorage.getItem("currentUser");
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const foundUser = users.find((u) => u.email === email);

    if (!foundUser) {
      throw new Error("Email does not exist");
    }

    const decryptedPass = decryptPassword(foundUser.password);
    if (decryptedPass !== password) {
      throw new Error("Incorrect password");
    }

    const userData = { ...foundUser };
    delete userData.password;

    setUser(userData);
    localStorage.setItem("currentUser", JSON.stringify(userData));
    return userData;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  const signup = (userData) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find((u) => u.email === userData.email)) {
      throw new Error("Email already exists");
    }

    users.push(userData);
    localStorage.setItem("users", JSON.stringify(users));

    const sessionUser = { ...userData };
    delete sessionUser.password;
    setUser(sessionUser);
    localStorage.setItem("currentUser", JSON.stringify(sessionUser));
  };

  const updateProfile = (updatedData) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const index = users.findIndex((u) => u.email === user.email);

    if (
      updatedData.email !== user.email &&
      users.find((u) => u.email === updatedData.email)
    ) {
      throw new Error("Email already exists");
    }

    if (index !== -1) {
      const updatedUser = { ...users[index], ...updatedData };
      users[index] = updatedUser;
      localStorage.setItem("users", JSON.stringify(users));

      const sessionUser = { ...updatedUser };
      delete sessionUser.password;
      setUser(sessionUser);
      localStorage.setItem("currentUser", JSON.stringify(sessionUser));
    }
  };

  const changePassword = (currentPassword, newPassword) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const index = users.findIndex((u) => u.email === user.email);

    if (index !== -1) {
      const decryptedCurrent = decryptPassword(users[index].password);
      if (decryptedCurrent !== currentPassword) {
        throw new Error("Current password is incorrect");
      }

      if (currentPassword === newPassword) {
        throw new Error("New password cannot be the same as current password");
      }

      users[index].password = encryptPassword(newPassword);
      localStorage.setItem("users", JSON.stringify(users));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        signup,
        updateProfile,
        changePassword,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
