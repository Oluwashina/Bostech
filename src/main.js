const header = document.querySelector('.site-header')
const menuBtn = document.querySelector('.menu-btn')
const navLinks = document.querySelector('.nav-links')
const year = document.querySelector('[data-year]')
const form = document.querySelector('#quote-form')
const success = document.querySelector('#form-success')

if (year) {
  year.textContent = String(new Date().getFullYear())
}

const onScroll = () => {
  if (!header) return
  header.classList.toggle('is-scrolled', window.scrollY > 8)
}

onScroll()
window.addEventListener('scroll', onScroll, { passive: true })

if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open')
    menuBtn.setAttribute('aria-expanded', String(open))
  })

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open')
      menuBtn.setAttribute('aria-expanded', 'false')
    })
  })
}

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const phone = String(data.get('phone') || '').trim()
    const service = String(data.get('service') || '').trim()
    const location = String(data.get('location') || '').trim()
    const message = String(data.get('message') || '').trim()

    const text = [
      'Hello Bostech Company Nigeria Limited,',
      `My name is ${name}.`,
      `Phone: ${phone}.`,
      `Service needed: ${service}.`,
      location ? `Project location: ${location}.` : '',
      message ? `Details: ${message}` : '',
    ]
      .filter(Boolean)
      .join(' ')

    const url = `https://wa.me/2348167858858?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener,noreferrer')

    if (success) {
      success.classList.add('is-visible')
      success.textContent = 'WhatsApp is opening with your request. If it does not open, message 0816 785 8858.'
    }
  })
}
