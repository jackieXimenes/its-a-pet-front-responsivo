let btnCadastrar = document.getElementById("btnCadastrar");
let btnLimpar = document.getElementById("btnLimpar");
let btnContinuar = document.getElementById("btnContinuar");
let btnVoltar = document.getElementById("btnVoltar");
let footer = document.querySelector("footer");
let h2 = document.querySelector("h2");

const sections = [ 
    document.getElementById("section1"),
    document.getElementById("section2"),
    document.getElementById("section3"),
];

let index = 0 

const Text = document.getElementById('progressText');
const progressBar = document.getElementById('progressBar');
const progressContainer = document.getElementById('progressContainer');
let percentage;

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
    //aparição de botões de voltar 
    if(index > 0 ){
        btnVoltar.classList.remove("sumir");
        btnVoltar.classList.add("btn-primary");
    }
    else{
        btnVoltar.classList.remove("btn-primary");
        btnVoltar.classList.add("sumir");
    }

    //Aparição de botões de cadastrar e limpar  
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
    //Aparição de barra de progressão
    if (index === 0) {
        percentage = 0; // Etapa 1
    } else if (index === 1) {
        percentage = 34; // Etapa 2
        Text.innerHTML= " Estamos na metade já!";
    } else if (index === 2) {
        // Quase completa (99%)
        percentage = 68;
        Text.innerHTML = " Agora é só conferir e cadastrar seu filho-pet! ";
    } else {
        percentage = 0;
    }

    progressBar.style.width = percentage + '%';
}

btnContinuar.addEventListener("click", function(){
    if (index < sections.length - 1) {
        index++; 
        interarSessoes();
    }
});
btnVoltar.addEventListener("click", function(){
    index = index - 1;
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

        console.log("Formulário pronto para ser enviado."); 
});
btnLimpar.addEventListener("click", function(){});