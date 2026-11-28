
import { useState, useEffect } from "react";
import {
  Search,
  Plus,
  Users,
  BookOpen,
  X,
  GraduationCap,
} from "lucide-react";

import { apiRequest } from "../utils/api";
import "../styles/Batches.css";

function Batches() {
  const [searchTerm, setSearchTerm] = useState("");
  const [courseFilter, setCourseFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);

  // Backend batch data
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Total student count from backend
  const [studentCount, setStudentCount] = useState(null);

  // Add batch form state
  const [newBatch, setNewBatch] = useState({
    name: "",
    course: "JEE",
    students: "",
    room: "",
  });

  // Fetch batches and student count when page loads
  useEffect(() => {
    const fetchDashboardData = async () => {

      // Fetch batches
      try {
        const data = await apiRequest("/batches");
        setBatches(data);
      } catch (err) {
        setError(err.message || "Failed to load batches");
      } finally {
        setLoading(false);
      }

      // Fetch total student count
      try {
        const count = await apiRequest("/api/users/students/count");
        setStudentCount(count);
      } catch (err) {
        console.error("Failed to load student count:", err);
      }
    };

    fetchDashboardData();
  }, []);

  // Get available course names from backend data
  const availableCourses = [
    ...new Set(
      batches
        .map((batch) => batch.course)
        .filter((course) => course && course.trim() !== "")
    ),
  ];

  // Search and filter batches
  const filteredBatches = batches.filter((batch) => {
    const batchName = batch.batchName || "";
    const batchId = String(batch.batchId);

    const matchesSearch =
      batchName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      batchId.includes(searchTerm);

    const matchesCourse =
      courseFilter === "All" || batch.course === courseFilter;

    return matchesSearch && matchesCourse;
  });

  // Count batches with a non-empty course
  const totalCourses = availableCourses.length;

  // Add Batch
  const handleAddBatch = async (event) => {
    event.preventDefault();

    try {
      const createdBatch = await apiRequest("/batches", {
        method: "POST",
        body: JSON.stringify({
          batchName: newBatch.name,
          course: newBatch.course,
        }),
      });

      // Add newly created batch to displayed list
      setBatches((previous) => [...previous, createdBatch]);

      // Reset the form
      setNewBatch({
        name: "",
        course: "JEE",
        students: "",
        room: "",
      });

      // Close the modal
      setShowModal(false);

      alert("Batch created successfully!");
    } catch (err) {
      alert(err.message || "Failed to create batch");
    }
  };

  return (
    <>
      <main className="batches-main">

        {/* Page Header */}
        <div className="batches-header">
          <div>
            <h1>Batch Management</h1>
            <p>
              Manage academic batches, subjects, students
              and classroom allocation.
            </p>
          </div>

          <button
            className="add-batch-btn"
            onClick={() => setShowModal(true)}
          >
            <Plus size={18} />
            Add Batch
          </button>
        </div>

        {/* Summary Cards */}
        <div className="batch-summary">

          <div className="batch-summary-card">
            <GraduationCap size={22} />

            <div>
              <span>Total Batches</span>
              <strong>{batches.length}</strong>
            </div>
          </div>

          <div className="batch-summary-card">
            <Users size={22} />

            <div>
              <span>Student Count</span>
              <strong>
                {studentCount !== null ? studentCount : "—"}
              </strong>
            </div>
          </div>

          <div className="batch-summary-card">
            <BookOpen size={22} />

            <div>
              <span>Course Types</span>
              <strong>{totalCourses}</strong>
            </div>
          </div>

        </div>

        {/* Search and Course Filter */}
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
            <option value="All">All Courses</option>

            {availableCourses.map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </select>

        </div>

        {/* Batch Table */}
        <div className="batch-table-container">

          <table className="batch-table">

            <thead>
              <tr>
                <th>Batch</th>
                <th>Course</th>
              </tr>
            </thead>

            <tbody>

              {loading ? (
                <tr>
                  <td colSpan="2">Loading batches...</td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan="2">{error}</td>
                </tr>
              ) : (
                filteredBatches.map((batch) => (
                  <tr key={batch.batchId}>

                    <td>
                      <div className="batch-name-cell">

                        <div className="batch-avatar">
                          {batch.course || "Batch"}
                        </div>

                        <div>
                          <strong>{batch.batchName}</strong>
                          <span>{batch.batchId}</span>
                        </div>

                      </div>
                    </td>

                    <td>
                      <span className="course-badge">
                        {batch.course?.trim() || "Not Assigned"}
                      </span>
                    </td>

                  </tr>
                ))
              )}

            </tbody>

          </table>

          {!loading && !error && filteredBatches.length === 0 && (
            <div className="no-batches">
              No batches found matching your search.
            </div>
          )}

        </div>

      </main>

      {/* Add Batch Modal */}
      {showModal && (
        <div
          className="batch-modal-overlay"
          onClick={() => setShowModal(false)}
        >

          <div
            className="batch-modal"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="batch-modal-header">

              <div>
                <h2>Add Batch</h2>
                <p>Create a new academic batch.</p>
              </div>

              <button
                type="button"
                className="batch-modal-close"
                onClick={() => setShowModal(false)}
              >
                <X size={20} />
              </button>

            </div>

            <form onSubmit={handleAddBatch}>

              <div className="batch-form-group">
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

              <div className="batch-form-group">
                <label>Course</label>

                <input
                  type="text"
                  placeholder="Enter course name"
                  value={newBatch.course}
                  onChange={(event) =>
                    setNewBatch({
                      ...newBatch,
                      course: event.target.value,
                    })
                  }
                />
              </div>

              <div className="batch-modal-actions">

                <button
                  type="button"
                  className="batch-cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-batch-btn"
                >
                  Add Batch
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </>
  );
}

export default Batches;
