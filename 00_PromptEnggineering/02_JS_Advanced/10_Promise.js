//Promise
//What is Promise?
//A Promise is JavaScript’s way of saying: “I’ll give you a result later.”
//While it’s being made, the promise is pending.
//If it arrives, the promise is fulfilled.
//If the order fails, the promise is rejected.

//example of Promise
const myPromise = new Promise((resolve, reject) => {
    const success = false; // Change this to false to see the rejection case
    if (success) {
        resolve("Promise resolved!");
    } else {
        reject("Promise rejected!");
    }
    
});

//Handling the Promise
myPromise
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.error(error);
    })
    .finally(() => {
        console.log("i'll always run");
    });

    //Promise.all
    const promise1 = Promise.resolve(3);
    const promise2 = new Promise((resolve) => setTimeout(() => resolve(6), 1000));
    const promise3 = 9;

    Promise.all([promise1, promise2, promise3]).then((values) => {
        console.log(values);
    }); 

    //promise.settle
    const promiseA = Promise.resolve(1);
    const promiseB = new Promise((resolve, reject) => setTimeout(reject, 1000, 'Error!'));
    const promiseC = new Promise((resolve) => setTimeout(resolve, 2000, 3));
    Promise.allSettled([promiseA, promiseB, promiseC]).then((results) => {
        console.log(results);
    });
