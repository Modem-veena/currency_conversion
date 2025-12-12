
async function converCurrency() {
     let amount=document.getElementById("amount").value;
    let from=document.getElementById("from").value;
    let to=document.getElementById("to").value;
    const url = `https://currency-converter18.p.rapidapi.com/api/v1/convert?from=${from}&to=${to}&amount=${amount}`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': 'a9cf8fb57fmsh74559148846ca54p199e8fjsnf18a946a0dcd',
		'x-rapidapi-host': 'currency-converter18.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
    if(!response.ok){
        throw new Error("something happend")
    }
	const data = await response.json();
     document.getElementById("result").innerText =
            `Converted Amount: ${data.result.convertedAmount}`;
	console.log(result);
} catch (error) {
	console.error(error);
}
}