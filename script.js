
const app = document.getElementById("app");

let currentPage = "login";
let historyStack = [];
let selectedCompany = "Microsoft";
let selectedFilter = "All";
let uploadedCV = null;

let applications = [
    {
        company: "Microsoft",
        role: "Software Engineering Intern",
        status: "Accepted",
        date: "12 Nov 2026"
    },
    {
        company: "Vodafone",
        role: "Data Analyst Intern",
        status: "Rejected",
        date: "2 Nov 2026"
    }
];

const companies = {
    Microsoft: {
        name: "Microsoft",
        role: "Software Engineering Intern",
        duration: "2 Months",
        location: "Cairo / Hybrid",
        deadline: "15 Dec 2026",
        about: "Join Microsoft as a Software Engineering Intern and work on real-world projects, building and improving software solutions with experienced engineers.",
        responsibilities: [
            "Develop and test software features.",
            "Collaborate with engineering teams.",
            "Use Git and version control.",
            "Solve technical problems."
        ],
        requirements: [
            "Currently enrolled in a Bachelor's degree.",
            "Basic knowledge of Java or Python.",
            "Problem-solving skills.",
            "Good communication skills."
        ],
        skills: ["Java", "Python", "SQL"]
    },

    Vodafone: {
        name: "Vodafone Egypt",
        role: "Data Analyst Intern",
        duration: "3 Months",
        location: "Cairo / Hybrid",
        deadline: "1 Dec 2026",
        about: "Join Vodafone Egypt as a Data Analyst Intern and help transform data into meaningful business insights.",
        responsibilities: [
            "Collect and organize data.",
            "Analyze datasets.",
            "Create dashboards and reports.",
            "Support business teams."
        ],
        requirements: [
            "Currently enrolled in a Bachelor's degree.",
            "Basic knowledge of Excel and SQL.",
            "Power BI knowledge is a plus.",
            "Analytical thinking skills."
        ],
        skills: ["Excel", "SQL", "Power BI"]
    }
};

// NAVIGATION

function navigate(page) {
    historyStack.push(currentPage);
    currentPage = page;
    render();
}

function goBack() {
    currentPage = historyStack.pop() || "dashboard";
    render();
}

function selectCompany(company) {
    selectedCompany = company;
    navigate("details");
}

// LOGO

function logo() {
    return `
        <div class="brand">
            Intern<span>Bridge</span>
        </div>
    `;
}

function backButton() {
    return `
        <button class="back-btn" onclick="goBack()">
            ‹
        </button>
    `;
}

function companyLogo(company) {
    if (company === "Microsoft") {
        return `
            <div class="company-logo">
                <div class="microsoft-logo">
                    <i></i><i></i>
                    <i></i><i></i>
                </div>
            </div>
        `;
    }

    return `
        <div class="company-logo">
            <div class="vodafone-logo"></div>
        </div>
    `;
}

function footer(active) {
    return `
        <nav class="footer">

            <button type="button"
                class="${active === "home" ? "active" : ""}"
                onclick="navigate('dashboard')">
                <span>⌂</span>
                Home
            </button>

            <button type="button"
                class="${active === "internships" ? "active" : ""}"
                onclick="navigate('companies')">
                <span>⌕</span>
                Internships
            </button>

            <button type="button"
                class="${active === "applications" ? "active" : ""}"
                onclick="navigate('applications')">
                <span>▤</span>
                Applications
            </button>

            <button type="button"
                class="${active === "cv" ? "active" : ""}"
                onclick="navigate('cv')">
                <span>♙</span>
                CV
            </button>

        </nav>
    `;
}

// 1. LOGIN PAGE


