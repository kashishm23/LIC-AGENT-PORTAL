import { useState } from "react";
import API from "../services/api";

function Profile() {
  const admin = JSON.parse(localStorage.getItem("admin"));

  const [email, setEmail] = useState(admin?.email || "");

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const updateEmail = async () => {
    try {
      const res = await API.put("/auth/change-email", {
        newEmail: email,
      });

      const updatedAdmin = {
        ...admin,
        email: res.data.email,
      };

      localStorage.setItem("admin", JSON.stringify(updatedAdmin));

      alert(res.data.message);
    } catch (err) {
      alert(err.response?.data?.message || "Email update failed");
    }
  };

  const updatePassword = async () => {
    try {
      const res = await API.put("/auth/change-password", {
        oldPassword,
        newPassword,
      });

      alert(res.data.message);

      setOldPassword("");
      setNewPassword("");
    } catch (err) {
      alert(err.response?.data?.message || "Password update failed");
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow">

        <div className="card-header bg-primary text-white">
          <h3>Profile Settings</h3>
        </div>

        <div className="card-body">

          <div className="mb-4">
            <label className="form-label fw-bold">
              Name
            </label>

            <input
              className="form-control"
              value={admin?.name}
              disabled
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-bold">
              Email
            </label>

            <input
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button
              className="btn btn-primary mt-3"
              onClick={updateEmail}
            >
              Update Email
            </button>
          </div>

          <hr />

          <div className="mb-3">
            <label className="form-label fw-bold">
              Old Password
            </label>

            <input
              type="password"
              className="form-control"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">
              New Password
            </label>

            <input
              type="password"
              className="form-control"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>

          <button
            className="btn btn-success"
            onClick={updatePassword}
          >
            Change Password
          </button>

        </div>
      </div>
    </div>
  );
}

export default Profile;