// RSVPForm.js — RSVP section with form validation + API call to Express backend
import React, { useState } from 'react';

// ── Helper ─────────────────────────────────
function isValidEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

// ── Initial form state ──────────────────────
const INITIAL_FORM = {
  firstName: '',
  lastName:  '',
  email:     '',
  phone:     '',
  visitors:  '',
  visitDay:  '',
};

// ── Initial error state ─────────────────────
const INITIAL_ERRORS = {
  firstName: '',
  email:     '',
};

function RSVPForm() {
  // Form field values
  const [form, setForm] = useState(INITIAL_FORM);

  // Inline field errors
  const [errors, setErrors] = useState(INITIAL_ERRORS);

  // UI state
  const [loading,  setLoading]  = useState(false);  // button loading spinner
  const [success,  setSuccess]  = useState(false);  // show success block
  const [apiError, setApiError] = useState('');     // top-level API error message

  // ── Handle any input/select change ─────────
  function handleChange(e) {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));

    // Clear the relevant inline error as soon as user fixes it
    if (id === 'firstName' && value.trim()) {
      setErrors((prev) => ({ ...prev, firstName: '' }));
    }
    if (id === 'email' && isValidEmail(value.trim())) {
      setErrors((prev) => ({ ...prev, email: '' }));
    }
  }

  // ── Client-side validation ──────────────────
  function validate() {
    const newErrors = { firstName: '', email: '' };
    let valid = true;

    if (!form.firstName.trim()) {
      newErrors.firstName = 'Please enter your first name';
      valid = false;
    }
    if (!isValidEmail(form.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  }

  // ── Form submit ─────────────────────────────
  async function handleSubmit() {
    // 1. Validate
    if (!validate()) return;

    // 2. Start loading
    setLoading(true);
    setApiError('');

    try {
      // 3. POST to Express API
      //    "/api/rsvp" is proxied to http://localhost:5000 via package.json "proxy"
      const response = await fetch('/api/rsvp', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({
          firstName: form.firstName.trim(),
          lastName:  form.lastName.trim(),
          email:     form.email.trim(),
          phone:     form.phone.trim(),
          visitors:  form.visitors || null,
          visitDay:  form.visitDay || null,
        }),
      });

      const data = await response.json();

      if (!response.ok ) {
        // Server returned a validation or DB error
        throw new Error(data.message || 'Something went wrong. Please try again.');
      }

      // 4. Success!
      setSuccess(true);

    } catch (err) {
      // Network error or error thrown above
      setApiError(err.message || 'Unable to connect. Please check your connection.');
    } finally {
      setLoading(false);
    }
  }

  // ── Render ──────────────────────────────────
  return (
    <section className="rsvp">
      <p className="section-eyebrow">Reserve Your Place</p>
      <h2 className="section-title">RSVP &amp; <em>Register</em></h2>

      {/* ── Form (hidden after success) ── */}
      {!success && (
        <div className="rsvp-form">

          {/* API-level error banner */}
          {apiError && (
            <div className="api-error">⚠ {apiError}</div>
          )}

          {/* Name row */}
          <div className="rsvp-row">
            {/* First name */}
            <div className="rsvp-field">
              <input
                className={`rsvp-input${errors.firstName ? ' has-error' : ''}`}
                type="text"
                id="firstName"
                placeholder="First Name"
                autoComplete="given-name"
                value={form.firstName}
                onChange={handleChange}
              />
              {errors.firstName && (
                <span className="field-error visible">{errors.firstName}</span>
              )}
            </div>

            {/* Last name (optional) */}
            <div className="rsvp-field">
              <input
                className="rsvp-input"
                type="text"
                id="lastName"
                placeholder="Last Name"
                autoComplete="family-name"
                value={form.lastName}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Email */}
          <div className="rsvp-field rsvp-field--full">
            <input
              className={`rsvp-input${errors.email ? ' has-error' : ''}`}
              type="email"
              id="email"
              placeholder="Email Address"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && (
              <span className="field-error visible">{errors.email}</span>
            )}
          </div>

          {/* Phone (optional) */}
          <input
            className="rsvp-input"
            type="tel"
            id="phone"
            placeholder="Phone Number (optional)"
            autoComplete="tel"
            value={form.phone}
            onChange={handleChange}
          />

          {/* Number of visitors */}
          <div className="rsvp-select-wrap">
            <select
              className="rsvp-select"
              id="visitors"
              value={form.visitors}
              onChange={handleChange}
            >
              <option value="" disabled>Number of Visitors</option>
              <option value="1">1 person</option>
              <option value="2">2 people</option>
              <option value="3">3 people</option>
              <option value="4">4 – 6 people</option>
              <option value="5">7 or more</option>
            </select>
            <span className="select-arrow">&#9662;</span>
          </div>

          {/* Preferred visit day */}
          <div className="rsvp-select-wrap">
            <select
              className="rsvp-select"
              id="visitDay"
              value={form.visitDay}
              onChange={handleChange}
            >
              <option value="" disabled>Preferred Visit Day</option>
              <option>10 May (Opening Day)</option>
              <option>11 May</option>
              <option>12 May</option>
              <option>13 May (Symposium)</option>
              <option>14 May</option>
              <option>15 May</option>
              <option>16 May(Closing Day)</option>
              <option>Multiple Days</option>
            </select>
            <span className="select-arrow">&#9662;</span>
          </div>

          {/* Submit button — shows loading state while waiting for API */}
          <button
            className="btn-rsvp"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? 'Registering…' : 'Confirm Attendance'}
          </button>
        </div>
      )}

      {/* ── Success block (shown after API responds OK) ── */}
      {success && (
        <div className="success-block visible">
          <div className="success-flower">🌸</div>
          <p className="success-title">You're on the list!</p>
          <p className="success-sub">
            Thank you — we look forward to welcoming you<br />
            to the Auroville Botanical Garden.
          </p>
        </div>
      )}
    </section>
  );
}

export default RSVPForm;
