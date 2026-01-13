     /* ================= JOB DATA ================= */
        const jobData = [
            { title: "Frontend Developer", company: "Tech Corp", location: "Remote", type: "Full Time" },
            { title: "Java Developer", company: "Code Labs", location: "Bangalore", type: "Part Time" },
            { title: "UI Designer", company: "DesignX", location: "Mumbai", type: "Remote" }
        ];

        /* ================= LOAD JOBS ================= */
        const jobsContainer = document.getElementById("jobs");

        jobData.forEach(job => {
            const card = document.createElement("div");
            card.className = "job-card";
            card.innerHTML = `
    <h4>${job.title}</h4>
    <p>${job.company}</p>
    <p>${job.location}</p>
    <span class="tag">${job.type}</span>
    <button onclick="openModal()">Apply Now</button>
  `;
            jobsContainer.appendChild(card);
        });

        /* ================= MODAL ================= */
        function openModal() {
            document.getElementById("modal").classList.add("active");
        }

        function closeModal() {
            document.getElementById("modal").classList.remove("active");
        }

        function applyJob() {
            alert("Application Submitted Successfully!");
            closeModal();
        }