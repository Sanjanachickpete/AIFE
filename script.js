document.addEventListener('DOMContentLoaded', () => {
  // Check if PortfolioConfig exists
  if (typeof PortfolioConfig === 'undefined') {
    console.error('PortfolioConfig is not loaded. Make sure config.js is linked correctly.');
    return;
  }

  // ==========================================================================
  // 1. Dynamic Data Binding
  // ==========================================================================
  const loadPortfolioData = () => {
    const { profile, about, skills, projects, experience, education } = PortfolioConfig;

    // Profile & Hero
    document.getElementById('hero-name').textContent = profile.name;
    document.getElementById('hero-subtitle').textContent = profile.title;
    document.getElementById('hero-bio').textContent = profile.bio;
    document.title = `${profile.name} | ${profile.title}`;

    // About Me
    document.getElementById('about-tagline').textContent = about.tagline;
    document.getElementById('about-description').textContent = about.description;
    
    const resumeBtn = document.getElementById('resume-download-btn');
    if (profile.resumeUrl && profile.resumeUrl !== '#') {
      resumeBtn.href = profile.resumeUrl;
    } else {
      resumeBtn.style.display = 'none';
    }

    // Social Links generator helper
    const generateSocialLinksHTML = (classes = "") => {
      let html = '';
      if (profile.linkedin) {
        html += `<a href="${profile.linkedin}" target="_blank" class="social-icon ${classes}" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>`;
      }
      if (profile.github) {
        html += `<a href="${profile.github}" target="_blank" class="social-icon ${classes}" aria-label="GitHub"><i class="fa-brands fa-github"></i></a>`;
      }
      if (profile.email) {
        html += `<a href="mailto:${profile.email}" class="social-icon ${classes}" aria-label="Email"><i class="fa-regular fa-envelope"></i></a>`;
      }
      return html;
    };

    document.getElementById('hero-socials').innerHTML = generateSocialLinksHTML();
    document.getElementById('footer-socials').innerHTML = generateSocialLinksHTML();

    // Contact Details
    const emailLink = document.getElementById('contact-email');
    emailLink.href = `mailto:${profile.email}`;
    emailLink.textContent = profile.email;

    document.getElementById('contact-location').textContent = profile.location;

    const linkedinLink = document.getElementById('contact-linkedin');
    linkedinLink.href = profile.linkedin;
    // Extract profile name from link for neat display
    const linkedinUsername = profile.linkedin.split('/in/')[1] || "LinkedIn Profile";
    linkedinLink.textContent = linkedinUsername;

    // Current Year in Footer
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // 1.1 Render Skills
    const skillsContainer = document.getElementById('skills-container');
    skillsContainer.innerHTML = skills.map((cat, idx) => `
      <div class="skills-category glass scroll-reveal">
        <h3 class="category-title">
          <i class="${idx === 0 ? 'fa-solid fa-code' : idx === 1 ? 'fa-solid fa-server' : 'fa-solid fa-screwdriver-wrench'}"></i>
          ${cat.category}
        </h3>
        <div class="skill-list">
          ${cat.items.map(skill => `
            <div class="skill-item">
              <div class="skill-info">
                <span>${skill.name}</span>
                <span>${skill.level}%</span>
              </div>
              <div class="skill-bar">
                <div class="skill-progress" data-level="${skill.level}"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');

    // 1.2 Render Projects
    const projectsContainer = document.getElementById('projects-container');
    const renderProjects = (filter = 'all') => {
      projectsContainer.innerHTML = projects.map(proj => {
        // filter logic
        const isFeatured = proj.featured;
        if (filter === 'featured' && !isFeatured) return '';
        if (filter === 'other' && isFeatured) return '';

        const iconClass = proj.title.toLowerCase().includes('weather') ? 'fa-cloud-sun' 
                        : proj.title.toLowerCase().includes('pass') ? 'fa-shield-halved'
                        : proj.title.toLowerCase().includes('task') ? 'fa-square-poll-vertical'
                        : 'fa-cubes';

        return `
          <div class="project-card glass scroll-reveal ${isFeatured ? 'featured-card' : 'other-card'}">
            <div class="project-card-header">
              <div class="project-icon"><i class="fa-solid ${iconClass}"></i></div>
              ${isFeatured ? '<span class="project-featured-badge">Featured</span>' : ''}
            </div>
            <div class="project-card-body">
              <h3>${proj.title}</h3>
              <p>${proj.description}</p>
              <div class="project-tech">
                ${proj.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
              </div>
              <div class="project-links">
                ${proj.liveUrl && proj.liveUrl !== '#' ? `
                  <a href="${proj.liveUrl}" target="_blank" class="project-link-item">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i> Demo
                  </a>
                ` : ''}
                ${proj.githubUrl && proj.githubUrl !== '#' ? `
                  <a href="${proj.githubUrl}" target="_blank" class="project-link-item">
                    <i class="fa-brands fa-github"></i> Source
                  </a>
                ` : ''}
              </div>
            </div>
          </div>
        `;
      }).join('');

      // Refresh Scroll Reveal observers on dynamically rendered cards
      setupScrollReveal();
    };

    renderProjects('all');

    // Filter Navigation Handler
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProjects(btn.dataset.filter);
      });
    });

    // 1.3 Render Experience Timeline
    const experienceList = document.getElementById('experience-list');
    experienceList.innerHTML = experience.map(exp => `
      <div class="timeline-item">
        <div class="timeline-period">${exp.period}</div>
        <h4 class="timeline-title">${exp.role}</h4>
        <div class="timeline-org">${exp.company}</div>
        <p class="timeline-desc">${exp.description}</p>
      </div>
    `).join('');

    // 1.4 Render Education Timeline
    const educationList = document.getElementById('education-list');
    educationList.innerHTML = education.map(edu => `
      <div class="timeline-item">
        <div class="timeline-period">${edu.period}</div>
        <h4 class="timeline-title">${edu.degree}</h4>
        <div class="timeline-org">${edu.school}</div>
        <p class="timeline-desc">${edu.description}</p>
      </div>
    `).join('');
  };

  // ==========================================================================
  // 2. Navigation Header & Active links scrolling
  // ==========================================================================
  const header = document.querySelector('.main-header');
  const navMenu = document.getElementById('nav-menu');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const navLinks = document.querySelectorAll('.nav-link');

  // Change navbar background on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
  mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  // Close Mobile Menu on Navlink Click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileToggle.classList.remove('open');
      navMenu.classList.remove('open');
    });
  });

  // Active Link Highlighter on Scroll
  const sections = document.querySelectorAll('section');
  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px',
    threshold: 0
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => navObserver.observe(section));

  // ==========================================================================
  // 3. Theme Toggle (Light / Dark Mode)
  // ==========================================================================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = themeToggleBtn.querySelector('i');
  const htmlElement = document.documentElement;

  // Read theme from local storage or fallback to system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  const currentTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
  htmlElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);

  themeToggleBtn.addEventListener('click', () => {
    const isDark = htmlElement.getAttribute('data-theme') === 'dark';
    const nextTheme = isDark ? 'light' : 'dark';
    htmlElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);
    updateThemeIcon(nextTheme);
  });

  function updateThemeIcon(theme) {
    if (theme === 'dark') {
      themeIcon.className = 'fa-solid fa-sun';
    } else {
      themeIcon.className = 'fa-solid fa-moon';
    }
  }

  // ==========================================================================
  // 4. Scroll Reveal Animations & Skills Progression Triggers
  // ==========================================================================
  function setupScrollReveal() {
    const reveals = document.querySelectorAll('.scroll-reveal');
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          
          // Animate Skills bar if it's within the revealed block
          const skillBars = entry.target.querySelectorAll('.skill-progress');
          skillBars.forEach(bar => {
            bar.style.width = `${bar.dataset.level}%`;
          });
        }
      });
    }, { threshold: 0.1 });

    reveals.forEach(element => revealObserver.observe(element));
  }

  // ==========================================================================
  // 5. Interactive Canvas Particle Background
  // ==========================================================================
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  
  let particles = [];
  let mouse = { x: null, y: null, radius: 100 };

  // Track resizing
  const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
  };

  class Particle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.baseX = x;
      this.baseY = y;
      this.size = Math.random() * 2 + 1;
      this.speedX = (Math.random() - 0.5) * 0.8;
      this.speedY = (Math.random() - 0.5) * 0.8;
      this.density = (Math.random() * 20) + 15;
    }

    update() {
      // Regular drift movement
      this.x += this.speedX;
      this.y += this.speedY;

      // Bounce boundaries
      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

      // Mouse interactive push/attract
      if (mouse.x !== null && mouse.y !== null) {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < mouse.radius) {
          let forceDirectionX = dx / distance;
          let forceDirectionY = dy / distance;
          let maxDistance = mouse.radius;
          let force = (maxDistance - distance) / maxDistance;
          let directionX = forceDirectionX * force * this.density;
          let directionY = forceDirectionY * force * this.density;
          
          this.x -= directionX * 0.2;
          this.y -= directionY * 0.2;
        }
      }
    }

    draw() {
      const currentTheme = htmlElement.getAttribute('data-theme');
      ctx.fillStyle = currentTheme === 'dark' ? 'rgba(99, 102, 241, 0.45)' : 'rgba(79, 70, 229, 0.15)';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
    }
  }

  const initParticles = () => {
    particles = [];
    // Adjust particle count relative to screen size
    const quantity = Math.floor((canvas.width * canvas.height) / 14000);
    for (let i = 0; i < Math.min(quantity, 85); i++) {
      particles.push(new Particle(Math.random() * canvas.width, Math.random() * canvas.height));
    }
  };

  const drawLines = () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const maxDist = 130;
    
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        let dx = particles[a].x - particles[b].x;
        let dy = particles[a].y - particles[b].y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDist) {
          let alpha = (1 - (dist / maxDist)) * 0.15;
          ctx.strokeStyle = currentTheme === 'dark' 
            ? `rgba(6, 182, 212, ${alpha})` 
            : `rgba(8, 145, 178, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  };

  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    drawLines();
    requestAnimationFrame(animate);
  };

  window.addEventListener('resize', resizeCanvas);
  
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Run Canvas
  resizeCanvas();
  animate();

  // ==========================================================================
  // 6. Contact Form Validation and Mock Submission Feedback
  // ==========================================================================
  const contactForm = document.getElementById('contact-form');
  const statusOverlay = document.getElementById('form-status');
  const closeStatusBtn = statusOverlay.querySelector('.btn-status-close');

  const validateField = (inputEl) => {
    const parent = inputEl.parentElement;
    let isValid = true;
    
    if (inputEl.hasAttribute('required') && !inputEl.value.trim()) {
      isValid = false;
    } else if (inputEl.type === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      isValid = emailRegex.test(inputEl.value.trim());
    }

    if (!isValid) {
      parent.classList.add('invalid');
    } else {
      parent.classList.remove('invalid');
    }
    return isValid;
  };

  // Add real-time change validation
  const inputs = contactForm.querySelectorAll('input, textarea');
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      if (input.parentElement.classList.contains('invalid')) {
        validateField(input);
      }
    });
    input.addEventListener('blur', () => {
      validateField(input);
    });
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isFormValid = true;

    inputs.forEach(input => {
      if (!validateField(input)) {
        isFormValid = false;
      }
    });

    if (isFormValid) {
      const submitBtn = contactForm.querySelector('.btn-submit');
      const submitText = submitBtn.querySelector('span');
      const originalText = submitText.textContent;
      
      // Visual feedback loading state
      submitBtn.disabled = true;
      submitText.innerHTML = 'Sending... <i class="fa-solid fa-circle-notch fa-spin"></i>';

      // Emulate network latency
      setTimeout(() => {
        // Show success layout
        showStatusModal(true, 'Message Sent!', 'Thank you, your message has been transmitted successfully. I will reach out shortly.');
        contactForm.reset();
        
        // Reset button
        submitBtn.disabled = false;
        submitText.textContent = originalText;
      }, 1500);
    }
  });

  const showStatusModal = (isSuccess, title, desc) => {
    statusOverlay.className = 'form-status-overlay active ' + (isSuccess ? 'success' : 'error');
    
    const icon = statusOverlay.querySelector('.status-icon');
    icon.className = isSuccess ? 'status-icon fa-solid fa-circle-check' : 'status-icon fa-solid fa-circle-xmark';
    
    statusOverlay.querySelector('.status-title').textContent = title;
    statusOverlay.querySelector('.status-text').textContent = desc;
  };

  closeStatusBtn.addEventListener('click', () => {
    statusOverlay.classList.remove('active');
  });

  // Run initialization
  loadPortfolioData();
});
