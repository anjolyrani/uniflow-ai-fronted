
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  ClipboardList,
  Clock,
  CheckCircle,
  XCircle,
  RefreshCw,
  LogOut,
  ShieldCheck,
  Users,
} from "lucide-react";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [notes, setNotes] = useState({});

  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:5000/api/admin/requests",
        { credentials: "include" }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not load requests");
      }

      setRequests(data.requests || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      setUpdatingId(id);

      const response = await fetch(
        `http://localhost:5000/api/admin/requests/${id}`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status,
            admin_note: notes[id] || "",
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Update failed");
      }

      await fetchRequests();
      alert("Request updated successfully!");
    } catch (err) {
      alert(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const logout = async () => {
    try {
      await fetch("http://localhost:5000/api/logout", {
        method: "POST",
        credentials: "include",
      });
    } finally {
      window.location.href = "/login";
    }
  };

  const pending = requests.filter(
    (r) => r.status === "Pending"
  ).length;

  const processing = requests.filter(
    (r) => r.status === "Processing"
  ).length;

  const completed = requests.filter(
    (r) => r.status === "Completed"
  ).length;

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span className="admin-logo">
            <ShieldCheck size={26} />
          </span>
          <div>
            <h2>UniFlow AI</h2>
            <small>ADMIN PANEL</small>
          </div>
        </div>

        <div className="admin-menu">
          <p>ADMIN MENU</p>
          <div className="admin-menu-item active">
            <LayoutDashboard size={19} />
            Dashboard
          </div>
          <div className="admin-menu-item">
            <ClipboardList size={19} />
            All Requests
          </div>
          <div className="admin-menu-item">
            <Users size={19} />
            Students
          </div>
        </div>

        <button className="admin-logout" onClick={logout}>
          <LogOut size={19} />
          Logout
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Manage university service requests</p>
          </div>
          <span className="admin-account">
            <ShieldCheck size={18} />
            Administrator
          </span>
        </header>

        <section className="admin-welcome">
          <div>
            <span>UNIFLOW AI ADMINISTRATION</span>
            <h2>Welcome to Admin Panel</h2>
            <p>
              Monitor student requests and manage service
              operations from one place.
            </p>
          </div>
          <ShieldCheck size={65} />
        </section>

        <section className="admin-stats">
          <div className="admin-stat-card">
            <span className="stat-blue">
              <ClipboardList />
            </span>
            <p>Total Requests</p>
            <h2>{requests.length}</h2>
          </div>

          <div className="admin-stat-card">
            <span className="stat-orange">
              <Clock />
            </span>
            <p>Pending</p>
            <h2>{pending}</h2>
          </div>

          <div className="admin-stat-card">
            <span className="stat-purple">
              <RefreshCw />
            </span>
            <p>Processing</p>
            <h2>{processing}</h2>
          </div>

          <div className="admin-stat-card">
            <span className="stat-green">
              <CheckCircle />
            </span>
            <p>Completed</p>
            <h2>{completed}</h2>
          </div>
        </section>

        <section className="admin-requests">
          <div className="requests-heading">
            <div>
              <h2>Student Service Requests</h2>
              <p>Review and update submitted requests</p>
            </div>

            <button onClick={fetchRequests} className="refresh-btn">
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          {loading ? (
            <p className="admin-message">Loading requests...</p>
          ) : error ? (
            <div className="admin-error">
              {error}
              <button onClick={fetchRequests}>Try again</button>
            </div>
          ) : requests.length === 0 ? (
            <p className="admin-message">No student requests found.</p>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Service</th>
                    <th>Subject</th>
                    <th>Description</th>
                    <th>Status</th>
                    <th>Admin Note</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {requests.map((request) => (
                    <tr key={request.id}>
                      <td>
                        <strong>{request.student_name}</strong>
                        <small>{request.student_email}</small>
                      </td>

                      <td>{request.service_type}</td>
                      <td>{request.subject}</td>
                      <td>{request.description}</td>

                      <td>
                        <span
                          className={`request-status ${request.status?.toLowerCase()}`}
                        >
                          {request.status}
                        </span>
                      </td>

                      <td>
                        <textarea
                          value={
                            notes[request.id] ??
                            request.admin_note ??
                            ""
                          }
                          onChange={(e) =>
                            setNotes({
                              ...notes,
                              [request.id]: e.target.value,
                            })
                          }
                          placeholder="Write a note..."
                          rows="2"
                        />
                      </td>

                      <td>
                        <select
                          value={request.status}
                          disabled={updatingId === request.id}
                          onChange={(e) =>
                            updateStatus(request.id, e.target.value)
                          }
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Completed">Completed</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
