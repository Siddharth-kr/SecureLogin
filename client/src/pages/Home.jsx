import { useEffect, useState } from "react";
import { getUsers, deleteUser, updateUser } from "../api";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [msg, setMsg] = useState("");
  const [editUser, setEditUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const fetchData = async () => {
    setLoading(true);
    const res = await getUsers(token);
    if (res.success) setUsers(res.users);
    else {
      setMsg(res.message);
      if (res.message.includes("token")) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    }
    setLoading(false);
  };

  useEffect(() => { 
    fetchData(); 
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete user?")) return;
    const res = await deleteUser(id, token);
    setMsg(res.message);
    fetchData();
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const res = await updateUser(editUser._id, editUser, token);
    setMsg(res.message);
    setEditUser(null);
    fetchData();
  };

  return (
    <div className="container py-4">
      {/* Header Section */}
      <div className="card shadow border-0 mb-4">
        <div className="card-body p-4">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h3 className="mb-1 text-primary">User Management</h3>
              <p className="text-muted mb-0">Manage all registered users in the system</p>
            </div>
            <button
              className="btn btn-outline-danger d-flex align-items-center"
              onClick={() => {
                localStorage.removeItem("token");
                navigate("/login");
              }}
            >
              <i className="bi bi-box-arrow-right me-2"></i>
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Message Alert */}
      {msg && (
        <div className="alert alert-info alert-dismissible fade show mb-4" role="alert">
          {msg}
          <button type="button" className="btn-close" onClick={() => setMsg("")}></button>
        </div>
      )}

      {/* Users Table */}
      <div className="card shadow border-0">
        <div className="card-body p-0">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-2 text-muted">Loading users...</p>
            </div>
          ) : users.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-people display-1 text-muted"></i>
              <p className="mt-3 text-muted">No users found</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Profession</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id}>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '40px', height: '40px' }}>
                            <i className="bi bi-person text-primary"></i>
                          </div>
                          <div className="fw-medium">{u.name}</div>
                        </div>
                      </td>
                      <td>{u.email}</td>
                      <td>{u.phone}</td>
                      <td>
                        <span className="badge bg-secondary bg-opacity-10 text-secondary">
                          {u.profession}
                        </span>
                      </td>
                      <td>
                        <div className="d-flex gap-2">
                          <button 
                            className="btn btn-sm btn-outline-primary d-flex align-items-center"
                            onClick={() => setEditUser(u)}
                          >
                            <i className="bi bi-pencil me-1"></i> Edit
                          </button>
                          <button 
                            className="btn btn-sm btn-outline-danger d-flex align-items-center"
                            onClick={() => handleDelete(u._id)}
                          >
                            <i className="bi bi-trash me-1"></i> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {editUser && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit User</h5>
                <button type="button" className="btn-close" onClick={() => setEditUser(null)}></button>
              </div>
              <form onSubmit={handleUpdate}>
                <div className="modal-body">
                  {["name", "phone", "profession"].map((f) => (
                    <div className="mb-3" key={f}>
                      <label className="form-label text-capitalize">{f}</label>
                      <input
                        className="form-control"
                        value={editUser[f] || ""}
                        onChange={(e) => setEditUser({ ...editUser, [f]: e.target.value })}
                      />
                    </div>
                  ))}
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setEditUser(null)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Save Changes</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}