import { test, expect } from '@playwright/test'

test.describe('DPDP Act 2023 Hub & 4-Sector Masterclass', () => {
  test('navigates to /dpdp and displays 4-sector switcher', async ({ page }) => {
    await page.goto('/dpdp')

    // Verify Main Title
    const title = page.locator('h1')
    await expect(title).toContainText('DIGITAL PERSONAL DATA PROTECTION ACT, 2023')

    // Verify Sovereign Badges
    await expect(page.locator('text=GAZETTE OF INDIA · NO. 25').first()).toBeVisible()
    await expect(page.locator('text=ACT NO. 22 OF 2023').first()).toBeVisible()

    // Default Sector: Hospital
    await expect(page.locator('text=The Patient (or Parent/Guardian)').first()).toBeVisible()

    // Switch Sector to HOTEL
    await page.click('button:has-text("2. HOTEL")')
    await expect(page.locator('text=Grand Palace Hotel & Resorts').first()).toBeVisible()
    await expect(page.locator('text=The Hotel Guest / Tourist').first()).toBeVisible()
    await expect(page.locator('text=Passport & Aadhaar Copies Scanned at Reception').first()).toBeVisible()

    // Switch Sector to ENTERPRISE
    await page.click('button:has-text("3. ENTERPRISE")')
    await expect(page.locator('text=Nexus Technologies & Manufacturing').first()).toBeVisible()
    await expect(page.locator('text=Employee / Factory Worker / Job Applicant').first()).toBeVisible()
    await expect(page.locator('text=Fingerprint & Facial Biometric Attendance Logs').first()).toBeVisible()

    // Switch Sector to WEBSITE
    await page.click('button:has-text("4. WEBSITE")')
    await expect(page.locator('text=KartX Online Marketplace Ltd').first()).toBeVisible()
    await expect(page.locator('text=Online Shopper / Mobile App User').first()).toBeVisible()
    await expect(page.locator('text=Customer Shipping Address & Phone Number').first()).toBeVisible()

    // Verify 6-Stage Implementation Roadmap in Masterclass tab
    await expect(page.locator('text=6-STAGE IMPLEMENTATION & AUDIT ACTION PLAN').first()).toBeVisible()
    await expect(page.locator('text=STAGE 01').first()).toBeVisible()
    await page.click('button:has-text("STAGE 03")')
    await expect(page.locator('text=Minor Safeguards, Age Verification & Ad Ban').first()).toBeVisible()

    // Switch to Incident & Enforcement tab
    await page.click('button:has-text("2. INCIDENT & ENFORCEMENT")')
    await expect(page.locator('text=EMERGENCY BREACH ESCALATION TIMELINE').first()).toBeVisible()
    await expect(page.locator('text=THE 7-STAGE LEGAL ENFORCEMENT & ADJUDICATION PIPELINE').first()).toBeVisible()

    // Test 72-Hour Scrubber Window Selection
    await page.click('button:has-text("48:00")')
    await expect(page.locator('text=Direct Consumer Notification & Transparent Security Advisory').first()).toBeVisible()
    await expect(page.locator('text=STATUTORY DUAL NOTICE REQUIREMENTS').first()).toBeVisible()

    // Switch to Penalties & Schedule tab
    await page.click('button:has-text("3. PENALTIES & THE SCHEDULE")')
    await expect(page.locator('text=STATUTORY PENALTIES & FINANCIAL REPERCUSSIONS').first()).toBeVisible()
    await expect(page.locator('text=MAX: ₹250 CRORE PER BREACH').first()).toBeVisible()

    // Switch to Statutory Explorer tab
    await page.click('button:has-text("4. ALL 44 SECTIONS (STATUTE)")')
    await expect(page.locator('text=ALL CHAPTERS (44)').first()).toBeVisible()

    // Test Search Functionality
    const searchInput = page.locator('input[placeholder*="Search by section number"]')
    await searchInput.fill('children')
    await expect(page.locator('text=SECTION 9').first()).toBeVisible()
    await expect(page.locator('text=Processing of Personal Data of Children').first()).toBeVisible()

    // Test In-App Verbatim Statute Expansion (Scraped Data Viewer)
    await page.locator('.industrial-card:has-text("SECTION 9")').locator('button:has-text("FULL STATUTE")').click()
    await expect(page.locator('text=AUTHENTIC VERBATIM STATUTORY PROVISIONS (§9)').first()).toBeVisible()
    await expect(page.locator('button:has-text("COPY VERBATIM TEXT")').first()).toBeVisible()

    // Test 23 DPDP Rules 2025 View
    await page.click('button:has-text("23 DPDP RULES 2025")')
    await expect(page.locator('text=SHOWING 23 OF 23 RULES').first()).toBeVisible()
    await expect(page.locator('text=RULE 1').first()).toBeVisible()
    await expect(page.locator('text=RULE 6').first()).toBeVisible()

    // Test 36 FAQs View
    await page.click('button:has-text("COMPLIANCE FAQs (36)")')
    await expect(page.locator('text=SHOWING 36 OF 36 FAQs').first()).toBeVisible()
    await expect(page.locator('text=What is the Digital Personal Data Protection Act (DPDPA), 2023?').first()).toBeVisible()

    // Test Compliance Templates View (17 Statutory Documents)
    await page.click('button:has-text("COMPLIANCE TEMPLATES (17)")')
    await expect(page.locator('text=SHOWING 17 OF 17 TEMPLATES').first()).toBeVisible()
    await expect(page.locator('text=Master Data Protection Policy').first()).toBeVisible()

    // Test Category Filter
    await page.click('button:has-text("AGREEMENTS")')
    await expect(page.locator('text=SHOWING 3 OF 17 TEMPLATES').first()).toBeVisible()
    await expect(page.locator('text=Data Processing Agreement (DPA)').first()).toBeVisible()

    // Test View Full Template Modal
    await page.locator('.industrial-card:has-text("Data Processing Agreement")').locator('button:has-text("VIEW FULL TEMPLATE")').click()
    await expect(page.locator('text=READY TO FILL & CUSTOMIZE FOR YOUR ENTITY').first()).toBeVisible()
    await page.keyboard.press('Escape')

    // Switch back to Masterclass tab to test Personal Data Examples Directory
    await page.click('button:has-text("1. INTERACTIVE MASTERCLASS")')
    await expect(page.locator('text=WHAT QUALIFIES AS PERSONAL DATA UNDER THE DPDP ACT?').first()).toBeVisible()
    await expect(page.locator('text=50+ EXAMPLES CATALOG').first()).toBeVisible()

    // Test Search in Personal Data Directory
    const pdSearchInput = page.locator('input[placeholder*="Search 50+ data points"]')
    await pdSearchInput.fill('Aadhaar')
    await expect(page.locator('text=Aadhaar Number (12 Digits / Masked / VID / QR Token)').first()).toBeVisible()
    await expect(page.locator('#personal-data-directory').getByText('YES: PERSONAL DATA').first()).toBeVisible()

    // Test Personal Data Full Analysis Modal
    await page.locator('#personal-data-directory button:has-text("FULL ANALYSIS")').first().click()
    await expect(page.locator('text=WHY IT IDENTIFIES AN INDIVIDUAL:').first()).toBeVisible()
    await expect(page.locator('text=ACT NO. 22 OF 2023 · SECTION 2(t) & SECTION 3').first()).toBeVisible()
    await page.keyboard.press('Escape')

    // Test Children Category (§9)
    await pdSearchInput.fill('')
    await page.click('button:has-text("Children\'s & Minors\' Data")')
    await expect(page.locator('text=School Report Cards, Exam Marks & Academic Transcripts (<18)').first()).toBeVisible()
    await expect(page.locator('text=YES: SPECIAL CHILD REGIME').first()).toBeVisible()

    // Strictly ensure zero external links to dpdpa.com exist anywhere on page
    const externalDpdpaLinks = await page.locator('a[href*="dpdpa.com"]').count()
    expect(externalDpdpaLinks).toBe(0)
  })

  test('appbar contains DPDP ACT 2023 link that routes correctly', async ({ page }) => {
    await page.goto('/')

    // Click desktop nav link DPDP ACT 2023
    const navLink = page.locator('nav a:has-text("DPDP ACT 2023")')
    await expect(navLink).toBeVisible()
    await navLink.click()

    await expect(page).toHaveURL('/dpdp')
  })

  test('supports legacy /dpdp-act alias routing seamlessly', async ({ page }) => {
    await page.goto('/dpdp-act')
    await expect(page.locator('h1')).toContainText('DIGITAL PERSONAL DATA PROTECTION ACT, 2023')
  })

  test('has zero horizontal scrollbar across all responsive breakpoints', async ({ page }) => {
    const viewports = [
      { width: 375, height: 667 },
      { width: 768, height: 1024 },
      { width: 1280, height: 800 },
      { width: 1920, height: 1080 },
    ]

    for (const vp of viewports) {
      await page.setViewportSize(vp)
      await page.goto('/dpdp')
      await page.waitForLoadState('networkidle')

      const isScrollableX = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth
      })
      expect(isScrollableX).toBe(false)
    }
  })
})
