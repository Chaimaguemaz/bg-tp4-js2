"use strict";

// Fonction appelée par le bouton (fonctions, slides 46-47)
function doInsertRowTable(num, nom, prenom, points) {
    // Récupérer le tableau par son id (getElementById, slides 62-65)
    const table = document.getElementById("persons_table"); // const : slide 52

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

    // Dernière colonne : un input de type checkbox (createElement + setAttribute)
    const checkbox = document.createElement("input");
    checkbox.setAttribute("type", "checkbox"); // slide 108
    col5.append(checkbox);                     // append : slide 99

    // Affecter les classes CSS (setAttribute, slide 108)
    col1.setAttribute("class", "col_number");
    col2.setAttribute("class", "col_text");
    col3.setAttribute("class", "col_text");
    col4.setAttribute("class", "col_number");
    col5.setAttribute("class", "col_chkbox");

    // Ajouter les colonnes à la ligne (append, slide 99)
    row.append(col1, col2, col3, col4, col5);

    // Ajouter la ligne au tableau (append, slide 99)
    table.append(row);
}