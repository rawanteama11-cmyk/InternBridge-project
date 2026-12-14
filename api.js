

const JOB_API =
    "https://www.arbeitnow.com/api/job-board-api";

const jobsContainer =
    document.getElementById("jobs-container");


/* LOAD LIVE JOBS */

async function loadLiveJobs() {

    if (!jobsContainer) return;

    jobsContainer.textContent =
        "Loading live internship and job opportunities...";

    try {

        const response = await fetch(JOB_API);

        if (!response.ok) {
            throw new Error("Unable to fetch jobs");
        }

        const result = await response.json();

        jobsContainer.replaceChildren();

        const jobs = (result.data || []).slice(0, 6);

        if (jobs.length === 0) {
            jobsContainer.textContent =
                "No opportunities are available right now.";
            return;
        }

        jobs.forEach(job => {

            const card = document.createElement("div");
            card.className = "api-job-card";

            const title = document.createElement("h3");
            title.textContent = job.title || "Job Opportunity";

            const company = document.createElement("p");
            company.textContent =
                "Company: " + (job.company_name || "Not specified");

            const location = document.createElement("p");
            location.textContent =
                "Location: " + (job.location || "Not specified");

            const remote = document.createElement("p");
            remote.textContent = job.remote
                ? "Remote opportunity"
                : "On-site / Hybrid opportunity";

            const link = document.createElement("a");
            link.textContent = "View Job Details →";
            link.href = job.url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            card.append(
                title,
                company,
                location,
                remote,
                link
            );

            jobsContainer.appendChild(card);

        });

    } catch (error) {

        console.error("Live API Error:", error);

        jobsContainer.textContent =
            "Unable to load live opportunities. Please try again later.";

    }
}




const refreshButton =
    document.getElementById("refreshJobs");

if (refreshButton) {
    refreshButton.addEventListener("click", loadLiveJobs);
}




loadLiveJobs();
