// const currency = ["INR","USD","EUR","BZD"];

// function selectOpt(){
//     document.querySelectorAll("currency").forEach((el, index) => {
//         el.innerHTML = `<option value="${currency[index]}">${currency[index]}</option>`;
//     });
// }

   
    const currency = ["INR","USD","EUR","BZD"];
    function selectOpt() {
      let selects = document.querySelectorAll("select");
      console.log(selects);
        selects.forEach((select) => {
            console.log(select);
            currency.map((cur) => {
                console.log(cur);
               select.innerHTML += `<option value="${cur}">${cur}</option>`;
            })  
        });
    }

     
    selectOpt();

  async function Converter( amount , currencyone , currencytwo){
    try{
        let res= await fetch(`https://api.exchangerate-api.com/v4/latest/${currencyone}`)
        console.log (res);
        let data = await res.json();
        console.log(data);
        return (amount*data.rates[currencytwo]).toFixed(2);
    }
      catch{
          alert ("conversion failed");
          return "";
      }

    }
    async function convert(event){
      event.preventDefault();
      let amount=document.getElementById("amount").value;
      console.log("amount",amount);
      let currencyone = document.getElementById("currencyone").value;
         console.log("currencyone",currencyone);
      let currencytwo = document.getElementById("currencytwo").value;
         console.log("currencytwo",currencytwo);
      let output = document.getElementById("amountTwo");
      console.log("amountTwo", output);


      if( !amount || amount<=0){
        alert("Please Enter a valid amount");
        return;
      }
 output.value= await Converter(amount , currencyone , currencytwo);
    
    } 

    document.getElementById("currency").addEventListener("submit",convert);
