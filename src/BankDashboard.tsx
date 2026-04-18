import React from 'react';
import { motion } from 'framer-motion';
import { useSimulation } from './SimulationContext';

const BankDashboard: React.FC = () => {
  const { state } = useSimulation();

  return (
    <div className="dashboard">
      <header>
        <h1>Bank Analytics Dashboard</h1>
        <p>Institutional Insights - Aggregated Data (No Individual Customer Information)</p>
      </header>

      <main>
        <section id="bank-analytics" className="fade-in-up">
          <h2>Customer Behavior Analytics</h2>
          <div id="analytics-insights">
            <motion.div className="insight" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
              <h3>Travel Spending Spikes</h3>
              <p>{state.bankAnalytics.travelSpendersPercentage}%</p>
              <small>Customers with frequent travel spending patterns</small>
            </motion.div>
            <motion.div className="insight" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.1 }}>
              <h3>Idle PayPal Balances</h3>
              <p>{state.bankAnalytics.idlePaypalPercentage}%</p>
              <small>Customers with low PayPal utilization</small>
            </motion.div>
            <motion.div className="insight" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.2 }}>
              <h3>Ready for ETF Products</h3>
              <p>{state.bankAnalytics.etfReadyPercentage}%</p>
              <small>Customers with high savings but no investments</small>
            </motion.div>
            <motion.div className="insight" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.3 }}>
              <h3>Emergency Liquidity Risk</h3>
              <p>{state.bankAnalytics.emergencyRiskPercentage}%</p>
              <small>Customers with insufficient emergency savings</small>
            </motion.div>
            <motion.div className="insight" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.4 }}>
              <h3>Increasing Crypto Exposure</h3>
              <p>{state.bankAnalytics.cryptoIncreasingPercentage}%</p>
              <small>Customers actively investing in cryptocurrency</small>
            </motion.div>
          </div>
        </section>

        <section id="strategic-recommendations" className="fade-in-up">
          <h2>Strategic Bank Recommendations</h2>
          <div className="strategy-cards">
            <motion.div className="strategy-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h3>Travel Reward Cards</h3>
              <p>Target {state.bankAnalytics.travelSpendersPercentage}% of customers with travel spending patterns</p>
              <p className="impact">Potential Revenue: High</p>
            </motion.div>
            <motion.div className="strategy-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
              <h3>ETF Savings Plans</h3>
              <p>Promote to {state.bankAnalytics.etfReadyPercentage}% of customers with idle savings</p>
              <p className="impact">Potential Revenue: Very High</p>
            </motion.div>
            <motion.div className="strategy-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
              <h3>Emergency Liquidity Products</h3>
              <p>Offer to {state.bankAnalytics.emergencyRiskPercentage}% of customers at risk</p>
              <p className="impact">Risk Mitigation: Critical</p>
            </motion.div>
            <motion.div className="strategy-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
              <h3>Crypto Education Programs</h3>
              <p>Educate {state.bankAnalytics.cryptoIncreasingPercentage}% of crypto-active customers</p>
              <p className="impact">Customer Retention: Medium</p>
            </motion.div>
          </div>
        </section>

        <section id="market-overview" className="fade-in-up">
          <h2>Market Overview</h2>
          <div className="overview-stats">
            <motion.div className="stat" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
              <h3>Total Customers</h3>
              <p className="large-number">{state.customers.length}</p>
            </motion.div>
            <motion.div className="stat" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.1 }}>
              <h3>Average Risk Score</h3>
              <p className="large-number">{Math.round(state.customers.reduce((sum, c) => sum + c.riskScore, 0) / state.customers.length)}</p>
            </motion.div>
            <motion.div className="stat" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.2 }}>
              <h3>Average Investment Readiness</h3>
              <p className="large-number">{Math.round(state.customers.reduce((sum, c) => sum + c.investmentReadiness, 0) / state.customers.length)}</p>
            </motion.div>
            <motion.div className="stat" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.3 }}>
              <h3>Total Assets Under Management</h3>
              <p className="large-number">${state.customers.reduce((sum, c) => sum + Object.values(c.balances).reduce((s, b) => s + b, 0), 0).toLocaleString()}</p>
            </motion.div>
          </div>
        </section>

        <section id="analytics-charts" className="fade-in-up">
          <h2>Institutional Charts</h2>
          <div className="chart-grid">
            {[
              { label: 'Travel Spikes', value: state.bankAnalytics.travelSpendersPercentage, color: '#667eea' },
              { label: 'Idle PayPal Usage', value: state.bankAnalytics.idlePaypalPercentage, color: '#2563eb' },
              { label: 'ETF Readiness', value: state.bankAnalytics.etfReadyPercentage, color: '#0ea5e9' },
              { label: 'Liquidity Risk', value: state.bankAnalytics.emergencyRiskPercentage, color: '#f59e0b' },
              { label: 'Crypto Exposure', value: state.bankAnalytics.cryptoIncreasingPercentage, color: '#14b8a6' }
            ].map(item => (
              <motion.div key={item.label} className="chart-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <div className="chart-row-header">
                  <strong>{item.label}</strong>
                  <span>{item.value}%</span>
                </div>
                <div className="chart-bar"><div className="chart-bar-fill" style={{ width: `${item.value}%`, backgroundColor: item.color }} /></div>
              </motion.div>
            ))}
          </div>

          <div className="chart-grid">
            <motion.div className="chart-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
              <h3>Asset Distribution</h3>
              <div className="pie-chart">
                {(() => {
                  const totalAssets = state.customers.reduce((sum, c) => sum + Object.values(c.balances).reduce((s, b) => s + b, 0), 0);
                  const bankAssets = state.customers.reduce((sum, c) => sum + c.balances.bank, 0);
                  const robinhoodAssets = state.customers.reduce((sum, c) => sum + c.balances.robinhood, 0);
                  const coinbaseAssets = state.customers.reduce((sum, c) => sum + c.balances.coinbase, 0);
                  const paypalAssets = state.customers.reduce((sum, c) => sum + c.balances.paypal, 0);
                  const savingsAssets = state.customers.reduce((sum, c) => sum + c.balances.savings, 0);

                  const bankPercent = (bankAssets / totalAssets) * 100;
                  const robinhoodPercent = (robinhoodAssets / totalAssets) * 100;
                  const coinbasePercent = (coinbaseAssets / totalAssets) * 100;
                  const paypalPercent = (paypalAssets / totalAssets) * 100;
                  const savingsPercent = (savingsAssets / totalAssets) * 100;

                  return (
                    <svg width="200" height="200" viewBox="0 0 200 200">
                      <circle cx="100" cy="100" r="80" fill="none" stroke="#e2e8f0" strokeWidth="20" />
                      <circle cx="100" cy="100" r="80" fill="none" stroke="#667eea" strokeWidth="20" strokeDasharray={`${bankPercent * 5.026} 502.6`} strokeDashoffset="0" />
                      <circle cx="100" cy="100" r="80" fill="none" stroke="#10b981" strokeWidth="20" strokeDasharray={`${robinhoodPercent * 5.026} 502.6`} strokeDashoffset={`${-bankPercent * 5.026}`} />
                      <circle cx="100" cy="100" r="80" fill="none" stroke="#f59e0b" strokeWidth="20" strokeDasharray={`${coinbasePercent * 5.026} 502.6`} strokeDashoffset={`${-(bankPercent + robinhoodPercent) * 5.026}`} />
                      <circle cx="100" cy="100" r="80" fill="none" stroke="#ef4444" strokeWidth="20" strokeDasharray={`${paypalPercent * 5.026} 502.6`} strokeDashoffset={`${-(bankPercent + robinhoodPercent + coinbasePercent) * 5.026}`} />
                      <circle cx="100" cy="100" r="80" fill="none" stroke="#8b5cf6" strokeWidth="20" strokeDasharray={`${savingsPercent * 5.026} 502.6`} strokeDashoffset={`${-(bankPercent + robinhoodPercent + coinbasePercent + paypalPercent) * 5.026}`} />
                    </svg>
                  );
                })()}
              </div>
              <div className="pie-legend">
                <div><span style={{ backgroundColor: '#667eea' }}></span> Bank</div>
                <div><span style={{ backgroundColor: '#10b981' }}></span> Robinhood</div>
                <div><span style={{ backgroundColor: '#f59e0b' }}></span> Coinbase</div>
                <div><span style={{ backgroundColor: '#ef4444' }}></span> PayPal</div>
                <div><span style={{ backgroundColor: '#8b5cf6' }}></span> Savings</div>
              </div>
            </motion.div>

            <motion.div className="chart-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
              <h3>Risk Score Trends</h3>
              <div className="line-chart">
                <svg width="300" height="150" viewBox="0 0 300 150">
                  {state.customers.map((customer, index) => {
                    const x = (index / (state.customers.length - 1)) * 280 + 10;
                    const y = 140 - (customer.riskScore / 100) * 120;
                    return (
                      <circle key={index} cx={x} cy={y} r="4" fill="#667eea" />
                    );
                  })}
                  {state.customers.map((customer, index) => {
                    if (index === 0) return null;
                    const x1 = ((index - 1) / (state.customers.length - 1)) * 280 + 10;
                    const y1 = 140 - (state.customers[index - 1].riskScore / 100) * 120;
                    const x2 = (index / (state.customers.length - 1)) * 280 + 10;
                    const y2 = 140 - (customer.riskScore / 100) * 120;
                    return (
                      <line key={`line-${index}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#667eea" strokeWidth="2" />
                    );
                  })}
                </svg>
              </div>
              <p>Customer risk scores across the portfolio</p>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default BankDashboard;