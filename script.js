// AMBAK MANAGEMENT REVIEW
// Dashboard JavaScript

document.addEventListener("DOMContentLoaded", function () {

    console.log("Ambak Management Review Dashboard Loaded");

    // Sample dashboard data
    const dashboardData = {
        totalLeads: 1250,
        qualifiedLeads: 680,
        logins: 320,
        disbursed: 185,
        conversion: 14.8
    };

    // Update dashboard cards if elements exist
    const elements = {
        totalLeads: document.getElementById("totalLeads"),
        qualifiedLeads: document.getElementById("qualifiedLeads"),
        logins: document.getElementById("logins"),
        disbursed: document.getElementById("disbursed"),
        conversion: document.getElementById("conversion")
    };

    if (elements.totalLeads) {
        elements.totalLeads.textContent =
            dashboardData.totalLeads.toLocaleString();
    }

    if (elements.qualifiedLeads) {
        elements.qualifiedLeads.textContent =
            dashboardData.qualifiedLeads.toLocaleString();
    }

    if (elements.logins) {
        elements.logins.textContent =
            dashboardData.logins.toLocaleString();
    }

    if (elements.disbursed) {
        elements.disbursed.textContent =
            dashboardData.disbursed.toLocaleString();
    }

    if (elements.conversion) {
        elements.conversion.textContent =
            dashboardData.conversion + "%";
    }

});
