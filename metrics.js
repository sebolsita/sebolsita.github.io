// Only labelled actions and fixed choices are measured. Never read free text.
(() => {
  if (!['starskyworks.com','www.starskyworks.com'].includes(location.hostname)) return
  const script = document.createElement('script')
  script.src = 'https://cloud.umami.is/script.js'
  script.dataset.websiteId = 'fb9603ac-1993-4f3f-9d8d-41be54218f84'
  script.dataset.excludeSearch = 'true'
  script.dataset.excludeHash = 'true'
  script.onload = () => record('Project opened',location.pathname.split('/').pop().replace(/\.html$/, ''))
  const services = new Set(['general','xr','web','games','print','design','pc-build','pc-service'])
  const languages = new Set(['en','pl','de','uk'])
  const projects = new Set(['presence-lab','journal','csar','basketball','starsky','project-vii'])
  const actions = new Set(['LinkedIn clicked','GitHub clicked','Contact opened','Form started','Email link clicked','Email copied','Enquiry copied','Email draft requested','Presentation clicked'])
  function record(name, choice) {
    const allowed = name === 'Service selected' ? services :
      name === 'Language selected' ? languages : ['Project selected','Project opened'].includes(name) ? projects : null
    if (allowed ? !allowed.has(choice) : !actions.has(name)) return
    try {
      const result = allowed ? window.umami?.track(name, { choice }) : window.umami?.track(name)
      result?.catch?.(() => {})
    } catch {}
  }
  window.starSkyEvent = record
  document.head.append(script)
  document.querySelector("#analytics-note")?.removeAttribute("hidden")
  document.addEventListener('change', e => {
    if (e.target.matches('select.language')) record('Language selected', e.target.value)
    if (e.target.id === 'enquiry-type') record('Service selected', e.target.value)
  })
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href]')
    if (!link) return
    if (link.hostname === 'www.linkedin.com') return record('LinkedIn clicked')
    if (link.hostname === 'github.com') return record('GitHub clicked')
    if (link.protocol === 'mailto:') return record('Email link clicked')
    if (link.hostname === 'youtu.be') return record('Presentation clicked')
    if (link.origin !== location.origin || link.hash !== '#contact') return
    record('Contact opened')
    const service = link.dataset.service || new URL(link.href).searchParams.get('service')
    if (service) record('Service selected', service)
  }, true)
  const form = document.getElementById('enquiry')
  if (form) {
    function started(e) {
      if (!e.target.matches('input, textarea:not([readonly])')) return
      form.removeEventListener('input', started)
      record('Form started')
    }
    form.addEventListener('input', started)
  }
  const note = document.getElementById('analytics-note')
  if (note) {
    const labels = {
      en: 'We use Umami to measure visits, approximate location and clicks. Form contents stay out of analytics.',
      pl: 'Umami mierzy odwiedziny, przybliżoną lokalizację i kliknięcia. Treść formularza nie trafia do statystyk.',
      de: 'Umami erfasst Besuche, den ungefähren Standort und Klicks. Formulareingaben bleiben privat.',
      uk: 'Umami фіксує відвідування, приблизне місцезнаходження та натискання. Вміст форми не потрапляє до статистики.'
    }
    const render = () => { note.textContent = labels[document.documentElement.lang] || labels.en }
    render()
    document.querySelector('select.language')?.addEventListener('change', render)
  }
})()
