const t = performance.timing
const log = (type, time) => console.log(`%c ${type} %c ${time < 0 ? '-' : time}`, 'color: #8b72f7', 'color: #00BCD4')

log("DNS解析", t.domainLookupEnd - t.domainLookupStart)
log("TCP连接", t.connectEnd - t.connectStart)
log("网络请求(TTFB)", t.responseStart - t.requestStart)
log("数据传输", t.responseEnd - t.responseStart)
log("DOM解析", t.domInteractive - t.responseEnd)
log("白屏时间", t.domLoading - t.fetchStart)
log("首次可交互时间", t.domInteractive - t.fetchStart)
log("页面完全加载时间", t.loadEventStart - t.fetchStart)