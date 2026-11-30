const city = "პარიზი";
const info = document.querySelector("#info");
info.textContent = `ჩემი ქალაქია ${city}`;
const country = "საფრანგეთი";
const countryInfo = document.querySelector("#country");
countryInfo.textContent = `ქვეყანა: ${country}`;
const visitorInput = document.querySelector("#visitor");
const greeting = document.querySelector("#greeting");
const visitorName = visitorInput.value.trim();

visitorInput.addEventListener("input", function () {
    const visitorName = visitorInput.value.trim();

    if (!visitorName) {
        greeting.textContent = "";
        return;
    }

    greeting.textContent = `კეთილი იყოს შენი მობრძანება, ${visitorName}!`;
});
const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const visitorName = visitorInput.value.trim();
        if (!visitorName) {
        greeting.textContent = "შეიყვანე სახელი.";
        return;
    }
    greeting.textContent = `${visitorName}, ფორმა შევსებულია!`;
});