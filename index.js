
var n =Math.random();
var num1 = Math.ceil(n*6);

var m =Math.random();
var num2 = Math.ceil(m*6);

var image1 = "./dice" + num1 + ".png";
var image2 = "./dice" + num2 + ".png";

document.querySelectorAll("img")[0].setAttribute("src", image1);
document.querySelectorAll("img")[1].setAttribute("src", image2);


if(num1>num2){
    document.querySelector("h1").innerHTML="🚩 Player 1 Wins!";
}else if(num2>num1){
    document.querySelector("h1").innerHTML="Player 2 Wins! 🚩";
}else{
    document.querySelector("h1").innerHTML="Its a Draw!";
}