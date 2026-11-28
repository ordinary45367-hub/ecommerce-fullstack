import { useState, useEffect } from "react";
import api from "../../services/api";
function AdminOrder() {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    async function loadOrder() {
      try {
        const res = await api.get("/api/orders");
        setOrders(res?.data?.order);
        console.log(res.data);
      } catch (error) {
        console.log(error.response.data);
      }
    }
    loadOrder();
  }, []);
  console.log(new Date("2026-11-28T18:31:03.328Z").toLocaleDateString());

  return (
    <>
      <div className="order-container-all">
        <div className="row order-container">
          <div className="col-1 order-title">#</div>
          <div className="col order-title">Order Id</div>
          <div className="col order-title">customer</div>
          <div className="col order-title">Date</div>
          <div className="col order-title">Price</div>
          <div className="col order-title">Status</div>
        </div>
        {orders.map((order, index) => {
          return (
            <div key={order?.id} className="row order-container">
              <div className="col-1 order-info">{index + 1}</div>
              <div className="col order-info">{order?.id}</div>
              <div className="col order-info">
                {order?.address?.firstName + " " + order?.address?.lastName}
              </div>
              <div className="col order-info">
                {new Date(order?.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </div>
              <div className="col order-info">${order?.totalAmount}</div>
              <div className="col order-info">{order?.status}</div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default AdminOrder;
