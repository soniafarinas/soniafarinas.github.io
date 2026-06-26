import React, { useState, useEffect, useCallback } from 'react';
import './index.css';
import { GAME_DATA, TUTORIAL_STEPS, STORY_SCENES } from './gameData';

function MapModal({ lat, lon, name, onClose }) {
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${lon - 0.008}%2C${lat - 0.008}%2C${lon + 0.008}%2C${lat + 0.008}&layer=mapnik&marker=${lat}%2C${lon}`;
  return (
    <div className="overlay-modal" onClick={onClose}>
      <div className="overlay-sheet" onClick={e => e.stopPropagation()} style={{ maxHeight: '80vh' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <div className="sheet-title">{name}</div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', padding: '0 4px' }}>✕</button>
        </div>
        <div style={{ width: '100%', height: 350, maxHeight: '50vh', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
          <iframe title={name} src={src} width="100%" height="100%" style={{ border: 0 }} loading="lazy" />
        </div>
        <p style={{ fontSize: 12, color: 'var(--text-light)', textAlign: 'center', margin: 0 }}>© <a href="https://openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-light)' }}>OpenStreetMap</a> contributors</p>
      </div>
    </div>
  );
}

// ─── Utility ────────────────────────────────────────────────
function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

// ─── Screen components ──────────────────────────────────────

/** WELCOME / DEPARTURE SCREEN */
function WelcomeScreen({ onNext, onShowMap }) {
  return (
      <div className="screen">
        <div className="header-primary">
          <span className="header-title">Local de partida</span>
        </div>
        <div className="welcome-hero">
          <img className="hero-blob hero-blob-1" src="/svg/sobre-blob-1.svg" alt="" />
          <img className="hero-blob hero-blob-2" src="/svg/sobre-blob-2.svg" alt="" />
          <img className="hero-blob hero-blob-3" src="/svg/inicio-blob-3.svg" alt="" />
        </div>
      <div className="screen-content">
        <h2 className="welcome-title">Bem-vindo a Viana do Castelo!</h2>
        <p className="welcome-subtitle">{GAME_DATA.departure.hint}</p>
        <div>
          <div className="departure-label">Local de partida:</div>
          <div className="departure-address" style={{ marginTop: 6 }}>{GAME_DATA.departure.address}</div>
        </div>
        <button className="map-btn" onClick={() => onShowMap(GAME_DATA.departure)}>🗺️ Mostrar o mapa</button>
        <p className="welcome-subtitle" style={{ fontSize: 13 }}>
          Quando estiveres pronto para iniciar, clica em "Estou no local de partida!".
        </p>
        <div className="spacer" />
        <button className="btn-primary" onClick={onNext}>Estou no local de partida!</button>
      </div>
    </div>
  );
}

/** CREATE TEAM SCREEN */
function CreateTeamScreen({ onNext }) {
  const [teamName, setTeamName] = useState('');
  const [step, setStep] = useState('name'); // 'name' | 'created'

  function handleContinue() {
    if (step === 'name' && teamName.trim()) {
      setStep('created');
    } else if (step === 'created') {
      onNext(teamName.trim() || 'Exploradores');
    }
  }

  return (
    <div className="screen">
      <div className="header-primary">
        <span className="header-title">{step === 'name' ? 'Escolher nome da equipa' : 'Criar equipa'}</span>
      </div>
      <div className="screen-content" style={{ alignItems: 'center', textAlign: 'center', gap: 20 }}>
        {step === 'name' ? (
          <>
            <div style={{ height: 20 }} />
            <h2 className="screen-title">Qual é o nome da equipa?</h2>
            <p className="screen-desc">Escolhe um nome de equipa.</p>
            <div style={{ width: '100%', textAlign: 'left' }}>
              <input
                className="text-input"
                placeholder="Nome da equipa"
                value={teamName}
                onChange={e => setTeamName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleContinue()}
                maxLength={30}
                autoFocus
              />
            </div>
            <div className="spacer" />
          </>
        ) : (
          <>
            <div style={{ height: 20 }} />
            <h2 className="screen-title">Equipa criada! 🎉</h2>
            <p className="screen-desc">
              A equipa <strong>"{teamName}"</strong> foi criada com êxito. Partilha com o teu grupo o nome da equipa para eles poderem aderir.
            </p>
            <p className="screen-desc">Clica em continuar.</p>
            <div className="spacer" />
          </>
        )}
        <button
          className="btn-primary"
          onClick={handleContinue}
          disabled={step === 'name' && !teamName.trim()}
          style={{ opacity: step === 'name' && !teamName.trim() ? 0.5 : 1 }}
        >
          Continuar
        </button>
      </div>
    </div>
  );
}

/** WAITING / START SCREEN */
function WaitingScreen({ teamName, onStart }) {
  return (
    <div className="screen">
      <div className="header-primary">
        <span className="header-title">Iniciar jogo</span>
      </div>
      <div className="screen-content" style={{ alignItems: 'center', textAlign: 'center', gap: 16 }}>
        <div style={{ height: 10 }} />
        <p style={{ fontSize: 15, color: 'var(--text-mid)' }}>Olá, explorador!</p>
        <h2 className="screen-title">Estás prestes a começar!</h2>
        <p className="welcome-subtitle">
          Após todos os jogadores entrarem, o líder da equipa pode iniciar o jogo.
        </p>
        <div style={{ background: 'var(--light-gray)', borderRadius: 'var(--radius)', padding: '14px 20px', width: '100%' }}>
          <div style={{ fontSize: 13, color: 'var(--text-mid)', marginBottom: 4 }}>1 jogador(es) adicionado(s)</div>
          <div className="player-list">
            <div className="player-row">
              <div className="player-avatar">E</div>
              <div>
                <div className="player-name">Explorador</div>
                <div className="player-role">(líder da equipa)</div>
              </div>
            </div>
          </div>
        </div>
        <div className="spacer" />
        <button className="btn-primary" onClick={onStart}>Iniciar jogo</button>
      </div>
    </div>
  );
}

/** TUTORIAL SCREEN */
function TutorialScreen({ onFinish }) {
  const [step, setStep] = useState(0);
  const current = TUTORIAL_STEPS[step];
  const isLast = step === TUTORIAL_STEPS.length - 1;

  return (
    <div className="screen">
      <div className="header-primary">
        <span className="header-title">Tutorial</span>
      </div>
      <div className="screen-content" style={{ gap: 16 }}>
        <div className="tutorial-illus">{current.emoji}</div>
        <h2 className="screen-title">{current.title}</h2>
        <p className="screen-desc">{current.text}</p>
        <div className="spacer" />
      </div>
      <div className="tutorial-dots">
        {TUTORIAL_STEPS.map((_, i) => (
          <div key={i} className={`tutorial-dot${i === step ? ' active' : ''}`} />
        ))}
      </div>
      <div className="tutorial-nav">
        <button className="tutorial-nav nav-label" onClick={() => step > 0 && setStep(s => s - 1)}>
          {step > 0 ? 'VOLTAR' : ''}
        </button>
        <button
          className="tutorial-nav nav-next"
          onClick={() => isLast ? onFinish() : setStep(s => s + 1)}
        >
          {isLast ? 'CONCLUÍDO' : 'SEGUINTE'}
        </button>
      </div>
    </div>
  );
}

/** FIND LOCATION SCREEN (navigate to next spot) */
function FindLocationScreen({ location, onArrived, onIgnore, totalLocations, currentIdx, onShowMap, onShowRanking }) {
  const progress = (currentIdx / totalLocations) * 100;
  const mapSrc = location.lat
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${location.lon - 0.008}%2C${location.lat - 0.008}%2C${location.lon + 0.008}%2C${location.lat + 0.008}&layer=mapnik&marker=${location.lat}%2C${location.lon}`
    : '';
  return (
    <div className="screen">
      <div className="header-primary">
        <span className="logo">GEOGAME</span>
        <button className="hamburger-btn" aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>
      <div className="game-progress">
        <div className="game-progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="screen-content">
        <div className="bottom-nav" style={{ padding: 0 }}>
          <button className="bottom-nav nav-item" onClick={() => onShowMap(location)}>🗺️ Mapa</button>
          <button className="bottom-nav nav-item" onClick={onShowRanking}>📊 Classificação</button>
        </div>
        {/* Map */}
        <div style={{ height: 180, maxHeight: '30vh', borderRadius: 'var(--radius)', overflow: 'hidden', position: 'relative' }}>
          {mapSrc ? (
            <iframe title="Mapa" src={mapSrc} width="100%" height="100%" style={{ border: 0 }} loading="lazy" />
          ) : (
            <div className="map-placeholder" style={{ height: '100%' }}>
              <div className="map-pin">📍</div>
            </div>
          )}
        </div>
        <h3 style={{ fontSize: 18, fontWeight: 800 }}>Encontrar local seguinte</h3>
        <p className="welcome-subtitle">{location.hint}</p>
        <div className="spacer" />
        <button className="btn-primary" onClick={onArrived}>Estou no destino!</button>
        {onIgnore && (
          <button className="btn-ghost" onClick={onIgnore}>Ignorar local</button>
        )}
      </div>
    </div>
  );
}

