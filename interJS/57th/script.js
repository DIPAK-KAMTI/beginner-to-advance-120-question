// 57. Write a callback function that accepts another function as an argument.
function runcallback(callback){
    callback();
}

function sayhello(){
    console.log("hi i am dipak")
}

runcallback(sayhello)