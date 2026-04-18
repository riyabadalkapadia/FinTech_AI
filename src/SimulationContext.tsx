import React, { createContext, useContext, useReducer, type ReactNode } from 'react';
import type { Customer, Transaction, Recommendation, BankAnalytics } from './types';

interface SimulationState {
  customers: Customer[];
  currentCustomerIndex: number;
  bankAnalytics: BankAnalytics;
}

type SimulationAction =
  | { type: 'SET_CURRENT_CUSTOMER'; payload: number }
  | { type: 'UPDATE_CUSTOMER'; payload: { index: number; customer: Customer } }
  | { type: 'ADD_TRANSACTION'; payload: { customerIndex: number; transaction: Transaction } }
  | { type: 'APPROVE_RECOMMENDATION'; payload: { customerIndex: number; recId: string; automated: boolean } }
  | { type: 'EXECUTE_RECOMMENDATION'; payload: { customerIndex: number; recId: string } }
  | { type: 'UPDATE_ANALYTICS' };

const initialCustomers: Customer[] = [
  {
    name: "John",
    annualIncome: 100000,
    monthlySalary: 8000,
    expenses: { rent: 2500, utilitiesGroceries: 1000, carInsurance: 1000, healthInsurance: 500, miscellaneous: 500 },
    balances: { bank: 15000, paypal: 500, robinhood: 10000, coinbase: 2000, savings: 5000 },
    transactionHistory: [
      { date: '04/01/2026', description: 'Salary received', amount: 8000, type: 'credit' },
      { date: '04/02/2026', description: 'Rent payment', amount: 2500, type: 'debit' },
      { date: '04/03/2026', description: 'Utilities & groceries', amount: 1000, type: 'debit' }
    ],
    patterns: [],
    recommendations: [],
    automationRules: [],
    monthlySurplus: 1500,
    riskScore: 65,
    investmentReadiness: 70
  },
  {
    name: "Jane",
    annualIncome: 150000,
    monthlySalary: 12000,
    expenses: { rent: 3500, utilitiesGroceries: 1500, carInsurance: 1200, healthInsurance: 600, miscellaneous: 2000 },
    balances: { bank: 20000, paypal: 1000, robinhood: 25000, coinbase: 5000, savings: 3000 },
    transactionHistory: [
      { date: '04/01/2026', description: 'Salary received', amount: 12000, type: 'credit' },
      { date: '04/02/2026', description: 'Rent payment', amount: 3500, type: 'debit' },
      { date: '04/05/2026', description: 'Travel booking', amount: 2800, type: 'debit' }
    ],
    patterns: [],
    recommendations: [],
    automationRules: [],
    monthlySurplus: 2100,
    riskScore: 75,
    investmentReadiness: 85
  },
  {
    name: "William",
    annualIncome: 50000,
    monthlySalary: 4000,
    expenses: { rent: 1500, utilitiesGroceries: 800, carInsurance: 600, healthInsurance: 300, miscellaneous: 800 },
    balances: { bank: 2000, paypal: 200, robinhood: 0, coinbase: 0, savings: 500 },
    transactionHistory: [
      { date: '04/01/2026', description: 'Salary received', amount: 4000, type: 'credit' },
      { date: '04/03/2026', description: 'Rent payment', amount: 1500, type: 'debit' },
      { date: '04/10/2026', description: 'Utilities & groceries', amount: 800, type: 'debit' }
    ],
    patterns: [],
    recommendations: [],
    automationRules: [],
    monthlySurplus: 0,
    riskScore: 90,
    investmentReadiness: 20
  },
  {
    name: "Chris",
    annualIncome: 200000,
    monthlySalary: 16000,
    expenses: { rent: 4000, utilitiesGroceries: 1200, carInsurance: 800, healthInsurance: 400, miscellaneous: 600 },
    balances: { bank: 50000, paypal: 2000, robinhood: 0, coinbase: 0, savings: 100000 },
    transactionHistory: [
      { date: '04/01/2026', description: 'Salary received', amount: 16000, type: 'credit' },
      { date: '04/04/2026', description: 'Savings transfer', amount: 5000, type: 'debit' },
      { date: '04/10/2026', description: 'Personal spending', amount: 600, type: 'debit' }
    ],
    patterns: [],
    recommendations: [],
    automationRules: [],
    monthlySurplus: 9000,
    riskScore: 30,
    investmentReadiness: 95
  },
  {
    name: "Hayley",
    annualIncome: 80000,
    monthlySalary: 6500,
    expenses: { rent: 2000, utilitiesGroceries: 900, carInsurance: 700, healthInsurance: 400, miscellaneous: 700 },
    balances: { bank: 10000, paypal: 300, robinhood: 5000, coinbase: 3000, savings: 8000 },
    transactionHistory: [
      { date: '04/01/2026', description: 'Salary received', amount: 6500, type: 'credit' },
      { date: '04/06/2026', description: 'Crypto purchase', amount: 1500, type: 'debit' },
      { date: '04/08/2026', description: 'Investment deposit', amount: 700, type: 'debit' }
    ],
    patterns: [],
    recommendations: [],
    automationRules: [],
    monthlySurplus: 1800,
    riskScore: 55,
    investmentReadiness: 60
  }
];

