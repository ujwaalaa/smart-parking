// ================================
// GLOBAL VARIABLE
// ================================
let selectedSlotId = null;


// ================================
// 👉 GO TO REGISTER PAGE
// ================================
function goRegister() {
  window.location.href = "register.html";
}


// ================================
// 👉 REGISTER USER
// ================================
function register() {
  let users = JSON.parse(localStorage.getItem("users")) || [];

  const name = document.getElementById("name")?.value;
  const email = document.getElementById("email")?.value;
  const password = document.getElementById("password")?.value;

  if (!email || !password) {
    alert("Enter all details");
    return;
  }

  let exists = users.find(u => u.email === email);

  if (exists) {
    alert("User already exists!");
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registered successfully!");
  window.location = "index.html";
}


// ================================
// 👉 LOGIN USER
// ================================
function login() {
  let users = JSON.parse(localStorage.getItem("users")) || [];

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  let user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    alert("❌ Not registered! Please register first.");
    return;
  }

  // SAVE CURRENT USER
  localStorage.setItem("currentUser", JSON.stringify(user));

  alert("✅ Login successful!");
  window.location = "dashboard.html";
}


// ================================
// 👉 SELECT PLACE TYPE
// ================================
function selectType(type) {
  const placesDiv = document.getElementById("places");

  let places = {
    mall: ["AVG Mall", "Trends", "Zudio"],
    hospital: ["City Hospital", "Apollo"],
    college: ["SRKR", "XYZ College"],
    apartment: ["Sai Residency", "Green Homes"]
  };

  let html = "<h3>Select Place</h3>";

  places[type].forEach(p => {
    html += `<div onclick="selectPlace('${p}')">${p}</div>`;
  });

  placesDiv.innerHTML = html;
}


// ================================
// 👉 SELECT PLACE
// ================================
function selectPlace(place) {
  localStorage.setItem("place", place);
  window.location = "vehicle.html";
}


// ================================
// 👉 SELECT VEHICLE
// ================================
function selectVehicle(type) {
  localStorage.setItem("vehicle", type);
  window.location = "slots.html";
}


// ================================
// 👉 LOAD SLOTS
// ================================
function loadSlots() {
  const container = document.getElementById("slots");

  if (!container) return;

  let slots = JSON.parse(localStorage.getItem("slots")) || [];

  // CREATE DEFAULT SLOTS
  if (slots.length === 0) {
    for (let i = 1; i <= 20; i++) {
      slots.push({
        id: i,
        booked: false,
        time: null,
        bookedBy: null,
        name: null,
        departedTime: null
      });
    }
    localStorage.setItem("slots", JSON.stringify(slots));
  }

  let html = "";

  slots.forEach(s => {
    html += `
      <div class="slot ${s.booked ? "booked" : ""}"
      onclick="bookSlot(${s.id})">
      Slot ${s.id}
      ${
        s.booked
          ? `<br><small>${s.time}<br>${s.name || ""}</small>`
          : ""
      }
      </div>
    `;
  });

  container.innerHTML = html;
}


// ================================
// 👉 BOOK SLOT
// ================================
function bookSlot(id) {
  let slots = JSON.parse(localStorage.getItem("slots")) || [];
  let currentUser = JSON.parse(localStorage.getItem("currentUser"));

  let slot = slots.find(s => s.id === id);

  if (!slot) return;

  // IF ALREADY BOOKED → VACATE OPTION
  if (slot.booked) {

    // BLOCK OTHER USERS
    if (slot.bookedBy !== currentUser?.email) {
      alert("❌ This slot is booked by another user!");
      return;
    }

    let confirmLeave = confirm("⚠ Slot already booked.\nDo you want to vacate it?");

    if (confirmLeave) {
      slot.booked = false;
      slot.time = null;
      slot.bookedBy = null;
      slot.name = null;
      slot.departedTime = new Date().toLocaleString();

      localStorage.setItem("slots", JSON.stringify(slots));
      alert("✅ Slot vacated!");
      loadSlots();
    }
    return;
  }

  // CHECK ONLY ONE SLOT PER USER
  let alreadyBooked = slots.find(
    s => s.booked && s.bookedBy === currentUser?.email
  );

  if (alreadyBooked) {
    alert("❌ You can book only ONE slot!");
    return;
  }

  // BOOK SLOT
  slot.booked = true;
  slot.time = new Date().toLocaleString();
  slot.bookedBy = currentUser?.email;
  slot.name = currentUser?.name;

  localStorage.setItem("slots", JSON.stringify(slots));

  alert(`✅ Slot ${id} booked at ${slot.time}`);
  loadSlots();
}


// ================================
// 👉 AUTO LOAD
// ================================
window.onload = function () {
  loadSlots();
};


// ================================
// 👉 GO TO ADMIN LOGIN PAGE
// ================================
function goAdminLogin() {
  window.location.href = "admin-login.html";
}


// ================================
// 👉 ADMIN LOGIN
// ================================
function adminLogin() {
  const username = document.getElementById("adminUser").value;
  const password = document.getElementById("adminPass").value;

  // FIXED ADMIN CREDENTIALS
  if (username === "admin" && password === "1234") {
    alert("✅ Admin Login Successful!");
    window.location = "admin.html";
  } else {
    alert("❌ Invalid Admin Credentials");
  }
}