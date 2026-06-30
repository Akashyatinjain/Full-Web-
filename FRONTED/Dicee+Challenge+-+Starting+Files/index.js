var randomnumberl= Math.floor(Math.random() * 6) + 1;//range till 5 by adding +1 it values gpes to 6 
var randomDiceImage= "dice" + randomnumberl +".png";//the no of the dice image
var randomlmageSource= "images/" + randomDiceImage;//accessing through the images folder therfore "/" is used
var imagel= document.querySelectorAll("img")[0];//noe slecting the image we want "[]" is the index we want
imagel.setAttribute("src",randomlmageSource);//now since the value is of SRC type therfore SRC attribute is used ,adding the image

var randomnumber2= Math.floor(Math.random() * 6) + 1;
var randomDiceImage2= "dice" + randomnumber2 +".png";
var randomlmageSource2= "images/" + randomDiceImage2;
var image2= document.querySelectorAll("img")[1];
image2.setAttribute("src",randomlmageSource2);