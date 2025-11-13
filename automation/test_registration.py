from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import Select
import time
import os

# NOTE:
# Update HTML_PATH to the actual absolute path of registration/index.html on your machine.
HTML_PATH = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'registration', 'index.html'))
URL = 'file://' + HTML_PATH

def open_page(driver):
    driver.get(URL)
    print('URL:', driver.current_url)
    print('Title:', driver.title)

def fill_basic(driver, valid_last_name=True, valid_confirm=True, valid_terms=True):
    driver.find_element(By.ID, 'firstName').send_keys('Diya')
    if valid_last_name:
        driver.find_element(By.ID, 'lastName').send_keys('Bhardwaj')
    driver.find_element(By.ID, 'email').send_keys('diya@example.com')
    driver.find_element(By.ID, 'phone').send_keys('9876543210')

    driver.find_element(By.CSS_SELECTOR, "input[name='gender'][value='Female']").click()

    Select(driver.find_element(By.ID, 'country')).select_by_visible_text('India')
    time.sleep(0.5)
    Select(driver.find_element(By.ID, 'state')).select_by_visible_text('Uttarakhand')
    time.sleep(0.5)
    Select(driver.find_element(By.ID, 'city')).select_by_visible_text('Dehradun')

    pwd = 'Abc12345'
    driver.find_element(By.ID, 'password').send_keys(pwd)
    if valid_confirm:
        driver.find_element(By.ID, 'confirmPassword').send_keys(pwd)
    else:
        driver.find_element(By.ID, 'confirmPassword').send_keys('WrongPass123')

    terms = driver.find_element(By.ID, 'terms')
    if valid_terms and not terms.is_selected():
        terms.click()

def flow_negative_missing_last_name(driver):
    print('\n=== Flow A: Negative - Missing Last Name ===')
    open_page(driver)
    fill_basic(driver, valid_last_name=False)
    driver.find_element(By.ID, 'submitBtn').click()
    time.sleep(1)
    error = driver.find_element(By.ID, 'lastNameError').text
    print('Last Name Error:', error)
    driver.save_screenshot('error-state.png')

def flow_positive(driver):
    print('\n=== Flow B: Positive - Successful submission ===')
    open_page(driver)
    fill_basic(driver)
    driver.find_element(By.ID, 'submitBtn').click()
    time.sleep(1)
    msg = driver.find_element(By.ID, 'formMessage').text
    print('Form Message:', msg)
    driver.save_screenshot('success-state.png')

def flow_logic_validation(driver):
    print('\n=== Flow C: Logic Validation ===')
    open_page(driver)

    # Country -> State -> City dynamic change
    Select(driver.find_element(By.ID, 'country')).select_by_visible_text('USA')
    time.sleep(0.5)
    Select(driver.find_element(By.ID, 'state')).select_by_visible_text('California')
    time.sleep(0.5)
    Select(driver.find_element(By.ID, 'city')).select_by_visible_text('San Francisco')

    # Fill rest with wrong confirm password to trigger error
    driver.find_element(By.ID, 'firstName').send_keys('Diya')
    driver.find_element(By.ID, 'lastName').send_keys('B')
    driver.find_element(By.ID, 'email').send_keys('diya@example.com')
    driver.find_element(By.ID, 'phone').send_keys('9999999999')
    driver.find_element(By.CSS_SELECTOR, "input[name='gender'][value='Female']").click()

    pwd = 'Abc12345'
    driver.find_element(By.ID, 'password').send_keys(pwd)
    driver.find_element(By.ID, 'confirmPassword').send_keys('WrongPass')
    driver.find_element(By.ID, 'terms').click()

    # Try to submit (button may be disabled if validation fails)
    submit_btn = driver.find_element(By.ID, 'submitBtn')
    print('Submit button enabled before click?', submit_btn.is_enabled())
    submit_btn.click()
    time.sleep(1)
    confirm_error = driver.find_element(By.ID, 'confirmPasswordError').text
    print('Confirm Password Error:', confirm_error)

if __name__ == '__main__':
    driver = webdriver.Chrome()
    driver.maximize_window()
    try:
        flow_negative_missing_last_name(driver)
        flow_positive(driver)
        flow_logic_validation(driver)
    finally:
        driver.quit()
