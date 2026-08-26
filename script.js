const jobs = [

    {
        id: 1,
        title: "Frontend Developer",
        company: "TechNova",
        location: "Noida, India",
        type: "Full Time",
        experience: "Fresher",
        salary: "₹4 - 6 LPA",
        skills: ["HTML", "CSS", "JavaScript"]
    },

    {
        id: 2,
        title: "React Developer Intern",
        company: "InnovateX",
        location: "Remote",
        type: "Internship",
        experience: "Fresher",
        salary: "₹15K - 25K/month",
        skills: ["React", "JavaScript", "Git"]
    },

    {
        id: 3,
        title: "UI/UX Designer",
        company: "DesignHub",
        location: "Delhi, India",
        type: "Full Time",
        experience: "1-2 Years",
        salary: "₹5 - 8 LPA",
        skills: ["Figma", "UI Design", "Prototype"]
    },

    {
        id: 4,
        title: "Java Developer",
        company: "FinEdge",
        location: "Gurugram, India",
        type: "Full Time",
        experience: "1-2 Years",
        salary: "₹6 - 10 LPA",
        skills: ["Java", "SQL", "Spring"]
    },

    {
        id: 5,
        title: "Web Developer",
        company: "CloudWorks",
        location: "Remote",
        type: "Remote",
        experience: "Fresher",
        salary: "₹3 - 5 LPA",
        skills: ["HTML", "CSS", "JavaScript"]
    },

    {
        id: 6,
        title: "Software Engineer",
        company: "NextGen Labs",
        location: "Bangalore, India",
        type: "Full Time",
        experience: "2-5 Years",
        salary: "₹10 - 15 LPA",
        skills: ["Python", "SQL", "API"]
    }

];


// Display Jobs

function displayJobs(jobList) {

    const container = document.getElementById("jobContainer");

    container.innerHTML = "";

    if (jobList.length === 0) {

        container.innerHTML =
            "<h3>No jobs found.</h3>";

        return;
    }

    jobList.forEach(job => {

        const card = document.createElement("div");

        card.className = "job-card";

        card.innerHTML = `

            <span class="job-type">
                ${job.type}
            </span>

            <h3>${job.title}</h3>

            <p class="company-name">
                ${job.company}
            </p>

            <p class="job-info">
                📍 ${job.location}
                <br>
                👨‍💻 ${job.experience}
            </p>

            <div class="skills">

                ${job.skills.map(skill =>
                    `<span class="skill">${skill}</span>`
                ).join("")}

            </div>

            <div class="job-bottom">

                <span class="salary">
                    ${job.salary}
                </span>

                <button
                    class="view-btn"
                    onclick="showJob(${job.id})">
                    View Job
                </button>

            </div>
        `;

        container.appendChild(card);

    });

}


// Search Jobs

function searchJobs() {

    const keyword =
        document.getElementById("keyword")
        .value
        .toLowerCase();

    const location =
        document.getElementById("location")
        .value
        .toLowerCase();

    const result = jobs.filter(job =>

        (
            job.title.toLowerCase()
            .includes(keyword)
            ||
            job.company.toLowerCase()
            .includes(keyword)
            ||
            job.skills.join(" ")
            .toLowerCase()
            .includes(keyword)
        )

        &&

        job.location
        .toLowerCase()
        .includes(location)

    );

    displayJobs(result);

    document
        .getElementById("jobs")
        .scrollIntoView({
            behavior: "smooth"
        });
}


// Filters

function filterJobs() {

    const type =
        document.getElementById("jobType").value;

    const experience =
        document.getElementById("experience").value;

    const result = jobs.filter(job =>

        (type === "" || job.type === type)

        &&

        (experience === "" ||
         job.experience === experience)

    );

    displayJobs(result);
}


// Job Details

function showJob(id) {

    const job =
        jobs.find(job => job.id === id);

    const details =
        document.getElementById("jobDetails");

    details.innerHTML = `

        <p class="small-title">
            ${job.type}
        </p>

        <h2>${job.title}</h2>

        <h3>${job.company}</h3>

        <p>📍 ${job.location}</p>

        <p>👨‍💻 Experience:
            ${job.experience}
        </p>

        <p>💰 Salary:
            ${job.salary}
        </p>

        <p>
            <b>Skills:</b>
            ${job.skills.join(", ")}
        </p>

        <form
            class="apply-form"
            onsubmit="applyJob(event, '${job.title}')">

            <input
                type="text"
                placeholder="Your Full Name"
                required>

            <input
                type="email"
                placeholder="Email Address"
                required>

            <input
                type="text"
                placeholder="Resume Link"
                required>

            <button type="submit">
                Apply Now
            </button>

        </form>

    `;

    document.getElementById("jobModal")
        .style.display = "flex";
}


// Close Modal

function closeModal() {

    document.getElementById("jobModal")
        .style.display = "none";
}


// Apply Job

function applyJob(event, jobTitle) {

    event.preventDefault();

    const applications =
        JSON.parse(
            localStorage.getItem("applications") || "[]"
        );

    applications.push({

        job: jobTitle,

        date: new Date()
            .toLocaleDateString(),

        status: "Applied"

    });

    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );

    alert(
        "Application submitted successfully!"
    );

    closeModal();
}


// Dark Mode

document
    .getElementById("darkMode")
    .addEventListener("click", function() {

        document.body.classList.toggle("dark");

        this.textContent =
            document.body.classList.contains("dark")
            ? "☀️"
            : "🌙";

    });


// Initial Jobs

displayJobs(jobs);
