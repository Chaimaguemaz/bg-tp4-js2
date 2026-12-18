"use strict";

// Compteur du nombre de lignes insérées (let, slide 52)
let lignes = 0;

// Tableau d'objets "persons" (tableau d'objets, slides 39-41)
const persons = [
    { nom: "nom-1", prenom: "prenom-1", points: 5 },
    { nom: "nom-2", prenom: "prenom-2", points: 10 },
    { nom: "nom-3", prenom: "prenom-3", points: 15 }
];

// Appel de init() au chargement de la page (script placé à la fin du body, slides 24-28)
init();

// Fonction init (fonctions, slides 46-47)
function init() {
    // Boucle for...of pour parcourir le tableau persons (boucles, slide 45)
    for (const person of persons) {
        // Appeler doInsert avec les données de l'objet courant
        doInsert(person.nom, person.prenom, person.points);
    }
}

// Fonction doInsert (fonctions, slides 46-47)
function doInsert(nom, prenom, points) {
    // Incrémenter le compteur de lignes (opérateurs, slide 42)
    lignes++;
    const num = lignes; // const : slide 52

    // Appeler la fonction qui insère la ligne dans le tableau
    doInsertRowTable(num, nom, prenom, points);
}

function doInsertRowTable(num, nom, prenom, points) {
    // Récupérer le tableau par son id (getElementById, slides 62-65)
    const table = document.getElementById("persons_table");

    // Créer une ligne tr (createElement, slides 103-106)
    const row = document.createElement("tr");

    // Donner la classe "row" à la ligne (setAttribute, slide 108)
    row.setAttribute("class", "row");

    // Créer les 5 colonnes td (createElement, slides 103-106)
    const col1 = document.createElement("td");
    const col2 = document.createElement("td");
    const col3 = document.createElement("td");
    const col4 = document.createElement("td");
    const col5 = document.createElement("td");

    // Remplir le contenu des colonnes (innerText, slide 92)
    col1.innerText = num;
    col2.innerText = nom;
    col3.innerText = prenom;
    col4.innerText = points;

    // Dernière colonne : un input de type checkbox
    const checkbox = document.createElement("input");
    checkbox.setAttribute("type", "checkbox"); // slide 108
    col5.append(checkbox);                     // append : slide 99

    // Affecter les classes CSS (setAttribute, slide 108)
    col1.setAttribute("class", "col_number");
    col2.setAttribute("class", "col_text");
    col3.setAttribute("class", "col_text");
    col4.setAttribute("class", "col_number");
    col5.setAttribute("class", "col_chkbox");

    // Ajouter les colonnes à la ligne, puis la ligne au tableau (append, slide 99)
    row.append(col1, col2, col3, col4, col5);
    table.append(row);
}

// Affiche le contenu du tableau persons dans la console (slide 34)
function consoleTableau() {
    console.log(persons);
}