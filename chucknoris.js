


document.querySelector('#btinformacao').addEventListener('click',getChuckNorris,)


async function getChuckNorris(){
 const res = await fetch('https://randomuser.me/api/')
const dados = await res.json();

const memeChuck = document.querySelector('#meme')


memeChuck.innerHTML = 
`
<img src=${dados.results[0].picture.medium}></img>
<li>Nome: ${dados.results[0].name.first}</li>
<li>Idade: ${dados.results[0].registered.age}</li>
<li>País: ${dados.results[0].location.country}</li>
<li>Telefone: ${dados.results[0].phone}</li>
<li>Email: ${dados.results[0].email}</li>
<li>Endereço: ${dados.results[0].location.street.name}, ${dados.results[0].location.street.number}</li>
`
}


function addSuggestion() {
    const suggestionInput = document.getElementById("suggestionInput");
    const suggestionsList = document.getElementById("suggestionsList");
    const suggestion = suggestionInput.value.trim();

    if (suggestion !== "") {
        const li = document.createElement("li");
        li.innerText = suggestion;
        suggestionsList.appendChild(li);
        suggestionInput.value = "";
    }
}

function clearSuggestions() {
    const suggestionsList = document.getElementById("suggestionsList");
    suggestionsList.innerHTML = "";
}
    