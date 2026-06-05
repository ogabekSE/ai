document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const toggle = document.querySelector(".toggle-pass");
  const year = document.getElementById("year");

  year.textContent = new Date().getFullYear();

  toggle.addEventListener("click", () => {
    const shown = toggle.getAttribute("aria-pressed") === "true";
    toggle.setAttribute("aria-pressed", String(!shown));
    if (shown) {
      password.type = "password";
      toggle.textContent = "Show";
    } else {
      password.type = "text";
      toggle.textContent = "Hide";
    }
  });

  function setError(input, msg) {
    const el = input.closest(".field").querySelector(".error");
    el.textContent = msg || "";
  }

  function validate() {
    let ok = true;
    // simple email check
    if (!email.value || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)) {
      setError(email, "Please enter a valid email");
      ok = false;
    } else setError(email, "");

    if (!password.value || password.value.length < 8) {
      setError(password, "Password must be at least 8 characters");
      ok = false;
    } else setError(password, "");

    return ok;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate()) return;
    const submit = form.querySelector('button[type="submit"]');
    submit.disabled = true;
    submit.textContent = "Signing in...";
    // Simulate request
    setTimeout(() => {
      submit.disabled = false;
      submit.textContent = "Sign in";
      alert("Signed in (demo)");
      form.reset();
    }, 900);
  });
});
