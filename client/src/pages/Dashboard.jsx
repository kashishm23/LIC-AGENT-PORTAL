import { useEffect, useState } from "react";
import Layout from "../components/layout/Layout";
import DashboardCard from "../components/dashboard/DashboardCard";
import API from "../services/api";

import {
  FaFileAlt,
  FaCalendarCheck,
  FaClock,
  FaMoneyBillWave,
} from "react-icons/fa";

function Dashboard() {
  const [stats, setStats] = useState({
    totalPolicies: 0,
    dueToday: 0,
    upcoming: 0,
    totalSumAssured: 0,
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await API.get("/policies/dashboard/stats");

      setStats(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Layout>

      <h2 className="mb-4">
        Dashboard
      </h2>

      <div className="row">

        <DashboardCard
          title="Total Policies"
          value={stats.totalPolicies}
          color="primary"
          icon={<FaFileAlt />}
        />

        <DashboardCard
          title="Premium Due Today"
          value={stats.dueToday}
          color="danger"
          icon={<FaCalendarCheck />}
        />

        <DashboardCard
          title="Upcoming Premium"
          value={stats.upcoming}
          color="warning"
          icon={<FaClock />}
        />

        <DashboardCard
          title="Total Sum Assured"
          value={`₹ ${stats.totalSumAssured.toLocaleString()}`}
          color="success"
          icon={<FaMoneyBillWave />}
        />

      </div>

    </Layout>
  );
}

export default Dashboard;