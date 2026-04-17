import React, { useState } from 'react';

const VendorDashboard = () => {
  const [products, setProducts] = useState([
    { id: 1, name: "Wireless Mouse", price: "1200", stock: 10, status: "Approved" }
  ]);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white p-6 hidden md:block">
        <h2 className="text-xl font-bold mb-8 text-blue-400">Vendor Panel</h2>
        <ul className="space-y-4">
          <li className="cursor-pointer hover:text-blue-400 font-medium">Dashboard</li>
          <li className="cursor-pointer text-blue-400 font-bold border-l-4 border-blue-400 pl-2">My Products</li>
          <li className="cursor-pointer hover:text-blue-400 font-medium">Orders List</li>
          <li className="cursor-pointer hover:text-blue-400 font-medium">Shop Profile</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Manage Products</h1>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-bold">
            + Add New Product
          </button>
        </div>

        {/* Product Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Product Name</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Price</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Stock</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 font-medium text-gray-800">{p.name}</td>
                  <td className="px-6 py-4 text-gray-600">Rs. {p.price}</td>
                  <td className="px-6 py-4 text-gray-600">{p.stock}</td>
                  <td className="px-6 py-4">
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 space-x-3">
                    <button className="text-blue-600 hover:underline font-medium">Edit</button>
                    <button className="text-red-600 hover:underline font-medium">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;