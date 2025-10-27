# Flipkart Offer Checker

Playwright automation script to check product offers on Flipkart, specifically designed to verify Axis Bank offers and price conditions.

## Overview

This script automates the process of checking Flipkart product pages for:
- Product price verification (checks if price is under a threshold)
- Bank offer availability (currently checks for Axis Bank 5% offers)
- Automatic screenshot capture for verification

## Features

- Automated browser navigation to Flipkart product pages
- Price extraction and validation
- Bank offer detection (Axis Bank 5% cashback)
- Visual verification with screenshots
- Detailed console output with summary

## Prerequisites

- Node.js installed
- Playwright installed in the skill directory
- Claude Code Playwright Skill

## Usage

Run the script using the Playwright skill executor:

```bash
cd /Users/sourabh/.claude/plugins/marketplaces/playwright-skill/skills/playwright-skill
node run.js /Users/sourabh/Projects/playwright-wayfair/check-wayday-offer.js
```

## Script Configuration

The script is configured via the `TARGET_URL` constant at the top of the file:

```javascript
const TARGET_URL = 'https://www.flipkart.com/product-url-here';
```

Simply update this URL to check different products.

## Output

The script provides:

1. **Console Output**: Detailed step-by-step information including:
   - Product price
   - Price validation (< ₹20,000)
   - Bank offer availability
   - Summary with pass/fail status

2. **Screenshots** (saved to project directory):
   - `flipkart-fullpage.png` - Full page screenshot
   - `flipkart-viewport.png` - Viewport screenshot

## Current Configuration

Currently checking: **Vivo T4R 5G (Twilight Blue, 128 GB)**

Conditions being verified:
- Price should be < ₹20,000
- Axis Bank 5% offer should be available

## Example Output

```
============================================================
SUMMARY
============================================================
💰 Price: ₹19,499
📊 Price check: ✅ < ₹20,000
🏦 Axis Bank 5% Offer: ✅ FOUND

🎉 ALL CONDITIONS MET! ✅
   ✓ Axis Bank 5% offer available
   ✓ Price (₹19,499) is less than ₹20,000
============================================================
```

## Customization

To check different conditions:

1. **Change the price threshold**: Modify the comparison in line 68-70
2. **Check different bank offers**: Update the search pattern in lines 94-95
3. **Add new conditions**: Extend the logic in the main try block

## Notes

- The script runs with `headless: false` by default, so you can see the browser automation in action
- Screenshots are automatically saved to the project directory
- Screenshots are gitignored to keep the repository clean
