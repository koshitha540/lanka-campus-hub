
window.universities = [
    {
        id: "colombo",
        name: "University of Colombo",
        location: "Colombo",
        province: "Western",
        image: "images/colombo.jpg",
        website: "https://cmb.ac.lk/",
        vle: "https://cmb.ac.lk/lms/",
        vleNote: "Select your faculty's LMS."
    },
    {
        id: "peradeniya",
        name: "University of Peradeniya",
        location: "Peradeniya",
        province: "Central",
        image: "images/peradeniya.jpg",
        website: "https://www.pdn.ac.lk/",
        vle: "https://www.pdn.ac.lk/faq",
        vleNote: "Check the faculty LMS information."
    },
    {
        id: "sri-jayewardenepura",
        name: "University of Sri Jayewardenepura",
        location: "Gangodawila, Nugegoda",
        province: "Western",
        image: "images/sri-jayewardenepura.jpg",
        website: "https://www.sjp.ac.lk/",
        vle: "https://eng.sjp.ac.lk/cm/index.php",
        vleNote: "Engineering faculty LMS."
    },
    {
        id: "kelaniya",
        name: "University of Kelaniya",
        location: "Kelaniya",
        province: "Western",
        image: "images/kelaniya.jpg",
        website: "https://www.kln.ac.lk/",
        vle: "https://ekel.kln.ac.lk/login/index.php",
        vleNote: "e-Kelaniya LMS."
    },
    {
        id: "moratuwa",
        name: "University of Moratuwa",
        location: "Katubedda, Moratuwa",
        province: "Western",
        image: "images/moratuwa.jpg",
        website: "https://uom.lk/",
        vle: "https://itum.mrt.ac.lk/cites/it-support",
        vleNote: "Official IT support information."
    },
    {
        id: "jaffna",
        name: "University of Jaffna",
        location: "Thirunelvely, Jaffna",
        province: "Northern",
        image: "images/jaffna.jpg",
        website: "https://www.jfn.ac.lk/",
        vle: "https://lms.jfn.ac.lk/lms-new/",
        vleNote: "University LMS."
    },
    {
        id: "ruhuna",
        name: "University of Ruhuna",
        location: "Wellamadama, Matara",
        province: "Southern",
        image: "images/ruhuna.jpg",
        website: "https://www.ruh.ac.lk/",
        vle: "https://www.mgt.ruh.ac.lk/index.php/login",
        vleNote: "Management faculty LMS."
    },
    {
        id: "eastern",
        name: "Eastern University, Sri Lanka",
        location: "Vantharumoolai, Chenkalady",
        province: "Eastern",
        image: "images/eastern.jpg",
        website: "https://www.esn.ac.lk/",
        vle: "https://itc.tc.esn.ac.lk/services/",
        vleNote: "IT Centre services information."
    },
    {
        id: "south-eastern",
        name: "South Eastern University of Sri Lanka",
        location: "Oluvil",
        province: "Eastern",
        image: "images/south-eastern.jpg",
        website: "https://www.seu.ac.lk/",
        vle: "https://www.seu.ac.lk/virtual_learning.php",
        vleNote: "Virtual learning information."
    },
    {
        id: "rajarata",
        name: "Rajarata University of Sri Lanka",
        location: "Mihintale",
        province: "North Central",
        image: "images/rajarata.jpg",
        website: "https://www.rjt.ac.lk/",
        vle: "https://cits.rjt.ac.lk/services/lms/",
        vleNote: "LMS information."
    },
    {
        id: "sabaragamuwa",
        name: "Sabaragamuwa University of Sri Lanka",
        location: "Belihuloya",
        province: "Sabaragamuwa",
        image: "images/sabaragamuwa.jpg",
        website: "https://www.sab.ac.lk/",
        vle: "https://lms.sab.ac.lk/",
        vleNote: "University LMS."
    },
    {
        id: "wayamba",
        name: "Wayamba University of Sri Lanka",
        location: "Kuliyapitiya",
        province: "North Western",
        image: "images/wayamba.jpg",
        website: "https://www.wyb.ac.lk/",
        vle: "https://lmsk.wyb.ac.lk/",
        vleNote: "University LMS."
    },
    {
        id: "uva-wellassa",
        name: "Uva Wellassa University",
        location: "Badulla",
        province: "Uva",
        image: "images/uva-wellassa.jpg",
        website: "https://www.uwu.ac.lk/",
        vle: "https://www.uwu.ac.lk/cms/",
        vleNote: "CMS information."
    },
    {
        id: "vavuniya",
        name: "University of Vavuniya",
        location: "Pampaimadu, Vavuniya",
        province: "Northern",
        image: "images/vavuniya.jpg",
        website: "https://www.vau.ac.lk/",
        vle: "https://www.vau.ac.lk/virtual-learning-environment/",
        vleNote: "University VLE information."
    },
    {
        id: "wickramarachchi",
        name: "Gampaha Wickramarachchi University of Indigenous Medicine",
        location: "Yakkala, Gampaha",
        province: "Western",
        image: "images/wickramarachchi.jpg",
        website: "https://gwu.ac.lk/",
        vle: "https://gwu.ac.lk/",
        vleNote: "Check the university website for LMS details."
    },
    {
        id: "visual-performing-arts",
        name: "University of the Visual and Performing Arts",
        location: "Colombo 07",
        province: "Western",
        image: "images/visual-performing-arts.jpg",
        website: "https://www.vpa.ac.lk/",
        vle: "https://www.vpa.ac.lk/",
        vleNote: "Check the university website for LMS details."
    },
    {
        id: "open-university",
        name: "The Open University of Sri Lanka",
        location: "Nawala, Nugegoda",
        province: "Western",
        image: "images/open-university.jpg",
        website: "https://ou.ac.lk/",
        vle: "https://oulms.ou.ac.lk/",
        vleNote: "OUSL Learning Management System."
    }
];

