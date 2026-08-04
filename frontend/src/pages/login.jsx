import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/footer";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async () => {
    if (!formData.email || !formData.password) {
      alert("Please enter Email and Password");
      return;
    }

    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/api/accounts/"
      );

      const user = response.data.find(
        (u) =>
          u.email === formData.email &&
          u.password === formData.password
      );

      if (user) {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userName", user.full_name);
        localStorage.setItem("userEmail", user.email);

        alert("Login Successful");
        // navigate("/");
        window.location.href = "/";
      } else {
        alert("Invalid Email or Password");
      }
    } catch (error) {
      console.log(error);
      alert("Login Failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container py-5">
        <div
          className="card shadow p-4 mx-auto"
          style={{ maxWidth: "450px" }}
        >
          <h2 className="text-center mb-4">Login</h2>

          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="mb-4">
            <label>Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <button
            className="btn btn-success w-100"
            onClick={handleLogin}
          >
            Login
          </button>

          <p className="text-center mt-3">
            Don't have an account?{" "}
            <Link to="/register">Register</Link>
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Login;