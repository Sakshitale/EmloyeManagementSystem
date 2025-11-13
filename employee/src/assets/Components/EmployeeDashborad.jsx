import axios from "axios";
import React, { useEffect, useState } from "react";

function EmployeeDashboard() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/getAll")
      .then((response) => {
        setEmployees(response.data);
      })
      .catch((error) => {
        console.error("Error fetching employee data:", error);
      });
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-5xl transform hover:scale-[1.02] transition-transform duration-300">
        <h1 className="text-3xl font-bold text-center text-indigo-700 mb-4">
          Employee Management System - Dashboard
        </h1>
        <h2 className="text-lg font-semibold text-center mb-6 text-gray-700">
          Total Employees: {employees.length}
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">ID</th>
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">Email</th>
              </tr>
            </thead>
            <tbody>
              {employees.length > 0 ? (
                employees.map((emp, index) => (
                  <tr
                    key={emp.id || index}
                    className="border-b hover:bg-gray-100 transition-all"
                  >
                    <td className="py-3 px-4">{emp.id}</td>
                    <td className="py-3 px-4">{emp.name}</td>
                    <td className="py-3 px-4">{emp.email}</td> 
                    <td
                      className={`py-3 px-4 font-semibold ${
                        emp.active ? "text-green-600" : "text-red-600"
                      }`}
                    >
                   
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center py-6 text-gray-500 font-medium"
                  >
                    No employee data found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default EmployeeDashboard;
