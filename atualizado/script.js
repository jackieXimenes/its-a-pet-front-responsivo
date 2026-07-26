let main = document.getElementById("main");
let btnCadastrar = document.getElementById("btnCadastrar");
let btnLimpar = document.getElementById("btnLimpar");
let btnContinuar = document.getElementById("btnContinuar");
let btnVoltar = document.getElementById("btnVoltar");
const textoSorteio = document.getElementById("textoSorteio");
const tituloSorteio = document.getElementById("tituloSorteio");
const imgSorteio = document.getElementById("imgSorteio");

let footer = document.querySelector("footer");
let h2 = document.querySelector("h2");
const imgEspecie = document.getElementById("imgEspecie");
let especie;
let percentage;
let index = 0 
let servicoSelecionado= [];

const sections = [ 
    document.getElementById("section1"),
    document.getElementById("section2"),
    document.getElementById("section3"),
];
const Text = document.getElementById('progressText');
const progressBar = document.getElementById('progressBar');
const progressContainer = document.getElementById('progressContainer');
const confirmarDadosTitulo = document.getElementById('confirmarDadosTitulo');
confirmarDadosTitulo.classList.add("ConfirmarDadosTextoTituloDeVerdade");
const confirmarDadosTexto = document.getElementById('confirmarDadosTexto');
const checkboxes = document.querySelectorAll('input[type="checkbox"][name="servico"]');


function interarSessoes()
{  
    sections.forEach((section, i) => 
        {
            if(i === index)
            {
            section.classList.remove("sumir");
            section.classList.add("form-section");

           }
           else
           {
            section.classList.remove("form-section");
            section.classList.add("sumir");  
           }
    })
    
    if(index > 0 ){
        btnVoltar.classList.remove("sumir");
        btnVoltar.classList.add("btn-primary");
    }
    else{
        btnVoltar.classList.remove("btn-primary");
        btnVoltar.classList.add("sumir");
    }

    if(index > 1 ){
        btnCadastrar.classList.remove("sumir");
        btnCadastrar.classList.add("btn-secondary");
        btnLimpar.classList.remove("sumir");
        btnLimpar.classList.add("btn-primary");
        btnContinuar.classList.remove("btn-secondary");
        btnContinuar.classList.add("sumir");
    }
    else{
        btnCadastrar.classList.remove("btn-secondary");
        btnCadastrar.classList.add("sumir");
        btnLimpar.classList.remove("btn-primary");
        btnLimpar.classList.add("sumir");
        btnContinuar.classList.remove("sumir");
        btnContinuar.classList.add("btn-primary");
    }
    
    if (index === 0) {
        percentage = 0;
        Text.innerHTML= "";
    } else if (index === 1) {
        percentage = 34;
        Text.innerHTML= " Estamos na metade já!";
    } else if (index === 2) {
        percentage = 68;
        Text.innerHTML = " Agora é só conferir e cadastrar seu filho-pet! ";
    } else {
        percentage = 0;
    }

    progressBar.style.width = percentage + '%';
}

btnContinuar.addEventListener("click", function(event){
    event.preventDefault();
    if (index < sections.length - 1) {
             if (index === 1) 
             { 
              Especie(); 
             }
        index++; 
        interarSessoes();
    }
});

function backEnd() {
     const nomeTutor = document.getElementById("nomeTutor").value;
    const emailTutor = document.getElementById("email").value;
    const telefoneTutor = document.getElementById("telefone").value;
    const nomePet = document.getElementById("nomePet").value;
    const idade = document.getElementById("idade").value;
    const raca = document.getElementById("raca").value;
    const peso = document.getElementById("peso").value;
    
    servicoSelecionado = [];
    checkboxes.forEach(checkbox => {
        if (checkbox.checked) {
            servicoSelecionado.push(checkbox.value);
        }
    });
    const observacao = document.getElementById('observacoes').value;
    
    const salvarNoBancoDeDados = {
        InfosTutor: { nome: nomeTutor, email: emailTutor, telefone: telefoneTutor },
        InfosPet: { nome: nomePet, especie: especie, idade: idade, raca: raca, peso: peso},
        infosServico: {servico: servicoSelecionado, observacao: observacao}   
    }
    
    axios.post('http://localhost:8080/cadastrar-pet', salvarNoBancoDeDados)
    .then(response => {
        alert("Cadastro enviado com sucesso!");
    })
    .catch(error => {
        alert("Falha no envio do cadastro " + error);
    })
}

