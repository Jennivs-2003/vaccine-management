const drives = [
  { id: 1, name: "City Health Center", address: "Downtown, Chennai" },
  { id: 2, name: "Apollo Vaccination Camp", address: "Anna Nagar, Chennai" },
  { id: 3, name: "Global Hospital", address: "OMR, Chennai" }
];

let appointments = [];

const driveContainer = document.getElementById("driveCards");
const appointmentTable = document.getElementById("appointmentTable");

function showSection(sectionId) {
  document.querySelectorAll("section").forEach(sec => sec.classList.add("d-none"));
  document.getElementById(sectionId).classList.remove("d-none");
}

// Load drives as cards
function loadDrives() {
  drives.forEach(drive => {
    const card = document.createElement("div");
    card.className = "col-md-4 mb-3";
    card.innerHTML = `
      <div class="card shadow-sm">
        <div class="card-body">
          <h5 class="card-title text-primary">${drive.name}</h5>
          <p class="card-text text-muted">${drive.address}</p>
          <button class="btn btn-outline-primary btn-sm" onclick="openBooking('${drive.name}')">
            <i class="bi bi-calendar-plus"></i> Book Slot
          </button>
        </div>
      </div>`;
    driveContainer.appendChild(card);
  });
}

function openBooking(centerName) {
  document.getElementById("selectedCenter").value = centerName;
  new bootstrap.Modal(document.getElementById("bookModal")).show();
}

// Handle booking form
document.getElementById("bookForm").addEventListener("submit", e => {
  e.preventDefault();
  const center = document.getElementById("selectedCenter").value;
  const vaccine = document.getElementById("vaccineType").value;
  const date = document.getElementById("vaccineDate").value;

  appointments.push({ center, vaccine, date, status: "Confirmed" });
  updateAppointments();
  bootstrap.Modal.getInstance(document.getElementById("bookModal")).hide();
});

function updateAppointments() {
  appointmentTable.innerHTML = "";
  appointments.forEach((app, index) => {
    const row = `
      <tr>
        <td>${app.center}</td>
        <td>${app.date}</td>
        <td>${app.vaccine}</td>
        <td><span class="badge bg-success">${app.status}</span></td>
        <td>
          <button class="btn btn-sm btn-warning me-1" onclick="editAppointment(${index})"><i class="bi bi-pencil-square"></i></button>
          <button class="btn btn-sm btn-danger" onclick="deleteAppointment(${index})"><i class="bi bi-trash"></i></button>
        </td>
      </tr>`;
    appointmentTable.innerHTML += row;
  });
}

function editAppointment(index) {
  const app = appointments[index];
  document.getElementById("selectedCenter").value = app.center;
  document.getElementById("vaccineType").value = app.vaccine;
  document.getElementById("vaccineDate").value = app.date;

  appointments.splice(index, 1);
  updateAppointments();

  new bootstrap.Modal(document.getElementById("bookModal")).show();
}

function deleteAppointment(index) {
  if (confirm("Are you sure you want to delete this appointment?")) {
    appointments.splice(index, 1);
    updateAppointments();
  }
}

loadDrives();
