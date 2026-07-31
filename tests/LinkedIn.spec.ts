import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  // Ir a LinkedIn Jobs
  await page.goto('https://www.linkedin.com/jobs/search/?keywords=Senior%20QA%20Engineer');

  // Esperar resultados
  await page.waitForSelector('.jobs-search__results-list');

  // Extraer info básica
  const jobs = await page.$$eval('.jobs-search__results-list li', (elements) =>
    elements.slice(0, 10).map((el) => {
      const title = el.querySelector('h3')?.textContent?.trim();
      const company = el.querySelector('h4')?.textContent?.trim();
      const location = el.querySelector('.job-search-card__location')?.textContent?.trim();

      return { title, company, location };
    })
  );

  console.log(jobs);

  await browser.close();
})();