
const initialJobs = [
    { id: 1, companyName: "Google", position: "Frontend Developer", location: "Mountain View", type: "Full Time", salary: "$120k", description: "Work on world-class search engines and UI components.", status: "all" },
    { id: 2, companyName: "Meta", position: "React Specialist", location: "Remote", type: "Remote", salary: "$110k", description: "Help us build the future of the Metaverse using React.", status: "all" },
    { id: 3, companyName: "Amazon", position: "Backend Engineer", location: "Seattle", type: "Contract", salary: "$95k", description: "Scalable cloud solutions and AWS infrastructure management.", status: "all" },
    { id: 4, companyName: "Netflix", position: "UI/UX Designer", location: "Los Gatos", type: "Full Time", salary: "$130k", description: "Design seamless streaming experiences for millions.", status: "all" },
    { id: 5, companyName: "Apple", position: "iOS Developer", location: "Cupertino", type: "Hybrid", salary: "$125k", description: "Creating fluid mobile experiences for the Apple ecosystem.", status: "all" },
    { id: 6, companyName: "Tesla", position: "AI Engineer", location: "Austin", type: "Full Time", salary: "$140k", description: "Develop autopilot algorithms and neural networks.", status: "all" },
    { id: 7, companyName: "Microsoft", position: "Cloud Architect", location: "Redmond", type: "Full Time", salary: "$115k", description: "Architecting the next generation of Azure cloud services.", status: "all" },
    { id: 8, companyName: "Spotify", position: "Product Manager", location: "Stockholm", type: "Hybrid", salary: "$105k", description: "Shape the future of audio and podcast streaming.", status: "all" }
];

let jobs = [...initialJobs];
let currentTab = 'all';

function init() {
    renderJobs();
    updateDashboard();
}

function renderJobs() {
    const container = document.getElementById('jobs-container');
    const emptyState = document.getElementById('empty-state');
    
    const filteredJobs = currentTab === 'all' ? jobs : jobs.filter(job => job.status === currentTab);
    
    container.innerHTML = '';
    
    if (filteredJobs.length === 0) {
        container.classList.add('hidden');
        emptyState.classList.remove('hidden');
    } else {
        container.classList.remove('hidden');
        emptyState.classList.add('hidden');
        
        filteredJobs.forEach(job => {
            const card = document.createElement('div');
            card.className = "bg-gray-50 p-5 rounded-xl border border-gray-200 hover:shadow-lg transition-all relative";
            card.innerHTML = `
                <button onclick="deleteJob(${job.id})" class="absolute top-2 right-2 text-red-400 hover:text-red-600">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
                <div class="mb-4">
                    <h4 class="font-bold text-lg text-gray-800">${job.position}</h4>
                    <p class="text-sm text-blue-500 font-medium">${job.companyName}</p>
                </div>
                <div class="text-xs space-y-1 mb-4 text-gray-600">
                    <p><i class="fa-solid fa-location-dot mr-1"></i> ${job.location}</p>
                    <p><i class="fa-solid fa-briefcase mr-1"></i> ${job.type}</p>
                    <p><i class="fa-solid fa-money-bill mr-1"></i> ${job.salary}</p>
                </div>
                <p class="text-sm text-gray-500 mb-6 line-clamp-2">${job.description}</p>
                <div class="flex gap-2">
                    <button onclick="updateStatus(${job.id}, 'interview')" class="btn btn-sm flex-1 ${job.status === 'interview' ? 'btn-warning' : 'btn-outline btn-success'}">Interview</button>
                    <button onclick="updateStatus(${job.id}, 'rejected')" class="btn btn-sm flex-1 ${job.status === 'rejected' ? 'btn-error' : 'btn-outline btn-error'}">Rejected</button>
                </div>
            `;
            container.appendChild(card);
        });
    }
    
    document.getElementById('section-count').innerText = filteredJobs.length;
}

function updateStatus(id, newStatus) {
    const jobIndex = jobs.findIndex(j => j.id === id);
    if (jobIndex !== -1) {
        jobs[jobIndex].status = newStatus;
        updateDashboard();
        renderJobs();
    }
}

function deleteJob(id) {
    jobs = jobs.filter(j => j.id !== id);
    updateDashboard();
    renderJobs();
}

function switchTab(tab, element) {
    currentTab = tab;
    
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('tab-active'));
    element.classList.add('tab-active');
    
    renderJobs();
}

function updateDashboard() {
    const total = jobs.length;
    const interview = jobs.filter(j => j.status === 'interview').length;
    const rejected = jobs.filter(j => j.status === 'rejected').length;
    
    document.getElementById('total-count').innerText = total;
    document.getElementById('interview-count').innerText = interview;
    document.getElementById('rejected-count').innerText = rejected;
}

init();