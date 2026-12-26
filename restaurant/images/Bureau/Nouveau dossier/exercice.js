input = document.getElementById("input")
function addEle(opr){
    input.value+=opr

}
function calcul(){
    input.value=eval(input.value)

}
function clea(){
    input.value=""
}