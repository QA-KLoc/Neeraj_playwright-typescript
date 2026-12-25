let firstNumber = 20;
let secondNumber = 0;

try {
    if (secondNumber === 0) {
        throw new Error("Cannot divide a number by zero");
    }

    let result = firstNumber / secondNumber;
    console.log("Result:", result);

} catch (error) {
    console.log("Something went wrong:");

    if (error instanceof Error) {
        console.log(error.message);
    }

} finally {
    console.log("Calculation process completed");
}