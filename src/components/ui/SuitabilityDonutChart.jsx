import React, { useState } from 'react';

export default function SuitabilityDonutChart({
  title = "Operating Condition Vibe Chart",
  data = [
    { label: 'Home / Domestic', percentage: 75, color: '#F59E0B', desc: 'Overhead tanks, mono-block pumps & household supply' },
    { label: 'Agriculture & Farm', percentage: 15, color: '#8B5CF6', desc: 'Small farm irrigation, open borewells & sprayers' },
    { label: 'Small Commercial', percentage: 10, color: '#EC4899', desc: 'Small workshops, flour mills & compressors' },
  ],
  darkTheme = false,
  compact = false,
  onExplanationClick,
  style = {}
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = data[activeIndex] || data[0];

  // Donut SVG calculations
  const size = compact ? 110 : 190;
  const strokeWidth = compact ? 16 : 24;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulativePercentage = 0;

  return (
    <div style={{
      background: compact ? 'transparent' : (darkTheme ? '#18181B' : '#FFFFFF'),
      color: darkTheme ? '#FFFFFF' : '#18181B',
      borderRadius: compact ? '12px' : '24px',
      padding: compact ? '0.25rem' : '1.6rem',
      boxShadow: compact ? 'none' : (darkTheme ? '0 20px 45px rgba(0,0,0,0.35)' : '0 12px 32px rgba(0, 0, 0, 0.05)'),
      border: compact ? 'none' : (darkTheme ? '1px solid #27272A' : '1.5px solid var(--color-gray-200)'),
      maxWidth: compact ? '100%' : '340px',
      width: '100%',
      fontFamily: 'inherit',
      transition: 'all 0.3s ease',
      ...style
    }}>
      {/* Title */}
      {title && (
        <h3 style={{
          fontSize: compact ? '0.85rem' : '1.25rem',
          fontWeight: 800,
          marginBottom: compact ? '0.5rem' : '1.25rem',
          color: darkTheme ? '#F4F4F5' : 'var(--color-gray-900)',
          letterSpacing: '-0.01em',
          textAlign: compact ? 'center' : 'left'
        }}>
          {title}
        </h3>
      )}

      {/* Donut Chart Container */}
      <div style={{ position: 'relative', width: `${size}px`, height: `${size}px`, margin: '0 auto 0.75rem' }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)', overflow: 'visible' }}>
          {data.map((item, index) => {
            const strokeDasharray = `${(item.percentage / 100) * circumference} ${circumference}`;
            const strokeDashoffset = -((cumulativePercentage / 100) * circumference);
            cumulativePercentage += item.percentage;
            const isActive = activeIndex === index;

            return (
              <circle
                key={index}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="transparent"
                stroke={item.color}
                strokeWidth={isActive ? strokeWidth + 3 : strokeWidth}
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="butt"
                style={{
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  opacity: isActive ? 1 : 0.82,
                  filter: isActive ? `drop-shadow(0 0 6px ${item.color}88)` : 'none'
                }}
                onMouseEnter={() => setActiveIndex(index)}
              />
            );
          })}
        </svg>

        {/* Center Donut Label */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
          textAlign: 'center',
          padding: compact ? '0.2rem' : '1rem'
        }}>
          <div style={{
            fontSize: compact ? '0.65rem' : '0.85rem',
            fontWeight: 600,
            color: darkTheme ? '#A1A1AA' : 'var(--color-gray-500)',
            marginBottom: '0.1rem',
            lineHeight: 1.1,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            maxWidth: compact ? '70px' : '100%'
          }}>
            {activeItem.label.split('/')[0].trim()}
          </div>
          <div style={{
            fontSize: compact ? '1.15rem' : '1.85rem',
            fontWeight: 800,
            color: darkTheme ? '#FFFFFF' : 'var(--color-gray-900)',
            lineHeight: 1
          }}>
            {activeItem.percentage}%
          </div>
        </div>
      </div>

      {/* Legend List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: compact ? '0.25rem' : '0.65rem' }}>
        {data.map((item, index) => {
          const isActive = activeIndex === index;

          return (
            <div
              key={index}
              onMouseEnter={() => setActiveIndex(index)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: compact ? '0.2rem 0.35rem' : '0.5rem 0.75rem',
                borderRadius: '6px',
                cursor: 'pointer',
                background: isActive ? (darkTheme ? 'rgba(255,255,255,0.08)' : 'var(--color-gray-100)') : 'transparent',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: compact ? '0.35rem' : '0.75rem', overflow: 'hidden' }}>
                <span style={{
                  width: compact ? '8px' : '12px',
                  height: compact ? '8px' : '12px',
                  borderRadius: '50%',
                  backgroundColor: item.color,
                  boxShadow: isActive ? `0 0 6px ${item.color}` : 'none',
                  transition: 'all 0.2s ease',
                  flexShrink: 0
                }} />
                <span style={{
                  fontSize: compact ? '0.7rem' : '0.9rem',
                  fontWeight: isActive ? 700 : 600,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  color: darkTheme ? (isActive ? '#FFFFFF' : '#D4D4D8') : (isActive ? 'var(--color-gray-900)' : 'var(--color-gray-700)')
                }}>
                  {item.label}
                </span>
              </div>
              <span style={{
                fontSize: compact ? '0.72rem' : '0.925rem',
                fontWeight: 700,
                color: darkTheme ? '#FAFAFA' : 'var(--color-gray-900)',
                marginLeft: '0.25rem'
              }}>
                {item.percentage}%
              </span>
            </div>
          );
        })}
      </div>

      {/* Explanation Trigger Link Button */}
      {onExplanationClick && !compact && (
        <button
          onClick={onExplanationClick}
          style={{
            marginTop: '1.25rem',
            padding: '0.65rem 0.85rem',
            borderRadius: '12px',
            background: darkTheme ? 'rgba(255,255,255,0.1)' : 'var(--color-primary-light)',
            color: darkTheme ? '#FFFFFF' : 'var(--color-primary)',
            border: 'none',
            fontWeight: 700,
            fontSize: '0.8rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.4rem',
            width: '100%',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
        >
          Why 75% Home & 15% Farm? Learn why →
        </button>
      )}
    </div>
  );
}
