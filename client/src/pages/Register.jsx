import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await register(form.name, form.email, form.password);
    if (ok) navigate("/login");
  };

  return (
    <div style={{maxWidth:420, margin:"40px auto"}}>
      <h2>Create account</h2>
      <form onSubmit={handleSubmit} style={{display:"grid", gap:12}}>
        <input name="name" placeholder="Name" value={form.name} onChange={onChange} required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={onChange} required />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={onChange} required />
        <button disabled={loading} type="submit" style={{padding:"10px 12px", borderRadius:8}}>
          {loading ? "Submitting..." : "Register"}
        </button>
      </form>
      <p style={{marginTop:12}}>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
};

export default Register;