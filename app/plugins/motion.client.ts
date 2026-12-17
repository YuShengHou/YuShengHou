export default defineNuxtPlugin((nuxtApp) => {
  let revealObserver: IntersectionObserver | null = null

  function initReveal() {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)'),
    )
    if (!elements.length) return

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      elements.forEach((el) => el.classList.add('is-visible'))
      return
    }

    revealObserver?.disconnect()
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          revealObserver?.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0 },
    )
    elements.forEach((el) => revealObserver!.observe(el))
  }

  const scheduleInit = () => {
    nextTick(() => requestAnimationFrame(initReveal))
  }

  // app:suspense:resolve covers the initial render; page:transition:finish fires
  // only after the out-in transition has swapped in the new page DOM.
  nuxtApp.hook('app:suspense:resolve', scheduleInit)
  nuxtApp.hook('page:finish', scheduleInit)
  nuxtApp.hook('page:transition:finish', scheduleInit)
})
