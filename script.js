
document.getElementById("btn").addEventListener("click", function(e){
    e.preventDefault()
    const correctusername = "Yassine";
    const correctpassword = "123";

    const entredusername = document.getElementById("username").value ;
    const entredpassword = document.getElementById("password").value ;

    console.log(entredusername);
    console.log(entredpassword);

    const message = document.getElementById("message");

    if (entredusername == correctusername && entredpassword == correctpassword) {
        console.log("true");
        message.style.color = "green";
        message.textContent = "true test";
        
    } else {
        console.log("false")
        message.style.color = "red";
        message.textContent = "false test";
    }
    
} )