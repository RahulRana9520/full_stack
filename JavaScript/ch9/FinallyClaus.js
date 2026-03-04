
const f=()=>{
    try{
        let a=0
        // console.log(program)       // this is error 
        console.log("program work successfuly")
        return
    }
    catch(err){
       console.log("this is an error") 
       console.log(p)               //error
    }
    finally{
        console.log("I am a good boy")        //code always run in finally
        //workings
        //close the file 
        //exit the file 
    }
}

f()
console.log("end")