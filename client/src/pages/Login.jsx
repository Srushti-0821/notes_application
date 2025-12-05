import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/notes";

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await login(form.email, form.password); // GET with params (as per your API)
    if (ok) navigate(from, { replace: true });
  };

  return (
    <div style={{maxWidth:420, margin:"40px auto"}}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit} style={{display:"grid", gap:12}}>
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={onChange} required />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={onChange} required />
        <button disabled={loading} type="submit" style={{padding:"10px 12px", borderRadius:8}}>
          {loading ? "Authenticating..." : "Login"}
        </button>
      </form>
      <p style={{marginTop:12}}>New user? <Link to="/register">Create account</Link></p>
    </div>
  );
};

export default Login;