const ext = typeof browser !== "undefined" ? browser : chrome;

const keyEl = document.getElementById("key");
const statusEl = document.getElementById("status");
const saveBtn = document.getElementById("save");

function setStatus(text, cls) {
  statusEl.className = cls || "";
  statusEl.textContent = text;
}

ext.storage.sync.get(["vtApiKey"]).then(({ vtApiKey }) => {
  if (vtApiKey) {
    keyEl.value = vtApiKey;
    setStatus("Ключ уже сохранён.", "ok");
  }
});

saveBtn.addEventListener("click", async () => {
  const k = keyEl.value.trim();
  if (!k) {
    setStatus("Введите ключ.", "warn");
    return;
  }
  await ext.storage.sync.set({ vtApiKey: k });
  setStatus("Сохранено ✅", "ok");
});
