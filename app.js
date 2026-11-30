const noteInput = document.getElementById("noteInput");
const saveBtn = document.getElementById("saveBtn");
const itemsList = document.getElementById("itemsList");
const searchInput = document.getElementById("searchInput");

const STORAGE_KEY = "sobkichu_items_v1";

function getItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Error reading storage:", error);
    return [];
  }
}

function saveItems(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error("Error saving storage:", error);
  }
}

function addItem() {
  if (!noteInput) return;
  const text = noteInput.value.trim();
  if (!text) return;

  const items = getItems();
  const newItem = {
    id: Date.now().toString(),
    text: text,
    createdAt: new Date().toISOString()
  };

  items.unshift(newItem);
  saveItems(items);
  noteInput.value = "";
  renderItems(searchInput ? searchInput.value : "");
}

function deleteItem(id) {
  const items = getItems().filter((item) => item.id !== id);
  saveItems(items);
  renderItems(searchInput ? searchInput.value : "");
}

function renderItems(filterText = "") {
  if (!itemsList) return;

  const query = filterText.trim().toLowerCase();
  const items = getItems();
  const filtered = query
    ? items.filter((item) => item.text.toLowerCase().includes(query))
    : items;

  itemsList.innerHTML = "";

  if (filtered.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "empty-state";
    emptyLi.textContent = query
      ? "কোনো ফলাফল পাওয়া যায়নি।"
      : "এখনো কোনো তথ্য যুক্ত করা হয়নি।";
    itemsList.appendChild(emptyLi);
    return;
  }

  filtered.forEach((item) => {
    const li = document.createElement("li");
    li.className = "item-row";

    const span = document.createElement("span");
    span.className = "item-text";
    span.textContent = item.text;

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "delete-btn";
    delBtn.textContent = "মুছুন";
    delBtn.setAttribute("aria-label", "মুছে ফেলুন");
    delBtn.addEventListener("click", () => deleteItem(item.id));

    li.appendChild(span);
    li.appendChild(delBtn);
    itemsList.appendChild(li);
  });
}

if (saveBtn) {
  saveBtn.addEventListener("click", addItem);
}

if (noteInput) {
  noteInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      addItem();
    }
  });
}

if (searchInput) {
  searchInput.addEventListener("input", (event) => {
    renderItems(event.target.value);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderItems();
});
