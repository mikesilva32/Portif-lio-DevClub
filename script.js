  function enviarWhats(event) {
            event.preventDefault();



            const name = document.getElementById('nome').value;
            const mensagem = document.getElementById('mensagem').value;
            const telefone = '5511953334374';// Substitua pelo número de telefone desejado

            const texto = `Ólà! Me Chamo ${name}, e gostaria de entrar em contato com você. ${mensagem}`;
            const msgFormatada = encodeURIComponent(texto);

            const url = `https://wa.me/${telefone}?text=${msgFormatada}`;



            window.open(url, '_blank');
            console.log(name, mensagem);
        }
         /// seleciona todos  elementos necessarios para o funcionamento do menu hamburguer
        const hamburguer = document.getElementById('hamburguer');
        const menu = document.getElementById('menu');
          /// verifica se os elementos existem na pagina
          if(hamburguer && menu){
            // Toogle do menu ao clicar no hamburguer
            hamburguer.addEventListener('click',  function(){
                // Adiciona ou remove a classe 'active' do menu
                hamburguer.classList.toggle('active');
                menu.classList.toggle('active');
            }
            );
          }
          // fechar o menu ao clicar em um link
          const menuLinks = document.querySelectorAll('.menu-link');
            menuLinks.forEach(link =>{
                link.addEventListener('click', function(){
                    hamburguer.classList.remove('active');
                    menu.classList.remove('active');
                });
            });
       
             
        // carrosel dos projetos
        const prevButton = document.getElementById('prev')
        const nextButton = document.getElementById("next")
        const projects = document.querySelectorAll(".project")
        const dots =document.querySelectorAll(".dot")
        const numberIdicaitor = document.querySelector(".numbers")
        const list = document.querySelector(".projects-list")
        

        let active = 0;
        const total = projects.length
        let timer;

       
        function update(direction){

          document.querySelector(".project.active").classList.remove("active")
          document.querySelector(".dot.active").classList.remove("active")  


          if(direction > 0){
            active = active + 1
            if(active === total){
                active = 0
            }

          }
           else if(direction < 0){
            active = active - 1
            if(active < 0){
                active = total - 1
            } 


          }
          
           projects[active].classList.add("active")
           dots[active].classList.add("active")

          numberIdicaitor.textContent = String(active + 1 ).padStart(2 ,"0")
        }
          clearInterval(timer)
          timer = setInterval(()=>{
            update(1)
          },5000);
        
        prevButton.addEventListener("click", () => {
            update(-1)
        })
         nextButton.addEventListener("click", () => {
            update(1)
        })