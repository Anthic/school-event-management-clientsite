import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

const MyEvent = () => {
  const [myEvents, setMyEvents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [currentEvent, setCurrentEvent] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    dateTime: "",
    description: "",
  });
  const token = localStorage.getItem("token");
const apiUrl = import.meta.env.VITE_API_URL;
  useEffect(() => {
    fetch(`${apiUrl}/my-events`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) {
          return res.text().then((text) => {
            throw new Error(`HTTP ${res.status}: ${text}`);
          });
        }
        return res.json();
      })
      .then(setMyEvents)
      .catch((error) => {
        console.error("Fetch error:", error);
        toast.error("Failed to load events! " + error.message);
      });
  }, [token,apiUrl]);

  const handleDelete = async (eventId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to remove this event from your list?"
    );
    if (!confirmDelete) return;
    try {
      const res = await fetch(
        `${apiUrl}/my-events/${eventId}/unjoin`,
        {
          method: "PATCH",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (res.ok) {
        toast.success("Event removed from your list!");
        setMyEvents(myEvents.filter((ev) => ev._id !== eventId));
      } else {
        toast.error("Remove failed!");
      }
    } catch {
      toast.error("Remove failed!");
    }
  };

  const handleUpdate = async (eventId, updatedData) => {
    try {
      const res = await fetch(`${apiUrl}/events/${eventId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updatedData),
      });
      if (res.ok) {
        toast.success("Event updated!");
        setMyEvents(
          myEvents.map((ev) =>
            ev._id === eventId ? { ...ev, ...updatedData } : ev
          )
        );
      } else {
        toast.error("Update failed!");
      }
    } catch {
      toast.error("Update failed!");
    }
  };

  return (
    <div className="p-4 min-h-screen w-11/12 mx-auto">
      <h1 className="text-3xl md:text-4xl font-extrabold text-center text-purple-700 mb-10 drop-shadow-lg tracking-wide">
        My Events
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {myEvents.map((event) => (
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
              <div className="flex gap-2">
                <button
                  className="bg-yellow-500 text-white px-4 py-2 rounded-xl shadow transition-all duration-200"
                  onClick={() => {
                    setCurrentEvent(event);
                    setFormData({
                      title: event.title,
                      location: event.location,
                      dateTime: event.dateTime.slice(0, 16),
                      description: event.description,
                    });
                    setShowModal(true);
                  }}
                >
                  Update
                </button>
                <button
                  className="bg-red-500 text-white px-4 py-2 rounded-xl shadow transition-all duration-200"
                  onClick={() => handleDelete(event._id)}
                >
                  Delete
                </button>
              </div>
            </div>
            <div className="absolute right-0 top-0 w-20 h-20 bg-gradient-to-br from-purple-200 to-blue-200 opacity-30 rounded-bl-full pointer-events-none"></div>
          </div>
        ))}
      </div>

      {/* Modal for update */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Update Event</h2>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                await handleUpdate(currentEvent._id, formData);
                setShowModal(false);
              }}
              className="flex flex-col gap-4"
            >
              <input
                type="text"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="border p-2 rounded"
                placeholder="Title"
                required
              />
              <input
                type="text"
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
                className="border p-2 rounded"
                placeholder="Location"
                required
              />
              <input
                type="datetime-local"
                value={formData.dateTime}
                onChange={(e) =>
                  setFormData({ ...formData, dateTime: e.target.value })
                }
                className="border p-2 rounded"
                required
              />
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="border p-2 rounded"
                placeholder="Description"
                required
              />
              <div className="flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="bg-gray-400 text-white px-4 py-2 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyEvent;
