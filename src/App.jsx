import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(() => {
    const saved = localStorage.getItem('clickerCount')
    return saved ? Number(saved) : 0
  })
  const [clickPower, setClickPower] = useState(() => {
    const saved = localStorage.getItem('clickPower')
    return saved ? Number(saved) : 1
  })
  const [autoClickers, setAutoClickers] = useState(() => {
    const saved = localStorage.getItem('autoClickers')
    return saved ? Number(saved) : 0
  })
  const [particles, setParticles] = useState([])
  const [lastSaved, setLastSaved] = useState(Date.now())

  // Сохранение в localStorage
  useEffect(() => {
    localStorage.setItem('clickerCount', count.toString())
    localStorage.setItem('clickPower', clickPower.toString())
    localStorage.setItem('autoClickers', autoClickers.toString())
    setLastSaved(Date.now())
  }, [count, clickPower, autoClickers])

  // Авто-кликеры
  useEffect(() => {
    if (autoClickers === 0) return
    const interval = setInterval(() => {
      setCount(c => c + autoClickers)
      createParticle(window.innerWidth / 2, window.innerHeight / 2, autoClickers, '#4ade80')
    }, 1000)
    return () => clearInterval(interval)
  }, [autoClickers])

  // Создание частиц при клике
  const createParticle = (x, y, value, color = '#fbbf24') => {
    const id = Date.now() + Math.random()
    setParticles(prev => [...prev, { id, x, y, value, color }])
    setTimeout(() => {
      setParticles(prev => prev.filter(p => p.id !== id))
    }, 1000)
  }

  const handleClick = (e) => {
    const newValue = clickPower
    setCount(c => c + newValue)
    
    // Позиция частицы
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    createParticle(x, y, newValue)
  }

  // Апгрейды
  const buyClickUpgrade = () => {
    const cost = clickPower * 10
    if (count >= cost) {
      setCount(c => c - cost)
      setClickPower(p => p + 1)
    }
  }

  const buyAutoClicker = () => {
    const cost = (autoClickers + 1) * 25
    if (count >= cost) {
      setCount(c => c - cost)
      setAutoClickers(a => a + 1)
    }
  }

  const resetGame = () => {
    if (confirm('Сбросить весь прогресс?')) {
      setCount(0)
      setClickPower(1)
      setAutoClickers(0)
      localStorage.clear()
    }
  }

  return (
    <div className="app">
      <header>
        <h1>✨ Cosmic Clicker</h1>
        <p className="subtitle">Кликай, развивайся, покоряй вселенную!</p>
      </header>

      <main>
        {/* Счёт */}
        <div className="score-board">
          <div className="score">
            <span className="score-value">{count.toLocaleString()}</span>
            <span className="score-label">звёзд</span>
          </div>
          <div className="stats">
            <div>💪 Сила клика: <strong>{clickPower}</strong></div>
            <div>🤖 Авто-кликеры: <strong>{autoClickers}</strong>/сек</div>
          </div>
        </div>

        {/* Кнопка клика */}
        <button 
          className="clicker-btn" 
          onClick={handleClick}
          aria-label="Кликнуть и получить звёзды"
        >
          <span className="btn-glow"></span>
          <span className="btn-text">🌟 КЛИК</span>
          {particles.map(p => (
            <span 
              key={p.id} 
              className="particle" 
              style={{ 
                left: p.x, 
                top: p.y,
                color: p.color,
                animation: `floatUp 1s ease-out forwards`
              }}
            >
              +{p.value}
            </span>
          ))}
        </button>

        {/* Апгрейды */}
        <section className="upgrades">
          <div className="upgrade-card">
            <h3>🚀 Усилить клик</h3>
            <p>Стоимость: <strong>{(clickPower * 10).toLocaleString()}</strong> ✨</p>
            <p className="upgrade-desc">+1 к силе каждого клика</p>
            <button 
              onClick={buyClickUpgrade}
              disabled={count < clickPower * 10}
              className={count >= clickPower * 10 ? 'buy-btn' : 'buy-btn disabled'}
            >
              Купить
            </button>
          </div>

          <div className="upgrade-card">
            <h3>🤖 Авто-кликер</h3>
            <p>Стоимость: <strong>{((autoClickers + 1) * 25).toLocaleString()}</strong> ✨</p>
            <p className="upgrade-desc">+1 звезда в секунду автоматически</p>
            <button 
              onClick={buyAutoClicker}
              disabled={count < (autoClickers + 1) * 25}
              className={count >= (autoClickers + 1) * 25 ? 'buy-btn' : 'buy-btn disabled'}
            >
              Купить
            </button>
          </div>
        </section>

        {/* Кнопка сброса */}
        <button className="reset-btn" onClick={resetGame}>
          🗑️ Сбросить прогресс
        </button>
      </main>

      <footer>
        <p>Сохранено: {new Date(lastSaved).toLocaleTimeString()}</p>
      </footer>
    </div>
  )
}

export default App