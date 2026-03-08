const tableCardContainer = document.getElementById("tablecard-container");


let allFileNames = [];


window.onload = async function() {
    await SendFileNamesFetch();
    FillTableCardContainer()
}

async function SendFileNamesFetch() {

    try {
        const response = await fetch("/giveallfilenames");
        if (!response.ok) throw new Error("Szerver hiba");

        let data = await response.json();
        for (let i = 0;i < data.length;) {
            let splited = data[i].split(".");
            data[i] = splited[0];
            i++;
        }
        Object.assign(allFileNames, data);
    } catch (error) {
        console.log(error);
        return;
    }
}

function FillTableCardContainer() {
        for (let i = 0;i < allFileNames.length;) {
            tableCardContainer.innerHTML += `<div class="table-card">
                                                <span class="table-card-name">${allFileNames[i]}</span>
                                                <button class="delete-btn">Delete</button>
                                                <button class="edit-btn">Open</button>
                                            </div>`;
            i++;
        }
}



document.addEventListener("click", function(event) {
    if (event.target.classList.contains("edit-btn")) {
        localStorage.setItem("openTable", event.target.closest("div").querySelector(".table-card-name").innerHTML);
        location.href = "./table.html";
    } else if (event.target.classList.contains("delete-btn")) {
        const div = event.target.closest("div");
        const tableName = div.querySelector(".table-card-name").innerHTML;

        console.log(tableName, div);

        DeleteFile(tableName, div);
    } else if (event.target.id == "add-btn") {
        const nameInput = document.getElementById("name-input");
        if (nameInput.value != "") {
            tableCardContainer.innerHTML += `<div class="table-card">
                                                <span class="table-card-name">${nameInput.value}</span>
                                                <button class="delete-btn">Delete</button>
                                                <button class="edit-btn">Open</button>
                                            </div>`;
            nameInput.value = "";
        }
    }
});

window.addEventListener("keypress", function(event) {
    if (event.key == "Enter") {
        const nameInput = document.getElementById("name-input");
        if (nameInput.value != "") {
            tableCardContainer.innerHTML += `<div class="table-card">
                                                <span class="table-card-name">${nameInput.value}</span>
                                                <button class="delete-btn">Delete</button>
                                                <button class="edit-btn">Open</button>
                                            </div>`;
            nameInput.value = "";
        }
    }
});

function DeleteFile(name, obj) {

    fetch("/delete?name=" + encodeURIComponent(name), {
        method: "DELETE",
    });

    obj.remove();

}