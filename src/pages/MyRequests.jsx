
import { useState } from "react";
import {
  ClipboardList, Plus, Search, Clock3,
  CheckCircle2, XCircle, FileText, X
} from "lucide-react";
import "./MyRequests.css";

export default function MyRequests() {
  const [requests, setRequests] = useState([
    {
      id: "UF-1001",
      title: "Student ID Card",
      category: "Student Services",
      date: "Oct 28, 2026",
      status: "Pending",
      description: "Request for a new student ID card."
    },
    {
      id: "UF-1002",
      title: "Academic Transcript",
      category: "Academic",
      date: "Oct 25, 2026",
      status: "Approved",
      description: "Request for an academic transcript."
    },
    {
      id: "UF-1003",
      title: "Library Access",
      category: "Library",
      date: "Oct 20, 2026",
      status: "Rejected",
      description: "Request for library access."
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [form, setForm] = useState({
    title: "",
    category: "Student Services",
    description: ""
  });

  const submitRequest = (e) => {
    e.preventDefault();

    const newRequest = {
      id: `UF-${1001 + requests.length}`,
      title: form.title,
      category: form.category,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric"
      }),
      status: "Pending",
      description: form.description
    };

    setRequests([newRequest, ...requests]);
    setForm({
      title: "",
      category: "Student Services",
      description: ""
    });
    setShowForm(false);
  };

  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      request.title.toLowerCase().includes(search.toLowerCase()) ||
      request.id.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || request.status === filter;

    return matchesSearch && matchesFilter;
  });

  const count = (status) =>
    requests.filter((r) => r.status === status).length;

  return (
    <div className="requests-page">
      <div className="requests-header">
        <div>
          <h1>My Requests</h1>
          <p>Manage and track all your campus service requests.</p>
        </div>

        <button
          className="new-request-btn"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} /> New Request
        </button>
      </div>

      <div className="request-stats">
        <div className="request-stat-card">
          <span className="stat-icon purple"><ClipboardList /></span>
          <p>Total Requests</p>
          <h2>{requests.length}</h2>
        </div>

        <div className="request-stat-card">
          <span className="stat-icon orange"><Clock3 /></span>
          <p>Pending</p>
          <h2>{count("Pending")}</h2>
        </div>

        <div className="request-stat-card">
          <span className="stat-icon green"><CheckCircle2 /></span>
          <p>Approved</p>
          <h2>{count("Approved")}</h2>
        </div>

        <div className="request-stat-card">
          <span className="stat-icon red"><XCircle /></span>
          <p>Rejected</p>
          <h2>{count("Rejected")}</h2>
        </div>
      </div>

      <div className="requests-list-card">
        <div className="requests-list-header">
          <div>
            <h2>Request History</h2>
            <p>View and track your submitted requests.</p>
          </div>

          <div className="request-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search requests..."
            />
          </div>
        </div>

        <div className="request-filters">
          {["All", "Pending", "Approved", "Rejected"].map((item) => (
            <button
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="request-table">
          <div className="request-table-heading">
            <span>REQUEST</span>
            <span>CATEGORY</span>
            <span>SUBMITTED</span>
            <span>STATUS</span>
          </div>

          {filteredRequests.map((request) => (
            <div className="request-row" key={request.id}>
              <div className="request-name">
                <span className="request-file-icon"><FileText /></span>
                <div>
                  <strong>{request.title}</strong>
                  <small>{request.id}</small>
                </div>
              </div>

              <span className="request-category">{request.category}</span>
              <span className="request-date">{request.date}</span>

              <span className={`request-status ${request.status.toLowerCase()}`}>
                {request.status}
              </span>
            </div>
          ))}

          {filteredRequests.length === 0 && (
            <div className="no-requests">
              No requests found.
            </div>
          )}
        </div>
      </div>

      {showForm && (
        <div className="request-modal-overlay">
          <form className="request-modal" onSubmit={submitRequest}>
            <div className="modal-heading">
              <div>
                <h2>Create New Request</h2>
                <p>Submit a new campus service request.</p>
              </div>
              <button
                type="button"
                className="close-modal"
                onClick={() => setShowForm(false)}
              >
                <X />
              </button>
            </div>

            <label>Request Title</label>
            <input
              required
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
              placeholder="Enter request title"
            />

            <label>Category</label>
            <select
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value })
              }
            >
              <option>Student Services</option>
              <option>Academic</option>
              <option>Library</option>
              <option>IT Support</option>
              <option>Other</option>
            </select>

            <label>Description</label>
            <textarea
              required
              rows="4"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Describe your request..."
            />

            <button className="submit-request-btn" type="submit">
              Submit Request
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
