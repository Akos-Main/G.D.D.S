const LevelDropDown = document.getElementById("level-dropdown");
const NextBtn = document.getElementById("next-btn");
const TableContainer = document.getElementById("table-container");
const BtnContainer = document.getElementById("btn-container");

let levelName;
let openTable;
let levelList = [];
export let savingData = {};
import { SaveData, LoadData, loadedData, isFile } from "./SaveLoadSystem.js";

window.onload = async function() {
    //localStorage.clear();
    openTable = localStorage.getItem("openTable");
    await LoadData(openTable);

    if (isFile) {
        levelName = loadedData.name;
        TableContainer.innerHTML = loadedData.content;
        BtnContainer.innerHTML = `
                        <button id="save-btn">Save</button>
                        <button id="editall-btn">Edit all</button>
                        <button id="doneall-btn">Done all</button>`;
    } else {
        AddTable();
    }
    /*
    for (let i = 0;i < levelList.length;) {
        let tableName = levelList[i].name;
        LevelDropDown.innerHTML += `<option value="${tableName}">${tableName}</option>`;
        i++;
    }
    for (let i = 0;i < levelList.length;) {
        if (levelList[i].isLast == true) {
            TableTitle.innerText = levelList[i].name;
        }
        i++;
    }*/
}



NextBtn.addEventListener('click', function() {
    OnSubmitNext();
});

document.addEventListener("click", function(event) {

    if (event.target.id === "save-btn") {

        console.log(TableContainer.innerHTML);
        
        savingData = {
            name: localStorage.getItem("openTable"),
            content: TableContainer.innerHTML
        }
        SaveData();

    } else if (event.target.classList.contains("edit-btn")) {

        event.target.style.visibility = "hidden";

        const tr = event.target.closest("tr");
        if (!tr) return;
        let doneBtn = tr.querySelector(".done-btn");
        doneBtn.style.visibility = "visible";

    } else if (event.target.classList.contains("done-btn")) {

        event.target.style.visibility = "hidden";

        const tr = event.target.closest("tr");
        if (!tr) return;
        let editBtn = tr.querySelector(".edit-btn");
        editBtn.style.visibility = "visible";

        if (tr.querySelector(".ifield").value != "") {
            tr.querySelector(".dfield").innerHTML = tr.querySelector(".ifield").value;
            tr.querySelector(".ifield").value = "";
        }

    } else if (event.target.id == "editall-btn") {

        event.target.style.visibility = "hidden";

        const BtnContainer = event.target.closest("div");
        if (!BtnContainer) return;
        let doneallBtn = BtnContainer.querySelector("#doneall-btn");
        doneallBtn.style.visibility = "visible";

        let dataTable = document.getElementById("data-table");

        for (let i = 2;i > 0;) {
            try {
                dataTable.rows[i].querySelector(".done-btn").style.visibility = "visible";
                dataTable.rows[i].querySelector(".edit-btn").style.visibility = "hidden";
                i++;
            } catch (error) {
                console.log(error);
                i = 2;
                break;
            } 
        }

    } else if (event.target.id == "doneall-btn") {

        event.target.style.visibility = "hidden";

        if (!BtnContainer) return;
        let editallBtn = BtnContainer.querySelector("#editall-btn");
        editallBtn.style.visibility = "visible";

        document.querySelector(".edit-btn").style.visibility = "visible";
        document.querySelector(".done-btn").style.visibility = "hidden";

        let dataTable = document.getElementById("data-table");

        for (let i = 2;i > 0;) {
            try {
                if (dataTable.rows[i].querySelector(".ifield").value != "") {
                    dataTable.rows[i].querySelector(".dfield").innerHTML = dataTable.rows[i].querySelector(".ifield").value;
                    dataTable.rows[i].querySelector(".ifield").value = "";
                }
                dataTable.rows[i].querySelector(".done-btn").style.visibility = "hidden";
                dataTable.rows[i].querySelector(".edit-btn").style.visibility = "visible";
                i++;
            } catch (error) {
                i = 2;
                break;
            } 
        }

    } else if (event.target.classList.contains("delete-btn")) {

        const tr = event.target.closest("tr");
        if (!tr) return;
        let dfield = tr.querySelector(".dfield");
        dfield.innerHTML = "";

    }
});



