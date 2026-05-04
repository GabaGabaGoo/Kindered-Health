/* ═══════════════════════════════════════════════
   Kindred Health — app.js
   Sections:
     1. State
     2. Auth (Login / Logout)
     3. Navigation
     4. Modal
     5. Toast
     6. Init
═══════════════════════════════════════════════ */

/* ─── 1. State ─── */
let selectedRole = 'Patient';
let personID;
let patientID;
let providerID;

/* ─── 2. Auth ─── */

/**
 * Switches the active role tab (Patient / Provider) on the login form.
 * @param {HTMLElement} el  - The clicked tab button
 * @param {string}      role - 'Patient' or 'Provider'
 */
function selectRole(el, role) {
  document.querySelectorAll('.role-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  selectedRole = role;
}

/**
 * Validates the login form, then transitions to the dashboard.
 * Derives a display name and initials from the email address.
 */
function doLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass  = document.getElementById('login-pass').value;

  if (!email || !pass) {
    showToast('Please fill in all fields.');
    return;
  }

  if(selectedRole === 'Provider')
  {
    loginProvider(email, pass);
    return;
  }


  fetch('http://localhost/loginsqlinjection.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({ email: email, password: pass })
  })
  .then(res => res.json())
  .then(data => {
    if(data.success) {
      showToast('Login Successful!');

      personID = data.personID;
      patientID = data.patientID;
      setupDashboard()

      // Switch views
      document.getElementById('login-page').style.display     = 'none';
      document.getElementById('dashboard-page').style.display = 'block';
    }
    else
    {
      showToast('Invalid username or password');

    }

  })
}

function loginProvider(email, pass) {
  fetch('http://localhost/loginprovider.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({ email: email, password: pass })
  })
      .then(res => res.json())
      .then(data => {
        if(data.success) {
          showToast('Login Successful!');

          personID = data.personID;
          providerID = data.providerID;
          setupProviderDashboard();

          // Switch views
          document.getElementById('login-page').style.display     = 'none';
          document.getElementById('dashboard-page').style.display = 'block';
        }
        else
        {
          showToast('Invalid username or password');

        }

      })
}
function setupProviderDashboard() {
  document.getElementById('postvisit-container').style.display = 'none';
  document.getElementById('med-container').style.display = 'none';
  document.getElementById('upcoming-appt-type-label').innerText = 'patient';
  document.getElementById('book-appt-qa').style.display = 'none';
  document.getElementById('emergency-contact-qa').style.display = 'none';
  document.getElementById('dash-role').innerText = 'provider';
  document.getElementById('insurance-qa').style.display = 'none';
  document.getElementById('pv-insurance-qa').classList.remove('hidden');
  document.getElementById('handle-refill-qa').classList.remove('hidden');
  document.getElementById('med-nav-item').classList.add('hidden');
  document.getElementById('refill-nav-item').classList.remove ('hidden');




  let FirstName;
  let LastName;
  fetch('http://localhost/getname.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({ id: personID })
  })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          FirstName = data.FName
          LastName = data.LName
          document.getElementById('dash-name').textContent = FirstName + ' ' + LastName
          document.getElementById('greeting-name').textContent = FirstName;
          document.getElementById('dash-role').textContent    = selectedRole;
          document.getElementById('dash-avatar').textContent  = FirstName[0]+LastName[0];
        } else {
          showToast('Database ERROR!');
        }
      })

  // Set current date greeting
  const now = new Date();
  document.getElementById('greeting-date').textContent = now.toLocaleDateString('en-US', {
    weekday: 'long',
    year:    'numeric',
    month:   'long',
    day:     'numeric'
  });

  setupMessages();
  setupProviderApps();
  setupRefillRequests();
}
function setupDashboard()
{
  // get the user's name from the db
  let FirstName;
  let LastName;
  fetch('http://localhost/getname.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({ id: personID })
  })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          FirstName = data.FName
          LastName = data.LName
          document.getElementById('dash-name').textContent = FirstName + ' ' + LastName
          document.getElementById('greeting-name').textContent = FirstName;
          document.getElementById('dash-role').textContent    = selectedRole;
          document.getElementById('dash-avatar').textContent  = FirstName[0]+LastName[0];
        } else {
          showToast('Database ERROR!');
        }
      })

  //  const initials = name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();

  // Populate dashboard user info
  //document.getElementById('dash-name').textContent    = name;

  // Set current date greeting
  const now = new Date();
  document.getElementById('greeting-date').textContent = now.toLocaleDateString('en-US', {
    weekday: 'long',
    year:    'numeric',
    month:   'long',
    day:     'numeric'
  });

  setupApps();
  setupPrescriptions();
  setupMessages();
  setupPostVisitSummaries();
}

