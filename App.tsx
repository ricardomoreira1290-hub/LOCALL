
import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Vehicles from './pages/Vehicles';
import Expenses from './pages/Expenses';
import EmployeeAdvances from './pages/EmployeeAdvances';
import Rentals from './pages/Rentals';
import Settings from './pages/Settings';
import { Vehicle, Expense, Rental, EmployeeAdvance } from './types';

const INITIAL_VEHICLES: Vehicle[] = [
  { id: 'v1', plate: 'PJE3545', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v2', plate: 'OZN8347', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v3', plate: 'PKO5D29', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v4', plate: 'OUY2B78', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v5', plate: 'NYW5A18', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v6', plate: 'RCZ8A71', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v7', plate: 'PLX2I66', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v8', plate: 'PY5D29', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v9', plate: 'PKS6378', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v10', plate: 'PKR5G94', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v11', plate: 'PKR4567', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v12', plate: 'PJC4752', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v13', plate: 'PJP9950', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v14', plate: 'PJY0I69', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v15', plate: 'OZH2940', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v16', plate: 'RPJ7G45', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v17', plate: 'QTV8G37', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v18', plate: 'PKL2229', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v19', plate: 'PJN1811', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v20', plate: 'PKS7319', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v21', plate: 'RCO7E28', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v22', plate: 'JSI8E88', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v23', plate: 'PKW4070', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v24', plate: 'PJA2C96', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v25', plate: 'RCV8A54', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v26', plate: 'PLH2J54', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v27', plate: 'PJK0438', brand: 'Frota', model: 'Veículo', year: 2024 },
  { id: 'v28', plate: 'PLU1D89', brand: 'Frota', model: 'Veículo', year: 2024 }
];

const App: React.FC = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>(() => {
    const saved = localStorage.getItem('fleet_vehicles');
    return saved ? JSON.parse(saved) : INITIAL_VEHICLES;
  });

  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('fleet_expenses');
    return saved ? JSON.parse(saved) : [];
  });

  const [advances, setAdvances] = useState<EmployeeAdvance[]>(() => {
    const saved = localStorage.getItem('fleet_advances');
    return saved ? JSON.parse(saved) : [];
  });

  const [rentals, setRentals] = useState<Rental[]>(() => {
    const saved = localStorage.getItem('fleet_rentals');
    return saved ? JSON.parse(saved) : [];
  });

  const [lastBackupTime, setLastBackupTime] = useState<string>(() => {
    return localStorage.getItem('fleet_last_snapshot_time') || 'N/A';
  });

  // Função para criar o snapshot offline de segurança
  const createSafetySnapshot = useCallback(() => {
    const fullData = {
      vehicles,
      expenses,
      advances,
      rentals,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem('fleet_auto_safety_snapshot', JSON.stringify(fullData));
    const now = new Date().toLocaleTimeString('pt-BR');
    localStorage.setItem('fleet_last_snapshot_time', now);
    setLastBackupTime(now);
  }, [vehicles, expenses, advances, rentals]);

  // Salvar dados principais nos seus respectivos campos
  useEffect(() => {
    localStorage.setItem('fleet_vehicles', JSON.stringify(vehicles));
    createSafetySnapshot();
  }, [vehicles, createSafetySnapshot]);

  useEffect(() => {
    localStorage.setItem('fleet_expenses', JSON.stringify(expenses));
    createSafetySnapshot();
  }, [expenses, createSafetySnapshot]);

  useEffect(() => {
    localStorage.setItem('fleet_advances', JSON.stringify(advances));
    createSafetySnapshot();
  }, [advances, createSafetySnapshot]);

  useEffect(() => {
    localStorage.setItem('fleet_rentals', JSON.stringify(rentals));
    createSafetySnapshot();
  }, [rentals, createSafetySnapshot]);

  // Listener para o fechamento da página
  useEffect(() => {
    const handleUnload = () => {
      createSafetySnapshot();
    };

    window.addEventListener('pagehide', handleUnload);
    window.addEventListener('beforeunload', handleUnload);
    
    return () => {
      window.removeEventListener('pagehide', handleUnload);
      window.removeEventListener('beforeunload', handleUnload);
    };
  }, [createSafetySnapshot]);

  const addVehicle = (v: Vehicle) => setVehicles([...vehicles, v]);
  const deleteVehicle = (id: string) => {
    setVehicles(vehicles.filter(v => v.id !== id));
    setExpenses(expenses.filter(e => e.vehicleId !== id));
    setRentals(rentals.filter(r => r.vehicleId !== id));
  };

  const addExpense = (e: Expense) => setExpenses([...expenses, e]);
  const deleteExpense = (id: string) => setExpenses(expenses.filter(e => e.id !== id));

  const addAdvance = (a: EmployeeAdvance) => setAdvances([...advances, a]);
  const deleteAdvance = (id: string) => setAdvances(advances.filter(a => a.id !== id));

  const addRental = (r: Rental) => setRentals([...rentals, r]);
  const deleteRental = (id: string) => setRentals(rentals.filter(r => r.id !== id));

  const handleImportData = (data: any) => {
    if (data.vehicles) setVehicles(data.vehicles);
    if (data.expenses) setExpenses(data.expenses);
    if (data.advances) setAdvances(data.advances);
    if (data.rentals) setRentals(data.rentals);
  };

  const handleClearData = () => {
    if(confirm('Isso apagará todos os dados inclusive snapshots de segurança. Deseja continuar?')) {
      setVehicles(INITIAL_VEHICLES);
      setExpenses([]);
      setAdvances([]);
      setRentals([]);
      localStorage.clear();
    }
  };

  return (
    <HashRouter>
      <Layout lastBackup={lastBackupTime}>
        <Routes>
          <Route path="/" element={<Dashboard vehicles={vehicles} expenses={expenses} rentals={rentals} advances={advances} />} />
          <Route path="/veiculos" element={
            <Vehicles 
              vehicles={vehicles} 
              onAdd={addVehicle} 
              onDelete={deleteVehicle} 
            />
          } />
          <Route path="/despesas" element={
            <Expenses 
              expenses={expenses} 
              vehicles={vehicles} 
              onAdd={addExpense} 
              onDelete={deleteExpense} 
            />
          } />
          <Route path="/vales" element={
            <EmployeeAdvances 
              advances={advances} 
              onAdd={addAdvance} 
              onDelete={deleteAdvance} 
            />
          } />
          <Route path="/aluguel" element={
            <Rentals 
              rentals={rentals} 
              vehicles={vehicles} 
              onAdd={addRental} 
              onDelete={deleteRental} 
            />
          } />
          <Route path="/configuracoes" element={
            <Settings onImport={handleImportData} onClear={handleClearData} />
          } />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
