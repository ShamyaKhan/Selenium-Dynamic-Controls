const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");

const URL = "https://the-internet.herokuapp.com/dynamic_controls";

describe("Dynamic Controls Tests", function () {
  this.timeout(30000);

  let driver;

  // Open a fresh browser and page before each test
  beforeEach(async function () {
    driver = await new Builder().forBrowser("chrome").build();

    await driver.get(URL);
  });

  // Close browser after each test
  afterEach(async function () {
    if (driver) {
      await driver.quit();
    }
  });

  // TEST 1: Remove the checkbox
  it("should remove the checkbox successfully", async function () {
    // Find and click Remove
    const removeButton = await driver.findElement(
      By.xpath("//button[text()='Remove']"),
    );

    await removeButton.click();

    // Wait until the success message appears
    const message = await driver.wait(
      until.elementLocated(By.id("message")),
      10000,
    );

    await driver.wait(until.elementTextContains(message, "It's gone!"), 10000);

    assert.strictEqual(await message.getText(), "It's gone!");

    // Wait until the checkbox is removed from the page
    await driver.wait(async function () {
      const checkboxes = await driver.findElements(By.css("#checkbox"));

      return checkboxes.length === 0;
    }, 10000);

    console.log("Test 1 passed: Checkbox removed successfully.");
  });

  // TEST 2: Enable the text field
  it("should enable the text field and enter a name", async function () {
    // Find the text field
    const textField = await driver.findElement(By.css("#input-example input"));

    // Verify that the field is initially disabled
    assert.strictEqual(
      await textField.isEnabled(),
      false,
      "Text field should initially be disabled",
    );

    // Find and click Enable
    const enableButton = await driver.findElement(
      By.xpath("//button[text()='Enable']"),
    );

    await enableButton.click();

    // Wait until the text field becomes enabled
    await driver.wait(until.elementIsEnabled(textField), 10000);

    // Enter your name
    const myName = "Md. Shamiul Haque Khan";

    await textField.sendKeys(myName);

    // Verify the entered name
    assert.strictEqual(await textField.getAttribute("value"), myName);

    // Verify the success message
    const message = await driver.findElement(By.id("message"));

    await driver.wait(
      until.elementTextContains(message, "It's enabled!"),
      10000,
    );

    assert.strictEqual(await message.getText(), "It's enabled!");

    console.log(
      "Test 2 passed: Text field enabled and name entered successfully.",
    );
  });
});
