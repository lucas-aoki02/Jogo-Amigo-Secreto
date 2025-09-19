let friends = [];


function adicionarAmigo() {
  let input = document.getElementById("amigo");
  let nome = input.value.trim();

  if (nome === "") {
    alert("Please, Insert a name:");
    input.focus();
    return;
  }

  friends.push(nome);
  input.value = ""; 
  input.focus();      
  atualizarLista(); 
}


function sortearAmigo() {
  if (friends.length === 0) {
    alert("The list is empty. Please, Add names in the requested field.");
    return;
  }

  let randomIndice = Math.floor(Math.random() * friends.length);
  let escolhido = friends[randomIndice];

  document.getElementById("resultado").innerHTML =
    "The Sorted Secret Friend is: <b>" + escolhido + "</b>";
}

function atualizarLista() {
  let lista = document.getElementById("listaAmigos");
  lista.innerHTML = ""; 

  for (let i = 0; i < friends.length; i++) {
    let item = document.createElement("li");
    item.textContent = friends[i];
    lista.appendChild(item);
  }
}












