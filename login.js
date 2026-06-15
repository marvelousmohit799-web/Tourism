document
.getElementById("loginForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let email =
    document.getElementById("email").value;

    let password =
    document.getElementById("password").value;

    let user = JSON.parse(
        localStorage.getItem("user")
    );

    if(
        user &&
        user.email === email &&
        user.password === password
    ){
        alert("Login Successful");

        window.location.href = "index.html";
    }
    else{
        alert("Invalid Credentials");
    }

});