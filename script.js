const eventList = document.getElementById("eventList");
const eventForm = document.getElementById("eventForm");
const warningMessage = document.getElementById("warningMessage");
const searchInput = document.getElementById("searchInput");

document.getElementById("year").textContent = new Date().getFullYear();

let events = [
    {
        name: "Tech Conference",
        date: "2026-02-10",
        description: "Annual technology conference"
    },
    {
        name: "Startup Meetup",
        date: "2025-12-01",
        description: "Networking event for startups"
    }
];

function displayEvents(filteredEvents = events) {
    eventList.innerHTML = "";

    filteredEvents.sort((a, b) => new Date(a.date) - new Date(b.date));

    filteredEvents.forEach((event, index) => {
        const eventCard = document.createElement("div");
        eventCard.classList.add("event-card");

        const today = new Date().setHours(0,0,0,0);
        const eventDate = new Date(event.date).setHours(0,0,0,0);

        if (eventDate < today) {
            eventCard.classList.add("past");
        }

        eventCard.innerHTML = `
            <h3>${event.name}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.description}</p>
            <button onclick="deleteEvent(${index})">Delete</button>
        `;

        eventList.appendChild(eventCard);
    });
}

function deleteEvent(index) {
    events.splice(index, 1);
    displayEvents();
}

eventForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("eventName").value.trim();
    const date = document.getElementById("eventDate").value;
    const description = document.getElementById("eventDescription").value.trim();

    if (!name || !date || !description) {
        warningMessage.textContent = "All fields are required.";
        return;
    }

    warningMessage.textContent = "";

    events.push({ name, date, description });
    eventForm.reset();
    displayEvents();
});

searchInput.addEventListener("input", function() {
    const query = this.value.toLowerCase();

    const filtered = events.filter(event =>
        event.name.toLowerCase().includes(query) ||
        event.date.includes(query)
    );

    displayEvents(filtered);
});

displayEvents();
