let boxes=document.querySelectorAll('.box');
let winnerText=document.querySelector('#winnerText')
let winnerContainer=document.querySelector('.winner-container')
let resetBtn=document.querySelector('#reset-btn')
let newGameBtn=document.querySelector('#new-game')

let winningPatterns=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]
let player0=true
let winner="player0"


console.log(boxes)

boxes.forEach((box)=>{
    box.addEventListener('click',()=>{
        console.log("Clicked")
        if(player0){
            player0=false
            box.innerText="0"
        }
        else{
            player0=true
            box.innerText="X"
        }
        box.disabled=true
        check()
    })
})



const check=()=>{
    for(let pattern of winningPatterns){
      let boxVal1=boxes[pattern[0]].innerText
      let boxVal2=boxes[pattern[1]].innerText
      let boxVal3=boxes[pattern[2]].innerText

      if(boxVal1!=="" && boxVal2!=="" && boxVal3!==""){
        if(boxVal1===boxVal2 && boxVal2===boxVal3){
            if(player0){
                winner="Player X"
            }
            else{
                winner="Player 0"
            }
            showWinner()
        }
      }
    }
}

const showWinner=()=>{
    winnerContainer.classList.remove('hidden')
    winnerText.innerText=`${winner} has won the game!`
    for(let box of boxes){
        box.disabled=true
    }
}

const resetGame=()=>{
    player0=true
    for(let box of boxes){
        box.innerText=""
        box.disabled=false
    }
    winnerContainer.classList.add('hidden')
}

resetBtn.addEventListener('click',resetGame)
newGameBtn.addEventListener('click',resetGame)

winnerContainer.addEventListener('click', () => {
    winnerContainer.classList.add('hidden');
});
