import { useEffect, useState } from "react";
import API from "../api";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

export default function Results() {
  const [data, setData] = useState([]);

  useEffect(() => {
    API.get(`/interview/results/${localStorage.getItem("userId")}`)
      .then(res => setData(res.data));
  }, []);

  // 📊 Prepare Graph Data
  const chartData = {
    labels: data.map((_, i) => `Q${i + 1}`),
    datasets: [
      {
        label: "Score",
        data: data.map(item => item.score),
        borderColor: "#6c63ff",        // ✅ line color
      backgroundColor: "#6c63ff", 
      pointRadius: 5,
pointHoverRadius: 7,
        borderWidth: 2,
        tension: 0.3
      }
    ]
  };

  return (
    <div className="container">
      <div className="card">
        <h2>📊 Performance Report</h2>

        {data.length > 0 ? (
          <>
            <Line data={chartData} />

            <div style={{ marginTop: "20px" }}>
              {data.map((item, i) => (
                <div key={i}>
                  <p><b>Q{i + 1}:</b> {item.question}</p>
                  <p>Score: {item.score}</p>
                  <hr />
                </div>
              ))}
            </div>
          </>
        ) : (
          <p>No data available</p>
        )}
      </div>
    </div>
  );
}