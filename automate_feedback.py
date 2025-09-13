from selenium import webdriver
from selenium.webdriver.edge.service import Service
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time

edge_service = Service("C:\\Users\\shree\\OneDrive\\Desktop\\Feedback ERP project\\msedgedriver.exe")
driver = webdriver.Edge(service=edge_service)

driver.get("file:///C:/Users/shree/OneDrive/Desktop/Feedback%20ERP%20project/project2.html")

next_btn = driver.find_element(By.ID, "next-btn")
submit_btn = driver.find_element(By.ID, "submit-all")

def highlight(element):
    """Flash element with yellow border before clicking (for recording)"""
    driver.execute_script("arguments[0].style.border='3px solid yellow'", element)
    time.sleep(0.4)
    driver.execute_script("arguments[0].style.border=''", element)

def slowly_fill(radios, delays):
    """Fill radios with delays + highlight effect"""
    if isinstance(delays, (int, float)):
        delays = [delays] * len(radios)
    for radio, d in zip(radios, delays):
        time.sleep(d)
        driver.execute_script("arguments[0].scrollIntoView({behavior: 'smooth', block: 'center'});", radio)
        highlight(radio)
        radio.click()

WebDriverWait(driver, 5).until(EC.presence_of_all_elements_located((By.CSS_SELECTOR, ".subject.active input[type=radio]")))
radios_page1 = driver.find_elements(By.CSS_SELECTOR, ".subject.active input[type=radio][value='3']")
delays_page1 = [0.5] + [1.5] * (len(radios_page1) - 1)
slowly_fill(radios_page1, delays_page1)

time.sleep(1.2) 
highlight(next_btn)
next_btn.click()

WebDriverWait(driver, 5).until(EC.presence_of_all_elements_located((By.CSS_SELECTOR, ".subject.active input[type=radio]")))
radios_page2 = driver.find_elements(By.CSS_SELECTOR, ".subject.active input[type=radio][value='4']")
slowly_fill(radios_page2, 1.5)

time.sleep(1.2)
highlight(next_btn)
next_btn.click()

WebDriverWait(driver, 5).until(EC.presence_of_all_elements_located((By.CSS_SELECTOR, ".subject.active input[type=radio]")))
radios_page3 = driver.find_elements(By.CSS_SELECTOR, ".subject.active input[type=radio][value='5']")
slowly_fill(radios_page3, 1.5)

time.sleep(1.5)
highlight(submit_btn)
submit_btn.click()

try:
    WebDriverWait(driver, 10).until(
        EC.visibility_of_element_located((By.ID, "success-dialog"))
    )
    print("Success")
    driver.save_screenshot("C:\\Users\\shree\\OneDrive\\Desktop\\Feedback ERP project\\form_success.png")
   # print("✅ Screenshot saved in project folder.")
except Exception as e:
    print("Success dialog not found!", e)
print(" Close manually when done.")
