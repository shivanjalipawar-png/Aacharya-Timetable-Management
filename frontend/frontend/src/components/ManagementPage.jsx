
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { managementConfig } from "../config/managementConfig";
import { apiRequest } from "../utils/api";
import "../styles/ManagementPage.css";

function ManagementPage({ section }) {
  const config = managementConfig[section];
  const navigate = useNavigate();

  const isStudentSection = section === "students";

  const [records, setRecords] = useState(() => {
    if (section === "students") {
      return [];
    }

    try {
      const saved = localStorage.getItem(`acharya-${section}`);
      return saved ? JSON.parse(saved) : config?.initialData || [];
    } catch {
      return config?.initialData || [];
    }
  });

  const [batchOptions, setBatchOptions] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [editingStudentId, setEditingStudentId] = useState(null);

  // Display success or error messages
  const showNotification = (text, type) => {
    setMessage(text);
    setMessageType(type);
  };

  // Fetch students and batches from backend
  useEffect(() => {
    if (!isStudentSection) return;

    const fetchStudentData = async () => {
      try {
        const [students, batches] = await Promise.all([
          apiRequest("/api/students"),
          apiRequest("/batches"),
        ]);

        setRecords(students);
        setBatchOptions(batches);
      } catch (error) {
        showNotification(
          `Failed to load student data: ${error.message}`,
          "error"
        );
      }
    };

    fetchStudentData();
  }, [isStudentSection]);

  // Preserve localStorage functionality for other sections
  useEffect(() => {
    if (!config || isStudentSection) return;

    localStorage.setItem(
      `acharya-${section}`,
      JSON.stringify(records)
    );
  }, [records, section, config, isStudentSection]);

  if (!config) {
    return <p>Section configuration not found.</p>;
  }

  // Update individual form fields
  const updateField = (name, value) => {
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Start editing a student
  const startEditStudent = (student) => {
    setEditingStudentId(student.studentId);

    setFormData({
      name: student.name,
      email: student.email,
      phone: student.phone,
      batchId: String(student.batchId),
    });

    setMessage("");
    setMessageType("");
    setShowPassword(false);
    setShowForm(true);
  };

  // Add or update record
  const addRecord = async (event) => {
    event.preventDefault();

    try {
      if (isStudentSection) {
        const studentData = {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          batchId: Number(formData.batchId),
        };

        if (editingStudentId !== null) {
          // Update existing student
          const updatedStudent = await apiRequest(
            `/api/students/${editingStudentId}`,
            {
              method: "PUT",
              body: JSON.stringify(studentData),
            }
          );

          setRecords((previous) =>
            previous.map((record) =>
              record.studentId === editingStudentId
                ? updatedStudent
                : record
            )
          );

          showNotification(
            "Student updated successfully.",
            "success"
          );
        } else {
          // Add new student
          const newStudent = await apiRequest("/api/students", {
            method: "POST",
            body: JSON.stringify({
              ...studentData,
              username: formData.username,
              password: formData.password,
            }),
          });

          setRecords((previous) => [newStudent, ...previous]);

          showNotification(
            "Student added successfully.",
            "success"
          );
        }
      } else {
        // Existing localStorage-based functionality
        const record = {
          ...formData,
          id: Date.now(),
        };

        setRecords((previous) => [record, ...previous]);

        showNotification(
          "Record added successfully.",
          "success"
        );
      }

      // Reset form after successful operation
      setFormData({});
      setEditingStudentId(null);
      setShowPassword(false);
      setShowForm(false);

      window.setTimeout(() => {
        setMessage("");
        setMessageType("");
      }, 2500);

    } catch (error) {
      showNotification(
        `Failed to ${
          editingStudentId !== null ? "update" : "add"
        } record: ${error.message}`,
        "error"
      );
    }
  };

  // Delete record
  const deleteRecord = async (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) {
      return;
    }

    try {
      if (isStudentSection) {
        await apiRequest(`/api/students/${id}`, {
          method: "DELETE",
        });

        setRecords((previous) =>
          previous.filter((record) => record.studentId !== id)
        );

        showNotification(
          "Student deleted successfully.",
          "success"
        );
      } else {
        setRecords((previous) =>
          previous.filter((record) => record.id !== id)
        );

        showNotification(
          "Record deleted successfully.",
          "success"
        );
      }

      window.setTimeout(() => {
        setMessage("");
        setMessageType("");
      }, 2500);

    } catch (error) {
      showNotification(
        `Failed to delete record: ${error.message}`,
        "error"
      );
    }
  };

  const filteredRecords = records.filter((record) =>
    Object.values(record).some((value) =>
      String(value ?? "")
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  );

  const displayValue = (value) => value || "—";

  // Hide username and password while editing a student
  const visibleFields = config.fields.filter(
    (field) =>
      !(
        isStudentSection &&
        editingStudentId !== null &&
        (field.name === "username" || field.name === "password")
      )
  );

  return (
    <main className="management-main">

      {/* Page Heading */}
      <div className="management-heading">
        <div>
          <p className="management-eyebrow">
            1729 ACHARYA ACADEMY
          </p>

          <h1>{config.title}</h1>
          <p>{config.description}</p>
        </div>

        <button
          className="management-primary-btn"
          onClick={() => {
            if (showForm) {
              setShowForm(false);
              setEditingStudentId(null);
              setFormData({});
            } else {
              setEditingStudentId(null);
              setFormData({});
              setShowForm(true);
            }

            setMessage("");
            setMessageType("");
            setShowPassword(false);
          }}
        >
          {showForm
            ? "Close Form"
            : `+ Add ${
                section === "notices"
                  ? "Notice"
                  : section === "timetable"
                  ? "Class"
                  : section === "subjects"
                  ? "Subject"
                  : section === "batches"
                  ? "Batch"
                  : "Student"
              }`}
        </button>
      </div>

      {/* Success / Error Message */}
      {message && (
        <div
          className={`management-message ${
            messageType === "error"
              ? "management-message-error"
              : "management-message-success"
          }`}
        >
          {message}
        </div>
      )}

      {/* Add / Edit Record Form */}
      {showForm && (
        <section className="management-panel">
          <h2>
            {isStudentSection && editingStudentId !== null
              ? "Edit Student"
              : "Add " +
                (section === "notices"
                  ? "Notice"
                  : section === "timetable"
                  ? "Class"
                  : section.slice(0, -1))}
          </h2>

          <form
            className="management-form"
            onSubmit={addRecord}
          >
            {visibleFields.map((field) => (
              <label
                key={field.name}
                className="management-field"
              >
                <span>{field.label}</span>

                {/* Batch dropdown */}
                {field.type === "batchSelect" ? (
                  <select
                    style={{ fontSize: "14px" }}
                    value={formData[field.name] || ""}
                    onChange={(event) =>
                      updateField(field.name, event.target.value)
                    }
                    required={field.required !== false}
                  >
                    <option value="">Select Batch</option>

                    {batchOptions.map((batch) => (
                      <option
                        key={batch.batchId}
                        value={batch.batchId}
                      >
                        {batch.batchName}
                      </option>
                    ))}
                  </select>

                ) : field.type === "select" ? (
                  <select
                    value={formData[field.name] || ""}
                    onChange={(event) =>
                      updateField(field.name, event.target.value)
                    }
                    required={field.required !== false}
                  >
                    <option value="">
                      Select {field.label}
                    </option>

                    {field.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>

                ) : field.type === "textarea" ? (
                  <textarea
                    value={formData[field.name] || ""}
                    onChange={(event) =>
                      updateField(field.name, event.target.value)
                    }
                    required={field.required !== false}
                    rows={4}
                  />

                ) : field.type === "password" ? (
                  <div className="management-password-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={formData[field.name] || ""}
                      onChange={(event) =>
                        updateField(field.name, event.target.value)
                      }
                      required={field.required !== false}
                    />

                    <button
                      type="button"
                      className="management-password-toggle"
                      onClick={() =>
                        setShowPassword((previous) => !previous)
                      }
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      title={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? "🙈" : "👁️"}
                    </button>
                  </div>

                ) : (
                  <input
                    type={field.type || "text"}
                    value={formData[field.name] || ""}
                    onChange={(event) =>
                      updateField(field.name, event.target.value)
                    }
                    required={field.required !== false}
                    min={
                      field.type === "number" ? "0" : undefined
                    }
                  />
                )}
              </label>
            ))}

            <div className="management-form-actions">
              <button
                type="submit"
                className="management-primary-btn"
              >
                {isStudentSection && editingStudentId !== null
                  ? "Update Student"
                  : "Save Record"}
              </button>

              <button
                type="button"
                className="management-secondary-btn"
                onClick={() => {
                  setShowForm(false);
                  setEditingStudentId(null);
                  setFormData({});
                  setShowPassword(false);
                  setMessage("");
                  setMessageType("");
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Records Table */}
      <section className="management-panel">
        <div className="management-toolbar">
          <div>
            <h2>All {config.title}</h2>
            <span>
              {filteredRecords.length} record(s)
            </span>
          </div>

          <input
            className="management-search"
            type="search"
            placeholder={`Search ${config.title.toLowerCase()}...`}
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />
        </div>

        <div className="management-table-wrap">
          <table
            className={`management-table ${
              isStudentSection ? "management-students-table" : ""
            }`}
          >
            <thead>
              <tr>
                {config.columns.map((column) => (
                  <th key={column}>
                    {column === "students"
                      ? "Capacity"
                      : column.charAt(0).toUpperCase() +
                        column.slice(1)}
                  </th>
                ))}

                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.map((record) => (
                <tr key={record.studentId ?? record.id}>
                  {config.columns.map((column) => (
                    <td key={column}>
                      {column === "message" ? (
                        <span className="management-message-cell">
                          {displayValue(record[column])}
                        </span>
                      ) : column === "batch" && isStudentSection ? (
                        displayValue(record.batchName)
                      ) : (
                        displayValue(record[column])
                      )}
                    </td>
                  ))}

                  <td>
                    <div className="management-action-buttons">
                      {isStudentSection && (
                        <button
                          type="button"
                          className="management-edit-btn"
                          onClick={() => startEditStudent(record)}
                        >
                          Edit
                        </button>
                      )}

                      <button
                        type="button"
                        className="management-delete-btn"
                        onClick={() =>
                          deleteRecord(
                            isStudentSection
                              ? record.studentId
                              : record.id
                          )
                        }
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredRecords.length === 0 && (
                <tr>
                  <td
                    colSpan={config.columns.length + 1}
                    className="management-empty"
                  >
                    No records found. Try another search or add a record.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Back to Dashboard */}
      <button
        className="management-back-btn"
        onClick={() => navigate("/dashboard")}
      >
        ← Back to Dashboard
      </button>

    </main>
  );
}

export default ManagementPage;
