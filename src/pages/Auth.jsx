import React, { useState } from 'react';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState('customer'); // Default role

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        {/* Tab Switcher */}
        <div className="flex mb-8 bg-gray-100 rounded-lg p-1">
          <button 
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-2 text-sm font-bold rounded-md transition ${isLogin ? 'bg-white shadow text-blue-600' : 'text-gray-500'}`}
          >
            Login
          </button>
          <button 
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-2 text-sm font-bold rounded-md transition ${!isLogin ? 'bg-white shadow text-blue-600' : 'text-gray-500'}`}
          >
            Register
          </button>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          {isLogin ? 'Welcome Back!' : 'Create Account'}
        </h2>

        <form className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-700">Full Name</label>
              <input type="text" className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Muhammad Tariq" />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700">Email Address</label>
            <input type="email" className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none" placeholder="test@example.com" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input type="password" className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none" placeholder="••••••••" />
          </div>

          {/* Role Selection (Only for Register) */}
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-700">Register as:</label>
              <select 
                value={role} 
                onChange={(e) => setRole(e.target.value)}
                className="w-full mt-1 p-2 border border-gray-300 rounded-md bg-white outline-none"
              >
                <option value="customer">Customer</option>
                <option value="vendor">Vendor (Seller)</option>
              </select>
            </div>
          )}

          {/* Vendor specific field */}
          {!isLogin && role === 'vendor' && (
            <div>
              <label className="block text-sm font-medium text-gray-700">Shop Name</label>
              <input type="text" className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Tariq Electronics" />
            </div>
          )}

          <button type="button" className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition mt-4">
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Auth;