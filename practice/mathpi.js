let test =(ele1,ele2)=>{
    setTimeout(()=>{
        console.log(ele1)
        if(ele2){
            ele2()
        }
    },2000)
}

test(1,()=>{
    test(2,()=>{
        test(3,()=>{
            test(4)
        })
    })
})