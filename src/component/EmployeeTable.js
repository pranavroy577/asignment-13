import React from "react";

export default function EmployeeTable({ employees, handleEdit, handleDelete }) {
  if (employees.length === 0) {
    return <p className="text-gray-500">No employees found. Add some!</p>;
  }

  return (
    <table className="w-full border">
      <thead>
        <tr className="bg-gray-200">
          <th className="border px-2 py-1">ID</th>
          <th className="border px-2 py-1">Name</th>
          <th className="border px-2 py-1">Role</th>
          <th className="border px-2 py-1">Actions</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((emp) => (
          <tr key={emp.id}>
            <td className="border px-2 py-1">{emp.id}</td>
            <td className="border px-2 py-1">{emp.name}</td>
            <td className="border px-2 py-1">{emp.role}</td>
            <td className="border px-2 py-1 space-x-2">
              <button
                onClick={() => handleEdit(emp)}
                className="bg-yellow-500 text-white px-2 py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(emp.id)}
                className="bg-red-500 text-white px-2 py-1 rounded"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
