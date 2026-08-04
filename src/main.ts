import './styles/main.css'
import bandaRioSali from '../assets/banda-rio-sali.png'
import lulesLogo from '../assets/lules.webp'
import tafiViejoLogo from '../assets/tafi-viejo.png'
import aguilaresLogo from '../assets/aguilares.avif'

const municipalities = [
  {
    id: 'banda-rio-sali',
    name: 'Banda del Rio Sali',
    logo: bandaRioSali,
    color: '#24aa91',
    accentClass: 'accent-green'
  },
  {
    id: 'lules',
    name: 'San Isidro de Lules',
    logo: lulesLogo,
    color: '#df4a99',
    accentClass: 'accent-pink'
  },
  {
    id: 'tafi-viejo',
    name: 'Tafi Viejo',
    logo: tafiViejoLogo,
    color: '#2ca9dc',
    accentClass: 'accent-blue'
  },
  {
    id: 'aguilares',
    name: 'Aguilares',
    logo: aguilaresLogo,
    color: '#f3c43f',
    accentClass: 'accent-gold'
  }
] as const

function createHeroLogos(): HTMLElement {
  const container = document.createElement('div')
  container.className = 'logo-showcase'
  container.id = 'logos'
  container.setAttribute('aria-label', 'Logos municipales destacados')

  const layout = [
    { municipality: municipalities[0], className: 'showcase-item brs' },
    { municipality: municipalities[1], className: 'showcase-item lules' },
    { municipality: municipalities[2], className: 'showcase-item tafi' },
    { municipality: municipalities[3], className: 'showcase-item aguilares' }
  ]

  layout.forEach(({ municipality, className }, index) => {
    const figure = document.createElement('figure')
    figure.className = className
    figure.style.animationDelay = `${index * 150}ms`
    figure.innerHTML = `<img src="${municipality.logo}" alt="Municipalidad ${municipality.name}" loading="lazy">`
    container.appendChild(figure)
  })

  return container
}

function createMunicipalityCards(): HTMLElement {
  const grid = document.createElement('div')
  grid.className = 'municipality-grid'

  municipalities.forEach((municipality, index) => {
    const article = document.createElement('article')
    article.className = `municipality-card ${municipality.accentClass}`
    article.style.animationDelay = `${index * 100}ms`

    article.innerHTML = `
      <div class="logo-frame">
        <img src="${municipality.logo}" alt="Logo Municipalidad ${municipality.name}" loading="lazy">
      </div>
      <div class="municipality-copy">
        <span>${municipality.name}</span>
        <p>Municipalidad</p>
      </div>
    `
    grid.appendChild(article)
  })

  return grid
}

function init(): void {
  const heroSection = document.querySelector('.hero')
  if (heroSection) {
    const logoShowcase = heroSection.querySelector('.logo-showcase')
    if (logoShowcase) {
      logoShowcase.replaceWith(createHeroLogos())
    }
  }

  const municipalitySection = document.querySelector('#municipios .municipality-grid')
  if (municipalitySection) {
    municipalitySection.replaceWith(createMunicipalityCards())
  }

  initScrollAnimations()
  initParallax()
  initMagneticButtons()
}

function initScrollAnimations(): void {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
        }
      })
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  )

  document.querySelectorAll('.municipality-card, .showcase-item, .hero-copy, .section-heading').forEach((el) => {
    el.classList.add('scroll-reveal')
    observer.observe(el)
  })
}

function initParallax(): void {
  const hero = document.querySelector('.hero')
  const logoShowcase = document.querySelector<HTMLElement>('.logo-showcase')

  if (!hero || !logoShowcase) return

  let ticking = false

  const updateParallax = () => {
    const scrollY = window.scrollY
    const heroRect = hero.getBoundingClientRect()
    const heroCenter = heroRect.top + heroRect.height / 2
    const viewportCenter = window.innerHeight / 2
    const distance = (heroCenter - viewportCenter) / viewportCenter

    if (Math.abs(distance) < 1.5) {
      logoShowcase.style.transform = `translateY(${distance * 30}px)`
    }

    ticking = false
  }

  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(updateParallax)
      ticking = true
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true })
}

function initMagneticButtons(): void {
  const buttons = document.querySelectorAll<HTMLElement>('.button, .nav a')

  buttons.forEach((button) => {
    button.addEventListener('mousemove', (e: MouseEvent) => {
      const rect = button.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2

      button.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`
    })

    button.addEventListener('mouseleave', () => {
      button.style.transform = 'translate(0, 0)'
    })
  })
}

function initTheme(): void {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light')

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light')
  })
}

document.addEventListener('DOMContentLoaded', () => {
  init()
  initTheme()
})

document.fonts.ready.then(() => {
  document.documentElement.classList.add('fonts-loaded')
})