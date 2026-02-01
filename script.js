document.addEventListener("DOMContentLoaded", () => {
  const homePage = document.querySelector(".HomePage");
  const homeButton = document.querySelector(".home-button");

  // Function to trigger exit animation
  const triggerExit = () => {
    homePage.classList.add("exiting");
  };

  // Listen for custom 'initiateExit' event (dispatched by NavigationBar or other scripts)
  window.addEventListener("initiateExit", () => {
    triggerExit();
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const navigation = document.getElementById("navigation");
  const homePage =
    document.getElementById("homePage") ||
    document.querySelector(".aboutMe") ||
    document.querySelector(".myProjects") ||
    document.querySelector(".contactMe");
  const navLinks = document.querySelectorAll(".nav-link");
  const moreAboutBtn =
    document.getElementById("moreAboutBtn") ||
    document.querySelector(".home-button");

  // Check if we are on the About Me page
  const isAboutPage = document.querySelector(".aboutMe");
  const isProjectsPage = document.querySelector(".myProjects");
  const isContactPage = document.querySelector(".contactMe");

  // Scramble Text Effect
  if (isAboutPage) {
    const aboutMeTitle = document.querySelector(".whoAmI h1");
    if (aboutMeTitle) {
      const originalText = aboutMeTitle.innerText;
      const letters = "1234567890QWERTYUIOPASDFGHJKLZXCVBNM";
      let iteration = 0;
      let interval = null;

      interval = setInterval(() => {
        aboutMeTitle.innerText = originalText
          .split("")
          .map((letter, index) => {
            if (index < Math.floor(iteration)) {
              return originalText[index];
            }
            if (index < Math.floor(iteration) + 1) {
              return letters[Math.floor(Math.random() * 26)];
            }
            return "";
          })
          .join("");

        if (iteration >= originalText.length) {
          clearInterval(interval);
        }

        iteration += 1 / 3;
      }, 80);
    }
  }

  if (isProjectsPage) {
    const projectHeadings = document.querySelectorAll(
      ".mini-projects-section h2",
    );
    projectHeadings.forEach((heading) => {
      const originalText = heading.innerText;
      const letters = "qwertyuiopasdfghjklzxcvbnm";
      let iteration = 0;
      let interval = null;

      interval = setInterval(() => {
        heading.innerText = originalText
          .split("")
          .map((letter, index) => {
            if (index < Math.floor(iteration)) {
              return originalText[index];
            }
            if (index < Math.floor(iteration) + 1) {
              return letters[Math.floor(Math.random() * 26)];
            }
            return "";
          })
          .join("");

        if (iteration >= originalText.length) {
          clearInterval(interval);
        }

        iteration += 1 / 3;
      }, 30);
    });
  }

  // State simulation
  let activeLink = "link1";
  if (isAboutPage) activeLink = "link2";
  if (isProjectsPage) activeLink = "link4";
  if (isContactPage) activeLink = "link5";

  // Initialize UI based on current "path" (simulated)
  if (isAboutPage && navigation) {
    navigation.style.transition = "none"; // Prevent animation on load
    navigation.style.left = "95%";
    void navigation.offsetWidth; // Force reflow
    navigation.style.transition = ""; // Restore CSS transition
  }
  if (isProjectsPage && navigation) {
    navigation.style.transition = "none"; // Prevent animation on load
    navigation.style.left = "50%";
    void navigation.offsetWidth; // Force reflow
    navigation.style.transition = ""; // Restore CSS transition
  }
  if (isContactPage && navigation) {
    navigation.style.transition = "none"; // Prevent animation on load
    navigation.style.left = "95%";
    void navigation.offsetWidth; // Force reflow
    navigation.style.transition = ""; // Restore CSS transition
  }
  updateNavUI(activeLink);

  // Handle TopNavigation (Resume Page)
  const topNavigation = document.querySelector(".TopNavigation");
  if (topNavigation) {
    const topLinks = topNavigation.querySelectorAll("a");
    topLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        const path = link.getAttribute("href");
        if (path && path !== "#") {
          e.preventDefault();
          topNavigation.classList.add("exiting");
          document.body.classList.add("exiting");
          setTimeout(
            () => {
              window.location.href = path;
            },
            window.innerWidth <= 768 ? 500 : 1000,
          );
        }
      });
    });
  }

  // Handle Navigation Clicks
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const path = link.getAttribute("href");
      const position = link.getAttribute("data-pos");
      const linkId = link.getAttribute("data-target");

      handleNavClick(path, position, linkId);
    });
  });

  // Handle "More About Me" button click
  if (moreAboutBtn) {
    moreAboutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      handleNavClick("AboutMe.html", "95%", "link2");
    });
  }

  function handleNavClick(path, position, linkId) {
    updateNavUI(linkId);

    if (path === "#") {
      if (navigation) {
        navigation.style.left = position;
      }
      return;
    }

    // Trigger exit animation if applicable
    if (homePage) {
      homePage.classList.add("exiting");

      if (isProjectsPage) {
        const projectHeadings = document.querySelectorAll(
          ".mini-projects-section h2",
        );
        projectHeadings.forEach((heading) => {
          const originalText = heading.innerText;
          const letters = "qwertyuiopasdfghjklzxcvbnm";
          let iteration = originalText.length;
          let interval = null;

          interval = setInterval(() => {
            heading.innerText = originalText
              .split("")
              .map((letter, index) => {
                if (index < Math.floor(iteration)) {
                  return originalText[index];
                }
                if (index < Math.floor(iteration) + 1) {
                  return letters[Math.floor(Math.random() * 26)];
                }
                return "";
              })
              .join("");

            if (iteration <= 0) {
              clearInterval(interval);
              heading.innerText = "";
            }

            iteration -= 1 / 2;
          }, 30);
        });
      }
    }

    const isMobile = window.innerWidth <= 768;
    const exitDelay = isMobile ? 800 : 1000;
    const redirectDelay = isMobile ? 100 : 1000;

    // Delay navigation bar animation until exit animation completes
    setTimeout(() => {
      if (navigation && isProjectsPage) {
        navigation.classList.add("exiting");
      }

      if (navigation) {
        if (
          path.includes("Resume.html") &&
          !isProjectsPage &&
          window.innerWidth > 768
        ) {
          const rect = navigation.getBoundingClientRect();

          // Freeze current position to ensure smooth transition from any state
          navigation.style.transition = "none";
          navigation.style.position = "fixed";
          navigation.style.left = `${rect.left}px`;
          navigation.style.top = `${rect.top}px`;
          navigation.style.width = `${rect.width}px`;
          navigation.style.height = `${rect.height}px`;
          navigation.style.bottom = "auto";
          navigation.style.right = "auto";
          navigation.style.transform = "none";

          // Force reflow
          void navigation.offsetWidth;

          // Animate to top bar style
          navigation.style.transition = "all 1s ease-in-out";
          navigation.style.top = "-30%";
          navigation.style.left = "50%";
          navigation.style.width = "100%";
          navigation.style.height = "80px";
          navigation.style.borderRadius = "0";
        } else {
          // Normal navigation movement
          if (window.innerWidth > 768) {
            navigation.style.transition = "left 1s ease-in-out";
            navigation.style.left = position;
          } else {
            navigation.style.transition = "none";
          }
        }
      }

      // Redirect after nav bar animation completes
      setTimeout(() => {
        window.location.href = path;
      }, redirectDelay);
    }, exitDelay);
  }

  function handleExit(destination) {
    homePage.classList.add("exiting");
    setTimeout(() => {
      if (destination) window.location.href = destination;
    }, 1500); // 1s delay matches the CSS animation duration
  }

  function updateNavUI(activeId) {
    navLinks.forEach((link) => {
      const icon = link.querySelector("i");
      if (link.getAttribute("data-target") === activeId) {
        icon.style.color = "var(--text-color)"; // Active color
      } else {
        icon.style.color = "black";
      }
    });
  }
});
