console.log("Hello, World!");
document.getElementById('downloadResume').addEventListener('click', function() {
    alert("Your resume is downloaded successfully!");
});

const name = "Hayden";
let hasDownloadedResume = false;

function showGreeting(Hayden) {
    return "Hello, my name is " + name + "! Welcome to my portfolio!";

    const greetingMessage = showGreeting(Hayden);
    document.getElementById("greetingSection").textContent = greetingMessage;
}

function daysUntilDeadline(dateString) {
    const today = new Date();
    const dueDate = new Date(dateString);

    const diffInMs = dueDate - today;
    const diffInDays = Math.ceil(diffInMs / (1000 * 60 * 60 * 24));

    return diffInDays;
}

const deadlineText = document.getElementById("projectDeadline").textContent;
const remaining = daysUntilDeadline(deadlineText);

document.getElementById("daysLeft").textContent = remaining;
console.log("Days until deadline:", remaining);

document.getElementById('addSkillButton').addEventListener('click', function() {
    const skillInput = document.getElementById("skillInput");
    const skill = skillInput.value.trim();

    if (skill) {
        const skillsList = document.getElementById("skillsList");
        const li = document.createElement("li");
        li.textContent = skill;
        skillsList.appendChild(li);
        skillInput.value = "";
    }
});

const projectTitles = [
    "Bible App",
    "Weather App",
    "Snowboard App",
];

const projectDescriptions = [
    "A Bible app that allows users to read and search the Bible.",
    "A weather app that provides current weather information based on location.",
    "A snowboard app that tracks snow conditions and provides tips for snowboarders.",
];

const projectDeadlines = [
    "2024-12-31",
    "2024-11-15",
    "2025-01-20",
];

const container = document.getElementById("projectsContainer");

for (let i = 0; i < projectTitles.length; i++) {
    const projectDiv = document.createElement("div");
    projectDiv.className = "project";
    projectDiv.innerHTML = `
        <h2>${projectTitles[i]}</h2>
        <p>${projectDescriptions[i]}</p>
        <p>Deadline: ${projectDeadlines[i]}</p>
    `;
    container.appendChild(projectDiv);
}

let downloadCount = 0;
document.getElementById('downloadResume').addEventListener('click', function() {
    downloadCount++;
    document.getElementById('downloadCountDisplay').textContent = "Downloads: " + downloadCount;
});

const experienceData = [
    {
        role: "Owner",
        company: "PowerSprouts Services",
        duration: "2022 - Present"
    }
];

const educationData = [
    {
        school: "Northern Arizona University",
        degree: "B.S. in Computer Science",
        duration: "2024 - 2028"
    }
];

const navItems = [
    { name: "Skills", target: "#skillsSection" },
    { name: "Projects", target: "#projectsSection" },
    { name: "Education", target: "#educationSection" }
];

