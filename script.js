let count = 0;
let countValue=document.getElementById("count");
function increase()
{
    let limit = document.getElementById("limitInput").value;
     if(count < limit){
        count++;
        countValue.innerText = count;
     }
     else{
        alert(" You Counting is completed");
     }
}

function decrease(){

  count--;

  countValue.innerText = count;

}
function resetCounter(){

  count = 0;

  countValue.innerText = count;

}
