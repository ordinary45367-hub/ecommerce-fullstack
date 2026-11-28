import { useState, useEffect } from "react";
import { fetchProductsById } from "../../services/productServices";
import api from "../../services/api";
import "./ProductManagment.css";
function AddProduct({ productId }) {
  const [id, setId] = useState(productId);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [describtion, setDescription] = useState("");
  console.log(productId + " with  id   " + id);
  const categories = [
    { id: 1, name: "Electronics" },
    { id: 2, name: "Clothing & Apparel" },
    { id: 3, name: "Home & Kitchen" },
    { id: 4, name: "Sports & Outdoors" },
    { id: 5, name: "Books & Media" },
  ];
  async function updateProduct(e) {
    e.preventDefault();

    try {
      const res = await api.put(`/api/products/${id}`, {
        name,
        categoryId: category,
        stockQuantity: quantity,
        price,
        description: describtion,
      });
      console.log("submitted!");
      console.log(res.data);
      setName("");
      setDescription("");
      setPrice("");
      setQuantity("");
      setCategory("");
    } catch (error) {
      console.log(error.response?.data);
    }
  }
  function handleReset() {
    setName("");
    setDescription("");
    setPrice("");
    setQuantity("");
    setCategory("");
    setId(undefined);
  }
  useEffect(() => {
    setId(productId);
  }, [productId]);
  useEffect(() => {
    if (!id) {
      return;
    }
    async function displayProductInfo() {
      try {
        const res = await fetchProductsById(productId);
        console.log(res);
        setName(res?.product?.name);
        setDescription(res?.product?.description);
        setCategory(res?.product?.category?.id);
        setPrice(res?.product?.price);
        setQuantity(res?.product?.stockQuantity);
      } catch {
        setName("");
        setDescription("");
        setPrice("");
        setQuantity("");
        setCategory("");
      }
    }
    displayProductInfo();
  }, [productId, id]);
  return (
    <div className="add-product-wrapper ">
      <form
        action=""
        className="shadow p-4"
        onReset={handleReset}
        onSubmit={updateProduct}
      >
        <div className="row">
          <div className="col-6 d-flex flex-column">
            <label htmlFor="name">Product Name</label>
            <input
              value={name}
              type="text"
              className="form-control"
              placeholder="Enter product name"
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="col-6 d-flex flex-column">
            <label htmlFor="name">Category Name</label>
            {/* <input type="text" className="form-control" /> */}
            <select
              className="form-select"
              name=""
              id=""
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option disabled hiddens value="">
                Select Category
              </option>
              {categories.map((category) => {
                return (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                );
              })}
            </select>
          </div>
          <div className="col-6 d-flex flex-column">
            <label htmlFor="name">Price ($)</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter price"
              value={price}
              onChange={(e) => {
                setPrice(e.target.value);
              }}
            />
          </div>
          <div className="col-6 d-flex flex-column">
            <label htmlFor="name">Stock Quantity</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter stock quantity"
              value={quantity}
              onChange={(e) => {
                setQuantity(e.target.value);
              }}
            />
          </div>
          <div className="col w-100">
            <label className="d-block" htmlFor="name">
              Description
            </label>
            <div className="d-flex gap-5 align-item-center">
              <textarea
                className="form-control flex-grow-1"
                name=""
                id=""
                placeholder="Enter description of Product"
                value={describtion}
                onChange={(e) => {
                  setDescription(e.target.value);
                }}
              ></textarea>
              {/* <textarea type="text" className="w-75" /> */}
              <input
                type="file"
                id="productImage"
                className="form-control"
                accept="image/*"
              />
            </div>
            <div className="d-flex gap-5">
              <button className="btn btn-success text-nowrap mt-3">
                Add Product
              </button>
              <button
                className="btn btn-secondary text-nowrap mt-3"
                type="reset"
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default AddProduct;
