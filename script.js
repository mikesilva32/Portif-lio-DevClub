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
            
             
        const caixa = document.querySelector('.projetos-caixa');
        const prev = document.querySelector('.btn-carrossel.prev');
        const next = document.querySelector('.btn-carrossel.next');
        
        const scrollAmount = 350; // 👈 avança mais que 1 card (300 + gap)
        // Botão de avançar
        next.addEventListener('click', () => {
            caixa.scrollBy({ left: scrollAmount, behavior: "smooth" }); // 👉 direita
        });
        // Botão de voltar
        prev.addEventListener('click', () => {
            caixa.scrollBy({ left: -scrollAmount, behavior: "smooth" }); // 👈 esquerda
        });

        function avancarCarrossel(){
           const chegouNoFim =
           caixa.scrollLeft + caixa.clientWidth >= caixa.scrollWidth
    
           if(chegouNoFim){
               caixa.scrollTo({ left: 0, behavior: "smooth" })
           }else{   
                caixa.scrollBy({ left: scrollAmount, behavior: "smooth" });

           }
        }

        // Controle de  pausa e retorno

        let autoScroll;

        function iniciarAutoScroll(){
            autoScroll = setInterval(avancarCarrossel, 3000);
        }

        function pararAutoScroll(){
            clearInterval(autoScroll);
        }

        caixa.addEventListener( 'mouseenter', pararAutoScroll);
        caixa.addEventListener( 'mouseleave', iniciarAutoScroll);

        // Inicializa o automatico
        iniciarAutoScroll();