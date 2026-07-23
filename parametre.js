let utilisateurs = [];


const afficherUtilisateurs = (utilisateurs) => {

    const liste = document.getElementById("liste-utilisateurs");

    liste.innerHTML = "";
    if (utilisateurs.length === 0) {

    const li = document.createElement("li");

    li.textContent = "Aucun utilisateur trouvé.";

    liste.appendChild(li);

    return;



    }

    utilisateurs.forEach(utilisateur => {

        liste.innerHTML +=`
            <div class="carte">

                <h3>${utilisateur.name}</h3>

                <p>📧 ${utilisateur.email}</p>

                <p>📞 ${utilisateur.phone}</p>

                <p>🌍 ${utilisateur.website}</p>

            </div>
        `;

    });

};

const afficherNombre = (utilisateurs) => {

    const nombre = document.getElementById("nombre");

    nombre.textContent =
        `Nombre d'utilisateurs : ${utilisateurs.length}`;

};

const miseAjour =(utilisateurs) =>{
    afficherUtilisateurs(utilisateurs);
    afficherNombre(utilisateurs);
}



const champRecherche = document.getElementById("recherche");

champRecherche.addEventListener("input", () =>{
    console.log(champRecherche.value);

    const utilisateursFiltres = utilisateurs.filter(utilisateur =>
            utilisateur.name.toLowerCase().includes(champRecherche.value.toLowerCase())
    );
    miseAjour(utilisateursFiltres)
});



const boutonAZ = document.getElementById("tri-az");
const boutonZA = document.getElementById("tri-za");
const reunitBou = document.getElementById("reinitialiser")

boutonAZ.addEventListener("click", ()=>{

    utilisateurs.sort((a, b)=>{
        return a.name.localeCompare(b.name);
    });
    miseAjour(utilisateurs);

})

boutonZA.addEventListener("click", ()=>{
    utilisateurs.sort((a, b) => {
        return b.name.localeCompare(a.name);
    })
        miseAjour(utilisateurs);

})

reunitBou.addEventListener("click", () => {
    champRecherche.value = "";
       miseAjour(utilisateurs);


})



const recupererUtilisateurs = async () => {

    try {

        const reponse = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        utilisateurs = await reponse.json();

        
           miseAjour(utilisateurs);

        

    } catch (erreur) {

        console.log(erreur);

    }

};

recupererUtilisateurs();