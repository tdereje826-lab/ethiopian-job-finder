
// ETHIOPIAN JOB FINDER

const STORAGE_KEY = "ethiopianJobs";

// Load saved jobs
let jobs = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
    {
        title: "Accountant",
        company: "Sample Company",
        location: "Addis Ababa",
        type: "Full Time",
        description: "Accounting experience required."
    },
    {
        title: "Web Developer",
        company: "Sample Tech",
        location: "Addis Ababa",
        type: "Full Time",
        description: "Web development skills required."
    },
    {
        title: "Marketing Officer",
        company: "Sample Business",
        location: "Adama",
        type: "Full Time",
        description: "Marketing experience required."
    }
];

// Save jobs
function saveJobs() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
}

// Display jobs
function displayJobs() {

    const adminList = document.getElementById("adminJobs");

    if (!adminList) return;

    adminList.innerHTML = "";

    if (jobs.length === 0) {
        adminList.textContent = "No jobs published yet.";
        return;
    }

    jobs.forEach((job, index) => {

        const card = document.createElement("div");
        card.className = "job-card";

        const title = document.createElement("h3");
        title.textContent = job.title;

        const company = document.createElement("p");
        company.textContent = job.company;

        const location = document.createElement("p");
        location.textContent = job.location;

        const type = document.createElement("p");
        type.textContent = job.type || "Not specified";

        const description = document.createElement("p");
        description.textContent = job.description || "";

        card.append(title, company, location, type, description);

        adminList.appendChild(card);
    });
}

// Publish new job
const jobForm = document.getElementById("jobForm");

if (jobForm) {

    jobForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const title = document.getElementById("jobTitle").value.trim();
        const company = document.getElementById("company").value.trim();
        const location = document.getElementById("jobLocation").value.trim();
        const type = document.getElementById("jobType").value;
        const description = document.getElementById("jobDescription").value.trim();

        if (!title || !company || !location || !type || !description) {
            alert("Please fill all fields.");
            return;
        }

        const newJob = {
            title: title,
            company: company,
            location: location,
            type: type,
            description: description
        };

        jobs.push(newJob);

        saveJobs();

        displayJobs();

        alert("Job published successfully!");

        // Form hin qulqulleessinu.
    });
}

// Search jobs
function searchJobs() {

    const input = document.getElementById("searchInput");

    if (!input) return;

    const keyword = input.value.toLowerCase();

    const results = jobs.filter(job =>
        job.title.toLowerCase().includes(keyword) ||
        job.location.toLowerCase().includes(keyword) ||
        job.company.toLowerCase().includes(keyword)
    );

    const jobList = document.getElementById("jobList");

    if (jobList) {
        jobList.innerHTML = "";

        results.forEach(job => {
            const card = document.createElement("div");
            card.className = "job-card";

            const title = document.createElement("h3");
            title.textContent = job.title;

            const company = document.createElement("p");
            company.textContent = job.company + " | " + job.location;

            card.append(title, company);
            jobList.appendChild(card);
        });
    }
}

// Register user demo
function registerUser() {

    const name = document.getElementById("userName").value;
    const email = document.getElementById("userEmail").value;
    const password = document.getElementById("userPassword").value;

    if (!name || !email || !password) {
        document.getElementById("authMessage").textContent =
            "Please fill all fields.";
        return;
    }

    document.getElementById("authMessage").textContent =
        "Registration demo completed!";
}

// Start
displayJobs();
