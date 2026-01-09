const emailInput = document.getElementById("email");
    const passInput = document.getElementById("password");

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let editIndex = localStorage.getItem("editIndex");
    if (editIndex !== null) {
      editIndex = Number(editIndex);
      emailInput.value = users[editIndex].email;
      passInput.value = users[editIndex].password;
    }

    function addOrUpdate() {
      if (emailInput.value === "" || passInput.value === "") return;

      if (editIndex !== null) {
        
        users[editIndex].email = emailInput.value;
        users[editIndex].password = passInput.value;
        editIndex = null;
        localStorage.removeItem("editIndex");
      } else {
        users.push({email: emailInput.value, password: passInput.value});
      }

      localStorage.setItem("users", JSON.stringify(users));

      emailInput.value = "";
      passInput.value = "";

      window.location.href = "index.html";
    }