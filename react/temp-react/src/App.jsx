import { useState, useRef } from 'react';
import './TransactionForm.css';
import TransactionTable from './components/TransactionTable';

const App = () => {
  const tableRef = useRef(null);
  const [formData, setFormData] = useState({
    transactionType: 'credit',
    amount: '',
    description: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const requestBody = {
        description: formData.description,
        [formData.transactionType]: Number(formData.amount)
      };

      const response = await fetch('http://localhost:3000/api/transaction', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        throw new Error('Failed to create transaction');
      }

      const data = await response.json();
      console.log('Transaction created:', data);
      
      // Reset form after successful submission
      setFormData({
        transactionType: 'credit',
        amount: '',
        description: ''
      });
      
      // Refresh the transaction table
      if (tableRef.current && typeof tableRef.current.fetchTransactions === 'function') {
        tableRef.current.fetchTransactions();
      }
    } catch (err) {
      setError(err.message);
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="transaction-container">
        <div className="transaction-form">
          <h2>New Transaction</h2>
          {error && <div className="error-message">{error}</div>}
          <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Transaction Type</label>
            <div className="transaction-types">
              <label className={`transaction-type ${formData.transactionType === 'credit' ? 'active' : ''}`}>
                <input
                  type="radio"
                  name="transactionType"
                  value="credit"
                  checked={formData.transactionType === 'credit'}
                  onChange={handleInputChange}
                />
                Credit
              </label>
              <label className={`transaction-type ${formData.transactionType === 'debit' ? 'active' : ''}`}>
                <input
                  type="radio"
                  name="transactionType"
                  value="debit"
                  checked={formData.transactionType === 'debit'}
                  onChange={handleInputChange}
                />
                Debit
              </label>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="amount">Amount</label>
            <input
              type="number"
              id="amount"
              name="amount"
              value={formData.amount}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <input
              type="text"
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-save" disabled={isLoading}>
              {isLoading ? 'Saving...' : 'SAVE'}
            </button>
            <button type="button" className="btn-cancel" disabled={isLoading}>CANCEL</button>
          </div>
        </form>
        </div>
      </div>
      <TransactionTable ref={tableRef} />
    </div>
  );
};

export default App;