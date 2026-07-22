import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../services/api";

function PolicyTable() {
  const [policies, setPolicies] = useState([]);
  const [filteredPolicies, setFilteredPolicies] = useState([]);
  const [search, setSearch] = useState("");
  const [premiumFilter, setPremiumFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  // Fetch Policies
  const fetchPolicies = async () => {
    try {
      const res = await API.get("/policies");
      setPolicies(res.data);
      setFilteredPolicies(res.data);
    } catch (error) {
      console.error("Error fetching policies:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPolicies();
  }, []);

  // Search + Filter
  useEffect(() => {
    const filtered = policies.filter((policy) => {
      const matchesSearch =
        policy.policyHolderName.toLowerCase().includes(search.toLowerCase()) ||
        policy.policyNumber.toLowerCase().includes(search.toLowerCase());

      const matchesPremium =
        premiumFilter === "All" || policy.premiumMode === premiumFilter;

      return matchesSearch && matchesPremium;
    });

    setFilteredPolicies(filtered);
  }, [search, premiumFilter, policies]);

  // Delete
  const deletePolicy = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this policy?",
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/policies/${id}`);

      const updated = policies.filter((policy) => policy._id !== id);

      setPolicies(updated);
      setFilteredPolicies(updated);

      alert("Policy Deleted Successfully");
    } catch (error) {
      console.error(error);
      alert("Failed to Delete Policy");
    }
  };

  // Status Badge
  const getStatus = (dueDate) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);

    const diff = (due - today) / (1000 * 60 * 60 * 24);

    if (diff < 0) return <span className="badge bg-danger">Overdue</span>;

    if (diff === 0)
      return <span className="badge bg-warning text-dark">Due Today</span>;

    if (diff <= 7)
      return <span className="badge bg-info text-dark">Upcoming</span>;

    return <span className="badge bg-success">Active</span>;
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <h4>Loading Policies...</h4>
      </div>
    );
  }

  return (
    <div className="card shadow-lg border-0">
      <div className="card-header bg-primary text-white">
        <h4 className="mb-0">All LIC Policies</h4>
      </div>

      <div className="card-body">
        {/* Search + Filter */}

        <div className="row mb-4">
          <div className="col-md-8">
            <input
              type="text"
              className="form-control"
              placeholder="🔍 Search by Name or Policy Number..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="col-md-4">
            <select
              className="form-select"
              value={premiumFilter}
              onChange={(e) => setPremiumFilter(e.target.value)}
            >
              <option>All</option>
              <option>Monthly</option>
              <option>Quarterly</option>
              <option>Half-Yearly</option>
              <option>Yearly</option>
            </select>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-hover table-bordered align-middle">
            <thead className="table-primary">
              <tr>
                <th>#</th>
                <th>Policy Holder</th>
                <th>Policy Number</th>
                <th>Plan</th>
                <th>Premium Due</th>
                <th>Status</th>
                <th>Premium Mode</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredPolicies.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center text-danger fw-bold">
                    No Policies Found
                  </td>
                </tr>
              ) : (
                filteredPolicies.map((policy, index) => (
                  <tr key={policy._id}>
                    <td>{index + 1}</td>

                    <td>{policy.policyHolderName}</td>

                    <td>{policy.policyNumber}</td>

                    <td>{policy.plan}</td>

                    <td>
                      {new Date(policy.premiumDueDate).toLocaleDateString()}
                    </td>

                    <td>{getStatus(policy.premiumDueDate)}</td>

                    <td>{policy.premiumMode}</td>

                    <td>
                      <Link
                        to={`/policy/${policy._id}`}
                        className="btn btn-info btn-sm me-2 text-white"
                      >
                        View
                      </Link>

                      <Link
                        to={`/edit/${policy._id}`}
                        className="btn btn-warning btn-sm me-2"
                      >
                        Edit
                      </Link>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deletePolicy(policy._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default PolicyTable;
