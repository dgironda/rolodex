import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [cards, setCards] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [sortBy, setSortBy] = useState('firstName')
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: ''
  })
  const wheelTimeout = useRef(null)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.firstName && formData.lastName) {
      const newCard = {
        id: Date.now(),
        ...formData
      }
      setCards(prev => [...prev, newCard])
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        company: ''
      })
      setShowForm(false)
    }
  }

  const handleDelete = (id) => {
    setCards(prev => {
      const newCards = prev.filter(card => card.id !== id)
      if (currentIndex >= newCards.length && newCards.length > 0) {
        setCurrentIndex(newCards.length - 1)
      } else if (newCards.length === 0) {
        setCurrentIndex(0)
      }
      return newCards
    })
  }

  const sortedCards = [...cards].sort((a, b) => {
    if (sortBy === 'firstName') {
      return a.firstName.localeCompare(b.firstName)
    } else {
      return a.lastName.localeCompare(b.lastName)
    }
  })

  const nextCard = () => {
    if (currentIndex < sortedCards.length - 1) {
      setCurrentIndex(prev => prev + 1)
    }
  }

  const prevCard = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1)
    }
  }

  const goToCard = (index) => {
    setCurrentIndex(index)
  }

  useEffect(() => {
    const handleWheel = (e) => {
      e.preventDefault()
      
      clearTimeout(wheelTimeout.current)
      
      wheelTimeout.current = setTimeout(() => {
        if (e.deltaY > 0) {
          nextCard()
        } else {
          prevCard()
        }
      }, 50)
    }

    const rolodexElement = document.querySelector('.rolodex-container')
    if (rolodexElement) {
      rolodexElement.addEventListener('wheel', handleWheel, { passive: false })
      return () => {
        rolodexElement.removeEventListener('wheel', handleWheel)
        clearTimeout(wheelTimeout.current)
      }
    }
  }, [currentIndex, sortedCards.length])

  // Reset current index when sorting changes
  useEffect(() => {
    setCurrentIndex(0)
  }, [sortBy])

  const getCardStyle = (index) => {
    const diff = index - currentIndex
    const isVisible = Math.abs(diff) <= 2
    
    if (!isVisible) return { display: 'none' }

    const baseRotation = -15
    const rotation = baseRotation + (diff * 3)
    const translateZ = -Math.abs(diff) * 80
    const translateY = diff * 15
    const opacity = diff === 0 ? 1 : 0.4 - Math.abs(diff) * 0.2
    const scale = 1 - Math.abs(diff) * 0.05

    return {
      transform: `
        translateY(${translateY}px) 
        translateZ(${translateZ}px) 
        rotateX(${rotation}deg)
        scale(${scale})
      `,
      opacity: opacity,
      zIndex: 100 - Math.abs(diff),
      pointerEvents: diff === 0 ? 'auto' : 'none'
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Rolodex</h1>
        <p>Scroll to flip through your contacts</p>
      </header>

      <div className="container">
        <div className="sidebar">
          <div className="controls-panel">
            <button 
              className="btn-add"
              onClick={() => setShowForm(!showForm)}
            >
              {showForm ? '← Back' : '+ Add Contact'}
            </button>

            {!showForm && (
              <>
                <div className="sort-controls">
                  <label>Sort by:</label>
                  <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)}
                    className="sort-select"
                  >
                    <option value="firstName">First Name</option>
                    <option value="lastName">Last Name</option>
                  </select>
                </div>

                {sortedCards.length > 0 && (
                  <div className="index-display">
                    <span className="index-text">
                      {currentIndex + 1} / {sortedCards.length}
                    </span>
                  </div>
                )}

                {sortedCards.length > 0 && (
                  <div className="alphabet-nav">
                    {sortedCards.map((card, idx) => {
                      const letter = sortBy === 'firstName' 
                        ? card.firstName[0].toUpperCase()
                        : card.lastName[0].toUpperCase()
                      
                      const prevLetter = idx > 0 
                        ? (sortBy === 'firstName' 
                            ? sortedCards[idx - 1].firstName[0].toUpperCase()
                            : sortedCards[idx - 1].lastName[0].toUpperCase())
                        : null

                      if (letter !== prevLetter) {
                        return (
                          <button
                            key={`${letter}-${idx}`}
                            className={`letter-btn ${currentIndex === idx ? 'active' : ''}`}
                            onClick={() => goToCard(idx)}
                          >
                            {letter}
                          </button>
                        )
                      }
                      return null
                    })}
                  </div>
                )}
              </>
            )}
          </div>

          {showForm && (
            <div className="form-section">
              <h2>New Contact</h2>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="firstName">First Name *</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="lastName">Last Name *</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="company">Company</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                  />
                </div>

                <button type="submit" className="btn-submit">
                  Add Contact
                </button>
              </form>
            </div>
          )}
        </div>

        <div className="rolodex-container">
          {sortedCards.length === 0 ? (
            <div className="empty-state">
              <div className="empty-card">
                <p>Your rolodex is empty</p>
                <p className="empty-subtitle">Add your first contact to get started</p>
              </div>
            </div>
          ) : (
            <>
              <div className="rolodex-base">
                <div className="base-shadow"></div>
              </div>
              
              <div className="cards-stack">
                {sortedCards.map((card, index) => (
                  <div
                    key={card.id}
                    className={`rolodex-card ${index === currentIndex ? 'active' : ''}`}
                    style={getCardStyle(index)}
                  >
                    <div className="card-index">{String(index + 1).padStart(3, '0')}</div>
                    <button 
                      className="btn-delete"
                      onClick={() => handleDelete(card.id)}
                      aria-label="Delete contact"
                    >
                      ×
                    </button>
                    <div className="card-content">
                      <div className="card-header">
                        <h2>{card.firstName}</h2>
                        <h2>{card.lastName}</h2>
                      </div>
                      <div className="card-divider"></div>
                      <div className="card-details">
                        {card.company && (
                          <div className="detail-row">
                            <span className="detail-label">Company</span>
                            <span className="detail-value">{card.company}</span>
                          </div>
                        )}
                        {card.email && (
                          <div className="detail-row">
                            <span className="detail-label">Email</span>
                            <span className="detail-value">{card.email}</span>
                          </div>
                        )}
                        {card.phone && (
                          <div className="detail-row">
                            <span className="detail-label">Phone</span>
                            <span className="detail-value">{card.phone}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="card-corners">
                      <div className="corner corner-tl"></div>
                      <div className="corner corner-tr"></div>
                      <div className="corner corner-bl"></div>
                      <div className="corner corner-br"></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="navigation-hint">
                <span>↑ Scroll to flip ↓</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
