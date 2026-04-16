/** Common API response wrapper — matches backend contract */
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
  error?: string;
}

/** Authenticated user profile — matches backend response shape */
export interface UserProfile {
  uid: string;
  phoneNumber: string;
  displayName: string | null;
  email: string | null;
  avatarUrl: string | null;
  role: string;
  createdAt: string;
  updatedAt?: string;
  isNewUser?: boolean;
}

/** Navigation item used in sidebar */
export interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  isActive?: boolean;
}
