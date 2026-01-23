let result=document.getElementById('result');
let buttons=document.querySelectorAll('button');
let string="";
let arr=Array.from(buttons);
arr.forEach(button=>{
    button.addEventListener('click',(e)=>{
        if(e.target.innerHTML=='AC'){
            string="";
            result.innerHTML=0;
        }
        else if(e.target.innerHTML=='DEL'){
            string=string.slice(0,-1);
            result.innerHTML=string;
        }
        else if(e.target.innerHTML=='='){
            try{
                string=eval(string);
                result.innerHTML=string;
            }
            catch{
                result.innerHTML="Error";
            }
        }
        else{
            string+=e.target.innerHTML;
            result.innerHTML=string;
        }
        console.log(string);
    })
})
