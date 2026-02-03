
export interface Vehicle {
  id: string;
  plate: string;
  model: string;
  brand: string;
  year: number;
}

export interface Expense {
  id: string;
  vehicleId: string;
  amount: number;
  date: string;
  description: string;
  store: string;
}

export interface EmployeeAdvance {
  id: string;
  amount: number;
  date: string;
  description?: string;
  type: 'PIX' | 'CARTAO DE CREDITO';
  installments?: number;
}

export interface Rental {
  id: string;
  vehicleId: string;
  amount: number;
  date: string;
  description: string;
}

export interface DashboardStats {
  totalMonth: number;
  vehicleStats: {
    plate: string;
    total: number;
    count: number;
  }[];
}
