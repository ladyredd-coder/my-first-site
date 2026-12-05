// 1. Mobile menu button: opens and closes the nav list on small screens
const menuToggle = document.querySelector("#menu-toggle");
const navList = document.querySelector("#nav-list");

if (menuToggle && navList) {
  menuToggle.addEventListener("click", function () {
    const isOpen = navList.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕ Close" : "☰ Menu";
  });
}

// 2. Dark / Light Mode toggle with localStorage persistence
const themeToggle = document.querySelector("#theme-toggle");

if (themeToggle) {
  // If the visitor chose dark mode before, turn it on again right away
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️ Light Mode";
  }

  themeToggle.addEventListener("click", function () {
    // toggle adds the "dark" class if it is missing, removes it if it is there
    const isDark = document.body.classList.toggle("dark");
    // The label says what the next click will do
    themeToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
    // Remember the choice for the next page or visit
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
}

// 3. Projects category filter (runs on projects.html)
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

if (filterButtons.length > 0 && projectCards.length > 0) {
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const selectedFilter = button.dataset.filter;

      filterButtons.forEach(function (btn) {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      });

      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      projectCards.forEach(function (card) {
        if (
          selectedFilter === "all" ||
          card.dataset.category === selectedFilter
        ) {
          card.hidden = false;
        } else {
          card.hidden = true;
        }
      });
    });
  });
}

// 4. IT & Dev Toolkit tabs (runs on about.html)
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

if (tabButtons.length > 0 && tabPanels.length > 0) {
  tabButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const targetTab = button.dataset.tab;

      tabButtons.forEach(function (btn) {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      });

      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      tabPanels.forEach(function (panel) {
        if (panel.dataset.panel === targetTab) {
          panel.hidden = false;
        } else {
          panel.hidden = true;
        }
      });
    });
  });
}

// 5. Contact form validation & Web3Forms submission (runs on about.html)
function showError(field, message) {
  const error = document.querySelector("#" + field.id + "-error");
  error.textContent = message;
  field.setAttribute("aria-invalid", "true");
}

function clearError(field) {
  const error = document.querySelector("#" + field.id + "-error");
  error.textContent = "";
  field.setAttribute("aria-invalid", "false");
}

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const nameInput = document.querySelector("#name");
  const emailInput = document.querySelector("#email");
  const subjectInput = document.querySelector("#subject");
  const messageInput = document.querySelector("#message");
  const messageCount = document.querySelector("#message-count");
  const formStatus = document.querySelector("#form-status");
  const requiredFields = document.querySelectorAll("#contact-form [required]");
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const defaultButtonText = submitButton
    ? submitButton.textContent
    : "Send Message";
  const web3FormsUrl = "https://api.web3forms.com/submit";

  const emailPattern = /^\S+@\S+\.\S+$/;
  const minChars = 10;

  // Count only the characters that are not spaces, tabs, or new lines
  function countCharacters(text) {
    let count = 0;
    for (let i = 0; i < text.length; i++) {
      // trim() turns a space into "", so only real characters get counted
      if (text[i].trim() !== "") {
        count = count + 1;
      }
    }
    return count;
  }

  // Live counter: tells the visitor how many more characters the message needs
  function updateMessageCount() {
    const currentLength = countCharacters(messageInput.value);
    const remaining = minChars - currentLength;

    if (remaining > 0) {
      messageCount.textContent =
        currentLength +
        " / " +
        minChars +
        " characters (spaces don't count). " +
        remaining +
        " more needed.";
    } else {
      messageCount.textContent =
        currentLength + " characters. That's long enough.";
    }

    // CSS decides the look; JavaScript only adds or removes the classes
    messageCount.classList.toggle(
      "char-short",
      currentLength > 0 && remaining > 0,
    );
    messageCount.classList.toggle("char-ready", remaining <= 0);
  }

  // Show the starting count right away
  updateMessageCount();

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (submitButton && submitButton.disabled) {
      return;
    }

    formStatus.textContent = "";
    formStatus.classList.remove("status-error");
    let allGood = true;

    const senderName = nameInput.value.trim();
    if (senderName === "") {
      showError(nameInput, "Please enter your name.");
      allGood = false;
    }

    const emailValue = emailInput.value.trim();
    if (emailValue === "") {
      showError(emailInput, "Please enter your email address.");
      allGood = false;
    } else if (!emailPattern.test(emailValue)) {
      showError(emailInput, "That doesn't look like an email address.");
      allGood = false;
    }

    const subjectValue = subjectInput ? subjectInput.value.trim() : "";
    if (subjectInput && subjectValue === "") {
      showError(subjectInput, "Please enter a subject.");
      allGood = false;
    }

    const messageValue = messageInput.value.trim();
    const messageLength = countCharacters(messageValue);
    if (messageLength < minChars) {
      const needed = minChars - messageLength;
      showError(
        messageInput,
        "Please enter at least " +
          minChars +
          " characters, not counting spaces (" +
          needed +
          " more needed).",
      );
      allGood = false;
    }

    if (allGood) {
      const formData = new FormData(contactForm);
      const payload = Object.fromEntries(formData.entries());
      payload.name = senderName;
      payload.email = emailValue;
      if (subjectInput) {
        payload.subject = subjectValue;
      }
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
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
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
                  data.message ||
                    "Error " + response.status + ": unable to send message.",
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
          if (subjectInput) {
            subjectInput.value = "";
          }
          messageInput.value = "";
          // Put the counter back to its starting state
          updateMessageCount();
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

  requiredFields.forEach(function (field) {
    field.addEventListener("input", function () {
      clearError(field);
    });
  });

  // Update the counter on every keystroke in the message box
  messageInput.addEventListener("input", updateMessageCount);
}

// 6. GitHub profile card: live data from the free GitHub API (runs on projects.html)
const githubStatus = document.querySelector("#github-status");

if (githubStatus) {
  const githubUrl = "https://api.github.com/users/ladyredd-coder";

  fetch(githubUrl)
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Error " + response.status);
      }
      return response.json();
    })
    .then(function (data) {
      githubStatus.textContent =
        data.name +
        " (" +
        data.login +
        ") has " +
        data.public_repos +
        " public repositories on GitHub.";
    })
    .catch(function (error) {
      githubStatus.textContent =
        "Sorry, my GitHub information isn't available right now. (" +
        error.message +
        ")";
    });
}

// 7. Case-study details: each "Case study details" button opens and closes its panel (runs on projects.html)
const detailsButtons = document.querySelectorAll(".details-toggle");

detailsButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // aria-controls holds the id of the panel this button opens
    const panel = document.querySelector(
      "#" + button.getAttribute("aria-controls"),
    );
    // hidden is true while the panel is closed
    const isOpening = panel.hidden;
    panel.hidden = !isOpening;
    // Tell screen readers whether the panel is open right now
    button.setAttribute("aria-expanded", isOpening);
  });
});
