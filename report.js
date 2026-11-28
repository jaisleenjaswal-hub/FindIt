const params = new URLSearchParams(window.location.search);
let type = params.get("type");
const editIndex = params.get("edit");

let reports = JSON.parse(localStorage.getItem("findItReports")) || [];

const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const reportForm = document.getElementById("reportForm");
const formMessage = document.getElementById("formMessage");

// CHECK IF WE ARE EDITING A REPORT

if (editIndex !== null) {

    const existingReport = reports[Number(editIndex)];

    if (existingReport) {

        type = existingReport.type;

        document.getElementById("itemName").value = existingReport.itemName;
        document.getElementById("itemCategory").value = existingReport.itemCategory;
        document.getElementById("itemDescription").value = existingReport.itemDescription;
        document.getElementById("itemLocation").value = existingReport.itemLocation;
        document.getElementById("itemDate").value = existingReport.itemDate;
        document.getElementById("itemContact").value = existingReport.itemContact || "";

        formTitle.textContent = "Edit " + type + " Item Report";
        submitBtn.textContent = "Update Report";
    }

} else if (type === "lost") {

    formTitle.textContent = "Report a Lost Item";
    submitBtn.textContent = "Submit Lost Item Report";

} else if (type === "found") {

    formTitle.textContent = "Report a Found Item";
    submitBtn.textContent = "Submit Found Item Report";
}

// SUBMIT OR UPDATE REPORT

reportForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const itemName = document.getElementById("itemName").value.trim();
    const itemCategory = document.getElementById("itemCategory").value;
    const itemDescription = document.getElementById("itemDescription").value.trim();
    const itemLocation = document.getElementById("itemLocation").value.trim();
    const itemDate = document.getElementById("itemDate").value;
    const itemContact = document.getElementById("itemContact").value.trim();

    const dateInput = document.getElementById("itemDate");
    dateInput.max = new Date().toISOString().split("T")[0];

    // FORM VALIDATION

if (
    itemName === "" ||
    itemCategory === "" ||
    itemDescription === "" ||
    itemLocation === "" ||
    itemDate === "" ||
    itemContact === ""
) {
    formMessage.textContent = "Please fill in all fields.";
    formMessage.style.color = "red";
    return;
}

// CONTACT VALIDATION

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9\s-]{10,15}$/;

if (
    !emailPattern.test(itemContact) &&
    !phonePattern.test(itemContact)
) {
    formMessage.textContent =
        "Enter a valid email address or phone number.";
    formMessage.style.color = "red";
    return;
}

// DATE VALIDATION

const today = new Date().toISOString().split("T")[0];

if (itemDate > today) {
    formMessage.textContent = "Date cannot be in the future.";
    formMessage.style.color = "red";
    return;
}

    // CREATE REPORT OBJECT

    const report = {
        type: type,
        itemName: itemName,
        itemCategory: itemCategory,
        itemDescription: itemDescription,
        itemLocation: itemLocation,
        itemDate: itemDate,
        itemContact: itemContact
    };

    // SAVE OR UPDATE REPORT

    if (editIndex !== null) {

        reports[Number(editIndex)] = report;
        formMessage.textContent = "Report Updated Successfully!";

    } else {

        reports.push(report);
        formMessage.textContent = "Report Submitted Successfully!";
    }

    localStorage.setItem(
        "findItReports",
        JSON.stringify(reports)
    );

    formMessage.style.color = "#1557b0";

    reportForm.reset();

});