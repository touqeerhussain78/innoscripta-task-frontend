export default function Pagination({ meta, onPageChange }) {
    if (!meta || meta.last_page <= 1) return null;

    const { current_page, last_page } = meta;

    const pages = [];
    const range = 2;
    for (let i = Math.max(1, current_page - range); i <= Math.min(last_page, current_page + range); i++) {
        pages.push(i);
    }

    return (
        <div className="pagination">
            <button className="page-btn" onClick={() => onPageChange(1)} disabled={current_page === 1}>«</button>
            <button className="page-btn" onClick={() => onPageChange(current_page - 1)} disabled={current_page === 1}>‹</button>

            {pages[0] > 1 && (
                <>
                    <button className="page-btn" onClick={() => onPageChange(1)}>1</button>
                    {pages[0] > 2 && <span style={{ color: 'var(--text-muted)', padding: '0 4px' }}>…</span>}
                </>
            )}

            {pages.map(p => (
                <button key={p} className={`page-btn ${p === current_page ? 'active' : ''}`} onClick={() => onPageChange(p)}>{p}</button>
            ))}

            {pages[pages.length - 1] < last_page && (
                <>
                    {pages[pages.length - 1] < last_page - 1 && <span style={{ color: 'var(--text-muted)', padding: '0 4px' }}>…</span>}
                    <button className="page-btn" onClick={() => onPageChange(last_page)}>{last_page}</button>
                </>
            )}

            <button className="page-btn" onClick={() => onPageChange(current_page + 1)} disabled={current_page === last_page}>›</button>
            <button className="page-btn" onClick={() => onPageChange(last_page)} disabled={current_page === last_page}>»</button>
        </div>
    );
}
