let container = document.getElementById("container");
let text = document.getElementById("text");
let signup = false;

function toggleForm() {
    container.classList.toggle("active");

    if (!signup) {
        text.innerHTML = `
            <h1>Welcome Back!</h1>
            <p>To keep connected with us please login</p>
            <button onclick="toggleForm()">SIGN IN</button>
        `;
        signup = true;
    } else {
        text.innerHTML = `
            <h1>Hello, Friend!</h1>
            <p>Enter your personal details and start journey with us</p>
            <button onclick="toggleForm()">SIGN UP</button>
        `;
        signup = false;
    }
}