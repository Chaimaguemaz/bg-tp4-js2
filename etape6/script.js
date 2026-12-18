"use strict";

// Compteur de lignes et total des points (let, slide 52)
let lignes = 0;
let total_points = 0;

// Tableau d'objets "persons" (tableau d'objets, slides 39-41)
const persons = [
    { nom: "nom-1", prenom: "prenom-1", points: 5 },
    { nom: "nom-2", prenom: "prenom-2", points: 10 },
    { nom: "nom-3", prenom: "prenom-3", points: 15 }
];

// Appel de init() au chargement (script placé à la fin du body, slides 24-28)
init();

// Fonction init (fonctions, slides 46-47)
function init() {
    // Boucle for...of pour parcourir le tableau persons (boucles, slide 45)
    for (const person of persons) {
        doInsert(person.nom, person.prenom, person.points);
    }
}

function doInsert(nom, prenom, points) {
    // Mettre à jour les deux compteurs (opérateurs, slide 42)
    lignes++;
    total_points += points;
    const num = lignes; // const : slide 52

    // Insérer la ligne dans le tableau
    doInsertRowTable(num, nom, prenom, points);

    // Mettre à jour l'espace résumé
    update_summary();
}

function doInsertRowTable(num, nom, prenom, points) {
    // Récupérer le tableau par son id (getElementById, slides 62-65)
    const table = document.getElementById("table_persons");

    // Récupérer le corps du tableau (querySelector, slides 77-79)
    const tbody = table.querySelector("tbody");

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

    // Ajouter les colonnes à la ligne, puis la ligne au tbody (append, slide 99)
    row.append(col1, col2, col3, col4, col5);
    tbody.append(row);
}

// Affiche le contenu du tableau persons dans la console (slide 34)
function consoleTableau() {
    console.log(persons);
}

// Met à jour l'espace résumé
function update_summary() {
    // Récupérer les éléments p1 et p3 (getElementById, slides 62-65)
    const element_lignes = document.getElementById("p1");
    const element_points = document.getElementById("p3");

    // Modifier le contenu avec innerText (slide 92) et template literals (slide 142)
    element_lignes.innerText = `${lignes} ligne(s)`;
    element_points.innerText = `Total point(s)= ${total_points}`;
}

// Appelée par le bouton Ajouter : lit le formulaire et insère les données
function doNewData() {
    // Récupérer les champs de saisie (getElementById, slides 62-65)
    const elt_nom = document.getElementById("form_nom");
    const elt_prenom = document.getElementById("form_prenom");
    const elt_points = document.getElementById("form_points");

    // Lire les valeurs saisies (propriété value, slide 94)
    const nom = elt_nom.value;
    const prenom = elt_prenom.value;
    const points = parseInt(elt_points.value);

    // Saisie contrôlée (conditions, slide 43 ; opérateurs, slide 42)
    if (nom === "" || prenom === "" || Number.isNaN(points)) {
        // alert : méthode de window (BOM, slide 122)
        alert("Formulaire incomplet !");
    } else {
        // Insérer dans le tableau HTML
        doInsert(nom, prenom, points);

        // Insérer aussi dans le tableau persons (méthodes de tableau, slide 39)
        persons.push({ nom: nom, prenom: prenom, points: points });

        // Vider les champs (propriété value, slide 94)
        elt_nom.value = "";
        elt_prenom.value = "";
        elt_points.value = "";
    }
}

// Appelée par le bouton Supprimer : supprime les lignes cochées
function deleteRow() {
    // Etape 1 : si le tableau est vide, alerte et sortie (conditions, slide 43)
    if (lignes === 0) {
        alert("Le tableau est vide !"); // BOM, slide 122
        return;
    }

    // Etape 2 : récupérer le tableau et les checkbox cochées (querySelector/querySelectorAll, slides 77-79)
    const table = document.querySelector("#table_persons");
    const cochees = table.querySelectorAll(".row .col_chkbox input:checked");

    // Etape 3 : aucune checkbox cochée -> message et sortie (conditions, slide 43)
    if (cochees.length === 0) {
        alert("Sélectionnez au moins une ligne !");
        return;
    }

    // Etape 4 : demander confirmation (confirm : méthode de window, BOM, slide 122)
    if (!confirm("Voulez-vous vraiment supprimer les lignes sélectionnées ?")) {
        return;
    }

    // Etape 5 : récupérer toutes les lignes du tableau (querySelectorAll, slides 77-79)
    const rows = table.querySelectorAll(".row");

    // Etape 6 : parcourir les lignes en partant de la fin (boucle for, slide 45)
    // (en partant de la fin, les indices restent corrects après chaque suppression)
    for (let i = rows.length - 1; i >= 0; i--) {
        const checkbox = rows[i].querySelector(".col_chkbox input");

        // Si la checkbox de la ligne est cochée (conditions, slide 43)
        if (checkbox.checked) {
            // Récupérer les points dans la 4e cellule (innerText, slide 92)
            const points = parseInt(rows[i].querySelectorAll("td")[3].innerText);

            total_points -= points; // soustraire des points (opérateurs, slide 42)
            lignes--;               // décrémenter le nombre de lignes

            // Supprimer la ligne du DOM (remove, slide 101)
            rows[i].remove();

            // Supprimer la même entrée dans le tableau persons (méthodes de tableau, slide 39)
            persons.splice(i, 1);
        }
    }

    // Renuméroter la colonne N° pour garder 1, 2, 3... (boucle for, slide 45)
    const restantes = table.querySelectorAll(".row");
    for (let i = 0; i < restantes.length; i++) {
        restantes[i].querySelectorAll("td")[0].innerText = i + 1;
    }

    // Etape 7 : message de succès et mise à jour du résumé
    alert("Suppression effectuée avec succès");
    update_summary();
}

function consoleTableau() {
    console.log(persons);
}

init();