btnVoltar.addEventListener("click", function(){
    index = index - 1;
    confirmarDadosTexto.innerHTML = '';
    confirmarDadosTitulo.innerHTML = '';
    interarSessoes();
});

btnCadastrar.addEventListener("click", function(){
     let percentage = 100; 
    progressBar.style.width = percentage + '%';
    progressBar.style.height = "40px";
    progressContainer.style.height = "40px";

    Text.innerHTML = " Cadastro concluído com sucesso!";
    Text.style.fontSize = "20px";

    btnCadastrar.classList.remove("btn-secondary");
    btnCadastrar.classList.add("sumir");
    btnLimpar.classList.remove("btn-primary");
    btnLimpar.classList.add("sumir");
    btnContinuar.classList.remove("btn-primary");
    btnContinuar.classList.add("sumir");
    btnVoltar.classList.remove("btn-primary");
    btnVoltar.classList.add("sumir");
    footer.classList.add("sumir");
    h2.classList.add("sumir");

    sections.forEach((section) => {
        section.classList.remove("form-section");
        section.classList.add("sumir");
    });
    
    confirmarDadosTitulo.innerHTML = 'confirme seus dados aqui:';

    const tituloPerguntaConfirmar = document.createElement('p');
    tituloPerguntaConfirmar.classList.add("tituloPerguntaConfirmar");
    tituloPerguntaConfirmar.innerHTML = 'Seus dados estão corretos?';
    tituloPerguntaConfirmar.id="tituloPerguntaConfirmar";

    const perguntaConfirmar = document.createElement('button');
    perguntaConfirmar.id="perguntaConfirmar";
    perguntaConfirmar.classList.add("perguntaConfirmar");
    perguntaConfirmar.innerHTML = "Sim, desejo cadastrar!";

    const perguntaNegar = document.createElement('button');
    perguntaNegar.id="perguntaNegar";
    perguntaNegar.classList.add("perguntaNegar");
    perguntaNegar.innerHTML = "Não, desejo Editar!";
    
    main.appendChild(tituloPerguntaConfirmar);
    main.appendChild(perguntaConfirmar);
    main.appendChild(perguntaNegar);


    sessaoUm();
    sessaoDois(); 
    sessaoTres();
    sorteio(); 
    backEnd()
});

btnLimpar.addEventListener("click", function(){
    document.getElementById("pet-form").reset();
    index = 0;
    interarSessoes(); 
    document.getElementById('confirmarDadosTitulo').innerHTML = '';
    document.getElementById('confirmarDadosTexto').innerHTML = '';
    alert("O formulário foi limpo com sucesso.");
});

function sessaoUm(){
    const nomeTutor = document.getElementById("nomeTutor").value;
    const emailTutor = document.getElementById("email").value;
    const telefoneTutor = document.getElementById("telefone").value;
    
    confirmarDadosTexto.innerHTML+= `
    <table class="tabela" id="tabelaSessaoUm">
    <tr>
        <td><p class="ConfirmarDadosTextoTitulo"> Nome do tutor: </p></th>
        <td class="ConfirmarDadosTexto">${nomeTutor}</td>
    </tr>
    <tr>
        <td><p class="ConfirmarDadosTextoTitulo"> E-mail do tutor:</p></th>
        <td class="ConfirmarDadosTexto">${emailTutor}</p></td>
    </tr>
    <tr>
        <td><p class="ConfirmarDadosTextoTitulo"> Telefone do tutor: </p></th>
        <td class="ConfirmarDadosTexto">${telefoneTutor}</td>
    </tr> 
    </table>` 
}

function sessaoDois(){
    const nomePet = document.getElementById("nomePet").value;
    const idade = document.getElementById("idade").value;
    const raca = document.getElementById("raca").value;
    const peso = document.getElementById("peso").value;
    
    confirmarDadosTexto.innerHTML+= `
    <table class="tabela">
  <tr>
    <td><p class="ConfirmarDadosTextoTitulo"> Nome do pet:</p></th>
    <td class="ConfirmarDadosTexto">${nomePet}</td>
  </tr>
  <tr>
    <td><p class="ConfirmarDadosTextoTitulo"> Idade do pet:</p></th>
    <td class="ConfirmarDadosTexto">${idade}</p></td>
  </tr>
    <td><p class="ConfirmarDadosTextoTitulo"> Raça do pet:</p></th>
    <td class="ConfirmarDadosTexto">${raca}</td>
  <tr> 
    <td><p class="ConfirmarDadosTextoTitulo"> Peso do pet:</p></th>
    <td class="ConfirmarDadosTexto">${peso}</tr>
  </tr>
  <tr> 
    <td><p class="ConfirmarDadosTextoTitulo"> Especie do pet:</p></th>
    <td class="ConfirmarDadosTexto">${especie}</p>
  </tr>
</table>` 
};