function setupMessages() {

  fetch('http://localhost/getrecentmessages.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({id: personID})
  })
      .then(res => res.json())
      .then(data => {
        const container = document.getElementById('message-preview-container');


        let counter = 0;
        data.messages.forEach(msg => {
          const rawDate = new Date(msg.sentTime);
          let prettyDate = rawDate.toLocaleDateString();
          let prettyTime = rawDate.toLocaleTimeString();

          const dv = document.createElement('div');
          counter++;

          const colors = ["--teal", "--navy", "--purple", "--gold"];
          let randomColorIndex = (Math.floor(Math.random() * 1e9))%colors.length;
          let title = (selectedRole === 'Patient') ? 'Dr.' : '';
          dv.className = 'msg-item';
          dv.innerHTML =
              `<div class="msg-avatar" style="background:var(--teal-pale);color:var(${colors[randomColorIndex]})">${msg.FName[0]}${msg.LName[0]}</div>
                <div class="msg-body">
                <div class="msg-from">${title} ${msg.FName} ${msg.LName}</div>
                <div class="msg-preview">${msg.messageText}</div>
                <div class="msg-time">${prettyDate}, ${prettyTime}</div>`
          container.appendChild(dv);
        })

        document.getElementById('recent-message-count').innerText = counter;
      })


}

function setupPrescriptions() {
  fetch('http://localhost/getprescriptions.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({id: patientID})
  })
      .then(res => res.json())
      .then(data => {


        const container = document.getElementById('med-container');

        let counter = 0;
        data.prescriptions.forEach(med => {
          const dv = document.createElement('div');
          counter++;
          dv.innerHTML =
          `<div class="med-dot" style="background:#1a7a72"></div>
            <div class="med-info">
              <div class="med-name">${med.name}</div>
              <div class="med-dose">${med.dosage}</div>
            </div>
            <span class="med-tag">Active</span>`
          dv.className = 'med-item';


          container.appendChild(dv);


        })

        document.getElementById('active-med-count').innerText = counter;
      })
}

function setupPostVisitSummaries() {
  fetch('http://localhost/getpostvisitsummaries.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({id: patientID})
  })
      .then(res => res.json())
      .then(data => {
        const container = document.getElementById('postvisit-container');

        data.summaries.forEach(summary => {
          const dv = document.createElement('div');
          const rawDate = new Date(summary.creationDateTime);
          let prettyDate = rawDate.toLocaleDateString();
          let prettyTime = rawDate.toLocaleTimeString();

          dv.innerHTML =
              `<div class="med-info">
                <div class="med-name">Dr. ${summary.LName}</div>
                <div class="med-dose">${prettyDate} ${prettyTime}</div>
              </div>
              <div class="med-text">${summary.visitSummary}</div>`
          dv.className = 'med-item';
          container.appendChild(dv);
        })
      })
}

function setupRefillRequests() {
  document.getElementById('med-count-label').innerText = 'Refill Requests'
  document.getElementById('show-refill-qa').classList.add('hidden');
  document.getElementById('refill-request-container').classList.remove('hidden');

  fetch('http://localhost/getrefillrequests.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({id: providerID})
  })
      .then(res => res.json())
      .then(data => {


        const container = document.getElementById('refill-request-container');

        let counter = 0;
        data.requests.forEach(med => {
          const dv = document.createElement('div');
          dv.id = 'refill-request-container-item-' + med.refillID;
          counter++;
          dv.innerHTML =
              `<div class="med-dot" style="background:#1a7a72"></div>
            <div class="med-info">
              <div class="med-name">${med.FName} ${med.LName}</div>
              <div class="med-dose">${med.name} ${med.dosage}</div>
            </div>
            <span class="med-tag">Needs Approval</span>`
          dv.className = 'med-item';


          container.appendChild(dv);


        })

        document.getElementById('active-med-count').innerText = counter;
      })
}

