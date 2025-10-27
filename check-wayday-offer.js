const { chromium } = require('playwright');

// Target URL
const TARGET_URL = 'https://www.flipkart.com/vivo-t4r-5g-twilight-blue-128-gb/p/itm3a5653667cb9c?pid=MOBHE49GBV6UYFZ5&lid=LSTMOBHE49GBV6UYFZ5KZZ7IG&marketplace=FLIPKART&store=tyy%2F4io&spotlightTagId=default_BestsellerId_tyy%2F4io&srno=b_1_1&otracker=CLP_BannerX3&fm=organic&iid=df116961-ff38-42b8-9f72-4623f64949ed.MOBHE49GBV6UYFZ5.SEARCH&ppt=browse&ppn=browse&ssid=8zgkb5yw4023i0w01761573378519';

(async () => {
  console.log('Starting Flipkart Axis Bank offer check...\n');

  const browser = await chromium.launch({
    headless: false,
    slowMo: 100
  });

  const page = await browser.newPage();

  try {
    // Navigate to Flipkart product page
    console.log(`Navigating to Flipkart product page...`);
    await page.goto(TARGET_URL, {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    // Wait for the page to be in a stable state
    await page.waitForLoadState('load', { timeout: 10000 }).catch(() => {});

    // Wait a moment for any dynamic content to load
    await page.waitForTimeout(3000);

    console.log('Page loaded successfully\n');

    // Step 1: Extract the price
    console.log('🔍 Extracting product price...');

    const priceSelectors = [
      '.Nx9bqj.CxhGGd',  // Common Flipkart price class
      '[class*="price"]',
      'text=/₹/i',
      '[class*="Amount"]',
      'div._30jeq3'
    ];

    let price = null;
    let priceText = '';

    for (const selector of priceSelectors) {
      try {
        const priceElement = await page.locator(selector).first();
        if (await priceElement.count() > 0) {
          priceText = await priceElement.textContent();
          // Extract numeric value from text like "₹13,999" or "₹13999"
          const match = priceText.match(/₹\s*([\d,]+)/);
          if (match) {
            price = parseInt(match[1].replace(/,/g, ''));
            console.log(`✅ Price found: ₹${price.toLocaleString('en-IN')}`);
            break;
          }
        }
      } catch (e) {
        continue;
      }
    }

    if (!price) {
      console.log('⚠️  Could not extract price, will continue checking for offer...\n');
    } else if (price >= 20000) {
      console.log(`\n⚠️  Price is ₹${price.toLocaleString('en-IN')}, which is >= ₹20,000\n`);
    } else {
      console.log(`✅ Price is ₹${price.toLocaleString('en-IN')}, which is < ₹20,000\n`);
    }

    // Step 2: Check for Axis Bank offer
    console.log('🔍 Checking for Axis Bank 5% offer...');

    const axisBankSelectors = [
      'text=/axis bank/i',
      'text=/axis/i',
      '[class*="bank"]',
      '[class*="offer"]',
      '[class*="discount"]'
    ];

    let axisBankOfferFound = false;
    let offerElement = null;
    let offerText = '';

    // Look through all text on the page that mentions Axis Bank
    const allText = await page.locator('text=/axis/i').all();

    for (const element of allText) {
      try {
        const text = await element.textContent();
        if (text && /axis\s*bank/i.test(text) && /5%|5\s*percent/i.test(text)) {
          axisBankOfferFound = true;
          offerElement = element;
          offerText = text.trim();
          console.log(`✅ Axis Bank 5% offer found!`);
          console.log(`Offer text: "${offerText}"\n`);
          break;
        }
      } catch (e) {
        continue;
      }
    }

    if (!axisBankOfferFound) {
      // Try broader search for bank offers
      console.log('Checking for any bank offers...');
      const bankOffers = await page.locator('text=/bank/i').all();

      if (bankOffers.length > 0) {
        console.log(`\nFound ${bankOffers.length} bank-related element(s):\n`);
        for (let i = 0; i < Math.min(5, bankOffers.length); i++) {
          try {
            const text = await bankOffers[i].textContent();
            if (text) {
              console.log(`  ${i + 1}. ${text.trim().substring(0, 100)}...`);
            }
          } catch (e) {
            continue;
          }
        }
      } else {
        console.log('❌ No bank offers found on the page');
      }
    }

    // Summary
    console.log('\n' + '='.repeat(60));
    console.log('SUMMARY');
    console.log('='.repeat(60));

    if (price) {
      console.log(`💰 Price: ₹${price.toLocaleString('en-IN')}`);
      console.log(`📊 Price check: ${price < 20000 ? '✅ < ₹20,000' : '❌ >= ₹20,000'}`);
    } else {
      console.log('💰 Price: ⚠️  Could not extract');
    }

    console.log(`🏦 Axis Bank 5% Offer: ${axisBankOfferFound ? '✅ FOUND' : '❌ NOT FOUND'}`);

    if (axisBankOfferFound && price && price < 20000) {
      console.log('\n🎉 ALL CONDITIONS MET! ✅');
      console.log('   ✓ Axis Bank 5% offer available');
      console.log(`   ✓ Price (₹${price.toLocaleString('en-IN')}) is less than ₹20,000`);
    } else {
      console.log('\n⚠️  NOT ALL CONDITIONS MET');
      if (!axisBankOfferFound) console.log('   ✗ Axis Bank 5% offer not found');
      if (!price) console.log('   ✗ Could not verify price');
      else if (price >= 20000) console.log('   ✗ Price is >= ₹20,000');
    }
    console.log('='.repeat(60) + '\n');

    // Take screenshots
    await page.screenshot({
      path: '/Users/sourabh/Projects/playwright-wayfair/flipkart-fullpage.png',
      fullPage: true
    });
    console.log('📸 Full page screenshot saved: flipkart-fullpage.png');

    await page.screenshot({
      path: '/Users/sourabh/Projects/playwright-wayfair/flipkart-viewport.png',
      fullPage: false
    });
    console.log('📸 Viewport screenshot saved: flipkart-viewport.png');

    console.log('Check complete!');

  } catch (error) {
    console.error('❌ Error during execution:', error.message);

    // Take error screenshot
    try {
      await page.screenshot({
        path: '/Users/sourabh/Projects/playwright-wayfair/error-screenshot.png'
      });
      console.log('📸 Error screenshot saved');
    } catch (e) {
      // Ignore screenshot errors
    }
  } finally {
    await browser.close();
  }
})();
