import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  listEmployees,
  deleteEmployee as deleteEmployeeService,
} from "../services/EmployeeService";

function ListEmployeeComponent() {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
    }
  }, [navigate]);

  useEffect(() => {
    getAllEmployees();
  }, []);

  function getAllEmployees() {
    listEmployees()
      .then((response) => {
        setEmployees(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }

  function addNewEmployee() {
    navigate("/add-employee");
  }

  function updateEmployee(id) {
    navigate(`/edit-employee/${id}`);
  }

  function deleteEmployee(id) {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      deleteEmployeeService(id)
        .then(() => {
          getAllEmployees();
        })
        .catch((error) => {
          console.error(error);
        });
    }
  }
  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
}

  return (
    <div className="container mt-5">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        

        <button
          className="btn btn-success px-4"
          onClick={addNewEmployee}
        >
          + Add Employee
        </button>
 <button
        className="btn btn-primary px-4"
        onClick={() => navigate("/chat")}
    >
        💬 AI Assistant
    </button>
        
        <button
        className="btn btn-outline-danger px-4"
        onClick={handleLogout}
    >
        Logout
    </button>
    
      </div>

      {/* Employee Count Card */}
      <div className="card shadow border-0 mb-4">
        <div className="card-body">
          <h5>Total Employees</h5>
          <h2 className="text-primary">{employees.length}</h2>
        </div>
      </div>

      {/* Employee Table */}
      <div className="card shadow-lg border-0">
        <div className="card-body">

          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>Email</th>
                  <th>Designation</th>
                  <th>Salary</th>
                  <th width="200">Actions</th>
                </tr>
              </thead>

              <tbody>
                {employees.length > 0 ? (
                  employees.map((emp) => (
                    <tr key={emp.id}>
                      <td>{emp.id}</td>
                      <td>{emp.firstName}</td>
                      <td>{emp.lastName}</td>
                      <td>{emp.email}</td>
                      <td>{emp.designation}</td>
                      <td>
                        <span className="badge bg-success fs-6">
                          ₹{emp.salary}
                        </span>
                      </td>

                      <td>
                        <button
                          className="btn btn-warning btn-sm me-2"
                          onClick={() => updateEmployee(emp.id)}
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => deleteEmployee(emp.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center">
                      No Employees Found
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ListEmployeeComponent;