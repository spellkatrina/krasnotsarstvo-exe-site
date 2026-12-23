import { useState } from 'react';
import { ArrowUpRight, Clock, Coffee, Gift, Images, MapPin, Mic, Palette, Scissors, Sparkles } from 'lucide-react';
import './FestivalProgram.css';

const venues = [
  { name: 'Сцена', icon: Mic },
  { name: 'Конференц-зал', icon: Scissors },
  { name: 'Холл', icon: Palette },
] as const;

type FestivalEvent = {
  venue: typeof venues[number]['name'];
  sessions: string[];
  title: string;
  detail: string;
  registrationUrl: string;
};

const events: FestivalEvent[] = [
  {
    venue: 'Сцена', sessions: ['14:00–15:00'],
    title: 'Презентация первой части визуальной новеллы «КрасноЦарство.exe»',
    detail: 'Встреча с разработчиками и актёрами озвучки.',
    registrationUrl: 'https://biblioteka-rzhevskaya.timepad.ru/event/4375146/',
  },
  {
    venue: 'Сцена', sessions: ['15:00–16:30'],
    title: 'Лекция «Чтобы знания оставались: игры и приёмы для знакомства детей с искусством»',
    detail: 'Анна Столбова, искусствовед и учитель МХК школы № 323.',
    registrationUrl: 'https://biblioteka-rzhevskaya.timepad.ru/event/4357369/',
  },
  {
    venue: 'Сцена', sessions: ['17:00–18:00'],
    title: 'Выступление Alive Continent Rock and D’n’B!',
    detail: 'Энергия рока и ритмы Drum & Bass, под которые трудно устоять на месте.',
    registrationUrl: 'https://biblioteka-rzhevskaya.timepad.ru/event/4375584/',
  },
  {
    venue: 'Конференц-зал', sessions: ['13:00–14:30'],
    title: 'Мастер-класс «Бумажный ангел»',
    detail: 'Ведёт Александра Яковлева.',
    registrationUrl: 'https://biblioteka-rzhevskaya.timepad.ru/event/4369458/',
  },
  {
    venue: 'Конференц-зал', sessions: ['15:00–15:40', '15:50–16:30', '16:40–17:20'],
    title: 'Мастер-класс «НешУТОЧНЫЕ гирлянды»',
    detail: 'Ведёт Анна Хованская.',
    registrationUrl: 'https://biblioteka-rzhevskaya.timepad.ru/event/4374061/',
  },
  {
    venue: 'Холл', sessions: ['14:00–15:00', '15:30–16:30', '17:00–18:00'],
    title: 'Роспись ёлочных игрушек из гипса',
    detail: 'Занятие ведёт Ксения Степанова.',
    registrationUrl: 'https://biblioteka-rzhevskaya.timepad.ru/event/4372705/',
  },
];

const schedule = events.flatMap(event => event.sessions.map(time => ({ event, time })))
  .sort((a,b) => a.time.slice(0,5).localeCompare(b.time.slice(0,5)));

const stations = [
  'Игровая зона «КрасноЦарство.exe»',
  'Зона настолок',
  '«Письмо в будущее»',
  '«Книжный оракул»',
  '«Слобода алхимиков»',
  'Фотозона с Искином у сверкающей стены',
];

function EventInfo({ event }: { event: FestivalEvent }) {
  const lastWord = event.title.lastIndexOf(' ') + 1;
  return <div className="festival-event">
    <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer">
      {event.title.slice(0,lastWord)}<span className="whitespace-nowrap">{event.title.slice(lastWord)}&nbsp;<ArrowUpRight aria-hidden="true" /></span>
      <span className="sr-only"> (регистрация на Timepad в новой вкладке)</span>
    </a>
    <p>{event.detail}</p>
  </div>;
}

function Session({ time }: { time: string }) {
  const [start,end] = time.split('–');
  return <span className="festival-slot">
    <time dateTime={`2026-12-26T${start}:00+03:00`}>{start}</time>–<time dateTime={`2026-12-26T${end}:00+03:00`}>{end}</time>
  </span>;
}

function ByVenue() {
  return <div className="festival-venues">
    {venues.map(({name,icon: Icon}) => <div className="festival-venue" key={name}>
      <h3><Icon aria-hidden="true" />{name}</h3>
      <ol>{events.filter(event => event.venue === name).map(event => <li key={event.title}>
        <div className="festival-slots">
          {event.sessions.map(time => <Session key={time} time={time} />)}
        </div>
        <EventInfo event={event} />
      </li>)}</ol>
    </div>)}
  </div>;
}

function ByTime() {
  return <ol className="festival-agenda" aria-label="События по времени начала">
    {schedule.map(({event,time}) => <li key={event.title+time}>
      <Session time={time} />
      <span className="festival-place">{event.venue}</span>
      <EventInfo event={event} />
    </li>)}
  </ol>;
}

export default function FestivalProgram() {
  const [byTime, setByTime] = useState(false);
  return <section className="new-year__program" id="program" aria-labelledby="program-title">
    <header className="program-heading">
      <div>
        <p className="festival-kind"><time dateTime="2026-12-26">26 декабря</time> · 13:00–18:00</p>
        <h2 id="program-title">Программа фестиваля</h2>
        <p className="program-welcome">Встретимся в «Ржевской»! Будем играть, мастерить, слушать музыку и знакомиться с миром КрасноЦарства.</p>
      </div>
      <div className="program-switch" role="group" aria-label="Порядок событий">
        <button type="button" aria-pressed={!byTime} aria-controls="festival-schedule" onClick={()=>setByTime(false)}>
          <MapPin aria-hidden="true" />По площадкам
        </button>
        <button type="button" aria-pressed={byTime} aria-controls="festival-schedule" onClick={()=>setByTime(true)}>
          <Clock aria-hidden="true" />По времени
        </button>
      </div>
    </header>
    <div id="festival-schedule">{byTime ? <ByTime /> : <ByVenue />}</div>

    <div className="program-extras">
      <div>
        <h3><Sparkles aria-hidden="true" />Станции и зоны</h3>
        <ul>{stations.map(station => <li key={station}>{station}</li>)}</ul>
      </div>
      <div>
        <h3><Images aria-hidden="true" />Выставки</h3>
        <ul>
          <li>Новогодние традиции Петербурга</li>
          <li>Плакаты о зимних играх на заснеженных улицах района</li>
        </ul>
        <p className="program-cafe"><Coffee aria-hidden="true" />В кафе можно согреться горячим чаем, а свои предложения оставить в ящике для идей.</p>
      </div>
      <div>
        <h3><Gift aria-hidden="true" />Розыгрыши и подарки</h3>
        <p>В финале фестиваля разыграем две большие ароматические свечи и другие подарки!</p>
        <p>А испытать удачу можно уже сейчас!</p>
        <a className="program-giveaway" href="https://vk.ru/wall-17047312_17372" target="_blank" rel="noopener noreferrer">Праздничный розыгрыш в ВК&nbsp;<ArrowUpRight aria-hidden="true" /></a>
      </div>
    </div>
  </section>;
}
