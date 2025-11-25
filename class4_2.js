//Promise,await/async
//future value 

console.log(1)
setTimeout(()=> console.log(2),100)
console.log(3)

//function
const delay = (ms) =>{
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            reject ("Promise failed")//failure return

            //resolve("Promise resolve")//success return 
        },ms)
    })
}
const promiseCall = async()=>{
console.log("Start")
try{
    const res = await delay(100)//blocking
console.log(res)//resolved value

}catch(err){
    console.log(err)//reject
}
 
delay(1000)
.then(msg=>console.log(msg))//resolve
.catch(msg=>console.log(msg))//reject
//then args msg ->resolved promise
console.log("End")
}
promiseCall()

//Make 2 function 
//1.backgroundFetch
//run delay function 3 times with 500ms,1000ms,1500ms
//without blocking 
//after all 3 are done 
//on each delay completion log"Fetch with xx ms done"
//log"Background fetch complete"
//delay().then(()=>delay()).then(()=>delay().then(()=>{}))

//2.waitForFetch
//call backgroundFetch function and wait for it to complete
//using await run delay function 3 times with 500ms,1000ms,1500ms
//on each delay completed, now you can proceed

const backgroundFetch=()=>{
    delay(500).then(()=>{
        console.log("Fetching with 500 ms done")
        delay(1000).then(()=>{
            console.log("Fetch with 1000 ms done")
            delay(1500).then(()=>{
                console.log("Fetch with 1500 ms done")
                console.log("Background fetch complete")
            })
        })
    })
}

const waitForFetch = async()=>{
    console.time("waitForFetch")
    await delay(500)
    console.log("fetch with 500 ms done")
    await delay(1000)
    console.log("fetch with 1000 ms done")
    await delay(1500)
    console.log("fetch with 1500 ms done")
    console.log("fetch completed, now you can proceed")
}
waitForFetch()

const parallelFetch= async()=>{
    console.time("parallelFetch")
    const[res1, res2,res3]= await promiseCall.call(
        [
    delay(500),
    delay(1000),
    delay(1500)
]
)
//total time= max of all promise
console.log(res1,res2,res3)
console.log("all parallel fetches complete")
console.timeEnd("parallelFetch")
}

