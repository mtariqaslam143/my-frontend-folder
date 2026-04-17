import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const ProductDetail = ({ onAdd }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data
  const product = {
    id: id,
    name: "Premium Smart Watch",
    price: 3500,
    category: "Electronics",
    vendorName: "Tariq Tech Solutions", 
    vendorLocation: "Lahore, Pakistan",
    vendorRating: "4.9/5",
    description: "Ye aik behtareen quality ki smart watch hai jis mein heart rate monitor aur water resistance features hain.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <button onClick={() => navigate(-1)} className="mb-6 text-blue-600 font-bold hover:underline">
        ← Back to Shop
      </button>

      <div className="flex flex-col md:flex-row gap-12 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        {/* Left: Product Image */}
        <div className="flex-1">
          <img src={product.image} className="w-full h-[450px] object-cover rounded-2xl" alt={product.name} />
        </div>

        {/* Right: Info Section */}
        <div className="flex-1 space-y-6">
          <h1 className="text-4xl font-black text-gray-800">{product.name}</h1>
          
          <div className="text-3xl font-black text-gray-900">
            Rs. {product.price}
          </div>

          {/* --- VENDOR SECTION STARTS --- */}
          {/* Maine yahan border-red-500 lagaya hai taake aapko door se dikhayi de */}
          <div className="p-6 rounded-2xl border-2 border-red-500 bg-red-50">
            <h4 className="font-bold text-red-700 mb-2 uppercase text-xs tracking-widest">Vendor Information</h4>
            <div className="space-y-1">
              <p className="text-xl font-black text-gray-800">{product.vendorName}</p>
              <p className="text-gray-600">📍 {product.vendorLocation}</p>
              <p className="text-green-600 font-bold">⭐ Rating: {product.vendorRating}</p>
            </div>
          </div>
          {/* --- VENDOR SECTION ENDS --- */}

          <p className="text-gray-600 leading-relaxed pt-4">
            {product.description}
          </p>

          <button 
            onClick={onAdd}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;