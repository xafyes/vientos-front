import type { ReactNode } from 'react';

interface ArchWindowProps {
  height: string;
  children: ReactNode;
}

/** The design's arched window: double gold outline, diamond keystone and an arched photo frame. */
export function ArchWindow({ height, children }: ArchWindowProps) {
  return (
    <div style={{ position: 'relative', padding: '14px' }}>
      <div style={{ position: 'absolute', inset: '0', border: '1px solid rgba(156,124,60,.45)', borderRadius: '999px 999px 4px 4px / 42% 42% 4px 4px', pointerEvents: 'none' }}></div>
      <div style={{ position: 'absolute', inset: '5px', border: '1px solid rgba(156,124,60,.22)', borderRadius: '999px 999px 3px 3px / 42% 42% 3px 3px', pointerEvents: 'none' }}></div>
      <span style={{ position: 'absolute', left: '50%', top: '-6px', transform: 'translateX(-50%) rotate(45deg)', width: '11px', height: '11px', background: '#F6F1E8', border: '1px solid rgba(156,124,60,.5)' }}></span>
      <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '999px 999px 2px 2px / 44% 44% 2px 2px', height, background: '#E7E0D3' }}>
        {children}
      </div>
    </div>
  );
}
