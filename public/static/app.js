/* ELSTWICK GROUP — progressive enhancement. The site works fully without this file. */
(function () {
  'use strict'
  var root = document.documentElement
  root.classList.add('js')
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  /* ---------------- Turnstile (explicit render, responsive size) ---------------- */
  var tsLoaded = false
  var domReady = false
  function renderTurnstile() {
    if (!tsLoaded || !domReady || !window.turnstile) return
    var box = document.querySelector('.cf-turnstile')
    if (!box || box.getAttribute('data-rendered') === 'true') return
    box.setAttribute('data-rendered', 'true')
    // Normal widget needs 300px; fall back to compact on narrow screens.
    var size = box.parentElement && box.parentElement.clientWidth < 300 ? 'compact' : 'normal'
    window.turnstile.render(box, {
      sitekey: box.getAttribute('data-sitekey'),
      theme: 'light',
      language: box.getAttribute('data-language') || 'auto',
      size: size,
      'refresh-expired': 'auto'
    })
  }
  window.elstwickTurnstileReady = function () {
    tsLoaded = true
    renderTurnstile()
  }
  if (window.turnstile) tsLoaded = true

  document.addEventListener('DOMContentLoaded', function () {
    var y = String(new Date().getFullYear())
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = y
    })
    initHeader()
    initNav()
    initReveal()
    initLifecycleRail()
    initForm()
    domReady = true
    renderTurnstile()
  })

  /* ---------------- Scroll-aware header ---------------- */
  function initHeader() {
    var header = document.getElementById('site-header')
    if (!header) return
    var ticking = false
    function update() {
      header.classList.toggle('is-scrolled', window.scrollY > 8)
      ticking = false
    }
    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          ticking = true
          window.requestAnimationFrame(update)
        }
      },
      { passive: true }
    )
    update()
  }

  /* ---------------- Mobile navigation ---------------- */
  function initNav() {
    var toggle = document.getElementById('nav-toggle')
    var nav = document.getElementById('primary-nav')
    if (!toggle || !nav) return
    var mq = window.matchMedia('(max-width: 860px)')
    var label = toggle.querySelector('.nav-toggle-label')
    var openLabel = toggle.getAttribute('data-label-open') || 'Menu'
    var closeLabel = toggle.getAttribute('data-label-close') || 'Close'

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false')
      nav.classList.toggle('is-open', open)
      if (label) label.textContent = open ? closeLabel : openLabel
    }
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') !== 'true'
      setOpen(open)
      if (open) {
        var first = nav.querySelector('a')
        if (first) first.focus()
      }
    })
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false)
        toggle.focus()
      }
    })
    document.addEventListener('click', function (e) {
      if (toggle.getAttribute('aria-expanded') !== 'true') return
      if (!nav.contains(e.target) && !toggle.contains(e.target)) setOpen(false)
    })
    nav.addEventListener('focusout', function (e) {
      if (!mq.matches) return
      if (e.relatedTarget && !nav.contains(e.relatedTarget) && e.relatedTarget !== toggle) setOpen(false)
    })
    mq.addEventListener('change', function () {
      setOpen(false)
    })
  }

  /* ---------------- Subtle reveal ---------------- */
  function initReveal() {
    if (!('IntersectionObserver' in window) || reduceMotion) return
    var targets = document.querySelectorAll(
      '.pillar, .principle, .audience-card, .stage-chip, .lifecycle-stage, .criteria-card, .status-card, .mission-list li'
    )
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px' }
    )
    targets.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) return
      el.setAttribute('data-reveal', '')
      io.observe(el)
    })
  }

  /* ---------------- Lifecycle rail: highlight current stage ---------------- */
  function initLifecycleRail() {
    var links = document.querySelectorAll('[data-stage-link]')
    if (!links.length || !('IntersectionObserver' in window)) return
    var map = {}
    links.forEach(function (a) {
      map[a.getAttribute('data-stage-link')] = a
    })
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return
          var id = entry.target.getAttribute('data-stage')
          links.forEach(function (a) {
            a.classList.remove('is-active')
            a.removeAttribute('aria-current')
          })
          if (map[id]) {
            map[id].classList.add('is-active')
            map[id].setAttribute('aria-current', 'step')
          }
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    document.querySelectorAll('[data-stage]').forEach(function (el) {
      io.observe(el)
    })
  }

  /* ---------------- Inquiry form ---------------- */
  var EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,63}$/

  function initForm() {
    var form = document.getElementById('inquiry-form')
    if (!form || form.getAttribute('data-enhance') !== 'true') return
    var M = {}
    try {
      M = JSON.parse(document.getElementById('i18n-contact').getAttribute('data-json') || '{}')
    } catch (e) {
      return // fall back to native server-rendered form submission
    }
    var lang = form.getAttribute('data-lang') || 'id'
    var status = document.getElementById('form-status')
    var statusTitle = document.getElementById('form-status-title')
    var statusBody = document.getElementById('form-status-body')
    var submit = document.getElementById('inquiry-submit')
    var message = form.elements.namedItem('message')
    var counter = document.getElementById('message-count')
    var consent = form.elements.namedItem('consent')
    var inFlight = false

    if (message && counter) {
      var max = counter.getAttribute('data-max')
      var update = function () {
        counter.textContent = message.value.length + ' / ' + max
      }
      message.addEventListener('input', update)
      update()
    }

    ;['name', 'email', 'message'].forEach(function (n) {
      var el = form.elements.namedItem(n)
      if (!el) return
      el.addEventListener('blur', function () {
        if (el.value.trim() !== '' || el.getAttribute('aria-invalid') === 'true') showError(n, check(n))
      })
      el.addEventListener('input', function () {
        if (el.getAttribute('aria-invalid') === 'true' && !check(n)) showError(n, '')
      })
    })
    form.querySelectorAll('input[name="category"]').forEach(function (r) {
      r.addEventListener('change', function () {
        showError('category', '')
      })
    })
    if (consent)
      consent.addEventListener('change', function () {
        if (consent.checked) showError('consent', '')
      })

    function value(n) {
      var el = form.elements.namedItem(n)
      if (!el) return ''
      if (typeof RadioNodeList !== 'undefined' && el instanceof RadioNodeList) return el.value
      return (el.value || '').trim()
    }

    function check(n) {
      var v = value(n)
      switch (n) {
        case 'category':
          return v ? '' : M.category
        case 'name':
          return !v ? M.nameMissing : v.length < 2 ? M.nameShort : ''
        case 'email':
          return !v ? M.emailMissing : EMAIL_RE.test(v) ? '' : M.emailInvalid
        case 'message':
          return !v ? M.messageMissing : v.length < 20 ? M.messageShort : ''
        case 'consent':
          return consent && consent.checked ? '' : M.consent
      }
      return ''
    }

    function showError(n, msg) {
      var err = document.getElementById(n + '-error')
      if (err) {
        err.textContent = msg || ''
        err.hidden = !msg
      }
      var targets = n === 'category' ? form.querySelectorAll('input[name="category"]') : [form.elements.namedItem(n)]
      Array.prototype.forEach.call(targets, function (el) {
        if (!el) return
        if (msg) el.setAttribute('aria-invalid', 'true')
        else el.removeAttribute('aria-invalid')
      })
    }

    function correctText(n) {
      return n === 1 ? M.correctOne : String(M.correctMany).replace('{n}', String(n))
    }

    function showStatus(title, body) {
      if (!status) return
      statusTitle.textContent = title
      statusBody.textContent = body
      status.hidden = false
      status.focus()
    }

    function setBusy(busy) {
      inFlight = busy
      submit.disabled = busy
      submit.classList.toggle('is-busy', busy)
      submit.setAttribute('aria-busy', busy ? 'true' : 'false')
      var l = submit.querySelector('.button-label')
      if (l) l.textContent = busy ? M.sending : M.submit
    }

    function resetTurnstile() {
      if (window.turnstile && typeof window.turnstile.reset === 'function') {
        try {
          window.turnstile.reset()
        } catch (e) {}
      }
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault()
      if (inFlight) return // duplicate-click protection
      var fields = ['category', 'name', 'email', 'message', 'consent']
      var errors = fields
        .map(function (n) {
          var msg = check(n)
          showError(n, msg)
          return msg ? n : null
        })
        .filter(Boolean)

      if (errors.length) {
        showStatus(correctText(errors.length), M.fieldsHint)
        return
      }

      var data = {}
      new FormData(form).forEach(function (v, k) {
        data[k] = typeof v === 'string' ? v : ''
      })
      data.consent = consent && consent.checked ? 'yes' : ''
      data.lang = lang

      var tsWidget = form.querySelector('.cf-turnstile')
      if (tsWidget && !data['cf-turnstile-response']) {
        showStatus(M.couldNotSend, M.turnstile)
        return
      }

      setBusy(true)
      if (status) status.hidden = true

      fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
        credentials: 'same-origin'
      })
        .then(function (res) {
          return res
            .json()
            .catch(function () {
              return { ok: false, message: M.couldNotSend }
            })
            .then(function (json) {
              return { status: res.status, json: json }
            })
        })
        .then(function (r) {
          if (r.json && r.json.ok) {
            renderSuccess(r.json.reference, !!r.json.duplicate)
            return
          }
          var errs = (r.json && r.json.errors) || {}
          var keys = Object.keys(errs)
          keys.forEach(function (k) {
            showError(k, errs[k])
          })
          if (keys.length) showStatus(correctText(keys.length), M.fieldsHint)
          else showStatus(M.couldNotSend, (r.json && r.json.message) || M.couldNotSend)
          resetTurnstile()
          setBusy(false)
        })
        .catch(function () {
          showStatus(M.couldNotSend, M.network)
          setBusy(false)
        })
    })

    function el(tag, cls, text) {
      var n = document.createElement(tag)
      if (cls) n.className = cls
      if (text) n.textContent = text
      return n
    }

    function renderSuccess(reference, duplicate) {
      var box = el('div', 'form-status form-status-success')
      box.setAttribute('role', 'status')
      box.setAttribute('tabindex', '-1')
      box.id = 'form-status'
      var icon = el('span', 'form-status-icon', '✓')
      icon.setAttribute('aria-hidden', 'true')
      box.appendChild(icon)
      box.appendChild(el('h2', 'form-status-title', M.successTitle))
      var p = el('p')
      p.appendChild(document.createTextNode(M.successPre))
      p.appendChild(el('strong', 'reference', reference))
      p.appendChild(document.createTextNode(M.successPost))
      box.appendChild(p)
      if (duplicate) box.appendChild(el('p', 'fine-print', M.duplicate))
      var a = el('a', 'button button-ghost', M.returnHome)
      a.href = M.homeHref || '/'
      box.appendChild(a)
      form.replaceWith(box)
      box.focus()
      box.scrollIntoView({ block: 'start', behavior: reduceMotion ? 'auto' : 'smooth' })
    }
  }
})()
