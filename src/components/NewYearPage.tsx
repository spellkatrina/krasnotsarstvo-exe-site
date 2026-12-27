import { ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import './NewYearPage.css';
import { useNearViewport } from './DeferredContent';
import WinterPost from './WinterPost';
import { useWinterDay } from '../utils/useWinterDay';
import { firstLetter, newYear, dayMs } from '../data/winterLetters';
import MemoryTree, { type TreeInvite } from './MemoryTree';
import WinterOracle from './WinterOracle';
import WinterShelf from './WinterShelf';
import FestivalNav from './FestivalNav';

export default function NewYearPage() {
  const day = useWinterDay();
  const celebrating = firstLetter + day * dayMs >= newYear;
  const letter = useNearViewport();
  const [bookIndex, chooseBook] = useState(0);
  const [invite, setInvite] = useState<TreeInvite>('countdown');
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id === 'calendar' || id === 'letter') document.getElementById(id)?.scrollIntoView();
  }, []);
  return <main className="new-year">
    <FestivalNav invite={invite} setInvite={setInvite} />
    <WinterPost day={day} />
    <MemoryTree invite={invite} setInvite={setInvite} />
    <WinterOracle onBookSelect={chooseBook} />
    <WinterShelf index={bookIndex} choose={chooseBook} />
    <footer ref={letter.ref} data-near={letter.ready} id="letter" className="new-year__closing">
      <details className="winter-mail">
        <summary>
          <span className="winter-flap" aria-hidden="true" />
          <span className="winter-pocket" aria-hidden="true" />
          <span className="winter-seal" aria-hidden="true">И</span>
          <span className="winter-mail__label">
            <span className="winter-mail__open">Открыть письмо Искина</span>
            <span className="winter-mail__close">Сложить письмо</span>
          </span>
        </summary>
        <div className="winter-letter">
          <h2>{celebrating ? 'С Новым годом!' : 'С наступающим Новым годом!'}</h2>
          <p>Пусть в новом году вам почаще звонят те, по кому вы скучаете. И пусть разговор длится так долго, что чай придётся заварить ещё раз.</p>
          <div className="winter-signature">Ваш Искин</div>
        </div>
      </details>
      <a className="winter-home" href="/"><ArrowLeft size={17} aria-hidden="true" /> На главную КрасноЦарства</a>
    </footer>
  </main>;
}
