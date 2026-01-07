let add = document.getElementById("add")

window.onload = () => {
  const addBtn = document.getElementById("add");

  addBtn.onclick = () => {
    addBtn.style.backgroundColor = "green";
    addBtn.textContent = "✔ Added";

    setTimeout(() => {
      addBtn.style.backgroundColor = "#0d6efd";
      addBtn.textContent = "Add";
    }, 800);
  };
};