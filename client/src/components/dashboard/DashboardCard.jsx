function DashboardCard({ title, value, color, icon }) {
  return (
    <div className="col-lg-3 col-md-6 mb-4">
      <div
        className={`card border-0 shadow-lg bg-${color} text-white h-100`}
        style={{ borderRadius: "15px" }}
      >
        <div className="card-body">

          <div className="d-flex justify-content-between align-items-center">

            <div>

              <h6>{title}</h6>

              <h2 className="fw-bold mt-3">
                {value}
              </h2>

            </div>

            <div style={{ fontSize: "45px" }}>
              {icon}
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default DashboardCard;