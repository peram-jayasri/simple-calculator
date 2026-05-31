import {add,subtract,multiply,divide,modulus,addMany} from "./calculator.js";


let result = document.getElementById("result");


document.getElementById("addBtn").onclick = () => {

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    result.innerHTML = add(num1, num2);
};


document.getElementById("subBtn").onclick = () => {

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    result.innerHTML = subtract(num1, num2);
};


document.getElementById("mulBtn").onclick = () => {

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    result.innerHTML = multiply(num1, num2);
};


document.getElementById("divBtn").onclick = () => {

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    result.innerHTML = divide(num1, num2);
};


document.getElementById("modBtn").onclick = () => {

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    result.innerHTML = modulus(num1, num2);
};


document.getElementById("addManyBtn").onclick = () => {

    let text = document.getElementById("manyNumbers").value;

    let values = text.split(",");

    for(let i = 0; i < values.length; i++) {
        values[i] = Number(values[i]);
    }

    result.innerHTML = addMany(...values);
};


document.getElementById("clearBtn").onclick = () => {

    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("manyNumbers").value = "";

    result.innerHTML = "";
};