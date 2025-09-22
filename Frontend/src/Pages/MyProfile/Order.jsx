import React, { useState } from 'react';




const Order = () => {
  const [orders, setOrders] = useState([
    { id: 'ORD001', date: '2023-07-20', status: 'Delivered', total: 125.50 },
    { id: 'ORD002', date: '2023-07-15', status: 'Processing', total: 75.00 },
    { id: 'ORD003', date: '2023-07-10', status: 'Shipped', total: 200.00 },
    { id: 'ORD004', date: '2023-07-01', status: 'Cancelled', total: 50.00 },
  ]);

  return (
    <div className="bg-white !p-6 rounded-lg shadow-md ">
      <h3 className="text-2xl font-bold text-gray-800 !mb-4">My Orders</h3>

      {orders.length > 0 ? (
        <div className="bg-gray-50 rounded-lg overflow-hidden shadow-sm">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th scope="col" className="!px-6 !py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Order ID
                </th>
                <th scope="col" className="!px-6 !py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th scope="col" className="!px-6 !py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="!px-6 !py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="!px-6 !py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {order.id}
                  </td>
                  <td className="!px-6 !py-4 whitespace-nowrap text-sm text-gray-500">
                    {order.date}
                  </td>
                  <td className="!px-6 !py-4 whitespace-nowrap">
                    <span className={`!px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                      order.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' :
                      order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="!px-6 !py-4 whitespace-nowrap text-sm text-gray-900">
                    ${order.total.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-gray-600 text-center !py-4">No orders found.</p>
      )}
    </div>
  );
};
export default Order;