function OnSubmitNext() {
    let currentOption = LevelDropDown.value;

    if (currentOption == "Add new level...") {
        AddTable();
    } else {
        levelName = currentOption;
        for (let i = 0;i < levelList.length;) {
            if (currentOption == levelList[i].name) {
                console.log(levelList[i].name);
                levelList[i].isLast = true;
                location.reload();
                break;
            }
            i++;
        }
    }
}

export function AddTable() {

    console.log(TableContainer);

    TableContainer.innerHTML = `<table id="data-table">
                        <tr>
                            <td colspan="6" id="table-title">${localStorage.getItem("openTable")}</td>
                        </tr>
                        <tr>
                            <td class="table-undertitle">Properties</td>
                            <td class="table-undertitle">Parameters</td>
                            <td colspan="3" class="table-undertitle">Edit</td>
                        </tr>
                        <tr>
                            <td class="row-title">Date of start</td>
                            <td class="dfield"></td>
                            <td class="ifield-td"><input class="ifield" type="text"></td>
                            <td class="" style="border-bottom: 2px solid black;"><button class="edit-btn">Edit</button><button class="done-btn">Done</button></td>
                            <td class="" style="border-bottom: 2px solid black;"><button class="delete-btn">Delete</button></td>
                        </tr>
                        <tr>
                            <td class="row-title">Date of finish</td>
                            <td class="dfield"></td>
                            <td class="ifield-td"><input class="ifield" type="text"></td>
                            <td class="" style="border-bottom: 2px solid black;"><button class="edit-btn">Edit</button><button class="done-btn">Done</button></td>
                            <td class="" style="border-bottom: 2px solid black;"><button class="delete-btn">Delete</button></td>
                        </tr>
                        <tr>
                            <td class="row-title">Number of attempts</td>
                            <td class="dfield"></td>
                            <td class="ifield-td"><input class="ifield" type="text"></td>
                            <td class="" style="border-bottom: 2px solid black;"><button class="edit-btn">Edit</button><button class="done-btn">Done</button></td>
                            <td class="" style="border-bottom: 2px solid black;"><button class="delete-btn">Delete</button></td>
                        </tr>
                        <tr>
                            <td class="row-title"></td>
                            <td class="dfield"></td>
                            <td class="ifield-td"><input class="ifield" type="text"></td>
                            <td class="" style="border-bottom: 2px solid black;"><button class="edit-btn" >Edit</button><button class="done-btn">Done</button></td>
                            <td class="" style="border-bottom: 2px solid black;"><button class="delete-btn">Delete</button></td>
                        </tr>
                    </table>`;

    BtnContainer.innerHTML = `
                    <button id="save-btn">Save</button>
                    <button id="editall-btn">Edit all</button>
                    <button id="doneall-btn">Done all</button>`;
}


/*
function SaveData(name, isLast) {
    levelList.push({
                    name: name,
                    isLast: isLast,
                    });
    
    let i;
    for (i = 0;i < levelList.length;) {
        if (levelList[i].name != levelName) {
            levelList[i].isLast = false;
            i++;
        } else {
            i++;
        }
    }

    lvlNames = [];
    for (let i = 0;i < levelList.length;) {
        lvlNames.push(levelList[i].name);
        i++;
    }

    console.log(levelList);
    
    localStorage.setItem("lvlNames", lvlNames);
    localStorage.setItem(this.name, JSON.stringify(levelList[i]));
}

function LoadData() {
    lvlNames = JSON.parse(localStorage.getItem("lvlNames"))

    try {
        for (let i = 0;i < lvlNames.length;) {
            levelList.push(JSON.parse(localStorage.getItem(lvlNames[i])));
            i++
        }
    } catch (error) {

    }
    //levelList = JSON.parse(localStorage.getItem("levels")) != null ? JSON.parse(localStorage.getItem("levels")) : [];
}
*/