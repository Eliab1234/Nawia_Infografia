document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Navigation & Header Effects ---
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Show/Hide and shrink navbar on scroll
  window.addEventListener('scroll', () => {
    // Mostrar el menú solo cuando se haya pasado el 70% del viewport inicial
    if (window.scrollY > window.innerHeight * 0.7) {
      navbar.classList.add('visible');
    } else {
      navbar.classList.remove('visible');
    }

    // Achicar el menú cuando pase completamente la sección de bienvenida (100vh)
    if (window.scrollY > window.innerHeight) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    trackActiveSection();
  });

  // Mobile menu toggle
  mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    mobileToggle.classList.toggle('active');
    
    // Animate hamburger to X
    const bars = mobileToggle.querySelectorAll('.bar');
    if (navMenu.classList.contains('active')) {
      bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      bars[1].style.opacity = '0';
      bars[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
    } else {
      bars[0].style.transform = 'none';
      bars[1].style.opacity = '1';
      bars[2].style.transform = 'none';
    }
  });

  // Close mobile menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      mobileToggle.classList.remove('active');
      const bars = mobileToggle.querySelectorAll('.bar');
      bars[0].style.transform = 'none';
      bars[1].style.opacity = '1';
      bars[2].style.transform = 'none';
    });
  });

  // Track active section to highlight nav link
  function trackActiveSection() {
    const scrollPos = window.scrollY + 100;
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
      if (scrollPos >= section.offsetTop && scrollPos < (section.offsetTop + section.offsetHeight)) {
        const id = section.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }

  // --- 2. Interactive AI Pathology Simulator ---
  const sampleData = {
    glaucoma: {
      heading: 'Sospecha de Glaucoma Avanzado',
      badge: 'Glaucoma Detectado',
      badgeClass: 'danger',
      desc: 'Se identifica un aumento en la excavación de la copa óptica (relación copa/disco de 0.72) y una reducción del anillo neurorretiniano en los sectores superior e inferior. Se recomienda programar tonometría y campo visual computarizado.',
      confidence: '97.8%',
      urgency: 'Alta',
      urgencyClass: 'text-danger',
      // SVG content representing glaucoma signs (large orange cup)
      svgContent: `
        <!-- Background Retina -->
        <circle cx="100" cy="100" r="70" fill="radial-gradient(circle, #5b1a0a 0%, #110300 100%)" opacity="0.95"/>
        <!-- Large excavado optic cup (yellow-orange) -->
        <ellipse cx="105" cy="100" rx="24" ry="22" fill="rgba(251, 191, 36, 0.4)" stroke="#f59e0b" stroke-width="2"/>
        <ellipse cx="105" cy="100" rx="16" ry="14" fill="#ffffff" opacity="0.6"/>
        <!-- Thinned vessels deviating at the edge -->
        <path d="M105 100 Q 130 80, 165 70 T 190 60 M105 100 Q 80 120, 45 130 T 15 150 M105 100 Q 140 110, 170 125 T 185 145 M105 100 Q 75 75, 40 50 T 10 25" fill="none" stroke="#ef4444" stroke-width="1" opacity="0.5" stroke-linecap="round"/>
        <path d="M105 100 C 115 90, 120 95, 135 90" fill="none" stroke="#10b981" stroke-width="1.2" opacity="0.5" stroke-linecap="round"/>
      `
    },
    catarata: {
      heading: 'Opacidad de Medios / Catarata Senil',
      badge: 'Catarata Detectada',
      badgeClass: 'warning',
      desc: 'El haz del escáner detecta una opacidad difusa en el cristalino que obstruye la visualización nítida del árbol vascular de la retina. Se observa un filtro turbio blanquecino uniforme. Requiere evaluación por lámpara de hendidura.',
      confidence: '96.5%',
      urgency: 'Media',
      urgencyClass: 'text-warning',
      // SVG content representing cataracts (cloudy white/yellow overlay)
      svgContent: `
        <!-- Background Retina -->
        <circle cx="100" cy="100" r="70" fill="radial-gradient(circle, #4c1d1d 0%, #1e1b4b 100%)"/>
        <!-- Standard optic disc (less visible) -->
        <circle cx="110" cy="100" r="12" fill="rgba(251, 191, 36, 0.2)" stroke="rgba(251, 191, 36, 0.4)" stroke-width="1"/>
        <!-- Blurred vascular structure -->
        <path d="M110 100 Q 135 80, 165 75 M110 100 Q 85 120, 50 135 M110 100 Q 140 110, 170 120 M110 100 Q 80 80, 45 60" fill="none" stroke="rgba(239, 68, 68, 0.3)" stroke-width="1" stroke-linecap="round"/>
        <!-- Opacity haze layer -->
        <circle cx="100" cy="100" r="65" fill="rgba(241, 245, 249, 0.75)" filter="url(#blur-effect)"/>
        <defs>
          <filter id="blur-effect">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
      `
    },
    normal: {
      heading: 'Retina Saludable y Normotensa',
      badge: 'Examen Normal',
      badgeClass: 'healthy',
      desc: 'Estructuras retinales dentro de los límites normales. Papila óptica de bordes definidos, coloración rosada adecuada. Relación copa-disco (C/D) fisiológica de 0.28. Árbol vascular íntegro con trayectos arteriales y venosos normales, mácula libre.',
      confidence: '99.1%',
      urgency: 'Nula',
      urgencyClass: 'text-success',
      // SVG content representing healthy retina
      svgContent: `
        <!-- Background Retina -->
        <circle cx="100" cy="100" r="70" fill="radial-gradient(circle, #7f1d1d 0%, #180202 100%)"/>
        <!-- Healthy sharp optic disc -->
        <circle cx="110" cy="100" r="10" fill="rgba(251, 191, 36, 0.4)" stroke="#f59e0b" stroke-width="1.5"/>
        <circle cx="110" cy="100" r="3" fill="#ffffff" opacity="0.8"/>
        <!-- Clear sharp blood vessels -->
        <path d="M110 100 Q 135 75, 175 60 T 195 50 M110 100 Q 85 120, 40 135 T 10 155 M110 100 Q 140 110, 175 130 T 190 155 M110 100 Q 80 75, 45 50 T 15 20" fill="none" stroke="#ef4444" stroke-width="1.6" opacity="0.95" stroke-linecap="round"/>
        <path d="M110 100 Q 130 90, 150 95 M110 100 Q 95 90, 80 70 M110 100 Q 120 115, 130 135" fill="none" stroke="#3b82f6" stroke-width="1" opacity="0.8" stroke-linecap="round"/>
        <!-- Macula lutea area (darker spot, normal) -->
        <circle cx="70" cy="100" r="8" fill="rgba(69, 10, 10, 0.7)" stroke="rgba(127, 29, 29, 0.4)" stroke-width="1"/>
      `
    }
  };

  const sampleButtons = document.querySelectorAll('.retina-btn');
  const btnStartScan = document.getElementById('btn-start-scan');
  const svgScanContent = document.getElementById('svg-scan-content');
  const scanLaserLine = document.getElementById('scan-laser-line');
  const scanLoader = document.getElementById('scan-loader');
  const progressBarFill = document.getElementById('progress-bar-fill');
  const analysisReport = document.getElementById('analysis-report');
  const viewerStatus = document.getElementById('viewer-status');

  let currentSelectedSample = 'glaucoma';
  let isScanning = false;

  // Load initial svg content
  updateViewerScreen(currentSelectedSample);

  sampleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (isScanning) return; // Prevent changing sample while scanning
      
      sampleButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      currentSelectedSample = btn.dataset.sample;
      updateViewerScreen(currentSelectedSample);
      
      // Reset report and state
      analysisReport.classList.add('hidden');
      viewerStatus.textContent = 'En espera';
      viewerStatus.className = 'viewer-status-badge offline';
    });
  });

  function updateViewerScreen(sampleKey) {
    svgScanContent.innerHTML = sampleData[sampleKey].svgContent;
  }

  btnStartScan.addEventListener('click', () => {
    if (isScanning) return;
    
    isScanning = true;
    btnStartScan.classList.add('scanning');
    btnStartScan.disabled = true;
    
    // Reset loader, progress and report
    analysisReport.classList.add('hidden');
    scanLoader.classList.remove('hidden');
    scanLaserLine.classList.remove('hidden');
    progressBarFill.style.width = '0%';
    
    viewerStatus.textContent = 'Analizando...';
    viewerStatus.className = 'viewer-status-badge scanning';
    
    // Simulate loading progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += 4;
      progressBarFill.style.width = `${progress}%`;
      
      if (progress >= 100) {
        clearInterval(interval);
        completeScan();
      }
    }, 80); // ~2 seconds total scan time
  });

  function completeScan() {
    isScanning = false;
    btnStartScan.classList.remove('scanning');
    btnStartScan.disabled = false;
    scanLoader.classList.add('hidden');
    scanLaserLine.classList.add('hidden');
    
    // Show report details dynamically
    const data = sampleData[currentSelectedSample];
    
    const badge = document.getElementById('report-badge');
    badge.textContent = data.badge;
    badge.className = `report-badge ${data.badgeClass}`;
    
    document.getElementById('report-heading').textContent = data.heading;
    document.getElementById('report-desc').textContent = data.desc;
    document.getElementById('report-confidence').textContent = data.confidence;
    
    const urgency = document.getElementById('report-urgency');
    urgency.textContent = data.urgency;
    urgency.className = `metric-val ${data.urgencyClass}`;
    
    analysisReport.classList.remove('hidden');
    
    viewerStatus.textContent = 'Completado';
    viewerStatus.className = 'viewer-status-badge complete';
  }

  // --- 3. Interactive ROI Business Calculator ---
  const rangePatients = document.getElementById('range-patients');
  const rangePrice = document.getElementById('range-price');
  const rangeTime = document.getElementById('range-time');
  
  const valPatients = document.getElementById('val-patients');
  const valPrice = document.getElementById('val-price');
  const valTime = document.getElementById('val-time');
  
  const resHours = document.getElementById('res-hours');
  const resMoney = document.getElementById('res-money');
  const resPercent = document.getElementById('res-percent');
  const roiProgressFill = document.getElementById('roi-progress-fill');

  function calculateROI() {
    const patientsPerDay = parseInt(rangePatients.value, 10);
    const consultPrice = parseInt(rangePrice.value, 10);
    const currentTriageTime = parseInt(rangeTime.value, 10);
    
    // Update labels
    valPatients.textContent = patientsPerDay;
    valPrice.textContent = `S/. ${consultPrice}`;
    valTime.textContent = `${currentTriageTime} min`;
    
    // Calculation parameters:
    // With NAWIA, triage/capture takes an average of 4 minutes per patient.
    const nawiaTriageTime = 4;
    const minutesSavedPerPatient = Math.max(0, currentTriageTime - nawiaTriageTime);
    
    const workingDaysPerMonth = 22;
    const totalPatientsPerMonth = patientsPerDay * workingDaysPerMonth;
    
    // 1. Hours saved per month
    const totalHoursSaved = Math.round((totalPatientsPerMonth * minutesSavedPerPatient) / 60);
    resHours.textContent = `${totalHoursSaved} hrs`;
    
    // 2. Proyected extra revenue:
    // With triage time shortened, the clinic handles consultations faster, increasing throughput.
    // Let's assume a realistic capacity gain: saving X triage minutes allows taking 20% more patients per day.
    // Proyected Monthly Extra revenue = 20% * totalPatientsPerMonth * consultPrice
    const extraCapacityRatio = 0.20;
    const monthlyExtraRevenue = Math.round(totalPatientsPerMonth * extraCapacityRatio * consultPrice);
    
    // Format money nicely (e.g. S/. 5,280)
    resMoney.textContent = `S/. ${monthlyExtraRevenue.toLocaleString('es-PE')}`;
    
    // 3. Efficiency increase in triage
    const efficiencyIncrease = currentTriageTime > 0 
      ? Math.round((minutesSavedPerPatient / currentTriageTime) * 100) 
      : 0;
    
    resPercent.textContent = `${efficiencyIncrease}%`;
    roiProgressFill.style.width = `${Math.min(100, efficiencyIncrease)}%`;
  }

  // Attach event listeners to sliders
  rangePatients.addEventListener('input', calculateROI);
  rangePrice.addEventListener('input', calculateROI);
  rangeTime.addEventListener('input', calculateROI);
  
  // Run initial calculation
  calculateROI();

  // --- 4. FAQ Accordion Logic ---
  const faqTriggers = document.querySelectorAll('.faq-trigger');

  faqTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const faqItem = trigger.parentElement;
      const isActive = faqItem.classList.contains('active');
      
      // Close all accordions first
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        item.querySelector('.faq-content').style.maxHeight = '0';
      });
      
      // If the clicked one wasn't active, open it
      if (!isActive) {
        faqItem.classList.add('active');
        const content = faqItem.querySelector('.faq-content');
        // Set max-height to the scrollHeight so it transitions smoothly
        content.style.maxHeight = `${content.scrollHeight + 20}px`;
      }
    });
  });
});
