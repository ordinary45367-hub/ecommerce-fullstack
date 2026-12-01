import { useState } from "react";
import { useNavigate } from "react-router";
import api from "../../../../services/api";
import { useCart } from "../../../../context/cartContext";
import "../Checkout.css";

function ShppingAddress() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [country, setCountry] = useState("");
  const [region, setRegion] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const { refreshCarts } = useCart();
  const navigate = useNavigate();
  async function handleSubmit(e) {
    setLoading(true);
    e.preventDefault();

    const payload = { firstName, lastName, country, region, city, phone };
    try {
      const res = await api.post("/api/orders", payload);
      if (res?.data?.success) {
        await refreshCarts();

        navigate("/orders");
      }
    } catch (error) {
      console.log(error.response.data);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section className="address-container">
        <div className="address-title">Shipping Address</div>
        <form onSubmit={handleSubmit} className="shippimg-adress flex-column">
          <label htmlFor="firstName">First name</label>
          <input
            type="text"
            name="firstName"
            id="firstName"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />

          <label htmlFor="lastName">Last name</label>
          <input
            type="text"
            name="lastName"
            id="lastName"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />

          <div>
            <div className="d-flex">
              <div className="d-flex flex-column">
                <label htmlFor="country">Country</label>
                <input
                  type="text"
                  name="country"
                  id="country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="region">Region</label>
                <input
                  type="text"
                  name="region"
                  id="region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                />
              </div>
            </div>

            <div className="d-flex">
              <div className="d-flex flex-column">
                <label htmlFor="city">City</label>
                <input
                  type="text"
                  name="city"
                  id="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>
              <div className="d-flex flex-column">
                <label htmlFor="phone">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-100">
            {loading ? "Placing orders" : "Continue To Payment"}
          </button>
        </form>
      </section>
    </>
  );
}

export default ShppingAddress;
