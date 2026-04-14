import { Draggable } from '@hello-pangea/dnd';
import DueDateBadge from './DueDateBadge.jsx';

export default function CardTile({ card, index, onClick }) {
  return (
    <Draggable draggableId={card.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={onClick}
          className={`rounded-lg p-2.5 mb-2 cursor-pointer transition-all group
            ${snapshot.isDragging ? 'rotate-2 ring-2 ring-indigo-500' : ''}`}
          style={{
            background: 'var(--card-bg)',
            border: '1px solid var(--border-subtle)',
            boxShadow: snapshot.isDragging ? '0 0 25px var(--glow-indigo)' : undefined,
          }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--card-hover-border)'; e.currentTarget.style.boxShadow = 'var(--card-hover-shadow)'; }}
          onMouseLeave={(e) => { if (!snapshot.isDragging) { e.currentTarget.style.borderColor = 'var(--border-subtle)'; e.currentTarget.style.boxShadow = 'none'; } }}
        >
          {card.labels && card.labels.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-1.5">
              {card.labels.map((label) => (
                <span key={label.id} className="w-8 h-2 rounded-full inline-block" style={{ backgroundColor: label.color }} title={label.text} />
              ))}
            </div>
          )}

          <p className="text-sm leading-snug" style={{ color: 'var(--text-primary)' }}>{card.title}</p>

          {(card.dueDate || (card.checklists && card.checklists.length > 0)) && (
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              {card.dueDate && <DueDateBadge date={card.dueDate} />}
              {card.checklists && card.checklists.length > 0 && (
                <span className="text-xs flex items-center gap-0.5" style={{ color: 'var(--text-muted)' }}>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  {card.checklists.reduce((acc, cl) => acc + (cl.items?.filter((i) => i.checked).length || 0), 0)}
                  /
                  {card.checklists.reduce((acc, cl) => acc + (cl.items?.length || 0), 0)}
                </span>
              )}
            </div>
          )}
        </div>
      )}
    </Draggable>
  );
}
