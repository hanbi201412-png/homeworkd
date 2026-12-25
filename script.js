    const greetingEl = document.getElementById('greeting');
    const visitsTextEl = document.getElementById('visitsText');
    const lastVisitTextEl = document.getElementById('lastVisitText');
    const nameInput = document.getElementById('nameInput');
    const saveNameBtn = document.getElementById('saveNameBtn');
    const themeBtn = document.getElementById('themeBtn');
    const colorInput = document.getElementById('colorInput');
    const resetColorBtn = document.getElementById('resetColorBtn');
    const noteInput = document.getElementById('noteInput');
    const saveNoteBtn = document.getElementById('saveNoteBtn');
    const deleteNoteBtn = document.getElementById('deleteNoteBtn');
    const noteStatusEl = document.getElementById('noteStatus');
    const clearAllBtn = document.getElementById('clearAllBtn');

    function renderName() {
      const savedName = localStorage.getItem('name');
      const displayName = savedName && savedName.trim() ? savedName.trim() : 'незнакомец';
      greetingEl.textContent = 'Привет, ' + displayName + '!';
      if (savedName) {
        nameInput.value = savedName;
      } else {
        nameInput.value = '';
      }
    }

    function updateVisits() {
      const visits = Number(localStorage.getItem('visits')) + 1;
      localStorage.setItem('visits', String(visits));
      visitsTextEl.textContent = 'Ты заходишь на страницу уже ' + visits + ' раз';

      const previousVisit = localStorage.getItem('lastVisit');
      if (previousVisit) {
        lastVisitTextEl.textContent = 'Последний заход: ' + previousVisit;
      } else {
        lastVisitTextEl.textContent = 'Последний заход: это ваш первый визит';
      }

      const nowFormatted = new Date().toLocaleString('ru-RU');
      localStorage.setItem('lastVisit', nowFormatted);
    }

    function applyTheme() {
      const theme = localStorage.getItem('theme');
      if (theme === 'dark') {
        document.body.classList.add('dark');
      } else {
        document.body.classList.remove('dark');
      }
    }

    function applyBgColor() {
      const savedColor = localStorage.getItem('bgColor');
      if (savedColor) {
        document.body.style.backgroundColor = savedColor;
        colorInput.value = savedColor;
      } else {
        document.body.style.backgroundColor = '';
        colorInput.value = '#f3f4f6';
      }
    }

    function renderNote() {
      const savedNote = localStorage.getItem('note') || '';
      noteInput.value = savedNote;
      noteStatusEl.textContent = savedNote ? 'Заметка загружена' : '';
    }

    saveNameBtn.addEventListener('click', function () {
      const value = nameInput.value.trim();
      if (value) {
        localStorage.setItem('name', value);
      } else {
        localStorage.removeItem('name');
      }
      renderName();
    });

    themeBtn.addEventListener('click', function () {
      const isDark = document.body.classList.toggle('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });

    colorInput.addEventListener('input', function () {
      const color = colorInput.value;
      localStorage.setItem('bgColor', color);
      document.body.style.backgroundColor = color;
    });

    resetColorBtn.addEventListener('click', function () {
      localStorage.removeItem('bgColor');
      applyBgColor();
    });

    noteInput.addEventListener('input', function () {
      localStorage.setItem('note', noteInput.value);
      noteStatusEl.textContent = 'Автосохранено';
    });

    saveNoteBtn.addEventListener('click', function () {
      localStorage.setItem('note', noteInput.value);
      noteStatusEl.textContent = 'Заметка сохранена';
    });

    deleteNoteBtn.addEventListener('click', function () {
      localStorage.removeItem('note');
      noteInput.value = '';
      noteStatusEl.textContent = 'Заметка удалена';
    });

    clearAllBtn.addEventListener('click', function () {
      localStorage.clear();
      renderName();
      applyTheme();
      applyBgColor();
      renderNote();
      visitsTextEl.textContent = 'Ты заходишь на страницу уже 0 раз';
      lastVisitTextEl.textContent = 'Последний заход: данные очищены';
      noteStatusEl.textContent = '';
    });

    renderName();
    updateVisits();
    applyTheme();
    applyBgColor();
    renderNote();
