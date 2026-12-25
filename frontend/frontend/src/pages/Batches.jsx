
import { useState, useEffect } from "react";
import {
  Search,
  Plus,
  Users,
  BookOpen,
  X,
  GraduationCap,
  Pencil,
  Trash2,
} from "lucide-react";

import { apiRequest } from "../utils/api";
import "../styles/Batches.css";

function Batches() {
  const [searchTerm, setSearchTerm] = useState("");
  const [courseFilter, setCourseFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [editingBatch, setEditingBatch] = useState(null);

  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [studentCount, setStudentCount] = useState(null);

  const [newBatch, setNewBatch] = useState({
    name: "",
    course: "JEE",
    students: "",
    room: "",
  });

  // Fetch Batches and Student Count
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const [batchData, countData] = await Promise.all([
          apiRequest("/api/batches"),
          apiRequest("/api/users/students/count"),
        ]);

        setBatches(batchData || []);
        setStudentCount(countData);
      } catch (err) {
        setError(err.message || "Failed to load batches");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Course Filter Options
  const courses = [
    "All",
    ...new Set(
      batches
        .map((batch) => batch.course)
        .filter(Boolean)
    ),
  ];

  // Search and Filter Batches
  const filteredBatches = batches.filter((batch) => {
    const matchesSearch =
      batch.batchName
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      String(batch.batchId).includes(searchTerm);

    const matchesCourse =
      courseFilter === "All" ||
      batch.course === courseFilter;

    return matchesSearch && matchesCourse;
  });

  // Reset Form
  const resetForm = () => {
    setNewBatch({
      name: "",
      course: "JEE",
      students: "",
      room: "",
    });

    setEditingBatch(null);
  };

  // Open Add Modal
  const openAddModal = () => {
    resetForm();
    setShowModal(true);
  };

  // Open Edit Modal
  const openEditModal = (batch) => {
    setEditingBatch(batch);

    setNewBatch({
      name: batch.batchName || "",
      course: batch.course || "JEE",
      students: "",
      room: "",
    });

    setShowModal(true);
  };

  // Close Modal
  const closeModal = () => {
    setShowModal(false);
    resetForm();
  };

  // Add Batch
  const handleAddBatch = async (event) => {
    event.preventDefault();

    try {
      const createdBatch = await apiRequest("/api/batches", {
        method: "POST",
        body: JSON.stringify({
          batchName: newBatch.name,
          course: newBatch.course,
        }),
      });

      setBatches((previous) => [
        ...previous,
        createdBatch,
      ]);

      closeModal();

      alert("Batch created successfully!");
    } catch (err) {
      alert(err.message || "Failed to create batch");
    }
  };

  // Edit Batch
  const handleEditBatch = async (event) => {
    event.preventDefault();

    try {
      const updatedBatch = await apiRequest(
        `/api/batches/${editingBatch.batchId}`,
        {
          method: "PUT",
          body: JSON.stringify({
            batchName: newBatch.name,
            course: newBatch.course,
          }),
        }
      );

      setBatches((previous) =>
        previous.map((batch) =>
          batch.batchId === editingBatch.batchId
            ? updatedBatch
            : batch
        )
      );

      closeModal();

      alert("Batch updated successfully!");
    } catch (err) {
      alert(err.message || "Failed to update batch");
    }
  };

  // Delete Batch
  const handleDeleteBatch = async (batch) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${batch.batchName}?`
    );

    if (!confirmed) return;

    try {
      await apiRequest(`/api/batches/${batch.batchId}`, {
        method: "DELETE",
      });

      setBatches((previous) =>
        previous.filter(
          (item) => item.batchId !== batch.batchId
        )
      );

      alert("Batch deleted successfully!");
    } catch (err) {
      alert(err.message || "Failed to delete batch");
    }
  };

  return (
    <div className="batches-page">

      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Batch Management</h1>
          <p>Manage academy batches and courses</p>
        </div>

        <button
          className="add-batch-btn"
          onClick={openAddModal}
        >
          <Plus size={18} />
          Add Batch
        </button>
      </div>

      {/* Statistics */}
      <div className="batch-stats">

        <div className="batch-stat-card">
          <div className="batch-stat-icon">
            <BookOpen size={22} />
          </div>

          <div>
            <h3>{batches.length}</h3>
            <p>Total Batches</p>
          </div>
        </div>

        <div className="batch-stat-card">
          <div className="batch-stat-icon">
            <Users size={22} />
          </div>

          <div>
            <h3>
              {studentCount !== null
                ? studentCount
                : "—"}
            </h3>
            <p>Total Students</p>
          </div>
        </div>

        <div className="batch-stat-card">
          <div className="batch-stat-icon">
            <GraduationCap size={22} />
          </div>

          <div>
            <h3>{courses.length - 1}</h3>
            <p>Courses</p>
          </div>
        </div>

      </div>

      {/* Search and Filter */}
      <div className="batch-controls">

        <div className="batch-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search batches..."
            value={searchTerm}
            onChange={(event) =>
              setSearchTerm(event.target.value)
            }
          />
        </div>

        <select
          value={courseFilter}
          onChange={(event) =>
            setCourseFilter(event.target.value)
          }
        >
          {courses.map((course) => (
            <option key={course} value={course}>
              {course === "All"
                ? "All Courses"
                : course}
            </option>
          ))}
        </select>

      </div>

      {/* Batches Table */}
      <div className="batch-table-container">

        <table className="batch-table">

          <thead>
            <tr>
              <th>Batch</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {loading ? (
              <tr>
                <td colSpan="3" className="table-message">
                  Loading batches...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan="3" className="table-message">
                  {error}
                </td>
              </tr>
            ) : filteredBatches.length === 0 ? (
              <tr>
                <td colSpan="3" className="table-message">
                  No batches found.
                </td>
              </tr>
            ) : (
              filteredBatches.map((batch) => (
                <tr key={batch.batchId}>

                  {/* Batch Name */}
                  <td>
                    <div className="batch-name-cell">
                      <div className="batch-avatar">
                        <GraduationCap size={20} />
                      </div>

                      <div>
                        <strong>{batch.batchName}</strong>
                        <span>
                          Batch ID: {batch.batchId}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Course */}
                  <td>
                    <span className="course-badge">
                      {batch.course?.trim() || "Not Assigned"}
                    </span>
                  </td>

                  {/* Actions */}
                  <td>
                    <div className="batch-actions">

                      <button
                        type="button"
                        className="batch-edit-btn"
                        title="Edit Batch"
                        onClick={() => openEditModal(batch)}
                      >
                        <Pencil size={14} />
                        Edit
                      </button>

                      <button
                        type="button"
                        className="batch-delete-btn"
                        title="Delete Batch"
                        onClick={() => handleDeleteBatch(batch)}
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>

                    </div>
                  </td>

                </tr>
              ))
            )}

          </tbody>
        </table>

      </div>

      {/* Add / Edit Batch Modal */}
      {showModal && (
        <div className="modal-overlay">

          <div className="batch-modal">

            <div className="modal-header">
              <div>
                <h2>
                  {editingBatch
                    ? "Edit Batch"
                    : "Add New Batch"}
                </h2>

                <p>
                  {editingBatch
                    ? "Update batch details"
                    : "Enter the details to create a new batch"}
                </p>
              </div>

              <button
                type="button"
                className="modal-close-btn"
                onClick={closeModal}
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={
                editingBatch
                  ? handleEditBatch
                  : handleAddBatch
              }
            >

              <div className="form-group">
                <label>Batch Name</label>

                <input
                  type="text"
                  placeholder="Enter batch name"
                  value={newBatch.name}
                  onChange={(event) =>
                    setNewBatch({
                      ...newBatch,
                      name: event.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Course</label>

                <select
                  value={newBatch.course}
                  onChange={(event) =>
                    setNewBatch({
                      ...newBatch,
                      course: event.target.value,
                    })
                  }
                  required
                >
                  <option value="JEE">JEE</option>
                  <option value="NEET">NEET</option>
                  <option value="CET">CET</option>
                  <option value="Foundations">Foundations</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-btn"
                >
                  {editingBatch
                    ? "Update Batch"
                    : "Add Batch"}
                </button>

              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}

export default Batches;
