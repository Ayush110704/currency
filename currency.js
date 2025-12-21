const currency = [
  "USD","EUR","INR","GBP","JPY","AUD","CAD","CHF","CNY","HKD",
  "NZD","SEK","KRW","SGD","NOK","MXN","BRL","ZAR","RUB","TRY",
  "AED","SAR","QAR","KWD","BHD","OMR","MYR","THB","IDR","PHP",
  "PKR","BDT","LKR","NPR","ILS","PLN","CZK","HUF","DKK","RON"
];

 
const flagMap = {
  USD:"us", EUR:"eu", INR:"in", GBP:"gb", JPY:"jp",
  AUD:"au", CAD:"ca", CHF:"ch", CNY:"cn", HKD:"hk",
  NZD:"nz", SEK:"se", KRW:"kr", SGD:"sg", NOK:"no",
  MXN:"mx", BRL:"br", ZAR:"za", RUB:"ru", TRY:"tr",
  AED:"ae", SAR:"sa", QAR:"qa", KWD:"kw", BHD:"bh",
  OMR:"om", MYR:"my", THB:"th", IDR:"id", PHP:"ph",
  PKR:"pk", BDT:"bd", LKR:"lk", NPR:"np", ILS:"il",
  PLN:"pl", CZK:"cz", HUF:"hu", DKK:"dk", RON:"ro"
};

function selectOpt() {
  let selects = document.querySelectorAll("select");

  selects.forEach((select) => {
    currency.forEach((cur) => {
      select.innerHTML += `<option value="${cur}">${cur}</option>`;
    });
  });

  
  document.getElementById("currencyone").value = "INR";
  document.getElementById("currencytwo").value = "USD";

   
  updateFlag(document.getElementById("currencyone"));
  updateFlag(document.getElementById("currencytwo"));
}

selectOpt();

 
function updateFlag(select) {
  const code = flagMap[select.value] || "un";
  select.style.backgroundImage =
    `url("https://flagcdn.com/w20/${code}.png")`;
}

 
document.getElementById("currencyone")
  .addEventListener("change", e => updateFlag(e.target));

document.getElementById("currencytwo")
  .addEventListener("change", e => updateFlag(e.target));

async function Converter(amount, currencyone, currencytwo) {
  try {
    let res = await fetch(`https://api.exchangerate-api.com/v4/latest/${currencyone}`);
    let data = await res.json();
    return (amount * data.rates[currencytwo]).toFixed(2);
  } catch {
    alert("conversion failed");
    return "";
  }
}

async function convert(event) {
  event.preventDefault();

  let amount = document.getElementById("amount").value;
  let currencyone = document.getElementById("currencyone").value;
  let currencytwo = document.getElementById("currencytwo").value;
  let output = document.getElementById("amountTwo");

  if (!amount || amount <= 0) {
    alert("Please Enter a valid amount");
    return;
  }

  output.value = await Converter(amount, currencyone, currencytwo);
}

document.getElementById("currency")
  .addEventListener("submit", convert);
