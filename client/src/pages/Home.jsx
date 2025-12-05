import { Link } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";

const Home = () => {
  const { user } = useAuth();
  return (
    <div style={{padding:24}}>
      <h1>Welcome to Notes Application</h1>
      {!user ? (
        <p>
          Please <Link to="/login">Login</Link> or{" "}
          <Link to="/register">Register</Link> to start creating notes.
        </p>
      ) : (
        <p>
          Head over to your <Link to="/notes">Notes</Link>.
        </p>
      )}
    </div>
  );
};

export default Home;
