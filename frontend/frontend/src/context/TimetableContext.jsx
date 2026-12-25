
import { createContext, useContext, useState, useEffect } from "react";
import { apiRequest } from "../utils/api";
import { useAuth } from "./AuthContext";

const TimetableContext = createContext(null);

// Convert backend time (HH:mm:ss) to 12-hour format
const formatTime = (time) => {
  if (!time) return "";

  const [hours, minutes] = time.split(":").map(Number);

  const period = hours >= 12 ? "PM" : "AM";
  const formattedHours = hours % 12 || 12;

  return `${String(formattedHours).padStart(2, "0")}:${String(minutes).padStart(2, "0")} ${period}`;
};

export function TimetableProvider({ children }) {
  const [timetable, setTimetable] = useState([]);
  const [batches, setBatches] = useState([]);

  const { token } = useAuth();

  // Fetch timetable from backend
  useEffect(() => {
    const fetchTimetable = async () => {
      try {
        const response = await apiRequest("/api/timetables");

        const records = Array.isArray(response)
          ? response
          : response?.content || [];

        const formattedTimetable = records.map((item) => ({
          id: item.timetableId,
          batchId: item.batchId,
          batch: item.batchName,
          day: item.day
            ? item.day.charAt(0) + item.day.slice(1).toLowerCase()
            : "",
          time: `${formatTime(item.startTime)} - ${formatTime(item.endTime)}`,
          subjectId: item.subjectId,
          subject: item.subjectName,
          teacherId: item.teacherId,
          faculty: item.teacherName,
          room: item.classroom,
        }));

        setTimetable(formattedTimetable);
      } catch (error) {
        console.error("Error fetching timetable:", error);
      }
    };

    if (!token) {
      setTimetable([]);
      return;
    }

    fetchTimetable();
  }, [token]);

  // Fetch batches from backend
  useEffect(() => {
    const fetchBatches = async () => {
      try {
        console.log("Fetching batches...");

        const response = await apiRequest("/api/batches");

        console.log("Batch API response:", response);

        const batchRecords = Array.isArray(response)
          ? response
          : response?.content || [];

        console.log("Total batches fetched:", batchRecords.length);

        setBatches(batchRecords);
      } catch (error) {
        console.error("Error fetching batches:", error);
      }
    };

    if (!token) {
      setBatches([]);
      return;
    }

    fetchBatches();
  }, [token]);

  // Add lecture
  const addLecture = (lecture) => {
    const newLecture = {
      ...lecture,
      id: Date.now(),
    };

    setTimetable((previous) => [
      ...previous,
      newLecture,
    ]);
  };

  // Update lecture
  const updateLecture = (id, updatedLecture) => {
    setTimetable((previous) =>
      previous.map((lecture) =>
        lecture.id === id
          ? {
              ...lecture,
              ...updatedLecture,
            }
          : lecture
      )
    );
  };

  // Delete lecture
  const deleteLecture = (id) => {
    setTimetable((previous) =>
      previous.filter((lecture) => lecture.id !== id)
    );
  };

  return (
    <TimetableContext.Provider
      value={{
        timetable,
        batches,
        addLecture,
        updateLecture,
        deleteLecture,
      }}
    >
      {children}
    </TimetableContext.Provider>
  );
}

export function useTimetable() {
  const context = useContext(TimetableContext);

  if (!context) {
    throw new Error(
      "useTimetable must be used inside TimetableProvider"
    );
  }

  return context;
}
