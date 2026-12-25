
import { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

import {
  Search,
  Plus,
  Clock,
  BookOpen,
  Users,
  X,
  CalendarClock,
} from "lucide-react";

import { useTimetable } from "../context/TimetableContext";
import { useDoubtSessions } from "../context/DoubtSessionContext";

import "../styles/Teachers.css";

function Teachers() {
  // ==========================================
  // SHARED CONTEXT DATA
  // ==========================================

  const { timetable } = useTimetable();

  const {
    doubtSessions,
    addDoubtSession,
    removeDoubtSession,
    isDoubtSession,
  } = useDoubtSessions();

  // ==========================================
  // STATE
  // ==========================================

  const [selectedFaculty, setSelectedFaculty] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const [editingFaculty, setEditingFaculty] = useState(null);

  const [teachers, setTeachers] = useState([]);
  const [batches, setBatches] = useState([]);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [batchLoading, setBatchLoading] = useState(true);

  // ==========================================
  // NEW FACULTY FORM
  // ==========================================

  const emptyFaculty = {
    name: "",
    email: "",
    phone: "",
    qualification: "",
    subject: "",
    batchId: "",
    status: "Available",
    freeSlot: "",
  };

  const [newFaculty, setNewFaculty] = useState(emptyFaculty);

  // ==========================================
  // FORMAT BACKEND TEACHER RESPONSE
  // ==========================================

  const formatTeachers = (response) => {
    if (!Array.isArray(response)) {
      throw new Error("Invalid response received from server.");
    }

    return response.map((teacher) => ({
      id: String(teacher.teacherId),
      name: teacher.teacherName,
      subject: teacher.specialization,
      batches: teacher.batchName ? [teacher.batchName] : [],
      batchId: teacher.batchId ?? "",
      email: teacher.email,
      phone: teacher.phone,
      qualification: teacher.qualification,
      status: teacher.status || "Not Set",
      freeSlot: teacher.freeSlot || "Not Assigned",
    }));
  };

  // ==========================================
  // FETCH TEACHERS FROM BACKEND
  // ==========================================

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        setLoading(true);
        setMessage("");

        const response = await apiRequest("/api/teachers");

        setTeachers(formatTeachers(response));
      } catch (error) {
        console.error("Error fetching teachers:", error);
        setMessage(error.message || "Failed to load faculty records.");
      } finally {
        setLoading(false);
      }
    };

    fetchTeachers();
  }, []);

  // ==========================================
  // FETCH BATCHES FROM BACKEND
  // ==========================================

  useEffect(() => {
    const fetchBatches = async () => {
      try {
        setBatchLoading(true);

        const response = await apiRequest("/api/batches");

        if (!Array.isArray(response)) {
          throw new Error("Invalid batch response from server.");
        }

        setBatches(response);
      } catch (error) {
        console.error("Error fetching batches:", error);
        setMessage(error.message || "Failed to load batches.");
      } finally {
        setBatchLoading(false);
      }
    };

    fetchBatches();
  }, []);

  // ==========================================
  // DAYS AND TIME SLOTS
  // ==========================================

  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  const timeSlots = [
    "08:00 AM - 09:00 AM",
    "09:00 AM - 10:00 AM",
    "10:00 AM - 11:00 AM",
    "11:00 AM - 12:00 PM",
    "12:00 PM - 01:00 PM",
    "02:00 PM - 03:00 PM",
    "03:00 PM - 04:00 PM",
  ];

  // ==========================================
  // GET FACULTY WEEKLY SCHEDULE
  // ==========================================

  const getFacultySchedule = (facultyName) => {
    return days.map((day) => {
      const slots = timeSlots.map((time) => {
        const lecture = timetable.find(
          (item) =>
            item.faculty === facultyName &&
            item.day === day &&
            item.time === time
        );

        return {
          time,
          lecture,
          isFree: !lecture,
        };
      });

      return {
        day,
        slots,
      };
    });
  };

  // ==========================================
  // COUNT FACULTY LECTURES
  // ==========================================

  const getFacultyLectureCount = (facultyName) => {
    return timetable.filter(
      (lecture) => lecture.faculty === facultyName
    ).length;
  };

  // ==========================================
  // FIND DOUBT SESSION ID
  // ==========================================

  const getDoubtSessionId = (faculty, day, time) => {
    const session = doubtSessions.find(
      (item) =>
        item.faculty === faculty &&
        item.day === day &&
        item.time === time
    );

    return session?.id;
  };

  // ==========================================
  // DYNAMIC SUBJECT OPTIONS
  // ==========================================

  const subjectOptions = [
    ...new Set(
      teachers.map((teacher) => teacher.subject).filter(Boolean)
    ),
  ].sort();

  // ==========================================
  // FILTER FACULTY
  // ==========================================

  const filteredTeachers = teachers.filter((teacher) => {
    const matchesSearch =
      (teacher.name || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      (teacher.id || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesSubject =
      subjectFilter === "All" ||
      teacher.subject === subjectFilter;

    return matchesSearch && matchesSubject;
  });

  // ==========================================
  // ADD FACULTY
  // ==========================================

  const handleAddFaculty = async (event) => {
    event.preventDefault();

    try {
      setMessage("");

      if (
        !newFaculty.name.trim() ||
        !newFaculty.email.trim() ||
        !newFaculty.phone.trim() ||
        !newFaculty.qualification.trim() ||
        !newFaculty.subject.trim() ||
        !newFaculty.batchId
      ) {
        setMessage("Please fill in all required fields.");
        return;
      }

      const teacherData = {
        teacherName: newFaculty.name.trim(),
        email: newFaculty.email.trim(),
        phone: newFaculty.phone.trim(),
        qualification: newFaculty.qualification.trim(),
        specialization: newFaculty.subject.trim(),
        batchId: Number(newFaculty.batchId),
        status: newFaculty.status,
        freeSlot: newFaculty.freeSlot.trim(),
      };

      await apiRequest("/api/teachers", {
        method: "POST",
        body: JSON.stringify(teacherData),
      });

      const response = await apiRequest("/api/teachers");

      setTeachers(formatTeachers(response));

      setNewFaculty(emptyFaculty);
      setShowModal(false);
    } catch (error) {
      console.error("Error adding faculty:", error);
      setMessage(error.message || "Failed to add faculty.");
    }
  };

  // ==========================================
  // OPEN EDIT FACULTY MODAL
  // ==========================================

  const openEditModal = (teacher) => {
    setMessage("");

    setEditingFaculty({
      id: teacher.id,
      name: teacher.name || "",
      email: teacher.email || "",
      phone: teacher.phone || "",
      qualification: teacher.qualification || "",
      subject: teacher.subject || "",
      batchId: String(teacher.batchId || ""),
      status:
        teacher.status === "Not Set"
          ? "Available"
          : teacher.status || "Available",
      freeSlot:
        teacher.freeSlot === "Not Assigned"
          ? ""
          : teacher.freeSlot || "",
    });

    setShowEditModal(true);
  };

  // ==========================================
  // EDIT FACULTY
  // ==========================================

  const handleEditFaculty = async (event) => {
    event.preventDefault();

    if (!editingFaculty) return;

    try {
      setMessage("");

      if (
        !editingFaculty.name.trim() ||
        !editingFaculty.email.trim() ||
        !editingFaculty.phone.trim() ||
        !editingFaculty.qualification.trim() ||
        !editingFaculty.subject.trim() ||
        !editingFaculty.batchId
      ) {
        setMessage("Please fill in all required fields.");
        return;
      }

      const teacherData = {
        teacherName: editingFaculty.name.trim(),
        email: editingFaculty.email.trim(),
        phone: editingFaculty.phone.trim(),
        qualification: editingFaculty.qualification.trim(),
        specialization: editingFaculty.subject.trim(),
        batchId: Number(editingFaculty.batchId),
        status: editingFaculty.status,
        freeSlot:
          editingFaculty.status === "On Leave"
            ? ""
            : editingFaculty.freeSlot.trim(),
      };

      await apiRequest(`/api/teachers/${editingFaculty.id}`, {
        method: "PUT",
        body: JSON.stringify(teacherData),
      });

      const response = await apiRequest("/api/teachers");

      setTeachers(formatTeachers(response));

      setShowEditModal(false);
      setEditingFaculty(null);
    } catch (error) {
      console.error("Error updating faculty:", error);
      setMessage(error.message || "Failed to update faculty.");
    }
  };

  // ==========================================
  // DELETE FACULTY
  // ==========================================

  const handleDeleteFaculty = async (teacher) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${teacher.name}?`
    );

    if (!confirmDelete) return;

    try {
      setMessage("");

      await apiRequest(`/api/teachers/${teacher.id}`, {
        method: "DELETE",
      });

      const response = await apiRequest("/api/teachers");

      setTeachers(formatTeachers(response));

      setMessage(`${teacher.name} deleted successfully.`);
    } catch (error) {
      console.error("Error deleting faculty:", error);
      setMessage(error.message || "Failed to delete faculty.");
    }
  };

  // ==========================================
  // MAIN UI
  // ==========================================

  return (
    <>
      <main className="teachers-main">

        {/* HEADER */}

        <div className="teachers-header">
          <div>
            <h1>Faculty Management</h1>

            <p>
              Manage faculty assignments, subjects and doubt-session
              availability.
            </p>
          </div>

          <button
            type="button"
            className="add-teacher-btn"
            onClick={() => {
              setMessage("");
              setNewFaculty(emptyFaculty);
              setShowModal(true);
            }}
          >
            <Plus size={18} />
            Add Faculty
          </button>
        </div>

        {/* LOADING AND ERROR / SUCCESS MESSAGES */}

        {loading && (
          <div className="no-teachers">
            Loading faculty records...
          </div>
        )}

        {message && (
          <div className="no-teachers">
            {message}
          </div>
        )}

        {/* SUMMARY CARDS */}

        <div className="teacher-summary">

          <div className="teacher-summary-card">
            <Users size={22} />

            <div>
              <span>Total Faculty</span>
              <strong>{teachers.length}</strong>
            </div>
          </div>

          <div className="teacher-summary-card">
            <BookOpen size={22} />

            <div>
              <span>Subjects</span>
              <strong>{subjectOptions.length}</strong>
            </div>
          </div>

          <div className="teacher-summary-card">
            <Clock size={22} />

            <div>
              <span>Available Now</span>

              <strong>
                {
                  teachers.filter(
                    (teacher) => teacher.status === "Available"
                  ).length
                }
              </strong>
            </div>
          </div>

        </div>

        {/* SEARCH AND FILTER */}

        <div className="teacher-controls">

          <div className="teacher-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search faculty..."
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
            />
          </div>

          <select
            value={subjectFilter}
            onChange={(event) =>
              setSubjectFilter(event.target.value)
            }
          >
            <option value="All">All Subjects</option>

            {subjectOptions.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>

        </div>

        {/* FACULTY TABLE */}

        <div className="teacher-table-container">

          <table className="teacher-table">

            <thead>
              <tr>
                <th>Faculty</th>
                <th>Subject</th>
                <th>Assigned Batches</th>
                <th>Status</th>
                <th>Doubt Session</th>
                <th>Schedule</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredTeachers.map((teacher) => (
                <tr key={teacher.id}>

                  {/* FACULTY */}

                  <td>
                    <div className="faculty-name-cell">

                      <div className="faculty-avatar">
                        {(teacher.name || "")
                          .split(" ")
                          .filter(Boolean)
                          .map((word) => word[0])
                          .join("")}
                      </div>

                      <div>
                        <strong>{teacher.name}</strong>
                        <span>{teacher.id}</span>
                      </div>

                    </div>
                  </td>

                  {/* SUBJECT */}

                  <td>
                    <span className="subject-badge">
                      {teacher.subject}
                    </span>
                  </td>

                  {/* BATCHES */}

                  <td>
                    <div className="batch-list">
                      {teacher.batches &&
                      teacher.batches.length > 0 ? (
                        teacher.batches.map((batch, index) => (
                          <span key={`${teacher.id}-${index}`}>
                            {batch}
                          </span>
                        ))
                      ) : (
                        <span>Not Assigned</span>
                      )}
                    </div>
                  </td>

                  {/* STATUS */}

                  <td>
                    <span
                      className={`teacher-status ${(teacher.status || "")
                        .toLowerCase()
                        .replaceAll(" ", "-")}`}
                    >
                      {teacher.status}
                    </span>
                  </td>

                  {/* DOUBT SESSION */}

                  <td>
                    <div className="free-slot">
                      <Clock size={15} />
                      <span>{teacher.freeSlot}</span>
                    </div>
                  </td>

                  {/* AVAILABILITY */}

                  <td>
                    <button
                      type="button"
                      className="availability-btn"
                      onClick={() => setSelectedFaculty(teacher)}
                    >
                      <CalendarClock size={16} />
                      Availability
                    </button>
                  </td>

                  {/* ACTIONS */}

                  <td>
                    <div className="teacher-actions">

                      <button
                        type="button"
                        className="teacher-edit-btn"
                        onClick={() => openEditModal(teacher)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="teacher-delete-btn"
                        onClick={() => handleDeleteFaculty(teacher)}
                      >
                        Delete
                      </button>

                    </div>
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

          {!loading &&
            !message &&
            filteredTeachers.length === 0 && (
              <div className="no-teachers">
                No faculty found matching your search.
              </div>
            )}

        </div>

      </main>

      {/* ======================================
          ADD FACULTY MODAL
      ====================================== */}

      {showModal && (

        <div
          className="modal-overlay"
          onClick={() => setShowModal(false)}
        >

          <div
            className="faculty-modal"
            onClick={(event) => event.stopPropagation()}
          >

            {/* HEADER */}

            <div className="modal-header">

              <div>
                <h2>Add Faculty</h2>
                <p>Create a new faculty profile.</p>
              </div>

              <button
                type="button"
                className="modal-close"
                onClick={() => setShowModal(false)}
              >
                <X size={20} />
              </button>

            </div>

            {/* FORM */}

            <form onSubmit={handleAddFaculty}>

              <div className="form-group">
                <label>Teacher Name</label>

                <input
                  type="text"
                  placeholder="Enter teacher name"
                  value={newFaculty.name}
                  onChange={(event) =>
                    setNewFaculty({
                      ...newFaculty,
                      name: event.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Email</label>

                <input
                  type="email"
                  placeholder="Enter email"
                  value={newFaculty.email}
                  onChange={(event) =>
                    setNewFaculty({
                      ...newFaculty,
                      email: event.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone</label>

                <input
                  type="tel"
                  placeholder="Enter phone number"
                  value={newFaculty.phone}
                  onChange={(event) =>
                    setNewFaculty({
                      ...newFaculty,
                      phone: event.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Qualification</label>

                <input
                  type="text"
                  placeholder="Example: M.Tech"
                  value={newFaculty.qualification}
                  onChange={(event) =>
                    setNewFaculty({
                      ...newFaculty,
                      qualification: event.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Specialization</label>

                <input
                  type="text"
                  placeholder="Example: Java"
                  value={newFaculty.subject}
                  onChange={(event) =>
                    setNewFaculty({
                      ...newFaculty,
                      subject: event.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Assigned Batch</label>

                <select
                  value={newFaculty.batchId}
                  onChange={(event) =>
                    setNewFaculty({
                      ...newFaculty,
                      batchId: event.target.value,
                    })
                  }
                  required
                  disabled={batchLoading}
                >
                  <option value="">
                    {batchLoading
                      ? "Loading batches..."
                      : "Select Batch"}
                  </option>

                  {batches.map((batch) => (
                    <option
                      key={batch.batchId}
                      value={batch.batchId}
                    >
                      {batch.batchName}
                    </option>
                  ))}

                </select>
              </div>

              <div className="form-group">
                <label>Status</label>

                <select
                  value={newFaculty.status}
                  onChange={(event) =>
                    setNewFaculty({
                      ...newFaculty,
                      status: event.target.value,
                    })
                  }
                >
                  <option>Available</option>
                  <option>In Class</option>
                  <option>On Leave</option>
                </select>
              </div>

              {newFaculty.status !== "On Leave" && (
                <div className="form-group">
                  <label>Doubt Session / Free Slot</label>

                  <input
                    type="text"
                    placeholder="Example: 11:00 AM - 12:00 PM"
                    value={newFaculty.freeSlot}
                    onChange={(event) =>
                      setNewFaculty({
                        ...newFaculty,
                        freeSlot: event.target.value,
                      })
                    }
                  />
                </div>
              )}

              {/* ACTIONS */}

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-faculty-btn"
                >
                  Add Faculty
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* ======================================
          EDIT FACULTY MODAL
      ====================================== */}

      {showEditModal && editingFaculty && (

        <div
          className="modal-overlay"
          onClick={() => {
            setShowEditModal(false);
            setEditingFaculty(null);
          }}
        >

          <div
            className="faculty-modal"
            onClick={(event) => event.stopPropagation()}
          >

            {/* HEADER */}

            <div className="modal-header">

              <div>
                <h2>Edit Faculty</h2>
                <p>Update faculty profile information.</p>
              </div>

              <button
                type="button"
                className="modal-close"
                onClick={() => {
                  setShowEditModal(false);
                  setEditingFaculty(null);
                }}
              >
                <X size={20} />
              </button>

            </div>

            {/* FORM */}

            <form onSubmit={handleEditFaculty}>

              <div className="form-group">
                <label>Teacher Name</label>

                <input
                  type="text"
                  value={editingFaculty.name}
                  onChange={(event) =>
                    setEditingFaculty({
                      ...editingFaculty,
                      name: event.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Email</label>

                <input
                  type="email"
                  value={editingFaculty.email}
                  onChange={(event) =>
                    setEditingFaculty({
                      ...editingFaculty,
                      email: event.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone</label>

                <input
                  type="tel"
                  value={editingFaculty.phone}
                  onChange={(event) =>
                    setEditingFaculty({
                      ...editingFaculty,
                      phone: event.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Qualification</label>

                <input
                  type="text"
                  value={editingFaculty.qualification}
                  onChange={(event) =>
                    setEditingFaculty({
                      ...editingFaculty,
                      qualification: event.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Specialization</label>

                <input
                  type="text"
                  value={editingFaculty.subject}
                  onChange={(event) =>
                    setEditingFaculty({
                      ...editingFaculty,
                      subject: event.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Assigned Batch</label>

                <select
                  value={editingFaculty.batchId}
                  onChange={(event) =>
                    setEditingFaculty({
                      ...editingFaculty,
                      batchId: event.target.value,
                    })
                  }
                  required
                  disabled={batchLoading}
                >
                  <option value="">Select Batch</option>

                  {batches.map((batch) => (
                    <option
                      key={batch.batchId}
                      value={batch.batchId}
                    >
                      {batch.batchName}
                    </option>
                  ))}

                </select>
              </div>

              <div className="form-group">
                <label>Status</label>

                <select
                  value={editingFaculty.status}
                  onChange={(event) =>
                    setEditingFaculty({
                      ...editingFaculty,
                      status: event.target.value,
                      freeSlot:
                        event.target.value === "On Leave"
                          ? ""
                          : editingFaculty.freeSlot,
                    })
                  }
                >
                  <option>Available</option>
                  <option>In Class</option>
                  <option>On Leave</option>
                </select>
              </div>

              {editingFaculty.status !== "On Leave" && (
                <div className="form-group">
                  <label>Doubt Session / Free Slot</label>

                  <input
                    type="text"
                    placeholder="Example: 11:00 AM - 12:00 PM"
                    value={editingFaculty.freeSlot}
                    onChange={(event) =>
                      setEditingFaculty({
                        ...editingFaculty,
                        freeSlot: event.target.value,
                      })
                    }
                  />
                </div>
              )}

              {/* ACTIONS */}

              <div className="modal-actions">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => {
                    setShowEditModal(false);
                    setEditingFaculty(null);
                  }}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-faculty-btn"
                >
                  Update Faculty
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* ======================================
          FACULTY AVAILABILITY MODAL
      ====================================== */}

      {selectedFaculty && (

        <div
          className="availability-modal-overlay"
          onClick={() => setSelectedFaculty(null)}
        >

          <div
            className="availability-modal"
            onClick={(event) => event.stopPropagation()}
          >

            {/* HEADER */}

            <div className="availability-modal-header">

              <div>
                <h2>Faculty Availability</h2>

                <p>
                  {selectedFaculty.name}
                  {" — "}
                  {selectedFaculty.subject}
                </p>

                <small>
                  {getFacultyLectureCount(selectedFaculty.name)} scheduled
                  lecture(s)
                </small>
              </div>

              <button
                type="button"
                onClick={() => setSelectedFaculty(null)}
              >
                <X size={20} />
              </button>

            </div>

            {/* LEGEND */}

            <div className="availability-legend">
              <span className="legend-free">Free Slot</span>
              <span className="legend-doubt">Doubt Session</span>
              <span className="legend-busy">Teaching</span>
            </div>

            {/* WEEKLY AVAILABILITY */}

            <div className="availability-days">

              {getFacultySchedule(selectedFaculty.name).map(
                (daySchedule) => (

                  <div
                    className="availability-day"
                    key={daySchedule.day}
                  >

                    <h3>{daySchedule.day}</h3>

                    <div className="availability-slots">

                      {daySchedule.slots.map((slot) => {

                        const markedForDoubts = isDoubtSession(
                          selectedFaculty.name,
                          daySchedule.day,
                          slot.time
                        );

                        return (
                          <div
                            key={slot.time}
                            className={
                              !slot.isFree
                                ? "availability-slot busy-slot"
                                : markedForDoubts
                                  ? "availability-slot doubt-slot"
                                  : "availability-slot free-slot"
                            }
                          >

                            {/* TIME */}

                            <strong>{slot.time}</strong>

                            {/* TEACHING */}

                            {!slot.isFree ? (
                              <>
                                <span>{slot.lecture.subject}</span>
                                <small>{slot.lecture.batch}</small>
                              </>
                            ) : markedForDoubts ? (
                              <>
                                <span className="doubt-session-label">
                                  Available for Doubts
                                </span>

                                <button
                                  type="button"
                                  className="remove-doubt-btn"
                                  onClick={() => {
                                    const id = getDoubtSessionId(
                                      selectedFaculty.name,
                                      daySchedule.day,
                                      slot.time
                                    );

                                    if (id) {
                                      removeDoubtSession(id);
                                    }
                                  }}
                                >
                                  Remove
                                </button>
                              </>
                            ) : (
                              <>
                                <span>Free</span>

                                <button
                                  type="button"
                                  className="mark-doubt-btn"
                                  onClick={() =>
                                    addDoubtSession({
                                      faculty: selectedFaculty.name,
                                      subject: selectedFaculty.subject,
                                      day: daySchedule.day,
                                      time: slot.time,
                                    })
                                  }
                                >
                                  Mark for Doubts
                                </button>
                              </>
                            )}

                          </div>
                        );
                      })}

                    </div>
                  </div>
                )
              )}

            </div>

          </div>

        </div>
      )}

    </>
  );
}

export default Teachers;
