const displayGreeting = document.getElementById("displayGreeting");
const displayMessage = document.getElementById("displayMessage");
const logout = document.getElementById("logout");

displayGreeting.innerText = `Welcome, ${localStorage.getItem("name")}`;

fetch("https://instagram-express-app.vercel.app/api/auth/zuku", {
    headers: {
        "Authorization" : `Bearer ${localStorage.getItem("token")}`
    }
}).then((data) => {
    return data.json();
}).then((dataJson) => {
    displayMessage.innerText = dataJson.data.message;
}).catch((error) => {
    alert(error.message)
})

logout.addEventListener("click", () => {
    fetch("https://instagram-express-app.vercel.app/api/auth/logout", {
        method: "DELETE", 
        headers: {
            "Authorization" : `Bearer ${localStorage.getItem("token")}`
        }   
    }).then((data) => {
        return data.json();
    }).then((dataJson) => {
        if(dataJson.success) {
            alert(dataJson.message);
            localStorage.clear();
            window.location.href = "index.html";
        } else {
            alert(dataJson.message);
        }
    }).catch((error) => {
        alert("error" + error.message);
    })
})