import { useEffect, useState } from "react";
import API from "../api/axios";
import "./OwnerDashboard.css";

const emptyForm = {
  bike: "",
  appointment_date: "",
  time_slot: "09:00 AM",
  service_type: "General Service",
  problem_description: "",
};

const getBikeImage = (bike) => {
  const name = `${bike?.brand || ""} ${bike?.model || ""}`.toLowerCase();

  if (name.includes("r15") || name.includes("yamaha")) {
    return "https://images.unsplash.com/photo-1558980664-10e7170b5df9?auto=format&fit=crop&w=900&q=80";
  }

  if (name.includes("glamour") || name.includes("hero")) {
    return "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=80";
  }

  return "https://images.unsplash.com/photo-1558980664-10e7170b5df9?auto=format&fit=crop&w=900&q=80";
};

export default function OwnerDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [bikes, setBikes] = useState([]);
  const [bills, setBills] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const loadData = () => {
    API.get("appointments/")
      .then((res) => {
        setAppointments(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

    API.get("bikes/")
      .then((res) => {
        setBikes(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

    API.get("billing/")
      .then((res) => {
        setBills(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreateAppointment = async (e) => {
    e.preventDefault();

    if (!form.bike) {
      alert("Please select a bike before creating an appointment.");
      return;
    }

    try {
      await API.post("appointments/", {
        bike: Number(form.bike),
        appointment_date: form.appointment_date,
        time_slot: form.time_slot,
        service_type: form.service_type,
        problem_description: form.problem_description,
      });

      setForm(emptyForm);
      setShowForm(false);
      loadData();
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.detail || JSON.stringify(err.response?.data) || "Could not create appointment.");
    }
  };

  return (
    <div className="owner-container">
      <h1>Owner Dashboard</h1>

      <div className="owner-stats">
        <div className="owner-card">
          <h2>{bikes.length}</h2>
          <p>My Bikes</p>
        </div>

        <div className="owner-card">
          <h2>{appointments.length}</h2>
          <p>Total Services</p>
        </div>

        <div className="owner-card">
          <h2>{bills.length}</h2>
          <p>Bills</p>
        </div>
      </div>

      <div className="owner-section">
        <div className="section-header">
          <h2>My Appointments</h2>
          <button type="button" className="primary-action" onClick={() => setShowForm((prev) => !prev)}>
            {showForm ? "Cancel" : "Create Appointment"}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleCreateAppointment} className="appointment-form">
            <div className="form-grid">
              <select name="bike" value={form.bike} onChange={handleChange} required>
                <option value="">Select Bike</option>
                {bikes.map((bike) => (
                  <option key={bike.id} value={bike.id}>
                    {bike.brand} {bike.model} - {bike.registration_number}
                  </option>
                ))}
              </select>

              <input
                type="date"
                name="appointment_date"
                value={form.appointment_date}
                onChange={handleChange}
                required
              />

              <select name="time_slot" value={form.time_slot} onChange={handleChange}>
                <option value="09:00 AM">09:00 AM</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="12:00 PM">12:00 PM</option>
                <option value="02:00 PM">02:00 PM</option>
                <option value="03:00 PM">03:00 PM</option>
                <option value="04:00 PM">04:00 PM</option>
                <option value="05:00 PM">05:00 PM</option>
              </select>

              <select name="service_type" value={form.service_type} onChange={handleChange}>
                <option value="General Service">General Service</option>
                <option value="Oil Change">Oil Change</option>
                <option value="Brake Service">Brake Service</option>
                <option value="Engine Repair">Engine Repair</option>
                <option value="Chain Service">Chain Service</option>
                <option value="Tyre Replacement">Tyre Replacement</option>
                <option value="Battery Check">Battery Check</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <textarea
              name="problem_description"
              value={form.problem_description}
              onChange={handleChange}
              placeholder="Problem description"
              rows={4}
            />

            <div className="form-actions">
              <button type="submit" className="submit-action">Save Appointment</button>
            </div>
          </form>
        )}

        <div className="item-grid">
          {appointments.length === 0 ? (
            <p className="empty-text">No appointments found</p>
          ) : (
            appointments.map((appointment) => (
              <div className="item-card" key={appointment.id}>
                <h3>{appointment.service_type}</h3>
                <p>
                  <strong>Bike:</strong> {appointment.bike_name || "Unknown Bike"}
                </p>
                <p>
                  <strong>Number:</strong> {appointment.bike_number || "N/A"}
                </p>
                <p>
                  <strong>Date:</strong> {appointment.appointment_date}
                </p>
                <p>
                  <strong>Time:</strong> {appointment.time_slot}
                </p>
                <span className={`status ${String(appointment.status || "").toLowerCase()}`}>
                  {appointment.status}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="owner-section">
        <h2>My Bikes</h2>
        <div className="item-grid">
          {bikes.length === 0 ? (
            <p className="empty-text">No bikes registered</p>
          ) : (
            bikes.map((bike) => (
              <div className="item-card bike-card" key={bike.id}>
                <img
                  className="bike-image"
                  src={getBikeImage(bike)}
                  alt={`${bike.brand || "Bike"} ${bike.model || "Model"}`}
                />
                <h3>{bike.brand} {bike.model}</h3>
                <p>
                  <strong>Number:</strong> {bike.registration_number || bike.number || bike.bike_number}
                </p>
                <p>
                  <strong>Model:</strong> {bike.model}
                </p>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="owner-section">
        <h2>My Bills</h2>
        <div className="item-grid">
          {bills.length === 0 ? (
            <p className="empty-text">No bills available</p>
          ) : (
            bills.map((bill) => (
              <div className="item-card bill-card" key={bill.id}>
                <h3>Bill #{bill.id}</h3>
                <p>
                  <strong>Labour:</strong> ₹{bill.labour_charge}
                </p>
                <p>
                  <strong>Spare Parts:</strong> ₹{bill.spare_parts_charge}
                </p>
                <p>
                  <strong>Discount:</strong> ₹{bill.discount}
                </p>
                <h3 className="amount">Total: ₹{bill.total_amount}</h3>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