// Initialize patterns and recommendations
initialCustomers.forEach(customer => {
  customer.patterns = generatePatterns(customer);
  customer.recommendations = generateRecommendations(customer);
});

const calculateAnalytics = (customers: Customer[]): BankAnalytics => {
  const total = customers.length;
  return {
    travelSpendersPercentage: Math.round((customers.filter(c => c.patterns.includes('Frequent travel spending')).length / total) * 100),
    idlePaypalPercentage: Math.round((customers.filter(c => c.balances.paypal < 100).length / total) * 100),
    etfReadyPercentage: Math.round((customers.filter(c => c.balances.savings > 20000 && c.balances.robinhood === 0).length / total) * 100),
    emergencyRiskPercentage: Math.round((customers.filter(c => c.balances.savings < 3000).length / total) * 100),
    cryptoIncreasingPercentage: Math.round((customers.filter(c => c.balances.coinbase > 0).length / total) * 100)
  };
};

function generatePatterns(customer: Customer): string[] {
  const patterns: string[] = [];
  
  if (customer.balances.savings < 3000) {
    patterns.push("Low emergency reserve detected");
  }
  
  if (customer.balances.coinbase > customer.balances.bank * 0.4) {
    patterns.push("Crypto exposure above safe threshold");
  }
  
  if (customer.monthlySurplus < 0) {
    patterns.push("Overspending risk increasing");
  }
  
  if (customer.balances.paypal < 100) {
    patterns.push("Idle PayPal balance detected");
  }
  
  if (customer.name === "John") {
    patterns.push("Recurring June spending detected");
  }
  
  if (customer.name === "Jane") {
    patterns.push("Frequent travel spending");
  }
  
  if (customer.name === "William") {
    patterns.push("Debt risk detected");
    patterns.push("No investments");
  }
  
  if (customer.name === "Chris") {
    patterns.push("Large idle savings");
    patterns.push("No investments");
  }
  
  if (customer.name === "Hayley") {
    patterns.push("Some crypto exposure");
    patterns.push("Irregular investments");
  }
  
  return patterns;
}

function generateRecommendations(customer: Customer): Recommendation[] {
  const recommendations: Recommendation[] = [];
  
  if (customer.balances.savings < 3000) {
    recommendations.push({
      id: 'emergency-savings',
      action: "Increase emergency savings",
      reason: "Low emergency reserve detected",
      outcome: "Build 3-month buffer",
      approved: false,
      automated: false
    });
  }
  
  if (customer.monthlySurplus > 1000) {
    recommendations.push({
      id: 'invest-surplus',
      action: "Invest monthly surplus intelligently",
      reason: "Positive cash flow available",
      outcome: "Generate additional income",
      approved: false,
      automated: false
    });
  }
  
  if (customer.balances.paypal > 500 && customer.balances.bank < customer.balances.paypal) {
    recommendations.push({
      id: 'reallocate-paypal',
      action: "Reallocate idle PayPal funds",
      reason: "Unused PayPal balance detected",
      outcome: "Optimize cash flow",
      approved: false,
      automated: false
    });
  }
  
  if (customer.balances.coinbase > customer.balances.bank * 0.3) {
    recommendations.push({
      id: 'rebalance-crypto',
      action: "Rebalance crypto exposure",
      reason: "Crypto allocation too high",
      outcome: "Reduce investment risk",
      approved: false,
      automated: false
    });
  }
  
  if (customer.monthlySurplus < 0) {
    recommendations.push({
      id: 'reduce-expenses',
      action: "Reduce discretionary spending",
      reason: "Negative cash flow detected",
      outcome: "Achieve positive surplus",
      approved: false,
      automated: false
    });
  }
  
  // Customer-specific recommendations
  if (customer.name === "Jane") {
    recommendations.push({
      id: 'jane-travel',
      action: "Reduce discretionary spending",
      reason: "Frequent travel spending detected",
      outcome: "Save $1000 monthly",
      approved: false,
      automated: false
    });
  }
  
  if (customer.name === "William") {
    recommendations.push({
      id: 'william-subscriptions',
      action: "Reduce subscriptions",
      reason: "High expenses relative to income",
      outcome: "Free up $200 monthly",
      approved: false,
      automated: false
    });
  }
  
  if (customer.name === "Chris") {
    recommendations.push({
      id: 'chris-etf',
      action: "Allocate to ETFs",
      reason: "Idle savings not invested",
      outcome: "Generate 7% annual return",
      approved: false,
      automated: false
    });
  }
  
  if (customer.name === "Hayley") {
    recommendations.push({
      id: 'hayley-stabilize',
      action: "Stabilize investment strategy",
      reason: "Irregular investments detected",
      outcome: "Consistent 6% annual growth",
      approved: false,
      automated: false
    });
  }
  
  return recommendations;
}


