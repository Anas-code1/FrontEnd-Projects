const form =document.querySelector('form')
form.addEventListener('submit',function(e){
    e.preventDefault()
    const height= parseInt(document.querySelector('#height').value)
    const weight= parseInt(document.querySelector('#weight').value)
    const results= document.querySelector('#results')
    const detail= document.querySelector('#detail')
    let  bmi;
    if(height==='' || height<0 || isNaN(height)){
        results.innerHTML="please give  a valid height" 
    }else if(weight==='' || weight<0 || isNaN(weight)){
        results.innerHTML="please give  a valid weight"
    }else{
         bmi= (weight/((height*height)/10000)).toFixed(2)
        results.innerHTML=`<span>${bmi}</span>`
    }
    if(bmi<=18.6){
        detail.innerHTML="under weight"
    }else if(bmi<=24.9){
        detail.innerHTML="Normal Range"
    }
    else{
        detail.innerHTML="over weight"
    }
})