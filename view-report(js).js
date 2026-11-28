const reportsContainer = document.getElementById("reportsContainer");
const reportFilter = document.getElementById("reportFilter");

const reports = JSON.parse(localStorage.getItem("findItReports")) || [];

const params = new URLSearchParams(window.location.search);
const searchQuery = params.get("search")?.trim().toLowerCase() || "";

// DISPLAY AND FILTER REPORTS

function displayReports() {

    const selectedType = reportFilter.value;

    const filteredReports = reports.filter(function(report) {

        const searchableText = [
            report.itemName,
            report.itemCategory,
            report.itemDescription,
            report.itemLocation,
            report.type
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(searchQuery);

        const matchesFilter =
            selectedType === "all" || report.type === selectedType;

        return matchesSearch && matchesFilter;
    });

    reportsContainer.innerHTML = "";

    if (reports.length === 0) {

        reportsContainer.textContent =
            "No reports have been submitted yet.";

        return;
    }

    if (filteredReports.length === 0) {

        reportsContainer.textContent =
            "No matching reports found. Try another search or filter.";

        return;
    }

    filteredReports.forEach(function(report) {

        const card = document.createElement("div");
        card.className = "report-card";

        const title = document.createElement("h3");
        title.textContent = report.itemName;

        const type = document.createElement("span");
        type.className = "report-type " + report.type;

        type.textContent =
            report.type === "lost" ? "Lost Item" : "Found Item";

        const category = document.createElement("p");
        category.textContent = "Category: " + report.itemCategory;

        const description = document.createElement("p");
        description.textContent =
            "Description: " + report.itemDescription;

        const location = document.createElement("p");
        location.textContent = "Location: " + report.itemLocation;

        const date = document.createElement("p");
        date.textContent = "Date: " + report.itemDate;

        const contact = document.createElement("p");
        contact.textContent = "Contact: " + (report.itemContact || "Not provided");

        card.appendChild(title);
        card.appendChild(type);
        card.appendChild(category);
        card.appendChild(description);
        card.appendChild(location);
        card.appendChild(date);
        card.appendChild(contact);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete Report";
        deleteBtn.className = "delete-btn";
        
        deleteBtn.addEventListener("click", function() {

    const confirmDelete = confirm(
        "Are you sure you want to delete this report?"
    );

    if (confirmDelete) {

        const reportIndex = reports.indexOf(report);

        reports.splice(reportIndex, 1);

        localStorage.setItem(
            "findItReports",
            JSON.stringify(reports)
        );

        displayReports();
    }
});
        card.appendChild(deleteBtn);
        
        // EDIT BUTTON
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit Report";
    editBtn.className = "edit-btn";

    editBtn.addEventListener("click", function() {
    const reportIndex = reports.indexOf(report);

    window.location.href = "report.html?edit=" + reportIndex;
});

card.appendChild(editBtn);

        reportsContainer.appendChild(card);

    });
}

// FILTER WHEN DROPDOWN CHANGES

reportFilter.addEventListener("change", displayReports);

// SHOW ALL REPORTS INITIALLY

displayReports();