import React from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Navigate import kiya

const ProductCard = ({ product, onAdd }) => {
  const navigate = useNavigate(); // 2. Hook initialize kiya

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition group">
      
      {/* IMAGE PAR CLICK: Ye line nechy dekhein */}
      <div 
        className="relative overflow-hidden cursor-pointer" 
        onClick={() => navigate(`/product/${product.id}`)} // <--- YAHAN PASTE KIYA
      >
        <img 
          src={product.image} 
          className="w-full h-48 object-cover group-hover:scale-110 transition duration-500" 
          alt={product.name} 
        />
      </div>
      
      <div className="p-4">
        <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">
          {product.category}
        </span>

        {/* NAAM PAR CLICK: Yahan bhi paste kar diya taake naam se bhi page khule */}
        <h3 
          className="text-lg font-bold text-gray-800 mt-1 truncate cursor-pointer hover:text-blue-600"
          onClick={() => navigate(`/product/${product.id}`)} // <--- YAHAN BHI PASTE KIYA
        >
          {product.name}
        </h3>

        <p className="text-xs text-gray-400 mb-4">Vendor: {product.vendor}</p>
        
        <div className="flex items-center justify-between border-t pt-4">
          <span className="text-xl font-black text-gray-900">
            Rs. {product.price}
          </span>
          
          <button 
            onClick={onAdd} 
            className="bg-gray-900 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-blue-600 transition active:scale-95"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;