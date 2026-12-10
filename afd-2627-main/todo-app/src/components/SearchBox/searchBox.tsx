import React from 'react';
import type { SearchBoxProps } from '../../types/todo';
import styles from './SearchBox.module.css';
import useRenderCount from '../../hooks/useRenderCount';
import RenderBadge from '../RenderBadge/RenderBadge';

const searchBox: React.FC<SearchBoxProps> = ({ value, onChange, isStale }) => {
    const renderCount = useRenderCount();
    return (
        <div className={styles.searchRow}>
            <input
                type="text"
                placeholder="Search..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className={styles.searchInput}
            />
            {isStale && <span className={styles.staleFlag}>Stale</span>}
            <RenderBadge count={renderCount} noisyAfter={1000} />
        </div>
    );
};
export default React.memo(searchBox);