const container = document.getElementById("universityContainer");
const searchInput = document.getElementById("searchInput");
const provinceFilter = document.getElementById("provinceFilter");
const sortFilter = document.getElementById("sortFilter");
const universityCount = document.getElementById("universityCount");
const noResults = document.getElementById("noResults");

function displayUniversities(list) {
    if (!container) return;

    container.innerHTML = "";

    universityCount.textContent =
        list.length + " universities found";

    noResults.hidden = list.length !== 0;

    list.forEach(university => {
        const card = document.createElement("article");
        card.className = "university-card";

        const image = document.createElement("img");
        image.src = university.image;
        image.alt = university.name;
        image.loading = "lazy";

        image.onerror = function () {
            this.style.display = "none";
        };

        const content = document.createElement("div");
        content.className = "university-card-content";

        const title = document.createElement("h3");
        title.textContent = university.name;

        const location = document.createElement("p");
        location.textContent = "Location: " + university.location;

        const province = document.createElement("p");
        province.textContent = "Province: " + university.province;

        const actions = document.createElement("div");
        actions.className = "university-actions";

        const detailsLink = document.createElement("a");
        detailsLink.href = "university-details.html?id=" + encodeURIComponent(university.id);
        detailsLink.className = "details-btn";
        detailsLink.textContent = "View Details";

        const vleLink = document.createElement("a");
        vleLink.href = university.vle;
        vleLink.className = "vle-btn";
        vleLink.target = "_blank";
        vleLink.rel = "noopener noreferrer";
        vleLink.textContent = "Visit VLE / LMS ↗";
        vleLink.title = university.vleNote;

        actions.appendChild(detailsLink);
        actions.appendChild(vleLink);

        content.appendChild(title);
        content.appendChild(location);
        content.appendChild(province);
        content.appendChild(actions);

        card.appendChild(image);
        card.appendChild(content);

        container.appendChild(card);
    });
}

function filterUniversities() {
    const searchText = searchInput.value.toLowerCase().trim();
    const selectedProvince = provinceFilter.value;
    const sortValue = sortFilter.value;

    let filtered = window.universities.filter(university => {
        const matchesSearch =
            university.name.toLowerCase().includes(searchText) ||
            university.location.toLowerCase().includes(searchText);

        const matchesProvince =
            selectedProvince === "all" ||
            university.province === selectedProvince;

        return matchesSearch && matchesProvince;
    });

    if (sortValue === "az") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortValue === "za") {
        filtered.sort((a, b) => b.name.localeCompare(a.name));
    }

    displayUniversities(filtered);
}

if (container) {
    searchInput.addEventListener("input", filterUniversities);
    provinceFilter.addEventListener("change", filterUniversities);
    sortFilter.addEventListener("change", filterUniversities);

    displayUniversities(window.universities);
}
