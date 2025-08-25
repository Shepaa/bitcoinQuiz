(function(){
  const quizQuestions = [
    {
      id: 1,
      question: "Did you know over 1 million people made over $100,000 from crypto in 2024 alone?",
      options: [
        "I had no idea — that's wild",
        "Yeah, and I think I was one of them",
        "I've seen the headlines — looks real",
        "I've been thinking about getting into myself",
      ],
      graphic: "./1.png",
    },
    {
      id: 2,
      question: "How much do you think is enough to start building real profit in crypto?",
      options: ["Just $100", "$1,000 or more", "At least $5,000", "$10,000 and up"],
      graphic: "./2.png",
    },
    {
      id: 3,
      question: "How much of your day can you realistically give to managing investments?",
      options: [
        "Honestly, 5min",
        "Maybe 10-15 minutes a week",
        "A little bit here and there",
        "I'd rather let something smarter handle it",
      ],
      graphic: "./3.png",
    },
    {
      id: 4,
      question: "Imagine you had a little extra income each month. What would it go to?",
      options: ["Pay off credit cards", "Help my family", "Travel a bit more", "Build up savings for later"],
      graphic: "./4.png",
    },
    {
      id: 5,
      question: "Would you be open to starting with a small investment if the setup was easy and support was there?",
      options: [
        "Yes, that sounds like a smart start",
        "I'd be interested in trying it",
        "I've been meaning to do something like this",
        "I'd like to give it a shot and see how it goes",
      ],
      graphic: "./5.png",
    },
  ];

  let currentStep = "landing";
  let currentQuestion = 0;
  const answers = {};

  const elLanding = document.getElementById('step-landing');
  const elQuiz = document.getElementById('step-quiz');
  const elLead = document.getElementById('step-lead');
  const startBtn = document.getElementById('startBtn');

  const progressLabel = document.getElementById('progressLabel');
  const progressPct = document.getElementById('progressPct');
  const progressBar = document.getElementById('progressBar');

  const questionText = document.getElementById('questionText');
  const questionImage = document.getElementById('questionImage');
  const optionsWrap = document.getElementById('options');

  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const nextLabel = document.getElementById('nextLabel');

  const leadForm = document.getElementById('leadForm');
  const firstNameInput = document.getElementById('firstName');
  const lastNameInput = document.getElementById('lastName');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');

  function showStep(step){
    currentStep = step;
    
    elLanding.classList.remove('hidden');

    if (step === 'landing') {
      elQuiz.classList.add('hidden');
      elLead.classList.add('hidden');
    } else if (step === 'quiz') {
      elQuiz.classList.remove('hidden');
      elLead.classList.add('hidden');
    } else if (step === 'lead') {
      elLead.classList.remove('hidden');
      elQuiz.classList.add('hidden');
    }
  }

  function renderQuiz(){
    const q = quizQuestions[currentQuestion];
    const total = quizQuestions.length;

    progressLabel.textContent = `Question ${currentQuestion + 1} of ${total}`;
    const pct = Math.round(((currentQuestion + 1) / total) * 100);
    progressPct.textContent = `${pct}% Complete`;
    progressBar.style.width = `${pct}%`;

    questionText.textContent = q.question;
    questionImage.src = q.graphic || './1.png';

    optionsWrap.innerHTML = '';
    q.options.forEach((opt, idx) => {
      const id = `option-${idx}`;
      const wrapper = document.createElement('div');
      wrapper.className = 'option';

      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'quiz-option';
      input.id = id;
      input.value = opt;
      if (answers[q.id] === opt) input.checked = true;

      input.addEventListener('change', () => {
        answers[q.id] = input.value;
        updateNavState();
      });

      const label = document.createElement('label');
      label.setAttribute('for', id);
      label.textContent = opt;

      wrapper.appendChild(input);
      wrapper.appendChild(label);
      optionsWrap.appendChild(wrapper);
    });

    updateNavState();
  }

  function updateNavState(){
    prevBtn.disabled = currentQuestion === 0;
    const isLast = currentQuestion === quizQuestions.length - 1;
    nextLabel.textContent = isLast ? 'Complete Quiz' : 'Next';

    const q = quizQuestions[currentQuestion];
    const hasAnswer = !!answers[q.id];
    nextBtn.disabled = !hasAnswer;
  }

  function next(){
    const isLast = currentQuestion === quizQuestions.length - 1;
    if (!isLast) {
      currentQuestion += 1;
      renderQuiz();
    } else {
      showStep('lead');
      
      elLead.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function prev(){
    if (currentQuestion > 0) {
      currentQuestion -= 1;
      renderQuiz();
    }
  }

  
  function validatePhone(value){
    const digits = String(value || '').replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 15;
  }

  if (phoneInput) {
    phoneInput.addEventListener('input', () => {
      phoneInput.setCustomValidity('');
    });
  }

  
  startBtn.addEventListener('click', () => {
    showStep('quiz');
    renderQuiz();
    
    elQuiz.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  nextBtn.addEventListener('click', next);
  prevBtn.addEventListener('click', prev);

  leadForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = {
      firstName: String(firstNameInput.value || '').trim(),
      lastName: String(lastNameInput.value || '').trim(),
      email: String(emailInput.value || '').trim(),
      phone: String(phoneInput && phoneInput.value || '').trim(),
      answers,
    };

    
    if (!validatePhone(formData.phone)) {
      if (phoneInput) {
        phoneInput.setCustomValidity('Введите корректный номер телефона');
        phoneInput.reportValidity();
      }
      return;
    }

    const submitBtn = leadForm.querySelector('button[type="submit"]');
    const prevText = submitBtn ? submitBtn.textContent : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }

    try {
      const res = await fetch('./thanks.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error('Network response was not ok');

      let data = null;
      const text = await res.text();
      try { data = JSON.parse(text); } catch {}

      if (data && data.success === true) {
        window.location.href = './thanks.php';
        return;
      } else {
        
        window.location.href = './thanks.php';
        return;
      }
    } catch (err) {
      console.error('Submit failed', err);
      alert('Не удалось отправить форму. Попробуйте ещё раз.');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = prevText;
      }
    }
  });

  
  showStep('landing');
})();
