import axios from 'axios';
import * as cheerio from 'cheerio';

export const scrapeJobFromUrl = async (url) => {
  try {
    const { data } = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
      },
      timeout: 15000,
      maxRedirects: 5,
    });

    const $ = cheerio.load(data);

    // Remove script and style elements
    $('script, style, nav, footer, header').remove();

    // Try multiple selectors for different job sites
    const title = extractFirst($, [
      'h1',
      '[class*="job-title"]',
      '[class*="jobTitle"]',
      '[data-testid="jobTitle"]',
      '.job-title',
      '.posting-headline h2',
    ]);

    const company = extractFirst($, [
      '[class*="company-name"]',
      '[class*="companyName"]',
      '[class*="company"]',
      '[data-testid="company"]',
      '.company-name',
      '.employer-name',
    ]);

    const location = extractFirst($, [
      '[class*="location"]',
      '[class*="job-location"]',
      '[data-testid="location"]',
      '.location',
      '.job-location',
    ]);

    const description = extractFirst($, [
      '[class*="description"]',
      '[class*="job-description"]',
      '[class*="jobDescription"]',
      '.job-description',
      '.description',
      '#job-description',
      'article',
      '.posting-page',
    ], true);

    // Try to detect job type
    const fullText = $('body').text().toLowerCase();
    let jobType = 'Onsite';
    if (fullText.includes('remote')) jobType = 'Remote';
    else if (fullText.includes('hybrid')) jobType = 'Hybrid';

    // Try to detect salary
    const salaryMatch = fullText.match(/(\$[\d,]+\s*[-–]\s*\$[\d,]+|\$[\d,]+\s*(?:per|\/)\s*(?:year|annum|hr|hour)|₹[\d,]+\s*[-–]\s*₹[\d,]+|[\d,]+\s*(?:LPA|lpa|CTC))/);
    const salary = salaryMatch ? salaryMatch[0].trim() : '';

    return {
      title: title || '',
      company: company || '',
      location: location || '',
      description: description ? description.slice(0, 5000) : '',
      jobType,
      salary,
    };
  } catch (error) {
    console.error('Scraper Error:', error.message);
    throw new Error(`Failed to scrape job URL: ${error.message}`);
  }
};

function extractFirst($, selectors, isLong = false) {
  for (const selector of selectors) {
    const el = $(selector).first();
    if (el.length) {
      const text = el.text().trim().replace(/\s+/g, ' ');
      if (text && text.length > (isLong ? 20 : 1)) {
        return text;
      }
    }
  }
  return '';
}
