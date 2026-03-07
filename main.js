window.onload = {
    
}

function FillTableCardContainer(allTableName) {

}



document.addEventListener("click", function (event) {
    if (event.target.classList.contains("edit-btn")) {
        localStorage.setItem("openTable", event.target.closest("div").querySelector(".table-card-name").innerHTML);
        location.href = "./table.html";
    }
});