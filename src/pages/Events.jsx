import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
const Events = () => {
  const [events, setEvents] = useState([]);
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [joined, setJoined] = useState([]);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const apiUrl = import.meta.env.VITE_API_URL;
  const fetchJoined = React.useCallback(() => {
    fetch(`${apiUrl}api/my-events`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setJoined(data.map((ev) => ev._id)));
  }, [token,apiUrl]);

  const fetchEvents = React.useCallback(() => {
    let url = `${apiUrl}/events/search?`;
    if (title) url += `title=${encodeURIComponent(title)}&`;
    if (filter) url += `filter=${filter}&`;
    if (startDate && endDate)
      url += `startDate=${startDate}&endDate=${endDate}&`;

    fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      credentials: "include",
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        setEvents(data);
      })
      .catch((error) => {
        console.error("Fetch error:", error);
        toast.error("Failed to load events! Please try again.");
      });
  }, [title, filter, startDate, endDate, token,apiUrl]);

  useEffect(() => {
    fetchEvents();
    if (token) fetchJoined();
  }, [fetchEvents, token, fetchJoined]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchEvents();
  };

  const handleReset = () => {
    setTitle("");
    setFilter("");
    setStartDate("");
    setEndDate("");
    fetchEvents();
  };

  const handleJoin = async (eventId) => {
    if (!token) {
      toast.error("Please login to join events!");
      navigate("/login");
      return;
    }
    if (joined.includes(eventId)) {
      toast.error("You have already joined this event!");
      return;
    }
    try {
      const res = await fetch(
        `${apiUrl}/events/${eventId}/join`,
        {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const data = await res.json();
      if (res.ok) {
        toast.success("Joined event successfully!");
        setJoined([...joined, eventId]);
        setEvents((events) =>
          events.map((ev) =>
            ev._id === eventId
              ? { ...ev, attendentCount: ev.attendentCount + 1 }
              : ev
          )
        );
      } else {
        toast.error(data.message || "Failed to join event!");
      }
    } catch {
      toast.error("Failed to join event!");
    }
  };

  const filterOptions = [
    { value: "", label: "All" },
    { value: "today", label: "Today" },
    { value: "currentWeek", label: "Current Week" },
    { value: "lastWeek", label: "Last Week" },
    { value: "currentMonth", label: "Current Month" },
    { value: "lastMonth", label: "Last Month" },
  ];

  return (
    <div className="p-4 min-h-screen w-11/12 mx-auto">
      <form
        onSubmit={handleSearch}
        className="flex flex-wrap gap-2 mb-6 justify-center items-center"
      >
        <input
          type="text"
          placeholder="Search by title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 rounded bg-white border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border p-2 rounded bg-white border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
        >
          {filterOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="border p-2 rounded bg-white border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
        />
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="border p-2 rounded bg-white border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
        />
        <button
          type="submit"
          className="bg-gradient-to-tr from-purple-600 to-blue-600 hover:from-blue-600 hover:to-purple-600  text-white text-lg font-semibold px-5 py-3 rounded-md"
        >
          Search
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="bg-gradient-to-tr from-red-600 to-blue-600 hover:from-blue-600 hover:to-purple-600  text-white text-lg font-semibold  px-5 py-3 rounded-md"
        >
          Reset
        </button>
      </form>

      <h1 className="text-3xl md:text-4xl font-extrabold text-center text-white mb-10 drop-shadow-lg tracking-wide">
        All Events
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {events.map((event) => (
          <div
            key={event._id}
            className="bg-white rounded-3xl shadow-xl p-6 flex flex-col justify-between border-2 border-purple-100 hover:scale-105 hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
          >
            <div>
              <h2 className="text-2xl font-bold text-blue-700 mb-2">
                {event.title}
              </h2>
              <p className="text-md font-semibold text-gray-500 mb-1">
                <span className="font-semibold text-purple-600">By:</span>{" "}
                {event.name}
              </p>
              <p className="text-md font-semibold text-gray-500 mb-1">
                <span className="font-semibold text-purple-600">Location:</span>{" "}
                {event.location}
              </p>
              <p className="text-lg font-semibold text-gray-500 mb-1">
                <span className="font-semibold text-purple-600">Date:</span>{" "}
                {new Date(event.dateTime).toLocaleString()}
              </p>
              <p className="text-base text-gray-700 mt-2 mb-4 italic">
                {event.description}
              </p>
            </div>
            <div className="flex items-center justify-between mt-4">
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold shadow">
                Attendent: {event.attendentCount}
              </span>
              <button
                className={`bg-gradient-to-tr from-purple-600 to-blue-600 hover:from-blue-600 hover:to-purple-600 text-white font-bold px-5 py-2 rounded-xl shadow transition-all duration-200 ${
                  joined.includes(event._id)
                    ? "opacity-50 cursor-not-allowed"
                    : ""
                }`}
                onClick={() => handleJoin(event._id)}
                disabled={joined.includes(event._id)}
              >
                {joined.includes(event._id) ? "Joined" : "Join Event"}
              </button>
            </div>
            <div className="absolute right-0 top-0 w-20 h-20 bg-gradient-to-br from-purple-200 to-blue-200 opacity-30 rounded-bl-full pointer-events-none"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;
