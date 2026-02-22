function updateTime() {
    const now = new Date();
    const time = now.toLocaleTimeString();
    const date = now.toDateString();

    document.getElementById("time").textContent = time;
    document.getElementById("date").textContent = date;
}

setInterval(updateTime, 1000);
updateTime();

function setMood(mood) {
    let background;

    if (mood === "happy") {
        background = "linear-gradient(to right, #fbc2eb, #a6c1ee)";
    } else if (mood === "focus") {
        background = "linear-gradient(to right, #4facfe, #00f2fe)";
    } else if (mood === "calm") {
        background = "linear-gradient(to right, #43e97b, #38f9d7)";
    }

    document.body.style.background = background;

    chrome.storage.local.set({ selectedMood: mood });
}

chrome.storage.local.get("selectedMood", function(data) {
    if (data.selectedMood) {
        setMood(data.selectedMood);
    }
});

document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("happyBtn").addEventListener("click", function() {
        setMood("happy");
    });

    document.getElementById("focusBtn").addEventListener("click", function() {
        setMood("focus");
    });

    document.getElementById("calmBtn").addEventListener("click", function() {
        setMood("calm");
    });

});