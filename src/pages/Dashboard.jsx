
const Dashboard = () => {

  const stats = [
    {
      title: "Total Users",
      count: "1,250",
      color: "primary",
      icon: "bi-people"
    },
    {
      title: "Active Users",
      count: "850",
      color: "success",
      icon: "bi-person-check"
    },
    {
      title: "Total Orders",
      count: "320",
      color: "warning",
      icon: "bi-cart"
    },
    {
      title: "Revenue",
      count: "₹45,000",
      color: "danger",
      icon: "bi-currency-rupee"
    }
  ];

  return (
    <div className="container-fluid">

      <h3 className="mb-4">Dashboard Overview</h3>

      <div className="row g-3">
        {stats.map((item) => (
          <div
            className="col-12 col-sm-6 col-xl-3"
            key={item.title}
          >
            <div className={`card shadow-sm border-0 border-start border-4 border-${item.color}`}>
              <div className="card-body">

                <div className="d-flex justify-content-between">
                  <span className="text-secondary">
                    {item.title}
                  </span>

                  <i className={`bi ${item.icon} text-${item.color} fs-4`}></i>
                </div>

                <h3 className={`mt-3 text-${item.color}`}>
                  {item.count}
                </h3>

              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card border-0 shadow-sm mt-4">
        <div className="card-body">

          <h5 className="mb-3">Recent Users</h5>

          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>1</td>
                  <td>John</td>
                  <td>john@example.com</td>
                  <td>
                    <span className="badge bg-success">
                      Active
                    </span>
                  </td>
                </tr>

                <tr>
                  <td>2</td>
                  <td>Priya</td>
                  <td>priya@example.com</td>
                  <td>
                    <span className="badge bg-success">
                      Active
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Dashboard;