/** NEW LOCATION FOUND SCREEN */
function NewLocationScreen({ location, onStart, onIgnore }) {
  return (
    <div className="screen">
      <div className="header-primary">
        <button className="header-back" onClick={onIgnore}>‹</button>
        <span className="header-title">Novo local encontrado!</span>
      </div>
      <div className="screen-content" style={{ alignItems: 'center', gap: 18 }}>
        <div style={{ height: 10 }} />
        <div className="location-avatar">{location.emoji}</div>
        <h2 className="location-name">{location.name}</h2>
        <p className="location-hint">Clica em «Iniciar» para conheceres o local e começares as tarefas.</p>
        <div className="spacer" />
        <button className="btn-primary" onClick={onStart}>Iniciar</button>
        <button className="btn-ghost" onClick={onIgnore}>Ignorar local</button>
      </div>
    </div>
  );
}

/** LOCATION INFO SCREEN */
function LocationInfoScreen({ location, onContinue }) {
  return (
    <div className="screen">
      <div className="header-primary">
        <span className="logo">GEOGAME</span>
      </div>
      <div className="screen-content">
        <h2 style={{ fontSize: 20, fontWeight: 900 }}>{location.name}</h2>
        {location.image ? (
          <img className="location-photo" src={location.image} alt={location.name} />
        ) : (
          <div className="location-photo">{location.emoji}</div>
        )}
        <div className="photo-caption">Fonte: {location.source}</div>
        <p className="location-description">{location.description}</p>
        <div className="spacer" />
        <button className="btn-primary" onClick={onContinue}>Continuar</button>
      </div>
    </div>
  );
}

