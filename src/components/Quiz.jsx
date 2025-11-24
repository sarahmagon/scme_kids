
import React, {useState} from 'react';

export default function Quiz({items, target, onCorrect}){
  const [dragItem, setDragItem] = useState(null);
  function onDragStart(e, item){
    setDragItem(item);
  }
  function onDrop(e){
    if(dragItem && dragItem.id === target.id){
      onCorrect(true);
    } else {
      onCorrect(false);
    }
    setDragItem(null);
  }
  return (
    <div>
      <div className="grid grid-cols-3 gap-3 mb-4">
        {items.map(it=> (
          <div key={it.id} draggable onDragStart={(e)=>onDragStart(e,it)} className="p-3 bg-gray-50 rounded text-center">
            <div style={{fontSize: '28px'}}>{it.emoji}</div>
            <div className="text-sm mt-2">{it.label}</div>
          </div>
        ))}
      </div>
      <div className="h-20 border-2 border-dashed rounded flex items-center justify-center" onDragOver={(e)=>e.preventDefault()} onDrop={onDrop}>
        Drop here
      </div>
    </div>
  )
}
