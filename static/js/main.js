const btn = document.getElementById("theme-toggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    btn.innerHTML = "☀️";
}

btn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        btn.innerHTML = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        btn.innerHTML = "🌙";
    }
});