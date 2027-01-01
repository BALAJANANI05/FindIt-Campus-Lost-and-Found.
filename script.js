
// Sample items displayed when the website opens for the first time

const sampleItems = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    status: "Lost",
    location: "College Library",
    date: "2027-01-01",
    image: "",
    contact: "student@example.com"
  },
  {
    id: 2,
    name: "Blue Notebook",
    category: "Books",
    status: "Found",
    location: "Computer Lab",
    date: "2027-01-01",
    image: "",
    contact: "helper@example.com"
  },
  {
    id: 3,
    name: "Silver Watch",
    category: "Accessories",
    status: "Lost",
    location: "College Canteen",
    date: "2027-01-01",
    image: "",
    contact: "student2@example.com"
  }
];

// Load saved items or sample items

let items = JSON.parse(localStorage.getItem("finditItems"))
  || sampleItems;

function saveItems() {
  localStorage.setItem("finditItems", JSON.stringify(items));
}

// Display all items

function displayItems() {
  const grid = document.getElementById("itemsGrid");

  const search = document.getElementById("searchInput")
    .value.toLowerCase();

  const category = document.getElementById("categoryFilter")
    .value;

  const status = document.getElementById("statusFilter")
    .value;

  const filteredItems = items.filter(item => {
    const matchesSearch =
      item.name.toLowerCase().includes(search) ||
      item.location.toLowerCase().includes(search);

    const matchesCategory =
      category === "All" || item.category === category;

    const matchesStatus =
      status === "All" || item.status === status;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  grid.innerHTML = "";

  if (filteredItems.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <span>🔍</span>
        <h3>No items found!</h3>
        <p>Try another search or category.</p>
      </div>
    `;
  }

  filteredItems.forEach(item => {
    const card = document.createElement("div");
    card.className = "item-card";

    const emoji = {
      Electronics: "🎧",
      Books: "📚",
      Accessories: "⌚",
      Others: "🎒"
    };

    const imageHTML = item.image
      ? `<img src="${escapeHTML(item.image)}"
          alt="${escapeHTML(item.name)}"
          onerror="this.parentElement.innerHTML =
          '<span class=\\'item-emoji\\'>📦</span>'">`
      : `<span class="item-emoji">${emoji[item.category]}</span>`;

    const safeEmail = escapeHTML(item.contact);

    card.innerHTML = `
      <div class="item-image">
        ${imageHTML}
      </div>

      <div class="item-info">
        <span class="status ${item.status}">
          ${item.status}
        </span>

        <h3>${escapeHTML(item.name)}</h3>

        <p>📂 ${item.category}</p>
        <p>📍 ${escapeHTML(item.location)}</p>
        <p>📅 ${escapeHTML(item.date)}</p>

        <a class="contact-btn"
          href="mailto:${safeEmail}">
          Contact Reporter →
        </a>
      </div>
    `;

    grid.appendChild(card);
  });

  updateStats();
}

// Escape user-entered text before inserting it into HTML

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// Update dashboard statistics

function updateStats() {
  document.getElementById("totalCount").textContent =
    items.length;

  document.getElementById("lostCount").textContent =
    items.filter(item => item.status === "Lost").length;

  document.getElementById("foundCount").textContent =
    items.filter(item => item.status === "Found").length;
}

// Open report form

function openForm(type) {
  document.getElementById("reportModal")
    .classList.add("active");

  document.getElementById("itemStatus").value = type;
}

// Close report form

function closeForm() {
  document.getElementById("reportModal")
    .classList.remove("active");
}

// Submit new report

document.getElementById("reportForm")
  .addEventListener("submit", function(event) {

    event.preventDefault();

    const newItem = {
      id: Date.now(),

      name: document.getElementById("itemName")
        .value.trim(),

      category: document.getElementById("itemCategory")
        .value,

      status: document.getElementById("itemStatus")
        .value,

      location: document.getElementById("itemLocation")
        .value.trim(),

      date: document.getElementById("itemDate")
        .value,

      image: document.getElementById("itemImage")
        .value.trim(),

      contact: document.getElementById("itemContact")
        .value.trim()
    };

    items.unshift(newItem);

    saveItems();

    displayItems();

    this.reset();

    closeForm();

    alert("Your report has been submitted successfully!");
  });

// Search and filters

document.getElementById("searchInput")
  .addEventListener("input", displayItems);

document.getElementById("categoryFilter")
  .addEventListener("change", displayItems);

document.getElementById("statusFilter")
  .addEventListener("change", displayItems);

// Close modal when clicking outside

document.getElementById("reportModal")
  .addEventListener("click", function(event) {
    if (event.target === this) {
      closeForm();
    }
  });

// Initial display

displayItems();
