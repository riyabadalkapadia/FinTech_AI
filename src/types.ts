export interface Customer {
  name: string;
  annualIncome: number;
  monthlySalary: number;
  expenses: {
    rent: number;
    utilitiesGroceries: number;
    carInsurance: number;
    healthInsurance: number;
    miscellaneous: number;
  };
  balances: {
    bank: number;
    paypal: number;
    robinhood: number;
    coinbase: number;
    savings: number;
  };
  transactionHistory: Transaction[];
  patterns: string[];
  recommendations: Recommendation[];
  automationRules: AutomationRule[];
  monthlySurplus: number;
  riskScore: number;
  investmentReadiness: number;
}

export interface Transaction {
  date: string;
  description: string;
  amount: number;
  type: 'credit' | 'debit';
}

export interface Recommendation {
  id: string;
  action: string;
  reason: string;
  outcome: string;
  approved: boolean;
  automated: boolean;
}

export interface AutomationRule {
  id: string;
  type: string;
  enabled: boolean;
  params?: any;
}

export interface BankAnalytics {
  travelSpendersPercentage: number;
  idlePaypalPercentage: number;
  etfReadyPercentage: number;
  emergencyRiskPercentage: number;
  cryptoIncreasingPercentage: number;
}