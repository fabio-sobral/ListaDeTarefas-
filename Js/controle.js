let contador = 0;
let input = document.getElementById('inputTarefa');
let btnAdd = document.getElementById('btn-add');
let main = document.getElementById('areaLista');

function addTarefa() {
    let valorInput = input.value;

    if ((valorInput!=="") && (valorInput !==null) && (valorInput !==undefined)) {
        ++contador;
     
        let novoItem = `<div id="${contador}" class="item">
        <div onclick="marcarTarefa(${contador})" class="itemIcone">
           <i id="icone_${contador}" class="fa-regular fa-circle"></i>
         </div>
     <div onclick="marcarTarefa(${contador})" class="itemNome">
            ${valorInput}
        </div>
        <div class="itemBotao">
            <button onclick="deletar(${contador})" class="Delete"> <i class="fa-solid fa-x"></i>Deletar</button>
        </div>
      </div>`;

      main.innerHTML += novoItem; //add novo item ao main
      input.value = "";           //zerar campinho
      input.focus();              //focar após add
    }
}
function deletar(id){
    var tarefa = document.getElementById(id);
    tarefa.remove();
}
function marcarTarefa(id) {
    var item = document.getElementById(id);
    var classe = item.getAttribute('class');

    if (classe == "item") {
        item.classList.add('clicado');

        var icone = document.getElementById('icone_' + id);

        icone.classList.remove('fa-regular');
        icone.classList.remove('fa-circle');

        icone.classList.add('fa-solid');
        icone.classList.add('fa-circle-check');

        item.parentNode.appendChild(item);

    } else {
        item.classList.remove('clicado');

        var icone = document.getElementById('icone_' + id);

        icone.classList.remove('fa-solid');
        icone.classList.remove('fa-circle-check');

        icone.classList.add('fa-regular');
        icone.classList.add('fa-circle');
    }
    
}
input.addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        btnAdd.click();
    }
});

