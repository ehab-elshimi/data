const API = "http://localhost:3000/barbers";

const form = document.getElementById("form");
const tableBody = document.getElementById("tableBody");

loadData();

// =======================
// READ
// =======================
async function loadData() {
    const res = await fetch(API);
    const data = await res.json();

    tableBody.innerHTML = "";

    data.forEach(item => {
        tableBody.innerHTML += `
        <tr>
            <td>${item.name}</td>
            <td>${item.type}</td>
            <td>${item.phone1}</td>
            <td>${item.address}</td>

            <td>
                <button class="btn btn-warning btn-sm" onclick="editItem(${item.id})">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteItem(${item.id})">Delete</button>
            </td>
        </tr>
        `;
    });
}

// =======================
// CREATE + UPDATE
// =======================
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = document.getElementById("barberId").value;

    const obj = {
        name: document.getElementById("name").value,
        type: document.getElementById("type").value,
        phone1: document.getElementById("phone1").value,
        phone2: document.getElementById("phone2").value,
        address: document.getElementById("address").value,
        map: document.getElementById("map").value,
        desc: document.getElementById("desc").value,
        notes: document.getElementById("notes").value
    };

    if (id) {
        await fetch(`${API}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: Number(id), ...obj })
        });
    } else {
        await fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(obj)
        });
    }

    form.reset();
    document.getElementById("barberId").value = "";

    loadData();
});

// =======================
// DELETE (FIXED)
// =======================
async function deleteItem(id) {

    if (!confirm("Are you sure?")) return;

    await fetch(`${API}/${Number(id)}`, {
        method: "DELETE"
    });

    loadData();
}

// =======================
// EDIT (FIXED)
// =======================
async function editItem(id) {

    const res = await fetch(`${API}/${Number(id)}`);
    const item = await res.json();

    document.getElementById("barberId").value = item.id;
    document.getElementById("name").value = item.name;
    document.getElementById("type").value = item.type;
    document.getElementById("phone1").value = item.phone1;
    document.getElementById("phone2").value = item.phone2;
    document.getElementById("address").value = item.address;
    document.getElementById("map").value = item.map;
    document.getElementById("desc").value = item.desc;
    document.getElementById("notes").value = item.notes;
}
async function downloadJSON() {

    const res = await fetch(API);
    const data = await res.json();

    const blob = new Blob(
        [JSON.stringify(data, null, 2)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;

    // اسم الملف
    a.download = `barbers-backup-${new Date().toISOString().slice(0,10)}.json`;

    document.body.appendChild(a);
    a.click();
    a.remove();

    URL.revokeObjectURL(url);
}