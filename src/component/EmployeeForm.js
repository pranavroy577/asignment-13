import React from "react";

export default function EmployeeForm({
  name,
  role,
  setName,
  setRole,
  handleSubmit,
  editingId,
}) {
  return (
    <form onSubmit={handleSubmit} className="mb-4 space-y-2">
      <input
        type="text"
        placeholder="Employee Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border px-2 py-1 w-full rounded"
      />
      <input
        type="text"
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="border px-2 py-1 w-full rounded"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-3 py-1 rounded"
      >
        {editingId ? "Update Employee" : "Add Employee"}
      </button>
    </form>
  );
}
