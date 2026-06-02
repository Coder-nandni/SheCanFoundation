import { useEffect, useState } from "react";
import axios from "axios";

export default function Admin() {

  const [data, setData] = useState([]);
const [search, setSearch] = useState("");
const [loading, setLoading] = useState(true);
const [editingId, setEditingId] = useState(null);

const [editForm, setEditForm] = useState({
  name: "",
  email: "",
  message: ""
});

  useEffect(() => {

    fetchData();

  }, []);

  const fetchData = () => {

  setLoading(true);

  axios
    .get("http://localhost:5000/api/forms/all")
    .then((res) => {

      setData(res.data);

      setLoading(false);

    })
    .catch((err) => {

      console.log(err);

      setLoading(false);

    });

};

  const deleteMessage = async (id) => {

  try {

    const res = await axios.delete(
      `http://localhost:5000/api/forms/${id}`
    );

    console.log(res.data);

    fetchData();

    alert("Deleted Successfully");

  } catch (error) {

    console.log(error.response?.data);

    alert(error.response?.data?.message);

  }

};
const startEdit = (item) => {

  setEditingId(item._id);

  setEditForm({
    name: item.name || "",
    email: item.email || "",
    message: item.message || ""
  });

};
const updateMessage = async () => {

  try {

    await axios.put(
      `http://localhost:5000/api/forms/${editingId}`,
      editForm
    );

    setEditingId(null);

    fetchData();

    alert("Message Updated");

  } catch (error) {

    console.log(error);

  }

};

  

  const logout = () => {

  localStorage.clear();

  window.location.href = "/login";

};

if (loading) {

  return (
    <h2 style={{
      textAlign: "center",
      marginTop: "50px"
    }}>
      Loading...
    </h2>
  );

}

return (

    <div style={styles.page}>

      {/* Sidebar */}

      <div style={styles.sidebar}>

        <h2 style={styles.logo}>
          She Can Foundation
        </h2>

        <ul style={styles.menu}>
          <li style={styles.menuItem}>📊 Dashboard</li>
          <li style={styles.menuItem}>📝 Messages</li>
          <li style={styles.menuItem}>👥 Users</li>
          <li style={styles.menuItem}>⚙ Settings</li>
        </ul>

        <button
          style={styles.logoutBtn}
          onClick={logout}
        >
          Logout
        </button>

      </div>

      {/* Main */}

      <div style={styles.main}>

        <h1 style={styles.heading}>
          Admin Dashboard
        </h1>

        <h3 style={styles.welcome}>
          Welcome {localStorage.getItem("userEmail")}
        </h3>

        {/* Cards */}

        <div style={styles.cards}>

          <div style={styles.card}>
            <h3>Total Messages</h3>
            <h1>{data.length}</h1>
          </div>

          <div style={styles.card}>
            <h3>NGO Name</h3>
            <h2>She Can Foundation</h2>
          </div>

          <div style={styles.card}>
            <h3>Status</h3>
            <h2>Active</h2>
          </div>

        </div>

        {/* Table */}

        <div style={styles.tableContainer}>

          <h2>Contact Form Submissions</h2>

          <input
            type="text"
            placeholder="🔍 Search by name..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            style={styles.search}
          />

          <table style={styles.table}>

            <thead>

              <tr>
  <th style={styles.th}>Name</th>
  <th style={styles.th}>Email</th>
  <th style={styles.th}>Message</th>
  <th style={styles.th}>Date</th>
  <th style={styles.th}>Action</th>
</tr>

            </thead>

            <tbody>

{data.length === 0 ? (

<tr>
  <td colSpan="5" style={styles.td}>
    No Messages Found
  </td>
</tr>

) : (

data
.filter((item) =>
  (item.name || "")
    .toLowerCase()
    .includes(search.toLowerCase())
)
.map((item) => (

<tr key={item._id}>

  <td style={styles.td}>
    {item.name || "N/A"}
  </td>

  <td style={styles.td}>
    {item.email || "N/A"}
  </td>

  <td style={styles.td}>
    {item.message || "N/A"}
  </td>

  <td style={styles.td}>
    {item.createdAt
      ? new Date(
          item.createdAt
        ).toLocaleDateString()
      : "-"
    }
  </td>

  <td style={styles.td}>

    <button
  style={styles.editBtn}
  onClick={() => startEdit(item)}
>
  ✏ Edit
</button>

    <button
  style={styles.deleteBtn}
  onClick={() => {
    console.log(item);
    deleteMessage(item._id);
  }}
>
  Delete
</button>

  </td>

</tr>

))

)}

</tbody>

          </table>

        </div>
      {editingId && (

<div style={styles.modal}>

  <div style={styles.modalContent}>

    <h2
      style={{
        textAlign: "center",
        color: "#d63384",
        marginBottom: "20px"
      }}
    >
      ✏ Edit Message
    </h2>

    <input
      type="text"
      placeholder="Name"
      value={editForm.name}
      onChange={(e) =>
        setEditForm({
          ...editForm,
          name: e.target.value
        })
      }
      style={styles.input}
    />

    <input
      type="email"
      placeholder="Email"
      value={editForm.email}
      onChange={(e) =>
        setEditForm({
          ...editForm,
          email: e.target.value
        })
      }
      style={styles.input}
    />

    <textarea
      placeholder="Message"
      value={editForm.message}
      onChange={(e) =>
        setEditForm({
          ...editForm,
          message: e.target.value
        })
      }
      style={styles.textarea}
    />

    <div style={styles.btnGroup}>

      <button
        style={styles.saveBtn}
        onClick={updateMessage}
      >
        💾 Save Changes
      </button>

      <button
        style={styles.cancelBtn}
        onClick={() => setEditingId(null)}
      >
        ✖ Cancel
      </button>

    </div>

  </div>

</div>

)}
      </div>

    </div>

  );

}

