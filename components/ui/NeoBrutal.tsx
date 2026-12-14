import React from 'react';

type NeoTone = 'violet' | 'cyan' | 'rose' | 'sun' | 'mint' | 'ink' | 'paper';

interface NeoSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: NeoTone;
}

export const NeoSurface: React.FC<NeoSurfaceProps> = ({
  tone = 'paper',
  className = '',
  children,
  ...props
}) => (
  <div className={`neo-card neo-card--${tone} ${className}`} {...props}>
    {children}
  </div>
);

interface NeoTagProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: Exclude<NeoTone, 'ink' | 'paper'>;
}

export const NeoTag: React.FC<NeoTagProps> = ({
  tone = 'sun',
  className = '',
  children,
  ...props
}) => (
  <span className={`neo-tag neo-tag--${tone} ${className}`} {...props}>
    {children}
  </span>
);
