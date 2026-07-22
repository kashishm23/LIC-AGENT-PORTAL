import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Layout from "../components/layout/Layout";
import API from "../services/api";
import PaymentForm from "../components/PaymentForm";
import PaymentHistory from "../components/PaymentHistory";

function ViewPolicy() {
  const { id } = useParams();

  const [policy, setPolicy] = useState(null);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    fetchPolicy();
  }, [id]);

  const fetchPolicy = async () => {
    try {
      const res = await API.get(`/policies/${id}`);
      setPolicy(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!policy) {
    return (
      <Layout>
        <h3>Loading Policy...</h3>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Policy Details */}
      <div className="card shadow-lg border-0">

        <div className="card-header bg-primary text-white">
          <h3 className="mb-0">LIC Policy Details</h3>
        </div>

        <div className="card-body">

          <div className="row">

            {/* Policy Holder */}

            <div className="col-md-6 mb-4">

              <h5>👤 Policy Holder</h5>

              <hr />

              <p>
                <strong>Name:</strong>{" "}
                {policy.policyHolderName}
              </p>

              <p>
                <strong>Policy Number:</strong>{" "}
                {policy.policyNumber}
              </p>

              <p>
                <strong>Plan:</strong>{" "}
                {policy.plan}
              </p>

              <p>
                <strong>Policy Term:</strong>{" "}
                {policy.policyTerm} Years
              </p>

              <p>
                <strong>UIN:</strong>{" "}
                {policy.uin}
              </p>

            </div>

            {/* Financial Details */}

            <div className="col-md-6 mb-4">

              <h5>💰 Financial Details</h5>

              <hr />

              <p>
                <strong>Basic Sum Assured:</strong>{" "}
                ₹ {Number(policy.basicSumAssured).toLocaleString()}
              </p>

              <p>
                <strong>Total Installment Premium:</strong>{" "}
                ₹ {Number(
                  policy.totalInstallmentPremium
                ).toLocaleString()}
              </p>

              <p>
                <strong>Premium Mode:</strong>{" "}
                {policy.premiumMode}
              </p>

            </div>

            {/* Dates */}

            <div className="col-md-12">

              <h5>📅 Important Dates</h5>

              <hr />

              <div className="row">

                <div className="col-md-3">
                  <strong>Commencement</strong>
                  <br />
                  {new Date(
                    policy.commencementDate
                  ).toLocaleDateString()}
                </div>

                <div className="col-md-3">
                  <strong>Premium Due</strong>
                  <br />
                  {new Date(
                    policy.premiumDueDate
                  ).toLocaleDateString()}
                </div>

                <div className="col-md-3">
                  <strong>Last Premium Due</strong>
                  <br />
                  {new Date(
                    policy.lastPremiumDueDate
                  ).toLocaleDateString()}
                </div>

                <div className="col-md-3">
                  <strong>Maturity</strong>
                  <br />
                  {new Date(
                    policy.maturityDate
                  ).toLocaleDateString()}
                </div>

              </div>

            </div>

          </div>

          {/* Buttons */}

          <div className="mt-4">

            <Link
              to="/policies"
              className="btn btn-secondary me-2"
            >
              ← Back
            </Link>

            <Link
              to={`/edit/${policy._id}`}
              className="btn btn-warning"
            >
              Edit Policy
            </Link>

          </div>

        </div>

      </div>

      {/* Payment Form */}

      <PaymentForm
        policyId={policy._id}
        onPaymentAdded={() =>
          setRefresh((prev) => prev + 1)
        }
      />

      {/* Payment History */}

      <PaymentHistory
        policyId={policy._id}
        refresh={refresh}
      />

    </Layout>
  );
}

export default ViewPolicy;