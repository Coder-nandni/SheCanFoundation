import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

 const handleSubmit = async (e) => {

  e.preventDefault();

  try {

    const res = await axios.post(
      "http://localhost:5000/api/auth/register",
      form
    );

    alert(res.data.message || "Registration Successful");

    setForm({
      name: "",
      email: "",
      password: ""
    });

    navigate("/login");

  } catch (error) {

    console.log("Full Error:", error);

    console.log("Response Data:", error.response?.data);

    alert(
      error.response?.data?.message ||
      "Registration Failed"
    );

  }



  };

  return (

    <div style={styles.page}>

      <div style={styles.card}>

        <h1 style={styles.heading}>
          Create Account
        </h1>

        <p style={styles.subHeading}>
          Join She Can Foundation
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <button
            type="submit"
            style={styles.button}
          >
            Register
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
    width: "400px",
    background: "#fff",
    padding: "35px",
    borderRadius: "15px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.15)"
  },

  heading: {
    textAlign: "center",
    color: "#d63384",
    marginBottom: "10px"
  },

  subHeading: {
    textAlign: "center",
    color: "#777",
    marginBottom: "25px"
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    fontSize: "15px"
  },

  button: {
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    background: "#d63384",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
    fontWeight: "bold"
  }

};

export default Register;