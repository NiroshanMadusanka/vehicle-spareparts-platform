import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    const fetchRecommendations = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/products/${id}/recommendations`
        );
        setRecommendations(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProduct();
    fetchRecommendations();
  }, [id]);

  if (!product) return <div>Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
        <p className="text-gray-700 mb-2">{product.description}</p>
        <p className="text-2xl font-semibold text-green-600 mb-2">
          ${product.price}
        </p>
        <p className="text-gray-600">Stock: {product.stock}</p>
        {product.images && product.images.length > 0 && (
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full max-w-md mt-4"
          />
        )}
      </div>

      {recommendations.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-4">Recommended Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendations.map((rec) => (
              <div key={rec._id} className="border p-4 rounded shadow">
                <Link to={`/product/${rec._id}`}>
                  <h3 className="text-lg font-semibold">{rec.name}</h3>
                  <p className="text-gray-700">${rec.price}</p>
                  {rec.images && rec.images.length > 0 && (
                    <img
                      src={rec.images[0]}
                      alt={rec.name}
                      className="w-full h-32 object-cover mt-2"
                    />
                  )}
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