/** TASK SCREEN */
function TaskScreen({ task, locationName, taskIndex, totalTasks, onComplete }) {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 min
  const isCorrect = submitted && (
    task.type === 'true_false'
      ? selected === (task.correct ? 'true' : 'false')
      : selected === String(task.correct)
  );
  const points = submitted ? (isCorrect ? task.points : 0) : null;

  useEffect(() => {
    if (submitted) return;
    const t = setInterval(() => setTimeLeft(p => {
      if (p <= 1) { clearInterval(t); setSubmitted(true); return 0; }
      return p - 1;
    }), 1000);
    return () => clearInterval(t);
  }, [submitted]);

  function formatTime(s) {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m < 10 ? '0' : ''}${m}:${sec < 10 ? '0' : ''}${sec}`;
  }

  function handleSubmit() {
    if (selected !== null) setSubmitted(true);
  }

  function handleOptionClick(val) {
    if (!submitted) setSelected(val);
  }

  const progressPct = ((taskIndex) / totalTasks) * 100;
  const correctVal = task.type === 'true_false'
    ? (task.correct ? 'true' : 'false')
    : String(task.correct);

  return (
    <div className="screen">
      <div className="header-primary">
        <span className="logo">GEOGAME</span>
      </div>
      <div className="task-progress-bar">
        <div className="task-progress-fill" style={{ width: `${progressPct}%` }} />
      </div>
      <div className="screen-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-mid)' }}>
            Concluir a tarefa
          </span>
          {!submitted && (
            <span className="task-timer">{formatTime(timeLeft)}</span>
          )}
        </div>

        <p className="task-question">{task.question}</p>

        {/* Options */}
        {task.type === 'multiple_choice' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {task.options.map((opt, i) => {
              let cls = 'answer-option';
              if (submitted) {
                if (String(i) === correctVal) cls += ' correct';
                else if (selected === String(i)) cls += ' wrong';
              } else if (selected === String(i)) cls += ' selected';
              return (
                <button key={i} className={cls} onClick={() => handleOptionClick(String(i))}>
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        {task.type === 'number_choice' && (
          <div className="number-options">
            {task.options.map((opt, i) => {
              let cls = 'number-option';
              if (submitted) {
                if (String(i) === correctVal) cls += ' correct';
                else if (selected === String(i)) cls += ' wrong';
              } else if (selected === String(i)) cls += ' selected';
              return (
                <button key={i} className={cls} onClick={() => handleOptionClick(String(i))}
                  style={{ border: `2px solid ${submitted && String(i) === correctVal ? 'var(--green)' : submitted && selected === String(i) ? 'var(--red)' : selected === String(i) ? 'var(--orange)' : 'var(--mid-gray)'}`,
                    background: submitted && String(i) === correctVal ? 'var(--green-bg)' : submitted && selected === String(i) ? 'var(--red-bg)' : selected === String(i) ? '#fff3d6' : 'var(--white)'
                  }}>
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        {task.type === 'true_false' && (
          <div className="answer-true-false">
            {['true', 'false'].map(val => {
              let cls = 'answer-option';
              if (submitted) {
                if (val === correctVal) cls += ' correct';
                else if (selected === val) cls += ' wrong';
              } else if (selected === val) cls += ' selected';
              return (
                <button key={val} className={cls} onClick={() => handleOptionClick(val)}>
                  {val === 'true' ? 'Verdadeiro' : 'Falso'}
                </button>
              );
            })}
          </div>
        )}

        {/* Result */}
        {submitted && (
          <div className={`result-feedback ${isCorrect ? 'correct' : 'wrong'}`}>
            <div style={{ fontSize: 15, fontWeight: 700 }}>
              {isCorrect ? 'Resposta correta! 🎉' : 'Resposta incorreta! 😅'}
            </div>
            <div className="result-points">
              <span style={{ fontWeight: 900 }}>{points}</span> pontos {isCorrect ? '🎊' : ''}
            </div>
            <div className="result-correct-answer correct">
              <span>✓</span>
              <span>
                {task.type === 'true_false'
                  ? (task.correct ? 'Verdadeiro' : 'Falso')
                  : task.type === 'multiple_choice'
                    ? task.options[task.correct]
                    : task.options[task.correct]
                }
              </span>
            </div>
            <div className="explanation-box">
              <div className="explanation-title">Explicação:</div>
              <div className="explanation-text">{task.explanation}</div>
            </div>
          </div>
        )}

        <div className="spacer" />

        {!submitted ? (
          <button
            className="btn-primary"
            onClick={handleSubmit}
            disabled={!selected}
            style={{ opacity: !selected ? 0.5 : 1 }}
          >
            Verificar
          </button>
        ) : (
          <button className="btn-primary" onClick={() => onComplete(points)}>
            Continuar
          </button>
        )}
      </div>
    </div>
  );
}

/** LOCATION COMPLETE SCREEN */
function LocationCompleteScreen({ location, earnedPoints, totalPoints, locationIdx, totalLocations, onContinue }) {
  const pct = Math.round(((locationIdx + 1) / totalLocations) * 100);
  return (
    <div className="screen">
      <div className="location-complete-bg">
        <div className="location-avatar" style={{ background: 'rgba(255,255,255,0.2)', border: '4px solid rgba(255,255,255,0.6)' }}>
          {location.emoji}
        </div>
        <h2 className="complete-title">Local concluído!</h2>
        <p className="complete-subtitle">Completaste com êxito as tarefas neste local.</p>
        <p className="complete-subtitle" style={{ fontSize: 18, fontWeight: 800 }}>
          Ganhaste um total de {earnedPoints} neste local.
        </p>
        <p className="complete-subtitle">Completaste {pct}% do percurso.</p>
        <button className="complete-btn" onClick={onContinue}>Continuar</button>
      </div>
    </div>
  );
}

/** PHOTO TASK SCREEN */
function PhotoTaskScreen({ onDone }) {
  const [taken, setTaken] = useState(false);
  return (
    <div className="screen">
      <div className="header-primary">
        <span className="logo">GEOGAME</span>
      </div>
      <div className="screen-content">
        <h3 style={{ fontSize: 18, fontWeight: 900 }}>Hora da fotografia! 📸</h3>
        <p className="task-question">
          Tira uma fotografia em grupo em frente a este local histórico de Viana do Castelo.
          Faz uma pose divertida!
        </p>
        {!taken ? (
          <>
            <div className="photo-task-illus">
              <div className="camera-icon">📷</div>
              <p style={{ fontSize: 13, color: 'var(--text-mid)', textAlign: 'center' }}>
                Tira uma foto aqui para a guardar na galeria da equipa
              </p>
            </div>
            <div className="explanation-box" style={{ background: '#fff3d6' }}>
              <div className="explanation-title">Privacidade</div>
              <div className="explanation-text">As imagens não são visíveis publicamente. O acesso é exclusivo aos membros da equipa.</div>
            </div>
            <div className="spacer" />
            <button className="btn-primary" onClick={() => setTaken(true)}>Tirar fotografia</button>
            <button className="btn-ghost" onClick={onDone}>Ignorar</button>
          </>
        ) : (
          <>
            <div className="photo-task-illus" style={{ background: '#e8f5e9' }}>
              <div style={{ fontSize: 48 }}>✅</div>
              <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--green)', textAlign: 'center' }}>Fotografia tirada!</p>
            </div>
            <div className="spacer" />
            <button className="btn-primary" onClick={onDone}>Guardar na Galeria</button>
            <button className="btn-ghost" onClick={onDone}>Fechar</button>
          </>
        )}
      </div>
    </div>
  );
}

/** TEAM TASKS PANEL (overlay) */
function TeamTasksPanel({ onClose }) {
  const [answered, setAnswered] = useState(null);
  const task = {
    question: "Quem consegue encontrar o símbolo da cidade de Viana do Castelo neste local? Tirem uma fotografia e partilhem com a equipa!",
    points: 250
  };
  return (
    <div className="overlay-modal" onClick={onClose}>
      <div className="overlay-sheet" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div className="sheet-title">Tarefas de equipa disponíveis</div>
          <div style={{ background: 'var(--red)', color: '#fff', borderRadius: '50%', width: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800 }}>1</div>
        </div>
        {answered === null ? (
          <>
            <div style={{ background: 'var(--light-gray)', borderRadius: 'var(--radius)', padding: '14px 16px' }}>
              <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 4 }}>Resolver as tarefas ({task.points} pontos)</div>
              <p style={{ fontSize: 14, color: 'var(--text-mid)', lineHeight: 1.5 }}>{task.question}</p>
            </div>
            <button className="btn-primary" onClick={() => setAnswered('done')}>Verificar</button>
          </>
        ) : (
          <>
            <div style={{ background: 'var(--green-bg)', borderRadius: 'var(--radius)', padding: '14px 16px', textAlign: 'center' }}>
              <div style={{ fontWeight: 800, fontSize: 16, color: 'var(--green)' }}>Tarefa de equipa concluída! 🎉</div>
              <div style={{ fontWeight: 900, fontSize: 24, marginTop: 4 }}>{task.points} pontos</div>
            </div>
          </>
        )}
        <p className="sheet-desc" style={{ fontSize: 13 }}>
          A partir de agora, mais tarefas estarão disponíveis na secção «Tarefas de Equipa». Uma tarefa de equipa só pode ser concluída por um jogador para a equipa.
        </p>
        <button className="btn-primary" onClick={onClose}>Fechar</button>
      </div>
    </div>
  );
}

/** STORY INTRO SCREEN */
function StoryScreen({ scenes, onFinish }) {
  const [step, setStep] = useState(0);
  const current = scenes[step];
  const isLast = step === scenes.length - 1;

  return (
    <div className="screen story-screen">
      <div className="story-bg">
        <div className="story-emoji">{current.emoji}</div>
        <h2 className="story-title">{current.title}</h2>
        <p className="story-text">{current.text}</p>
      </div>
      <div className="story-footer">
        <div className="story-dots">
          {scenes.map((_, i) => (
            <div key={i} className={`story-dot${i === step ? ' active' : ''}`} />
          ))}
        </div>
        <button className="btn-primary" onClick={() => isLast ? onFinish() : setStep(s => s + 1)}>
          {isLast ? 'Começar o jogo' : 'Seguinte'}
        </button>
      </div>
    </div>
  );
}

/** FINAL SCORE SCREEN */
function FinalScreen({ teamName, totalPoints, onRestart }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [phase, setPhase] = useState('score'); // 'score' | 'rating' | 'thanks'

  if (phase === 'thanks') {
    return (
      <div className="screen">
        <div className="header-primary">
          <span className="header-title">Terminar jogo</span>
        </div>
        <div className="screen-content">
          <h2 style={{ fontSize: 22, fontWeight: 900 }}>Muito obrigado por jogares GeoGame!</h2>
          <p className="welcome-subtitle">
            Gostaríamos de te agradecer por teres jogado connosco e esperamos que te tenhas divertido.
          </p>
          <div className="divider" />
          <h3 style={{ fontSize: 16, fontWeight: 800 }}>Voltar ao ponto de partida</h3>
          <p className="welcome-subtitle">
            Estás a 15 minutos a pé do ponto de partida do percurso. Para chegar ao ponto de partida, dirige-te à Praça da República.
          </p>
          <div style={{ background: 'var(--light-gray)', borderRadius: 'var(--radius-sm)', padding: '10px 14px' }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-mid)' }}>Local de partida:</div>
            <div style={{ fontSize: 14, fontWeight: 700 }}>Praça da República</div>
          </div>
          <div className="spacer" />
          <button className="btn-primary" onClick={onRestart}>Voltar ao ecrã principal</button>
        </div>
      </div>
    );
  }

  if (phase === 'rating') {
    return (
      <div className="screen">
        <div className="header-primary">
          <span className="header-title">Avaliar o percurso</span>
        </div>
        <div className="screen-content">
          <h3 style={{ fontSize: 20, fontWeight: 900, textAlign: 'center' }}>Gostaste do percurso?</h3>
          <div className="star-rating">
            {[1,2,3,4,5].map(s => (
              <span
                key={s}
                className={`star${rating >= s ? ' active' : ''}`}
                onClick={() => setRating(s)}
              >⭐</span>
            ))}
          </div>
          <div className="rating-labels">
            <span>Muito mau</span>
            <span>Muito bom</span>
          </div>
          <h3 style={{ fontSize: 16, fontWeight: 800 }}>Observação</h3>
          <textarea
            className="textarea-input"
            placeholder="Opcional"
            value={comment}
            onChange={e => setComment(e.target.value)}
          />
          <div className="spacer" />
          <button className="btn-primary" onClick={() => setPhase('thanks')}>Submeter comentários</button>
        </div>
      </div>
    );
  }

  return (
    <div className="screen">
      <div className="header-primary" style={{ justifyContent: 'center' }}>
        <span className="header-title">Pontuação final</span>
      </div>
      <div className="final-screen">
        <div className="confetti-area">🎊🏆🎉</div>
        <div className="final-congrats">Parabéns, ganhaste:</div>
        <div className="final-points">{totalPoints.toLocaleString('pt-PT')} pontos da equipa</div>

        <div className="leaderboard-card" style={{ width: '100%' }}>
          <div className="leaderboard-title">Classificação de equipas</div>
          <div className="leaderboard-row">
            <div className="leaderboard-name">
              <span className="rank-badge">1</span> {teamName}
            </div>
            <div className="leaderboard-pts">{totalPoints.toLocaleString('pt-PT')} pts</div>
          </div>
        </div>

        <div className="leaderboard-card" style={{ width: '100%' }}>
          <div className="leaderboard-title">Classificação de jogadores</div>
          <div className="leaderboard-row">
            <div className="leaderboard-name">
              <span className="rank-badge">1</span> Explorador
            </div>
            <div className="leaderboard-pts">{Math.round(totalPoints * 0.6).toLocaleString('pt-PT')} pts</div>
          </div>
        </div>

        <button
          className="complete-btn"
          style={{ width: '100%' }}
          onClick={() => setPhase('rating')}
        >
          Terminar jogo
        </button>
      </div>
    </div>
  );
}

/** RANKING PANEL */
function RankingPanel({ teamName, totalPoints, locationIdx, totalLocations, onClose }) {
  const pct = Math.round(((locationIdx) / totalLocations) * 100);
  return (
    <div className="overlay-modal" onClick={onClose}>
      <div className="overlay-sheet" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="sheet-title">Classificação</div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', padding: '0 4px' }}>✕</button>
        </div>
        <div className="leaderboard-card">
          <div className="leaderboard-title">Classificação de equipas</div>
          <div className="leaderboard-row">
            <div className="leaderboard-name">
              <span className="rank-badge">1</span> {teamName}
            </div>
            <div className="leaderboard-pts">{totalPoints.toLocaleString('pt-PT')} pts</div>
          </div>
        </div>
        <div className="leaderboard-card">
          <div className="leaderboard-title">Progresso</div>
          <div className="leaderboard-row">
            <span style={{ fontSize: 14, color: 'var(--text-mid)' }}>{locationIdx} de {totalLocations} locais visitados ({pct}%)</span>
          </div>
        </div>
        <button className="btn-primary" onClick={onClose}>Fechar</button>
      </div>
    </div>
  );
}

// ─── Main App ────────────────────────────────────────────────

const SCREENS = {
  WELCOME: 'welcome',
  CREATE_TEAM: 'createTeam',
  WAITING: 'waiting',
  TUTORIAL: 'tutorial',
  STORY: 'story',
  FIND_LOCATION: 'findLocation',
  NEW_LOCATION: 'newLocation',
  LOCATION_INFO: 'locationInfo',
  TASK: 'task',
  LOCATION_COMPLETE: 'locationComplete',
  PHOTO: 'photo',
  TEAM_TASKS: 'teamTasks',
  FINAL: 'final',
};

export default function App() {
  const [screen, setScreen] = useState(SCREENS.WELCOME);
  const [teamName, setTeamName] = useState('');
  const [locationIdx, setLocationIdx] = useState(0);
  const [taskIdx, setTaskIdx] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [locationPoints, setLocationPoints] = useState(0);
  const [showTeamTasks, setShowTeamTasks] = useState(false);
  const [mapModal, setMapModal] = useState(null);
  const [showRanking, setShowRanking] = useState(false);

  const locations = GAME_DATA.locations;
  const currentLocation = locations[locationIdx];

  const go = useCallback((s) => setScreen(s), []);

  // Flow handlers
  function handleWelcomeDone() { go(SCREENS.CREATE_TEAM); }
  function handleTeamCreated(name) { setTeamName(name); go(SCREENS.WAITING); }
  function handleGameStart() { go(SCREENS.TUTORIAL); }
  function handleTutorialDone() {
    setLocationIdx(0);
    setTaskIdx(0);
    go(SCREENS.STORY);
  }
  function handleStoryDone() {
    go(SCREENS.FIND_LOCATION);
  }
  function handleArrived() { go(SCREENS.NEW_LOCATION); }
  function handleStartLocation() { go(SCREENS.LOCATION_INFO); }
  function handleLocationInfoContinue() {
    setTaskIdx(0);
    setLocationPoints(0);
    go(SCREENS.TASK);
  }
  function handleTaskComplete(pts) {
    const earned = pts || 0;
    setTotalPoints(p => p + earned);
    setLocationPoints(p => p + earned);
    const tasks = currentLocation.tasks;
    if (taskIdx + 1 < tasks.length) {
      // Check for photo/team task interludes
      if ((taskIdx + 1) % 2 === 0 && Math.random() > 0.5) {
        setTaskIdx(i => i + 1);
        go(SCREENS.PHOTO);
      } else {
        setTaskIdx(i => i + 1);
      }
    } else {
      go(SCREENS.LOCATION_COMPLETE);
    }
  }
  function handlePhotoDone() { go(SCREENS.TASK); }
  function handleLocationComplete() {
    if (locationIdx + 1 < locations.length) {
      setLocationIdx(i => i + 1);
      go(SCREENS.FIND_LOCATION);
      // Occasionally show team tasks
      if (Math.random() > 0.6) setTimeout(() => setShowTeamTasks(true), 1500);
    } else {
      go(SCREENS.FINAL);
    }
  }

  return (
    <div id="root">
      <div className="app-shell">
        {screen === SCREENS.WELCOME && (
          <WelcomeScreen onNext={handleWelcomeDone} onShowMap={(loc) => setMapModal(loc)} />
        )}
        {screen === SCREENS.CREATE_TEAM && (
          <CreateTeamScreen onNext={handleTeamCreated} />
        )}
        {screen === SCREENS.WAITING && (
          <WaitingScreen teamName={teamName} onStart={handleGameStart} />
        )}
        {screen === SCREENS.TUTORIAL && (
          <TutorialScreen onFinish={handleTutorialDone} />
        )}
        {screen === SCREENS.STORY && (
          <StoryScreen scenes={STORY_SCENES} onFinish={handleStoryDone} />
        )}
        {screen === SCREENS.FIND_LOCATION && (
          <FindLocationScreen
            location={currentLocation}
            onArrived={handleArrived}
            onIgnore={locationIdx > 0 ? () => {
              setLocationIdx(i => i + 1 < locations.length ? i + 1 : i);
            } : null}
            totalLocations={locations.length}
            currentIdx={locationIdx}
            onShowMap={(loc) => setMapModal(loc)}
            onShowRanking={() => setShowRanking(true)}
          />
        )}
        {screen === SCREENS.NEW_LOCATION && (
          <NewLocationScreen
            location={currentLocation}
            onStart={handleStartLocation}
            onIgnore={() => {
              if (locationIdx + 1 < locations.length) {
                setLocationIdx(i => i + 1);
                go(SCREENS.FIND_LOCATION);
              } else go(SCREENS.FINAL);
            }}
          />
        )}
        {screen === SCREENS.LOCATION_INFO && (
          <LocationInfoScreen
            location={currentLocation}
            onContinue={handleLocationInfoContinue}
          />
        )}
        {screen === SCREENS.TASK && currentLocation && (
          <TaskScreen
            key={`${locationIdx}-${taskIdx}`}
            task={currentLocation.tasks[taskIdx]}
            locationName={currentLocation.name}
            taskIndex={taskIdx}
            totalTasks={currentLocation.tasks.length}
            onComplete={handleTaskComplete}
          />
        )}
        {screen === SCREENS.PHOTO && (
          <PhotoTaskScreen onDone={handlePhotoDone} />
        )}
        {screen === SCREENS.LOCATION_COMPLETE && (
          <LocationCompleteScreen
            location={currentLocation}
            earnedPoints={locationPoints}
            totalPoints={totalPoints}
            locationIdx={locationIdx}
            totalLocations={locations.length}
            onContinue={handleLocationComplete}
          />
        )}
        {screen === SCREENS.FINAL && (
          <FinalScreen
            teamName={teamName || 'Exploradores'}
            totalPoints={totalPoints}
            onRestart={() => {
              setScreen(SCREENS.WELCOME);
              setTotalPoints(0);
              setLocationIdx(0);
              setTaskIdx(0);
              setTeamName('');
            }}
          />
        )}

        {/* Team tasks overlay */}
        {showTeamTasks && (
          <TeamTasksPanel onClose={() => setShowTeamTasks(false)} />
        )}

        {/* Ranking modal */}
        {showRanking && (
          <RankingPanel teamName={teamName} totalPoints={totalPoints} locationIdx={locationIdx} totalLocations={locations.length} onClose={() => setShowRanking(false)} />
        )}

        {/* Map modal */}
        {mapModal && mapModal.lat && (
          <MapModal lat={mapModal.lat} lon={mapModal.lon} name={mapModal.name} onClose={() => setMapModal(null)} />
        )}
      </div>
    </div>
  );
}
