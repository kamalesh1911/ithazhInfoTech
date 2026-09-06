// ITHAZH INFOTECH — shared front-end behaviour

document.addEventListener('DOMContentLoaded', function () {

  /* Mobile nav toggle */
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      toggle.classList.toggle('open');
      links.classList.toggle('open');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        toggle.classList.remove('open');
        links.classList.remove('open');
      });
    });
  }

  /* Contact form submission via FormSubmit (no backend required) */
  var form = document.getElementById('contact-form');
  if (form) {
    var status = document.getElementById('form-status');
    var submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var originalLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';

      var data = new FormData(form);

      fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      })
        .then(function (response) {
          if (response.ok) {
            status.textContent = "Thanks — your message has been sent. Our team will get back to you shortly.";
            status.className = 'form-status show ok';
            form.reset();
          } else {
            throw new Error('Network response was not ok');
          }
        })
        .catch(function () {
          status.textContent = "Something went wrong sending your message. Please try again, or email us directly at admin@ithazh.in.";
          status.className = 'form-status show err';
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        });
    });
  }

  /* Pre-select a service on the contact page when arriving via a
     "Know more" link, e.g. contact.html?service=CCTV+Installation */
  var serviceField = document.getElementById('service');
  if (serviceField) {
    var params = new URLSearchParams(window.location.search);
    var service = params.get('service');
    if (service) {
      var optionExists = Array.from(serviceField.options).some(function (o) {
        return o.value === service;
      });
      if (optionExists) serviceField.value = service;
    }
  }

});
