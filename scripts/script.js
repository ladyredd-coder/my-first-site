// 1. Mobile menu button: opens and closes the nav list on small screens
const menuToggle = document.querySelector("#menu-toggle");
const navList = document.querySelector("#nav-list");

// Only run if both pieces exist on this page
if (menuToggle && navList) {
  menuToggle.addEventListener("click", function () {
    // toggle adds the "open" class if it is missing, removes it if it is there
    const isOpen = navList.classList.toggle("open");
    // Tell screen readers whether the menu is open right now
    menuToggle.setAttribute("aria-expanded", isOpen);
    // Change the button words so they match what a click will do next
    menuToggle.textContent = isOpen ? "✕ Close" : "☰ Menu";
  });
}

// 2. Contact form checker

// Put a message in a box's error paragraph (the box's id plus "-error")
function showError(field, message) {
  const error = document.querySelector("#" + field.id + "-error");
  error.textContent = message;
  field.setAttribute("aria-invalid", "true");
}

// Empty the message and mark the box as okay again
function clearError(field) {
  const error = document.querySelector("#" + field.id + "-error");
  error.textContent = "";
  field.setAttribute("aria-invalid", "false");
}

const contactForm = document.querySelector("#contact-form");

// Only run if this page has the contact form (it is only on about.html)
if (contactForm) {
  const nameInput = document.querySelector("#name");
  const emailInput = document.querySelector("#email");
  const messageInput = document.querySelector("#message");
  const formStatus = document.querySelector("#form-status");
  const requiredFields = document.querySelectorAll("#contact-form [required]");
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const defaultButtonText = submitButton ? submitButton.textContent : "Send Message";
  const web3FormsUrl = "https://api.web3forms.com/submit";

  // The shape of an email: something @ something . something
  const emailPattern = /^\S+@\S+\.\S+$/;

  contactForm.addEventListener("submit", function (event) {
    // Stop the page from reloading so we can check the boxes first
    event.preventDefault();

    if (submitButton && submitButton.disabled) {
      return;
    }

    formStatus.textContent = "";
    formStatus.classList.remove("status-error");
    let allGood = true;

    // Check name: is it there?
    const senderName = nameInput.value.trim();
    if (senderName === "") {
      showError(nameInput, "Please enter your name.");
      allGood = false;
    }

    // Check email: is it there, then is it the right shape?
    const emailValue = emailInput.value.trim();
    if (emailValue === "") {
      showError(emailInput, "Please enter your email address.");
      allGood = false;
    } else if (!emailPattern.test(emailValue)) {
      showError(emailInput, "That doesn't look like an email address.");
      allGood = false;
    }

    // Check message: at least 10 characters
    const messageValue = messageInput.value.trim();
    if (messageValue.length < 10) {
      showError(messageInput, "Please enter a message (at least 10 characters).");
      allGood = false;
    }

    // Every box passed: send the form data to Web3Forms
    if (allGood) {
      const formData = new FormData(contactForm);
      const payload = Object.fromEntries(formData.entries());
      payload.name = senderName;
      payload.email = emailValue;
      payload.message = messageValue;

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.setAttribute("aria-busy", "true");
        submitButton.textContent = "Sending...";
      }

      fetch(web3FormsUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      })
        .then(function (response) {
          return response
            .json()
            .catch(function () {
              return {};
            })
            .then(function (data) {
              if (!response.ok || !data.success) {
                throw new Error(
                  data.message || "Error " + response.status + ": unable to send message."
                );
              }
              return data;
            });
        })
        .then(function () {
          formStatus.classList.remove("status-error");
          formStatus.textContent =
            "Thanks, " + senderName + "! Your message has been received.";
          nameInput.value = "";
          emailInput.value = "";
          messageInput.value = "";
        })
        .catch(function (error) {
          formStatus.classList.add("status-error");
          formStatus.textContent =
            "Sorry, your message could not be sent right now. (" +
            error.message +
            ")";
        })
        .finally(function () {
          if (submitButton) {
            submitButton.disabled = false;
            submitButton.removeAttribute("aria-busy");
            submitButton.textContent = defaultButtonText;
          }
        });
    }
  });

  // Typing in a box clears that box's error
  requiredFields.forEach(function (field) {
    field.addEventListener("input", function () {
      clearError(field);
    });
  });
}

// 3. GitHub profile card: live data from the free GitHub API (optional bonus)
const githubStatus = document.querySelector("#github-status");

// Only run if this page has the card (it is only on projects.html)
if (githubStatus) {
  const githubUrl = "https://api.github.com/users/ladyredd-coder";

  // fetch places the order and hands back a promise (the buzzer)
  fetch(githubUrl)
    .then(function (response) {
      // The package arrived, but is it the right one? A 404 or 403 is not ok
      if (!response.ok) {
        throw new Error("Error " + response.status);
      }
      // Open the package so we can read what is inside
      return response.json();
    })
    .then(function (data) {
      // Dot paths: start at data, then open the drawer we want
      githubStatus.textContent =
        data.name +
        " (" +
        data.login +
        ") has " +
        data.public_repos +
        " public repositories on GitHub.";
    })
    .catch(function (error) {
      // The truck never arrived (no internet, bad address) or the package was wrong
      githubStatus.textContent =
        "Sorry, my GitHub information isn't available right now. (" +
        error.message +
        ")";
    });
}