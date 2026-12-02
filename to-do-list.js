const inputbox = document.getElementById("input-box");
const ListContainer = document.getElementById("list-container");
function addtask() {
  if (inputbox.value === "") {
    alert("You Must Write Something!");
  } else {
    let li = document.createElement("li");
    li.innerHTML = inputbox.value;
    ListContainer.appendChild(li);
    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);
  }
  inputbox.value = "";
  savdata();
}

ListContainer.addEventListener(
  "click",
  function (e) {
    if (e.target.tagName === "LI") {
      e.target.classList.toggle("checked");
      savdata();
    } else if (e.target.tagName === "SPAN") {
      e.target.parentElement.remove();
      savdata();
    }
  },
  false,
);

function savdata() {
  localStorage.setItem("data", ListContainer.innerHTML);
}
function showtask() {
  ListContainer.innerHTML = localStorage.getItem("data");
}
showtask();
