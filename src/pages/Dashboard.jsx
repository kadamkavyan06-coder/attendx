function Dashboard() {

  return (
    <div className="container">

      <h2>📊 Dashboard</h2>

      <div className="card">
        <h3>Attendance</h3>

        <div style={{
          background:"#ddd",
          borderRadius:"10px"
        }}>
          <div style={{
            width:"78%",
            background:"green",
            color:"white",
            padding:"5px",
            borderRadius:"10px"
          }}>
            78%
          </div>
        </div>

        <p>✔ Safe Zone</p>
      </div>

      <div className="card">
        <h3>🎯 Safe Leave Predictor</h3>
        <p>You can miss: <b>4 lectures</b></p>
      </div>

      <div className="card">
        <h3>📚 Assignments</h3>
        <p>2 Pending</p>
      </div>

    </div>
  );
}

export default Dashboard;