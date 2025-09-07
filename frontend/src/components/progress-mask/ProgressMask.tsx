import ThumbDownIcon from '@mui/icons-material/ThumbDown';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import { useLayoutEffect, useState } from 'react';
import { clamp } from '../../utils/math';
import styles from './ProgressMask.module.css';

interface Props {
  progress: number;
  isInteracting: boolean;
}

function ProgressMask({ progress, isInteracting }: Props) {
  const [status, setStatus] = useState<'good' | 'bad' | null>(null);
  const isGood = status === 'good';
  const isBad = status === 'bad';

  useLayoutEffect(() => {
    if (progress > 0) {
      setStatus('good');
    }

    if (progress < 0) {
      setStatus('bad');
    }
  }, [progress]);

  const dasharray = Math.PI * 2 * 27;
  const dashoffset = dasharray - Math.PI * 2 * 27 * clamp(progress, -1, 1);
  const isActive = Math.abs(progress) === 1;

  return (
    <div
      className={[
        'opacity-0 pointer-events-none absolute top-0 bottom-0 right-0 left-0 text-center',
        isActive && styles.active,
        isGood && styles.good,
        isBad && styles.bad,
      ]
        .filter(Boolean)
        .join(' ')}
      style={{
        opacity: Math.abs(progress) * 0.95, // 최대 0.8
        transition: isInteracting ? '' : 'opacity 0.3s linear',
      }}
    >
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        {isGood && <ThumbUpIcon data-testid="thumb-up-icon-mask" />}
        {isBad && <ThumbDownIcon data-testid="thumb-down-icon-mask" />}
      </div>
      <div className={styles.circle_wrap}>
        <svg
          className={styles.circle_progress}
          width="60"
          height="60"
          viewBox="0 0 60 60"
        >
          <circle
            className={styles.bar}
            cx="30"
            cy="30"
            r="27"
            strokeDasharray={dasharray}
            strokeDashoffset={dashoffset}
            style={{
              transition: isInteracting ? '' : 'stroke-dashoffset 0.3s linear',
            }}
          />
        </svg>
      </div>
    </div>
  );
}

export default ProgressMask;