function loginPage() {
    return `
        <div class="login-container">

            <div class="giu-logo-container">
                <img
                    src="https://cdn.brandfetch.io/idkT19VC_Z/w/300/h/72/theme/dark/logo.png?c=1bxid64Mup7aczewSAYMX&t=1777891296543"
                    alt="German International University Logo"
                    class="giu-logo"
                >
            </div>

            <div class="graduation-icon">
                🎓
            </div>

            ${logo()}

            <p class="subtitle">
                Your Internship Gateway at GIU
            </p>

            <input
                class="input-field"
                type="text"
                placeholder="Email or Username"
                id="loginEmail"
            >

            <input
                class="input-field"
                type="password"
                placeholder="Password"
                id="loginPassword"
            >

            <button class="primary-btn"
                onclick="navigate('type')">
                Login
            </button>

        </div>
    `;
}


function userTypePage() {
    return page(`
        ${backButton()}

        ${logo()}

        <h2 class="title">
            Choose User Type
        </h2>

        <p class="subtitle">
            Tell us how you're connected to GIU
        </p>

        <button class="type-card"
            onclick="navigate('companies')">

            🎓
            TA & Postgraduate

            <span class="arrow">›</span>

        </button>

        <button class="type-card"
            onclick="navigate('cv')">

            👤
            Student

            <span class="arrow">›</span>

        </button>

    `, "home");
}


function companiesPage() {
    return page(`
        ${backButton()}
        ${logo()}

        <h2 class="title">Company Information</h2>

        <p class="subtitle">
            Select a company to explore its internship opportunities
        </p>

        <input
            class="input-field"
            placeholder="Search company name"
            oninput="searchCompanies(this.value)"
        >

        <div id="companyList">

            <button class="company-card"
                data-name="Microsoft"
                onclick="selectCompany('Microsoft')">

                ${companyLogo("Microsoft")}

                <div class="company-info">
                    <strong>Microsoft</strong>
                    <p>Software Engineering Intern</p>
                </div>

                <span class="arrow">›</span>
            </button>

            <button class="company-card"
                data-name="Vodafone"
                onclick="selectCompany('Vodafone')">

                ${companyLogo("Vodafone")}

                <div class="company-info">
                    <strong>Vodafone Egypt</strong>
                    <p>Data Analyst Intern</p>
                </div>

                <span class="arrow">›</span>
            </button>

        </div>
    `, "internships");
}


function searchCompanies(value) {
    document.querySelectorAll("[data-name]").forEach(card => {
        card.style.display =
            card.dataset.name.toLowerCase().includes(value.toLowerCase())
                ? "flex"
                : "none";
    });
}

// 4. CV BUILDER

function cvPage() {
    return page(`
        ${backButton()}

        ${logo()}

        <h2 class="title">
            CV Builder
        </h2>

        <p class="subtitle">
            Create your professional CV
        </p>

        <div class="section-card">

            <div class="section-heading">
                Personal Information
            </div>

            <label>Full Name</label>
            <input class="input-field"
                id="fullName"
                placeholder="Your full name">

            <label>Email</label>
            <input class="input-field"
                id="email"
                placeholder="Your email">

            <label>Phone Number</label>
            <input class="input-field"
                id="phone"
                placeholder="+20">

            <div class="section-heading">
                Education
            </div>

            <label>University</label>
            <input class="input-field"
                id="university"
                value="German International University">

            <label>Major</label>
            <input class="input-field"
                id="major"
                value="Business Informatics">

            <label>Academic Year</label>
            <input class="input-field"
                id="year"
                placeholder="Your academic year">

            <label>GPA</label>
            <input class="input-field"
                id="gpa"
                placeholder="Your GPA">

            <div class="section-heading">
                Skills
            </div>

            <input class="input-field"
                id="skills"
                placeholder="Java, Excel, SQL, Power BI">

        </div>

        <button class="primary-btn"
            onclick="saveCV()">
            Next
        </button>
    `, "cv");
}

function saveCV() {
    const fields = [
        "fullName",
        "email",
        "phone",
        "university",
        "major",
        "year",
        "gpa",
        "skills"
    ];

    const data = {};

    fields.forEach(id => {
        data[id] = document.getElementById(id)?.value || "";
    });

    localStorage.setItem("internbridgeCV", JSON.stringify(data));

    navigate("dashboard");
}

// 5 & 6. INTERNSHIP DETAILS

