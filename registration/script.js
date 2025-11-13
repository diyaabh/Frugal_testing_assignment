const form = document.getElementById('regForm');
const submitBtn = document.getElementById('submitBtn');

const countrySelect = document.getElementById('country');
const stateSelect = document.getElementById('state');
const citySelect = document.getElementById('city');

const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const passwordStrength = document.getElementById('passwordStrength');
const formMessage = document.getElementById('formMessage');

// Simple country -> state -> city data
const data = {
  India: {
    "Uttarakhand": ["Dehradun", "Haridwar"],
    "Karnataka": ["Bengaluru", "Mysuru"]
  },
  USA: {
    "California": ["San Francisco", "Los Angeles"],
    "Texas": ["Austin", "Houston"]
  }
};

countrySelect.addEventListener('change', () => {
  const country = countrySelect.value;
  stateSelect.innerHTML = '<option value="">Select State</option>';
  citySelect.innerHTML = '<option value="">Select City</option>';
  if (country && data[country]) {
    Object.keys(data[country]).forEach(state => {
      const opt = document.createElement('option');
      opt.value = state;
      opt.textContent = state;
      stateSelect.appendChild(opt);
    });
  }
  validateForm();
});

stateSelect.addEventListener('change', () => {
  const country = countrySelect.value;
  const state = stateSelect.value;
  citySelect.innerHTML = '<option value="">Select City</option>';
  if (country && state && data[country][state]) {
    data[country][state].forEach(city => {
      const opt = document.createElement('option');
      opt.value = city;
      opt.textContent = city;
      citySelect.appendChild(opt);
    });
  }
  validateForm();
});

citySelect.addEventListener('change', validateForm);

// Password strength (very simple)
passwordInput.addEventListener('input', () => {
  const val = passwordInput.value;
  let strength = 'Weak';
  if (val.length >= 8 && /[0-9]/.test(val) && /[A-Z]/.test(val)) {
    strength = 'Strong';
  } else if (val.length >= 6) {
    strength = 'Medium';
  }
  passwordStrength.textContent = 'Strength: ' + strength;
  validateForm();
});

confirmPasswordInput.addEventListener('input', validateForm);

// Basic email disposable check
function isDisposableEmail(email) {
  const blockedDomains = ['tempmail.com', '10minutemail.com'];
  const domain = email.split('@')[1] || '';
  return blockedDomains.includes(domain.trim().toLowerCase());
}

form.addEventListener('input', validateForm);

function validateForm() {
  let valid = true;

  function setError(id, msg) {
    const input = document.getElementById(id);
    const errorSpan = document.getElementById(id + 'Error');
    if (msg) {
      if (errorSpan) errorSpan.textContent = msg;
      if (input) input.classList.add('invalid');
      valid = false;
    } else {
      if (errorSpan) errorSpan.textContent = '';
      if (input) input.classList.remove('invalid');
    }
  }

  // First name
  const firstName = document.getElementById('firstName').value.trim();
  setError('firstName', firstName ? '' : 'First name is required');

  // Last name
  const lastName = document.getElementById('lastName').value.trim();
  setError('lastName', lastName ? '' : 'Last name is required');

  // Email
  const email = document.getElementById('email').value.trim();
  if (!email) {
    setError('email', 'Email is required');
  } else if (isDisposableEmail(email)) {
    setError('email', 'Disposable email is not allowed');
  } else {
    setError('email', '');
  }

  // Phone – just basic non-empty validation
  const phone = document.getElementById('phone').value.trim();
  setError('phone', phone ? '' : 'Phone is required');

  // Gender
  const genderChecked = document.querySelector('input[name="gender"]:checked');
  const genderError = document.getElementById('genderError');
  if (!genderChecked) {
    if (genderError) genderError.textContent = 'Gender is required';
    valid = false;
  } else {
    if (genderError) genderError.textContent = '';
  }

  // Country, state, city
  const country = countrySelect.value;
  const state = stateSelect.value;
  const city = citySelect.value;

  const countryError = document.getElementById('countryError');
  const stateError = document.getElementById('stateError');
  const cityError = document.getElementById('cityError');

  if (countryError) countryError.textContent = country ? '' : 'Country is required';
  if (!country) valid = false;

  if (stateError) stateError.textContent = state ? '' : 'State is required';
  if (!state) valid = false;

  if (cityError) cityError.textContent = city ? '' : 'City is required';
  if (!city) valid = false;

  // Passwords
  const pass = passwordInput.value;
  const confirm = confirmPasswordInput.value;

  const passwordError = document.getElementById('passwordError');
  const confirmPasswordError = document.getElementById('confirmPasswordError');

  if (passwordError) passwordError.textContent = pass ? '' : 'Password is required';
  if (!pass) valid = false;

  if (!confirm) {
    if (confirmPasswordError) confirmPasswordError.textContent = 'Confirm password is required';
    valid = false;
  } else if (pass !== confirm) {
    if (confirmPasswordError) confirmPasswordError.textContent = 'Passwords do not match';
    valid = false;
  } else {
    if (confirmPasswordError) confirmPasswordError.textContent = '';
  }

  // Terms
  const terms = document.getElementById('terms').checked;
  const termsError = document.getElementById('termsError');
  if (termsError) termsError.textContent = terms ? '' : 'You must accept T&C';
  if (!terms) valid = false;

  submitBtn.disabled = !valid;
  return valid;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  formMessage.className = '';
  if (validateForm()) {
    formMessage.textContent = 'Registration Successful! Your profile has been submitted successfully.';
    formMessage.classList.add('success');
    form.reset();
    passwordStrength.textContent = '';
    submitBtn.disabled = true;
  } else {
    formMessage.textContent = 'Please fix the errors in the form.';
    formMessage.classList.add('failure');
  }
});