const styles = {

  page: {
    display: "flex",
    minHeight: "100vh",
    background: "#f4f6f9"
  },

  sidebar: {
    width: "260px",
    background: "#d63384",
    color: "#fff",
    padding: "25px"
  },

  logo: {
    textAlign: "center",
    marginBottom: "40px"
  },

  menu: {
    listStyle: "none",
    padding: 0
  },

  menuItem: {
    padding: "15px",
    marginBottom: "10px",
    borderRadius: "8px",
    background: "rgba(255,255,255,0.15)",
    cursor: "pointer"
  },

  logoutBtn: {
    width: "100%",
    padding: "12px",
    marginTop: "30px",
    border: "none",
    borderRadius: "8px",
    background: "#fff",
    color: "#d63384",
    fontWeight: "bold",
    cursor: "pointer"
  },

  main: {
    flex: 1,
    padding: "30px"
  },

  heading: {
    color: "#333"
  },

  welcome: {
    color: "#666",
    marginBottom: "25px"
  },

  cards: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "30px"
  },

  card: {
    background: "#fff",
    padding: "20px",
    minWidth: "220px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
  },

  tableContainer: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
  },

  search: {
    width: "100%",
    padding: "12px",
    marginTop: "15px",
    marginBottom: "20px",
    borderRadius: "8px",
    border: "1px solid #ddd"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse"
  },

  th: {
    background: "#d63384",
    color: "#fff",
    padding: "12px",
    textAlign: "left"
  },

  td: {
    padding: "12px",
    borderBottom: "1px solid #ddd"
  },

  deleteBtn: {
    background: "#dc3545",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer"
  },
  editBtn: {
  background: "#0d6efd",
  color: "#fff",
  border: "none",
  padding: "8px 12px",
  borderRadius: "6px",
  cursor: "pointer",
  marginRight: "8px"
},



modalContent: {
  background: "#fff",
  padding: "30px",
  borderRadius: "20px",
  width: "450px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  animation: "fadeIn 0.3s ease"
},

input: {
  width: "100%",
  padding: "12px",
  border: "1px solid #ddd",
  borderRadius: "10px",
  marginBottom: "15px",
  fontSize: "15px",
  outline: "none"
},

textarea: {
  width: "100%",
  height: "120px",
  padding: "12px",
  border: "1px solid #ddd",
  borderRadius: "10px",
  resize: "none",
  fontSize: "15px",
  marginBottom: "15px",
  outline: "none"
},

btnGroup: {
  display: "flex",
  gap: "10px",
  marginTop: "10px"
},

saveBtn: {
  flex: 1,
  background: "#198754",
  color: "#fff",
  border: "none",
  padding: "12px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold"
},

cancelBtn: {
  flex: 1,
  background: "#dc3545",
  color: "#fff",
  border: "none",
  padding: "12px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold"
},
modal: {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.5)",
  backdropFilter: "blur(4px)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 999
}

};