/***************************************
 SMART TRAVEL PLANNER
 Single-file heavy logic project
***************************************/

/* ========= GLOBAL STATE ========= */

const state = {
  destination: "",
  days: 0,
  budget: 0,
  travelType: "",
  totalCost: 0
};

/* ========= DESTINATION DATA ========= */

const destinationData = {
  goa: {
    hotelPerDay: 2500,
    foodPerDay: 800
  },
  kerala: {
    hotelPerDay: 2200,
    foodPerDay: 700
  },
  manali: {
    hotelPerDay: 2000,
    foodPerDay: 600
  },
  kashmir: {
    hotelPerDay: 3000,
    foodPerDay: 900
  }
};

/* ========= TRANSPORT COST ========= */

function getTravelCost(type) {
  if (type === "bus") return 1500;
  if (type === "train") return 2500;
  if (type === "flight") return 6000;
  return 0;
}

/* ========= INPUT READING ========= */

function readInputs() {
  state.destination = document.getElementById("destination").value;
  state.days = parseInt(document.getElementById("days").value);
  state.budget = parseInt(document.getElementById("budget").value);
  state.travelType = document.getElementById("travelType").value;
}

/* ========= VALIDATION ========= */

function validateInputs() {
  if (!state.destination) return "Destination required";
  if (!state.days || state.days <= 0) return "Invalid days";
  if (!state.budget || state.budget <= 0) return "Invalid budget";
  return "";
}

/* ========= COST CALCULATION ========= */

function calculateCost() {
  const place = destinationData[state.destination];

  const hotelCost = place.hotelPerDay * state.days;
  const foodCost = place.foodPerDay * state.days;
  const travelCost = getTravelCost(state.travelType);

  state.totalCost = hotelCost + foodCost + travelCost;
}

/* ========= PLAN LOGIC ========= */

function generatePlan() {
  readInputs();

  const error = validateInputs();
  if (error) {
    displayError(error);
    return;
  }

  calculateCost();

  if (state.totalCost > state.budget) {
    displayOverBudget();
  } else {
    displaySuccessPlan();
  }
}

/* ========= UI OUTPUT ========= */

function displayError(msg) {
  document.getElementById("result").innerHTML =
    `<p style="color:red;">${msg}</p>`;
}

function displayOverBudget() {
  document.getElementById("result").innerHTML = `
    <p style="color:red;">Budget not sufficient ❌</p>
    <p>Total Cost: ₹${state.totalCost}</p>
    <p>Your Budget: ₹${state.budget}</p>
  `;
}

function displaySuccessPlan() {
  document.getElementById("result").innerHTML = `
    <p><b>Destination:</b> ${state.destination.toUpperCase()}</p>
    <p><b>Days:</b> ${state.days}</p>
    <p><b>Travel:</b> ${state.travelType}</p>
    <p><b>Total Cost:</b> ₹${state.totalCost}</p>
    <p style="color:green;">Trip can be booked ✅</p>
  `;
}

/* ========= EVENT ========= */

document.getElementById("planBtn")
  .addEventListener("click", generatePlan);
