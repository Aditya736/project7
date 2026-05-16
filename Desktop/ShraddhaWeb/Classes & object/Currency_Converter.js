const BASE_URL = "https://latest.currency-api.pages.dev/v1/currencies/eur.json";

const dropdown = document.querySelectorAll(".dropdown select");

for (let select of dropdown) {
  for (let currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;

    // default FROM = USD
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = true;
    }

    // default TO = INR
    if (select.name === "to" && currCode === "INR") {
      newOption.selected = true;
    }

    select.append(newOption);
  }

  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode]; // ✅ FIX
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};
