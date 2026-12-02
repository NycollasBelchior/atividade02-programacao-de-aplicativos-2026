let oficinas = [
  {
    id: 1,
    nome: "Introdução à impressão 3D",
    categoria: "Tecnologia",
    vagas: 12,
    data: "2026-12-08",
    turno: "Manhã",
    cargaHoraria: 4,
    descricao: "Prepare um modelo simples para impressão.",
  },
  {
    id: 2,
    nome: "Prototipagem de interfaces",
    categoria: "Design",
    vagas: 18,
    data: "2026-12-10",
    turno: "Noite",
    cargaHoraria: 3,
    descricao: "Esboce as telas de um aplicativo.",
  },
];

let id = 3;



let listaOficina = document.getElementById("lista-oficinas");
let botaoCadastrar = document.getElementById("botao-cadastrar")

function mostrarOficinas() {
  listaOficina.innerHTML = ``;

  for (let oficina of oficinas) {
    listaOficina.innerHTML += `
    <div class="oficina">
        <strong class="categoria">${oficina.categoria}</strong>
         <h2 class="nome">${oficina.nome}</h2>
         <h4 class="data-Turno">${oficina.data} - ${oficina.turno}</h4>
         <h4 class="carga-horaria">${oficina.cargaHoraria}h - ${oficina.vagas}</h4>
         <p class="descricao">${oficina.descricao}</p>
            
        <div class="parteSuperior">
            <button class="excluirOficina" onclick="deletar(${oficina.id})">🗑️</button>
            <button class="editarOficina" onclick="editar(${oficina.id})">✏️</button>
        </div>
                </div>         
    `;
  }
}

function deletar(id){
  oficinas = oficinas.filter((oficina) => {
      return oficina.id !== id;
  })

  mostrarOficinas()
}

let idEditando = null;

function editar(id) {


    let oficina = oficinas.find((oficina) => {
        return oficina.id === id;
    });

    if (!oficina) {
        alert("Oficina não encontrada!");
        return;
    }

    idEditando = oficina.id;

    document.getElementById("nome").value = oficina.nome;
    document.getElementById("categoria").value = oficina.categoria;
    document.getElementById("vagas").value = oficina.vagas;
    document.getElementById("data").value = oficina.data;
    document.getElementById("turno").value = oficina.turno;
    document.getElementById("carga-horaria").value = oficina.cargaHoraria;
    document.getElementById("descricao").value = oficina.descricao;

    botaoCadastrar.textContent = "Salvar alterações";

   oficinas = oficinas.filter((oficina) => {
      return oficina.id !== id;
  })

    

  }
   





botaoCadastrar.addEventListener("click",function(){

  let nome = document.getElementById("nome").value;
let categoria = document.getElementById("categoria").value;
let vagas = document.getElementById("vagas").value;
let data = document.getElementById("data").value;
let turno = document.getElementById("turno").value;
let cargaHoraria = document.getElementById("carga-horaria").value;
let descricao = document.getElementById("descricao").value;

  let novaOficina = {
    id : id++,
    nome,
    categoria,
    vagas,
    data,
    turno,
    cargaHoraria,
    descricao
  }

  oficinas.push(novaOficina)

  mostrarOficinas()
})


mostrarOficinas();
