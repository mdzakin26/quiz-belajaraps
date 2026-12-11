(function () {
  'use strict';

  /* ==========================================================================
     1. Data Definitions (Questions & Learning Preference Profiles)
     ========================================================================== */
  const TOTAL_QUESTIONS = 8;

  const QUESTIONS = [
    {
      id: 1,
      text: 'Saat mempelajari materi baru yang cukup sulit, cara apa yang paling membantumu cepat paham?',
      options: [
        {
          category: 'visual',
          text: 'Melihat diagram, grafik, mind map, atau menonton video dengan ilustrasi visual yang jelas.'
        },
        {
          category: 'auditori',
          text: 'Mendengarkan penjelasan guru atau teman, berdiskusi, atau mengulang konsep dengan suara keras.'
        },
        {
          category: 'kinestetik',
          text: 'Langsung mencoba mengerjakan latihan soal, mempraktikkan simulasi, atau membuat catatan ringkas sendiri.'
        }
      ]
    },
    {
      id: 2,
      text: 'Ketika harus menghafal istilah atau informasi penting untuk ujian, apa yang paling efektif buatmu?',
      options: [
        {
          category: 'auditori',
          text: 'Membacanya berulang kali dengan suara pelan atau mengubahnya menjadi kalimat yang berirama.'
        },
        {
          category: 'visual',
          text: 'Menandai kata kunci dengan warna stabilo berbeda dan mengingat posisi catatannya di halaman.'
        },
        {
          category: 'kinestetik',
          text: 'Menulis ulang poin-poin pentingnya berkali-kali atau berjalan kecil sambil menguji diri sendiri.'
        }
      ]
    },
    {
      id: 3,
      text: 'Saat baru pertama kali menggunakan aplikasi atau alat baru, langkah apa yang biasanya kamu ambil?',
      options: [
        {
          category: 'kinestetik',
          text: 'Langsung menekan menu dan mencoba fitur-fiturnya sendiri sambil belajar dari percobaan.'
        },
        {
          category: 'visual',
          text: 'Melihat panduan bergambar, infografis langkah, atau video tutorial di layar terlebih dahulu.'
        },
        {
          category: 'auditori',
          text: 'Bertanya kepada orang yang sudah paham dan mendengarkan penjelasannya langkah demi langkah.'
        }
      ]
    },
    {
      id: 4,
      text: 'Saat mengulang pelajaran di rumah, kebiasaan belajar mana yang terasa paling nyaman?',
      options: [
        {
          category: 'visual',
          text: 'Merapikan catatan dengan tabel, bagan alur, dan skema warna agar terstruktur.'
        },
        {
          category: 'kinestetik',
          text: 'Mengerjakan paket latihan soal, kartu kuis fisik, atau membuat proyek mini dari materi.'
        },
        {
          category: 'auditori',
          text: 'Mendengarkan rekaman materi, podcast belajar, atau menjelaskan ulang isi bab ke teman.'
        }
      ]
    },
    {
      id: 5,
      text: 'Ketika kelas berlangsung cukup lama dan fokus mulai menurun, apa yang biasanya membantu fokusmu kembali?',
      options: [
        {
          category: 'auditori',
          text: 'Terlibat dalam tanya jawab atau mendengar variasi intonasi dan contoh cerita dari pengajar.'
        },
        {
          category: 'kinestetik',
          text: 'Menggerakkan tangan untuk mencatat, mengubah posisi duduk, atau mengikuti aktivitas praktik singkat.'
        },
        {
          category: 'visual',
          text: 'Melihat slide presentasi yang rapi, ilustrasi papan tulis, atau coretan sketsa konsep.'
        }
      ]
    },
    {
      id: 6,
      text: 'Jika temanmu meminta bantuan untuk memahami topik yang sudah kamu kuasai, bagaimana caramu menjelaskannya?',
      options: [
        {
          category: 'visual',
          text: 'Menggambar skema, panah alur, atau contoh visual di kertas agar ia melihat gambarannya.'
        },
        {
          category: 'auditori',
          text: 'Menceritakannya secara lisan dengan analogi yang mudah didengar dan membuka ruang diskusi.'
        },
        {
          category: 'kinestetik',
          text: 'Mengajaknya langsung mempraktikkan contoh soal atau memperagakan langkahnya bersama.'
        }
      ]
    },
    {
      id: 7,
      text: 'Saat membaca buku teks atau artikel pelajaran yang panjang, hal apa yang paling membantumu bertahan sampai selesai?',
      options: [
        {
          category: 'kinestetik',
          text: 'Menyiapkan pulpen untuk menggarisbawahi, membuat tanda di pinggir halaman, dan langsung mencoba contohnya.'
        },
        {
          category: 'auditori',
          text: 'Membayangkan nada penjelasan atau membacakan bagian penting secara perlahan agar terdengar jelas.'
        },
        {
          category: 'visual',
          text: 'Mengamati gambar pendukung, kotak ringkasan, grafik, dan tata letak subjudul yang terpisah rapi.'
        }
      ]
    },
    {
      id: 8,
      text: 'Setelah mengikuti sesi belajar kelompok, bagian mana yang paling sering kamu ingat?',
      options: [
        {
          category: 'auditori',
          text: 'Poin diskusi, suara pendapat teman, dan kesimpulan yang diucapkan bersama.'
        },
        {
          category: 'kinestetik',
          text: 'Aktivitas mengerjakan soal bareng, menulis papan tulis, atau simulasi yang dilakukan bersama.'
        },
        {
          category: 'visual',
          text: 'Bentuk rangkuman, warna catatan, atau tampilan slide yang dilihat selama diskusi.'
        }
      ]
    }
  ];

  const CATEGORY_META = {
    visual: {
      key: 'visual',
      label: 'Visual',
      title: 'Gaya Belajar Visual',
      illustration: 'assets/images/result-visual.svg',
      illustrationAlt: 'Ilustrasi peta konsep dan catatan visual untuk Gaya Belajar Visual',
      description:
        'Kamu paling mudah memahami informasi ketika materi disajikan dalam bentuk gambar, diagram, peta konsep, warna penanda, atau video ilustrasi yang terstruktur rapi.',
      strengths: ['Peta Konsep', 'Kode Warna', 'Diagram Visual'],
      tips: [
        {
          title: 'Ubah ringkasan menjadi peta konsep',
          desc: 'Hubungkan topik utama dan subtopik dengan panah atau kotak sederhana agar alur materi terlihat utuh dalam satu halaman.'
        },
        {
          title: 'Gunakan kode warna yang konsisten',
          desc: 'Bedakan warna stabilo untuk definisi, rumus penting, dan contoh soal supaya otak lebih cepat menemukan kata kunci.'
        },
        {
          title: 'Manfaatkan video animasi atau infografis',
          desc: 'Saat membaca teks terasa berat, cari video penjelasan berdiagram terlebih dahulu untuk membangun gambaran besarnya.'
        }
      ]
    },
    auditori: {
      key: 'auditori',
      label: 'Auditori',
      title: 'Gaya Belajar Auditori',
      illustration: 'assets/images/result-auditori.svg',
      illustrationAlt: 'Ilustrasi headphone dan gelombang suara untuk Gaya Belajar Auditori',
      description:
        'Kamu paling cepat menyerap informasi melalui penjelasan lisan, diskusi aktif, ritme suara, dan mengulang konsep dengan mengucapkannya kembali secara jelas.',
      strengths: ['Diskusi Aktif', 'Penjelasan Lisan', 'Ingatan Audio'],
      tips: [
        {
          title: 'Terapkan teknik jelaskan ulang dengan suara',
          desc: 'Setelah membaca satu subbab, coba rangkum intinya dengan suara lantang seolah sedang mengajar teman di depanmu.'
        },
        {
          title: 'Belajar lewat diskusi atau tanya jawab',
          desc: 'Jadwalkan sesi diskusi singkat bersama teman untuk saling bertukar penjelasan agar konsep terasa lebih hidup.'
        },
        {
          title: 'Gunakan rekaman ringkasan atau audio edukasi',
          desc: 'Rekam poin-poin penting dengan suaramu sendiri dan putar kembali saat mengulang materi menjelang kuis.'
        }
      ]
    },
    kinestetik: {
      key: 'kinestetik',
      label: 'Kinestetik',
      title: 'Gaya Belajar Kinestetik',
      illustration: 'assets/images/result-kinestetik.svg',
      illustrationAlt: 'Ilustrasi praktik langsung dan aktivitas belajar untuk Gaya Belajar Kinestetik',
      description:
        'Kamu paling mudah memahami pelajaran saat terlibat langsung—mencoba latihan soal, membuat simulasi nyata, menulis ulang poin kunci, dan belajar dengan jeda gerak teratur.',
      strengths: ['Praktik Langsung', 'Latihan Soal', 'Simulasi Nyata'],
      tips: [
        {
          title: 'Mulai dari contoh soal lalu tarik konsepnya',
          desc: 'Alih-alih membaca teori terlalu lama, langsung kerjakan satu atau dua latihan soal agar otak langsung melihat cara kerjanya.'
        },
        {
          title: 'Buat catatan aktif dengan tulisan tangan',
          desc: 'Menulis ringkasan singkat, menggambar skema dengan tangan, atau memakai kartu flashcard fisik membantu ingatan menempel lebih kuat.'
        },
        {
          title: 'Gunakan ritme belajar singkat dengan jeda gerak',
          desc: 'Bagi waktu belajar ke blok 25 menit fokus praktik, lalu selingi peregangan 5 menit agar energi dan konsentrasi tetap terjaga.'
        }
      ]
    }
  };

  const ALLOWED_EVENTS = new Set([
    'PageView',
    'ViewContent',
    'QuizStart',
    'QuizComplete',
    'Lead'
  ]);

  /* ==========================================================================
     2. Application State (Strictly In-Memory; Zero Storage/Transmission)
     ========================================================================== */
  const state = {
    currentView: 'landing',
    currentQuestionIndex: 0,
    answers: new Array(TOTAL_QUESTIONS).fill(null),
    highestVisitedIndex: 0,
    hasViewedContent: false,
    userProfile: {
      fullName: '',
      email: ''
    }
  };

  /* ==========================================================================
     3. DOM References
     ========================================================================== */
  const views = {
    landing: document.getElementById('landing-view'),
    quiz: document.getElementById('quiz-view'),
    lead: document.getElementById('lead-view'),
    result: document.getElementById('result-view')
  };

  const mobileMenuBtn = document.getElementById('mobile-menu-toggle');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');

  const quizStepBadge = document.getElementById('quiz-step-badge');
  const quizProgressPercent = document.getElementById('quiz-progress-percent');
  const quizProgressTrack = document.getElementById('quiz-progress-track');
  const questionTitle = document.getElementById('question-title');
  const quizOptions = document.getElementById('quiz-options');
  const quizError = document.getElementById('quiz-error');
  const prevQuestionBtn = document.getElementById('prev-question-btn');
  const nextQuestionBtn = document.getElementById('next-question-btn');
  const nextBtnLabel = document.getElementById('next-btn-label');
  const exitQuizBtn = document.getElementById('exit-quiz-btn');

  const backToQuizBtn = document.getElementById('back-to-quiz-btn');
  const leadForm = document.getElementById('lead-form');
  const leadTitle = document.getElementById('lead-title');
  const leadNameInput = document.getElementById('lead-name');
  const leadEmailInput = document.getElementById('lead-email');
  const leadNameError = document.getElementById('lead-name-error');
  const leadEmailError = document.getElementById('lead-email-error');

  const resultBadgeText = document.getElementById('result-badge-text');
  const resultGreeting = document.getElementById('result-greeting');
  const resultTitle = document.getElementById('result-title');
  const resultDescription = document.getElementById('result-description');
  const resultIllustration = document.getElementById('result-illustration');
  const scoreBars = document.getElementById('score-bars');
  const strengthTags = document.getElementById('strength-tags');
  const tipsHeading = document.getElementById('tips-heading');
  const resultTips = document.getElementById('result-tips');
  const restartQuizTopBtn = document.getElementById('restart-quiz-top-btn');
  const restartQuizBtn = document.getElementById('restart-quiz-btn');
  const backHomeBtn = document.getElementById('back-home-btn');

  /* ==========================================================================
     4. Simulated Tracking Preparation (Console-only, No PII)
     ========================================================================== */
  function trackEvent(eventName) {
    if (!ALLOWED_EVENTS.has(eventName)) {
      return;
    }
    console.log(eventName);
  }

  /* ==========================================================================
     5. Pure Scoring & Validation Helpers
     ========================================================================== */
  function calculateScores(answers) {
    const scores = {
      visual: 0,
      auditori: 0,
      kinestetik: 0
    };

    answers.forEach((category) => {
      if (category && Object.prototype.hasOwnProperty.call(scores, category)) {
        scores[category] += 1;
      }
    });

    return scores;
  }

  function getDominantCategories(scores) {
    const entries = Object.entries(scores);
    const maxScore = Math.max(...entries.map(([, value]) => value));
    return entries
      .filter(([, value]) => value === maxScore)
      .map(([category]) => category);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  function clearUserProfile() {
    state.userProfile.fullName = '';
    state.userProfile.email = '';
    leadNameInput.value = '';
    leadEmailInput.value = '';
    clearLeadErrors();
  }

  function resetQuizState() {
    state.currentQuestionIndex = 0;
    state.answers = new Array(TOTAL_QUESTIONS).fill(null);
    state.highestVisitedIndex = 0;
    clearUserProfile();
  }

  /* ==========================================================================
     6. View Navigation
     ========================================================================== */
  function switchView(targetView) {
    state.currentView = targetView;

    Object.entries(views).forEach(([name, element]) => {
      const isActive = name === targetView;
      element.hidden = !isActive;
      element.setAttribute('aria-hidden', String(!isActive));
    });

    closeMobileMenu();
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (targetView === 'quiz') {
      questionTitle.focus({ preventScroll: true });
    } else if (targetView === 'lead') {
      leadTitle.focus({ preventScroll: true });
    } else if (targetView === 'result') {
      resultGreeting.focus({ preventScroll: true });
    }
  }

  function startQuiz() {
    resetQuizState();
    trackEvent('QuizStart');
    renderQuizQuestion();
    switchView('quiz');
  }

  function closeMobileMenu() {
    if (!mobileMenuBtn || !mobileNavDrawer) {
      return;
    }
    mobileNavDrawer.hidden = true;
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  /* ==========================================================================
     7. Quiz Rendering & Interaction
     ========================================================================== */
  function renderProgressSegments() {
    quizProgressTrack.innerHTML = '';

    for (let i = 0; i < TOTAL_QUESTIONS; i += 1) {
      const segBtn = document.createElement('button');
      segBtn.type = 'button';
      segBtn.className = 'progress-segment';

      const isAnswered = state.answers[i] !== null;
      const isCurrent = i === state.currentQuestionIndex;
      const canJump = isAnswered || i <= state.highestVisitedIndex;

      if (isCurrent) {
        segBtn.classList.add('is-current');
      } else if (isAnswered) {
        segBtn.classList.add('is-completed');
      }

      if (canJump && !isCurrent) {
        segBtn.classList.add('is-clickable');
        segBtn.setAttribute('aria-label', `Tinjau pertanyaan ${i + 1}`);
        segBtn.title = `Tinjau pertanyaan ${i + 1}`;
        segBtn.addEventListener('click', () => {
          state.currentQuestionIndex = i;
          renderQuizQuestion();
        });
      } else {
        segBtn.disabled = true;
        segBtn.setAttribute('aria-label', `Pertanyaan ${i + 1}`);
      }

      quizProgressTrack.appendChild(segBtn);
    }
  }

  function renderQuizQuestion() {
    const question = QUESTIONS[state.currentQuestionIndex];
    const selectedCategory = state.answers[state.currentQuestionIndex];
    const stepNumber = state.currentQuestionIndex + 1;
    const progressPct = Math.round((stepNumber / TOTAL_QUESTIONS) * 100);

    quizStepBadge.textContent = `Pertanyaan ${stepNumber} dari ${TOTAL_QUESTIONS}`;
    quizProgressPercent.textContent = `${progressPct}% selesai`;
    questionTitle.textContent = question.text;
    quizError.hidden = true;

    renderProgressSegments();

    quizOptions.innerHTML = '';
    const letters = ['A', 'B', 'C'];

    question.options.forEach((option, idx) => {
      const isSelected = selectedCategory === option.category;

      const optionBtn = document.createElement('button');
      optionBtn.type = 'button';
      optionBtn.className = `quiz-option${isSelected ? ' is-selected' : ''}`;
      optionBtn.setAttribute('role', 'radio');
      optionBtn.setAttribute('aria-checked', String(isSelected));
      optionBtn.dataset.category = option.category;

      const letterEl = document.createElement('span');
      letterEl.className = 'option-letter';
      letterEl.setAttribute('aria-hidden', 'true');
      letterEl.textContent = letters[idx];

      const textEl = document.createElement('span');
      textEl.className = 'option-text';
      textEl.textContent = option.text;

      const checkEl = document.createElement('span');
      checkEl.className = 'option-check';
      checkEl.setAttribute('aria-hidden', 'true');
      checkEl.innerHTML =
        '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';

      optionBtn.appendChild(letterEl);
      optionBtn.appendChild(textEl);
      optionBtn.appendChild(checkEl);

      optionBtn.addEventListener('click', () => {
        selectOption(option.category);
      });

      quizOptions.appendChild(optionBtn);
    });

    prevQuestionBtn.disabled = state.currentQuestionIndex === 0;
    nextBtnLabel.textContent =
      stepNumber === TOTAL_QUESTIONS ? 'Lanjut ke Hasil' : 'Selanjutnya';
    nextQuestionBtn.classList.toggle('is-pending', selectedCategory === null);
    nextQuestionBtn.setAttribute('aria-disabled', String(selectedCategory === null));
  }

  function selectOption(category) {
    state.answers[state.currentQuestionIndex] = category;
    quizError.hidden = true;

    const optionButtons = quizOptions.querySelectorAll('.quiz-option');
    optionButtons.forEach((btn) => {
      const isMatch = btn.dataset.category === category;
      btn.classList.toggle('is-selected', isMatch);
      btn.setAttribute('aria-checked', String(isMatch));
    });

    nextQuestionBtn.classList.remove('is-pending');
    nextQuestionBtn.setAttribute('aria-disabled', 'false');
    renderProgressSegments();
  }

  function handleNextQuestion() {
    if (state.answers[state.currentQuestionIndex] === null) {
      quizError.hidden = false;
      return;
    }

    if (state.currentQuestionIndex < TOTAL_QUESTIONS - 1) {
      state.currentQuestionIndex += 1;
      if (state.currentQuestionIndex > state.highestVisitedIndex) {
        state.highestVisitedIndex = state.currentQuestionIndex;
      }
      renderQuizQuestion();
    } else {
      trackEvent('QuizComplete');
      clearLeadErrors();
      switchView('lead');
    }
  }

  function handlePrevQuestion() {
    if (state.currentQuestionIndex > 0) {
      state.currentQuestionIndex -= 1;
      renderQuizQuestion();
    }
  }

  /* ==========================================================================
     8. Lead Form Validation & Submission
     ========================================================================== */
  function setFieldError(inputEl, errorEl, message) {
    inputEl.classList.add('is-invalid');
    inputEl.setAttribute('aria-invalid', 'true');
    errorEl.textContent = message;
    errorEl.hidden = false;
  }

  function clearFieldError(inputEl, errorEl) {
    inputEl.classList.remove('is-invalid');
    inputEl.removeAttribute('aria-invalid');
    errorEl.textContent = '';
    errorEl.hidden = true;
  }

  function clearLeadErrors() {
    clearFieldError(leadNameInput, leadNameError);
    clearFieldError(leadEmailInput, leadEmailError);
  }

  function validateLeadForm() {
    const trimmedName = leadNameInput.value.trim();
    const trimmedEmail = leadEmailInput.value.trim();
    let isValid = true;
    let firstInvalidField = null;

    if (!trimmedName) {
      setFieldError(
        leadNameInput,
        leadNameError,
        'Nama lengkap wajib diisi sebelum melihat hasil.'
      );
      isValid = false;
      firstInvalidField = leadNameInput;
    } else {
      clearFieldError(leadNameInput, leadNameError);
    }

    if (!trimmedEmail) {
      setFieldError(
        leadEmailInput,
        leadEmailError,
        'Alamat email wajib diisi sebelum melihat hasil.'
      );
      isValid = false;
      if (!firstInvalidField) {
        firstInvalidField = leadEmailInput;
      }
    } else if (!isValidEmail(trimmedEmail)) {
      setFieldError(
        leadEmailInput,
        leadEmailError,
        'Format email belum valid. Contoh yang benar: nabila@kampus.ac.id.'
      );
      isValid = false;
      if (!firstInvalidField) {
        firstInvalidField = leadEmailInput;
      }
    } else {
      clearFieldError(leadEmailInput, leadEmailError);
    }

    if (firstInvalidField) {
      firstInvalidField.focus();
    }

    return {
      isValid,
      fullName: trimmedName,
      email: trimmedEmail
    };
  }

  /* ==========================================================================
     9. Result Page Rendering
     ========================================================================== */
  function getCategoryIconSvg(category) {
    if (category === 'visual') {
      return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
    }
    if (category === 'auditori') {
      return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>';
    }
    return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"/><path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>';
  }

  function getTipIconSvg(category, tipIndex) {
    const icons = {
      visual: [
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="9" y="15" width="6" height="6" rx="1"/><path d="M6 9v3a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9"/><path d="M12 14v1"/></svg>',
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>'
      ],
      auditori: [
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>'
      ],
      kinestetik: [
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>'
      ]
    };
    const list = icons[category] || icons.visual;
    return list[tipIndex % list.length];
  }

  function renderScoreDistribution(scores) {
    scoreBars.innerHTML = '';

    ['visual', 'auditori', 'kinestetik'].forEach((category) => {
      const score = scores[category];
      const percentage = Math.round((score / TOTAL_QUESTIONS) * 100);
      const meta = CATEGORY_META[category];

      const row = document.createElement('div');
      row.className = 'score-row';

      const header = document.createElement('div');
      header.className = 'score-row-header';

      const label = document.createElement('span');
      label.className = `score-label score-label-${category}`;
      label.innerHTML = `${getCategoryIconSvg(category)}<span>${meta.label}</span>`;

      const value = document.createElement('span');
      value.className = 'score-value';
      value.textContent = `${percentage}% (${score}/${TOTAL_QUESTIONS})`;

      header.appendChild(label);
      header.appendChild(value);

      const track = document.createElement('div');
      track.className = 'score-track';
      track.setAttribute('role', 'progressbar');
      track.setAttribute('aria-label', `Skor ${meta.label}`);
      track.setAttribute('aria-valuemin', '0');
      track.setAttribute('aria-valuemax', String(TOTAL_QUESTIONS));
      track.setAttribute('aria-valuenow', String(score));

      const fill = document.createElement('div');
      fill.className = `score-fill score-fill-${category}`;
      fill.style.width = `${percentage}%`;

      track.appendChild(fill);
      row.appendChild(header);
      row.appendChild(track);
      scoreBars.appendChild(row);
    });
  }

  function renderResultPage() {
    const scores = calculateScores(state.answers);
    const dominant = getDominantCategories(scores);
    const isTied = dominant.length > 1;

    resultGreeting.textContent = `Halo, ${state.userProfile.fullName}! Ini profil gaya belajarmu:`;

    if (!isTied) {
      const profile = CATEGORY_META[dominant[0]];
      resultBadgeText.textContent = 'Preferensi Belajar Dominan';
      resultTitle.textContent = profile.title;
      resultDescription.textContent = profile.description;
      resultIllustration.src = profile.illustration;
      resultIllustration.alt = profile.illustrationAlt;

      strengthTags.innerHTML = '';
      profile.strengths.forEach((tag) => {
        const span = document.createElement('span');
        span.className = 'strength-tag';
        span.textContent = tag;
        strengthTags.appendChild(span);
      });

      tipsHeading.textContent = '3 Tips Belajar Praktis untuk Kamu';
      resultTips.innerHTML = '';
      profile.tips.forEach((tip, idx) => {
        resultTips.appendChild(createTipCard(dominant[0], tip.title, tip.desc, false, idx));
      });
    } else {
      const combinedLabels = dominant.map((cat) => CATEGORY_META[cat].label).join(' & ');
      resultBadgeText.textContent = 'Preferensi Belajar Kombinasi';
      resultTitle.textContent = `Kombinasi ${combinedLabels}`;
      resultDescription.textContent =
        `Skormu seimbang antara gaya belajar ${combinedLabels}. Kamu fleksibel memadukan kekuatan dari kedua preferensi ini agar materi lebih cepat dipahami dan bertahan lebih lama.`;
      resultIllustration.src = 'assets/images/result-combined.svg';
      resultIllustration.alt = `Ilustrasi kombinasi gaya belajar ${combinedLabels}`;

      strengthTags.innerHTML = '';
      dominant.forEach((cat) => {
        CATEGORY_META[cat].strengths.slice(0, 2).forEach((tag) => {
          const span = document.createElement('span');
          span.className = 'strength-tag';
          span.textContent = tag;
          strengthTags.appendChild(span);
        });
      });

      const combinedTips = [];
      dominant.forEach((cat) => {
        CATEGORY_META[cat].tips.slice(0, 2).forEach((tip) => {
          combinedTips.push({ category: cat, title: tip.title, desc: tip.desc });
        });
      });

      tipsHeading.textContent = `${combinedTips.length} Tips Belajar Praktis untuk Kombinasimu`;
      resultTips.innerHTML = '';
      combinedTips.forEach((item, idx) => {
        resultTips.appendChild(createTipCard(item.category, item.title, item.desc, true, idx));
      });
    }

    renderScoreDistribution(scores);
  }

  function createTipCard(category, title, desc, showCategoryBadge, tipIndex) {
    const card = document.createElement('article');
    card.className = 'tip-card';

    const icon = document.createElement('div');
    icon.className = `tip-icon tip-icon-${category}`;
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = getTipIconSvg(category, tipIndex);

    const content = document.createElement('div');

    if (showCategoryBadge) {
      const badge = document.createElement('span');
      badge.className = 'tip-category-badge';
      badge.textContent = `Strategi ${CATEGORY_META[category].label}`;
      content.appendChild(badge);
    }

    const heading = document.createElement('h3');
    heading.className = 'tip-title';
    heading.textContent = title;

    const paragraph = document.createElement('p');
    paragraph.className = 'tip-desc';
    paragraph.textContent = desc;

    content.appendChild(heading);
    content.appendChild(paragraph);
    card.appendChild(icon);
    card.appendChild(content);

    return card;
  }

  /* ==========================================================================
     10. Event Wiring & Initialization
     ========================================================================== */
  function setupLandingEvents() {
    document.querySelectorAll('[data-action="start-quiz"]').forEach((btn) => {
      btn.addEventListener('click', startQuiz);
    });

    if (mobileMenuBtn && mobileNavDrawer) {
      mobileMenuBtn.addEventListener('click', () => {
        const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
        mobileNavDrawer.hidden = isExpanded;
        mobileMenuBtn.setAttribute('aria-expanded', String(!isExpanded));
      });

      mobileNavDrawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMobileMenu);
      });
    }

    document.querySelectorAll('.faq-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
        const panelId = trigger.getAttribute('aria-controls');
        const panel = document.getElementById(panelId);

        trigger.setAttribute('aria-expanded', String(!isExpanded));
        if (panel) {
          panel.hidden = isExpanded;
        }
      });
    });

    const contentSection = document.getElementById('gaya-belajar');
    if (contentSection && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !state.hasViewedContent) {
              state.hasViewedContent = true;
              trackEvent('ViewContent');
              observer.disconnect();
            }
          });
        },
        { threshold: 0.25 }
      );
      observer.observe(contentSection);
    }
  }

  function setupQuizEvents() {
    prevQuestionBtn.addEventListener('click', handlePrevQuestion);
    nextQuestionBtn.addEventListener('click', handleNextQuestion);

    exitQuizBtn.addEventListener('click', () => {
      resetQuizState();
      switchView('landing');
    });
  }

  function setupLeadFormEvents() {
    backToQuizBtn.addEventListener('click', () => {
      state.currentQuestionIndex = TOTAL_QUESTIONS - 1;
      renderQuizQuestion();
      switchView('quiz');
    });

    leadNameInput.addEventListener('input', () => {
      if (leadNameInput.value.trim()) {
        clearFieldError(leadNameInput, leadNameError);
      }
    });

    leadEmailInput.addEventListener('input', () => {
      if (isValidEmail(leadEmailInput.value.trim())) {
        clearFieldError(leadEmailInput, leadEmailError);
      }
    });

    leadForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const validation = validateLeadForm();
      if (!validation.isValid) {
        return;
      }

      state.userProfile.fullName = validation.fullName;
      state.userProfile.email = validation.email;

      trackEvent('Lead');
      if (!state.hasViewedContent) {
        state.hasViewedContent = true;
        trackEvent('ViewContent');
      }

      renderResultPage();
      switchView('result');
    });
  }

  function setupResultEvents() {
    restartQuizTopBtn.addEventListener('click', startQuiz);
    restartQuizBtn.addEventListener('click', startQuiz);

    backHomeBtn.addEventListener('click', () => {
      resetQuizState();
      switchView('landing');
    });
  }

  function init() {
    setupLandingEvents();
    setupQuizEvents();
    setupLeadFormEvents();
    setupResultEvents();
    trackEvent('PageView');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
