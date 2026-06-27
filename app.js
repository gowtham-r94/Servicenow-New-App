const state = {
  incidents: [
    { number: 'INC001', shortDescription: 'Email service unavailable', category: 'Software', priority: 'High', status: 'In Progress', assignedTo: 'Ayesha' },
    { number: 'INC002', shortDescription: 'VPN login fails', category: 'Network', priority: 'Medium', status: 'New', assignedTo: 'Ravi' },
    { number: 'INC003', shortDescription: 'Printer not responding', category: 'Hardware', priority: 'Low', status: 'Resolved', assignedTo: 'Kumar' },
  ],
  changes: [
    { number: 'CHG001', shortDescription: 'Upgrade database server', changeType: 'Normal', risk: 'High', status: 'Planned', assignedTo: 'Deepa', startDate: '2026-07-05', endDate: '2026-07-10' },
    { number: 'CHG002', shortDescription: 'Patch firewall rules', changeType: 'Emergency', risk: 'Medium', status: 'In Progress', assignedTo: 'Nisha', startDate: '2026-06-28', endDate: '2026-06-29' },
  ],
};

const viewButtons = document.querySelectorAll('.app-nav button');
const sections = document.querySelectorAll('.view-section');
const dashboardCards = document.getElementById('dashboardCards');
const recentIncidentsTable = document.querySelector('#recentIncidentsTable tbody');
const recentChangesTable = document.querySelector('#recentChangesTable tbody');
const incidentTable = document.querySelector('#incidentTable tbody');
const changeTable = document.querySelector('#changeTable tbody');
const statusReport = document.getElementById('statusReport');
const priorityReport = document.getElementById('priorityReport');
const categoryReport = document.getElementById('categoryReport');

const incidentForm = document.getElementById('incidentForm');
const changeForm = document.getElementById('changeForm');
const resetIncident = document.getElementById('resetIncident');
const resetChange = document.getElementById('resetChange');

function switchView(target) {
  sections.forEach((section) => {
    section.classList.toggle('active', section.id === target);
  });
  viewButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.view === target);
  });
}

function makeCard(title, value, subtitle) {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `<h3>${title}</h3><p>${value}</p><small>${subtitle}</small>`;
  return card;
}

function renderDashboard() {
  const totalIncidents = state.incidents.length;
  const openIncidents = state.incidents.filter((incident) => incident.status !== 'Resolved' && incident.status !== 'Closed').length;
  const totalChanges = state.changes.length;
  const plannedChanges = state.changes.filter((change) => change.status === 'Planned').length;

  dashboardCards.innerHTML = '';
  dashboardCards.append(
    makeCard('Total Incidents', totalIncidents, 'All incidents in system'),
    makeCard('Open Incidents', openIncidents, 'New, In Progress or Assigned'),
    makeCard('Total Changes', totalChanges, 'All planned and active changes'),
    makeCard('Planned Changes', plannedChanges, 'Pending implementation')
  );

  recentIncidentsTable.innerHTML = '';
  state.incidents.slice(-5).reverse().forEach((incident) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${incident.number}</td>
      <td>${incident.shortDescription}</td>
      <td>${incident.status}</td>
      <td>${incident.priority}</td>
    `;
    recentIncidentsTable.appendChild(row);
  });

  recentChangesTable.innerHTML = '';
  state.changes.slice(-5).reverse().forEach((change) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${change.number}</td>
      <td>${change.changeType}</td>
      <td>${change.status}</td>
      <td>${change.risk}</td>
    `;
    recentChangesTable.appendChild(row);
  });
}

function renderIncidents() {
  incidentTable.innerHTML = '';
  state.incidents.forEach((incident, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${incident.number}</td>
      <td>${incident.shortDescription}</td>
      <td>${incident.category}</td>
      <td>${incident.priority}</td>
      <td>${incident.status}</td>
      <td>${incident.assignedTo || '-'}</td>
      <td><button class="small-button" data-index="${index}">Delete</button></td>
    `;
    incidentTable.appendChild(row);
  });

  incidentTable.querySelectorAll('.small-button').forEach((button) => {
    button.addEventListener('click', () => {
      const index = Number(button.dataset.index);
      state.incidents.splice(index, 1);
      updateApp();
    });
  });
}

function renderChanges() {
  changeTable.innerHTML = '';
  state.changes.forEach((change) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${change.number}</td>
      <td>${change.shortDescription}</td>
      <td>${change.changeType}</td>
      <td>${change.risk}</td>
      <td>${change.status}</td>
      <td>${change.assignedTo || '-'}</td>
    `;
    changeTable.appendChild(row);
  });
}

function renderReports() {
  const statusCounts = state.incidents.reduce((acc, incident) => {
    acc[incident.status] = (acc[incident.status] || 0) + 1;
    return acc;
  }, {});
  const priorityCounts = state.incidents.reduce((acc, incident) => {
    acc[incident.priority] = (acc[incident.priority] || 0) + 1;
    return acc;
  }, {});
  const categoryCounts = state.incidents.reduce((acc, incident) => {
    acc[incident.category] = (acc[incident.category] || 0) + 1;
    return acc;
  }, {});

  statusReport.innerHTML = Object.entries(statusCounts)
    .map(([status, count]) => `
      <div class="report-item">
        <span>${status}</span>
        <span>${count}</span>
      </div>
    `)
    .join('');

  priorityReport.innerHTML = Object.entries(priorityCounts)
    .map(([priority, count]) => `
      <div class="report-item">
        <span>${priority}</span>
        <span>${count}</span>
      </div>
    `)
    .join('');

  categoryReport.innerHTML = Object.entries(categoryCounts)
    .map(([category, count]) => `
      <div class="report-item">
        <span>${category}</span>
        <span>${count}</span>
      </div>
    `)
    .join('');
}

function updateApp() {
  renderDashboard();
  renderIncidents();
  renderChanges();
  renderReports();
}

viewButtons.forEach((button) => {
  button.addEventListener('click', () => switchView(button.dataset.view));
});

incidentForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(incidentForm);
  const nextNumber = `INC${String(state.incidents.length + 1).padStart(3, '0')}`;
  state.incidents.push({
    number: nextNumber,
    shortDescription: formData.get('shortDescription'),
    category: formData.get('category'),
    priority: formData.get('priority'),
    status: formData.get('status'),
    assignedTo: formData.get('assignedTo'),
  });
  incidentForm.reset();
  updateApp();
  switchView('incidents');
});

changeForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(changeForm);
  const nextNumber = `CHG${String(state.changes.length + 1).padStart(3, '0')}`;
  state.changes.push({
    number: nextNumber,
    shortDescription: formData.get('shortDescription'),
    changeType: formData.get('changeType'),
    risk: formData.get('risk'),
    status: formData.get('status'),
    assignedTo: formData.get('assignedTo'),
    startDate: formData.get('startDate'),
    endDate: formData.get('endDate'),
  });
  changeForm.reset();
  updateApp();
  switchView('changes');
});

resetIncident.addEventListener('click', () => incidentForm.reset());
resetChange.addEventListener('click', () => changeForm.reset());

updateApp();
