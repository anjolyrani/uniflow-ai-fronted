
import { useEffect, useState } from "react";
import {
  GraduationCap,
  LayoutDashboard,
  ClipboardList,
  CalendarDays,
  UserRound,
  Bot,
  LogOut,
  Menu,
  X,
  Bell,
  ArrowUpRight,
  Sparkles,
  Clock3,
  CheckCircle2,
  ShieldCheck,
  ChevronRight,
  Plus,
  Send,
  Trash2,
  Pencil,
  RefreshCw,
} from "lucide-react";
import "./Dashboard.css";

const API = "http://localhost:5000/api";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const [requests, setRequests] = useState([]);
  const [requestsLoading, setRequestsLoading] = useState(false);
  const [requestMessage, setRequestMessage] = useState("");
  const [requestError, setRequestError] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  const [serviceType, setServiceType] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    checkUser();
  }, []);

  async function checkUser() {
    try {
      const response = await fetch(`${API}/auth/me`, {
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok || !data.success || !data.user) {
        window.location.href = "/login";
        return;
      }

      setUser(data.user);
      await loadRequests();
    } catch (error) {
      console.error("Authentication error:", error);
      window.location.href = "/login";
    } finally {
      setLoading(false);
    }
  }

  async function loadRequests() {
    setRequestsLoading(true);

    try {
      const response = await fetch(`${API}/requests`, {
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not load requests.");
      }

      setRequests(data.requests || []);
    } catch (error) {
      setRequestMessage(error.message || "Could not load requests.");
      setRequestError(true);
    } finally {
      setRequestsLoading(false);
    }
  }

  function resetForm() {
    setServiceType("");
    setSubject("");
    setDescription("");
    setEditingId(null);
    setShowForm(false);
  }

  function startEdit(request) {
    setEditingId(request.id);
    setServiceType(request.service_type);
    setSubject(request.subject);
    setDescription(request.description);
    setShowForm(true);
    setRequestMessage("");

    document.getElementById("request-form")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  async function handleRequestSubmit(event) {
    event.preventDefault();
    setFormLoading(true);
    setRequestMessage("");
    setRequestError(false);

    const payload = {
      service_type: serviceType,
      subject,
      description,
    };

    try {
      const isEditing = editingId !== null;

      const response = await fetch(
        isEditing
          ? `${API}/requests/${editingId}`
          : `${API}/requests`,
        {
          method: isEditing ? "PUT" : "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Request submission failed.");
      }

      setRequestMessage(data.message || "Request saved successfully!");
      setRequestError(false);
      resetForm();

      await loadRequests();
    } catch (error) {
      setRequestMessage(error.message || "Something went wrong.");
      setRequestError(true);
    } finally {
      setFormLoading(false);
    }
  }

  async function handleDelete(requestId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this pending request?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API}/requests/${requestId}`, {
        method: "DELETE",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not delete request.");
      }

      setRequestMessage(data.message);
      setRequestError(false);
      await loadRequests();
    } catch (error) {
      setRequestMessage(error.message);
      setRequestError(true);
    }
  }

  async function handleLogout() {
    try {
      await fetch(`${API}/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch (error) {
      console.error("Logout error:", error);
    }

    window.location.href = "/login";
  }

  const closeMenu = () => setMenuOpen(false);

  const pendingCount = requests.filter(
    (request) => request.status === "Pending"
  ).length;

  const processingCount = requests.filter(
    (request) => request.status === "Processing"
  ).length;

  const completedCount = requests.filter(
    (request) => request.status === "Completed"
  ).length;

  const firstName = user?.name?.trim().split(" ")[0] || "Student";

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="dashboard-layout">
      {/* SIDEBAR */}
      <aside className={`dashboard-sidebar ${menuOpen ? "show" : ""}`}>
        <div className="dashboard-brand">
          <div className="brand-icon">
            <GraduationCap size={25} />
          </div>

          <div>
            <h2>UniFlow <span>AI</span></h2>
            <small>SMART CAMPUS PLATFORM</small>
          </div>

          <button className="close-menu" onClick={closeMenu}>
            <X size={21} />
          </button>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-nav">
          <a href="/dashboard" className="active" onClick={closeMenu}>
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </a>

          <a href="#requests" onClick={closeMenu}>
            <ClipboardList size={19} />
            <span>My Requests</span>
          </a>

          <a href="#appointments" onClick={closeMenu}>
            <CalendarDays size={19} />
            <span>Appointments</span>
          </a>

          <a href="#profile" onClick={closeMenu}>
            <UserRound size={19} />
            <span>My Profile</span>
          </a>

          <a href="#assistant" onClick={closeMenu}>
            <Bot size={19} />
            <span>AI Assistant</span>
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <Sparkles size={21} />
            <h4>Need campus help?</h4>
            <p>Your smart campus assistant is here to help.</p>
            <a href="#assistant" onClick={closeMenu}>
              Get help <ArrowUpRight size={15} />
            </a>
          </div>

          <button className="sidebar-logout" onClick={handleLogout}>
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {menuOpen && (
        <div className="sidebar-overlay" onClick={closeMenu}></div>
      )}

      {/* MAIN */}
      <main className="dashboard-main">
        {/* HEADER */}
        <header className="dashboard-header">
          <div className="header-left">
            <button
              className="menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Menu size={23} />
            </button>

            <div>
              <h2>Dashboard</h2>
              <p>Welcome to your smart campus space.</p>
            </div>
          </div>

          <div className="header-user">
            <button className="notification-button" aria-label="Notifications">
              <Bell size={20} />
              <span></span>
            </button>

            <div className="user-avatar">
              {user.name?.charAt(0).toUpperCase()}
            </div>

            <div className="header-user-info">
              <strong>{user.name}</strong>
              <small>Student Account</small>
            </div>
          </div>
        </header>

        {/* WELCOME */}
        <section className="welcome-banner">
          <div className="welcome-content">
            <span className="welcome-label">
              <Sparkles size={15} /> YOUR CAMPUS, CONNECTED
            </span>

            <h1>Hello, {firstName}!</h1>

            <p>
              Welcome back to UniFlow AI. Manage your university
              services and stay updated with everything in one place.
            </p>

            <a href="#requests" className="welcome-button">
              Explore dashboard <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="welcome-art">
            <div className="welcome-art-circle">
              <GraduationCap size={75} />
            </div>

            <div className="welcome-floating-card">
              <CheckCircle2 size={21} />
              <div>
                <strong>One connected campus</strong>
                <small>Everything in one place</small>
              </div>
            </div>
          </div>
        </section>

        {/* LIVE STATS */}
        <section className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-top">
              <div className="stat-icon blue">
                <ClipboardList size={22} />
              </div>
              <span className="stat-arrow">
                <ArrowUpRight size={18} />
              </span>
            </div>
            <p>My Requests</p>
            <h2>{requests.length}</h2>
            <span className="stat-description">
              Total submitted service requests
            </span>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <div className="stat-icon purple">
                <CalendarDays size={22} />
              </div>
              <span className="stat-arrow">
                <ArrowUpRight size={18} />
              </span>
            </div>
            <p>Appointments</p>
            <h2>0</h2>
            <span className="stat-description">
              Appointment feature coming next
            </span>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <div className="stat-icon orange">
                <Clock3 size={22} />
              </div>
            </div>
            <p>Pending Requests</p>
            <h2>{pendingCount}</h2>
            <span className="stat-description">
              Waiting for an update
            </span>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <div className="stat-icon green">
                <ShieldCheck size={22} />
              </div>
            </div>
            <p>Completed Requests</p>
            <h2>{completedCount}</h2>
            <span className="stat-description">
              Successfully completed
            </span>
          </div>
        </section>

        {/* REQUEST SECTION */}
        <section className="dashboard-content" id="requests">
          <div className="section-heading">
            <div>
              <h2>My Service Requests</h2>
              <p>Submit and track your campus service requests.</p>
            </div>

            <button
              className="request-create-button"
              onClick={() => {
                resetForm();
                setShowForm(true);
              }}
            >
              <Plus size={17} />
              New Request
            </button>
          </div>

          {requestMessage && (
            <div
              className={`request-message ${
                requestError ? "error" : "success"
              }`}
              role="status"
            >
              {requestMessage}
            </div>
          )}

          {/* CREATE / EDIT FORM */}
          {showForm && (
            <div className="request-form-card" id="request-form">
              <div className="request-form-heading">
                <div>
                  <h3>
                    {editingId ? "Edit Request" : "Submit New Request"}
                  </h3>
                  <p>Fill in the details below.</p>
                </div>

                <button
                  className="request-close-button"
                  onClick={resetForm}
                  type="button"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleRequestSubmit}>
                <label htmlFor="service-type">Service Category</label>

                <select
                  id="service-type"
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  required
                >
                  <option value="">Select a service</option>
                  <option value="Academic">Academic Support</option>
                  <option value="Certificate">Certificate Request</option>
                  <option value="IT Support">IT Support</option>
                  <option value="Library">Library Services</option>
                  <option value="Finance">Financial Services</option>
                  <option value="Administrative">Administrative Support</option>
                  <option value="Other">Other</option>
                </select>

                <label htmlFor="request-subject">Subject</label>

                <input
                  id="request-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  maxLength={200}
                  placeholder="Enter request subject"
                  required
                />

                <label htmlFor="request-description">Description</label>

                <textarea
                  id="request-description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={5}
                  placeholder="Describe your request in detail..."
                  required
                />

                <div className="request-form-actions">
                  <button
                    type="button"
                    className="request-cancel-button"
                    onClick={resetForm}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="request-submit-button"
                    disabled={formLoading}
                  >
                    <Send size={16} />
                    {formLoading
                      ? "Saving..."
                      : editingId
                      ? "Update Request"
                      : "Submit Request"}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* REQUEST LIST */}
          <div className="request-list-card">
            <div className="request-list-heading">
              <div>
                <h3>Request History</h3>
                <p>{requests.length} total request(s)</p>
              </div>

              <button
                className="request-refresh-button"
                onClick={loadRequests}
                disabled={requestsLoading}
                title="Refresh requests"
              >
                <RefreshCw size={17} />
              </button>
            </div>

            {requestsLoading ? (
              <div className="request-empty-state">
                <div className="loading-spinner"></div>
                <p>Loading requests...</p>
              </div>
            ) : requests.length === 0 ? (
              <div className="request-empty-state">
                <ClipboardList size={35} />
                <h4>No service requests yet</h4>
                <p>Submit your first request to get started.</p>
              </div>
            ) : (
              <div className="request-list">
                {requests.map((request) => (
                  <article className="request-item" key={request.id}>
                    <div className="request-item-top">
                      <div className="request-item-icon">
                        <ClipboardList size={20} />
                      </div>

                      <div className="request-item-title">
                        <h4>{request.subject}</h4>
                        <span>{request.service_type}</span>
                      </div>

                      <span
                        className={`request-status status-${request.status
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`}
                      >
                        {request.status}
                      </span>
                    </div>

                    <p className="request-item-description">
                      {request.description}
                    </p>

                    <div className="request-item-meta">
                      <span>
                        Request #{request.id}
                      </span>

                      <span>
                        {request.created_at
                          ? new Date(request.created_at).toLocaleDateString()
                          : ""}
                      </span>
                    </div>

                    {request.admin_note && (
                      <div className="request-admin-note">
                        <strong>Admin Note:</strong> {request.admin_note}
                      </div>
                    )}

                    {request.status === "Pending" && (
                      <div className="request-item-actions">
                        <button
                          onClick={() => startEdit(request)}
                          className="request-edit-button"
                        >
                          <Pencil size={15} />
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(request.id)}
                          className="request-delete-button"
                        >
                          <Trash2 size={15} />
                          Delete
                        </button>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* OTHER FEATURES */}
        <section className="dashboard-content">
          <div className="section-heading">
            <div>
              <h2>Campus Overview</h2>
              <p>Explore other UniFlow AI services.</p>
            </div>
          </div>

          <div className="dashboard-content-grid">
            <div className="content-card" id="appointments">
              <div className="content-heading">
                <div className="content-icon purple">
                  <CalendarDays size={21} />
                </div>
                <span className="content-status">Schedule</span>
              </div>

              <h3>Appointments</h3>
              <p>Book and manage university appointments.</p>

              <div className="empty-state">
                <CalendarDays size={27} />
                <span>Appointment booking is coming next.</span>
              </div>
            </div>

            <div className="content-card profile-card" id="profile">
              <div className="content-heading">
                <div className="content-icon green">
                  <UserRound size={21} />
                </div>
                <span className="content-status">My Account</span>
              </div>

              <h3>My Profile</h3>
              <p>Your registered account information.</p>

              <div className="profile-details">
                <div className="profile-avatar">
                  {user.name?.charAt(0).toUpperCase()}
                </div>

                <div>
                  <strong>{user.name}</strong>
                  <span>{user.email}</span>
                </div>
              </div>

              <div className="profile-verified">
                <CheckCircle2 size={16} />
                Account information loaded
              </div>
            </div>

            <div className="content-card assistant-card" id="assistant">
              <div className="content-heading">
                <div className="content-icon purple">
                  <Bot size={21} />
                </div>
                <span className="content-status">Smart Support</span>
              </div>

              <h3>AI Campus Assistant</h3>
              <p>
                Get guided help with campus services, requests,
                and university information.
              </p>

              <div className="assistant-preview">
                <Sparkles size={25} />
                <span>Your smart campus companion</span>
              </div>

              <span className="coming-soon">
                AI Assistant · Coming Soon
              </span>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="dashboard-footer">
          <div className="footer-brand">
            <GraduationCap size={19} />
            <strong>UniFlow <span>AI</span></strong>
          </div>

          <p>© 2026 UniFlow AI · Smart Campus Platform</p>

          <a href="/">
            Back to Home <ChevronRight size={15} />
          </a>
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;
