//Async:this makes a function return a Promise, and wraps non-promises in it. 
//It allows us to use await inside the function to wait for asynchronous operations to complete before proceeding.

// function apiRequest(){
//     return new Promise(function (resolve, reject) {
//         resolve("API request completed");
//     } )  
// }

// apiRequest().then(function(result){
//     console.log(result);
// });

// async function runRequest(){
//     let response= await apiRequest()
//     console.log(response)
// }
// runRequest();

//Example 2

async function testApi(){
    try{
        let result= await Promise.reject("503 service error!")
        console.log('Result',result)
    }
    catch(error)
    {
        console.log('Error', error)
    }
    finally
    {
        console.log("Executing finally")
    }
}
testApi()