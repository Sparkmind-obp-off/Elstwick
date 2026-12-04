/* ELSTWICK GROUP — progressive enhancement. The site works fully without this file. */
(function () {
  'use strict'
  var root = document.documentElement
  root.classList.add('js')

  document.addEventListener('DOMContentLoaded', function () {
    // Footer year
    var y = String(new Date().getFullYear())
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = y
    })

    initNav()
    initReveal()
    initForm()
  })

  /* ---------------- Mobile navigation ---------------- */
  function initNav() {
    var toggle = document.getElementById('nav-toggle')
    var nav = document.getElementById('primary-nav')
    if (!toggle || !nav) return
    var mq = window.matchMedia('(max-width: 860px)')

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false')
      nav.classList.toggle('is-open', open)
      var label = toggle.querySelector('.nav-toggle-label')
      if (label) label.textContent = open ? 'Close' : 'Menu'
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

  /* ---------------- Subtle reveal (respects reduced motion via CSS) ---------------- */
  function initReveal() {
    if (!('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    var targets = document.querySelectorAll(
      '.pillar, .principle, .audience-card, .stage-chip, .lifecycle-stage, .criteria-card, .status-card'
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
      var r = el.getBoundingClientRect()
      if (r.top < window.innerHeight) return // already on screen: leave visible
      el.setAttribute('data-reveal', '')
      io.observe(el)
    })
  }

  /* ---------------- Inquiry form ---------------- */
  var MESSAGES = {
    category: 'Please choose an inquiry type.',
    nameMissing: 'Please enter your name.',
    nameShort: 'Your name looks too short.',
    emailMissing: 'Please enter your email address.',
    emailInvalid: 'Please enter a valid email address, for example name@company.com.',
    messageMissing: 'Please describe your inquiry.',
    messageShort: 'Please add a little more detail (at least 20 characters).',
    consent: 'Please confirm that we may use these details to respond to your inquiry.'
  }
  var EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,63}$/

  function initForm() {
    var form = document.getElementById('inquiry-form')
    if (!form || form.getAttribute('data-enhance') !== 'true') return

    var status = document.getElementById('form-status')
    var statusTitle = document.getElementById('form-status-title')
    var statusBody = document.getElementById('form-status-body')
    var submit = document.getElementById('inquiry-submit')
    var message = form.elements.namedItem('message')
    var counter = document.getElementById('message-count')

    if (message && counter) {
      var max = counter.getAttribute('data-max')
      var update = function () {
        counter.textContent = message.value.length + ' / ' + max
      }
      message.addEventListener('input', update)
      update()
    }

    // Validate a field when the user leaves it (only once they've interacted).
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
    var consent = form.elements.namedItem('consent')
    if (consent)
      consent.addEventListener('change', function () {
        if (consent.checked) showError('consent', '')
      })

    function value(n) {
      var el = form.elements.namedItem(n)
      if (!el) return ''
      if (el instanceof RadioNodeList) return el.value
      return (el.value || '').trim()
    }

    function check(n) {
      var v = value(n)
      switch (n) {
        case 'category':
          return v ? '' : MESSAGES.category
        case 'name':
          return !v ? MESSAGES.nameMissing : v.length < 2 ? MESSAGES.nameShort : ''
        case 'email':
          return !v ? MESSAGES.emailMissing : EMAIL_RE.test(v) ? '' : MESSAGES.emailInvalid
        case 'message':
          return !v ? MESSAGES.messageMissing : v.length < 20 ? MESSAGES.messageShort : ''
        case 'consent':
          return consent && consent.checked ? '' : MESSAGES.consent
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

    function showStatus(title, body) {
      if (!status) return
      statusTitle.textContent = title
      statusBody.textContent = body
      status.hidden = false
      status.focus()
    }

    function setBusy(busy) {
      submit.disabled = busy
      submit.setAttribute('aria-disabled', busy ? 'true' : 'false')
      var label = submit.querySelector('.button-label')
      if (label) label.textContent = busy ? 'Sending…' : 'Submit inquiry'
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault()
      var fields = ['category', 'name', 'email', 'message', 'consent']
      var errors = fields
        .map(function (n) {
          var msg = check(n)
          showError(n, msg)
          return msg ? n : null
        })
        .filter(Boolean)

      if (errors.length) {
        showStatus(
          'Please correct ' + errors.length + (errors.length === 1 ? ' field' : ' fields') + ' below.',
          'Each issue is described next to the relevant field.'
        )
        return
      }

      var data = {}
      new FormData(form).forEach(function (v, k) {
        data[k] = typeof v === 'string' ? v : ''
      })
      data.consent = consent && consent.checked ? 'yes' : ''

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
              return { ok: false, message: 'Unexpected response from the server.' }
            })
            .then(function (json) {
              return { status: res.status, json: json }
            })
        })
        .then(function (r) {
          if (r.json && r.json.ok) {
            renderSuccess(r.json.reference)
            return
          }
          var errs = (r.json && r.json.errors) || {}
          var keys = Object.keys(errs)
          keys.forEach(function (k) {
            showError(k, errs[k])
          })
          if (keys.length) {
            showStatus(
              'Please correct ' + keys.length + (keys.length === 1 ? ' field' : ' fields') + ' below.',
              'Each issue is described next to the relevant field.'
            )
          } else {
            showStatus('Your inquiry could not be sent.', (r.json && r.json.message) || 'Please try again later.')
          }
          if (window.turnstile && typeof window.turnstile.reset === 'function') window.turnstile.reset()
        })
        .catch(function () {
          showStatus(
            'Your inquiry could not be sent.',
            'We could not reach the server. Please check your connection and try again. Your message has not been lost — it is still in the form.'
          )
        })
        .then(function () {
          setBusy(false)
        })
    })

    function renderSuccess(reference) {
      var box = document.createElement('div')
      box.className = 'form-status form-status-success'
      box.setAttribute('role', 'status')
      box.setAttribute('tabindex', '-1')
      box.id = 'form-status'

      var h = document.createElement('h2')
      h.className = 'form-status-title'
      h.textContent = 'Thank you — your inquiry has been received.'
      var p = document.createElement('p')
      p.appendChild(document.createTextNode('Your reference number is '))
      var ref = document.createElement('strong')
      ref.className = 'reference'
      ref.textContent = reference
      p.appendChild(ref)
      p.appendChild(
        document.createTextNode(
          '. Please keep it for your records. Our team reviews every inquiry; if your inquiry is relevant, we will reply using the email address you provided.'
        )
      )
      var a = document.createElement('a')
      a.className = 'button button-ghost'
      a.href = '/'
      a.textContent = 'Return to the homepage'
      box.appendChild(h)
      box.appendChild(p)
      box.appendChild(a)
      form.replaceWith(box)
      box.focus()
      box.scrollIntoView({ block: 'start' })
    }
  }
})()
