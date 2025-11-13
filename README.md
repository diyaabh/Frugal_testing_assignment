# Intelligent Registration System - Frugal Testing Assignment (Section A)

This project implements a simple registration form with client-side validations and Selenium-based automation flows.

## Folder Structure

- `registration/`
  - `index.html`  - registration form UI
  - `styles.css`  - basic styling
  - `script.js`   - form validation and dynamic logic

- `automation/`
  - `test_registration.py` - Selenium WebDriver test script
  - `requirements.txt`     - Python dependencies

- `docs/`
  - `test_report_template.md` - template notes for your test report

## How to Run the Registration Form

1. Open `registration/index.html` directly in a browser  
   **OR**
2. Serve it using a simple HTTP server, for example in the `registration` folder:

   ```bash
   python -m http.server 8000
   ```

3. Then open `http://localhost:8000/index.html` in the browser.

## How to Run Selenium Tests

1. Install Python dependencies:

   ```bash
   pip install -r automation/requirements.txt
   ```

2. Make sure Chrome and ChromeDriver are installed and on your PATH.

3. Update the `HTML_PATH` in `automation/test_registration.py` if needed (it is set to open the local `index.html` file).

4. Run the script:

   ```bash
   python automation/test_registration.py
   ```

The script will execute three flows:

- **Flow A (Negative)** – missing last name, expects an error and saves `error-state.png`
- **Flow B (Positive)** – all valid data, expects a success message and saves `success-state.png`
- **Flow C (Logic Validation)** – checks country/state/city logic and password mismatch validation.

You can record a screen while running these flows to submit as part of your assignment.
