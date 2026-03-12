function convert(){
    let doll_val =document.getElementById('input').value;
    let ind_val =doll_val * 92.20;
    let result =document.getElementById("result")
    result.innerHTML=ind_val.toFixed(2) + "Inr"
    
}