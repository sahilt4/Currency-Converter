const dropdowns = document.querySelectorAll(".ft select")
const BASE_URL ="https://api.frankfurter.app/latest?from=";
const btn = document.querySelector(".cal")
const fromcurr = document.querySelector(".from")
const tocurr = document.querySelector(".to")  
for (let select of dropdowns){
    for(currcode in countryList){
        let newopt = document.createElement("option")
        newopt.innerText = currcode
        newopt.value = currcode
        select.append(newopt)
        if (select.name == "from" && currcode == "USD") {
            newopt.selected = "selected"
        }
        else if(select.name == "to" && currcode == "INR"){
            newopt.selected = "selected"
        }
    }
    select.addEventListener("change",(evt) => {
            updateflag(evt.target)
    }
    )
}

const updateflag = (element) => {
    let currcode = element.value
    
    let countcode = countryList[currcode]
    
    
    let newsrclink = `https://flagsapi.com/${countcode}/flat/64.png`
    let img = element.parentElement.querySelector("img")
    img.src = newsrclink
}

btn.addEventListener("click",async(evt) => {
    let amt = document.querySelector(".amt")
    let amtval = amt.value
    
    if(amtval == "" || amtval < 1){
        amtval= 1
        amt.value = "1"
    }
    
    // console.log(fromcurr.value,tocurr.value);
    const new_url = `${BASE_URL}${fromcurr.value}&to=${tocurr.value}`
    
    console.log(new_url);
    let response = await fetch(new_url)
    let data = await response.json()
    console.log(data);
    // console.log(data.amount);
    let rate = data.rates[tocurr.value]
    let price = amt.value * rate
    const result = document.querySelector(".result")
    result.textContent = `${amt.value} ${fromcurr.value} = ${price} ${tocurr.value}`
    console.log(price);
    
    
    
    
}
)