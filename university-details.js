
// Get university ID from URL
const urlParams = new URLSearchParams(window.location.search);
const universityId = urlParams.get("id");

// Find selected university
const university = window.universities?.find(
    item => item.id === universityId
);

// University details data
window.universityDetails = {

    "vavuniya": {
        description:
            "The University of Vavuniya is located in Pampaimadu, Vavuniya, Sri Lanka. It provides higher education through several academic faculties.",

        faculties: [
            {
                name: "Faculty of Applied Science",
                departments: "Physical Science, Bio Science"
            },
            {
                name: "Faculty of Business Studies",
                departments: "Accountancy and Finance, Project Management, Business Economics"
            },
            {
                name: "Faculty of Technological Studies",
                departments: "Information and Communication Technology, Engineering Technology, Bio Systems Technology"
            }
        ],

        degrees: [
            {
                name: "Bachelor of Information and Communication Technology (Hons)",
                description: "BICT (Hons)"
            },
            {
                name: "Bachelor of Business Management (Hons)",
                description: "BBM (Hons)"
            },
            {
                name: "Bachelor of Applied Science (Hons)",
                description: "BASc (Hons)"
            }
        ],

        semesters: {
            "Semester 1": [
                "Introduction to Information Technology",
                "Fundamentals of Programming",
                "Mathematics",
                "Communication Skills"
            ],

            "Semester 2": [
                "Object Oriented Programming",
                "Database Fundamentals",
                "Computer Systems",
                "Web Development Fundamentals"
            ],

            "Semester 3": [
                "Data Structures",
                "Software Engineering",
                "Computer Networks",
                "Human Computer Interaction"
            ],

            "Semester 4": [
                "Advanced Programming",
                "Database Management Systems",
                "Operating Systems",
                "Web Application Development"
            ],

            "Semester 5": [
                "Advanced Database Systems",
                "Mobile Application Development",
                "Information Security",
                "Project Management"
            ],

            "Semester 6": [
                "Cloud Computing",
                "Artificial Intelligence Fundamentals",
                "Software Testing",
                "Research Methods"
            ],

            "Semester 7": [
                "Final Year Project",
                "Professional Practice",
                "Advanced Computing Topics"
            ],

            "Semester 8": [
                "Final Year Project",
                "Industrial Training",
                "Project Presentation"
            ]
        }
    }

};


// HTML elements
const nameElement = document.getElementById("universityName");
const locationElement = document.getElementById("universityLocation");
const descriptionElement = document.getElementById("universityDescription");

const websiteElement = document.getElementById("officialWebsite");
const vleElement = document.getElementById("vleWebsite");

const facultyContainer = document.getElementById("facultyContainer");
const degreeContainer = document.getElementById("degreeContainer");
const semesterContainer = document.getElementById("semesterContainer");
const subjectContainer = document.getElementById("subjectContainer");

const notAvailable = document.getElementById("notAvailable");
const subjectNote = document.getElementById("subjectNote");


// Show message if university does not exist
if (!university) {

    nameElement.textContent = "University Not Found";
    locationElement.textContent = "";
    descriptionElement.textContent =
        "The requested university could not be found.";

    notAvailable.hidden = false;

    facultyContainer.innerHTML = "";
    degreeContainer.innerHTML = "";
    semesterContainer.innerHTML = "";
    subjectContainer.innerHTML = "";

} else {

    // Display university basic information
    nameElement.textContent = university.name;
    locationElement.textContent =
        university.location + " | " + university.province + " Province";

    websiteElement.href = university.website;
    vleElement.href = university.vle;


    // Get detailed information
    const details = window.universityDetails[university.id];


    // If detailed information is unavailable
    if (!details) {

        descriptionElement.textContent =
            "Visit the official website for verified information about " +
            university.name + ".";

        notAvailable.hidden = false;

        facultyContainer.innerHTML = "";
        degreeContainer.innerHTML = "";
        semesterContainer.innerHTML = "";
        subjectContainer.innerHTML = "";

    } else {

        notAvailable.hidden = true;

        // Display description
        descriptionElement.textContent = details.description;


        // Display faculties
        details.faculties.forEach(faculty => {

            const card = document.createElement("div");
            card.className = "faculty-card";

            const title = document.createElement("h3");
            title.textContent = faculty.name;

            const description = document.createElement("p");
            description.textContent =
                "Departments / Study Areas: " + faculty.departments;

            card.appendChild(title);
            card.appendChild(description);

            facultyContainer.appendChild(card);

        });


        // Display degree programmes
        details.degrees.forEach(degree => {

            const card = document.createElement("div");
            card.className = "degree-card";

            const title = document.createElement("h3");
            title.textContent = degree.name;

            const description = document.createElement("p");
            description.textContent = degree.description;

            card.appendChild(title);
            card.appendChild(description);

            degreeContainer.appendChild(card);

        });


        // Display semester buttons
        const semesters = details.semesters;

        subjectNote.textContent =
            "The subjects below are illustrative sample content, not an official verified curriculum. Confirm subjects with the relevant faculty.";

        Object.keys(semesters).forEach((semester, index) => {

            const button = document.createElement("button");

            button.className = "semester-btn";
            button.textContent = semester;

            button.addEventListener("click", function () {

                // Remove active class from all buttons
                document.querySelectorAll(".semester-btn").forEach(btn => {
                    btn.classList.remove("active");
                });

                // Add active class to selected button
                button.classList.add("active");

                // Display subjects
                displaySubjects(semester, semesters[semester]);

            });

            semesterContainer.appendChild(button);

            // Automatically select first semester
            if (index === 0) {
                button.click();
            }

        });

    }

}


// Display semester subjects
function displaySubjects(semester, subjects) {

    subjectContainer.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = semester;

    const list = document.createElement("ul");

    subjects.forEach(subject => {

        const item = document.createElement("li");
        item.textContent = subject;

        list.appendChild(item);

    });

    subjectContainer.appendChild(heading);
    subjectContainer.appendChild(list);

}
