import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";
import "./Customers.css";

const sampleCustomers = [
  {
    id: 1,
    name: "Abebe Kebede",
    email: "abebe@gmail.com",
    phone: "0912345678",
    orders: 5,
    totalSpent: 450,
    status: "Active",
  },
  {
    id: 2,
    name: "Hana Alemu",
    email: "hana@gmail.com",
    phone: "0923456789",
    orders: 3,
    totalSpent: 250,
    status: "Active",
  },
  {
    id: 3,
    name: "Dawit Bekele",
    email: "dawit@gmail.com",
    phone: "0934567890",
    orders: 1,
    totalSpent: 80,
    status: "Inactive",
  },
  {
    id: 4,
    name: "Sara Mohammed",
    email: "sara@gmail.com",
    phone: "0945678901",
    orders: 7,
    totalSpent: 700,
    status: "Active",
  },
];

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const activeCustomers = customers.filter(
    (customer) => customer.status === "Active",
  ).length;

  const filteredCustomers = customers.filter((customer) =>
    `${customer.name} ${customer.email}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const toggleStatus = (id) => {
    setCustomers((prev) =>
      prev.map((customer) =>
        customer.id === id
          ? {
              ...customer,
              status: customer.status === "Active" ? "Inactive" : "Active",
            }
          : customer,
      ),
    );
  };
  useEffect(() => {
    const loadUsers = async () => {
      try {
        const res = await api.get("/auth/users");
        console.log(res.data?.user);
        setCustomers(res.data?.user);
      } catch (error) {
        console.log(error);
      }
    };
    loadUsers();
  }, []);
  return (
    <div className="customers-page">
      {/* Header */}
      <div className="customers-header">
        <div>
          <h2>Customers</h2>
          <p>Manage your registered customers</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-6 col-xl-4">
          <div className="customer-summary-card">
            <div className="customer-summary-icon blue">
              <i className="fa-solid fa-users"></i>
            </div>
            <div>
              <p>Total Customers</p>
              <h3>{customers.length}</h3>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-4">
          <div className="customer-summary-card">
            <div className="customer-summary-icon green">
              <i className="fa-solid fa-user-check"></i>
            </div>
            <div>
              <p>Active Customers</p>
              <h3>{activeCustomers}</h3>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-4">
          <div className="customer-summary-card">
            <div className="customer-summary-icon purple">
              <i className="fa-solid fa-user-plus"></i>
            </div>
            <div>
              <p>Inactive Customers</p>
              <h3>{customers.length - activeCustomers}</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Table */}
      <div className="customers-table-card">
        <div className="customers-table-header">
          <div>
            <h4>All Customers</h4>
            <p>View and manage your customers</p>
          </div>

          <div className="customer-search">
            <i className="fa-solid fa-magnifying-glass"></i>
            <input
              type="text"
              placeholder="Search customers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Phone</th>
                <th>Orders</th>
                <th>Total Spent</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.map((customer) => (
                <tr key={customer.id}>
                  <td>
                    <div className="customer-info">
                      <div className="customer-avatar">
                        {customer.name.charAt(0)}
                      </div>
                      <div>
                        <strong>{customer.name}</strong>
                        <small>{customer.email}</small>
                      </div>
                    </div>
                  </td>

                  <td>{customer.phone}</td>

                  <td>{customer.orders}</td>

                  {/* <td>${customer.totalSpent.toFixed(2)}</td> */}

                  <td>
                    <span
                      className={`customer-status ${
                        customer.status === "Active"
                          ? "status-active"
                          : "status-inactive"
                      }`}
                    >
                      {customer.status}
                    </span>
                  </td>

                  <td>
                    <div className="customer-actions">
                      <button
                        className="view-customer-btn"
                        title="View customer"
                        onClick={() => setSelectedCustomer(customer)}
                      >
                        <i className="fa-solid fa-eye"></i>
                      </button>

                      <button
                        className="toggle-customer-btn"
                        title="Change customer status"
                        onClick={() => toggleStatus(customer.id)}
                      >
                        <i className="fa-solid fa-user-lock"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredCustomers.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-4">
                    No customers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Details Modal */}
      {selectedCustomer && (
        <div className="customer-modal-overlay">
          <div className="customer-modal">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4>Customer Details</h4>
              <button
                className="close-modal-btn"
                onClick={() => setSelectedCustomer(null)}
              >
                &times;
              </button>
            </div>

            <div className="customer-modal-avatar">
              {selectedCustomer.name.charAt(0)}
            </div>

            <h5>{selectedCustomer.name}</h5>
            <p>{selectedCustomer.email}</p>

            <hr />

            <p>
              <strong>Phone:</strong> {selectedCustomer.phone}
            </p>
            <p>
              <strong>Total Orders:</strong> {selectedCustomer.orders}
            </p>
            <p>
              <strong>Total Spent:</strong> $
              {selectedCustomer.totalSpent.toFixed(2)}
            </p>
            <p>
              <strong>Status:</strong> {selectedCustomer.status}
            </p>

            <button
              className="btn btn-primary w-100 mt-2"
              onClick={() => setSelectedCustomer(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Customers;
