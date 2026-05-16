let modebtn = document.querySelector("#mode");
let body = document.querySelector("body");
let currmode = "light";

modebtn.addEventListener("click", () => {
  if (currmode === "light") {
    currmode = "dark";
    body.classList.add("dark");
     body.classList.remove("white");
  } else {
    currmode = "light";
    body.classList.add("white");
     body.classList.remove("dark");
  }
  console.log(currmode);
});
