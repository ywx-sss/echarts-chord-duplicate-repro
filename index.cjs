const echarts = require('echarts');

function render(option) {
  const chart = echarts.init(null, null, { renderer: 'svg', ssr: true, width: 400, height: 300 });
  try {
    chart.setOption(option);
    return { ok: true, length: chart.renderToSVGString().length };
  } catch (error) {
    return { ok: false, name: error.constructor.name, message: error.message.split('\n')[0] };
  } finally {
    chart.dispose();
  }
}

const base = { type: 'chord', links: [{ source: 'a', target: 'a', value: 1 }] };
const cases = {
  validSingleNode: { series: [{ ...base, data: [{ name: 'a' }] }] },
  duplicateNames: { series: [{ ...base, data: [{ name: 'a' }, { name: 'a' }] }] },
  emptyNames: { series: [{ ...base, data: [{ name: '' }, { name: '' }] }] },
};

for (const [name, option] of Object.entries(cases)) {
  console.log(name, JSON.stringify(render(option)));
}
