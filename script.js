// Load saved entries from localStorage (or start empty)
let entries = JSON.parse(localStorage.getItem("moodEntries")) || [];

// Function to save a new mood
function saveMood() {
  const mood = document.getElementById("mood").value;
  const note = document.getElementById("entry").value;

  if (!note.trim()) {
    alert("Please write something about your mood.");
    return;
  }

  const newEntry = {
    mood,
    note,
    time: new Date().toLocaleString()
  };

  // Add new entry to array
  entries.push(newEntry);

  // Save back to localStorage
  localStorage.setItem("moodEntries", JSON.stringify(entries));

  // Clear the textarea
  document.getElementById("entry").value = "";

  // Refresh entries list
  renderEntries();

  // Show a motivational quote
  showQuote();
}

// Function to show entries on the page
function renderEntries() {
  const container = document.getElementById("entries");
  container.innerHTML = "<h2 class='text-xl font-bold text-purple-800 mb-4'>Your Entries</h2>";

  if (entries.length === 0) {
    container.innerHTML += "<p class='text-gray-600'>No entries yet. Start journaling 🌸</p>";
    return;
  }

  entries.slice().reverse().forEach(entry => {
    container.innerHTML += `
      <div class="bg-white shadow rounded-lg p-4 mb-3">
        <p class="font-semibold text-purple-700">${entry.mood} • <span class="text-sm text-gray-500">${entry.time}</span></p>
        <p class="text-gray-700 mt-1">${entry.note}</p>
      </div>
    `;
  });
}
// Clear all entries
function clearEntries() {
  if (confirm("Are you sure you want to delete all your journal entries?")) {
    entries = [];
    localStorage.removeItem("moodEntries"); // clear from localStorage
    renderEntries(); // refresh list
  }
}

// Function to show a random motivational quote
function showQuote() {
  const quotes = [
    "Keep going, you’re doing great! 💪",
    "Every day is a new wave 🌊",
    "Breathe in calm, breathe out stress 😌",
    "Your feelings are valid ❤️",
    "Small steps matter 🚶‍♀️"
  ];

  const random = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").innerText = quotes[random];
}

// Show existing entries + a quote when page loads
renderEntries();
showQuote();
