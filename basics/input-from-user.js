import readline from 'readline'

const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
})

rl.question("enter a number",(data)=>{
    console.log("The number is ",data)
    rl.close()
})