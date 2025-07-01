import { useState, useEffect } from "react";
import axiosClient from "../../Contextt/axiosClient";
import { FaSearch, FaTrash } from "react-icons/fa";
import DataTable from "react-data-table-component";
import { Form, Button, InputGroup, Spinner } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "../users/users.css";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data } = await axiosClient.get("http://127.0.0.1:8000/api/users");
        setUsers(data);
        setFilteredUsers(data);
      } catch (error) {
        console.error("Failed to fetch users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  useEffect(() => {
    const result = users.filter(user => {
      return (
        user.firstname.toLowerCase().includes(search) ||
        user.lastname.toLowerCase().includes(search) ||
        user.email.toLowerCase().includes(search)
      );
    });
    setFilteredUsers(result);
  }, [search, users]);

  const deleteUser = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this user?");
    if (confirmDelete) {
      try {
        await axiosClient.delete(`http://127.0.0.1:8000/api/users/${id}`);
        setUsers(users.filter((user) => user.id !== id));
        alert("User deleted successfully.");
      } catch (e) {
        console.error(e);
        alert("Failed to delete user.");
      }
    }
  };

  const columns = [
    {
      name: "ID",
      selector: row => row.id,
      sortable: true,
      width: "70px"
    },
    {
      name: "Prenom",
      selector: row => row.firstname,
      sortable: true
    },
    {
      name: "Nom",
      selector: row => row.lastname,
      sortable: true
    },
    {
      name: "Email",
      selector: row => row.email,
      sortable: true
    },
    {
      name: "Telephone",
      selector: row => row.telephone,
      sortable: true
    },
    {
      name: "Actions",
      cell: row => (
        <Button
          variant="outline-danger"
          size="sm"
          onClick={() => deleteUser(row.id)}
          title="Delete User"
        >
          <FaTrash />
        </Button>
      ),
      ignoreRowClick: true,
      width: "100px"
    }
  ];

  return (
    <div className="users-container" style={{ padding: "20px" }}>
      <InputGroup className="mb-3" style={{ maxWidth: "400px" }}>
        <Form.Control
          type="text"
          placeholder="Search for users"
          value={search}
          onChange={(e) => setSearch(e.target.value.toLowerCase())}
          aria-label="Search users"
        />
        <InputGroup.Text>
          <FaSearch />
        </InputGroup.Text>
      </InputGroup>

      {loading ? (
        <div className="d-flex justify-content-center my-5">
          <Spinner animation="border" role="status" variant="primary" />
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={filteredUsers}
          pagination
          paginationPerPage={10}
          highlightOnHover
          responsive
          persistTableHead
          className="users-datatable"
        />
      )}
    </div>
  );
};

export default Users;
