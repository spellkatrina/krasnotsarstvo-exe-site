import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight, BookOpen, Check, ChevronLeft, ChevronRight, LockKeyhole, Mail, MailOpen, MoonStar, Snowflake, Sparkle, Sparkles, X } from 'lucide-react';
import { catalogLink } from '../data/winterBooks';
import { dayMs, firstLetter, letterDates, newYear, winterLetters } from '../data/winterLetters';
import { ResponsiveArtwork } from './ResponsiveArtwork';
import './WinterPost.css';

const readKey = 'krasnotsarstvo.winterLetters.2027';
const units = ['Дни', 'Часы', 'Минуты', 'Секунды'];
const last = winterLetters.length - 1;

function NewYearClock() {
  const [left, setLeft] = useState<number>();
  useEffect(() => {
    let timer: number;
    function tick() {
      window.clearTimeout(timer);
      if (document.hidden) return;
      const ms = newYear - Date.now();
      setLeft(Math.max(0, Math.ceil(ms / 1000)));
      if (ms > 0) timer = window.setTimeout(tick, ms % 1000 || 1000);
    }
    tick();
    document.addEventListener('visibilitychange', tick);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', tick);
    };
  }, []);
  const t = left ?? 0;
  const values = [Math.floor(t / 86400), Math.floor(t / 3600) % 24, Math.floor(t / 60) % 60, t % 60];
  return <div className="midnight">
    <p className="midnight__caption">До Нового года</p>
    <div className="midnight__dials" role="timer" aria-label="До Нового года по московскому времени" aria-live="off">
      {values.map((number, i) => <span key={units[i]} className="midnight__dial">
        <b>{left == null ? '··' : String(number).padStart(2, '0')}</b>
        <small>{units[i]}</small>
      </span>)}
    </div>
  </div>;
}

// A new keyed page replays the flurry on each turn, without timers or a canvas.
function LetterFlurry() {
  return <div className="post-flurry" aria-hidden="true">
    {Array.from({ length: 22 }, (_, i) => {
      const crystal = i % 4 === 0;
      const Icon = crystal ? Snowflake : Sparkle;
      return <Icon key={i} size={crystal ? 17 : 6 + i % 8} strokeWidth={crystal ? 1.6 : 1}
        fill={crystal ? 'none' : 'currentColor'}
        style={{
          left: (4 + i * 4.25) + '%',
          animationDelay: (i * 83 % 340) + 'ms',
          animationDuration: (940 + i * 79 % 420) + 'ms',
          '--drift': (i % 2 ? 1 : -1) * (12 + i % 5 * 5) + 'px',
          '--fall': (85 + i * 53 % 175) + 'px',
        } as CSSProperties} />;
    })}
  </div>;
}