function detailsPage() {
    const company = companies[selectedCompany];

    return page(`
        ${backButton()}

        ${logo()}

        <h2 class="title">
            Internship Details
        </h2>

        <div class="company-details">

            ${companyLogo(selectedCompany)}

            <div>
                <strong>${company.name}</strong>
                <p>${company.role}</p>
            </div>

        </div>

        <div class="section-card">

            <div class="section-heading">
                Internship Information
            </div>

            <p>Location: ${company.location}</p>
            <p>Duration: ${company.duration}</p>
            <p>Deadline: ${company.deadline}</p>

        </div>

        <div class="section-card">

            <div class="section-heading">
                About the Role
            </div>

            <p>${company.about}</p>

        </div>

        <div class="section-card">

            <div class="section-heading">
                Responsibilities
            </div>

            <ul>
                ${company.responsibilities.map(item =>
                    `<li>${item}</li>`
                ).join("")}
            </ul>

        </div>

        <div class="section-card">

            <div class="section-heading">
                Requirements
            </div>

            <ul>
                ${company.requirements.map(item =>
                    `<li>${item}</li>`
                ).join("")}
            </ul>

        </div>

        <div class="section-card">

            <div class="section-heading">
                Key Skills
            </div>

            <div class="skill-list">
                ${company.skills.map(skill =>
                    `<span class="skill">${skill}</span>`
                ).join("")}
            </div>

        </div>

        <button class="primary-btn"
            onclick="navigate('apply')">
            Apply for Internship
        </button>

    `, "internships");
}

// 7 & 8. APPLY PAGE

function applyPage() {
    const company = companies[selectedCompany];

    return page(`
        ${backButton()}

        ${logo()}

        <h2 class="title">
            Apply for Internship
        </h2>

        <div class="company-details">

            ${companyLogo(selectedCompany)}

            <div>
                <strong>${company.name}</strong>
                <p>${company.role}</p>
            </div>

        </div>

        <div class="notice">
            Upload your CV and add a short cover letter
            to complete your application.
        </div>

        <div class="section-card">

            <h3>Upload CV *</h3>

            <div class="upload-box">

                Select your CV (PDF)

                <input type="file"
                    id="cvUpload"
                    accept=".pdf"
                    onchange="checkCV(this)">

                <p id="fileName"></p>

            </div>

            <h3>Cover Letter</h3>

            <textarea
                class="input-field"
                id="coverLetter"
                maxlength="500"
                placeholder="Write your cover letter...">
            </textarea>

        </div>

        <button class="primary-btn"
            onclick="submitApplication()">
            Submit Application
        </button>

    `, "internships");
}

function checkCV(input) {
    const file = input.files[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
        alert("Please upload a PDF file.");
        input.value = "";
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert("Maximum file size is 5 MB.");
        input.value = "";
        return;
    }

    uploadedCV = file;

    document.getElementById("fileName").textContent = file.name;
}

function submitApplication() {

    const fileInput = document.getElementById("cvUpload");
    const file = fileInput.files[0];

    if (!file) {
        alert("Please upload your CV first.");
        return;
    }

    if (file.type !== "application/pdf") {
        alert("Please upload a PDF file.");
        return;
    }

    applications.push({
        company: selectedCompany,
        role: companies[selectedCompany].role,
        status: "Pending",
        date: new Date().toLocaleDateString()
    });

    uploadedCV = null;

    alert("Your application has been submitted successfully!");

    navigate("dashboard");
}

// 9. DASHBOARD

