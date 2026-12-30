import './TopTen.css'
import { useState } from 'react'
import { useScrollVisible } from '../../hooks/useScrollVisible'
import { track } from '../../lib/analytics'
import { topTen, spotsLastUpdated, formatFreshness } from '../../lib/spots'

export default function TopTenSpots() {
  const sectionRef = useScrollVisible()
  const [activeId, setActiveId] = useState(null)

  function handleRowClick(id, name, index) {
    setActiveId(prev => prev === id ? null : id)
    track('top10_click', { spot_name: name, rank: index + 1 })
  }

  return (
    <section className='top-ten-section' ref={sectionRef}>
      <div className='top-ten-header'>
        <div className='top-ten-headings'>
          <h2 className='top-ten-title'>top rated</h2>
          <h2 className='top-ten-subheading'>matcha spots</h2>
        </div>
        <p className='subtitle'>matcha-first spots with 50+ reviews, ranked by rating then review count</p>
        <p className='data-freshness'>{formatFreshness(spotsLastUpdated)}</p>
      </div>
      <div className='top-ten-list'>
        {topTen.map(({ id, name, neighborhood, rating, reviewCount, note }, index) => (
          <div
            className={`top-ten-list-item${activeId === id ? ' tooltip-active' : ''}`}
            key={id}
            onMouseLeave={() => setActiveId(null)}
            onClick={() => note && handleRowClick(id, name, index)}
            onKeyDown={e => note && (e.key === 'Enter' || e.key === ' ') && handleRowClick(id, name, index)}
            role={note ? 'button' : undefined}
            tabIndex={note ? 0 : undefined}
            aria-expanded={note ? activeId === id : undefined}
            aria-label={note ? `${name} — ${activeId === id ? 'collapse' : 'expand'} details` : undefined}
          >
            <div className='list-item-left'>
              <span className='spot-id'>{index + 1}</span>
              <div className='name-neighborhood-wrapper'>
                <div className='spot-name-row'>
                  <div className='spot-name'>{name}</div>
                  <div className='spot-rating subtitle'>{rating}<span className='star'>★</span></div>
                </div>
                <div className='spot-meta-row'>
                  <div className='spot-neighborhood subtitle'>{neighborhood}</div>
                  {reviewCount < 100 && <span className='spot-low-reviews'>{'< 100 reviews'}</span>}
                </div>
              </div>
            </div>
            <div className='spot-desktop-right'>
              {reviewCount < 100 && <span className='spot-low-reviews'>{'< 100 reviews'}</span>}
              <div className='spot-rating subtitle'>{rating}<span className='star'>★</span></div>
            </div>
            {note && (
              <div className='row-tooltip'>
                <p className='row-tooltip-desc'>{note}</p>
                <p className='row-tooltip-reviews'>{reviewCount?.toLocaleString()} reviews</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