function setupApps()
{
  fetch('http://localhost/appcount.php',{
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({ id: patientID })
  })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          let totalApps = data.totalApp
          let soonApps = data.soonApp
          document.getElementById('upcoming-apt-count').textContent = totalApps;
          document.getElementById('upcoming-apt-this-week').textContent = "↑ " + soonApps + " this week" ;
        } else {
          showToast('Database ERROR!');
        }

        const container = document.getElementById('appointment-list-body');
        container.innerHTML = '';
        data.appointments.forEach(appt => {
          const rawDate = new Date(appt.appDateTime);
          const dateOptions = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
          const timeOptions = { hour: 'numeric', minute: '2-digit' };
          const prettyDate = rawDate.toLocaleDateString('en-US', dateOptions);
          const prettyTime = rawDate.toLocaleTimeString('en-US', timeOptions);

          const tr = document.createElement('tr');

          tr.innerHTML =
              `                  <td>
                                  <div class="appt-doc">
                                    <div class="mini-avatar ma-teal">${appt.FName[0]}${appt.LName[0]}</div>
                                    <div>
                                      <div class="appt-doc-name">Dr. ${appt.LName}</div>
                                      <div class="appt-doc-spec">${appt.speciality}</div>
                                   </div>
                                  </div>
                                </td>
                                <td>${prettyDate}<br><small style="color:var(--subtext)">${prettyTime}</small></td>
                                <td>${appt.location}</td>
                                <td><span class="badge badge-blue">Confirmed</span></td>
                                <td><button class="btn btn-ghost" style="font-size:12px;padding:6px 12px;" onclick="showToast(\'Appointment details opened\')">Details</button></td> `
          container.appendChild(tr); 


        })
      })
}
function setupProviderApps()
{
  fetch('http://localhost/providerappcount.php',{
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({ id: providerID })
  })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          let totalApps = data.totalApp
          let soonApps = data.soonApp
          document.getElementById('upcoming-apt-count').textContent = totalApps;
          document.getElementById('upcoming-apt-this-week').textContent = "↑ " + soonApps + " this week" ;
        } else {
          showToast('Database ERROR!');
        }

        const container = document.getElementById('appointment-list-body');
        container.innerHTML = '';
        data.appointments.forEach(appt => {
          const rawDate = new Date(appt.appDateTime);
          const dateOptions = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
          const timeOptions = { hour: 'numeric', minute: '2-digit' };
          const prettyDate = rawDate.toLocaleDateString('en-US', dateOptions);
          const prettyTime = rawDate.toLocaleTimeString('en-US', timeOptions);

          const tr = document.createElement('tr');

          tr.innerHTML =
              `                  <td>
                                  <div class="appt-doc">
                                    <div class="mini-avatar ma-teal">${appt.FName[0]}${appt.LName[0]}</div>
                                    <div>
                                      <div class="appt-doc-name">${appt.FName} ${appt.LName}</div>
                                      <div class="appt-doc-spec"></div>
                                   </div>
                                  </div>
                                </td>
                                <td>${prettyDate}<br><small style="color:var(--subtext)">${prettyTime}</small></td>
                                <td>${appt.location}</td>
                                <td><span class="badge badge-blue">Confirmed</span></td>`
          container.appendChild(tr);


        })
      })
}
/**
 * Opens the sign-out confirmation modal.
 * Overrides the modal's primary button to perform the actual sign-out.
 */
