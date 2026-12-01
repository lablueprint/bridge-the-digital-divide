import type { Tables, TablesInsert, TablesUpdate } from "./database";

export type RolePermission = Tables<"role_permissions">;
export type NewRolePermission = TablesInsert<"role_permissions">;
export type RolePermissionUpdate = TablesUpdate<"role_permissions">;