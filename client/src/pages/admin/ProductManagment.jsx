import { useState, useEffect } from "react";
import api from "../../services/api";
import { baseURL } from "../../utils/constants";
import AddProduct from "./AddProduct";
import "../customer/Cart/Cart.css";
import "./ProductManagment.css";
// import Categories from "../customer/Home/components/Categories";
function ProductManagment({ products, loadCartsAndProducts }) {
  // console.log(products);
  const [productId, setProductId] = useState(undefined);
  async function deleteProduct(id) {
    try {
      console.log(id);
      const res = await api.delete(`/api/products/${id}`);
      console.log(res);
      await loadCartsAndProducts();
    } catch (error) {
      console.log(error?.response?.data);
    }
  }
  useEffect(() => {
    loadCartsAndProducts();
  });

  return (
    <>
      <main className="product-managment-container"></main>
      <AddProduct productId={productId} />
      <div className="cart-items cart-admin-items">
        <div className="cart-table-title">
          <div>#</div>
          <div>Product</div>
          <div>Price</div>
          <div>Quantity</div>
          <div>Categories</div>
          <div>Status</div>
          <div>Action</div>
        </div>

        {products.map((product, index) => {
          return (
            <div className="cart-item" key={product.id}>
              <div>{index + 1}</div>
              <div className="product-info">
                <img
                  src={`${baseURL + product?.images[0]?.imageUrl}`}
                  alt="Men's T-Shirt"
                />
                <span>{product?.name}</span>
              </div>

              <div className="product-price">${product?.price}</div>

              <div className="quantity-wrapper">
                <span>{product?.stockQuantity}</span>
              </div>

              <div>{product?.category?.name}</div>

              <div className="product-total product-status">
                <span>{product?.isActive ? "In Stock" : "Out of st"}</span>
              </div>
              <div className="action-icon d-flex gap-5">
                <button
                  className="btn btn-success"
                  onClick={() => {
                    setProductId(product?.id);
                    window.scroll({
                      top: 0,
                      left: 0,
                    });
                  }}
                >
                  {" "}
                  {/* <i class="fa-regular fa-pen-to-square delete-icon"></i> */}
                  <i class="fa-solid fa-pen"></i>
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => {
                    deleteProduct(product.id);
                  }}
                >
                  <i className="fa-solid fa-trash-can delete-icon"></i>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default ProductManagment;
