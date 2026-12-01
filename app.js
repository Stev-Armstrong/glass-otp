const form = document.querySelector('.card');
const inputs = [...form.querySelectorAll('input')];
const verify = form.querySelector('.verify');
const resend = form.querySelector('.resend');
const reset = form.querySelector('.reset');
const timer = form.querySelector('.timer');
const feedback = form.querySelector('.feedback');
const heading = form.querySelector('#heading');
const description = form.querySelector('#description');
const demoCode = '5656';
let resendAt = Date.now() + 40000;

function distribute(rawValue, index) {
  const digits = rawValue.replace(/[^0-9]/g, '');
  if (!digits) {
    inputs[index].value = '';
    return;
  }
  const start = digits.length === inputs.length ? 0 : index;
  const accepted = digits.slice(0, inputs.length - start);
  [...accepted].forEach((digit, offset) => {
    inputs[start + offset].value = digit;
  });
  inputs[Math.min(start + accepted.length, inputs.length - 1)].focus();
  feedback.textContent = '';
}

inputs.forEach((input, index) => {
  input.addEventListener('focus', () => input.select());
  input.addEventListener('input', () => distribute(input.value, index));
  input.addEventListener('paste', event => {
    event.preventDefault();
    const value = event.clipboardData.getData('text');
    if (/[0-9]/.test(value)) distribute(value, index);
  });
  input.addEventListener('keydown', event => {
    if (event.key === 'Backspace' && !input.value && index > 0) {
      event.preventDefault();
      inputs[index - 1].value = '';
      inputs[index - 1].focus();
    }
  });
});

function updateCountdown() {
  const remaining = Math.max(0, Math.ceil((resendAt - Date.now()) / 1000));
  const ready = form.dataset.state === 'entry';
  timer.hidden = remaining === 0 || !ready;
  resend.hidden = remaining > 0 || !ready;
  timer.textContent = 'Resend available in 00:' + String(remaining).padStart(2, '0');
}

function showEntry() {
  form.dataset.state = 'entry';
  heading.innerHTML = 'Verify <em>OTP</em>';
  description.innerHTML = 'Enter the four-digit demo code <strong>5656</strong>.';
  verify.innerHTML = 'Verify &amp; Proceed <span aria-hidden="true">→</span>';
  verify.disabled = false;
  reset.hidden = true;
  for (const input of inputs) input.disabled = false;
  updateCountdown();
}

form.addEventListener('submit', event => {
  event.preventDefault();
  if (form.dataset.state !== 'entry') return;
  const code = inputs.map(input => input.value).join('');
  if (code.length !== inputs.length) {
    feedback.textContent = 'Enter all four digits.';
    inputs.find(input => !input.value).focus();
    return;
  }
  form.dataset.state = 'checking';
  feedback.textContent = '';
  verify.textContent = 'Verifying code…';
  verify.disabled = true;
  for (const input of inputs) input.disabled = true;
  updateCountdown();
  window.setTimeout(() => {
    if (code !== demoCode) {
      showEntry();
      feedback.textContent = 'That code didn’t match. Try 5656.';
      inputs[0].focus();
      return;
    }
    form.dataset.state = 'success';
    heading.innerHTML = 'Verified <em>Successfully</em>';
    description.textContent = 'Your demo code was accepted.';
    verify.textContent = '✓ Verified & Secured';
    feedback.textContent = 'Verification complete.';
    reset.hidden = false;
    reset.focus();
  }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 200 : 1900);
});

function restart(message) {
  for (const input of inputs) input.value = '';
  resendAt = Date.now() + 40000;
  showEntry();
  feedback.textContent = message;
  inputs[0].focus();
}

resend.addEventListener('click', () => restart('Demo code is 5656.'));
reset.addEventListener('click', () => restart(''));
updateCountdown();
window.setInterval(updateCountdown, 250);
