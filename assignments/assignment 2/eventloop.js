console.log("Start");
setTimeout(()=>console.log("setTimeout"),1000);
process.nextTick(()=>console.log("nextTick"));
setImmediate(()=>console.log("setImmediate"));
console.log("End");