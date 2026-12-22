import { icon } from '../components/icons.js?v=20261001-1';
import { SUNDAY_SCHOOL_LESSONS as lessons, formatLessonReleaseDate, isLessonReleased } from '../data/sundaySchoolLessons.js?v=20261007-1';
import {
  getStreakSummary,
  readDailyHabits,
  readStudentName,
  toggleDailyHabit,
} from '../services/ebdStreakService.js?v=20261221-ebd1';

const NOTE_KEY_PREFIX = 'ebd:2026:4-trimestre:licao:';

export function renderSundaySchool(root, navigate) {
  const studentName = readStudentName();
  const streak = getStreakSummary();
  const habits = readDailyHabits();
  const releasedLessons = lessons.filter((item) => isLessonReleased(item));
  const currentLesson = releasedLessons[releasedLessons.length - 1] || lessons[0];
  const habitsDone = [habits.leitura, habits.oracao, habits.devocional].filter(Boolean).length;
  const ringCircumference = 2 * Math.PI * 44; // 276.46
  const displayPct = Math.max(streak.weekPercent, habitsDone > 0 ? Math.round((habitsDone / 3) * 25) : 0);
  const ringOffset = (ringCircumference * (1 - displayPct / 100)).toFixed(2);

  root.innerHTML = `
    <section class="panel sunday-school-panel ebd-hub-panel fade-in">
      <div class="ebd-hub-top">
        <div class="ebd-hub-user">
          <span class="section-kicker">4º trimestre de 2026 · Fé, tecnologia e propósito</span>
          <h1>${studentName ? `Olá, ${escapeHtml(studentName)}` : 'Escola Bíblica Dominical'}</h1>
        </div>
        <button class="ebd-streak-pill" type="button" data-open-ranking title="Ver ofensiva e ranking">
          <svg width="14" height="18" viewBox="0 0 56 76" aria-hidden="true"><path fill="currentColor" d="M29 2c6 13-5 19 1 29 4 7 11 7 13 15 3 12-6 25-20 28 6-5 8-10 6-15-2-4-6-5-7-10-2-7 5-12 6-19-6 6-16 12-17 23-7-10-4-19 3-27C21 18 28 12 29 2Z"/></svg>
          <span>${streak.streak} ${streak.streak === 1 ? 'dia' : 'dias'}</span>
        </button>
      </div>

      <!-- Painel Principal de Constância -->
      <article class="ebd-hero-card">
        <div class="ebd-hero-row">
          <div class="ebd-hero-copy">
            <span class="ebd-hero-kicker">Revista EBD · Lição ${String(currentLesson.number).padStart(2, '0')}</span>
            <h2>${escapeHtml(currentLesson.title)}</h2>
            <p>Devocional completo da revista com áudio guiado, estudo bíblico, anotação e questionário valendo pontos para o ranking mensal.</p>
          </div>
          <div class="ebd-ring-box" aria-label="Progresso semanal de ${displayPct}%">
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="8"/>
              <circle cx="50" cy="50" r="44" fill="none" stroke="#ffe28a" stroke-width="8" stroke-linecap="round" stroke-dasharray="${ringCircumference.toFixed(2)}" stroke-dashoffset="${ringOffset}"/>
            </svg>
            <div class="ebd-ring-label">
              <strong>${displayPct}%</strong>
              <span>Semana</span>
            </div>
          </div>
        </div>
        <div class="ebd-hero-actions">
          <button class="ebd-cta-gold" type="button" data-open-today-devotional>
            <span>${streak.completedToday ? 'Revisar Devocional de Hoje' : 'Abrir Devocional de Hoje'}</span>
            ${icon('arrow')}
          </button>
          <button class="ebd-cta-outline" type="button" data-open-ranking>
            ${icon('award')}
            <span>Ranking do Mês</span>
          </button>
        </div>
      </article>

      <!-- Faixa Semanal (Dom a Sáb) -->
      <section class="ebd-sub-block">
        <div class="ebd-block-head">
          <h3>Sua Semana de Estudo</h3>
          <span>${streak.weekDoneCount} de 7 dias</span>
        </div>
        <div class="ebd-week-strip" role="list" aria-label="Constância semanal">
          ${streak.weekDays.map((day) => `
            <div class="ebd-week-cell ${day.isToday ? 'is-today' : ''}" role="listitem">
              <small>${day.label}</small>
              <span class="ebd-week-dot ${day.done ? 'is-done' : day.isToday ? 'is-now' : ''}">
                ${day.done ? '✓' : day.dayNum}
              </span>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- Rotina Diária Interativa -->
      <section class="ebd-sub-block">
        <div class="ebd-block-head">
          <h3>Rotina Diária da EBD</h3>
          <span data-habits-counter>${habitsDone} de 3 concluídos</span>
        </div>
        <div class="ebd-habits-list">
          <button class="ebd-habit-row ${habits.leitura ? 'is-done' : ''}" type="button" data-toggle-habit="leitura">
            <span class="ebd-habit-ico">${icon('book')}</span>
            <span class="ebd-habit-copy">
              <strong>Leitura Bíblica do Dia</strong>
              <small>Separe 5 minutos para ler a passagem semanal</small>
            </span>
            <span class="ebd-habit-check">${habits.leitura ? '✓' : ''}</span>
          </button>
          <button class="ebd-habit-row ${habits.oracao ? 'is-done' : ''}" type="button" data-toggle-habit="oracao">
            <span class="ebd-habit-ico">${icon('heart')}</span>
            <span class="ebd-habit-copy">
              <strong>Momento de Oração</strong>
              <small>Interceda pela sua vida e pela Mocidade Zuriel</small>
            </span>
            <span class="ebd-habit-check">${habits.oracao ? '✓' : ''}</span>
          </button>
          <button class="ebd-habit-row ebd-habit-focus ${habits.devocional ? 'is-done' : ''}" type="button" data-open-today-devotional>
            <span class="ebd-habit-ico">${icon('award')}</span>
            <span class="ebd-habit-copy">
              <strong>Devocional + Questionário</strong>
              <small>Lição ${currentLesson.number} · +50 pts e dia de ofensiva</small>
            </span>
            <span class="ebd-habit-check">${habits.devocional ? '✓' : '→'}</span>
          </button>
        </div>
      </section>

      <!-- Lista Completa das 11 Lições da Revista -->
      <section class="ebd-sub-block">
        <div class="ebd-block-head">
          <h3>Todas as 11 Lições da Revista</h3>
          <span>Libera toda segunda</span>
        </div>
        <p class="private-notes-message">Suas anotações ficam salvas somente neste aparelho e não são compartilhadas.</p>
        <div class="lesson-grid" aria-label="Lista de lições da Escola Bíblica Dominical">
          ${lessons.map((lesson) => renderLesson(lesson)).join('')}
        </div>
      </section>
    </section>
  `;

  root.querySelectorAll('[data-open-today-devotional]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(`devotional:lesson-${currentLesson.number}`));
  });
  root.querySelectorAll('[data-open-ranking]').forEach((btn) => {
    btn.addEventListener('click', () => navigate('quiz:ranking'));
  });
  root.querySelectorAll('[data-toggle-habit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleDailyHabit(btn.dataset.toggleHabit);
      renderSundaySchool(root, navigate);
    });
  });

  bindPrivateNotes(root);
}

function renderLesson(lesson) {
  const released = isLessonReleased(lesson);
  const lessonAction = released
    ? `<a class="lesson-link lesson-reader-link" href="/#lesson:${lesson.number}">${icon('book')} Ler lição</a>`
    : '';
  const devotionalAction = released
    ? `<a class="lesson-link devotional-link" href="/#devotional:lesson-${lesson.number}">${icon('heart')} Devocional</a>`
    : `<span class="lesson-pending">Devocional libera em ${formatLessonReleaseDate(lesson.date)}</span>`;
  return `
    <article class="lesson-card">
      <div class="lesson-number" aria-hidden="true">${String(lesson.number).padStart(2, '0')}</div>
      <div class="lesson-content">
        <span>Lição ${lesson.number}</span>
        ${lesson.completed ? '<small class="lesson-status-done">Realizada</small>' : ''}
        <time class="lesson-date" datetime="${lesson.date}">${formatLessonDate(lesson.date)}</time>
        <h2>${lesson.title}</h2>
        <div class="lesson-actions">
          ${lesson.studyUrl
            ? `<a class="lesson-link primary" href="${lesson.studyUrl}" target="_blank" rel="noopener">Abrir lição</a>`
            : ''}
          ${lessonAction}
          ${devotionalAction}
          <a class="share-button whatsapp-button" href="${escapeAttr(getLessonWhatsAppUrl(lesson))}" target="_blank" rel="noopener" aria-label="Compartilhar lição no WhatsApp">${icon('whatsapp')}<span>WhatsApp</span></a>
        </div>
        <details class="lesson-notes">
          <summary>Minhas anotações</summary>
          <label for="lesson-note-${lesson.number}">O que você entendeu desta aula?</label>
          <textarea id="lesson-note-${lesson.number}" data-lesson-note="${lesson.number}" maxlength="5000" placeholder="Escreva aqui suas anotações pessoais..."></textarea>
          <div class="lesson-note-footer">
            <small data-note-status="${lesson.number}">Salvo somente neste aparelho</small>
            <button type="button" data-clear-note="${lesson.number}">Limpar anotações</button>
          </div>
        </details>
      </div>
    </article>
  `;
}

function bindPrivateNotes(root) {
  root.querySelectorAll('[data-lesson-note]').forEach((textarea) => {
    const lessonNumber = textarea.dataset.lessonNote;
    const status = root.querySelector(`[data-note-status="${lessonNumber}"]`);
    textarea.value = readNote(lessonNumber);
    textarea.addEventListener('input', () => {
      try {
        localStorage.setItem(`${NOTE_KEY_PREFIX}${lessonNumber}`, textarea.value);
        status.textContent = 'Anotação salva neste aparelho';
      } catch {
        status.textContent = 'Não foi possível salvar neste aparelho';
      }
    });
  });

  root.querySelectorAll('[data-clear-note]').forEach((button) => {
    button.addEventListener('click', () => {
      const lessonNumber = button.dataset.clearNote;
      const textarea = root.querySelector(`[data-lesson-note="${lessonNumber}"]`);
      if (!textarea.value || !window.confirm('Deseja apagar suas anotações desta lição?')) return;
      textarea.value = '';
      localStorage.removeItem(`${NOTE_KEY_PREFIX}${lessonNumber}`);
      root.querySelector(`[data-note-status="${lessonNumber}"]`).textContent = 'Anotações apagadas';
    });
  });
}

function readNote(lessonNumber) {
  try {
    return localStorage.getItem(`${NOTE_KEY_PREFIX}${lessonNumber}`) || '';
  } catch {
    return '';
  }
}

function getLessonWhatsAppUrl(lesson) {
  const parts = [
    `Escola Bíblica Dominical - Lição ${lesson.number}`,
    lesson.title,
    `Data: ${formatLessonDate(lesson.date)}`,
    `${location.origin}${location.pathname}#devotional:lesson-${lesson.number}`,
  ];
  return `https://wa.me/?text=${encodeURIComponent(parts.join('\n'))}`;
}

function formatLessonDate(dateString) {
  const [year, month, day] = String(dateString || '').split('-').map(Number);
  if (!year || !month || !day) return dateString || '';
  return new Date(year, month - 1, day).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function escapeHtml(value) {
  return String(value || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[c]));
}

function escapeAttr(value) {
  return escapeHtml(value);
}
