import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const active = ({ isActive }) =>
    `px-3 py-2 rounded ${isActive ? "bg-black text-white" : "hover:bg-black/10"}`;

  return (
    <nav style={{display:"flex",alignItems:"center",gap:16, padding:"12px 16px", borderBottom:"1px solid #eee"}}>
      <Link to="/" style={{fontWeight:700, fontSize:18}}>Notes App</Link>
      <NavLink className={active} to="/">Home</NavLink>
      <NavLink className={active} to="/notes">AddNotes</NavLink>
      <div style={{marginLeft:"auto", display:"flex", gap:12, alignItems:"center"}}>
        {user ? (
          <>
            <span style={{opacity:0.8}}>Hi, {user?.name || user?.email}</span>
            <button onClick={handleLogout} style={{padding:"8px 12px", borderRadius:8, border:"1px solid #ddd", cursor:"pointer"}}>
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink className={active} to="/login">Login</NavLink>
            <NavLink className={active} to="/register">Register</NavLink>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;