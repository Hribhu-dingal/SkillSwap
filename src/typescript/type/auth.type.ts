export type RegisterFormValues = {
  name: string;
  email: string;
  password: string;
  image?: FileList;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
  image?: File | null;
};

export type RegisterResponsePayload = {
  status?: number;
  message: string;

  user?: User;
};

export type User = {
  _id: string;
  name: string;
  email: string;
  image: string;
  role: "user" | "admin" | "superadmin";
  skillTokens: number;
  reputation: number;
  badges: string[];
  profileCompleted: boolean;
};

export type InitialAuthState = {
  loading: boolean;

  error: string | null;

  accessToken: string | null;

  refreshToken: string | null;

  role: "user" | "admin" | "superadmin" | null;

  user: User | null;

  isAuthenticated: boolean;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type LoginResponsePayload = {
  status?: number;

  message: string;

  user: User;

  accessToken: string;

  refreshToken: string;
};
