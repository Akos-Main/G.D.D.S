import { savingData, AddTable } from "./table.js";
export let loadedData = {};


export async function LoadData(name) {
    try {
        const response = await fetch("/load?name=" + encodeURIComponent(name));
        if (!response.ok) throw new Error("Szerver hiba");

        let data = await response.json();
        data = JSON.parse(data);
        Object.assign(loadedData, data);

        console.log("Betöltött adat api.js-ben:", loadedData);
    } catch (error) {
        console.log("Hiba a LoadData-ban:", error);
        AddTable();
        return;
    }
}


export function SaveData() {
    console.log(savingData);
    fetch("/save", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(savingData)
    })
    .then(res => res.json())
    .then(data => console.log(data));
}