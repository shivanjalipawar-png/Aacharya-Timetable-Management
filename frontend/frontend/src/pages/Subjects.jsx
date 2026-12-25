
import { useState, useEffect } from "react";

import {
  Search,
  BookOpen,
  Users,
  GraduationCap,
  Plus,
} from "lucide-react";

import "../styles/Subjects.css";
import { apiRequest } from "../utils/api";

function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ============================
  // TEACHER DROPDOWN
  // ============================

  const [teachers, setTeachers] = useState([]);
  const [teachersLoading, setTeachersLoading] = useState(true);

  // ============================
  // ADD SUBJECT MODAL
  // ============================

  const [showModal, setShowModal] = useState(false);

  const [newSubject, setNewSubject] = useState({
    subjectName: "",
    subjectCode: "",
    teacherId: "",
    credits: "",
  });

  const [saving, setSaving] = useState(false);

  // ============================
  // FETCH SUBJECTS
  // ============================

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const data = await apiRequest("/api/subjects");
        setSubjects(data);
      } catch (err) {
        setError(err.message || "Failed to fetch subjects");
      } finally {
        setLoading(false);
      }
    };

    fetchSubjects();
  }, []);

  // ============================
  // FETCH TEACHERS
  // ============================

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const data = await apiRequest("/api/teachers");
        setTeachers(data);
      } catch (err) {
        console.error("Failed to fetch teachers:", err);
      } finally {
        setTeachersLoading(false);
      }
    };

    fetchTeachers();
  }, []);

  // ============================
  // HANDLE ADD SUBJECT
  // ============================

  const handleAddSubject = async (event) => {
    event.preventDefault();

    if (
      !newSubject.subjectName.trim() ||
      !newSubject.subjectCode.trim() ||
      !newSubject.teacherId ||
      !newSubject.credits
    ) {
      alert("Please fill all fields.");
      return;
    }

    try {
      setSaving(true);

      const requestBody = {
        subjectName: newSubject.subjectName.trim(),
        subjectCode: newSubject.subjectCode.trim(),
        teacherId: Number(newSubject.teacherId),
        credits: Number(newSubject.credits),
      };

      // POST new subject to backend
      await apiRequest("/api/subjects", {
        method: "POST",
        body: JSON.stringify(requestBody),
      });

      // Refresh subjects
      const updatedSubjects = await apiRequest("/api/subjects");
      setSubjects(updatedSubjects);

      // Reset form
      setNewSubject({
        subjectName: "",
        subjectCode: "",
        teacherId: "",
        credits: "",
      });

      // Close modal
      setShowModal(false);

      alert("Subject added successfully!");
    } catch (err) {
      alert(err.message || "Failed to add subject.");
    } finally {
      setSaving(false);
    }
  };

  // ============================
  // SEARCH FILTER
  // ============================

  const filteredSubjects = subjects.filter((subject) => {
    const search = searchTerm.toLowerCase();

    return (
      (subject.subjectName || "").toLowerCase().includes(search) ||
      (subject.subjectCode || "").toLowerCase().includes(search) ||
      String(subject.subjectId).includes(search) ||
      (subject.batchName || "").toLowerCase().includes(search) ||
      (subject.teacherName || "").toLowerCase().includes(search)
    );
  });

  // ============================
  // SUMMARY COUNTS
  // ============================

  const totalBatches = new Set(
    subjects
      .map((subject) => subject.batchName)
      .filter(Boolean)
  ).size;

  const subjectsWithCredits = subjects.filter(
    (subject) => subject.credits != null
  ).length;

  // ============================
  // PAGE
  // ============================

  return (
    <>
      <main className="subjects-main">

        {/* PAGE HEADER */}

        <div className="subjects-header">
          <div>
            <h1>Subject Management</h1>
            <p>
              Manage subjects and view their batch and credit details.
            </p>
          </div>

          <button
            type="button"
            className="add-subject-btn"
            onClick={() => setShowModal(true)}
          >
            <Plus size={18} />
            Add Subject
          </button>
        </div>

        {/* SUMMARY CARDS */}

        <div className="subject-summary">

          <div className="subject-summary-card">
            <BookOpen size={22} />

            <div>
              <span>Total Subjects</span>
              <strong>{subjects.length}</strong>
            </div>
          </div>

          <div className="subject-summary-card">
            <GraduationCap size={22} />

            <div>
              <span>Batches Represented</span>
              <strong>{totalBatches}</strong>
            </div>
          </div>

          <div className="subject-summary-card">
            <Users size={22} />

            <div>
              <span>Subjects With Credits</span>
              <strong>{subjectsWithCredits}</strong>
            </div>
          </div>

        </div>

        {/* SEARCH */}

        <div className="subject-controls">
          <div className="subject-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search subjects..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
            />
          </div>
        </div>

        {/* SUBJECT TABLE */}

        <div className="subject-table-container">

          {loading && (
            <p>Loading subjects...</p>
          )}

          {error && (
            <div className="no-subjects">
              {error}
            </div>
          )}

          {!loading && !error && (
            <table className="subject-table">

              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Code</th>
                  <th>Teacher</th>
                  <th>Batch</th>
                  <th>Credits</th>
                </tr>
              </thead>

              <tbody>
                {filteredSubjects.map((subject) => (
                  <tr key={subject.subjectId}>

                    <td>
                      <div className="subject-name-cell">

                        <div className="subject-avatar">
                          {(subject.subjectCode || subject.subjectName || "NA")
                            .substring(0, 2)}
                        </div>

                        <div>
                          <strong>{subject.subjectName}</strong>
                          <span>ID: {subject.subjectId}</span>
                        </div>

                      </div>
                    </td>

                    <td>
                      <span className="subject-code-badge">
                        {subject.subjectCode || "N/A"}
                      </span>
                    </td>

                    {/* TEACHER NAME */}

                    <td>
                      {subject.teacherName || "Not Assigned"}
                    </td>

                    <td>
                      <div className="subject-course-list">
                        <span>
                          {subject.batchName || "Not Assigned"}
                        </span>
                      </div>
                    </td>

                    <td>
                      {subject.credits ?? "Not Available"}
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          )}

          {!loading && !error && filteredSubjects.length === 0 && (
            <div className="no-subjects">
              No subjects found matching your search.
            </div>
          )}

        </div>

      </main>

      {/* ============================
          ADD SUBJECT MODAL
      ============================ */}

      {showModal && (
        <div className="subject-modal-overlay">

          <div className="subject-modal">

            {/* MODAL HEADING */}

            <div className="subject-modal-header">
              <div>
                <h2>Add New Subject</h2>
                <p>Enter the subject details below.</p>
              </div>
            </div>

            {/* SUBJECT FORM */}

            <form onSubmit={handleAddSubject}>

              {/* SUBJECT NAME */}

              <div className="subject-form-group">
                <label>Subject Name</label>

                <input
                  type="text"
                  placeholder="Enter subject name"
                  value={newSubject.subjectName}
                  onChange={(event) =>
                    setNewSubject({
                      ...newSubject,
                      subjectName: event.target.value,
                    })
                  }
                />
              </div>

              {/* SUBJECT CODE */}

              <div className="subject-form-group">
                <label>Subject Code</label>

                <input
                  type="text"
                  placeholder="Enter subject code"
                  value={newSubject.subjectCode}
                  onChange={(event) =>
                    setNewSubject({
                      ...newSubject,
                      subjectCode: event.target.value,
                    })
                  }
                />
              </div>

              {/* ASSIGN TEACHER */}

              <div className="subject-form-group">
                <label>Assign Teacher</label>

                <select
                  value={newSubject.teacherId}
                  onChange={(event) =>
                    setNewSubject({
                      ...newSubject,
                      teacherId: event.target.value,
                    })
                  }
                >
                  <option value="">
                    {teachersLoading
                      ? "Loading teachers..."
                      : "Select Teacher"}
                  </option>

                  {teachers.map((teacher) => (
                    <option
                      key={teacher.teacherId}
                      value={teacher.teacherId}
                    >
                      {teacher.teacherName}
                    </option>
                  ))}
                </select>
              </div>

              {/* CREDITS */}

              <div className="subject-form-group">
                <label>Credits</label>

                <input
                  type="number"
                  placeholder="Enter credits"
                  min="1"
                  value={newSubject.credits}
                  onChange={(event) =>
                    setNewSubject({
                      ...newSubject,
                      credits: event.target.value,
                    })
                  }
                />
              </div>

              {/* MODAL BUTTONS */}

              <div className="subject-modal-actions">

                <button
                  type="button"
                  className="subject-cancel-btn"
                  onClick={() => setShowModal(false)}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-subject-btn"
                  disabled={saving || teachersLoading}
                >
                  {saving ? "Saving..." : "Add Subject"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </>
  );
}

export default Subjects;
