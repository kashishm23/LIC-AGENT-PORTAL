import { useEffect, useState } from "react";
import API from "../services/api";

function PaymentHistory({ policyId, refresh }) {
  const [payments, setPayments] = useState([]);

  const fetchPayments = async () => {
    try {
      const res = await API.get(`/payments/policy/${policyId}`);
      setPayments(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, [policyId, refresh]);

  const deletePayment = async (id) => {
    const confirmDelete = window.confirm(
      "Delete this payment?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/payments/${id}`);
      fetchPayments();
    } catch (error) {
      console.log(error);
      alert("Failed to delete payment");
    }
  };

  return (
    <div className="card mt-4 shadow-sm">

      <div className="card-header bg-info text-white">
        <h5>Premium Payment History</h5>
      </div>

      <div className="card-body">

        {payments.length === 0 ? (

          <p className="text-center text-muted">
            No payments added yet.
          </p>

        ) : (

          <div className="table-responsive">

            <table className="table table-bordered table-hover">

              <thead className="table-light">

                <tr>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Type</th>
                  <th>Mode</th>
                  <th>Receipt</th>
                  <th>Remarks</th>
                  <th>Action</th>
                </tr>

              </thead>

              <tbody>

                {payments.map((payment) => (

                  <tr key={payment._id}>

                    <td>
                      {new Date(
                        payment.paymentDate
                      ).toLocaleDateString()}
                    </td>

                    <td>
                      ₹
                      {Number(
                        payment.amount
                      ).toLocaleString()}
                    </td>

                    <td>{payment.premiumType}</td>

                    <td>{payment.paymentMode}</td>

                    <td>{payment.receiptNumber || "-"}</td>

                    <td>{payment.remarks || "-"}</td>

                    <td>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          deletePayment(payment._id)
                        }
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
}

export default PaymentHistory;