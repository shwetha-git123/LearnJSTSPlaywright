//callback & Promise  & Sync and Async
//What is callback?
//It is a fuction that is passed as an argument to another function and is executed after some operation has been completed. It allows us to control the order of execution in asynchronous operations.
//Example of callback function
function fetchData(callback) {
    setTimeout(() => {
        const data = { id: 1, name: "John Doe" };
        callback(data);
    }, 2000);
}

function makePizza(callback) {
    console.log("Making pizza...");
    callback();
}

function eatPizza() {
    console.log("Eating pizza...");
}

makePizza(eatPizza);

//Where it is used in QA?
//In QA, callback functions can be used in test automation frameworks to handle asynchronous operations, 
// such as waiting for an element to appear on a webpage before performing an action. 
// For example, in Selenium WebDriver, we can use callback functions to wait for a specific condition to be met before proceeding with the next step in the test case. 
// This ensures that the test case runs smoothly and avoids errors due to timing issues.

//syncronous callback function
