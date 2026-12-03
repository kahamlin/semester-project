function viewProfile(organization){
    if(organization == "Zeta Phi Beta"){
        window.location.href ="zeta.html";
    }else if(organization == "Alpha Kappa Alpha"){
        window.location.href ="aka.html";
    }else if(organization == "Delta Sigma Theta"){
        window.location.href ="delta.html";
    }else if(organization == "Sigma Gamma Rho"){
        window.location.href ="sigma.html";
    }else if(organization == "Phi Beta Sigma"){
        window.location.href ="phi.html";
    }else if(organization == "Kappa Alpha Psi"){
        window.location.href ="kappa.html";
    }else if(organization == "Iota Phi Theta"){
        window.location.href ="iota.html";
    }else if(organization == "Omega Psi Phi"){
        window.location.href ="omega.html";
    }else if(organization == "Alpha Phi Alpha"){
        window.location.href ="alpha.html";
    }
}

function viewOrgs(){
    window.location.href = "organizations.html";
}

function viewEvents(){
    window.location.href = "events.html";
}

// Search and filter functionality for orgs
// Search and filter functionality for orgs

const searchInput = document.querySelector("#orgSearch");
const searchMessage = document.querySelector("#searchMessage");
const organizations = document.querySelectorAll(".card2");
const filterButtons = document.querySelectorAll(".filter-btn");

let currentFilter = "all";

function filterOrganizations() {

    const searchText = searchInput.value.toLowerCase();
    let found = 0;

    organizations.forEach(function(organization) {

        const name = organization.textContent.toLowerCase();
        const category = organization.dataset.category;

        if (name.includes(searchText) &&
            (currentFilter === "all" || category.includes(currentFilter))) {

            organization.style.display = "flex";
            found++;

        } else {

            organization.style.display = "none";

        }

    });

    if (found > 0) {
        searchMessage.textContent = found + " organization(s) found.";
    } else {
        searchMessage.textContent = "No organizations found.";
    }

}

if (searchInput) {

    searchInput.addEventListener("input", filterOrganizations);

    filterButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            currentFilter = button.dataset.filter;

            document.querySelector(".filter-btn.active").classList.remove("active");

            button.classList.add("active");

            filterOrganizations();

        });

    });

    filterOrganizations();

}

// Search functionality for events
const eventSearch = document.getElementById("eventSearch");
const events = document.querySelectorAll(".event");
const eventMessage = document.getElementById("eventMessage");

if (eventSearch) {
    eventSearch.addEventListener("input", function() {
        const searchText = eventSearch.value.toLowerCase();
        let found = 0;

        events.forEach(function(event) {
            const name = event.textContent.toLowerCase();

            if (name.includes(searchText)) {
                event.style.display = "flex";
                found++;
            } else {
                event.style.display = "none";
            }
        });

        if (found === 0) {
            eventMessage.textContent = "No events found.";
        } else {
            eventMessage.textContent = "";
        }
    });
}

const rsvpButtons = document.querySelectorAll(".rsvp-btn");

rsvpButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        if (button.textContent === "RSVP") {
            button.textContent = "RSVP Selected";
        } else {
            button.textContent = "RSVP";
        }
    });
});

//collab interest button
const interestButtons = document.querySelectorAll(".interest-btn");

interestButtons.forEach(button => {

    button.addEventListener("click", function() {

        if (button.textContent.trim() === "I'm Interested") {
            button.textContent = "Interest Selected";
        } else {
            button.textContent = "I'm Interested";
        }

    });

});

//collab request form
const collabForm = document.querySelector("#collabForm");
const yourOrg = document.querySelector("#yourOrg");
const partnerOrg = document.querySelector("#partnerOrg");
const collabMessage = document.querySelector("#collabMessage");

if (collabForm) {

    collabForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (yourOrg.value === partnerOrg.value) {
            collabMessage.textContent = "Select two different organizations.";
        } else {
            collabMessage.textContent = "Collaboration form completed!";
            collabForm.reset();
        }

    });

}

//Holiday API
const holidayForm = document.querySelector("#holidayForm");
const year = document.querySelector("#year");
const holidayMessage = document.querySelector("#holidayMessage");
const holidayResults = document.querySelector("#holidayResults");

if (holidayForm) {

    holidayForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const selectedYear = year.value;

        const url = "https://date.nager.at/api/v3/PublicHolidays/"
            + selectedYear + "/US";

        holidayMessage.textContent = "Loading...";
        holidayResults.textContent = "";

        fetch(url)
            .then(response => response.json())
            .then(data => {

                console.log(data);

                holidayMessage.textContent = "Public Holidays - " + selectedYear;

                data.forEach(function(holiday) {

                 const item = document.createElement("li");
                item.textContent = holiday.localName + " - " + holiday.date;
                holidayResults.appendChild(item);

        });

            })

            .catch(error => {

                console.error(error);

                holidayMessage.textContent = "Unable to load holidays.";

            });

    });

}

// Follow Chapter Button
const followBtn = document.querySelector("#followBtn");

if (followBtn) {

    followBtn.addEventListener("click", function() {

        if (followBtn.textContent === "Follow Chapter") {

            followBtn.textContent = "Following";

        } else {

            followBtn.textContent = "Follow Chapter";

        }

    });

}

// Contact Chapter Button

const contactBtn = document.querySelector("#contactBtn");


    contactBtn.addEventListener("click", function() {

        alert("Chapter contact information coming soon!");

    });

   // Frequently Asked Questions

const faqButtons = document.querySelectorAll(".faq-btn");

faqButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const answer = button.nextElementSibling;

        if (answer.style.display === "block") {

            answer.style.display = "none";

        } else {

            answer.style.display = "block";

        }

    });

});



