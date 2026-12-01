import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router";
import api from "../../../services/api";
import "./Order.css";

function Order() {
  const [order, setOrder] = useState([]);

  const loadOrders = useCallback(async () => {
    try {
      const res = await api.get("/api/orders/my-orders");
      setOrder(res?.data?.order || []);
    } catch (error) {
      console.log(error?.response?.data);
    }
  }, []);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  order;

  return (
    <div className="order-container-all order-page mt-5">
      <div>
        {order?.map((singleOrder) => {
          const date = singleOrder?.createdAt
            ? new Date(singleOrder?.createdAt).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
              })
            : "N/A";

          return (
            <div key={singleOrder?.id}>
              <div className="row order-container mt-5">
                <div className="col order-title">
                  <p>Order placed :</p>
                  <span>{date}</span>
                </div>
                <div className="col order-title">
                  <p>Total :</p>
                  <span>${singleOrder?.totalAmount}</span>
                </div>
                <div className="col order-title">
                  <p>Order Id :</p>
                  <span>{singleOrder?.id}</span>
                </div>
              </div>

              {singleOrder?.items?.map((item) => {
                return (
                  <div key={item?.id} className="row order-container">
                    <div className="d-flex justify-content-between align-items-center order-row flex-column flex-md-row">
                      <div className="product-info product-info-order">
                        <img
                          alt={item?.product?.name || "Product"}
                          src={`http://localhost:3000/${item?.product?.images?.[0]?.imageUrl}`}
                        />
                        <div>
                          <h4>{item?.product?.name}</h4>
                          <p>{item?.product?.price}</p>
                          <p>Quantity: {item?.quantity}</p>
                        </div>
                      </div>
                      <Link
                        to={`/Tracking?productId=${item?.product?.id}&status=${singleOrder?.status}`}
                      >
                        {" "}
                        <button className="btn btn-success tracking-btn">
                          Tracking Order
                        </button>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Order;
