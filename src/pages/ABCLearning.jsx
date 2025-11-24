
import React, {useState} from 'react';
import Layout from '../components/Layout';
import TraceCanvas from '../components/TraceCanvas';
import Quiz from '../components/Quiz';
import { speak } from '../lib/tts';

const LETTERS = [
  {id:'A', word:'Apple', emoji:'🍎', guide:[[0.2,0.1],[0.5,0.1],[0.5,0.9]]},
  {id:'B', word:'Ball', emoji:'⚽', guide:[[0.2,0.1],[0.2,0.9],[0.5,0.5],[0.2,0.5]]},
  {id:'C', word:'Cat', emoji:'🐱', guide:[[0.6,0.2],[0.4,0.1],[0.2,0.2],[0.2,0.8],[0.4,0.9],[0.6,0.8]]},
  {id:'D', word:'Dog', emoji:'🐶', guide:[[0.2,0.1],[0.2,0.9],[0.5,0.7],[0.5,0.3]]},
];

export default function ABCLearning(){
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState('explore'); // explore, trace, quiz
  const letter = LETTERS[index];

  function playLetter(){
    speak(letter.id);
  }
  function playWord(){
    speak(letter.word);
  }

  function onTraceDone(success){
    if(success){
      alert('Nice! Good tracing');
      // save progress
      const prog = JSON.parse(localStorage.getItem('scme.progress.abc')||'{}');
      prog[letter.id] = true;
      localStorage.setItem('scme.progress.abc', JSON.stringify(prog));
      setIndex((i)=> Math.min(LETTERS.length-1, i+1));
      setMode('explore');
    } else {
      alert('Try again');
    }
  }

  function onQuizResult(ok){
    if(ok){
      alert('Correct!');
      const prog = JSON.parse(localStorage.getItem('scme.progress.abc')||'{}');
      prog[letter.id] = true;
      localStorage.setItem('scme.progress.abc', JSON.stringify(prog));
      setIndex((i)=> Math.min(LETTERS.length-1, i+1));
    } else {
      alert('Not correct, try again');
    }
  }

  return (
    <Layout>
      <div className="py-2">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-bold">ABC Learning</h2>
          <div className="space-x-2">
            <button onClick={()=> setIndex(i=> Math.max(0,i-1))} className="px-3 py-1 bg-gray-100 rounded">Prev</button>
            <button onClick={()=> setIndex(i=> Math.min(LETTERS.length-1,i+1))} className="px-3 py-1 bg-gray-100 rounded">Next</button>
          </div>
        </div>

        <div className="mb-4 p-4 rounded-lg bg-yellow-50 text-center">
          <div className="text-6xl font-extrabold">{letter.id}</div>
          <div className="mt-2">{letter.emoji}</div>
          <div className="mt-2 space-x-2">
            <button onClick={playLetter} className="px-3 py-2 bg-blue-300 rounded">🔊 Letter</button>
            <button onClick={playWord} className="px-3 py-2 bg-green-300 rounded">🔊 Word</button>
            <button onClick={()=> setMode('trace')} className="px-3 py-2 bg-white rounded border">Trace</button>
            <button onClick={()=> setMode('quiz')} className="px-3 py-2 bg-white rounded border">Quiz</button>
          </div>
        </div>

        {mode === 'explore' && (
          <div className="p-3 bg-gray-50 rounded">
            <p>Tap Trace to practice writing, or Quiz to test recognition.</p>
          </div>
        )}

        {mode === 'trace' && (
          <div className="mt-3">
            <TraceCanvas guidePath={letter.guide} onDone={onTraceDone} />
          </div>
        )}

        {mode === 'quiz' && (
          <div className="mt-3">
            <Quiz items={[
              {id:'opt1', label:LETTERS[index].word, emoji:LETTERS[index].emoji},
              {id:'opt2', label:'Other', emoji:'🍌'},
              {id:'opt3', label:'Other', emoji:'🍇'},
            ]} target={{id:'opt1'}} onCorrect={onQuizResult} />
          </div>
        )}
      </div>
    </Layout>
  )
}
