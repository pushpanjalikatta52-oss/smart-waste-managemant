
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
  useNavigate
} from "react-router-dom";
import "./App.css";

const apiOrigin = (import.meta.env.VITE_API_URL || "http://localhost:5000")
  .replace(/\/+$/, "");
const API = `${apiOrigin.startsWith("http") ? apiOrigin : `https://${apiOrigin}`}/api`;

function getUser() {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
}

async function apiRequest(path, options = {}) {
  const token = localStorage.getItem("token");

  let response;

  try {
    response = await fetch(`${API}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers
      }
    });
  } catch {
    throw new Error("Cannot connect to the server. Make sure the backend is running on http://localhost:5000.");
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error("The server returned an invalid response");
  }

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

function Navbar() {
  const user = getUser();
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <Link to="/" className="logo">♻ EcoClean</Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        {user && user.role === "user" && (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/report">Report Garbage</Link>
            <Link to="/my-reports">My Reports</Link>
          </>
        )}

        {user && user.role === "admin" && (
          <Link to="/admin">Admin Dashboard</Link>
        )}

        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="nav-button">Register</Link>
          </>
        ) : (
          <button className="logout-btn" onClick={logout}>Logout</button>
        )}
      </div>
    </nav>
  );
}

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="tagline">A CLEANER CITY STARTS WITH YOU</span>
          <h1>Let's Make Our City <span>Cleaner & Greener</span></h1>
          <p>
            Report garbage-filled areas, track collection requests,
            and help create a cleaner environment for everyone.
          </p>
          <div className="hero-buttons">
            <Link to="/register" className="primary-btn">Get Started</Link>
            <Link to="/login" className="secondary-btn">Login</Link>
          </div>
        </div>

        <div className="hero-icon">♻️</div>
      </section>

      <section className="section">
        <h2>How It Works</h2>
        <p className="section-subtitle">Three simple steps for a cleaner community.</p>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">📍</div>
            <h3>Report Garbage</h3>
            <p>Submit the area, landmark and details of the waste problem.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🚛</div>
            <h3>Track Collection</h3>
            <p>Follow your report as the collection team handles it.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🌱</div>
            <h3>Cleaner Environment</h3>
            <p>Work together to keep streets and public areas clean.</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Your Small Action Makes a Big Difference</h2>
        <p>Join us in building a cleaner and healthier community.</p>
        <Link to="/register" className="primary-btn">Report an Issue</Link>
      </section>

      <Footer />
    </>
  );
}

function Footer() {
  return (
    <footer>
      <h3>♻ EcoClean</h3>
      <p>Smart Waste Management System</p>
      <p>© 2026 EcoClean. Building a cleaner future.</p>
    </footer>
  );
}

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const data = await apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify(form)
      });

      setMessage(data.message);
      setTimeout(() => navigate("/login"), 1000);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="auth-icon">🌱</div>
        <h2>Create Account</h2>
        <p>Join our clean city community.</p>

        <label>Full Name</label>
        <input name="name" value={form.name} onChange={handleChange}
          placeholder="Enter your name" required />

        <label>Email Address</label>
        <input name="email" type="email" value={form.email}
          onChange={handleChange} placeholder="Enter your email" required />

        <label>Password</label>
        <input name="password" type="password" value={form.password}
          onChange={handleChange} placeholder="Create password"
          minLength="6" required />

        <button className="primary-btn full-btn">Register</button>
        {message && <p className="success">{message}</p>}
        {error && <p className="error">{error}</p>}

        <p className="auth-switch">
          Already registered? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const data = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify(form)
      });

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      navigate(data.user.role === "admin" ? "/admin" : "/dashboard");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <div className="auth-icon">♻️</div>
        <h2>Welcome Back</h2>
        <p>Login to your EcoClean account.</p>

        <label>Email Address</label>
        <input name="email" type="email" value={form.email}
          onChange={handleChange} placeholder="Enter your email" required />

        <label>Password</label>
        <input name="password" type="password" value={form.password}
          onChange={handleChange} placeholder="Enter your password" required />

        <button className="primary-btn full-btn">Login</button>
        {error && <p className="error">{error}</p>}

        <p className="auth-switch">
          New user? <Link to="/register">Create account</Link>
        </p>
      </form>
    </div>
  );
}

function ProtectedRoute({ children, admin = false }) {
  const user = getUser();
  const token = localStorage.getItem("token");

  if (!token || !user) return <Navigate to="/login" />;
  if (admin && user.role !== "admin") return <Navigate to="/dashboard" />;
  if (!admin && user.role !== "user") return <Navigate to="/admin" />;

  return children;
}

function Dashboard() {
  const user = getUser();

  return (
    <div className="page-container">
      <div className="welcome-banner">
        <span>USER DASHBOARD</span>
        <h1>Welcome, {user?.name}!</h1>
        <p>Help us make your community cleaner and healthier.</p>
      </div>

      <div className="feature-grid dashboard-grid">
        <Link to="/report" className="feature-card dashboard-card">
          <div className="feature-icon">📝</div>
          <h3>Report Garbage</h3>
          <p>Report a new garbage-filled location.</p>
        </Link>

        <Link to="/my-reports" className="feature-card dashboard-card">
          <div className="feature-icon">📋</div>
          <h3>My Reports</h3>
          <p>View and manage your submitted reports.</p>
        </Link>
      </div>
    </div>
  );
}

function ReportGarbage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    area: "",
    landmark: "",
    description: "",
    wasteType: "Household"
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const data = await apiRequest("/reports", {
        method: "POST",
        body: JSON.stringify(form)
      });

      setMessage(data.message);
      setForm({
        area: "",
        landmark: "",
        description: "",
        wasteType: "Household"
      });
      setTimeout(() => navigate("/my-reports"), 1000);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="form-page">
      <form className="report-form" onSubmit={handleSubmit}>
        <h2>Report Garbage</h2>
        <p>Provide the location and details of the waste problem.</p>

        <label>Area</label>
        <input name="area" value={form.area} onChange={handleChange}
          placeholder="Enter area name" required />

        <label>Landmark</label>
        <input name="landmark" value={form.landmark} onChange={handleChange}
          placeholder="Enter nearby landmark" required />

        <label>Description</label>
        <textarea name="description" value={form.description}
          onChange={handleChange} minLength="10"
          placeholder="Describe the garbage problem (minimum 10 characters)"
          required />

        <label>Waste Type</label>
        <select name="wasteType" value={form.wasteType} onChange={handleChange}>
          <option>Household</option>
          <option>Plastic</option>
          <option>Construction</option>
          <option>Other</option>
        </select>

        <button className="primary-btn full-btn">Submit Report</button>
        {message && <p className="success">{message}</p>}
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
}

function MyReports() {
  const [reports, setReports] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadReports() {
    try {
      const data = await apiRequest("/reports/my-reports");
      setReports(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;

    apiRequest("/reports/my-reports")
      .then(data => {
        if (active) {
          setReports(data);
          setError("");
        }
      })
      .catch(err => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function deleteReport(id) {
    if (!window.confirm("Are you sure you want to delete this report?")) return;

    try {
      await apiRequest(`/reports/${id}`, { method: "DELETE" });
      loadReports();
    } catch (err) {
      setError(err.message);
    }
  }

  async function editReport(report) {
    const area = window.prompt("Enter area:", report.area);
    if (area === null) return;

    const landmark = window.prompt("Enter landmark:", report.landmark);
    if (landmark === null) return;

    const description = window.prompt("Enter description:", report.description);
    if (description === null) return;

    const wasteType = window.prompt(
      "Enter waste type: Household, Plastic, Construction, Other",
      report.wasteType
    );
    if (wasteType === null) return;

    try {
      await apiRequest(`/reports/${report._id}`, {
        method: "PUT",
        body: JSON.stringify({ area, landmark, description, wasteType })
      });
      loadReports();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="page-container">
      <h1 className="page-title">My Waste Reports</h1>
      <p className="section-subtitle">Track your submitted garbage reports.</p>

      {loading && <p>Loading reports...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && reports.length === 0 && <p>No reports found yet.</p>}

      <div className="report-grid">
        {reports.map(report => (
          <div className="report-card" key={report._id}>
            <span className={`status ${report.status.replace(" ", "-")}`}>
              {report.status}
            </span>
            <h3>{report.area}</h3>
            <p><b>Landmark:</b> {report.landmark}</p>
            <p><b>Description:</b> {report.description}</p>
            <p><b>Waste Type:</b> {report.wasteType}</p>
            <p><b>Date:</b> {new Date(report.date).toLocaleDateString()}</p>

            {report.status === "Reported" && (
              <div className="action-row">
                <button className="edit-btn" onClick={() => editReport(report)}>
                  Edit
                </button>
                <button className="delete-btn" onClick={() => deleteReport(report._id)}>
                  Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminDashboard() {
  const [reports, setReports] = useState([]);
  const [counts, setCounts] = useState({
    Reported: 0,
    "In Progress": 0,
    Collected: 0
  });
  const [filter, setFilter] = useState("");
  const [error, setError] = useState("");

  async function loadData() {
    try {
      const query = filter ? `?status=${encodeURIComponent(filter)}` : "";
      const [reportData, countData] = await Promise.all([
        apiRequest(`/reports/all${query}`),
        apiRequest("/reports/counts")
      ]);

      setReports(reportData);
      setCounts(countData);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    let active = true;
    const query = filter ? `?status=${encodeURIComponent(filter)}` : "";

    Promise.all([
      apiRequest(`/reports/all${query}`),
      apiRequest("/reports/counts")
    ])
      .then(([reportData, countData]) => {
        if (active) {
          setReports(reportData);
          setCounts(countData);
          setError("");
        }
      })
      .catch(err => {
        if (active) setError(err.message);
      });

    return () => {
      active = false;
    };
  }, [filter]);

  async function updateStatus(id, status) {
    try {
      await apiRequest(`/reports/${id}`, {
        method: "PUT",
        body: JSON.stringify({ status })
      });
      loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteReport(id) {
    if (!window.confirm("Delete this report permanently?")) return;

    try {
      await apiRequest(`/reports/${id}`, { method: "DELETE" });
      loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="page-container">
      <div className="welcome-banner">
        <span>ADMIN CONTROL PANEL</span>
        <h1>Admin Dashboard</h1>
        <p>Manage and monitor waste collection requests.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span>📝</span>
          <h2>{counts.Reported}</h2>
          <p>Reported</p>
        </div>
        <div className="stat-card">
          <span>🚛</span>
          <h2>{counts["In Progress"]}</h2>
          <p>In Progress</p>
        </div>
        <div className="stat-card">
          <span>✅</span>
          <h2>{counts.Collected}</h2>
          <p>Collected</p>
        </div>
      </div>

      <div className="table-heading">
        <h2>Manage Reports</h2>
        <select value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="">All Reports</option>
          <option value="Reported">Reported</option>
          <option value="In Progress">In Progress</option>
          <option value="Collected">Collected</option>
        </select>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Area</th>
              <th>Landmark</th>
              <th>Waste Type</th>
              <th>Reported By</th>
              <th>Status</th>
              <th>Update Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {reports.map(report => (
              <tr key={report._id}>
                <td>{report.area}</td>
                <td>{report.landmark}</td>
                <td>{report.wasteType}</td>
                <td>{report.reportedBy?.name || "User"}</td>
                <td>{report.status}</td>
                <td>
                  <select value={report.status}
                    onChange={e => updateStatus(report._id, e.target.value)}>
                    <option value="Reported">Reported</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Collected">Collected</option>
                  </select>
                </td>
                <td>
                  <button className="delete-btn"
                    onClick={() => deleteReport(report._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {reports.length === 0 && (
              <tr><td colSpan="7">No reports found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={
          <ProtectedRoute><Dashboard /></ProtectedRoute>
        } />
        <Route path="/report" element={
          <ProtectedRoute><ReportGarbage /></ProtectedRoute>
        } />
        <Route path="/my-reports" element={
          <ProtectedRoute><MyReports /></ProtectedRoute>
        } />
        <Route path="/admin" element={
          <ProtectedRoute admin><AdminDashboard /></ProtectedRoute>
        } />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
