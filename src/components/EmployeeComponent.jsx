import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getEmployee, updateEmployee, createEmployee } from "../services/EmployeeService"; // ✅ added createEmployee

function EmployeeComponent() {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [designation, setDesignation] = useState("");
    const [salary, setSalary] = useState("");

    const [errors, setErrors] = useState({
        firstName: "",
        lastName: "",
        email: "",
        designation: "",
         salary: parseInt(salary)

    });

    const navigator = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        if (id) {
            getEmployee(id).then((response) => {
                setFirstName(response.data.firstName);
                setLastName(response.data.lastName);
                setEmail(response.data.email);
                setDesignation(response.data.designation);
                setSalary(response.data.salary);
            }).catch(error => {
                console.error(error);
            });
        }
    }, [id]);

    function validateForm() {
        let valid = true;
        const errorsCopy = { ...errors };

        if (firstName.trim()) { errorsCopy.firstName = ""; }
        else { errorsCopy.firstName = "First name is required"; valid = false; }

        if (lastName.trim()) { errorsCopy.lastName = ""; }
        else { errorsCopy.lastName = "Last name is required"; valid = false; }

        if (email.trim()) { errorsCopy.email = ""; }
        else { errorsCopy.email = "Email is required"; valid = false; }

        if (designation.trim()) { errorsCopy.designation = ""; }
        else { errorsCopy.designation = "Designation is required"; valid = false; }

        if (salary.toString().trim()) { errorsCopy.salary = ""; }
        else { errorsCopy.salary = "Salary is required"; valid = false; }

        setErrors(errorsCopy);
        return valid;
    }

    function saveOrUpdateEmployee(e) {
        e.preventDefault();

        // ✅ Return early if form invalid
        if (!validateForm()) return;

        const employee = { firstName, lastName, email, designation, salary :parseInt(salary)};
        console.log("Submitting:", employee);

        if (id) {
            // ✅ Update existing employee
            updateEmployee(id, employee)
                .then((response) => {
                    console.log(response.data);
                    navigator("/employee"); // ✅ fixed path
                })
                .catch(error => console.error(error));
        } else {
            // ✅ Create new employee
            createEmployee(employee)
                .then((response) => {
                    console.log(response.data);
                    navigator("/employee"); // ✅ fixed path
                })
                .catch(error => console.error(error));
        }
        console.log("PAYLOAD BEING SENT:", JSON.stringify(employee));
    }
   
    function pageTitle() {
        return id
            ? <h2 className="text-center">Update Employee</h2>
            : <h2 className="text-center">Add Employee</h2>;
    }

    return (
  <div
    className="container-fluid d-flex justify-content-center align-items-center"
    style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    }}
  >
    <div
      className="card shadow-lg border-0"
      style={{
        width: "700px",
        borderRadius: "20px",
      }}
    >
      <div
        className="card-header text-center text-white py-4"
        style={{
          background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
          borderTopLeftRadius: "20px",
          borderTopRightRadius: "20px",
        }}
      >
        <h2 className="mb-0">
          {id ? "✏️ Update Employee" : "➕ Add Employee"}
        </h2>
      </div>

      <div className="card-body p-4">

        <form onSubmit={saveOrUpdateEmployee}>

          <div className="row">

            <div className="col-md-6 mb-3">
              <label className="form-label fw-bold">
                First Name
              </label>
              <input
                type="text"
                placeholder="Enter First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className={`form-control ${
                  errors.firstName ? "is-invalid" : ""
                }`}
              />
              {errors.firstName && (
                <div className="invalid-feedback">
                  {errors.firstName}
                </div>
              )}
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label fw-bold">
                Last Name
              </label>
              <input
                type="text"
                placeholder="Enter Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className={`form-control ${
                  errors.lastName ? "is-invalid" : ""
                }`}
              />
              {errors.lastName && (
                <div className="invalid-feedback">
                  {errors.lastName}
                </div>
              )}
            </div>

          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`form-control ${
                errors.email ? "is-invalid" : ""
              }`}
            />
            {errors.email && (
              <div className="invalid-feedback">
                {errors.email}
              </div>
            )}
          </div>

          <div className="row">

            <div className="col-md-6 mb-3">
              <label className="form-label fw-bold">
                Designation
              </label>
              <input
                type="text"
                placeholder="Enter Designation"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                className={`form-control ${
                  errors.designation ? "is-invalid" : ""
                }`}
              />
              {errors.designation && (
                <div className="invalid-feedback">
                  {errors.designation}
                </div>
              )}
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label fw-bold">
                Salary
              </label>
              <input
                type="number"
                placeholder="Enter Salary"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                className={`form-control ${
                  errors.salary ? "is-invalid" : ""
                }`}
              />
              {errors.salary && (
                <div className="invalid-feedback">
                  {errors.salary}
                </div>
              )}
            </div>

          </div>

          <div className="d-flex justify-content-center gap-3 mt-4">

            <button
              type="submit"
              className="btn btn-success px-5 py-2"
            >
              {id ? "Update Employee" : "Save Employee"}
            </button>

            <button
              type="button"
              className="btn btn-secondary px-5 py-2"
              onClick={() => navigator("/employee")}
            >
              Cancel
            </button>

          </div>

        </form>

      </div>
    </div>
  </div>
);
}

export default EmployeeComponent;