const TableContainer = document.getElementById("table-container");
const BtnContainer = document.getElementById("btn-container");
const TitleContainer = document.getElementById("title-div");

let openTable;
let levelName;
export let savingData = {};
import { SaveData, LoadData, loadedData, isFile } from "./SaveLoadSystem.js";

window.onload = async function() {
    //localStorage.clear();
    openTable = localStorage.getItem("openTable");
    await LoadData(openTable);

    if (isFile) {
        levelName = loadedData.name;
        TitleContainer.innerHTML = `<h1 id="title-text">${localStorage.getItem("openTable")}</h1>`;
        TableContainer.innerHTML = loadedData.content;
        BtnContainer.innerHTML = `
                        <button id="save-btn">Save</button>
                        <button id="editall-btn">Edit all</button>
                        <button id="doneall-btn">Done all</button>`;
    } else {
        AddTable();
    }
}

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

        for (let i = 1;i > 0;) {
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

export function AddTable() {

    console.log(TableContainer);
    TitleContainer.innerHTML = `<h1 id="title-text">${localStorage.getItem("openTable")}</h1>`;

    TableContainer.innerHTML = `<table id="data-table">
                        <tr>
                            <td class="table-undertitle">Properties</td>
                            <td class="table-undertitle">Parameters</td>
                            <td colspan="3" class="table-undertitle">Edit</td>
                        </tr>
                        <tr>
                            <td class="row-title">Start</td>
                            <td class="dfield"></td>
                            <td class="ifield-td"><input class="ifield" type="text"></td>
                            <td class="edit-done-colunm" style="border-bottom: 2px solid black;"><button class="edit-btn">Edit</button><button class="done-btn">Done</button></td>
                            <td class="delete-column" style="border-bottom: 2px solid black;"><button class="delete-btn">Delete</button></td>
                        </tr>
                        <tr>
                            <td class="row-title">Finish</td>
                            <td class="dfield"></td>
                            <td class="ifield-td"><input class="ifield" type="text"></td>
                            <td class="edit-done-colunm" style="border-bottom: 2px solid black;"><button class="edit-btn">Edit</button><button class="done-btn">Done</button></td>
                            <td class="delete-column" style="border-bottom: 2px solid black;"><button class="delete-btn">Delete</button></td>
                        </tr>
                        <tr>
                            <td class="row-title">Att</td>
                            <td class="dfield"></td>
                            <td class="ifield-td"><input class="ifield" type="text"></td>
                            <td class="edit-done-colunm" style="border-bottom: 2px solid black;"><button class="edit-btn">Edit</button><button class="done-btn">Done</button></td>
                            <td class="delete-column" style="border-bottom: 2px solid black;"><button class="delete-btn">Delete</button></td>
                        </tr>
                        <tr>
                            <td class="row-title">Practice att</td>
                            <td class="dfield"></td>
                            <td class="ifield-td"><input class="ifield" type="text"></td>
                            <td class="edit-done-colunm" style="border-bottom: 2px solid black;"><button class="edit-btn" >Edit</button><button class="done-btn">Done</button></td>
                            <td class="delete-column" style="border-bottom: 2px solid black;"><button class="delete-btn">Delete</button></td>
                        </tr>
                        <tr>
                            <td class="row-title">Grinding time</td>
                            <td class="dfield"></td>
                            <td class="ifield-td"><input class="ifield" type="text"></td>
                            <td class="edit-done-colunm" style="border-bottom: 2px solid black;"><button class="edit-btn" >Edit</button><button class="done-btn">Done</button></td>
                            <td class="delete-column" style="border-bottom: 2px solid black;"><button class="delete-btn">Delete</button></td>
                        </tr>
                        <tr>
                            <td class="row-title">Duration</td>
                            <td class="dfield"></td>
                            <td class="ifield-td"><input class="ifield" type="text"></td>
                            <td class="edit-done-colunm" style="border-bottom: 2px solid black;"><button class="edit-btn" >Edit</button><button class="done-btn">Done</button></td>
                            <td class="delete-column" style="border-bottom: 2px solid black;"><button class="delete-btn">Delete</button></td>
                        </tr>
                        <tr>
                            <td class="row-title">Difficulty</td>
                            <td class="dfield"></td>
                            <td class="ifield-td"><input class="ifield" type="text"></td>
                            <td class="edit-done-colunm" style="border-bottom: 2px solid black;"><button class="edit-btn" >Edit</button><button class="done-btn">Done</button></td>
                            <td class="delete-column" style="border-bottom: 2px solid black;"><button class="delete-btn">Delete</button></td>
                        </tr>
                        <tr>
                            <td class="row-title">Last fluke</td>
                            <td class="dfield"></td>
                            <td class="ifield-td"><input class="ifield" type="text"></td>
                            <td class="edit-done-colunm" style="border-bottom: 2px solid black;"><button class="edit-btn" >Edit</button><button class="done-btn">Done</button></td>
                            <td class="delete-column" style="border-bottom: 2px solid black;"><button class="delete-btn">Delete</button></td>
                        </tr>
                        <tr>
                            <td class="row-title">Completed</td>
                            <td class="dfield"></td>
                            <td class="ifield-td"><input class="ifield" type="text"></td>
                            <td class="edit-done-colunm" style="border-bottom: 2px solid black;"><button class="edit-btn" >Edit</button><button class="done-btn">Done</button></td>
                            <td class="delete-column" style="border-bottom: 2px solid black;"><button class="delete-btn">Delete</button></td>
                        </tr>
                        <tr>
                            <td class="row-title">GDDL</td>
                            <td class="dfield"></td>
                            <td class="ifield-td"><input class="ifield" type="text"></td>
                            <td class="edit-done-colunm" style="border-bottom: 2px solid black;"><button class="edit-btn" >Edit</button><button class="done-btn">Done</button></td>
                            <td class="delete-column" style="border-bottom: 2px solid black;"><button class="delete-btn">Delete</button></td>
                        </tr>
                        <tr>
                            <td class="row-title">#th demon</td>
                            <td class="dfield"></td>
                            <td class="ifield-td"><input class="ifield" type="text"></td>
                            <td class="edit-done-colunm" style="border-bottom: 2px solid black;"><button class="edit-btn" >Edit</button><button class="done-btn">Done</button></td>
                            <td class="delete-column" style="border-bottom: 2px solid black;"><button class="delete-btn">Delete</button></td>
                        </tr>
                        <tr>
                            <td class="row-title">Percent to reach 50%</td>
                            <td class="dfield"></td>
                            <td class="ifield-td"><input class="ifield" type="text"></td>
                            <td class="edit-done-colunm" style="border-bottom: 2px solid black;"><button class="edit-btn" >Edit</button><button class="done-btn">Done</button></td>
                            <td class="delete-column" style="border-bottom: 2px solid black;"><button class="delete-btn">Delete</button></td>
                        </tr>
                        <tr>
                            <td class="row-title">Average complete</td>
                            <td class="dfield"></td>
                            <td class="ifield-td"><input class="ifield" type="text"></td>
                            <td class="edit-done-colunm" style="border-bottom: 2px solid black;"><button class="edit-btn" >Edit</button><button class="done-btn">Done</button></td>
                            <td class="delete-column" style="border-bottom: 2px solid black;"><button class="delete-btn">Delete</button></td>
                        </tr>
                        <tr>
                            <td class="row-title">Biggest chokepoint</td>
                            <td class="dfield"></td>
                            <td class="ifield-td"><input class="ifield" type="text"></td>
                            <td class="edit-done-colunm" style="border-bottom: 2px solid black;"><button class="edit-btn" >Edit</button><button class="done-btn">Done</button></td>
                            <td class="delete-column" style="border-bottom: 2px solid black;"><button class="delete-btn">Delete</button></td>
                        </tr>
                        <tr>
                            <td class="row-title">Skill issue</td>
                            <td class="dfield"></td>
                            <td class="ifield-td"><input class="ifield" type="text"></td>
                            <td class="edit-done-colunm" style="border-bottom: 2px solid black;"><button class="edit-btn" >Edit</button><button class="done-btn">Done</button></td>
                            <td class="delete-column" style="border-bottom: 2px solid black;"><button class="delete-btn">Delete</button></td>
                        </tr>
                    </table>`;

    BtnContainer.innerHTML = `
                    <button id="save-btn">Save</button>
                    <button id="editall-btn">Edit all</button>
                    <button id="doneall-btn">Done all</button>`;
}