import React from 'react';

const AdminPanel = () => {
  const pendingVendors = [
    { id: 1, name: "Ali Ahmed", shop: "Ali Traders", email: "ali@test.com" },
    { id: 2, name: "Sara Khan", shop: "Sara Boutique", email: "sara@test.com" }
  ];

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-blue-600">
          <p className="text-gray-500 font-medium">Total Vendors</p>
          <h3 className="text-3xl font-bold">24</h3>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-green-600">
          <p className="text-gray-500 font-medium">Active Products</p>
          <h3 className="text-3xl font-bold">142</h3>
        </div>
      </div>

      <h2 className="text-xl font-bold text-gray-700 mb-4">Pending Vendor Approvals</h2>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Shop Name</th>
              <th className="p-4 text-left">Vendor Name</th>
              <th className="p-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {pendingVendors.map(v => (
              <tr key={v.id}>
                <td className="p-4 font-bold">{v.shop}</td>
                <td className="p-4">{v.name}</td>
                <td className="p-4 space-x-2">
                  <button className="bg-green-600 text-white px-3 py-1 rounded">Approve</button>
                  <button className="bg-red-600 text-white px-3 py-1 rounded">Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPanel;