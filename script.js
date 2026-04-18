let projetos = [ 
    { nomeProjeto : "Projeto Web", 
      imgProjeto :  "https://queromaistecnologia.com/wp-content/uploads/2023/04/Design_sem_nome_-_2023-04-08T085907.874-1024x768.jpg"
    },
    { 
      nomeProjeto : "Projeto aplicativos", 
      imgProjeto :  "https://queromaistecnologia.com/wp-content/uploads/2023/04/Design_sem_nome_-_2023-04-08T085907.874-1024x768.jpg"
    },
     { 
      nomeProjeto : "Projeto jogos", 
      imgProjeto :  "https://queromaistecnologia.com/wp-content/uploads/2023/04/Design_sem_nome_-_2023-04-08T085907.874-1024x768.jpg"
    }

]
let idProjetos = document.getElementById("projetos");
projetos.map((e)=>{
  let cardProjeto = document.createElement("div");
  
  let nomeProjeto = document.createElement("h3");
  nomeProjeto.textContent = e.nomeProjeto;

   let imgProjeto = document.createElement("img");
   imgProjeto.src = e.imgProjeto;
   imgProjeto.style.width = "100px";

   cardProjeto.appendChild(nomeProjeto);
   cardProjeto.appendChild(imgProjeto);
   idProjetos.appendChild(cardProjeto);
})