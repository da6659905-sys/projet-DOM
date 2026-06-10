const form = document.getElementById('noteform')
const tableau = document.getElementById('montableau')

form.addEventListener('submit' , (e) => {
    e.preventDefault()

    const matiere = document.getElementById('matiere').value
    const devoir =parseFloat ( document.getElementById('devoir').value) 
    const examen =parseFloat ( document.getElementById('examen').value) 



    //calcul de la note final
    const notefinal = (devoir * 0.4) + (examen * 0.6)

    //reccupération de l'application
    let appreciation =''
    if (notefinal >= 18) { appréciation = 'très bien'
    }
    else if (notefinal >= 14){
        appreciation = 'bien'
    }
    else if (notefinal >=10) {
       appréciation = 'passible' 
    }
else if ( notefinal >= 6){
    appreciation = 'faible'
}
else {
    appreciation = 'insufficent'
}

//ajouter dans le tableau
const ligne = document.createElement('tr')
ligne.innerHTML = `
<td>${matiere}</td>
<td>${devoir}</td>
<td>${examen}</td>
<td>${notefinal}</td>
<td>${appreciation}</td>


`;
tableau.appendChild(ligne)




})