const initialState: SimulationState = {
  customers: initialCustomers,
  currentCustomerIndex: 0,
  bankAnalytics: calculateAnalytics(initialCustomers)
};

const simulationReducer = (state: SimulationState, action: SimulationAction): SimulationState => {
  switch (action.type) {
    case 'SET_CURRENT_CUSTOMER':
      return { ...state, currentCustomerIndex: action.payload };
    case 'UPDATE_CUSTOMER':
      const updatedCustomer = { ...action.payload.customer };
      // Recalculate surplus
      const totalExpensesUpdate = Object.values(updatedCustomer.expenses).reduce((sum, exp) => sum + exp, 0);
      updatedCustomer.monthlySurplus = updatedCustomer.monthlySalary - totalExpensesUpdate;
      // Regenerate patterns and recommendations
      updatedCustomer.patterns = generatePatterns(updatedCustomer);
      updatedCustomer.recommendations = generateRecommendations(updatedCustomer);
      
      const updatedCustomers = [...state.customers];
      updatedCustomers[action.payload.index] = updatedCustomer;
      return { ...state, customers: updatedCustomers, bankAnalytics: calculateAnalytics(updatedCustomers) };
    case 'ADD_TRANSACTION':
      const customerWithTransaction = { ...state.customers[action.payload.customerIndex] };
      customerWithTransaction.transactionHistory = [action.payload.transaction, ...customerWithTransaction.transactionHistory];
      const customersWithTransaction = [...state.customers];
      customersWithTransaction[action.payload.customerIndex] = customerWithTransaction;
      return { ...state, customers: customersWithTransaction };
    case 'APPROVE_RECOMMENDATION': {
      const customerWithApproval = { ...state.customers[action.payload.customerIndex] };
      const recIndex = customerWithApproval.recommendations.findIndex((candidate) => candidate.id === action.payload.recId);
      if (recIndex === -1) return state;
      const rec = { ...customerWithApproval.recommendations[recIndex], approved: true, automated: action.payload.automated };
      const updatedRecommendations = [...customerWithApproval.recommendations];
      updatedRecommendations[recIndex] = rec;
      customerWithApproval.recommendations = updatedRecommendations;
      if (action.payload.automated) {
        customerWithApproval.automationRules = [...customerWithApproval.automationRules, { id: rec.id, type: rec.action, enabled: true }];
      }
      const customersWithApproval = [...state.customers];
      customersWithApproval[action.payload.customerIndex] = customerWithApproval;
      return { ...state, customers: customersWithApproval };
    }
    case 'EXECUTE_RECOMMENDATION': {
      const customerForExecution = { ...state.customers[action.payload.customerIndex] };
      const recIndex = customerForExecution.recommendations.findIndex((candidate) => candidate.id === action.payload.recId);
      if (recIndex === -1) return state;
      const recToExecute = customerForExecution.recommendations[recIndex];
      const now = new Date().toLocaleDateString();
      let executed = false;

      if (recToExecute.id === 'emergency-savings') {
        const transferAmount = Math.min(500, customerForExecution.balances.bank);
        customerForExecution.balances.bank -= transferAmount;
        customerForExecution.balances.savings += transferAmount;
        customerForExecution.transactionHistory = [{ date: now, description: 'Transfer to emergency savings', amount: transferAmount, type: 'debit' }, ...customerForExecution.transactionHistory];
        executed = true;
      } else if (recToExecute.id === 'rebalance-crypto') {
        const transferAmount = Math.min(500, customerForExecution.balances.coinbase);
        customerForExecution.balances.coinbase -= transferAmount;
        customerForExecution.balances.robinhood += transferAmount;
        customerForExecution.transactionHistory = [{ date: now, description: 'Rebalance crypto to stocks', amount: transferAmount, type: 'debit' }, ...customerForExecution.transactionHistory];
        executed = true;
      } else if (recToExecute.id === 'invest-surplus') {
        const transferAmount = Math.min(customerForExecution.monthlySurplus, 500);
        if (transferAmount > 0) {
          customerForExecution.balances.bank -= transferAmount;
          customerForExecution.balances.robinhood += transferAmount;
          customerForExecution.transactionHistory = [{ date: now, description: 'Invested monthly surplus', amount: transferAmount, type: 'debit' }, ...customerForExecution.transactionHistory];
          executed = true;
        }
      } else if (recToExecute.id === 'reallocate-paypal') {
        const transferAmount = Math.min(customerForExecution.balances.paypal, 500);
        customerForExecution.balances.paypal -= transferAmount;
        customerForExecution.balances.bank += transferAmount;
        customerForExecution.transactionHistory = [{ date: now, description: 'Reallocated PayPal funds', amount: transferAmount, type: 'credit' }, ...customerForExecution.transactionHistory];
        executed = true;
      } else if (recToExecute.id === 'reduce-expenses' || recToExecute.id === 'jane-travel' || recToExecute.id === 'william-subscriptions' || recToExecute.id === 'hayley-stabilize') {
        customerForExecution.expenses.miscellaneous = Math.max(0, customerForExecution.expenses.miscellaneous - 200);
        customerForExecution.transactionHistory = [{ date: now, description: 'Reduced discretionary expenses', amount: 200, type: 'credit' }, ...customerForExecution.transactionHistory];
        executed = true;
      } else if (recToExecute.id === 'chris-etf') {
        const transferAmount = Math.min(1000, customerForExecution.balances.bank);
        customerForExecution.balances.bank -= transferAmount;
        customerForExecution.balances.savings += transferAmount;
        customerForExecution.transactionHistory = [{ date: now, description: 'Allocated savings to ETFs', amount: transferAmount, type: 'debit' }, ...customerForExecution.transactionHistory];
        executed = true;
      } else {
        customerForExecution.transactionHistory = [{ date: now, description: `Executed: ${recToExecute.action}`, amount: 0, type: 'credit' }, ...customerForExecution.transactionHistory];
      }

      if (executed) {
        customerForExecution.riskScore = Math.max(0, Math.min(100, customerForExecution.riskScore - 5));
        customerForExecution.investmentReadiness = Math.max(0, Math.min(100, customerForExecution.investmentReadiness + 5));
      }

      const totalExpensesExecution = Object.values(customerForExecution.expenses).reduce((sum, exp) => sum + exp, 0);
      customerForExecution.monthlySurplus = customerForExecution.monthlySalary - totalExpensesExecution;

      const customersWithExecution = [...state.customers];
      customersWithExecution[action.payload.customerIndex] = customerForExecution;
      return { ...state, customers: customersWithExecution, bankAnalytics: calculateAnalytics(customersWithExecution) };
    }

    case 'UPDATE_ANALYTICS':
      return { ...state, bankAnalytics: calculateAnalytics(state.customers) };
    default:
      return state;
  }
};

const SimulationContext = createContext<{
  state: SimulationState;
  dispatch: React.Dispatch<SimulationAction>;
} | null>(null);

export const SimulationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(simulationReducer, initialState);

  return (
    <SimulationContext.Provider value={{ state, dispatch }}>
      {children}
    </SimulationContext.Provider>
  );
};

export const useSimulation = () => {
  const context = useContext(SimulationContext);
  if (!context) {
    throw new Error('useSimulation must be used within a SimulationProvider');
  }
  return context;
};