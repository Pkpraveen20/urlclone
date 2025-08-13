// Zustand store with persist and CRUD
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Status = 'Active' | 'Inactive';

export interface Client {
  id: string;
  name: string;
  status: Status;
  address: string;
  description: string;
}

export interface FunctionalArea {
  id: string;
  name: string;
  type: string;
  definition: string;
  startDate: string;
  endDate: string;
  clientId: string;
}

export interface Role {
  id: string;
  name: string;
  type: string;
  definition: string;
  startDate: string;
  endDate: string;
  status: Status;
}

export interface Permission {
  id: string;
  name: string;
  definition: string;
  status: Status;
  clientId: string;
  permissionGroups: string[];
  roles: string[];
}

interface Store {
  clients: Client[];
  functionalAreas: FunctionalArea[];
  roles: Role[];
  permissions: Permission[];
  addClient: (c: Client) => void;
  updateClient: (c: Client) => void;
  deleteClient: (id: string) => void;
  addFunctionalArea: (fa: FunctionalArea) => void;
  updateFunctionalArea: (fa: FunctionalArea) => void;
  deleteFunctionalArea: (id: string) => void;
  addRole: (r: Role) => void;
  updateRole: (r: Role) => void;
  deleteRole: (id: string) => void;
  addPermission: (p: Permission) => void;
  updatePermission: (p: Permission) => void;
  deletePermission: (id: string) => void;
}

export const useFormDataStore = create<Store>()(
  persist(
    (set) => ({
      clients: [],
      functionalAreas: [],
      roles: [],
      permissions: [],
      addClient: (c) => set((s) => ({ clients: [...s.clients, c] })),
      updateClient: (c) => set((s) => ({ clients: s.clients.map(x => x.id === c.id ? c : x) })),
      deleteClient: (id) => set((s) => ({ clients: s.clients.filter(x => x.id !== id) })),
      addFunctionalArea: (fa) => set((s) => ({ functionalAreas: [...s.functionalAreas, fa] })),
      updateFunctionalArea: (fa) => set((s) => ({ functionalAreas: s.functionalAreas.map(x => x.id === fa.id ? fa : x) })),
      deleteFunctionalArea: (id) => set((s) => ({ functionalAreas: s.functionalAreas.filter(x => x.id !== id) })),
      addRole: (r) => set((s) => ({ roles: [...s.roles, r] })),
      updateRole: (r) => set((s) => ({ roles: s.roles.map(x => x.id === r.id ? r : x) })),
      deleteRole: (id) => set((s) => ({ roles: s.roles.filter(x => x.id !== id) })),
      addPermission: (p) => set((s) => ({ permissions: [...s.permissions, p] })),
      updatePermission: (p) => set((s) => ({ permissions: s.permissions.map(x => x.id === p.id ? p : x) })),
      deletePermission: (id) => set((s) => ({ permissions: s.permissions.filter(x => x.id !== id) })),
    }),
    { name: 'client-management-data' }
  )
);