function sessaoTres(){
    const observacao = document.getElementById('observacoes').value;
    
    servicoSelecionado = [];
    checkboxes.forEach(checkbox => {
        if (checkbox.checked) {
            servicoSelecionado.push(checkbox.value);
        }
    });

    const servicosExibicao = servicoSelecionado.length > 0 ? servicoSelecionado.join(', ') : 'Nenhum serviço selecionado';

    confirmarDadosTexto.innerHTML+= `
    <table class="tabela">
    <tr>
        <td><p class="ConfirmarDadosTextoTitulo"> Serviços desejados: </p></th>
        <td class="ConfirmarDadosTexto">${servicosExibicao}</td>
    </tr>
    <tr>
        <td><p class="ConfirmarDadosTextoTitulo"> Observações:</p></th>
        <td class="ConfirmarDadosTexto">${observacao || 'Nenhuma observação.'}</p></td>
    </tr>
    </table>`;
}

function Especie(){
    switch (document.getElementById("especie").value) {
        case "cachorro":
            especie = "Cachorro";
            imgEspecie.src="./img/cachorro.png";
            imgEspecie.alt="cachorro";
            imgEspecie.classList.add("imgEspecieCachorro");
            break;
        case "gato":
            especie = "Gato";
            imgEspecie.src="./img/gato.png";
            imgEspecie.alt="gato";
            imgEspecie.classList.add("imgEspecieGato");
            break
        case "passaro":
            especie = "passaro";
            imgEspecie.src="./img/passaro.png";
            imgEspecie.alt="passaro";
            imgEspecie.classList.add("imgEspeciePassaro");
            break
        case "coelho":
            especie = "coelho";
            imgEspecie.src="./img/coelho.png";
            imgEspecie.alt="coelho";
            imgEspecie.classList.add("imgEspecieCoelho");
            break
        case "outro":
            especie = "outro";
            imgEspecie.src="./img/varios.png";
            imgEspecie.alt="Outros animais";
            imgEspecie.classList.add("imgEspecieVarios");
            break
        default:
            especie = "nada selecionado";
            imgEspecie.src="./img/varios.png";
            imgEspecie.alt="nada selecionado";
            imgEspecie.classList.add("imgEspecieVarios");
    }
}

function sorteio(){
    const listaDeBrindes = [
        "Corte de Unhas e Limpeza de Ouvidos VIP",
        "dia com Microchipagem Gratuita",
        "dia com Vacinação Antirrábica Gratuita",
        "Kit \"Dia de Spa Pet\"",
        "dia com 50% de Desconto na Próxima Tosa",
        "Dia de Beleza Completo (Banho + Tosa)"
    ];

    const indiceSorteado = Math.floor(Math.random() * listaDeBrindes.length);
    const brindeSorteado = listaDeBrindes[indiceSorteado];

    const divSorteio = document.createElement('div');
    divSorteio.classList.add('divSorteio');
    divSorteio.id= "divSorteio";

    const imgSorteio = document.createElement('img');
    imgSorteio.id="imgSorteio";
    imgSorteio.src="./img/parabens.png";
    imgSorteio.alt="Parabéns";
    imgSorteio.classList.add("imgSorteio");

    const tituloSorteio = document.createElement('p');
    tituloSorteio.id="tituloSorteio";
    tituloSorteio.innerHTML = "Parabéns! Você recebeu um brinde especial!";

    const textoSorteio = document.createElement('p');
    textoSorteio.id="textoSorteio";
    textoSorteio.classList.add("textoSorteio");
    textoSorteio.innerHTML = `Você ganhou um ${brindeSorteado}`;

    const iconeFechar = document.createElement('button');
    iconeFechar.id="iconeFechar";
    iconeFechar.innerHTML = "X";

    main.appendChild(divSorteio);
    divSorteio.appendChild(imgSorteio);
    divSorteio.appendChild(tituloSorteio);
    divSorteio.appendChild(textoSorteio);
    divSorteio.appendChild(iconeFechar);
}
//const btnConfirmarCadastro = document.createElement('button');
 //   btnConfirmarCadastro.textContent = 'Confirmar cadastro';

 //   document.body.appendChild(btnConfirmarCadastro);