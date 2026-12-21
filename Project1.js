const room = document.body.dataset.room || "main";
const KEY = room === "main" ? "myJournalEntries" : "journal-" + room;
const form = document.getElementById("form");
const note = document.getElementById("note");
const list = document.getElementById("entries");
const empty = document.getElementById("empty");

// Load saved entries from the browser
function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; }
  catch { return []; }
}

// Save entries to the browser
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(entries)); }
  catch { alert("Your browser couldn't save this. Copy your text to keep it safe."); }
}

let entries = load();

// Draw all entries on the page
function render() {
  list.innerHTML = "";
  empty.hidden = entries.length > 0;

  entries.forEach(entry => {
    const article = document.createElement("article");

    const date = document.createElement("time");
    date.textContent = new Date(entry.date).toLocaleString();

    const text = document.createElement("p");
    text.textContent = entry.body;
    text.style.whiteSpace = "pre-wrap"; // keeps your line breaks

    const del = document.createElement("button");
    del.className = "delete";
    del.textContent = "Delete";
    del.onclick = () => {
      if (confirm("Delete this entry?")) {
        entries = entries.filter(e => e.id !== entry.id);
        save();
        render();
      }
    };

    article.append(date, text, del);
    list.append(article);
  });
}

form.addEventListener("submit", event => {
  event.preventDefault(); // don't reload the page
  const body = note.value.trim();
  if (!body) return;

  // unshift puts the newest entry at the top
  entries.unshift({ id: Date.now(), body, date: new Date().toISOString() });
  save();
  render();
  form.reset();
});

render();