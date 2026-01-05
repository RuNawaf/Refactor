  let ComputerMove = '';
        let result = '';
        let countForWon=0;
        let countForLose=0;
        let countForTie=0;
    function pick(para){
         const randomNum= Math.random();
        if(para==='rock'){
              if(randomNum>=2/3 && randomNum<1){ // its scissors and you choose roc
               ComputerMove = 'scissor';
               result = 'YOU WIN!';
               countForWon++;
               document.getElementById('win').textContent = countForWon;}
               else if(randomNum>=1/3 && randomNum<2/3){
               ComputerMove = 'paper';
               result = 'YOU LOSE!';
               countForLose++;
               document.getElementById('lose').textContent = countForLose;}
               else if(randomNum>=0 && randomNum<1/3){
               ComputerMove = 'rock';
               result = 'Tie!';
               countForTie++;
               document.getElementById('tie').textContent = countForTie;}}   
        else if(para==='paper'){
                if(randomNum>=2/3 && randomNum<1){ // its scissors and you choose paper
                 ComputerMove = 'scissor';
                 result = 'YOU LOSE!';
                 countForLose++;
                 document.getElementById('lose').textContent = countForLose;}
                 else if(randomNum>=1/3 && randomNum<2/3){
                 ComputerMove = 'paper';
                 result = 'Tie!';
                 countForTie++;
                 document.getElementById('tie').textContent = countForTie;}
                 else if(randomNum>=0 && randomNum<1/3){
                 ComputerMove = 'rock';
                 result = 'YOU WIN!';
                 countForWon++;
                 document.getElementById('win').textContent = countForWon;}} 
        else if(para==='scissor'){
             if(randomNum>=2/3 && randomNum<1){ // its scissor and you choose scissor
                 ComputerMove = 'scissor';
                 result = 'Tie!';
                 countForTie++;
                 document.getElementById('tie').textContent = countForTie;}
                 else if(randomNum>=1/3 && randomNum<2/3){
                 ComputerMove = 'paper';
                 result = 'YOU WIN!';
                 countForWon++;
                 document.getElementById('win').textContent = countForWon;}
                 else if(randomNum>=0 && randomNum<1/3){
                 ComputerMove = 'rock';
                 result = 'YOU LOSE!';
                 countForLose++;
                 document.getElementById('lose').textContent = countForLose;}}      
                 document.getElementById('choice').textContent = 'Computer Choose: ' + ComputerMove;
                 document.getElementById('resultText').textContent = result;
                 const resultEl = document.getElementById('resultText');
                 resultEl.className = ''; 
            if(result === 'YOU WIN!'){
            resultEl.classList.add('winTheme');}
            else if(result === 'YOU LOSE!'){
            resultEl.classList.add('loseTheme');}
            else{
            resultEl.classList.add('tieTheme');}}