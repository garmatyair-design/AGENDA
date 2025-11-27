let tasks = [];

document.getElementById("addBtn").addEventListener("click", () => {
    const task = document.getElementById("task").value.trim();
    const project = document.getElementById("project").value.trim();
    const status = document.getElementById("status").value;

    if (!task) return;

    tasks.push({ task, project, status });
    renderTable();
    updateStats();

    document.getElementById("task").value = "";
    document.getElementById("project").value = "";
});

function renderTable() {
    const table = document.getElementById("taskTable");
    table.innerHTML = "";

    tasks.forEach((t, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${t.task}</td>
            <td>${t.project}</td>
            <td>
                <select onchange="updateStatus(${index}, this.value)">
                    <option ${t.status === "Pendiente" ? "selected" : ""}>Pendiente</option>
                    <option ${t.status === "En Progreso" ? "selected" : ""}>En Progreso</option>
                    <option ${t.status === "Completada" ? "selected" : ""}>Completada</option>
                </select>
            </td>
        `;

        table.appendChild(row);
    });
}

function updateStatus(index, value) {
    tasks[index].status = value;
    updateStats();
}

function updateStats() {
    const total = tasks.length;
    const done = tasks.filter(t => t.status === "Completada").length;
    const progress = total === 0 ? 0 : Math.round((done / total) * 100);

    document.getElementById("total").textContent = total;
    document.getElementById("done").textContent = done;
    document.getElementById("progress").textContent = progress + "%";
}

document.getElementById("exportBtn").addEventListener("click", () => {
    const csv = [["Actividad", "Proyecto", "Estatus"], ...tasks.map(t => [t.task, t.project, t.status])];

    let content = csv.map(e => e.join(",")).join("\n");
    let blob = new Blob([content], { type: "text/csv" });

    let link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "CRM_Tareas.csv";
    link.click();
});
