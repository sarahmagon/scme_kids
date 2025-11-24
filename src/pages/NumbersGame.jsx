
import React, {useState} from 'react';
import Layout from '../components/Layout';
import { speak } from '../lib/tts';

const LEVELS = [
  {n:1, emoji:'🍎'},
  {n:2, emoji:'🍌'},
  {n:3, emoji:'🍇'},
  {n:4, emoji:'🍓'},
  {n:5, emoji:'🍊'}
];

export default function NumbersGame(){
  const [level, setLevel] = useState(1);
  const [selected, setSelected] = useState(0);
  function speakNumber(n){ speak(String(n)); }

  function check(){
    if(selected === level){
      alert('Great!');
      setLevel(l=> Math.min(5,l+1));
      setSelected(0);
    } else {
      alert('Try again');
    }
  }

  return (
    <Layout>
      <div className="py-2">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-bold">Numbers Game</h2>
        </div>
        <div className="mb-4 p-4 rounded-lg bg-blue-50 text-center">
          <div className="text-4xl">How many?</div>
          <div className="text-6xl my-3">{LEVELS[level-1].emoji.repeat(level)}</div>
          <div className="flex gap-2 justify-center mb-3">
            {[1,2,3,4,5].map(n=> (
              <button key={n} onClick={()=> { setSelected(n); speakNumber(n); }} className={`px-3 py-2 rounded ${selected===n?'bg-yellow-300':'bg-white'}`}>
                {n}
              </button>
            ))}
          </div>
          <div>
            <button onClick={check} className="px-4 py-2 bg-green-300 rounded">Check</button>
          </div>
        </div>
      </div>
    </Layout>
  )
}
