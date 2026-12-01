
const MemoryGame = {
    firstCard: null,
    secondCard: null,
    pairsCounter: 0,
    initGame : function(){
        // check du GameOver
        if(MemoryGame.pairsCounter === 8){
            MemoryGame.resetBoard();
        }
        
        const cardsNodeList = document.querySelectorAll('.card');
        const cards = [];

        for(let i = 0 ; i < cardsNodeList.length ; i++){
            cards.push(cardsNodeList[i]);
        }

        MemoryGame.shuffle(cards);
        MemoryGame.afficherCartes(cards);

        for(const card of cards){
            card.addEventListener('click', MemoryGame.flipCard);
        }

        const btnValidation =  document.querySelector('.btn-validation');
        
        btnValidation.addEventListener('click', function(){
            if(MemoryGame.firstCard !== null && MemoryGame.secondCard !== null){
                MemoryGame.checkForMatch();
            }
        });


    },
    shuffle: function(array){
        // fonction qui mélange les éléments du tableau array en inversant la position de deux cartes
        let newPosition = 0;

        for(let i = 15 ; i >= 0 ; i--){
            newPosition = Math.floor(Math.random()*(i + 1));

            const temp = array[i];
            array[i] = array[newPosition];
            array[newPosition] = temp;
        }

        return array;
    },
    afficherCartes: function(array){
        // fonction supplémentaire créer pour géréer l'affichage des cartes dans le DOM après le mélange
        const gridDiv = document.querySelector('.grid');
        gridDiv.innerHTML = '';

        for(const card of array){
            gridDiv.appendChild(card);
        }
    },
    flipCard: function(e){
        // fonction qui gère le retournement d'une carte

        const card = e.currentTarget; // pour avoir la div entière et pas que la balise image

        // empêcher le retournement d'une carte déjà révélée
        if(card.classList.contains('flipped')){
            return;
        }

        // empêcher le retournement d’une troisième carte
        if(MemoryGame.secondCard !== null){
            return;
        }

        card.classList.add('flipped');

        if(MemoryGame.firstCard == null){
            MemoryGame.firstCard = card;
        } else {
            MemoryGame.secondCard = card;
        }
    },
    checkForMatch : function(){
        const src1 = MemoryGame.firstCard.querySelector('img').src;
        const src2 = MemoryGame.secondCard.querySelector('img').src;

        if(src1 === src2){
            MemoryGame.firstCard.classList.add('bonnePaire');
            MemoryGame.secondCard.classList.add('bonnePaire');
            setTimeout(function(){
                MemoryGame.firstCard.classList.remove('bonnePaire');
                MemoryGame.secondCard.classList.remove('bonnePaire');
            }, 500);

            MemoryGame.disableCards();
            MemoryGame.pairsCounter++;
        } else {
            MemoryGame.firstCard.classList.add('mauvaisePaire');
            MemoryGame.secondCard.classList.add('mauvaisePaire');
            setTimeout(function(){
                MemoryGame.firstCard.classList.remove('mauvaisePaire');
                MemoryGame.secondCard.classList.remove('mauvaisePaire');
            }, 500);
            
            MemoryGame.unflipCards();
        }

        MemoryGame.firstCard = null;
        MemoryGame.secondCard = null;

        // si les 8 paires sont trouvées, on recommence
        if(MemoryGame.pairsCounter === 8){
            MemoryGame.resetBoard();
        }
    },
    disableCards: function(){
        // les cartes restent retournées, mais on ne peut plus cliquer dessus
        MemoryGame.firstCard.removeEventListener('click', MemoryGame.flipCard);
        MemoryGame.secondCard.removeEventListener('click', MemoryGame.flipCard);
    },
    unflipCards: function(){
        // on remet les deux cartes face cachée
        MemoryGame.firstCard.classList.remove('flipped');
        MemoryGame.secondCard.classList.remove('flipped');
    },
    resetBoard: function(){
        MemoryGame.pairsCounter = 0;
        MemoryGame.firstCard = null;
        MemoryGame.secondCard = null;

        const grid = document.querySelector('.grid');

        for(const card of grid.children){
            card.classList.remove('flipped');
            card.classList.remove('bonnePaire');
            card.classList.remove('mauvaisePaire');
        }

        // création du message de victoire
        const divVictoire = document.createElement('div');
        divVictoire.textContent = 'VICTOIRE !';

        divVictoire.style.position = 'absolute';
        divVictoire.style.transform = 'translateY(250px)';

        divVictoire.style.fontSize = '5em';
        divVictoire.style.color = 'black';
        divVictoire.style.fontWeight = 'bold';
        divVictoire.style.backgroundColor = '#cbd5e1';
        divVictoire.style.border = '5px solid green';
        divVictoire.style.padding = '0.2em';
        

        document.body.appendChild(divVictoire);

        setTimeout(function(){
            document.body.removeChild(divVictoire);
        }, 1000);
        
        MemoryGame.initGame();
    }
}

MemoryGame.initGame();