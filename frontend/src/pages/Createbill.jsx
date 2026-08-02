import { useEffect, useState } from "react";
import API from "../api/axios";
import "./CreateBill.css";

export default function CreateBill() {
  const [appointments, setAppointments] = useState([]);

  const [form, setForm] = useState({
    appointment: "",
    labour_charge: 0,
    discount: 0,
  });

  const [selectedParts, setSelectedParts] = useState([]);

  useEffect(() => {
    API.get("appointments/manager/appointments/")
      .then((res) => {
        setAppointments(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const handleAppointmentChange = (value) => {
    const appointment = appointments.find((item) => String(item.id) === String(value));
    setSelectedParts(Array.isArray(appointment?.parts_used) ? appointment.parts_used : []);
    setForm({
      ...form,
      appointment: value,
    });
  };

  const updatePartField = (index, field, value) => {
    const updated = [...selectedParts];
    updated[index][field] = field === "quantity" || field === "unit_price" ? Number(value) : value;
    setSelectedParts(updated);
  };

  const addPartRow = () => {
    setSelectedParts([...selectedParts, { name: "", quantity: 1, unit_price: 0 }]);
  };

  const removePartRow = (index) => {
    setSelectedParts(selectedParts.filter((_, idx) => idx !== index));
  };

  const partsTotal = selectedParts.reduce((sum, item) => {
    return sum + Number(item.quantity || 0) * Number(item.unit_price || 0);
  }, 0);

  const total = Number(form.labour_charge || 0) + partsTotal - Number(form.discount || 0);

  const createBill = (e) => {
    e.preventDefault();

const payload = {
      ...form,
      parts_used_input: selectedParts,
      spare_parts_charge: partsTotal,
    };

    API.post("billing/create/", payload)
      .then(() => {
        alert("Bill Created Successfully");
        setForm({
          appointment: "",
          labour_charge: 0,
          discount: 0,
        });
        setSelectedParts([]);
      })
      .catch((err) => {
        console.log("Status:", err.response?.status);
        console.log("Response:", err.response?.data);
        alert(JSON.stringify(err.response?.data));
      });
  };

  return (
    <div className="create-bill-container">
      <h1>Create Bill</h1>

      <form className="bill-form" onSubmit={createBill}>
        <select
          value={form.appointment}
          onChange={(e) => handleAppointmentChange(e.target.value)}
        >
          <option value="">Select Appointment</option>
          {appointments.map((item) => (
            <option key={item.id} value={item.id}>
              {item.bike_name} - {item.service_type}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Labour Charge"
          value={form.labour_charge}
          onChange={(e) => setForm({ ...form, labour_charge: e.target.value })}
        />

        <div style={{ width: "100%" }}>
          <h3>Parts Used</h3>
          {selectedParts.map((part, index) => (
            <div key={index} style={{ display: "flex", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
              <input
                type="text"
                placeholder="Part name"
                value={part.name}
                onChange={(e) => updatePartField(index, "name", e.target.value)}
                style={{ flex: 2, minWidth: 140 }}
              />
              <input
                type="number"
                placeholder="Qty"
                value={part.quantity}
                onChange={(e) => updatePartField(index, "quantity", e.target.value)}
                style={{ width: 70 }}
              />
              <input
                type="number"
                placeholder="Unit Price"
                value={part.unit_price}
                onChange={(e) => updatePartField(index, "unit_price", e.target.value)}
                style={{ width: 120 }}
              />
              <button type="button" onClick={() => removePartRow(index)}>Remove</button>
            </div>
          ))}
          <button type="button" onClick={addPartRow}>Add Part</button>
        </div>

        <input
          type="number"
          placeholder="Discount"
          value={form.discount}
          onChange={(e) => setForm({ ...form, discount: e.target.value })}
        />

        <div style={{ background: "#f8fafc", padding: 12, borderRadius: 8, width: "100%" }}>
          <p><strong>Parts Total:</strong> ₹{partsTotal}</p>
          <p><strong>Final Total:</strong> ₹{total}</p>
        </div>

        <button type="submit">Create Bill</button>
      </form>
    </div>
  );
}
