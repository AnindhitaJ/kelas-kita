export type UserRole = 'teacher' | 'student';

export interface UserIdentity {
  userName: string;
  userRole: UserRole;
}
