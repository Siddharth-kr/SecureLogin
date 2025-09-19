import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../api";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const res = await loginUser(form);
    setMsg(res.message);
    if (res.success && res.token) {
      localStorage.setItem("token", res.token);
      navigate("/home");
    }
    setIsLoading(false);
  };

  return (
    <div className="container py-5" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <div className="row justify-content-center align-items-center h-100">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-lg border-0">
            <div className="card-body p-5">
              {/* Header with Logo */}
              <div className="text-center mb-4">
                <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center p-3 mb-3">
                  <i className="bi bi-person-check-fill text-primary" style={{ fontSize: '2rem' }}></i>
                </div>
                <h3 className="fw-bold text-primary">Welcome Back</h3>
                <p className="text-muted">Sign in to your account to continue</p>
              </div>

              {/* Message Alert */}
              {msg && (
                <div className={`alert ${msg.includes('success') ? 'alert-success' : 'alert-info'} alert-dismissible fade show`} role="alert">
                  {msg}
                  <button type="button" className="btn-close" onClick={() => setMsg("")}></button>
                </div>
              )}

              {/* Login Form */}
              <form onSubmit={handleSubmit}>
                {["email", "password"].map((f) => (
                  <div className="mb-3" key={f}>
                    <label className="form-label fw-medium text-capitalize">
                      {f === "password" ? (
                        <>
                          Password
                          {/* <Link to="/forgot-password" className="float-end text-decoration-none fs-7">
                            Forgot password?
                          </Link> */}
                        </>
                      ) : (
                        f
                      )}
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-transparent">
                        <i className={`bi ${f === "email" ? "bi-envelope" : "bi-lock"}`}></i>
                      </span>
                      <input
                        type={f}
                        className="form-control"
                        name={f}
                        value={form[f]}
                        onChange={handleChange}
                        required
                        placeholder={f === "email" ? "Enter your email" : "Enter your password"}
                      />
                    </div>
                  </div>
                ))}
                
                <button 
                  className="btn btn-primary w-100 py-2 fw-medium mt-3" 
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Signing in...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-box-arrow-in-right me-2"></i>
                      Sign In
                    </>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="text-center my-4">
                <span className="text-muted">Or</span>
              </div>

              {/* Register Link */}
              <div className="text-center">
                <p className="text-muted mb-0">
                  Don't have an account?{" "}
                  <Link to="/register" className="text-decoration-none fw-medium">
                    Create one now
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}