// 10 вопросов
const questions = [
    {
      q: "Что нужно делать при пожаре?",
      answers: ["Позвонить 101", "Спрятаться под кровать", "Открыть окна"],
      correct: 0
    },
    {
      q: "Как помочь человеку при ожоге?",
      answers: ["Намазать маслом", "Охладить водой", "Никак"],
      correct: 1
    },
    {
      q: "Что делать при эвакуации?",
      answers: ["Бежать в лифт", "Следовать указателям", "Вернуться за вещами"],
      correct: 1
    },
    {
      q: "Как остановить кровь?",
      answers: ["Наложить повязку", "Пить воду", "Ничего не делать"],
      correct: 0
    },
    {
      q: "Что делать при землетрясении?",
      answers: ["Залесть под стол", "Выбежать на балкон", "Сесть у окна"],
      correct: 0
    },
    {
      q: "Как помочь человеку без сознания?",
      answers: ["Проверить дыхание", "Паниковать", "Не трогать"],
      correct: 0
    },
    {
      q: "Что делать при утечке газа?",
      answers: ["Зажечь свечу, чтобы проверить", "Открыть окна", "Включить плиту"],
      correct: 1
    },
    {
      q: "Как вызвать скорую?",
      answers: ["Позвонить 103", "Написать письмо", "Ждать"],
      correct: 0
    },
    {
      q: "Что делать при порезе?",
      answers: ["Промыть и заклеить", "Игнорировать", "Сыпать песок"],
      correct: 0
    },
    {
      q: "Что делать при сильном дыме?",
      answers: ["Дышать через ткань", "Бежать вверх", "Стоять на месте"],
      correct: 0
    }
  ];
  
  let current = 0;
  let score = 0;
  
  const startBtn = document.getElementById("startTestBtn");
  const startBlock = document.getElementById("startBlock");
  const testBlock = document.getElementById("testBlock");
  const questionText = document.getElementById("questionText");
  const answersBlock = document.getElementById("answersBlock");
  const nextBtn = document.getElementById("nextBtn");
  const resultBlock = document.getElementById("resultBlock");
  const resultText = document.getElementById("resultText");
  
  startBtn.onclick = () => {
    startBlock.style.display = "none";
    testBlock.style.display = "block";
    loadQuestion();
  };
  
  function loadQuestion() {
    const q = questions[current];
    questionText.textContent = q.q;
  
    answersBlock.innerHTML = "";
  
    q.answers.forEach((ans, index) => {
      const btn = document.createElement("button");
      btn.className = "answer-btn";
      btn.textContent = ans;
  
      btn.onclick = () => {
        if (index === q.correct) score++;
        nextBtn.style.display = "block";
      };
  
      answersBlock.appendChild(btn);
    });
  }
  
  nextBtn.onclick = () => {
    current++;
  
    if (current >= questions.length) {
      showResult();
    } else {
      nextBtn.style.display = "none";
      loadQuestion();
    }
  };
  
  function showResult() {
    testBlock.style.display = "none";
    resultBlock.style.display = "block";
  
    const percent = Math.round((score / questions.length) * 100);
  
    resultText.textContent = `Правильных ответов: ${score} из ${questions.length} (${percent}%).`;
  }