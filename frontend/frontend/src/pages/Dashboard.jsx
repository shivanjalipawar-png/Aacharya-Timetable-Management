
import { useState, useEffect } from "react";
import DashboardCard from "../components/DashboardCard";
import "../styles/Dashboard.css";
import { apiRequest } from "../utils/api";

// Convert 24-hour time to 12-hour format
const formatTime = (time) => {
  if (!time) return "";

  const [hours, minutes] = time.split(":");
  const hour = Number(hours);

  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;

  return `${displayHour}:${minutes} ${period}`;
};

// Convert time into minutes for validation and sorting
const toMinutes = (time) => {
  if (!time) return null;

  const [hours, minutes] = time.split(":").map(Number);

  if (
    !Number.isInteger(hours) ||
    !Number.isInteger(minutes) ||
    hours < 0 ||
    hours > 23 ||
    minutes < 0 ||
    minutes > 59
  ) {
    return null;
  }

  return hours * 60 + minutes;
};

// Days of the week
const days = [
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY",
];

function Dashboard() {

  // Store timetable data received from backend
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Automatically select today's day
  const [selectedDay, setSelectedDay] = useState(() =>
    new Date()
      .toLocaleDateString("en-US", { weekday: "long" })
      .toUpperCase()
  );

  // Fetch timetable from backend
  useEffect(() => {
    const fetchTimetable = async () => {
      try {
        const data = await apiRequest(
          "/api/timetables?page=0&size=100"
        );

        setSchedule(data.content || []);
      } catch (err) {
        setError(err.message || "Failed to load timetable");
      } finally {
        setLoading(false);
      }
    };

    fetchTimetable();
  }, []);

  // Filter valid lectures for selected day and sort by start time
  const selectedDaySchedule = schedule
    .filter((lecture) => {
      const start = toMinutes(lecture.startTime);
      const end = toMinutes(lecture.endTime);

      return (
        lecture.day?.trim().toUpperCase() === selectedDay &&
        start !== null &&
        end !== null &&
        end > start
      );
    })
    .sort(
      (a, b) =>
        toMinutes(a.startTime) - toMinutes(b.startTime)
    );

  // Dashboard cards
  const cards = [
    { title: "Teachers", count: "12", subtitle: "Active Faculty" },
    { title: "Students", count: "320", subtitle: "Registered Students" },
    { title: "Batches", count: "8", subtitle: "Running Batches" },
    { title: "Today's Classes", count: "26", subtitle: "Scheduled Today" },
  ];

  // Faculty availability
  const faculty = [
    {
      name: "Faculty 1",
      subject: "Physics",
      slot: "11:00 AM - 12:00 PM",
      location: "Faculty Cabin 1",
    },
    {
      name: "Faculty 4",
      subject: "Chemistry",
      slot: "02:00 PM - 03:00 PM",
      location: "Faculty Cabin 2",
    },
    {
      name: "Faculty 7",
      subject: "Mathematics",
      slot: "03:00 PM - 04:00 PM",
      location: "Faculty Cabin 3",
    },
  ];

  // Recent updates
  const updates = [
    "Timetable updated for JEE Batch 2",
    "New CET Batch created",
    "Weekly JEE Test scheduled",
    "Faculty meeting on Friday",
  ];

  // Quick actions
  const actions = [
    "Add Teacher",
    "Create Batch",
    "Generate Timetable",
    "Publish Notice",
  ];

  return (
    <div className="dashboard-main">

      {/* Dashboard Header */}
      <div className="dashboard-header">
        <div>
          <h1>Welcome, Admin 👋</h1>
          <p>1729 Acharya Academy Academic Management Portal</p>
        </div>
      </div>

      {/* Dashboard Cards */}
      <div className="card-container">
        {cards.map((card) => (
          <DashboardCard
            key={card.title}
            title={card.title}
            count={card.count}
            subtitle={card.subtitle}
          />
        ))}
      </div>

      <div className="dashboard-grid">

        {/* Daily Timetable */}
        <div className="dashboard-box">

          <div className="schedule-header">
            <h2>📅 Daily Timetable</h2>

            <select
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value)}
              className="day-selector"
            >
              {days.map((day) => (
                <option key={day} value={day}>
                  {day}
                </option>
              ))}
            </select>
          </div>

          {loading && <p>Loading timetable...</p>}

          {error && <p>{error}</p>}

          {!loading && !error && selectedDaySchedule.length === 0 && (
            <p>No classes scheduled for {selectedDay}.</p>
          )}

          {!loading && !error && selectedDaySchedule.map((lecture) => (

            <div
              className="schedule-item"
              key={lecture.timetableId}
            >

              <strong>
                {formatTime(lecture.startTime)} - {formatTime(lecture.endTime)}
              </strong>

              <h4>{lecture.subjectName}</h4>

              <p>{lecture.batchName}</p>

              <span>{lecture.classroom}</span>

              <p>{lecture.teacherName}</p>

              <small>{lecture.day}</small>

            </div>

          ))}

        </div>

        {/* Faculty Availability */}
        <div className="dashboard-box">

          <h2>👨‍🏫 Faculty Available for Doubt Session</h2>

          {faculty.map((teacher, index) => (
            <div className="faculty-item" key={index}>
              <div className="status-dot"></div>

              <div>
                <strong>{teacher.name}</strong>
                <p>{teacher.subject}</p>
                <span>{teacher.slot}</span>
                <small>{teacher.location}</small>
              </div>
            </div>
          ))}

        </div>

        {/* Quick Actions */}
        <div className="dashboard-box">

          <h2>⚡ Quick Actions</h2>

          <div className="action-grid">
            {actions.map((action) => (
              <button key={action} className="action-btn">
                {action}
              </button>
            ))}
          </div>

        </div>

        {/* Recent Updates */}
        <div className="dashboard-box">

          <h2>📢 Recent Updates</h2>

          <ul>
            {updates.map((item, index) => (
              <li key={index}>✓ {item}</li>
            ))}
          </ul>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;
