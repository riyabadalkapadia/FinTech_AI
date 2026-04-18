import React from 'react';
import { motion } from 'framer-motion';
import { useSimulation } from './SimulationContext';

const CustomerDashboard: React.FC = () => {
  const { state, dispatch } = useSimulation();
  const customer = state.customers[state.currentCustomerIndex];

  const handleCustomerChange = (index: number) => {
    dispatch({ type: 'SET_CURRENT_CUSTOMER', payload: index });
  };

  const handleTransaction = (type: string, amount: number) => {
    const newCustomer = { ...customer };
    const date = new Date().toLocaleDateString();

    let transactionDescription = '';
    let transactionType: 'credit' | 'debit' = 'debit';
    const transactionAmount = amount;

    switch (type) {
      case 'salary':
        newCustomer.balances.bank += amount;
        transactionDescription = 'Salary received';
        transactionType = 'credit';
        break;
      case 'purchase':
        if (newCustomer.balances.bank >= amount) {
          newCustomer.balances.bank -= amount;
          transactionDescription = 'Purchase';
        } else {
          alert('Insufficient funds');
          return;
        }
        break;
      case 'invest-stocks':
        if (newCustomer.balances.bank >= amount) {
          newCustomer.balances.bank -= amount;
          newCustomer.balances.robinhood += amount;
          transactionDescription = 'Stock investment';
        } else {
          alert('Insufficient funds');
          return;
        }
        break;
      case 'invest-crypto':
        if (newCustomer.balances.bank >= amount) {
          newCustomer.balances.bank -= amount;
          newCustomer.balances.coinbase += amount;
          transactionDescription = 'Crypto investment';
        } else {
          alert('Insufficient funds');
          return;
        }
        break;
      case 'sell-stocks':
        if (newCustomer.balances.robinhood >= amount) {
          newCustomer.balances.robinhood -= amount;
          newCustomer.balances.bank += amount;
          transactionDescription = 'Stock sale';
          transactionType = 'credit';
        } else {
          alert('Insufficient stocks');
          return;
        }
        break;
      case 'sell-crypto':
        if (newCustomer.balances.coinbase >= amount) {
          newCustomer.balances.coinbase -= amount;
          newCustomer.balances.bank += amount;
          transactionDescription = 'Crypto sale';
          transactionType = 'credit';
        } else {
          alert('Insufficient crypto');
          return;
        }
        break;
      case 'subscription':
        if (newCustomer.balances.paypal >= amount) {
          newCustomer.balances.paypal -= amount;
          transactionDescription = 'Subscription payment';
        } else {
          alert('Insufficient PayPal balance');
          return;
        }
        break;
      case 'travel':
        if (newCustomer.balances.bank >= amount) {
          newCustomer.balances.bank -= amount;
          transactionDescription = 'Travel spending';
        } else {
          alert('Insufficient funds');
          return;
        }
        break;
      case 'emergency':
        if (newCustomer.balances.bank >= amount) {
          newCustomer.balances.bank -= amount;
          transactionDescription = 'Medical emergency';
        } else {
          alert('Insufficient funds');
          return;
        }
        break;
    }

    if (transactionDescription) {
      newCustomer.transactionHistory = [
        { date, description: transactionDescription, amount: transactionAmount, type: transactionType },
        ...newCustomer.transactionHistory
      ];
    }

    // Recalculate surplus and scores
    const totalExpenses = Object.values(newCustomer.expenses).reduce((sum, exp) => sum + exp, 0);
    newCustomer.monthlySurplus = newCustomer.monthlySalary - totalExpenses;
    newCustomer.riskScore = Math.max(0, Math.min(100, newCustomer.riskScore + (type === 'emergency' ? 10 : -2)));
    newCustomer.investmentReadiness = Math.max(0, Math.min(100, newCustomer.investmentReadiness + (['invest-stocks', 'invest-crypto'].includes(type) ? 5 : -1)));

    dispatch({ type: 'UPDATE_CUSTOMER', payload: { index: state.currentCustomerIndex, customer: newCustomer } });
  };

  const approveRecommendation = (recId: string, automated: boolean) => {
    dispatch({ type: 'APPROVE_RECOMMENDATION', payload: { customerIndex: state.currentCustomerIndex, recId, automated } });
    dispatch({ type: 'EXECUTE_RECOMMENDATION', payload: { customerIndex: state.currentCustomerIndex, recId } });
    const rec = customer.recommendations.find((rec) => rec.id === recId);
    if (automated && rec) {
      alert(`Automatic financial rule activated: ${rec.action}`);
    }
  };

  return (
    <div className="dashboard">
      <header>
        <h1>Meely - AI Financial Behavior Intelligence Simulator</h1>
        <p>Demo Prototype for Unified Financial Operating System</p>
      </header>

      <main>
        <section id="customer-selector" className="fade-in-up">
          <label htmlFor="customer-select">Select Customer:</label>
          <select
            id="customer-select"
            value={state.currentCustomerIndex}
            onChange={(e) => handleCustomerChange(parseInt(e.target.value))}
          >
            {state.customers.map((cust, index) => (
              <option key={index} value={index}>{cust.name}</option>
            ))}
          </select>
        </section>

        <section id="overview" className="fade-in-up">
          <motion.div id="income-expenses" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h2>Income & Expenses</h2>
            <p><strong>Annual Income:</strong> ${customer.annualIncome.toLocaleString()}</p>
            <p><strong>Monthly Salary:</strong> ${customer.monthlySalary.toLocaleString()}</p>
            <p><strong>Rent:</strong> ${customer.expenses.rent}</p>
            <p><strong>Utilities + Groceries:</strong> ${customer.expenses.utilitiesGroceries}</p>
            <p><strong>Car + Insurance:</strong> ${customer.expenses.carInsurance}</p>
            <p><strong>Health Insurance:</strong> ${customer.expenses.healthInsurance}</p>
            <p><strong>Miscellaneous:</strong> ${customer.expenses.miscellaneous}</p>
            <p><strong>Monthly Surplus:</strong> ${customer.monthlySurplus}</p>
            <p><strong>Risk Score:</strong> {customer.riskScore}/100</p>
            <p><strong>Investment Readiness:</strong> {customer.investmentReadiness}/100</p>
          </motion.div>
          <motion.div id="balances" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
            <h2>Account Balances</h2>
            <div className="balance-cards">
              {Object.entries(customer.balances).map(([account, balance]) => (
                <motion.div key={account} className="balance-card" whileHover={{ scale: 1.05 }}>
                  <h3>{account.charAt(0).toUpperCase() + account.slice(1)}</h3>
                  <p>${balance.toLocaleString()}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        <section id="transaction-history" className="fade-in-up">
          <h2>Transaction History</h2>
          <div id="history-list">
            {customer.transactionHistory.slice(0, 10).map((tx, index) => (
              <motion.div key={index} className="transaction" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: index * 0.1 }}>
                <span>{tx.date} - {tx.description}</span>
                <span className={tx.type === 'credit' ? 'credit' : 'debit'}>
                  {tx.type === 'credit' ? '+' : '-'}${tx.amount}
                </span>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="ml-patterns" className="fade-in-up">
          <h2>Machine Learning Detected Patterns</h2>
          <div id="patterns-list">
            {customer.patterns.map((pattern, index) => (
              <motion.div key={index} className="pattern" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }}>
                {pattern}
              </motion.div>
            ))}
          </div>
        </section>

        <section id="ai-recommendations" className="fade-in-up">
          <h2>AI Recommendations</h2>
          <div id="recommendations-list">
            {customer.recommendations.filter(rec => !rec.approved).map((rec, index) => (
              <motion.div key={rec.id} className="recommendation" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                <div><strong>Action:</strong> {rec.action}</div>
                <div><strong>Reason:</strong> {rec.reason}</div>
                <div><strong>Projected Outcome:</strong> {rec.outcome}</div>
                <div className="recommendation-actions">
                  <button onClick={() => approveRecommendation(rec.id, false)}>Approve Once</button>
                  <button onClick={() => approveRecommendation(rec.id, true)}>Approve and Automate</button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="automation-rules" className="fade-in-up">
          <h2>Automation Rules</h2>
          {customer.automationRules.length > 0 ? (
            <div id="automation-list">
              {customer.automationRules.map((rule) => (
                <motion.div key={rule.id} className="automation-rule" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                  <div><strong>{rule.type}</strong></div>
                  <div>Status: {rule.enabled ? 'Enabled' : 'Disabled'}</div>
                </motion.div>
              ))}
            </div>
          ) : (
            <p>No automation rules active yet.</p>
          )}
        </section>

        <section id="simulation-controls" className="fade-in-up">
          <h2>Simulation Controls</h2>
          <div className="button-grid">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => handleTransaction('salary', customer.monthlySalary)}>Receive Salary</motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => handleTransaction('purchase', 500)}>Make Purchase ($500)</motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => handleTransaction('invest-stocks', 1000)}>Invest in Stocks ($1000)</motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => handleTransaction('invest-crypto', 500)}>Invest in Crypto ($500)</motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => handleTransaction('sell-stocks', 1000)}>Sell Stocks ($1000)</motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => handleTransaction('sell-crypto', 500)}>Sell Crypto ($500)</motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => handleTransaction('subscription', 50)}>Pay Subscription ($50)</motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => handleTransaction('travel', 1000)}>Travel Spending ($1000)</motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => handleTransaction('emergency', 3000)}>Medical Emergency ($3000)</motion.button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default CustomerDashboard;