import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../api";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "", profession: "" });
  const [msg, setMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const res = await registerUser(form);
    setMsg(res.message);
    if (res.success) setTimeout(() => navigate("/login"), 1000);
    setIsLoading(false);
  };

  return (
    <div className="container py-5" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <div className="row justify-content-center align-items-center h-100">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-lg border-0">
            <div className="card-body p-5">
              {/* Header with Logo */}
              <div className="text-center mb-4">
                <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center p-3 mb-3">
                  <i className="bi bi-person-plus-fill text-primary" style={{ fontSize: '2rem' }}></i>
                </div>
                <h3 className="fw-bold text-primary">Create Account</h3>
                <p className="text-muted">Join us today and get started</p>
              </div>

              {/* Message Alert */}
              {msg && (
                <div className={`alert ${msg.includes('success') ? 'alert-success' : 'alert-info'} alert-dismissible fade show`} role="alert">
                  {msg}
                  <button type="button" className="btn-close" onClick={() => setMsg("")}></button>
                </div>
              )}

              {/* Registration Form */}
              <form onSubmit={handleSubmit}>
                <div className="row">
                  {["name", "email", "password", "phone", "profession"].map((f) => (
                    <div className="col-md-6 mb-3" key={f}>
                      <label className="form-label fw-medium text-capitalize">
                        {f} {["name", "email", "password"].includes(f) && <span className="text-danger">*</span>}
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-transparent">
                          <i className={`bi ${
                            f === "name" ? "bi-person" : 
                            f === "email" ? "bi-envelope" : 
                            f === "password" ? "bi-lock" : 
                            f === "phone" ? "bi-telephone" : 
                            "bi-briefcase"
                          }`}></i>
                        </span>
                        <input
                          type={f === "password" ? "password" : "text"}
                          className="form-control"
                          name={f}
                          value={form[f]}
                          onChange={handleChange}
                          required={["name", "email", "password"].includes(f)}
                          placeholder={
                            f === "name" ? "Enter your full name" : 
                            f === "email" ? "Enter your email" : 
                            f === "password" ? "Create a strong password" : 
                            f === "phone" ? "Phone number (optional)" : 
                            "Profession (optional)"
                          }
                        />
                      </div>
                    </div>
                  ))}
                </div>
                
                <button 
                  className="btn btn-primary w-100 py-2 fw-medium mt-3" 
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Creating Account...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-person-plus me-2"></i>
                      Create Account
                    </>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="text-center my-4">
                <span className="text-muted">Already have an account?</span>
              </div>

              {/* Login Link */}
              <div className="text-center">
                <Link to="/login" className="btn btn-outline-primary w-100">
                  <i className="bi bi-box-arrow-in-right me-2"></i>
                  Sign In Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}