function showLogout() {
  showModal('Sign Out', 'Are you sure you want to sign out of Kindred Health?');

  const confirmBtn = document.querySelector('.modal-actions .btn-primary');
  confirmBtn.textContent = 'Sign Out';
  confirmBtn.onclick = function () {
    closeModal();
    document.getElementById('dashboard-page').style.display = 'none';
    document.getElementById('login-page').style.display     = 'flex';
    // Reset the button for future modal use
    confirmBtn.textContent = 'Submit Request';
    confirmBtn.onclick     = submitModal;
  };
}

/* ─── 3. Navigation ─── */

/**
 * Marks the clicked nav item as active and shows a toast.
 * @param {HTMLElement} el - The clicked nav anchor
 */
function navClick(el) {
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  el.classList.add('active');
  showToast('Navigating to ' + el.querySelector('span').textContent.trim());
  return false; // prevent default anchor jump
}

/* ─── 4. Modal ─── */

/**
 * Opens the shared modal with a custom title and description.
 * @param {string} title - Modal heading
 * @param {string} desc  - Modal body text
 */
function showModal(title, desc) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-desc').textContent  = desc;
  document.getElementById('modal-overlay').classList.add('show');
}

function showTimeModal(title, desc) {
  document.getElementById('time-modal-title').textContent = title;
  document.getElementById('time-modal-desc').textContent  = desc;

  fetch('http://localhost/getproviders.php',{
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    }
  })
      .then(res => res.json())
      .then(data => {
        if (data.success) {

          const providerDropdown = document.getElementById('provider-dropdown');
          providerDropdown.innerHTML = `<option value="" disabled selected>Select a provider...</option>`;

          data.providers.forEach(provider => {
            let op = document.createElement("option");
            op.value = provider.id;
            op.innerText = 'Dr. ' + provider.FName + " " + provider.LName;
            providerDropdown.appendChild(op);
          })
        } else {
          showToast('Database ERROR!');
        }
      })
  document.getElementById('time-modal-overlay').classList.add('show');
}


/** Closes the modal overlay. */
function closeModal() {
  document.getElementById('modal-overlay').classList.remove('show');
}

/** Closes the time modal overlay. */
function closeTimeModal() {
  document.getElementById('time-modal-overlay').classList.remove('show');
}

/** Closes the modal and shows a success toast. */
function submitModal() {
  closeModal();
  showToast('Request submitted successfully!');
}

/** Closes the modal and shows a success toast. */
function submitTimeModal() {
  const time = document.getElementById('appointment-time').value;
  const provider = document.getElementById('provider-dropdown').value;

  fetch('http://localhost/addappointment.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({ personID: personID, providerID: provider, datetime: time })
  })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          showToast('Appointment Created successfully!');
        } else {
          showToast('Appointment Creation Failed');
        }
      });
  console.log(time, provider);
  closeTimeModal();
  setupApps();
  showToast('Request submitted successfully!');
}



// refill Modal

function showRefillModal(title, desc) {
  document.getElementById('refill-modal-title').textContent = title;
  document.getElementById('refill-modal-desc').textContent  = desc;

  fetch('http://localhost/getprescriptions.php',{
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ id: patientID})
  })
      .then(res => res.json())
      .then(data => {
        if (data.success) {

          const container = document.getElementById('refill-dropdown');
          container.innerHTML= `<option value="" disabled selected>Select a prescription...</option>`;

          data.prescriptions.forEach(med => {
            const op = document.createElement('option');
            op.value = med.medID;
            op.innerText = med.name + " " + med.dosage;

            container.appendChild(op);
          })
        } else {
          showToast('Database ERROR!');
        }
      })
  document.getElementById('refill-modal-overlay').classList.add('show');
}

function closeProviderRefillModal()
{
  document.getElementById('pv-refill-modal-overlay').classList.remove('show');
}

