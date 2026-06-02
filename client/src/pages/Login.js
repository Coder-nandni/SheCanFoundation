import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const navigate = useNavigate();

const handleSubmit = async (e) => {

  e.preventDefault();

  try {

    const res = await axios.post(
      "http://localhost:5000/api/auth/login",
      form
    );

    console.log(res.data);

    localStorage.setItem(
      "userEmail",
      res.data.user.email
    );

    localStorage.setItem(
      "userName",
      res.data.user.name
    );

    alert("Login Successful");
    localStorage.setItem("token", "loggedin");
    navigate("/admin");

  } catch (error) {

    console.log(error.response?.data);

    alert(
      error.response?.data?.message ||
      "Login Failed"
    );

  }

};

  return (

    <div style={styles.page}>

      <div style={styles.card}>

        <h1 style={styles.heading}>
          Welcome Back
        </h1>

        <p style={styles.subHeading}>
          Login to your account
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            Login
          </button>

        </form>

      </div>

    </div>

  );

}

const styles = {

  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f8d7e8"
  },

  card: {
    width: "380px",
    background: "#fff",
    padding: "35px",
    borderRadius: "15px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.15)"
  },

  heading: {
    textAlign: "center",
    color: "#d63384"
  },

  subHeading: {
    textAlign: "center",
    color: "#777",
    marginBottom: "20px"
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    border: "1px solid #ddd",
    borderRadius: "8px"
  },

  button: {
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    background: "#d63384",
    color: "white",
    fontSize: "16px",
    cursor: "pointer"
  }

};

export default Login;