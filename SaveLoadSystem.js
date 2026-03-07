import { savingData } from "./table.js";
export let loadedData = {};
export let isFile;


export async function LoadData(name) {
    try {
        const response = await fetch("/load?name=" + encodeURIComponent(name));
        if (!response.ok) throw new Error("Szerver hiba");

        let data = await response.json();
        data = JSON.parse(data);
        Object.assign(loadedData, data);

        isFile = true;
        console.log("Betöltött adat api.js-ben:", loadedData)   ;
    } catch (error) {
        console.log("Hiba a LoadData-ban:", error);
        isFile = false;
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