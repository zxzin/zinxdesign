// Requires Playwright for QA only. Set PLAYWRIGHT_CHANNEL=chrome to use an installed Chrome.
const assert = require('node:assert/strict');
const path = require('node:path');
const { after, before, test } = require('node:test');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const assets = process.env.ZINX_ASSETS_DIR || path.join(__dirname, '../assets');
const widths = [360, 768, 900, 1440];
let browser;

before(async () => {
  browser = await chromium.launch({
    channel: process.env.PLAYWRIGHT_CHANNEL,
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
  });
});
after(() => browser?.close());

async function visit(file, width, inspect) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  try {
    await page.goto(pathToFileURL(path.join(assets, file)).href);
    await page.evaluate(() => document.fonts.ready);
    await inspect(page);
  } finally {
    await page.close();
  }
}

for (const width of widths) {
  test(`long Chinese content stays above the entry and keeps the action inside the panel at ${width}px`, async () => {
    await visit('flat-pixel-glass.html', width, async page => {
      const metrics = await page.evaluate(async () => {
        const byId = id => document.getElementById(id);
        byId('cardTitle').textContent = '首次使用家庭账本时，如何核对本月支出';
        byId('cardDescription').textContent = '从银行卡与电子钱包导入本月账单，再把退款和家庭成员间的转账单独列出。两个人共同检查疑似重复的支出，确认后再计算本月总额。';
        byId('detailTitle').textContent = '退款跨月到账，该记在哪一期账本里？';
        byId('detailDescription').textContent = '五月二十八日，你支付了六百元订金。六月二日，商家退回其中两百元。请在五月交易旁保留原始金额，在六月账本记录到账日期和退款金额。月底对账时，可以用这两条记录解释支付流水与实际支出的差额。';
        byId('outcomeText').textContent = '五月支付 600 元，六月退款 200 元；两个月实际支出合计 400 元。';
        await document.fonts.ready;
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        const summary = document.createRange();
        summary.selectNodeContents(byId('cardDescription'));
        return {
          entryGap: byId('bottomCopy').getBoundingClientRect().top - summary.getBoundingClientRect().bottom,
          actionClearance: byId('composition').getBoundingClientRect().bottom - byId('taskAction').getBoundingClientRect().bottom,
          pageOverflow: document.documentElement.scrollWidth - innerWidth,
        };
      });
      assert.ok(metrics.entryGap >= -1, `entry overlaps summary by ${-metrics.entryGap}px`);
      assert.ok(metrics.actionClearance >= -1, `panel crops action by ${-metrics.actionClearance}px`);
      assert.ok(metrics.pageOverflow <= 1, `page overflows by ${metrics.pageOverflow}px`);
    });
  });

  test(`reading layout fits the viewport with normal and enlarged text at ${width}px`, async () => {
    await visit('color-reading.html', width, async page => {
      for (const scale of [100, 200]) {
        const metrics = await page.evaluate(scale => {
          document.documentElement.style.fontSize = scale + '%';
          const range = document.createRange();
          range.selectNodeContents(document.querySelector('main'));
          const outside = [...range.getClientRects()].some(r => r.left < -1 || r.right > innerWidth + 1);
          const heading = document.querySelector('h1');
          const lead = document.querySelector('.lead').getBoundingClientRect();
          const visit = document.querySelector('.visit').getBoundingClientRect();
          const headingEm = heading.clientWidth / parseFloat(getComputedStyle(heading).fontSize);
          const sectionHeading = document.querySelector('#items h2').getBoundingClientRect();
          const copy = document.querySelector('#items p');
          const paragraph = copy.getBoundingClientRect();
          const charactersPerLine = paragraph.width / parseFloat(getComputedStyle(copy).fontSize);
          return {
            outside,
            overflow: document.documentElement.scrollWidth - innerWidth,
            crampedSideColumn: visit.left >= lead.right && headingEm < 4,
            crampedParagraph: paragraph.left >= sectionHeading.right && charactersPerLine < 24,
          };
        }, scale);
        assert.equal(metrics.outside, false, `content exceeds viewport at ${scale}%`);
        assert.ok(metrics.overflow <= 1, `page overflows by ${metrics.overflow}px at ${scale}%`);
        assert.equal(metrics.crampedSideColumn, false, `companion column squeezes the title at ${scale}%`);
        assert.equal(metrics.crampedParagraph, false, `side heading squeezes the paragraph at ${scale}%`);
      }
    });
  });
}

