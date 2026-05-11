let donors = [];

function addDonor() {
    let name = document.getElementById("donorName").value;
    let bloodGroup = document.getElementById("bloodGroup").value;
    let location = document.getElementById("location").value;
    let contact = document.getElementById("contact").value;

    if (name === "" || bloodGroup === "" || location === "" || contact === "") {
        alert("Please fill all donor details");
        return;
    }

    let donor = {
        name: name,
        bloodGroup: bloodGroup,
        location: location,
        contact: contact
    };

    donors.push(donor);

    alert("Donor added successfully");

    document.getElementById("donorName").value = "";
    document.getElementById("bloodGroup").value = "";
    document.getElementById("location").value = "";
    document.getElementById("contact").value = "";

    displayDonors(donors);
}

function searchDonor() {
    let searchGroup = document.getElementById("searchGroup").value;

    if (searchGroup === "") {
        alert("Please select blood group");
        return;
    }

    let filteredDonors = donors.filter(function(donor) {
        return donor.bloodGroup === searchGroup;
    });

    displayDonors(filteredDonors);
}

function displayDonors(donorArray) {
    let donorList = document.getElementById("donorList");
    donorList.innerHTML = "";

    if (donorArray.length === 0) {
        donorList.innerHTML = "<p>No donor found</p>";
        return;
    }

    donorArray.forEach(function(donor) {
        donorList.innerHTML += `
            <div class="donor-card">
                <p><b>Name:</b> ${donor.name}</p>
                <p><b>Blood Group:</b> ${donor.bloodGroup}</p>
                <p><b>Location:</b> ${donor.location}</p>
                <p><b>Contact:</b> ${donor.contact}</p>
            </div>
        `;
    });
}