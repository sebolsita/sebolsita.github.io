// Only labelled actions and fixed choices are measured. Never read free text.
(() => {
  const services = new Set(['general','xr','web','games','print','design','pc-build','pc-service'])
  const languages = new Set(['en','pl','de','uk'])
  const projects = new Set(['presence-lab','starsky','project-vii'])
  const actions = new Set(['Contact opened','Form started','Email link clicked','Email copied','Enquiry copied','Email draft requested','Presentation clicked'])
  function record(name, choice) {
    const allowed = name === 'Service selected' ? services :
      name === 'Language selected' ? languages : name === 'Project selected' ? projects : null
    if (allowed ? !allowed.has(choice) : !actions.has(name)) return
    try {
      const result = allowed ? window.umami?.track(name, { choice }) : window.umami?.track(name)
      result?.catch?.(() => {})
    } catch {}
  }
  window.starSkyEvent = record
  document.addEventListener('change', e => {
    if (e.target.matches('select.language')) record('Language selected', e.target.value)
    if (e.target.id === 'enquiry-type') record('Service selected', e.target.value)
  })
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href]')
    if (!link) return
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
