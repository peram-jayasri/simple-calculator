export const add = (a, b) => {
    return a + b;
};

export const subtract = (a, b) => {
    return a - b;
};

export const multiply = (a, b) => {
    return a * b;
};

export const divide = (a, b) => {
    return a / b;
};

export const modulus = (a, b) => {
    return a % b;
};

export const addMany = (...numbers) => {

    let total = 0;

    for(let i = 0; i < numbers.length; i++) {
        total = total + numbers[i];
    }

    return total;
};