function dashboardPage() {
    return page(`
        ${logo()}

        <h2 class="title">
            Dashboard
        </h2>

        <div class="dashboard-welcome">
            Welcome to InternBridge!
        </div>

        <div class="quick-grid">

            <button class="quick-card"
                onclick="navigate('companies')">

                <span>⌕</span>
                Find Internships

            </button>

            <button class="quick-card"
                onclick="navigate('applications')">

                <span>▤</span>
                My Applications

            </button>

            <button class="quick-card"
                onclick="navigate('cv')">

                <span>♙</span>
                My CV

            </button>

        </div>

        <div class="row-between">
            <h3>Latest Internships</h3>

            <button class="secondary-btn"
                onclick="navigate('companies')">
                See All
            </button>
        </div>

        <div class="job-card">

            ${companyLogo("Microsoft")}

            <div class="job-info">
                <strong>Software Engineering Intern</strong>
                Microsoft
            </div>

            <button class="secondary-btn"
                onclick="selectCompany('Microsoft')">
                View
            </button>

        </div>

        <div class="job-card">

            ${companyLogo("Vodafone")}

            <div class="job-info">
                <strong>Data Analyst Intern</strong>
                Vodafone
            </div>

            <button class="secondary-btn"
                onclick="selectCompany('Vodafone')">
                View
            </button>

        </div>

    `, "home");
}

// 10. MY APPLICATIONS

function applicationsPage() {
    const filtered = selectedFilter === "All"
        ? applications
        : applications.filter(item =>
            item.status === selectedFilter
        );

    return page(`
        ${backButton()}

        ${logo()}

        <h2 class="title">
            My Applications
        </h2>

        <p class="subtitle">
            Track the status of your applications
        </p>

        <div class="status-tabs">

            ${["All", "Pending", "Accepted", "Rejected"].map(status => `
                <button
                    class="${selectedFilter === status ? "active" : ""}"
                    onclick="changeFilter('${status}')">
                    ${status}
                </button>
            `).join("")}

        </div>

        <div>

            ${filtered.length === 0
                ? `<div class="empty">No applications found.</div>`
                : filtered.map(item => `
                    <div class="application-card"
                        ${item.status === "Accepted"
                            ? `onclick="navigate('interview')"`
                            : ""}>

                        ${companyLogo(item.company)}

                        <div class="application-info">

                            <strong>${item.role}</strong>

                            <p>${item.company}</p>

                            <small>Applied: ${item.date}</small>

                        </div>

                        <span class="status ${
                            item.status.toLowerCase()
                        }">
                            ${item.status}
                        </span>

                    </div>
                `).join("")
            }

        </div>

    `, "applications");
}

function changeFilter(filter) {
    selectedFilter = filter;
    render();
}

// 11. INTERVIEW DATE

function interviewPage() {
    return page(`
        ${backButton()}

        <h2 class="title" style="color:#282326">
            Interview Date
        </h2>

        <div class="status-tabs">
            <button class="active">Upcoming (2)</button>
            <button>Past (0)</button>
        </div>

        <div class="interview-card">

            <div style="display:flex;gap:12px;align-items:center">

                ${companyLogo("Microsoft")}

                <div>
                    <strong>Software Engineering Intern</strong>
                    <p>Microsoft</p>
                </div>

            </div>

            <hr style="border:0;border-top:1px solid #BD9AA2;margin:15px 0">

            <p>▣ <strong>Date:</strong> Sat, 12 Dec 2026</p>

            <p>◷ <strong>Time:</strong> 10:30 AM</p>

            <p>▣ <strong>Platform:</strong> Microsoft Teams</p>

            <p>♧ <strong>Location:</strong> Online</p>

        </div>

        <div class="section-card">

            <div class="section-heading">
                Interview Details
            </div>

            <p>Interviewer: HR Team</p>
            <p>Duration: 30 Minutes</p>
            <p>Prepare your CV and portfolio.</p>

        </div>

        <button class="primary-btn"
            onclick="alert('Interview link will be available soon.')">
            Join Interview
        </button>

        <button class="secondary-btn"
            style="width:100%;margin-top:10px"
            onclick="alert('Calendar integration will be added.')">
            Add to Calendar
        </button>

    `, "applications");
}

// RENDER ALL 11 SCREENS

function render() {

    const pages = {
        login: loginPage,
        type: userTypePage,
        companies: companiesPage,
        cv: cvPage,
        details: detailsPage,
        apply: applyPage,
        dashboard: dashboardPage,
        applications: applicationsPage,
        interview: interviewPage
    };

    app.innerHTML = pages[currentPage]();
}

render();