function showProviderRefillModal(title, desc) {
  document.getElementById('pv-refill-modal-title').textContent = title;
  document.getElementById('pv-refill-modal-desc').textContent  = desc;

  fetch('http://localhost/getrefillrequests.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({id: providerID})
  })
      .then(res => res.json())
      .then(data => {


        const container = document.getElementById('pv-refill-list-body');
        container.innerHTML = '';

        data.requests.forEach(refill => {
          const tr = document.createElement('tr');
          let id = 'pv-refill-list-row-' + refill.refillID;
          tr.id = id;
          tr.innerHTML = `
              <td>${refill.FName} ${refill.LName}</td>
              <td>${refill.name}</td>
              <td>${refill.dosage}</td>
              <td>
                <button class="btn btn-ghost" onClick="handleRefill(${refill.refillID}, 1)">Approve</button>
              </td>
                <td>
                <button class="btn btn-ghost" onClick="handleRefill(${refill.refillID}, 2)">Reject</button>
              </td>`;
          container.appendChild(tr);
        })
      })
  document.getElementById('pv-refill-modal-overlay').classList.add('show');
}

function handleRefill(id, action)
{
  fetch('http://localhost/handlerefill.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({id: id, action: action})
  })
      .then(res => res.json())
      .then(data => {
        if(data.success) {
          let message = "Refill " + ((action === 1) ? "Approved!" : "Rejected!");
          document.getElementById('pv-refill-list-row-' + id).remove();
          document.getElementById('refill-request-container-item-' + id).remove();
          let counter = document.getElementById('active-med-count').innerText;
          counter -= 1;
          document.getElementById('active-med-count').innerText = counter;

          showToast(message);
        }
        else
        {
          showToast('Database ERROR!');s
        }
      })
}

/** Closes the time modal overlay. */
function closeRefillModal() {
  document.getElementById('refill-modal-overlay').classList.remove('show');
}

function submitRefillModal() {
  const medID = document.getElementById('refill-dropdown').value;

  fetch('http://localhost/requestrefill.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({ personID: patientID, medID: medID })
  })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          showToast('Refill Request Sent!');
        } else {
          showToast('Failed to send request');
        }
      });
  closeRefillModal();
  showToast('Request submitted successfully!');
}


// Message Modal
function showMessageModal(title, desc) {

  document.getElementById('message-modal-title').textContent = title;
  document.getElementById('message-modal-desc').textContent  = desc;

  if(selectedRole === 'Patient')
  {
    fetch('http://localhost/getproviders.php',{
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
    })
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            const providerDropdown = document.getElementById('message-provider-dropdown');
            providerDropdown.innerHTML = `<option value="" disabled selected>Select a provider...</option>`;

            data.providers.forEach(provider => {
              let op = document.createElement("option");
              op.value = provider.pid;
              op.innerText = 'Dr. ' + provider.FName + " " + provider.LName;
              providerDropdown.appendChild(op);
            })
          } else {
            showToast('Database ERROR!');
          }
        })
  }
  else
  {
    fetch('http://localhost/getpatients.php',{
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
    })
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            const providerDropdown = document.getElementById('message-provider-dropdown');
            providerDropdown.innerHTML = `<option value="" disabled selected>Select a patient...</option>`;

            data.patients.forEach(patient => {
              let op = document.createElement("option");
              op.value = patient.pid;
              op.innerText = patient.FName + " " + patient.LName;
              providerDropdown.appendChild(op);
            })
          } else {
            showToast('Database ERROR!');
          }
        })
  }


  document.getElementById('message-modal-overlay').classList.add('show');
}

/** Closes the time modal overlay. */
function closeMessageModal() {
  document.getElementById('message-modal-overlay').classList.remove('show');
}

function submitMessageModal() {
  const provider = document.getElementById('message-provider-dropdown').value;
  const text = document.getElementById('message-modal-textbox').value;


  fetch('http://localhost/sendmessage.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({ sender: personID, text: text, reciever: provider })
  })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          showToast('Refill Request Sent!');
        } else {
          showToast('Failed to send request');
        }
      });
  closeMessageModal();
  showToast('Request submitted successfully!');
}

// update Modal
function showUpdateModal(title, desc) {
  if(selectedRole === 'Provider')
  {
    showProviderUpdateModal(title, desc);
    return;
  }

  document.getElementById('update-info-modal-title').textContent = title;
  document.getElementById('update-info-modal-desc').textContent  = desc;
  document.getElementById('update-info-modal-overlay').classList.add('show');
}

