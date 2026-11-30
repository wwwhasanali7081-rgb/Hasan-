app.js
const noteInput = document.getElementById("noteInput");
const saveBtn = document.getElementById("saveBtn");
const itemsList = document.getElementById("itemsList");
const searchInput = document.getElementById("searchInput");

const STORAGE_KEY = "sobkichu_items_v1";

function getItems() {
      try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
      } catch {
            return [];
      }
}

function saveItems(items) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function render(filterText = "") {
      const q = filterText.trim().toLowerCase();
        const items = getItems().filter((item) => item.toLowerCase().includes(q));
          itemsList.innerHTML = "";
            items.forEach((text) => {
                    const li = document.createElement("li");
                        li.textContent = text;
                            itemsList.appendChild(li);
});
}

saveBtn.addEventListener("click", () => {
      const val = noteInput.value.trim();
        if (!val) return;
          const items = getItems();
            items.unshift(val);
              saveItems(items);
                noteInput.value = "";
                  render(searchInput.value);
                  });

                  searchInput.addEventListener("input", (e) => {
                      render(e.target.value);
                      });

                      render();
      }
}