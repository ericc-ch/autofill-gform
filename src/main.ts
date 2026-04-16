import spawn from "nano-spawn"
import * as playwright from "playwright"

const result = await spawn("sh", ["-c", "command -v helium"])

const browser = await playwright.chromium.launch({
  headless: false,
  executablePath: result.stdout.trim(),
})
const context = await browser.newContext()

const page = await context.newPage()
await page.goto(
  "https://docs.google.com/forms/d/e/1FAIpQLSc_LUaV0n_965g4fS7qxjIO3-C_PpTSgQc0Ayo19i3jJYA4ng/formResponse",
)

await page.getByRole("button", { name: "Berikutnya" }).click()

const genderGroup = page.getByRole("radiogroup", { name: "Jenis Kelamin" })
await genderGroup.getByRole("radio", { name: "Wanita" }).click()
