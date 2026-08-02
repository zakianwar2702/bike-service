import { useEffect, useState } from "react";
import API from "../api/axios";
import "./StaffDashboard.css";

export default function StaffDashboard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPartForm, setShowPartForm] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [partName, setPartName] = useState("");

  const loadJobs = () => {
    const currentUser = JSON.parse(localStorage.getItem("user") || "null");
    const username = currentUser?.username || "staff2";

    API.get("appointments/staff/jobs/", {
      params: { username }
    })
      .then((res) => {
        setJobs(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const updateStatus = (id, status) => {
    const endpoint =
      status === "IN_PROGRESS"
        ? `appointments/staff/start/${id}/`
        : `appointments/staff/complete/${id}/`;

    API.put(endpoint, {})
      .then(() => {
        loadJobs();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const openPartForm = (job) => {
    setSelectedJob(job);
    setPartName("");
    setShowPartForm(true);
  };

  const handlePartSubmit = () => {
    if (!partName.trim()) {
      alert("Please enter a part name");
      return;
    }

    const currentParts = Array.isArray(selectedJob.parts_used) ? selectedJob.parts_used : [];
    const newEntry = { name: partName.trim() };

    API.put(`appointments/staff/parts/${selectedJob.id}/`, {
      parts_used: [...currentParts, newEntry]
    })
      .then(() => {
        alert("Part added successfully");
        setShowPartForm(false);
        setSelectedJob(null);
        loadJobs();
      })
      .catch((err) => {
        console.log(err);
        alert("Unable to add part");
      });
  };

  const removePart = (job, index) => {
    const updatedParts = [...job.parts_used];
    updatedParts.splice(index, 1);

    API.put(`appointments/staff/parts/${job.id}/`, {
      parts_used: updatedParts
    })
      .then(() => {
        loadJobs();
      })
      .catch((err) => {
        console.log(err);
        alert("Unable to remove part");
      });
  };

  return (
    <div className="staff-container">
      <h1>Staff Dashboard</h1>

      {loading ? (
        <div className="loading">Loading Jobs...</div>
      ) : (
        <div className="job-grid">
          {jobs.length === 0 ? (
            <div className="empty-card">
              <h2>No Assigned Jobs</h2>
              <p>You don't have any service requests assigned yet.</p>
            </div>
          ) : (
            jobs.map((job) => (
              <div className="job-card" key={job.id}>
                <div className="job-header">
                  <div>
                    <h2>{job.bike_name}</h2>
                    <p>
                      <strong>Bike No:</strong> {job.bike_number}
                    </p>
                  </div>

                  <span className={`status ${job.status.toLowerCase()}`}>
                    {job.status}
                  </span>
                </div>

                <div className="job-body">
                  <p>
                    <strong>Owner:</strong> {job.owner_name}
                  </p>
                  <p>
                    <strong>Service:</strong> {job.service_type}
                  </p>
                  <p>
                    <strong>Date:</strong> {job.appointment_date}
                  </p>
                  <p>
                    <strong>Time:</strong> {job.time_slot}
                  </p>
                  <p>
                    <strong>Problem:</strong> {job.problem_description || "No description"}
                  </p>

                  {(job.parts_used || []).length > 0 && (
                    <div className="parts-section">
                      <strong>Parts Used:</strong>
                      <ul className="parts-list">
                        {(job.parts_used || []).map((item, idx) => (
                          <li key={idx} className="part-item">
                            <span>{item.name}</span>
                            {job.status === "IN_PROGRESS" && (
                              <button
                                className="remove-part-btn"
                                onClick={() => removePart(job, idx)}
                                title="Remove part"
                              >
                                ✕
                              </button>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="actions">
                  {job.status === "ASSIGNED" && (
                    <button
                      className="start-btn"
                      onClick={() => updateStatus(job.id, "IN_PROGRESS")}
                    >
                      Start Service
                    </button>
                  )}

                  {job.status === "IN_PROGRESS" && (
                    <>
                      <button
                        className="complete-btn"
                        onClick={() => updateStatus(job.id, "COMPLETED")}
                      >
                        Complete Service
                      </button>

                      <button
                        className="part-btn"
                        onClick={() => openPartForm(job)}
                      >
                        + Add Part Used
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Part Form Modal */}
      {showPartForm && (
        <div className="modal-overlay" onClick={() => setShowPartForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Add Part Used</h2>
            <div className="part-form">
              <div className="form-group">
                <label>Part Name</label>
                <input
                  type="text"
                  placeholder="e.g. Brake Pad, Oil Filter"
                  value={partName}
                  onChange={(e) => setPartName(e.target.value)}
                  autoFocus
                />
              </div>

              <div className="modal-actions">
                <button className="cancel-btn" onClick={() => setShowPartForm(false)}>
                  Cancel
                </button>
                <button className="submit-btn" onClick={handlePartSubmit}>
                  Add Part
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
