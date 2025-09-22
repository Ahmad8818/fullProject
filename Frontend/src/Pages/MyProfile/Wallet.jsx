import React, { useState } from 'react';


const Wallet = () => {
  const [balance, setBalance] = useState(38.00);
  const [transactions, setTransactions] = useState([
    { id: 1, type: 'Deposit', amount: 20.00, date: '2023-01-15' },
    { id: 2, type: 'Withdrawal', amount: 10.00, date: '2023-01-10' },
    { id: 3, type: 'Deposit', amount: 50.00, date: '2023-01-05' },
  ]);

  const handleAddFunds = () => {
    const amount = parseFloat(prompt('Enter amount to add:'));
    if (!isNaN(amount) && amount > 0) {
      setBalance(prevBalance => prevBalance + amount);
      setTransactions(prevTransactions => [
        { id: Date.now(), type: 'Deposit', amount, date: new Date().toISOString().slice(0, 10) },
        ...prevTransactions,
      ]);
    } else if (amount <= 0) {
      // Using a custom message box instead of alert()
      alert('Please enter a positive amount.'); // This should be replaced with a custom modal
    }
  };

  const handleWithdrawFunds = () => {
    const amount = parseFloat(prompt('Enter amount to withdraw:'));
    if (!isNaN(amount) && amount > 0) {
      if (balance >= amount) {
        setBalance(prevBalance => prevBalance - amount);
        setTransactions(prevTransactions => [
          { id: Date.now(), type: 'Withdrawal', amount, date: new Date().toISOString().slice(0, 10) },
          ...prevTransactions,
        ]);
      } else {
        // Using a custom message box instead of alert()
        alert('Insufficient balance.'); // This should be replaced with a custom modal
      }
    } else if (amount <= 0) {
      // Using a custom message box instead of alert()
      alert('Please enter a positive amount.'); // This should be replaced with a custom modal
    }
  };

  return (
    <div className="bg-white !p-6 rounded-lg shadow-md">
      <h3 className="text-2xl font-bold text-gray-800 !mb-4">My Wallet</h3>

      {/* Current Balance */}
      <div className="!mb-6 !p-4 bg-blue-50 rounded-lg flex items-center justify-between">
        <div className="flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600 !mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <div>
            <p className="text-sm text-gray-600">Current Balance</p>
            <p className="text-3xl font-bold text-blue-800">${balance.toFixed(2)}</p>
          </div>
        </div>
        <div className="flex !space-x-3">
          <button
            onClick={handleAddFunds}
            className="!px-4 !py-2 bg-green-500 text-white rounded-lg shadow-md hover:bg-green-600 transition-colors duration-200"
          >
            Add Funds
          </button>
          <button
            onClick={handleWithdrawFunds}
            className="!px-4 !py-2 bg-red-500 text-white rounded-lg shadow-md hover:bg-red-600 transition-colors duration-200"
          >
            Withdraw
          </button>
        </div>
      </div>

      {/* Transaction History */}
      <h4 className="text-xl font-semibold text-gray-800 mb-3">Transaction History</h4>
      {transactions.length > 0 ? (
        <div className="bg-gray-50 rounded-lg overflow-hidden shadow-sm">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th scope="col" className="!px-6 !py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th scope="col" className="!px-6 !py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th scope="col" className="!px-6 !py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {transactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td className="!px-6 !py-4 whitespace-nowrap">
                    <span className={`!px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      transaction.type === 'Deposit' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {transaction.type}
                    </span>
                  </td>
                  <td className="!px-6 !py-4 whitespace-nowrap text-sm text-gray-900">
                    {transaction.type === 'Deposit' ? '+' : '-'}${transaction.amount.toFixed(2)}
                  </td>
                  <td className="!px-6 !py-4 whitespace-nowrap text-sm text-gray-500">
                    {transaction.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-gray-600 text-center !py-4">No transactions yet.</p>
      )}
    </div>
  );
};
export default Wallet