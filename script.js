const loginContainer = document.querySelector(".loginSection");
const signupContainer = document.querySelector(".signupSection");
const signupForm = document.getElementById("signupForm");
const loginForm = document.getElementById("loginForm");
const alreadyUserBtn = document.getElementById("alreadyUser");
const newUserBtn = document.getElementById("newUser");

signupForm.addEventListener("submit", (e)=>{
    e.preventDefault();

    const body = {
        name: e.target[0].value,
        email: e.target[1].value,
        password: e.target[2].value
    }

    fetch("https://instagram-express-app.vercel.app/api/auth/signup", 
        {
            method: "POST",
            headers: {
                "content-type" : "application/json"
            },
            body: JSON.stringify(body)
        }
    ).then((data)=>{
        return data.json();
    }).then((dataJson)=>{
        if(dataJson.success) {
            alert(dataJson.message);
            signupContainer.classList.toggle("hide");
            loginContainer.classList.toggle("hide");
        } else {
            alert(dataJson.message);
        }
    }).catch((error)=>{
        alert("error" + error.message);
    })

})

alreadyUserBtn.addEventListener("click", ()=>{
    signupContainer.classList.toggle("hide");
    loginContainer.classList.toggle("hide");
})

loginForm.addEventListener("submit", (e)=>{
    e.preventDefault();

    const body = {
        email: e.target[0].value,
        password: e.target[1].value
    }

    fetch("https://instagram-express-app.vercel.app/api/auth/login", 
        {
            method: 'POST',
            headers: {
                "content-type" : "application/json"
            },
            body: JSON.stringify(body)
        }
    ).then((data)=>{
        return data.json();
    }).then((dataJson)=>{
        if(dataJson.success) {
            alert(dataJson.message);
            localStorage.setItem("name", dataJson.data.name);
            localStorage.setItem("token", dataJson.data.token);
            window.location.href = "home.html"
        } else {
            alert(dataJson.message);
        }
    }).catch((error)=>{
        alert(error.message);
    })

})

newUserBtn.addEventListener("click", ()=> {
    loginContainer.classList.toggle("hide");
    signupContainer.classList.toggle("hide");
})



