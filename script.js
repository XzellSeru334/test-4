// script.js - simple client-side handlers
function handleLead(e){
  e.preventDefault();
  const f = e.target;
  const status = document.getElementById('leadStatus');
  status.textContent = 'Sending...';
  // For now we'll simulate sending; in production hook this to an API or form backend.
  setTimeout(()=>{
    status.textContent = 'Thanks! We received your inquiry. We will respond within 2 business days.';
    f.reset();
  },800);
}

function handleContact(e){
  e.preventDefault();
  const f = e.target;
  const status = document.getElementById('contactStatus');
  status.textContent = 'Sending...';
  setTimeout(()=>{
    status.textContent = 'Message sent. We will be in touch shortly.';
    f.reset();
  },800);
}