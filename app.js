const input = document.querySelector("input")
function random() {
    const str = "0123456789"
    let result = "";
    result = str.charAt(Math.floor(Math.random() * str.length));
    return result;
}
let res = random();
console.log("Random:", res);
input.addEventListener("change", (e) => {
    if (input.value === res) {
        alert("Topdingiz 🥳🎉")
        window.location.reload();
    } else {
        alert("Kechirasiz siz o'yinda mag'lub bo'ldingiz ❌")
        window.location.reload();
    }
})