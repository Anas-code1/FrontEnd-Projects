const transactionFromEl = document.getElementById("transactionform");

const state={
  earnings:0,
  expense:0,
  net:0,
  transactions:[
  
  ]
}

const renderTransactions = ()=>{
  const transactionContainerEl = document.querySelector('.card');
  const netAmountEl = document.getElementById('netAmount')
  const earningEl = document.getElementById('earning')
  const expenseEl = document.getElementById('expense')
  const transactionsC = state.transactions;
  let earning=0;
  let expense=0;
  let net=0;
  transactionContainerEl.innerHTML="";
  transactionsC.forEach((transaction)=>{
       const {id, amount, text, type}= transaction;
       const isCredit = type ==='credit'? true: false;
       const sign = isCredit ? '+':'-';
       const transactionEl =`
       <div  id=${id} class=" text-black  bg-white flex justify-between  w-[420px] pl-2 pr-2 sm">
          <p>${text}</p>
          <div class="flex">
             <p>${sign} Rs.${amount}</p>
          </div>
        </div>`


 earning += isCredit ? amount : 0;
expense += !isCredit ? amount : 0;
net=earning-expense;

transactionContainerEl.insertAdjacentHTML("afterbegin",transactionEl);
  })


netAmountEl.textContent = net;
earningEl.textContent = earning;
expenseEl.textContent = expense;




}


const addTransaction = (e) => {
    e.preventDefault();
    const isEarn = e.submitter.id === "earnBtn" ? true: false;
  const formData = new FormData(transactionFromEl);
  const tData = {};
  formData.forEach((value,key) => {
    tData[key] = value;
  });
  

  const {amount,text}=tData;

   const transaction={
      id:Math.floor(Math.random()*1000),
      text:text,
      amount: +amount,
      type: isEarn ? "credit": "debit",
   }
  

   state.transactions.push(transaction);
   renderTransactions();


};

transactionFromEl.addEventListener("submit", addTransaction);
