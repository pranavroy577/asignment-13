import React, { useState } from "react";

function EmployeeCRUD() {
  const [employees, setEmployees] = useState([
    { id: 1, name: "Alice", role: "Developer" },
    { id: 2, name: "Bob", role: "Designer" },
  ]);

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Add or Update employee
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !role) return;

    if (editingId) {
      // Update employee
      setEmployees(
        employees.map((emp) =>
          emp.id === editingId ? { ...emp, name, role } : emp
        )
      );
      setEditingId(null);
    } else {
      // Add employee with sequential ID
      setEmployees([
        ...employees,
        {
          id: employees.length > 0
            ? employees[employees.length - 1].id + 1
            : 1,
          name,
          role,
        },
      ]);
    }

    setName("");
    setRole("");
  };

  // Edit employee
  const handleEdit = (emp) => {
    setName(emp.name);
    setRole(emp.role);
    setEditingId(emp.id);
  };

  // Delete employee
  const handleDelete = (id) => {
    setEmployees(employees.filter((emp) => emp.id !== id));
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h1>Employee Management</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Employee Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ marginRight: "10px" }}
        />
        <input
          type="text"
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{ marginRight: "10px" }}
        />
        <button type="submit">
          {editingId ? "Update" : "Add"}
        </button>
      </form>

      {/* Table */}
      {employees.length === 0 ? (
        <p>No employees found. Add some!</p>
      ) : (
        <table border="1" cellPadding="8" style={{ width: "100%" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.role}</td>
                <td>
                  <button onClick={() => handleEdit(emp)}>Edit</button>{" "}
                  <button onClick={() => handleDelete(emp.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default EmployeeCRUD;