/** Closes the time modal overlay. */
function closeUpdateModal() {
  document.getElementById('update-info-modal-overlay').classList.remove('show');
}

function submitUpdateModal() {
  const DOB = document.getElementById('update-dob-modal').value;
  const SSN = document.getElementById('update-ssn-modal').value;
  const phn = document.getElementById('update-phone-modal').value;
  const fname = document.getElementById('update-fname-modal').value;
  const mi = document.getElementById('update-mi-modal').value;
  const lname = document.getElementById('update-lname-modal').value;

  if(DOB === '' || SSN === '' || phn === '' || fname === '' || lname === '') {
    showToast('Do not leave any starred fields blank!');
    return;
  }



  fetch('http://localhost/updateinfo.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({ personID: personID, patientID: patientID,
      DOB: DOB, SSN: SSN, phonenum: phn, fname: fname, mi: mi, lname: lname })
  })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          showToast('Update Successful!');
        } else {
          showToast('Update Failed');
        }
      });
  closeUpdateModal();
  showToast('Request submitted successfully!');
}

function showProviderUpdateModal(title, desc) {
  document.getElementById('pv-update-info-modal-title').textContent = title;
  document.getElementById('pv-update-info-modal-desc').textContent  = desc;
  document.getElementById('pv-update-info-modal-overlay').classList.add('show');
}
function closeProviderUpdateModal() {
  document.getElementById('pv-update-info-modal-overlay').classList.remove('show');
}

function submitProviderUpdateModal() {
  const speciality = document.getElementById('pv-update-speciality-modal').value;
  const phn = document.getElementById('pv-update-phone-modal').value;
  const fname = document.getElementById('pv-update-fname-modal').value;
  const mi = document.getElementById('pv-update-mi-modal').value;
  const lname = document.getElementById('pv-update-lname-modal').value;

  if(speciality === '' || phn === '' || fname === '' || lname === '') {
    showToast('Do not leave any starred fields blank!');
    return;
  }

  fetch('http://localhost/updateproviderinfo.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({ personID: personID, providerID: providerID,
      speciality: speciality, phonenum: phn, fname: fname, mi: mi, lname: lname })
  })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          showToast('Update Successful!');
        } else {
          showToast('Update Failed');
        }
      });
  closeProviderUpdateModal();
  showToast('Request submitted successfully!');
}


function addEC()
{
  closeECModal();
  document.getElementById('add-ec-modal-title').textContent = "Add New Emergency Contact";
  document.getElementById('add-ec-modal-desc').textContent = "Enter new emergency contact information";
  document.getElementById('add-ec-modal-overlay').classList.add('show');
}

function closeAddECModal()
{
  document.getElementById('add-ec-modal-overlay').classList.remove('show');
  showECModal('Emergency Contacts','View and update your emergency contacts.');
}


// update Modal
function showECModal(title, desc) {
  document.getElementById('ec-modal-title').textContent = title;
  document.getElementById('ec-modal-desc').textContent = desc;

  fetch('http://localhost/getemergencycontacts.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({patientID: patientID})
  })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          const container = document.getElementById('ec-list-body');
          container.innerHTML = '';

          data.ecs.forEach(ec => {
            let tr = document.createElement('tr');
            tr.innerHTML = `
              <td>${ec.FName} ${ec.LName}</td>
              <td>${ec.phoneNumber}</td>
              <td>${ec.relationship}</td>
              <td>
                <button class="btn btn-ghost" onClick="removeEC(${ec.contactID})">Remove</button>
              </td>`;
            container.appendChild(tr);
          })

        } else {
          showToast('Update Failed');
        }
      });
  document.getElementById('ec-modal-overlay').classList.add('show');
}

function removeEC(id) {
  fetch('http://localhost/removeemergencycontact.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({patientID: patientID, contactID: id})
  })
      .then(res => res.json())
      .then(data => {
        if(data.success){
          showToast('Successfully removed Emergency Contact');
        } else {
          showToast('Update Failed');
        }
      });
  closeECModal();
  showECModal('Emergency Contacts','View and update your emergency contacts.');
}

