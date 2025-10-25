import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import type { ThemeConfig, User } from "../types";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

interface ThemeState {
  theme: ThemeConfig;
  setTheme: (theme: Partial<ThemeConfig>) => void;
  toggleMode: () => void;
}

interface AppState {
  sidebarOpen: boolean;
  searchQuery: string;
  currentPage: string;
  setSidebarOpen: (open: boolean) => void;
  setSearchQuery: (query: string) => void;
  setCurrentPage: (page: string) => void;
}

export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set, get) => ({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        login: async (email: string, password: string) => {
          set({ isLoading: true });
          try {
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 1000));
            const mockUser: User = {
              id: "1",
              name: "John Doe",
              email,
              role: "user",
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            };
            set({ user: mockUser, isAuthenticated: true, isLoading: false });
          } catch (error) {
            set({ isLoading: false });
            throw error;
          }
        },
        logout: () => {
          set({ user: null, isAuthenticated: false });
        },
        updateUser: (updates) => {
          const { user } = get();
          if (user) {
            set({
              user: {
                ...user,
                ...updates,
                updatedAt: new Date().toISOString(),
              },
            });
          }
        },
      }),
      { name: "auth-storage" }
    )
  )
);

export const useThemeStore = create<ThemeState>()(
  devtools(
    persist(
      (set, get) => ({
        theme: {
          mode: "system",
          primary: "#3b82f6",
          accent: "#10b981",
        },
        setTheme: (newTheme) => {
          set((state) => ({
            theme: { ...state.theme, ...newTheme },
          }));
        },
        toggleMode: () => {
          const { theme } = get();
          const modes: ThemeConfig["mode"][] = ["light", "dark", "system"];
          const currentIndex = modes.indexOf(theme.mode);
          const nextMode = modes[(currentIndex + 1) % modes.length];
          set((state) => ({
            theme: { ...state.theme, mode: nextMode },
          }));
        },
      }),
      { name: "theme-storage" }
    )
  )
);

export const useAppStore = create<AppState>()(
  devtools((set) => ({
    sidebarOpen: false,
    searchQuery: "",
    currentPage: "dashboard",
    setSidebarOpen: (open) => set({ sidebarOpen: open }),
    setSearchQuery: (query) => set({ searchQuery: query }),
    setCurrentPage: (page) => set({ currentPage: page }),
  }))
);
