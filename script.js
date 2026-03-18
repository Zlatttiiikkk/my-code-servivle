document.getElementById("rulesBtn").addEventListener("click", () => {
    window.location.href = "rules.html";
  });
  
  document.getElementById("cardsBtn").addEventListener("click", () => {
    window.location.href = "cards.html";
  });
  document.getElementById("aboutBtn").addEventListener("click", () => {
    window.location.href = "about.html";
  });
  document.getElementById("testBtn").addEventListener("click", () => {
    window.location.href = "test.html";
  });
  document.getElementById("sendBtn").addEventListener("click", () => {
    
    const input = document.getElementById("questionInput");
    const text = input.value.trim();
  
    if (text === "") return;
  
    // Добавляем вопрос на страницу
    const list = document.getElementById("questionsList");
    const item = document.createElement("div");
    item.className = "question-item";
    item.textContent = text;
    list.appendChild(item);
  
    // Открываем почтовый клиент для отправки письма
    const email = "leleszlata00@gmail.com";
    const subject = "Вопрос автору";
    const body = encodeURIComponent(text);
  
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  
    // Очищаем поле
    input.value = "";
  });
  