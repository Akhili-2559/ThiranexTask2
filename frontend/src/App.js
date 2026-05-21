import { useState } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {

  const [page, setPage] = useState("login");

  const [user, setUser] = useState(null);

  return (

    <div>

      {!user ? (

        page === "login" ? (

          <Login
            setPage={setPage}
            setUser={setUser}
          />

        ) : (

          <Register
            setPage={setPage}
          />

        )

      ) : (

        <Dashboard
          user={user}
          setUser={setUser}
        />

      )}

      <ToastContainer
        position="top-right"
        autoClose={2000}
      />

    </div>

  );
}

export default App;