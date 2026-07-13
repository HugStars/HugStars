let { connectEnd, connectStart, domComplete, domContentLoadedEventEnd, domContentLoadedEventSta, domInteractive, domLoading, domainLookupEnd, domainLookupStart, fetchStart, loadEventEnd, loadEventStart, navigationStart, redirectEnd, redirectStart, requestStart, responseEnd, responseStart, secureConnectionStart, unloadEventEnd, unloadEventStart } = window.performance.timing;

log("DNS解析", domainLookupEnd - domainLookupStart)
log("TCP连接", connectEnd - connectStart)
log("SSL安全连接", secureConnectionStart == 0 ? 0 : connectEnd - secureConnectionStart)
log("网络请求(TTFB)", responseStart - requestStart)
log("数据传输", responseEnd - responseStart)
log("DOM解析", domInteractive - responseEnd)
log("资源加载", loadEventStart - domContentLoadedEventEnd)
log("首包时间", responseStart - domainLookupStart)
log("白屏时间", domLoading - fetchStart)
log("首次可交互时间", domInteractive - fetchStart)
log("DOM Ready时间", domContentLoadedEventEnd - fetchStart)
log("页面完全加载时间", loadEventStart - fetchStart)


function log(type, time) {
    if (time < 0) time = '-'
    setTimeout((() => console.log.bind(console, `%c ${type} %c ${time}`, 'color: #8b72f7', 'color: #00BCD4'))())
}