/** Closes the time modal overlay. */
function closeECModal() {
  document.getElementById('ec-modal-overlay').classList.remove('show');
}

function submitAddECModal() {
  const relationship = document.getElementById('add-ec-relationship-modal').value;
  const phn = document.getElementById('add-ec-phn-modal').value;
  const fname = document.getElementById('add-ec-fname-modal').value;
  const lname = document.getElementById('add-ec-lname-modal').value;

  if(relationship === '' || phn === '' || fname === '' || lname === '') {
    showToast('Do not leave any fields blank!');
    return;
  }

  fetch('http://localhost/addemergencycontact.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({ patientID: patientID,
      relationship: relationship, phonenum: phn, fname: fname, lname: lname })
  })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          showToast('Update Successful!');
        } else {
          showToast('Update Failed');
        }
      });
  closeAddECModal();
  showToast('Request submitted successfully!');
}



function addInsurance()
{
  closeInsuranceModal();
  document.getElementById('add-insurance-modal-title').textContent = "Add New Insurance";
  document.getElementById('add-insurance-modal-desc').textContent = "Enter new insurance information";

  fetch('http://localhost/getallinsurance.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    }
    // Package the data into a JSON string
  })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          const container = document.getElementById('insurance-list-body');
          container.innerHTML = '';

          const insuranceDropdown = document.getElementById('insurance-dropdown');
          insuranceDropdown.innerHTML = `<option value="" disabled selected>Select an insurance company...</option>`;

          data.insurancelist.forEach(insurance => {

              let op = document.createElement("option");
              op.value = insurance.insuranceID;
              op.innerText = insurance.name;
              insuranceDropdown.appendChild(op);
            })

        } else {
          showToast('Fetch Failed');
        }
      });

  document.getElementById('add-insurance-modal-overlay').classList.add('show');
}

function closeAddInsuranceModal()
{
  document.getElementById('add-insurance-modal-overlay').classList.remove('show');
  showInsuranceModal('Insurance','View and update your insurance.');
}


// update Modal
function showInsuranceModal(title, desc) {
  document.getElementById('insurance-modal-title').textContent = title;
  document.getElementById('insurance-modal-desc').textContent = desc;

  fetch('http://localhost/getpatientinsurance.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({patientID: patientID})
  })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          const container = document.getElementById('insurance-list-body');
          container.innerHTML = '';

          data.insurancelist.forEach(insurance => {
            let tr = document.createElement('tr');
            tr.innerHTML = `
              <td>${insurance.name}</td>
              <td>${insurance.policyNumber}</td>
              <td>
                <button class="btn btn-ghost" onClick="removeInsurance(${insurance.insuranceID})">Remove</button>
              </td>`;
            container.appendChild(tr);
          })

        } else {
          showToast('Fetch Failed');
        }
      });
  document.getElementById('insurance-modal-overlay').classList.add('show');
}

function removeInsurance(id) {
  fetch('http://localhost/removeinsured.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({patientID: patientID, insuranceID: id})
  })
      .then(res => res.json())
      .then(data => {
        if(data.success){
          showToast('Successfully removed Emergency Contact');
        } else {
          showToast('Update Failed');
        }
      });
  closeInsuranceModal();
  showInsuranceModal('Insurance','View and update your insurance.');
}

/** Closes the time modal overlay. */
function closeInsuranceModal() {
  document.getElementById('insurance-modal-overlay').classList.remove('show');
}

function submitAddInsuranceModal() {
  const insuranceid = document.getElementById('insurance-dropdown').value;
  const policynumber = document.getElementById('add-insurance-policynumber-modal').value;

  if(insuranceid === '' || policynumber === '') {
    showToast('Do not leave any fields blank!');
    return;
  }

  fetch('http://localhost/addinsured.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({ patientID: patientID,
      insuranceID: insuranceid, policyNumber: policynumber})
  })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          showToast('Update Successful!');
        } else {
          showToast('Update Failed');
        }
      });
  closeAddInsuranceModal();
  showToast('Request submitted successfully!');
}

