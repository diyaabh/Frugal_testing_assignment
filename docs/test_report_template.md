# Test Report - Intelligent Registration System

Candidate: Diya Bhardwaj  
College: UPES  
Roll No: 500106338  

## 1. Objective

To automate and validate a client-side registration form using Selenium WebDriver, covering negative, positive, and logic-validation scenarios.

## 2. Test Environment

- Browser: Google Chrome (version XX)
- Automation Tool: Selenium WebDriver (Python)
- OS: (Windows / macOS / Linux)
- Test URL: Local `index.html` file from the registration project

## 3. Test Scenarios

### 3.1 Flow A — Negative Scenario (Missing Last Name)

- **Steps:**
  - Open the registration page
  - Fill all required fields except Last Name
  - Click on Submit
- **Expected Result:**
  - Last Name field shows an inline error
  - Field is highlighted/red
- **Actual Result:** (fill after execution)
- **Screenshot:** `error-state.png`

### 3.2 Flow B — Positive Scenario (Successful Submission)

- **Steps:**
  - Open the registration page
  - Fill all fields with valid data
  - Password and Confirm Password match
  - Accept Terms & Conditions
  - Click on Submit
- **Expected Result:**
  - Success message: "Registration Successful! Your profile has been submitted successfully."
  - Form fields are reset
- **Actual Result:** (fill after execution)
- **Screenshot:** `success-state.png`

### 3.3 Flow C — Form Logic Validation

- **Checks:**
  - Changing Country updates States dropdown
  - Changing State updates Cities dropdown
  - Wrong Confirm Password shows error
  - Submit button state matches validation rules
- **Steps & Observations:** (write 3–4 bullet points here)

## 4. Logs and Observations

- Attach console logs or Selenium output if needed.
- Note any minor UI issues or edge cases.

## 5. Conclusion

Summarize in 3–4 lines:
- Whether the form works as expected
- How automation helped in quickly validating different scenarios
- Any improvements you would suggest (e.g., stronger validations, better UX messages)
