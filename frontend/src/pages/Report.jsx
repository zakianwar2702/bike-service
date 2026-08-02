import { useEffect, useState } from "react";
import API from "../api/axios";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import "./Report.csss";

const COLORS = [
  "#2563eb",
  "#16a34a",
  "#f59e0b",
  "#9333ea",
  "#ef4444",
  "#06b6d4",
  "#8b5cf6",
  "#10b981",
];

export default function Reports() {
  const [summary, setSummary] = useState({});
  const [serviceTypes, setServiceTypes] = useState([]);
  const [monthly, setMonthly] = useState([]);

  useEffect(() => {
    API.get("reports/")
      .then((res) => {
        setSummary(res.data.summary || {});
        setServiceTypes(res.data.service_types || []);
        setMonthly(res.data.monthly || []);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="reports-container">
      <h1 className="reports-title">Reports Dashboard</h1>

      <div className="summary-grid">
        <div className="summary-card">
          <h2>{summary.total_services || 0}</h2>
          <p>Total Services</p>
        </div>

        <div className="summary-card">
          <h2>{summary.pending || 0}</h2>
          <p>Pending</p>
        </div>

        <div className="summary-card">
          <h2>{summary.assigned || 0}</h2>
          <p>Assigned</p>
        </div>

        <div className="summary-card">
          <h2>{summary.in_progress || 0}</h2>
          <p>In Progress</p>
        </div>

        <div className="summary-card">
          <h2>{summary.completed || 0}</h2>
          <p>Completed</p>
        </div>

        <div className="summary-card">
          <h2>{summary.cancelled || 0}</h2>
          <p>Cancelled</p>
        </div>

        <div className="summary-card">
          <h2>{summary.bikes || 0}</h2>
          <p>Total Bikes</p>
        </div>

        <div className="summary-card">
          <h2>{summary.owners || 0}</h2>
          <p>Owners</p>
        </div>

        <div className="summary-card">
          <h2>{summary.staff || 0}</h2>
          <p>Staff</p>
        </div>

        <div className="summary-card revenue-card">
          <h2>₹{summary.total_revenue || 0}</h2>
          <p>Total Revenue</p>
        </div>
      </div>
            <div className="charts-grid">

        <div className="chart-card">

          <h2>Monthly Services</h2>

          <ResponsiveContainer
            width="100%"
            height={350}
          >

            <LineChart data={monthly}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Legend />

              <Line
                type="monotone"
                dataKey="services"
                stroke="#2563eb"
                strokeWidth={3}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>


        <div className="chart-card">

          <h2>Service Distribution</h2>

          <ResponsiveContainer
            width="100%"
            height={350}
          >

            <PieChart>

              <Pie
                data={serviceTypes}
                dataKey="total"
                nameKey="service_type"
                outerRadius={120}
                label
              >

                {
                  serviceTypes.map((entry, index) => (

                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />

                  ))
                }

              </Pie>

              <Tooltip />

              <Legend />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>


      <div className="table-card">

        <h2>Service Summary</h2>

        <table>

          <thead>

            <tr>

              <th>Service Type</th>

              <th>Total Requests</th>

            </tr>

          </thead>

          <tbody>

            {
              serviceTypes.map((item, index) => (

                <tr key={index}>

                  <td>{item.service_type}</td>

                  <td>{item.total}</td>

                </tr>

              ))
            }

          </tbody>

        </table>

      </div>
          </div>
  );
}
