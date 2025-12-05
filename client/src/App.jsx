import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import AllRoutes from "./routes/AllRoutes";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <AllRoutes />
      <Toaster position="top-center" />
    </>
  );
}

export default App;