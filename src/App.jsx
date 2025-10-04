import { useEffect } from "react";
import "./App.css";
import { Outlet, useNavigate } from "react-router";

function App() {
  const navigate = useNavigate();
  useEffect(() => {
    navigate(`dashboard`);
  });
  return <Outlet />;
}

export default App;