function addProviderInsurance()
{
  closeProviderInsuranceModal();
  document.getElementById('pv-add-insurance-modal-title').textContent = "Add New Insurance";
  document.getElementById('pv-add-insurance-modal-desc').textContent = "Enter new insurance information";

  fetch('http://localhost/getallinsurance.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    }
    // Package the data into a JSON string
  })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          const container = document.getElementById('pv-insurance-list-body');
          container.innerHTML = '';

          const insuranceDropdown = document.getElementById('pv-insurance-dropdown');
          insuranceDropdown.innerHTML = `<option value="" disabled selected>Select an insurance company...</option>`;

          data.insurancelist.forEach(insurance => {

            let op = document.createElement("option");
            op.value = insurance.insuranceID;
            op.innerText = insurance.name;
            insuranceDropdown.appendChild(op);
          })

        } else {
          showToast('Fetch Failed');
        }
      });

  document.getElementById('pv-add-insurance-modal-overlay').classList.add('show');
}

function closeProviderAddInsuranceModal()
{
  document.getElementById('pv-add-insurance-modal-overlay').classList.remove('show');
  showProviderInsuranceModal('Insurance','View and update your insurance.');
}


// update Modal
function showProviderInsuranceModal(title, desc) {
  document.getElementById('pv-insurance-modal-title').textContent = title;
  document.getElementById('pv-insurance-modal-desc').textContent = desc;

  fetch('http://localhost/getproviderinsurance.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({providerID: providerID})
  })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          const container = document.getElementById('pv-insurance-list-body');
          container.innerHTML = '';

          data.insurancelist.forEach(insurance => {
            let tr = document.createElement('tr');
            tr.id = 'pv-insurance-list-item-' + insurance.insuranceID;
            tr.innerHTML = `
              <td>${insurance.name}</td>
              <td>
                <button class="btn btn-ghost" onClick="removeProviderInsurance(${insurance.insuranceID})">Remove</button>
              </td>`;
            container.appendChild(tr);
          })

        } else {
          showToast('Fetch Failed');
        }
      });
  document.getElementById('pv-insurance-modal-overlay').classList.add('show');
}

function removeProviderInsurance(id) {
  fetch('http://localhost/removeproviderinsurance.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({providerID: providerID, insuranceID: id})
  })
      .then(res => res.json())
      .then(data => {
        if(data.success){
          showToast('Successfully removed Insurance');
          document.getElementById('pv-insurance-list-item-' + id).remove();
        } else {
          showToast('Update Failed');
        }
      });
  closeProviderInsuranceModal();
  showProviderInsuranceModal('Insurance','View and update your insurance.');
}

/** Closes the time modal overlay. */
function closeProviderInsuranceModal() {
  document.getElementById('pv-  insurance-modal-overlay').classList.remove('show');
}

function submitProviderAddInsuranceModal() {
  const insuranceid = document.getElementById('pv-insurance-dropdown').value;

  if(insuranceid === '') {
    showToast('Do not leave any fields blank!');
    return;
  }

  fetch('http://localhost/addproviderinsurance.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Package the data into a JSON string
    body: JSON.stringify({ providerID: providerID,
      insuranceID: insuranceid})
  })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          showToast('Update Successful!');

        } else {
          showToast('Update Failed');
        }
      });
  closeProviderAddInsuranceModal();
}

/* ─── 5. Toast ─── */

let toastTimer = null;

/**
 * Displays a brief toast notification at the bottom-right of the screen.
 * Auto-dismisses after ~2.8 seconds. Clears any existing timer first.
 * @param {string} msg - Message to display in the toast
 */
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;

  if (toastTimer) clearTimeout(toastTimer);
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}


/* ─── 6. Init ─── */

/**
 * Allow pressing Enter on the login page to submit the form.
 */
document.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    const loginPage = document.getElementById('login-page');
    if (loginPage.style.display !== 'none') {
      doLogin();
    }
  }
});
