const BASE_URL = import.meta.env.VITE_API_URL;

// CREATE EVENT
export const createEvent = async (eventData) => {
  const res = await fetch(`${BASE_URL}/events`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(eventData),
  });

  if (!res.ok) {
    throw new Error("Failed to create event");
  }

  return res.json();
};

// GET ALL EVENTS
export const getEvents = async () => {
  const res = await fetch(`${BASE_URL}/events`);
  return res.json();
};

// 🔥 GET EVENT BY ID (ADD THIS)
export const getEventById = async (id) => {
  const res = await fetch(`${BASE_URL}/events/${id}`);

  if (!res.ok) {
    throw new Error("Failed to fetch event");
  }

  return res.json();
};

// DELETE EVENT
export const deleteEvent = async (id) => {
  await fetch(`${BASE_URL}/events/${id}`, {
    method: "DELETE",
  });
};