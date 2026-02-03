const form = document.getElementById("uploadForm");
const gallery = document.getElementById("gallery");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    await fetch("/upload", { method: "POST", body: data });
    loadFiles();
});

async function loadFiles() {
    gallery.innerHTML = "";
    const res = await fetch("/files");
    const files = await res.json();

    files.forEach(file => {
        const div = document.createElement("div");
        div.innerHTML = `
            <img src="/uploads/${file}">
            <br>
            <a href="/uploads/${file}" download>
                <button>Download</button>
            </a>
            <button onclick="deleteFile('${file}')">Delete</button>
        `;
        gallery.appendChild(div);
    });
}

async function deleteFile(name) {
    await fetch(`/delete/${name}`, { method: "DELETE" });
    loadFiles();
}

loadFiles();
