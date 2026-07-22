import { useState, useEffect } from "react";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";

function PolicyForm({
  initialData = null,
  isEdit = false,
  policyId = null,
}) {
  const navigate = useNavigate();

  const initialState = {
    policyHolderName: "",
    policyNumber: "",
    plan: "",
    policyTerm: "",
    premiumDueDate: "",
    uin: "",
    basicSumAssured: "",
    commencementDate: "",
    totalInstallmentPremium: "",
    lastPremiumDueDate: "",
    premiumMode: "Yearly",
    maturityDate: "",
  };

  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,

        commencementDate: initialData.commencementDate?.substring(0, 10),
        premiumDueDate: initialData.premiumDueDate?.substring(0, 10),
        lastPremiumDueDate: initialData.lastPremiumDueDate?.substring(0, 10),
        maturityDate: initialData.maturityDate?.substring(0, 10),
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEdit) {
        await API.put(`/policies/${policyId}`, formData);

        alert("Policy Updated Successfully");
      } else {
        await API.post("/policies", formData);

        alert("Policy Added Successfully");

        setFormData(initialState);
      }

      navigate("/policies");
    } catch (err) {
      console.log(err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="card shadow-lg">
      <div className="card-header bg-primary text-white">
        <h4>
          {isEdit ? "Edit Policy" : "Add New Policy"}
        </h4>
      </div>

      <div className="card-body">

        <form onSubmit={handleSubmit}>

          <div className="row">

            {/* Policy Holder Name */}

            <div className="col-md-6 mb-3">
              <label className="form-label">
                Policy Holder Name
              </label>

              <input
                type="text"
                className="form-control"
                name="policyHolderName"
                value={formData.policyHolderName}
                onChange={handleChange}
                required
              />
            </div>

            {/* Policy Number */}

            <div className="col-md-6 mb-3">
              <label className="form-label">
                Policy Number
              </label>

              <input
                type="text"
                className="form-control"
                name="policyNumber"
                value={formData.policyNumber}
                onChange={handleChange}
                required
              />
            </div>

            {/* Plan */}

            <div className="col-md-6 mb-3">
              <label className="form-label">
                Plan
              </label>

              <input
                type="text"
                className="form-control"
                name="plan"
                value={formData.plan}
                onChange={handleChange}
                required
              />
            </div>

            {/* Policy Term */}

            <div className="col-md-6 mb-3">
              <label className="form-label">
                Policy Term (Years)
              </label>

              <input
                type="number"
                className="form-control"
                name="policyTerm"
                value={formData.policyTerm}
                onChange={handleChange}
                required
              />
            </div>

            {/* UIN */}

            <div className="col-md-6 mb-3">
              <label className="form-label">
                UIN
              </label>

              <input
                type="text"
                className="form-control"
                name="uin"
                value={formData.uin}
                onChange={handleChange}
                required
              />
            </div>

            {/* Premium Mode */}

            <div className="col-md-6 mb-3">
              <label className="form-label">
                Premium Mode
              </label>

              <select
                className="form-select"
                name="premiumMode"
                value={formData.premiumMode}
                onChange={handleChange}
              >
                <option>Monthly</option>
                <option>Quarterly</option>
                <option>Half-Yearly</option>
                <option>Yearly</option>
              </select>
            </div>

            {/* Basic Sum Assured */}

            <div className="col-md-6 mb-3">
              <label className="form-label">
                Basic Sum Assured
              </label>

              <input
                type="number"
                className="form-control"
                name="basicSumAssured"
                value={formData.basicSumAssured}
                onChange={handleChange}
                required
              />
            </div>

            {/* Total Installment Premium */}

            <div className="col-md-6 mb-3">
              <label className="form-label">
                Total Installment Premium
              </label>

              <input
                type="number"
                className="form-control"
                name="totalInstallmentPremium"
                value={formData.totalInstallmentPremium}
                onChange={handleChange}
                required
              />
            </div>

            {/* Commencement Date */}

            <div className="col-md-6 mb-3">
              <label className="form-label">
                Commencement Date
              </label>

              <input
                type="date"
                className="form-control"
                name="commencementDate"
                value={formData.commencementDate}
                onChange={handleChange}
                required
              />
            </div>

            {/* Premium Due Date */}

            <div className="col-md-6 mb-3">
              <label className="form-label">
                Premium Due Date
              </label>

              <input
                type="date"
                className="form-control"
                name="premiumDueDate"
                value={formData.premiumDueDate}
                onChange={handleChange}
                required
              />
            </div>

            {/* Last Premium Due Date */}

            <div className="col-md-6 mb-3">
              <label className="form-label">
                Last Premium Due Date
              </label>

              <input
                type="date"
                className="form-control"
                name="lastPremiumDueDate"
                value={formData.lastPremiumDueDate}
                onChange={handleChange}
                required
              />
            </div>

            {/* Maturity Date */}

            <div className="col-md-6 mb-3">
              <label className="form-label">
                Maturity Date
              </label>

              <input
                type="date"
                className="form-control"
                name="maturityDate"
                value={formData.maturityDate}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="text-center mt-4">

       <button
  type="submit"
  className={`btn btn-lg px-5 ${isEdit ? "btn-warning" : "btn-primary"}`}
>
  {isEdit ? "Update Policy" : "Save Policy"}
</button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default PolicyForm;