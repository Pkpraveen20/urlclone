// import { useAuthStore } from "../auth/useAuthStore";

const API_BASE_URL = "http://localhost:3001";

export interface User {
  id: string;
  username: string;
  email: string;
  createdAt: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterCredentials {
  username: string;
  email: string;
  password: string;
}

const USERS_STORAGE_KEY = "urlshortener_users";

const initializeUsers = () => {
  const existingUsers = localStorage.getItem(USERS_STORAGE_KEY);
  if (!existingUsers) {
    const demoUser = {
      id: "1",
      username: "demo",
      password: "demo123",
      email: "demo@example.com",
      createdAt: "2025-01-01T00:00:00.000Z",
    };
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify([demoUser]));
  }
};

const getUsers = (): (User & { password: string })[] => {
  initializeUsers();
  const users = localStorage.getItem(USERS_STORAGE_KEY);
  return users ? JSON.parse(users) : [];
};

const saveUsers = (users: (User & { password: string })[]) => {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
};

export const userApi = {
  async login(credentials: LoginCredentials): Promise<User> {
    try {
      const response = await fetch(`${API_BASE_URL}/users`);
      if (response.ok) {
        const users: (User & { password: string })[] = await response.json();
        const user = users.find(
          (u) =>
            u.username === credentials.username &&
            u.password === credentials.password
        );

        if (!user) {
          throw new Error("Invalid username or password");
        }

        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
      }
    } catch (error) {
      console.log("JSON server not available, using localStorage");
    }

    const users = getUsers();
    const user = users.find(
      (u) =>
        u.username === credentials.username &&
        u.password === credentials.password
    );

    if (!user) {
      throw new Error("Invalid username or password");
    }

    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  },

  async register(credentials: RegisterCredentials): Promise<User> {
    try {
      const response = await fetch(`${API_BASE_URL}/users`);
      if (response.ok) {
        const users: User[] = await response.json();
        const existingUser = users.find(
          (u) => u.username === credentials.username
        );
        if (existingUser) {
          throw new Error("Username already exists");
        }

        const newUser = {
          id: Date.now().toString(),
          username: credentials.username,
          email: credentials.email,
          password: credentials.password,
          createdAt: new Date().toISOString(),
        };

        const createResponse = await fetch(`${API_BASE_URL}/users`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newUser),
        });

        if (!createResponse.ok) {
          throw new Error("Failed to create user");
        }

        const { password, ...userWithoutPassword } = newUser;
        return userWithoutPassword;
      }
    } catch (error) {
      console.log("JSON server not available, using localStorage");
    }

    const users = getUsers();
    const existingUser = users.find((u) => u.username === credentials.username);
    if (existingUser) {
      throw new Error("Username already exists");
    }

    const newUser = {
      id: Date.now().toString(),
      username: credentials.username,
      email: credentials.email,
      password: credentials.password,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveUsers(users);

    const { password, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  },
};
