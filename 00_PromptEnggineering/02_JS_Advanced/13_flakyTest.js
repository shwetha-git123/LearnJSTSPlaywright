// function createFlakyAPI(successattempts){
// let attempts=0;
// return function(){
//     attempts++
//     if(attempts<successattempts){
//         return Promise.reject("Attempt"+attempts+"Failed")
//     }
//     return Promise.resolve("Attempt"+attempts+"Success")
// }
// }
// async function callFlakyTest(){
//     let s = await createFlakyAPI(1)
//     console.log(s())
// }
// callFlakyTest()
// createFlakyAPI(0)()
//   .then(result => console.log("Success:", result))
//   .catch(error => console.log("Failed:", error))

async function  test(){
// try
// {
let data = await Promise.reject("element not found")
console.log(data)
// }
// catch(err)
// {
// console.log("Test failed:", err)
// }
}
test()