test('the workflow illustration keeps its prompt and three task labels inside the paper at narrow zoom widths', async () => {
  for (const width of [160, 195]) {
    await visit('color-workflow.html', width, async page => {
      const layout = await page.locator('.figure').evaluate(figure => {
        const bounds = node => node.getBoundingClientRect();
        const panel = bounds(figure);
        const prompt = bounds(figure.querySelector('.prompt'));
        const paper = bounds(figure.querySelector('.front'));
        return {
          promptVisible: prompt.top >= panel.top && prompt.left >= panel.left && prompt.right <= panel.right,
          paperClearOfPrompt: paper.top > prompt.bottom && paper.bottom < panel.bottom,
          labels: [...figure.querySelectorAll('.front div')].map(row => {
            const range = document.createRange();
            range.selectNodeContents(row);
            const text = range.getBoundingClientRect();
            return text.left >= paper.left && text.right <= paper.right &&
              text.top >= paper.top && text.bottom <= paper.bottom;
          }),
        };
      });
      assert.equal(layout.promptVisible, true, `prompt clipped at ${width}px`);
      assert.equal(layout.paperClearOfPrompt, true, `task paper overlaps its prompt or panel at ${width}px`);
      assert.deepEqual(layout.labels, [true, true, true], `task text outside the paper at ${width}px`);
    });
  }
});

test('reading groups are separated by space and share a left alignment', async () => {
  await visit('color-reading.html', 390, async page => {
    const groups = page.locator('header, article section, .items > div, footer');
    const ruled = await groups.evaluateAll(nodes => nodes.filter(node => {
      const style = getComputedStyle(node);
      return parseFloat(style.borderBlockStartWidth) > 0 || parseFloat(style.borderBlockEndWidth) > 0;
    }).map(node => node.tagName));
    assert.deepEqual(ruled, []);
    const boxes = await page.locator('.items > div').evaluateAll(nodes =>
      nodes.map(node => node.getBoundingClientRect().toJSON()));
    assert.ok(boxes.length > 1);
    for (const [i, box] of boxes.entries()) {
      if (i > 0) assert.ok(box.y > boxes[i - 1].bottom && Math.abs(box.x - boxes[0].x) < 1);
    }
  });
});

test('the reading canvas and three content surfaces retain readable text', async () => {
  await visit('color-reading.html', 1440, async page => {
    const pairs = await page.evaluate(() => {
      const selectors = [['html', 'article p'], ['.lead', '.lead p'], ['.visit', '.visit dt'], ['.visit a', '.visit a']];
      const pixel = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
      function rgba(color) {
        pixel.clearRect(0, 0, 1, 1);
        pixel.fillStyle = color;
        pixel.fillRect(0, 0, 1, 1);
        return Array.from(pixel.getImageData(0, 0, 1, 1).data);
      }
      return selectors.map(([surface, label]) => ({
        surface,
        background: rgba(getComputedStyle(document.querySelector(surface)).backgroundColor),
        ink: rgba(getComputedStyle(document.querySelector(label)).color),
      }));
    });
    function luminance([r, g, b]) {
      const linear = [r, g, b].map(channel => channel / 255)
        .map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
      return linear[0] * .2126 + linear[1] * .7152 + linear[2] * .0722;
    }
    assert.deepEqual(pairs[0].background, [255, 255, 255, 255]);
    assert.equal(new Set(pairs.map(pair => pair.background.join(','))).size, 4);
    for (const { surface, background, ink } of pairs) {
      assert.equal(background[3], 255, `${surface} needs a solid reading surface`);
      assert.equal(ink[3], 255, `${surface} needs opaque ink`);
      const [dark, light] = [luminance(ink), luminance(background)].sort((a, b) => a - b);
      assert.ok((light + .05) / (dark + .05) >= 4.5, `${surface} text contrast`);
    }
  });
});

test('the three guide links reach their matching sections from the keyboard', async () => {
  await visit('color-reading.html', 390, async page => {
    for (const id of ['items', 'prepare', 'arrival']) {
      const link = page.locator(`a[href="#${id}"]`);
      await link.focus();
      await page.keyboard.press('Enter');
      const heading = page.locator(`#${id}:target h2`);
      await heading.waitFor({ state: 'visible' });
      const box = await heading.boundingBox();
      assert.ok(box.y >= -1 && box.y + box.height <= page.viewportSize().height + 1, `${id} heading is visible`);
    }
  });
});
