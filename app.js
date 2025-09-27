// ===== Helper =====
function createListItem(text, list, data = {}) {
  const li = document.createElement("li");
  li.textContent = text;

  const delBtn = document.createElement("button");
  delBtn.textContent = "❌";
  delBtn.className = "btn-delete";
  delBtn.onclick = () => {
    list.removeChild(li);
    updateDashboard();
  };

  li.appendChild(delBtn);
  Object.assign(li.dataset, data);
  list.appendChild(li);
}

// ===== Dashboard =====
function updateDashboard() {
  document.getElementById("cardEmployees").querySelector("span").textContent =
    document.getElementById("empList").children.length;
  document.getElementById("cardDepartments").querySelector("span").textContent =
    document.getElementById("deptList").children.length;
  document.getElementById("cardProjects").querySelector("span").textContent =
    document.getElementById("projList").children.length;
  document.getElementById("cardTasks").querySelector("span").textContent =
    document.getElementById("taskList").children.length;

  let saldo = 0;
  document.querySelectorAll("#finList li").forEach((li) => {
    saldo += parseInt(li.dataset.amount || 0);
  });
  document.getElementById("cardFinance").querySelector("span").textContent =
    saldo.toLocaleString("id-ID");
}

// ===== Navigation =====
document.querySelectorAll(".btn-nav").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.target;
    document.querySelectorAll("main section").forEach((sec) =>
      sec.classList.remove("active")
    );
    document.getElementById(target).classList.add("active");
  });
});

// ===== Employees =====
document.getElementById("empForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = empName.value.trim();
  const pos = empPosition.value.trim();
  if (!name || !pos) return;
  createListItem(`${name} — ${pos}`, empList);
  e.target.reset();
  updateDashboard();
});

// ===== Departments =====
deptForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = deptName.value.trim();
  if (!name) return;
  createListItem(name, deptList);
  e.target.reset();
  updateDashboard();
});

// ===== Projects =====
projForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = projName.value.trim();
  if (!name) return;
  createListItem(name, projList);
  e.target.reset();
  updateDashboard();
});

// ===== Tasks =====
taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = taskName.value.trim();
  const forWho = taskFor.value.trim();
  if (!name || !forWho) return;
  createListItem(`${name} (untuk: ${forWho})`, taskList);
  e.target.reset();
  updateDashboard();
});

// ===== Finance =====
finForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const amount = parseInt(finAmount.value);
  const type = finType.value;
  if (isNaN(amount)) return;
  const adjAmount = type === "income" ? amount : -amount;
  const text = `${type === "income" ? "➕" : "➖"} Rp ${amount.toLocaleString(
    "id-ID"
  )}`;
  createListItem(text, finList, { amount: adjAmount });
  e.target.reset();
  updateDashboard();
});

// ===== Notes =====
noteForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const note = noteInput.value.trim();
  if (!note) return;
  createListItem(note, notesList);
  e.target.reset();
});

// ===== Upload =====
btnUpload.addEventListener("click", () => {
  const file = fileInput.files[0];
  if (!file) return alert("Pilih file dulu!");
  createListItem(file.name, fileList);
  fileInput.value = "";
});

// ===== Reports (Download PDF) =====
downloadReport.addEventListener("click", () => {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.text("📊 Laporan Perusahaan - PREHAT Suite", 20, 20);

  doc.setFontSize(12);
  doc.text(`👥 Karyawan: ${empList.children.length}`, 20, 40);
  doc.text(`🏢 Departemen: ${deptList.children.length}`, 20, 50);
  doc.text(`📂 Proyek: ${projList.children.length}`, 20, 60);
  doc.text(`✅ Tugas: ${taskList.children.length}`, 20, 70);

  let saldo = 0;
  document.querySelectorAll("#finList li").forEach((li) => {
    saldo += parseInt(li.dataset.amount || 0);
  });
  doc.text(`💰 Saldo: Rp ${saldo.toLocaleString("id-ID")}`, 20, 80);

  doc.save("laporan-perusahaan.pdf");
});

// ===== Start =====
updateDashboard();
