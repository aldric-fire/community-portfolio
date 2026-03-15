export type AppRole = "anon" | "authenticated" | "moderator" | "admin";

const roleRank: Record<AppRole, number> = {
  anon: 0,
  authenticated: 1,
  moderator: 2,
  admin: 3,
};

export function canAccessRole(required: AppRole, current: AppRole): boolean {
  return roleRank[current] >= roleRank[required];
}

export function assertRole(required: AppRole, current: AppRole): void {
  if (!canAccessRole(required, current)) {
    throw new Error(`Forbidden: requires role ${required}`);
  }
}