function Letter({ index, available, select, close }: {
  index: number; available: number; select: (i: number) => void; close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const description = useRef<HTMLDivElement>(null);
  const letter = winterLetters[index];
  useEffect(() => {
    const dialog = ref.current!;
    const opener = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);
  useEffect(() => {
    if (description.current) description.current.scrollTop = 0;
  }, [index]);
  return <dialog className="post-dialog" ref={ref} aria-labelledby="post-from"
    onCancel={e => { e.preventDefault(); close(); }}
    onClick={e => { if (e.target === e.currentTarget) close(); }}>
    <div className="post-dialog__inside">
      <button className="post-dialog__close" aria-label="Закрыть письмо" onClick={close}><X /></button>
      <div className="post-dialog__scroll" ref={description}>
        <div className="post-dialog__page" key={index}>
          <div className="post-dialog__portrait">
            <img className="post-dialog__place" src={scene(index)} alt="" />
            <Tracery />
            <img className="post-dialog__hero" src={letter.portrait} alt="" />
            <LetterFlurry />
          </div>
          <div className="post-dialog__paper" aria-live="polite">
            <p className="post-dialog__date">{letterDates[index].label} <span>✦</span> КрасноЦарство</p>
            <h3 id="post-from">{letter.from}</h3>
            <p className="post-dialog__words">{letter.message}</p>
            <div className="post-dialog__book">
              <p><BookOpen size={18} aria-hidden="true" /> Книга к письму</p>
              <strong>«{letter.book}»</strong>
              <span>{letter.author}</span>
              <p>{letter.note}</p>
              <a href={catalogLink(letter.record)} target="_blank" rel="noopener noreferrer">
                Открыть в каталоге SPbLib <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="post-dialog__foot">
        <button aria-label="Предыдущее письмо" disabled={!index} onClick={() => select(index - 1)}><ChevronLeft /></button>
        <span>{index < available || index === last ? 'Письмо ' + (index + 1) + ' из ' + winterLetters.length
          : 'Следующее письмо ' + letterDates[index + 1].label}</span>
        <button aria-label="Следующее письмо" disabled={index >= available} onClick={() => select(index + 1)}><ChevronRight /></button>
      </div>
    </div>
  </dialog>;
}

function scene(i: number) {
  return '/atlas/cards/' + winterLetters[i].scene + '_fantasy-small.webp';
}

function Tracery() {
  return <svg className="post-tracery" viewBox="0 0 160 110" fill="none" stroke="currentColor" aria-hidden="true">
    <path d="M4 110V80a76 76 0 0 1 152 0v30M9 110V80a71 71 0 0 1 142 0v30" />
    <path d="M9 80Q10 49 37 44Q70 39 80 10Q90 39 123 44Q150 49 151 80M19 43Q47 47 50 16M141 43Q113 47 110 16" />
    <path d="M80 9V30m0-4 5 9-5 9-5-9zM22 64l3 5-3 5-3-5zm116 0 3 5-3 5-3-5z" fill="currentColor" />
    <path d="M9 82h7m128 0h7M9 86h5m132 0h5" />
  </svg>;
}

export default function WinterPost({ day }: { day: number }) {
  const preview = import.meta.env.DEV && typeof location !== 'undefined' && new URLSearchParams(location.search).get('letters') === 'all';
  const afterNewYear = firstLetter + day * dayMs >= newYear;
  const available = preview ? last : Math.min(day, last);
  const [selected, setSelected] = useState<number | null>(null);
  const [read, setRead] = useState<number[]>([]);
  useEffect(() => {
    if (preview) return;
    try {
      const ids: unknown = JSON.parse(localStorage.getItem(readKey) || '[]');
      if (Array.isArray(ids)) setRead(winterLetters.map((_, i) => i).filter(i => ids.includes(i)));
    } catch { /* Reading also works without storage. */ }
  }, [preview]);
  const open = (i: number) => {
    if (i < 0 || i > available) return;
    setSelected(i);
    if (read.includes(i)) return;
    const updated = [...read, i];
    setRead(updated);
    if (!preview) {
      try { localStorage.setItem(readKey, JSON.stringify(updated)); } catch { /* In-memory only. */ }
    }
  };
  const entry = day >= 0 && day <= last ? day : -1;
  return <>
    <header className="new-year__hall">
      <div className="post-art">
        <ResponsiveArtwork mobile="/winter/festival-hall-small.webp" desktop="/winter/festival-hall.webp"
          breakpoint={720} className="new-year__scene" {...{fetchpriority: "high"}}
          alt="Искин в праздничной шапке протягивает письмо с сургучной печатью в сияющем зале библиотеки." />
        {entry >= 0 && <button className="post-art__seal" onClick={() => open(entry)}
          aria-label="Открыть письмо в руках Искина" aria-haspopup="dialog" />}
      </div>
      <div className="new-year__invitation">
        <h1>Новый год <span>в КрасноЦарстве</span> <em>продолжается!</em></h1>
        {afterNewYear ? <div className="winter-welcome" role="status">
          <Sparkles aria-hidden="true" />
          <span>{day === last ? 'С Рождеством!' : <><small>Добро пожаловать</small> в Новый 2027 год!</>}</span>
          <Sparkles aria-hidden="true" />
        </div> : <NewYearClock />}
        {entry >= 0 ? <button className="post-cta" onClick={() => open(entry)} aria-haspopup="dialog">
          <Mail size={21} aria-hidden="true" />{read.includes(entry) ? 'Перечитать письмо дня' : 'Открыть письмо дня'}
        </button> : <a className="post-cta" href="#calendar"><Mail size={21} aria-hidden="true" />К календарю писем</a>}
      </div>
    </header>
    <section id="calendar" className="winter-post" aria-labelledby="calendar-title">
      <h2 id="calendar-title"><MoonStar aria-hidden="true" />Календарь писем<MoonStar aria-hidden="true" /></h2>
      <p className="winter-post__lead">С 27 декабря по 7 января герои КрасноЦарства присылают вам по письму и советуют книгу.</p>
      <p className="winter-post__status">{preview ? 'Локальное превью · Все письма открыты' :
        available >= last ? 'Все 12 писем уже здесь. Их можно перечитать в любой день.' :
        'Новое окошко открывается в полночь по Москве.'}</p>
      <div className="post-windows">
        {letterDates.map(({label, day: number, month}, i) => {
          const locked = i > available;
          const today = i === day;
          const opened = read.includes(i);
          const Icon = locked ? LockKeyhole : opened ? MailOpen : Mail;
          return <button key={label} type="button" className="post-window" disabled={locked}
            aria-label={locked ? 'Письмо откроется ' + label : (opened ? 'Перечитать' : 'Открыть') + ' письмо за ' + label}
            aria-haspopup="dialog" aria-current={today ? 'date' : undefined} data-read={!locked && opened}
            onClick={() => open(i)}>
            <img src={scene(i)} loading="lazy" decoding="async" alt="" />
            <Tracery />
            <span className="post-window__date">{number}<small>{month}</small></span>
            <span className="post-window__seal"><Icon strokeWidth={1.7} aria-hidden="true" /></span>
            {today && <span className="post-window__today">Сегодня</span>}
          </button>;
        })}
      </div>
      <p className="post-progress"><Check size={17} aria-hidden="true" /> Прочитано {read.filter(i => i <= available).length} из {winterLetters.length} писем</p>
    </section>
    {selected != null && selected <= available && <Letter index={selected} available={available}
      select={open} close={() => setSelected(null)} />}
  </>;
}
