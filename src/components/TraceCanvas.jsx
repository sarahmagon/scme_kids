
import React, {useRef, useEffect, useState} from 'react';

export default function TraceCanvas({guidePath, onDone}){
  const canvasRef = useRef();
  const [drawing, setDrawing] = useState(false);
  const pointsRef = useRef([]);

  useEffect(()=>{
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#1f2937';
    ctx.fillStyle = '#fff';
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillRect(0,0,canvas.width,canvas.height);
    // draw guide faint
    ctx.strokeStyle = '#e6e6e6';
    ctx.lineWidth = 8;
    ctx.beginPath();
    const w = canvas.width, h = canvas.height;
    // simple guide: draw the letter path if provided (string of points)
    if (guidePath && guidePath.length){
      ctx.strokeStyle = '#f3f4f6';
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.moveTo(guidePath[0][0]*w, guidePath[0][1]*h);
      for(let i=1;i<guidePath.length;i++){
        ctx.lineTo(guidePath[i][0]*w, guidePath[i][1]*h);
      }
      ctx.stroke();
    }
    ctx.strokeStyle = '#1f2937';
    ctx.lineWidth = 6;
  }, [guidePath]);

  function start(e){
    setDrawing(true);
    pointsRef.current = [];
    const rect = canvasRef.current.getBoundingClientRect();
    const x = (e.touches? e.touches[0].clientX : e.clientX) - rect.left;
    const y = (e.touches? e.touches[0].clientY : e.clientY) - rect.top;
    pointsRef.current.push([x,y]);
    const ctx = canvasRef.current.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(x,y);
  }
  function move(e){
    if(!drawing) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = (e.touches? e.touches[0].clientX : e.clientX) - rect.left;
    const y = (e.touches? e.touches[0].clientY : e.clientY) - rect.top;
    pointsRef.current.push([x,y]);
    const ctx = canvasRef.current.getContext('2d');
    ctx.lineTo(x,y);
    ctx.stroke();
  }
  function end(e){
    setDrawing(false);
  }

  function clearCanvas(){
    const c = canvasRef.current;
    const ctx = c.getContext('2d');
    ctx.clearRect(0,0,c.width,c.height);
    ctx.fillStyle = '#fff';
    ctx.fillRect(0,0,c.width,c.height);
    pointsRef.current = [];
  }

  function done(){
    // naive similarity: compute bounding boxes overlap with guide
    const pts = pointsRef.current;
    if(!pts.length) return onDone(false);
    const minX = Math.min(...pts.map(p=>p[0]));
    const maxX = Math.max(...pts.map(p=>p[0]));
    const minY = Math.min(...pts.map(p=>p[1]));
    const maxY = Math.max(...pts.map(p=>p[1]));
    const w = canvasRef.current.width, h = canvasRef.current.height;
    const box = [(minX)/w, (minY)/h, (maxX)/w, (maxY)/h];
    // guide bounding box
    if(!guidePath || !guidePath.length) return onDone(true);
    const gx = guidePath.map(p=>p[0]), gy = guidePath.map(p=>p[1]);
    const gbox = [Math.min(...gx), Math.min(...gy), Math.max(...gx), Math.max(...gy)];
    // compute overlap (very rough)
    const overlapX = Math.max(0, Math.min(box[2], gbox[2]) - Math.max(box[0], gbox[0]));
    const overlapY = Math.max(0, Math.min(box[3], gbox[3]) - Math.max(box[1], gbox[1]));
    const overlapArea = overlapX * overlapY;
    const guideArea = (gbox[2]-gbox[0])*(gbox[3]-gbox[1]);
    const score = guideArea? (overlapArea/guideArea) : 0;
    onDone(score > 0.15); // threshold
  }

  return (
    <div>
      <canvas ref={canvasRef} width={300} height={240}
        onMouseDown={start} onMouseMove={move} onMouseUp={end}
        onTouchStart={start} onTouchMove={move} onTouchEnd={end}
        className="w-full rounded-lg border" />
      <div className="flex gap-2 mt-2">
        <button className="px-3 py-2 bg-gray-200 rounded" onClick={clearCanvas}>Clear</button>
        <button className="px-3 py-2 bg-yellow-300 rounded" onClick={done}>Done</button>
      </div>
    </div>
  )
}
