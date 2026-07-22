import { useState } from "react";
import API from "../services/api";

function PaymentForm({ policyId, onPaymentAdded }) {
  const [formData, setFormData] = useState({
    paymentDate: "",
    amount: "",
    premiumType: "Yearly",
    paymentMode: "Cash",
    receiptNumber: "",
    remarks: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/payments", {
        policy: policyId,
        ...formData,
      });

      alert("Payment Added Successfully");

      setFormData({
        paymentDate: "",
        amount: "",
        premiumType: "Yearly",
        paymentMode: "Cash",
        receiptNumber: "",
        remarks: "",
      });

      if (onPaymentAdded) {
        onPaymentAdded();
      }

    } catch (error) {
      console.log(error);
      alert("Failed to Add Payment");
    }
  };

  return (
    <div className="card mt-4 shadow-sm">

      <div className="card-header bg-success text-white">
        <h5>Add Premium Payment</h5>
      </div>

      <div className="card-body">

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-4 mb-3">
              <label className="form-label">Payment Date</label>
              <input
                type="date"
                className="form-control"
                name="paymentDate"
                value={formData.paymentDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Amount</label>
              <input
                type="number"
                className="form-control"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Premium Type</label>
              <select
                className="form-select"
                name="premiumType"
                value={formData.premiumType}
                onChange={handleChange}
              >
                <option>Monthly</option>
                <option>Quarterly</option>
                <option>Half-Yearly</option>
                <option>Yearly</option>
              </select>
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Payment Mode</label>
              <select
                className="form-select"
                name="paymentMode"
                value={formData.paymentMode}
                onChange={handleChange}
              >
                <option>Cash</option>
                <option>UPI</option>
                <option>Cheque</option>
                <option>Online</option>
              </select>
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Receipt Number</label>
              <input
                type="text"
                className="form-control"
                name="receiptNumber"
                value={formData.receiptNumber}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Remarks</label>
              <input
                type="text"
                className="form-control"
                name="remarks"
                value={formData.remarks}
                onChange={handleChange}
              />
            </div>

          </div>

          <button className="btn btn-success">
            Save Payment
          </button>

        </form>

      </div>

    </div>
  );
}

export default PaymentForm;