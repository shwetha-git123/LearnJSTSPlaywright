function apiCall(name){
    return new Promise(function (resolve){
        setTimeout(function(){
            resolve(name+":200 OK")
        }, 1000)
    })
}

async function parallelTest(){
    let start=Date.now()
    let [r1,r2,r3]=await Promise.all([
        apiCall("auth service"),
        apiCall("User service"),
        apiCall("payment service")
    ])
    console.log(r1,r2,r3)

}
parallelTest()