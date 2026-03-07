const tableCardContainer = document.getElementById("tablecard-container");


window.onload = {
    
}

function FillTableCardContainer(allTableName) {

    fetch("/giveallfilesname");

    try {
        for (let i = 0;i > -1;) {
            tableCardContainer.innerHTML += `<div class="table-card">
                                                <span class="table-card-name">${allTableName[i]}</span>
                                                <button class="delete-btn">Delete</button>
                                                <button class="edit-btn">Edit</button>
                                            </div>`;
            i++;
        }
    } catch (error) {
        return;
    }
}



document.addEventListener("click", function (event) {
    if (event.target.classList.contains("edit-btn")) {
        localStorage.setItem("openTable", event.target.closest("div").querySelector(".table-card-name").innerHTML);
        location.href = "./table.html";
    }
});