var numSquare =6;
var colors = generateRandomColor(numSquare);
var squares = document.querySelectorAll(".square");
var pickedColor = pickColor();
var displayColor = document.querySelector('#diplaycolor');
var displayMessage = document.querySelector('#message');
var h1 = document.querySelector('h1');
var resetbutton = document.querySelector('#reset');
var easybtn = document.querySelector("#easybtn");
var hardbtn = document.querySelector("#hardbtn");

easybtn.addEventListener("click",function(){
    easybtn.classList.add("selected");
    hardbtn.classList.remove("selected");
    numSquare = 3;
    colors = generateRandomColor(numSquare);
    pickedColor = pickColor();
    displayColor.textContent = pickedColor;
    for( var i=0; i<squares.length; i++){
        if(colors[i]){
            squares[i].style.backgroundColor = colors[i]
        }else{
            squares[i].style.display ="none";
        }
    }

});
hardbtn.addEventListener("click",function(){
    easybtn.classList.remove("selected");
    hardbtn.classList.add("selected");
    numSquare = 6;
    colors = generateRandomColor(numSquare);
    pickedColor = pickColor();
    displayColor.textContent = pickedColor;
    for( var i=0; i<squares.length; i++){
            squares[i].style.backgroundColor = colors[i]
            squares[i].style.display ="block";
        }
    
});

resetbutton.addEventListener("click", function(){
    //generate all new colors
    colors = generateRandomColor(numSquare);
    //picked a new random color from array
    pickedColor = pickColor();
    //change color display to match picked color
    displayColor.textContent = pickedColor;
    this.textContent = "New colors";
    // change colors of square
    for( var i =0 ; i < squares.length; i++){
         squares[i].style.backgroundColor = colors[i]; 
    }
    h1.style.backgroundColor = "steelblue";

});
    displayColor.textContent = pickedColor;

for( var i=0; i<squares.length; i++){
    // add initial color to squares
    squares[i].style.backgroundColor = colors[i];   
    //add click listner to squares
    squares[i].addEventListener("click", function(){

        var clickedColor = this.style.backgroundColor;
        //compare color to click color
        if (clickedColor === pickedColor){
            displayMessage.textContent = "Correct..!";
            resetbutton.textContent = "Play Again?"
            changeColor(clickedColor);
            h1.style.backgroundColor =clickedColor;
        }else{
            this.style.backgroundColor = "#232323";
            displayMessage.textContent = "Try Again !"
        }
    });
    }

function changeColor(color){
    // loop through all squares
    for( var i=0; i<squares.length ; i++){
        // change each color to match given color
        squares[i].style.backgroundColor = color;
    }
}

function pickColor(){
    let random = Math.floor(Math.random() * colors.length);
    return colors[random];
}

function generateRandomColor(num){
    // make an arr
    var arr =[];
    // get in num times
    for( var i =0 ; i < num; i++){
        arr.push(randomColor());
    }
    // return an arr
    return arr;
}

// making random color function to use in generateRandomColor
function randomColor(){
    // making for r from 0-255
    var r = Math.floor(Math.random() * 256);
    // making for g from 0-255
    var g = Math.floor(Math.random() * 256);
    // making for b from 0-255
    var b = Math.floor(Math.random() * 256);
    return "rgb(" + r + ", " + g +", " + b + ")";
}