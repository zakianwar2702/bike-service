import { useEffect, useState } from "react";
import API from "../api/axios";
import "./ManagerDashboard.css";

export default function ManagerDashboard() {

    const [dashboard, setDashboard] = useState({
        today_appointments: 0,
        pending: 0,
        assigned: 0,
        in_progress: 0,
        completed: 0,
        cancelled: 0,
    });

    const [requests, setRequests] = useState([]);
    const [staffList, setStaffList] = useState([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [loading, setLoading] = useState(true);

    const loadDashboard = async () => {

        try {

            const dashboardRes = await API.get(
                "appointments/manager/dashboard/"
            );

            const appointmentRes = await API.get(
                "appointments/manager/appointments/"
            );

            const staffRes = await API.get(
                "appointments/manager/staff/"
            );

            setDashboard(dashboardRes.data);
            setRequests(appointmentRes.data);
            setStaffList(staffRes.data || []);

            return {
                dashboard: dashboardRes.data,
                requests: appointmentRes.data,
                staff: staffRes.data || [],
            };

        } catch (err) {

            console.log(err);
            return null;

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        loadDashboard();

    }, []);

    const filteredRequests = requests.filter((item) => {

        const matchesSearch =
            (item.bike_name || "")
                .toLowerCase()
                .includes(search.toLowerCase()) ||

            (item.bike_number || "")
                .toLowerCase()
                .includes(search.toLowerCase());
        const matchesStatus =
            statusFilter === "ALL" ||
            item.status === statusFilter;

        return matchesSearch && matchesStatus;

    });

    const handleAssignStaff = async (appointmentId, staffId) => {
        if (!staffId) {
            return;
        }

        try {
            const res = await API.put(
                `appointments/manager/assign/${appointmentId}/`,
                { staff_id: Number(staffId) }
            );

            setRequests((prev) =>
                prev.map((item) =>
                    item.id === appointmentId ? { ...item, ...res.data } : item
                )
            );

            await loadDashboard();
        } catch (err) {
            console.log(err);
            alert("Could not assign staff to this appointment.");
        }
    };

    return (

        <div className="manager-container">

            <h1>Manager Dashboard</h1>

            <div className="stats-grid">

                <div className="stat-card">
                    <h2>{dashboard.today_appointments}</h2>
                    <p>Today's Appointments</p>
                </div>

                <div className="stat-card">
                    <h2>{dashboard.pending}</h2>
                    <p>Pending</p>
                </div>

                <div className="stat-card">
                    <h2>{dashboard.assigned}</h2>
                    <p>Assigned</p>
                </div>

                <div className="stat-card">
                    <h2>{dashboard.in_progress}</h2>
                    <p>In Progress</p>
                </div>

                <div className="stat-card">
                    <h2>{dashboard.completed}</h2>
                    <p>Completed</p>
                </div>

                <div className="stat-card">
                    <h2>{dashboard.cancelled}</h2>
                    <p>Cancelled</p>
                </div>

            </div>

            <div className="toolbar">

                <input
                    type="text"
                    placeholder="Search Bike..."
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                />

                <select
                    value={statusFilter}
                    onChange={(e) =>
                        setStatusFilter(e.target.value)
                    }
                >
                    <option value="ALL">All</option>
                    <option value="PENDING">Pending</option>
                    <option value="ASSIGNED">Assigned</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="COMPLETED">Completed</option>
                    <option value="CANCELLED">Cancelled</option>
                </select>

            </div>

            {loading ? (

                <h2>Loading...</h2>

            ) : (<div className="requests-container">

                {filteredRequests.length === 0 ? (

                    <div className="empty-card">

                        <h2>No Appointments Found</h2>

                        <p>
                            There are no appointments matching your search.
                        </p>

                    </div>

                ) : (

                    filteredRequests.map((item) => (

                        <div
                            key={item.id}
                            className="request-card"
                        >

                            <div className="request-header">

                                <div>

                                    <h2>{item.bike_name || "Unknown Bike"}</h2>

                                    <p>
                                        <strong>Bike No:</strong>{" "}
                                        {item.bike_number || "N/A"}
                                    </p>

                                </div>

                                <span
                                   className={`status ${(item.status || "").toLowerCase()}`}
                                >
                                   {item.status || "Pending"}
                                </span>

                            </div>

                            <div className="request-body">

                                <p>
                                    <strong>Owner:</strong>{" "}
                                    {item.owner_name}
                                </p>

                                <p>
                                    <strong>Service:</strong>{" "}
                                    {item.service_type}
                                </p>

                                <p>
                                    <strong>Date:</strong>{" "}
                                    {item.appointment_date}
                                </p>

                                <p>
                                    <strong>Time:</strong>{" "}
                                    {item.time_slot}
                                </p>

                                <p>
                                    <strong>Problem:</strong>{" "}
                                    {item.problem_description || "N/A"}
                                </p>

                                <p>
                                    <strong>Assigned Staff:</strong>{" "}
                                    {item.assigned_staff_name || "Unassigned"}
                                </p>

                                <div className="assign-box">
                                    <select
                                        value={String(item.assigned_staff_id || "")}
                                        onChange={(e) => handleAssignStaff(item.id, e.target.value)}
                                    >
                                        <option value="">Select staff</option>
                                        {staffList.map((staff) => (
                                            <option key={staff.id} value={staff.id}>
                                                {staff.first_name || staff.username} {staff.last_name || ""}
                                            </option>
                                        ))}
                                    </select>

                                    <button
                                        type="button"
                                        className="assign-btn"
                                        onClick={() => handleAssignStaff(item.id, item.assigned_staff_id || "")}
                                    >
                                        Assign
                                    </button>
                                </div>

                            </div>

                        </div>

                    ))

                )}

            </div>

            )}

        </div>

    );

}
