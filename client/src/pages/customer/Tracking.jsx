import { useState, useEffect, useCallback } from "react";
import { Link, useSearchParams } from "react-router";
import api from "../../services/api";
import "./Tracking.css";
function Tracking() {
  const [searchParams] = useSearchParams();
  const productId = Number(searchParams.get("productId"));
  const status = searchParams.get("status");
  const [product, setProduct] = useState({});

  const width = {
    PENDING: "10%",
    CONFIRMED: "40%",
    SHIPPED: "70%",
    DELIVERED: "95%",
  };

  const loadProduct = useCallback(async () => {
    try {
      const res = await api.get(`/api/products/${productId}`);

      setProduct(res?.data?.product || []);
    } catch (error) {
      console.log(error?.response?.data);
    }
  }, []);

  useEffect(() => {
    loadProduct();
  }, [loadProduct]);
  return (
    <div className="js-order-tracking order-tracking">
      <Link className="back-to-orders-link link-primary" to="/orders">
        View all orders
      </Link>

      <div className="delivery-date" data-testid="delivery-date-message">
        Arriving on Monday, November 30
      </div>

      <div className="product-info" data-testid="product-name">
        {product?.name}
      </div>

      <div className="product-info">Quantity: {product?.stockQuantity}</div>

      <img
        className="product-image"
        alt="Product"
        src={`http://localhost:3000/${product?.images?.[0]?.imageUrl}`}
      />

      <div className="progress-labels-container">
        <div className="progress-label">Pending</div>
        <div className="progress-label">Confirmed</div>
        <div className="progress-label">Shipped</div>
        <div
          className="progress-label current-status-label"
          data-testid="current-status"
        >
          Deliverd
        </div>
      </div>

      <div className="progress-bar-container">
        <div
          className="js-progress-bar progress-bar"
          data-testid="progress-bar"
          style={{ width: width[status] }}
        ></div>
      </div>
    </div>
  );
}

export default Tracking;
