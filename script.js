const searchInput = document.getElementById("searchInput");
const lostBtn = document.getElementById("lostBtn");
const foundBtn = document.getElementById("foundBtn");

console.log("Search input:", searchInput);
console.log("Lost button:", lostBtn);
console.log("FoundBtn:", foundBtn);

lostBtn.addEventListener("click", function () {window.location.href="report.html?type=lost";});

foundBtn.addEventListener("click", function () {window.location.href="report.html?type=found";});

searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        const query = searchInput.value.trim();

        if (query === "") {
            alert("Please enter an item to search for.");
        } else {
            window.location.href =
                "view-report.html?search=" + encodeURIComponent(query);
        }
    }
});

console.log("Javascript loaded successfully!");