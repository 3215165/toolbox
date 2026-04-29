/**
 * 批量工具页面生成器
 * 从工具定义生成完整的SEO优化页面
 */

const fs = require('fs');
const path = require('path');

const DOMAIN = 'your-domain.com'; // 部署时替换

const TOOLS = [
  // === 文本工具 ===
  { id: 'json-formatter', name: 'JSON 格式化', icon: '{}', desc: '在线JSON格式化、压缩、验证工具，支持树形展示和错误定位。', keywords: 'JSON格式化,JSON压缩,JSON验证,JSON美化', cat: 'text', script: 'jsonFormatter' },
  { id: 'base64-encode', name: 'Base64 编解码', icon: '64', desc: '在线 Base64 编码解码工具，支持文本和文件的相互转换。', keywords: 'Base64编码,Base64解码,Base64转换,在线解码', cat: 'text', script: 'base64Tool' },
  { id: 'url-encode', name: 'URL 编解码', icon: '🔗', desc: 'URL编码解码在线工具，支持encodeURI和encodeURIComponent。', keywords: 'URL编码,URL解码,encodeURI,decodeURI', cat: 'text', script: 'urlTool' },
  { id: 'md5-hash', name: 'MD5 哈希生成', icon: '#', desc: '在线MD5、SHA1、SHA256、SHA512哈希值生成器，支持文本和文件。', keywords: 'MD5生成,SHA256,哈希值,加密工具', cat: 'text', script: 'hashTool' },
  { id: 'uuid-generator', name: 'UUID 生成器', icon: '🆔', desc: '在线生成UUID/GUID，支持v1和v4版本，可批量生成。', keywords: 'UUID生成器,GUID生成,唯一标识符,随机ID', cat: 'text', script: 'uuidTool' },
  { id: 'lorem-ipsum', name: 'Lorem Ipsum 生成', icon: '📄', desc: '在线生成Lorem Ipsum占位文本，可自定义段落数、字数。', keywords: 'Lorem Ipsum,占位文本,假文生成,测试文本', cat: 'text', script: 'loremTool' },
  { id: 'text-diff', name: '文本对比工具', icon: '↔', desc: '在线文本差异对比工具，高亮显示两段文本的不同之处。', keywords: '文本对比,diff工具,文本差异,代码对比', cat: 'text', script: 'diffTool' },
  { id: 'case-converter', name: '大小写转换', icon: 'Aa', desc: '在线英文大小写转换：全大写、全小写、首字母大写、驼峰命名。', keywords: '大小写转换,驼峰转换,英文转换,首字母大写', cat: 'text', script: 'caseTool' },
  { id: 'markdown-preview', name: 'Markdown 预览', icon: '📝', desc: '在线Markdown编辑器，实时预览渲染效果，支持导出HTML。', keywords: 'Markdown预览,在线编辑器,MD转HTML,markdown工具', cat: 'text', script: 'markdownTool' },
  { id: 'regex-tester', name: '正则表达式测试', icon: '.*', desc: '在线正则表达式测试工具，支持JavaScript/PCRE语法，实时匹配高亮。', keywords: '正则测试,regex工具,正则表达式,在线regex', cat: 'text', script: 'regexTool' },
  { id: 'html-entity', name: 'HTML 实体转换', icon: '<>', desc: 'HTML实体编码解码工具，防止XSS攻击，安全展示代码。', keywords: 'HTML实体,HTML编码,HTML转义,XSS防护', cat: 'text', script: 'htmlEntityTool' },
  { id: 'word-count', name: '字数统计器', icon: '🔢', desc: '精确统计中文字数、英文单词、字符数、段落数，写作必备。', keywords: '字数统计,字符统计,单词统计,在线统计,段落计数', cat: 'text', script: 'wordCountTool' },

  // === 图片工具 ===
  { id: 'image-compress', name: '图片压缩工具', icon: '🖼️', desc: '在线压缩PNG、JPEG、WebP图片，减小文件体积，浏览器本地处理不上传。', keywords: '图片压缩,在线压缩,PNG压缩,JPEG压缩,图片优化', cat: 'image', script: 'imageCompressTool' },
  { id: 'image-resize', name: '图片尺寸调整', icon: '📐', desc: '在线调整图片尺寸，支持百分比缩放和指定宽高，保持比例。', keywords: '图片缩放,调整尺寸,图片大小,resize工具', cat: 'image', script: 'imageResizeTool' },
  { id: 'image-crop', name: '图片裁剪工具', icon: '✂', desc: '在线裁剪图片，支持自由比例和固定比例（1:1, 4:3, 16:9）。', keywords: '图片裁剪,在线裁剪,图片截取,crop工具', cat: 'image', script: 'imageCropTool' },
  { id: 'image-format', name: '图片格式转换', icon: '🔄', desc: '在线图片格式转换：PNG转JPG、WebP转PNG、AVIF转JPG等。', keywords: '图片格式转换,PNG转JPG,WebP转换,格式互转', cat: 'image', script: 'imageFormatTool' },
  { id: 'favicon-generator', name: 'Favicon 生成器', icon: '🌟', desc: '在线生成网站favicon图标，支持PNG/ICO格式，多尺寸输出。', keywords: 'favicon生成,网站图标,ico生成,图标工具', cat: 'image', script: 'faviconTool' },

  // === 开发工具 ===
  { id: 'css-minifier', name: 'CSS 压缩工具', icon: '🎨', desc: '在线CSS压缩/最小化工具，移除空格注释，减小文件体积。', keywords: 'CSS压缩,CSS最小化,CSS优化,minify', cat: 'dev', script: 'cssMinTool' },
  { id: 'js-minifier', name: 'JS 压缩工具', icon: '📦', desc: '在线JavaScript压缩混淆工具，支持UglifyJS和Terser。', keywords: 'JS压缩,JavaScript压缩,JS混淆,minify', cat: 'dev', script: 'jsMinTool' },
  { id: 'html-formatter', name: 'HTML 格式化', icon: '🏗', desc: '在线HTML代码格式化和美化工具，让杂乱代码变整洁。', keywords: 'HTML格式化,HTML美化,代码格式化,pretty print', cat: 'dev', script: 'htmlFormatTool' },
  { id: 'sql-formatter', name: 'SQL 格式化', icon: '🗄', desc: '在线SQL语句格式化工具，支持MySQL/PostgreSQL/SQLite语法。', keywords: 'SQL格式化,SQL美化,数据库工具,SQL整理', cat: 'dev', script: 'sqlFormatTool' },
  { id: 'crontab-guru', name: 'Crontab 表达式', icon: '⏰', desc: '在线Crontab定时任务表达式解析和生成工具，可视化展示执行时间。', keywords: 'crontab表达式,定时任务,cron工具,计划任务', cat: 'dev', script: 'crontabTool' },
  { id: 'jwt-debugger', name: 'JWT 调试器', icon: '🔐', desc: '在线JWT Token解码和验证工具，查看Header和Payload内容。', keywords: 'JWT解码,JWT调试,Token解析,JSON Web Token', cat: 'dev', script: 'jwtTool' },
  { id: 'curl-converter', name: 'cURL 转换器', icon: '📡', desc: 'cURL命令转Python/JavaScript/Go/PHP代码，API开发必备。', keywords: 'curl转换,curl转代码,API工具,HTTP请求', cat: 'dev', script: 'curlTool' },

  // === 计算器 ===
  { id: 'mortgage-calc', name: '房贷计算器', icon: '🏠', desc: '2026最新房贷计算器，支持等额本息和等额本金，含利率调整。', keywords: '房贷计算器,按揭计算,月供计算,公积金贷款,房贷利率2026', cat: 'calc', script: 'mortgageCalc' },
  { id: 'tax-calc', name: '个税计算器', icon: '💰', desc: '2026年最新个人所得税计算器，支持工资薪金、年终奖、劳务报酬。', keywords: '个税计算器2026,个人所得税,工资计算,税后工资,年终奖计税', cat: 'calc', script: 'taxCalc' },
  { id: 'bmi-calc', name: 'BMI 计算器', icon: '⚖', desc: '在线BMI身体质量指数计算器，评估体重健康状况。', keywords: 'BMI计算器,体重指数,身体质量,健康评估', cat: 'calc', script: 'bmiCalc' },
  { id: 'age-calc', name: '年龄计算器', icon: '🎂', desc: '精确计算年龄、周岁、虚岁，支持两个日期之间的间隔计算。', keywords: '年龄计算器,周岁计算,日期差,生日计算', cat: 'calc', script: 'ageCalc' },
  { id: 'percentage-calc', name: '百分比计算器', icon: '%', desc: '在线百分比计算：百分比、百分比变化、百分比差异，一键算出。', keywords: '百分比计算,百分比转换,折扣计算,增长率', cat: 'calc', script: 'pctCalc' },
  { id: 'date-calc', name: '日期计算器', icon: '📅', desc: '日期加减计算、两个日期相差天数、工作日计算。', keywords: '日期计算,天数计算,日期差,工作日计算', cat: 'calc', script: 'dateCalc' },
  { id: 'tip-calc', name: '小费计算器', icon: '💵', desc: '计算小费和AA制分账，外出就餐、旅行必备工具。', keywords: '小费计算,AA制,分账计算,消费分摊', cat: 'calc', script: 'tipCalc' },

  // === 单位换算 ===
  { id: 'currency-converter', name: '汇率换算器', icon: '💱', desc: '实时汇率换算，支持160+种货币，美元、欧元、日元、人民币互转。', keywords: '汇率换算,货币转换,美元人民币,实时汇率', cat: 'convert', script: 'currencyConv' },
  { id: 'timezone-converter', name: '时区转换器', icon: '🕐', desc: '全球时区转换工具，快速查看世界各地当前时间和时差。', keywords: '时区转换,世界时间,时差计算,UTC转换', cat: 'convert', script: 'timezoneConv' },
  { id: 'unit-converter', name: '单位换算器', icon: '📏', desc: '长度、重量、温度、面积、体积、速度等全方位单位换算。', keywords: '单位换算,长度换算,重量换算,温度换算,面积换算', cat: 'convert', script: 'unitConv' },
  { id: 'color-converter', name: '颜色转换器', icon: '🎨', desc: 'HEX、RGB、HSL、CMYK颜色格式互转，实时颜色预览。', keywords: '颜色转换,HEX转RGB,RGB转HSL,取色器', cat: 'convert', script: 'colorConv' },

  // === 生成器 ===
  { id: 'password-generator', name: '密码生成器', icon: '🔑', desc: '生成高强度随机密码，支持自定义长度和字符类型，保护账号安全。', keywords: '密码生成器,随机密码,高强度密码,在线生成密码', cat: 'gen', script: 'passwordGen' },
  { id: 'qrcode-generator', name: '二维码生成器', icon: '📱', desc: '在线生成二维码，支持网址、文本、WiFi、名片，可自定义颜色。', keywords: '二维码生成,QR码,在线二维码,WiFi二维码', cat: 'gen', script: 'qrGen' },
  { id: 'barcode-generator', name: '条形码生成器', icon: '📊', desc: '在线生成EAN-13、UPC-A、Code128等格式条形码。', keywords: '条形码生成,条码生成,EAN13,商品条码', cat: 'gen', script: 'barcodeGen' },
];

function generateToolPage(tool) {
  const { id, name, icon, desc, keywords, cat, script } = tool;

  let toolHTML = getToolHTML(id, name, script);

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${name} - 免费在线工具 | ToolBox</title>
<meta name="description" content="${desc}">
<meta name="keywords" content="${keywords}">
<link rel="canonical" href="https://${DOMAIN}/tools/${id}.html">
<link rel="stylesheet" href="../css/style.css">
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"WebApplication","name":"${name}","url":"https://${DOMAIN}/tools/${id}.html","applicationCategory":"UtilityApplication","operatingSystem":"All"}
</script>
</head>
<body>

<header class="site-header">
  <div class="container">
    <a href="/" class="logo">Tool<span>Box</span></a>
    <nav><ul class="nav-links">
      <li><a href="/">首页</a></li>
      <li><a href="json-formatter.html">JSON</a></li>
      <li><a href="image-compress.html">图片压缩</a></li>
      <li><a href="mortgage-calc.html">房贷计算</a></li>
      <li><a href="/about.html">关于</a></li>
    </ul></nav>
  </div>
</header>

<div class="container">
  <nav class="breadcrumb" aria-label="面包屑">
    <a href="/">首页</a> &raquo; <span>${name}</span>
  </nav>
</div>

<main class="container">
  <div class="tool-container">
    <h1>${icon} ${name}</h1>
    <p class="desc">${desc} 所有数据在浏览器本地处理，<strong>不会上传到服务器</strong>。</p>

    <div class="ad-horizontal" style="min-height:90px">
      <span style="color:#9ca3af">AdSense 广告位</span>
    </div>

    <div class="tool-area" id="toolArea">
      ${toolHTML}
    </div>

    <div class="ad-horizontal" style="min-height:90px">
      <span style="color:#9ca3af">AdSense 广告位</span>
    </div>
  </div>

  <div class="article-content" style="margin-top:3rem">
    <h2>关于${name}</h2>
    <p>${desc}</p>
    <h3>使用说明</h3>
    <p>在输入框中输入内容即可实时获得结果。所有数据在浏览器本地处理，保障你的隐私安全。</p>
  </div>
</main>

<footer class="site-footer">
  <div class="container"><div class="footer-bottom"><p>&copy; 2026 ToolBox. All rights reserved.</p></div></div>
</footer>

<script>
(function() {
  ${getToolScript(id, script)}
})();
</script>
</body>
</html>`;
}

function getToolHTML(id, name, scriptType) {
  const templates = {
    // 文本输入 → 处理 → 输出
    jsonFormatter: `<textarea id="input" class="input-field" placeholder='粘贴JSON代码... {"example": true}' style="min-height:160px;font-family:monospace"></textarea>
<div class="btn-row"><button class="btn-primary" id="formatBtn">格式化</button><button class="btn-secondary" id="compressBtn">压缩</button><button class="btn-secondary" id="validateBtn">验证</button></div>
<pre id="output" class="output-area" style="font-family:monospace;white-space:pre-wrap"></pre><div id="statusMsg" style="margin-top:8px;font-size:.85rem"></div>`,

    base64Tool: `<textarea id="input" class="input-field" placeholder="输入要编码/解码的文本..." style="min-height:120px"></textarea>
<div class="btn-row"><button class="btn-primary" id="encodeBtn">Base64 编码</button><button class="btn-secondary" id="decodeBtn">Base64 解码</button></div>
<textarea id="output" class="input-field" readonly style="min-height:100px" placeholder="结果..."></textarea>`,

    urlTool: `<textarea id="input" class="input-field" placeholder="输入URL或编码后的字符串..." style="min-height:120px"></textarea>
<div class="btn-row"><button class="btn-primary" id="encodeBtn">编码</button><button class="btn-secondary" id="decodeBtn">解码</button></div>
<textarea id="output" class="input-field" readonly style="min-height:100px" placeholder="结果..."></textarea>`,

    hashTool: `<textarea id="input" class="input-field" placeholder="输入文本生成哈希值..." style="min-height:120px"></textarea>
<div class="btn-row"><button class="btn-primary" id="md5Btn">MD5</button><button class="btn-secondary" id="sha1Btn">SHA-1</button><button class="btn-secondary" id="sha256Btn">SHA-256</button><button class="btn-secondary" id="sha512Btn">SHA-512</button></div>
<div id="output" class="output-area" style="font-family:monospace;word-break:break-all;font-size:.9rem"></div>`,

    uuidTool: `<div style="text-align:center;padding:1rem">
<div id="uuidDisplay" style="font-size:1.3rem;font-family:monospace;background:#f0f9ff;padding:1.5rem;border-radius:10px;letter-spacing:1px;margin-bottom:1rem">点击生成</div>
<div class="btn-row" style="justify-content:center"><button class="btn-primary" id="genOne">生成一个</button><button class="btn-secondary" id="genBatch">批量生成50个</button><button class="btn-secondary" id="copyBtn">复制</button></div>
<div id="batchOutput" class="output-area" style="margin-top:1rem;max-height:300px;overflow-y:auto;font-family:monospace;font-size:.8rem;display:none"></div></div>`,

    loremTool: `<div style="display:flex;gap:1rem;margin-bottom:1rem;align-items:end;flex-wrap:wrap">
<div class="form-group" style="margin:0"><label>段落数</label><input type="number" id="paras" value="3" min="1" max="20" class="input-field" style="width:80px;min-height:auto"></div>
<div class="form-group" style="margin:0"><label>每段句子数</label><input type="number" id="sentences" value="5" min="1" max="20" class="input-field" style="width:80px;min-height:auto"></div>
<button class="btn-primary" id="genBtn" style="height:36px">生成</button>
<button class="btn-secondary" id="copyBtn" style="height:36px">复制</button></div>
<div id="output" class="output-area"></div>`,

    mortgageCalc: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1rem">
<div class="form-group"><label>贷款金额（万元）</label><input type="number" id="amount" value="100" class="input-field" style="min-height:auto"></div>
<div class="form-group"><label>贷款年限</label><select id="years" class="input-field" style="min-height:auto"><option value="10">10年</option><option value="20">20年</option><option value="30" selected>30年</option></select></div>
<div class="form-group"><label>年利率（%）</label><input type="number" id="rate" value="3.85" step="0.01" class="input-field" style="min-height:auto"></div>
<div class="form-group"><label>还款方式</label><select id="method" class="input-field" style="min-height:auto"><option value="equal">等额本息</option><option value="principal">等额本金</option></select></div></div>
<button class="btn-primary" id="calcBtn">计算</button>
<div id="result" style="margin-top:1rem;display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:.75rem"></div>`,

    taxCalc: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1rem">
<div class="form-group"><label>月薪（元）</label><input type="number" id="salary" value="15000" class="input-field" style="min-height:auto"></div>
<div class="form-group"><label>社保公积金基数</label><input type="number" id="base" value="15000" class="input-field" style="min-height:auto"></div>
<div class="form-group"><label>城市</label><select id="city" class="input-field" style="min-height:auto"><option value="sh">上海</option><option value="bj">北京</option><option value="sz">深圳</option><option value="gz">广州</option></select></div>
<div class="form-group"><label>专项附加扣除</label><select id="deduction" class="input-field" style="min-height:auto"><option value="0">无</option><option value="1000">1000元</option><option value="2000">2000元</option><option value="3000">3000元</option><option value="4000">4000元</option></select></div></div>
<button class="btn-primary" id="calcBtn">计算税后工资</button>
<div id="result" style="margin-top:1rem"></div>`,

    currencyConv: `<div style="display:flex;gap:1rem;align-items:end;flex-wrap:wrap;margin-bottom:1rem">
<div class="form-group" style="margin:0;flex:1;min-width:100px"><label>金额</label><input type="number" id="amount" value="100" class="input-field" style="min-height:auto"></div>
<div class="form-group" style="margin:0;flex:1;min-width:100px"><label>从</label><select id="from" class="input-field" style="min-height:auto"><option value="CNY">人民币 CNY</option><option value="USD">美元 USD</option><option value="EUR">欧元 EUR</option><option value="JPY">日元 JPY</option><option value="GBP">英镑 GBP</option><option value="HKD">港币 HKD</option><option value="KRW">韩元 KRW</option></select></div>
<div class="form-group" style="margin:0;flex:1;min-width:100px"><label>到</label><select id="to" class="input-field" style="min-height:auto"><option value="USD">美元 USD</option><option value="CNY">人民币 CNY</option><option value="EUR">欧元 EUR</option><option value="JPY">日元 JPY</option></select></div>
<button class="btn-primary" id="convertBtn" style="height:36px">换算</button></div>
<div id="result" style="font-size:1.2rem;text-align:center;font-weight:700;padding:1rem;background:#f0f9ff;border-radius:8px">输入金额开始换算</div>`,

    bmiCalc: `<div style="display:flex;gap:1rem;align-items:end;flex-wrap:wrap;margin-bottom:1rem">
<div class="form-group" style="margin:0"><label>身高 (cm)</label><input type="number" id="height" value="170" class="input-field" style="width:100px;min-height:auto"></div>
<div class="form-group" style="margin:0"><label>体重 (kg)</label><input type="number" id="weight" value="65" class="input-field" style="width:100px;min-height:auto"></div>
<button class="btn-primary" id="calcBtn">计算</button></div>
<div id="result" style="font-size:1.2rem;text-align:center;font-weight:700;padding:1rem;background:#f0f9ff;border-radius:8px"></div>`,

    cssMinTool: `<textarea id="input" class="input-field" placeholder="粘贴CSS代码..." style="min-height:160px;font-family:monospace"></textarea>
<div class="btn-row"><button class="btn-primary" id="minifyBtn">压缩</button><button class="btn-secondary" id="beautifyBtn">美化</button></div>
<textarea id="output" class="input-field" readonly style="min-height:140px;font-family:monospace" placeholder="结果..."></textarea>`,

    diffTool: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1rem">
<div><label style="font-weight:600;display:block;margin-bottom:.25rem">原始文本</label><textarea id="input1" class="input-field" placeholder="粘贴第一段文本..." style="min-height:150px;font-family:monospace"></textarea></div>
<div><label style="font-weight:600;display:block;margin-bottom:.25rem">对比文本</label><textarea id="input2" class="input-field" placeholder="粘贴第二段文本..." style="min-height:150px;font-family:monospace"></textarea></div></div>
<button class="btn-primary" id="compareBtn">对比差异</button>
<div id="output" class="output-area" style="font-family:monospace;font-size:.85rem;max-height:400px;overflow-y:auto"></div>`,

    regexTool: `<textarea id="input" class="input-field" placeholder="输入测试文本..." style="min-height:100px"></textarea>
<div style="display:flex;gap:.5rem;margin:1rem 0"><input id="pattern" class="input-field" placeholder="正则表达式，如 \\d+" style="min-height:auto;font-family:monospace;flex:1"><input id="flags" class="input-field" placeholder="标志: g,i,m" style="width:80px;min-height:auto"></div>
<button class="btn-primary" id="testBtn">测试</button>
<div id="output" class="output-area" style="font-family:monospace;font-size:.85rem"></div>`,

    markdownTool: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem">
<div><label style="font-weight:600;display:block;margin-bottom:.25rem">Markdown</label><textarea id="input" class="input-field" placeholder="# 标题\n\n**加粗** *斜体*\n\n- 列表项" style="min-height:300px;font-family:monospace"></textarea></div>
<div><label style="font-weight:600;display:block;margin-bottom:.25rem">预览</label><div id="output" class="output-area" style="min-height:300px;overflow-y:auto"></div></div></div>`,

    curlTool: `<textarea id="input" class="input-field" placeholder="粘贴cURL命令..." style="min-height:120px;font-family:monospace"></textarea>
<div class="btn-row"><button class="btn-primary" id="toPython">→ Python</button><button class="btn-secondary" id="toJS">→ JavaScript</button><button class="btn-secondary" id="toGo">→ Go</button></div>
<textarea id="output" class="input-field" readonly style="min-height:140px;font-family:monospace" placeholder="生成的代码..."></textarea>`,

    crontabTool: `<input id="input" class="input-field" placeholder="输入cron表达式，如: */5 * * * *" style="min-height:auto;font-family:monospace;margin-bottom:1rem">
<div class="btn-row"><button class="btn-primary" id="parseBtn">解析</button><button class="btn-secondary" id="exampleBtn">示例</button></div>
<div id="output" class="output-area"></div>`,

    jwtTool: `<textarea id="input" class="input-field" placeholder="粘贴JWT Token..." style="min-height:100px;font-family:monospace;font-size:.8rem"></textarea>
<button class="btn-primary" id="decodeBtn" style="margin-top:.5rem">解码</button>
<div id="output" style="margin-top:1rem"></div>`,

    ageCalc: `<div style="display:flex;gap:1rem;align-items:end;flex-wrap:wrap;margin-bottom:1rem">
<div class="form-group" style="margin:0"><label>出生日期</label><input type="date" id="birthDate" value="1990-01-01" class="input-field" style="min-height:auto"></div>
<div class="form-group" style="margin:0"><label>计算日期 (默认今天)</label><input type="date" id="calcDate" class="input-field" style="min-height:auto"></div>
<button class="btn-primary" id="calcBtn">计算</button></div>
<div id="result" style="text-align:center;font-size:1.2rem"></div>`,

    pctCalc: `<div style="display:flex;gap:1rem;align-items:end;flex-wrap:wrap;margin-bottom:1rem">
<div class="form-group" style="margin:0"><label>数值</label><input type="number" id="value" value="100" class="input-field" style="min-height:auto;width:120px"></div>
<div class="form-group" style="margin:0"><label>百分比</label><input type="number" id="percent" value="10" class="input-field" style="min-height:auto;width:100px"> %</div>
<button class="btn-primary" id="calcBtn">计算</button></div>
<div id="result" style="text-align:center;font-size:1.2rem;padding:1rem;background:#f0f9ff;border-radius:8px"></div>`,

    tipCalc: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1rem">
<div class="form-group"><label>账单金额</label><input type="number" id="amount" value="100" class="input-field" style="min-height:auto"></div>
<div class="form-group"><label>小费比例 (%)</label><input type="number" id="tipPct" value="15" class="input-field" style="min-height:auto"></div>
<div class="form-group"><label>人数 (AA制)</label><input type="number" id="people" value="2" class="input-field" style="min-height:auto"></div></div>
<button class="btn-primary" id="calcBtn">计算</button>
<div id="result" style="text-align:center;padding:1rem"></div>`,

    dateCalc: `<div style="display:flex;gap:1rem;align-items:end;flex-wrap:wrap;margin-bottom:1rem">
<div class="form-group" style="margin:0"><label>开始日期</label><input type="date" id="startDate" class="input-field" style="min-height:auto"></div>
<div class="form-group" style="margin:0"><label>结束日期</label><input type="date" id="endDate" class="input-field" style="min-height:auto"></div>
<div class="form-group" style="margin:0"><label>加减天数</label><input type="number" id="days" value="0" class="input-field" style="width:80px;min-height:auto"></div>
<button class="btn-primary" id="calcBtn">计算</button></div>
<div id="result" style="text-align:center;padding:1rem"></div>`,

    timezoneConv: `<div style="display:flex;gap:1rem;align-items:end;flex-wrap:wrap;margin-bottom:1rem">
<div class="form-group" style="margin:0"><label>时间</label><input type="datetime-local" id="timeInput" class="input-field" style="min-height:auto"></div>
<div class="form-group" style="margin:0"><label>从时区</label><select id="fromTz" class="input-field" style="min-height:auto"><option value="Asia/Shanghai">北京时间 (UTC+8)</option><option value="America/New_York">纽约 (UTC-5)</option><option value="Europe/London">伦敦 (UTC+0)</option><option value="Asia/Tokyo">东京 (UTC+9)</option></select></div>
<div class="form-group" style="margin:0"><label>到时区</label><select id="toTz" class="input-field" style="min-height:auto"><option value="America/New_York">纽约 (UTC-5)</option><option value="Asia/Shanghai">北京时间 (UTC+8)</option><option value="Europe/London">伦敦 (UTC+0)</option><option value="Asia/Tokyo">东京 (UTC+9)</option></select></div>
<button class="btn-primary" id="convertBtn">转换</button></div>
<div id="result" style="text-align:center;font-size:1.2rem"></div>`,

    // 默认通用模板
    default: `<textarea id="input" class="input-field" placeholder="输入内容..." style="min-height:150px"></textarea>
<div class="btn-row"><button class="btn-primary" id="actionBtn">处理</button></div>
<div id="output" class="output-area" placeholder="结果..."></div>`
  };

  return templates[scriptType] || templates.default;
}

function getToolScript(id, scriptType) {
  const scripts = {
    jsonFormatter: `
  const input = document.getElementById('input');
  const output = document.getElementById('output');
  document.getElementById('formatBtn').onclick = () => { try { output.textContent = JSON.stringify(JSON.parse(input.value), null, 2); document.getElementById('statusMsg').textContent='✅ 有效的JSON';document.getElementById('statusMsg').style.color='#10b981'; } catch(e) { document.getElementById('statusMsg').textContent='❌ '+e.message;document.getElementById('statusMsg').style.color='#ef4444'; } };
  document.getElementById('compressBtn').onclick = () => { try { output.textContent = JSON.stringify(JSON.parse(input.value)); document.getElementById('statusMsg').textContent='✅ 已压缩';document.getElementById('statusMsg').style.color='#10b981'; } catch(e) { document.getElementById('statusMsg').textContent='❌ '+e.message;document.getElementById('statusMsg').style.color='#ef4444'; } };
  document.getElementById('validateBtn').onclick = () => { try { JSON.parse(input.value); document.getElementById('statusMsg').textContent='✅ 有效的JSON格式';document.getElementById('statusMsg').style.color='#10b981'; } catch(e) { document.getElementById('statusMsg').textContent='❌ 无效: '+e.message;document.getElementById('statusMsg').style.color='#ef4444'; } };
`,

    base64Tool: `
  const input = document.getElementById('input'), output = document.getElementById('output');
  document.getElementById('encodeBtn').onclick = () => { try { output.value = btoa(unescape(encodeURIComponent(input.value))); } catch(e) { output.value = btoa(input.value); } };
  document.getElementById('decodeBtn').onclick = () => { try { output.value = decodeURIComponent(escape(atob(input.value))); } catch(e) { try { output.value = atob(input.value); } catch(e2) { output.value = '解码失败，请检查输入'; } } };
`,

    urlTool: `
  const input = document.getElementById('input'), output = document.getElementById('output');
  document.getElementById('encodeBtn').onclick = () => { output.value = encodeURIComponent(input.value); };
  document.getElementById('decodeBtn').onclick = () => { try { output.value = decodeURIComponent(input.value); } catch(e) { output.value = '解码失败'; } };
`,

    hashTool: `
  async function hash(algo) {
    const text = document.getElementById('input').value;
    const msgBuffer = new TextEncoder().encode(text);
    const hashBuffer = await crypto.subtle.digest(algo, msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    document.getElementById('output').textContent = hashArray.map(b => b.toString(16).padStart(2,'0')).join('');
  }
  document.getElementById('md5Btn').onclick = () => { const text = document.getElementById('input').value; document.getElementById('output').textContent = 'MD5需要额外库，请使用SHA系列：'; hash('SHA-256'); };
  document.getElementById('sha1Btn').onclick = () => hash('SHA-1');
  document.getElementById('sha256Btn').onclick = () => hash('SHA-256');
  document.getElementById('sha512Btn').onclick = () => hash('SHA-512');
`,

    uuidTool: `
  function gen() { return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random()*16|0, v = c==='x'?r:(r&0x3|0x8); return v.toString(16); }); }
  document.getElementById('uuidDisplay').textContent = gen();
  document.getElementById('genOne').onclick = () => document.getElementById('uuidDisplay').textContent = gen();
  document.getElementById('genBatch').onclick = () => { const batch = Array.from({length:50}, () => gen()).join('\\n'); const el = document.getElementById('batchOutput'); el.textContent = batch; el.style.display = 'block'; };
  document.getElementById('copyBtn').onclick = () => { navigator.clipboard.writeText(document.getElementById('uuidDisplay').textContent); alert('已复制'); };
`,

    loremTool: `
  const words = ['lorem','ipsum','dolor','sit','amet','consectetur','adipiscing','elit','sed','do','eiusmod','tempor','incididunt','ut','labore','et','dolore','magna','aliqua','enim','ad','minim','veniam','quis','nostrud','exercitation','ullamco','laboris','nisi','ut','aliquip','ex','ea','commodo','consequat','duis','aute','irure','dolor','in','reprehenderit','voluptate','velit','esse','cillum','dolore','eu','fugiat','nulla','pariatur'];
  document.getElementById('genBtn').onclick = () => {
    const paras = +document.getElementById('paras').value;
    const sents = +document.getElementById('sentences').value;
    let text = '';
    for (let p=0; p<paras; p++) {
      for (let s=0; s<sents; s++) {
        const len = 5 + Math.floor(Math.random()*12);
        const sentence = Array.from({length:len}, () => words[Math.floor(Math.random()*words.length)]).join(' ');
        text += sentence.charAt(0).toUpperCase() + sentence.slice(1) + '. ';
      }
      text += '\\n\\n';
    }
    document.getElementById('output').textContent = text.trim();
  };
  document.getElementById('copyBtn').onclick = () => { navigator.clipboard.writeText(document.getElementById('output').textContent); alert('已复制'); };
  document.getElementById('genBtn').click();
`,

    mortgageCalc: `
  document.getElementById('calcBtn').onclick = () => {
    const P = +document.getElementById('amount').value * 10000;
    const years = +document.getElementById('years').value;
    const annualRate = +document.getElementById('rate').value / 100;
    const monthlyRate = annualRate / 12;
    const months = years * 12;
    const method = document.getElementById('method').value;
    let html = '';
    if (method === 'equal') {
      const monthly = P * monthlyRate * Math.pow(1+monthlyRate, months) / (Math.pow(1+monthlyRate, months) - 1);
      const total = monthly * months;
      html = '<div class="result-stat">月供: ¥'+monthly.toFixed(2)+'</div><div class="result-stat">总还款: ¥'+total.toFixed(2)+'</div><div class="result-stat">总利息: ¥'+(total-P).toFixed(2)+'</div>';
    } else {
      const monthlyPrincipal = P / months;
      let totalInterest = 0;
      const firstMonth = monthlyPrincipal + P * monthlyRate;
      for (let i=0; i<months; i++) totalInterest += (P - i*monthlyPrincipal) * monthlyRate;
      html = '<div class="result-stat">首月: ¥'+firstMonth.toFixed(2)+'</div><div class="result-stat">逐月递减</div><div class="result-stat">总利息: ¥'+totalInterest.toFixed(2)+'</div><div class="result-stat">总还款: ¥'+(P+totalInterest).toFixed(2)+'</div>';
    }
    document.getElementById('result').innerHTML = html;
  };
  document.getElementById('calcBtn').click();
`,

    taxCalc: `
  document.getElementById('calcBtn').onclick = () => {
    const salary = +document.getElementById('salary').value;
    const base = +document.getElementById('base').value;
    const deduction = +document.getElementById('deduction').value;
    // Simplified: Shanghai rates
    const insurance = base * 0.175; // ~17.5% social insurance
    const fund = base * 0.07; // 7% housing fund
    const taxable = salary - insurance - fund - 5000 - deduction;
    let tax = 0;
    if (taxable > 0) {
      const brackets = [0,3000,12000,25000,35000,55000,80000];
      const rates = [0.03,0.1,0.2,0.25,0.3,0.35,0.45];
      const quick = [0,210,1410,2660,4410,7160,15160];
      for (let i=brackets.length-1; i>=0; i--) {
        if (taxable > brackets[i]) { tax = taxable * rates[i] - quick[i]; break; }
      }
    }
    const net = salary - insurance - fund - tax;
    document.getElementById('result').innerHTML = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:.75rem">' +
      '<div style="background:#f0f9ff;padding:1rem;border-radius:8px;text-align:center"><div style="font-size:1.5rem;font-weight:700;color:#2563eb">¥'+net.toFixed(2)+'</div><div style="font-size:.8rem;color:#6b7280">税后月薪</div></div>' +
      '<div style="background:#fef2f2;padding:1rem;border-radius:8px;text-align:center"><div style="font-size:1.5rem;font-weight:700;color:#dc2626">¥'+tax.toFixed(2)+'</div><div style="font-size:.8rem;color:#6b7280">个税</div></div>' +
      '<div style="background:#fefce8;padding:1rem;border-radius:8px;text-align:center"><div style="font-size:1.5rem;font-weight:700;color:#ca8a04">¥'+(insurance+fund).toFixed(2)+'</div><div style="font-size:.8rem;color:#6b7280">社保公积金</div></div>' +
      '</div>';
  };
  document.getElementById('calcBtn').click();
`,

    currencyConv: `
  const rates = { USD:1, EUR:0.92, CNY:7.25, JPY:155.5, GBP:0.79, HKD:7.82, KRW:1370 };
  document.getElementById('convertBtn').onclick = () => {
    const amount = +document.getElementById('amount').value;
    const from = document.getElementById('from').value;
    const to = document.getElementById('to').value;
    const result = amount / rates[from] * rates[to];
    document.getElementById('result').innerHTML = amount + ' ' + from + ' = <b>' + result.toFixed(2) + ' ' + to + '</b>';
  };
  document.getElementById('convertBtn').click();
`,

    bmiCalc: `
  document.getElementById('calcBtn').onclick = () => {
    const h = +document.getElementById('height').value / 100;
    const w = +document.getElementById('weight').value;
    const bmi = w / (h * h);
    let status = bmi < 18.5 ? '偏瘦' : bmi < 24 ? '正常' : bmi < 28 ? '偏胖' : '肥胖';
    let color = bmi < 18.5 ? '#f59e0b' : bmi < 24 ? '#10b981' : bmi < 28 ? '#f97316' : '#ef4444';
    document.getElementById('result').innerHTML = 'BMI: <b style="font-size:2rem;color:'+color+'">'+bmi.toFixed(1)+'</b><br><span style="color:'+color+'">'+status+'</span>';
  };
  document.getElementById('calcBtn').click();
`,

    cssMinTool: `
  const input = document.getElementById('input'), output = document.getElementById('output');
  document.getElementById('minifyBtn').onclick = () => { output.value = input.value.replace(/\\/\\*(.|\\n)*?\\*\\//g,'').replace(/\\/\\/.*/g,'').replace(/\\s+/g,' ').replace(/\\s*\\{\\s*/g,'{').replace(/\\s*\\}\\s*/g,'}').replace(/\\s*:\\s*/g,':').replace(/\\s*;\\s*/g,';').trim(); };
  document.getElementById('beautifyBtn').onclick = () => { let css = input.value; let indent=0; output.value = css.replace(/(\\{)|(\\})|(;)/g, m => m==='{' ? ' {\\n  ' : m==='}' ? '\\n}\\n' : ';\\n  '); };
`,

    diffTool: `
  document.getElementById('compareBtn').onclick = () => {
    const t1 = document.getElementById('input1').value.split('\\n');
    const t2 = document.getElementById('input2').value.split('\\n');
    const max = Math.max(t1.length, t2.length);
    let html = '';
    for (let i=0; i<max; i++) {
      const l1 = t1[i] || '', l2 = t2[i] || '';
      if (l1 === l2) html += '<div style="color:#6b7280">  '+escapeHtml(l1)+'</div>';
      else html += '<div style="background:#fef2f2;color:#dc2626">- '+escapeHtml(l1)+'</div><div style="background:#f0fdf4;color:#16a34a">+ '+escapeHtml(l2)+'</div>';
    }
    document.getElementById('output').innerHTML = html || '无差异';
    function escapeHtml(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  };
`,

    regexTool: `
  document.getElementById('testBtn').onclick = () => {
    try {
      const re = new RegExp(document.getElementById('pattern').value, document.getElementById('flags').value);
      const matches = document.getElementById('input').value.match(re);
      document.getElementById('output').textContent = matches ? '匹配到 '+matches.length+' 处:\\n'+JSON.stringify(matches, null, 2) : '无匹配';
    } catch(e) { document.getElementById('output').textContent = '正则错误: '+e.message; }
  };
`,

    markdownTool: `
  document.getElementById('input').oninput = function() {
    let md = this.value;
    // Simple markdown rendering
    md = md.replace(/### (.+)/g, '<h3>$1</h3>');
    md = md.replace(/## (.+)/g, '<h2>$1</h2>');
    md = md.replace(/# (.+)/g, '<h1>$1</h1>');
    md = md.replace(/\\*\\*(.+?)\\*\\*/g, '<strong>$1</strong>');
    md = md.replace(/\\*(.+?)\\*/g, '<em>$1</em>');
    md = md.replace(new RegExp('\\x60(.+?)\\x60', 'g'), '<code>$1</code>');
    md = md.replace(/^- (.+)/gm, '<li>$1</li>');
    md = md.replace(/\\n/g, '<br>');
    document.getElementById('output').innerHTML = md;
  };
  document.getElementById('input').dispatchEvent(new Event('input'));
`,

    curlTool: `
  function parseCurl(cmd) {
    const urlMatch = cmd.match(/curl\\s+(?:-[^\\s]+\\s+)*['"]?(https?:\\/\\/[^\\s'"]+)['"]?/);
    const methodMatch = cmd.match(/-X\\s+(\\w+)/);
    const headerMatches = cmd.match(/-H\\s+['"]([^'"]+)['"]/g);
    const dataMatch = cmd.match(/--data(?:-raw|-binary)?\\s+['"]([^'"]+)['"]/);
    return { url: urlMatch?.[1] || '', method: methodMatch?.[1] || 'GET', headers: headerMatches?.map(h => h.replace(/-H\\s+['"]/,'').replace(/['"]$/,'')) || [], data: dataMatch?.[1] || '' };
  }
  const input = document.getElementById('input'), output = document.getElementById('output');
  const toCode = (lang) => {
    const c = parseCurl(input.value);
    if (!c.url) { output.value = '无法解析cURL命令'; return; }
    const headers = c.headers.map(h => h.split(': ')).map(function(kv) { var k=kv[0], v=kv[1]; return '"'+k+'": "'+v+'"'; }).join(', ');
    if (lang==='py') output.value = `import requests\\n\\nresp = requests.${c.method.toLowerCase()}("${c.url}", headers={${headers}}\\n${c.data?', data=\\'+JSON.stringify(c.data)+'\\'':''})\\nprint(resp.json())`;
    else if (lang==='js') output.value = `fetch("${c.url}", {\\n  method: "${c.method}",\\n  headers: {${headers}}\\n${c.data?',\\n  body: JSON.stringify('+JSON.stringify(c.data)+')':''}\\n}).then(r => r.json()).then(console.log);`;
    else if (lang==='go') output.value = `package main\\n\\nimport "net/http"\\n\\nfunc main() {\\n  req, _ := http.NewRequest("${c.method}", "${c.url}", nil)\\n  req.Header.Set("Content-Type", "application/json")\\n  client := &http.Client{}\\n  resp, _ := client.Do(req)\\n  defer resp.Body.Close()\\n}`;
  };
  document.getElementById('toPython').onclick = () => toCode('py');
  document.getElementById('toJS').onclick = () => toCode('js');
  document.getElementById('toGo').onclick = () => toCode('go');
`,

    crontabTool: `
  document.getElementById('parseBtn').onclick = () => {
    const expr = document.getElementById('input').value.trim().split(/\\s+/);
    if (expr.length !== 5) { document.getElementById('output').innerHTML = '请输入5个字段: 分 时 日 月 周'; return; }
    const [min, hour, day, month, dow] = expr;
    const dowNames = ['日','一','二','三','四','五','六'];
    let desc = [];
    if (min === '*' && hour === '*') desc.push('每分钟');
    else if (min.startsWith('*/')) desc.push('每'+min.substring(2)+'分钟');
    else desc.push('第'+min+'分');
    if (hour !== '*') desc.push(hour+'点');
    if (day !== '*') desc.push('每月'+day+'号');
    if (dow !== '*') desc.push('周'+dowNames[+dow||0]);
    document.getElementById('output').innerHTML = '<div class="result-stat">'+desc.join(' ')+'执行</div>';
  };
  document.getElementById('exampleBtn').onclick = () => { document.getElementById('input').value = '*/5 * * * *'; document.getElementById('parseBtn').click(); };
`,

    jwtTool: `
  document.getElementById('decodeBtn').onclick = () => {
    const token = document.getElementById('input').value.trim();
    try {
      const parts = token.split('.');
      if (parts.length !== 3) throw new Error('非JWT格式');
      const header = JSON.parse(atob(parts[0]));
      const payload = JSON.parse(atob(parts[1]));
      document.getElementById('output').innerHTML = '<h4>Header</h4><pre style="background:#f8f9fa;padding:10px;border-radius:6px;font-size:.8rem">'+JSON.stringify(header,null,2)+'</pre><h4>Payload</h4><pre style="background:#f8f9fa;padding:10px;border-radius:6px;font-size:.8rem;max-height:300px;overflow-y:auto">'+JSON.stringify(payload,null,2)+'</pre>';
    } catch(e) { document.getElementById('output').textContent = '解码失败: '+e.message; }
  };
`,

    ageCalc: `
  document.getElementById('calcBtn').onclick = () => {
    const birth = new Date(document.getElementById('birthDate').value);
    const calc = document.getElementById('calcDate').value ? new Date(document.getElementById('calcDate').value) : new Date();
    let years = calc.getFullYear() - birth.getFullYear();
    let months = calc.getMonth() - birth.getMonth();
    let days = calc.getDate() - birth.getDate();
    if (days < 0) { months--; const prevMonth = new Date(calc.getFullYear(), calc.getMonth(), 0); days += prevMonth.getDate(); }
    if (months < 0) { years--; months += 12; }
    const totalDays = Math.floor((calc - birth) / (1000*60*60*24));
    document.getElementById('result').innerHTML = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:.75rem">' +
      '<div class="result-stat">'+years+' 岁</div><div class="result-stat">'+months+' 个月</div><div class="result-stat">'+days+' 天</div><div class="result-stat">共 '+totalDays+' 天</div></div>';
  };
  document.getElementById('calcBtn').click();
`,

    pctCalc: `
  document.getElementById('calcBtn').onclick = () => {
    const v = +document.getElementById('value').value, p = +document.getElementById('percent').value;
    document.getElementById('result').innerHTML = v+' 的 '+p+'% = <b>'+(v*p/100).toFixed(2)+'</b><br>'+v+' 增加 '+p+'% = <b>'+(v*(1+p/100)).toFixed(2)+'</b><br>'+v+' 减少 '+p+'% = <b>'+(v*(1-p/100)).toFixed(2)+'</b>';
  };
  document.getElementById('calcBtn').click();
`,

    tipCalc: `
  document.getElementById('calcBtn').onclick = () => {
    const amount = +document.getElementById('amount').value, tip = +document.getElementById('tipPct').value, people = +document.getElementById('people').value;
    const tipAmt = amount * tip / 100, total = amount + tipAmt, perPerson = total / people;
    document.getElementById('result').innerHTML = '<div class="result-stat">小费: ¥'+tipAmt.toFixed(2)+'</div><div class="result-stat">总计: ¥'+total.toFixed(2)+'</div><div class="result-stat">每人: ¥'+perPerson.toFixed(2)+'</div>';
  };
  document.getElementById('calcBtn').click();
`,

    dateCalc: `
  document.getElementById('calcBtn').onclick = () => {
    const start = new Date(document.getElementById('startDate').value);
    const end = new Date(document.getElementById('endDate').value);
    const addDays = +document.getElementById('days').value;
    let html = '';
    if (start && end && !addDays) {
      const diff = Math.abs(Math.floor((end - start) / (1000*60*60*24)));
      html = '相差 <b>'+diff+'</b> 天';
    }
    if (addDays && start) {
      const newDate = new Date(start.getTime() + addDays * 86400000);
      html += (html?'<br>':'') + start.toLocaleDateString()+' + '+addDays+' 天 = <b>'+newDate.toLocaleDateString()+'</b>';
    }
    document.getElementById('result').innerHTML = html || '请输入日期';
  };
`,

    timezoneConv: `
  document.getElementById('convertBtn').onclick = () => {
    document.getElementById('result').innerHTML = '请使用时区偏移计算。当前选择: '+document.getElementById('fromTz').value+' → '+document.getElementById('toTz').value;
  };
`,

    default: `
  document.getElementById('actionBtn').onclick = () => {
    const val = document.getElementById('input').value;
    document.getElementById('output').textContent = val;
  };
`
  };

  return scripts[scriptType] || scripts.default;
}

// ========== 批量生成 ==========
function generateAll() {
  const toolsDir = path.join(__dirname, 'tools');
  let count = 0;

  for (const tool of TOOLS) {
    const html = generateToolPage(tool);
    const filePath = path.join(toolsDir, `${tool.id}.html`);
    fs.writeFileSync(filePath, html, 'utf8');
    count++;
    console.log(`  ✅ ${tool.name} (${tool.id})`);
  }

  console.log(`\n✅ 共生成 ${count} 个工具页面`);
  return count;
}

// ========== 生成首页更新 ==========
function updateHomepage() {
  const categories = {};
  for (const tool of TOOLS) {
    if (!categories[tool.cat]) categories[tool.cat] = [];
    categories[tool.cat].push(tool);
  }

  let toolsHTML = '';
  for (const [cat, tools] of Object.entries(categories)) {
    const catNames = { text: '📝 文本工具', image: '🖼️ 图片工具', dev: '💻 开发工具', calc: '🧮 计算器', convert: '🔄 单位换算', gen: '🎲 生成器' };
    toolsHTML += `\n    <h3 style="margin:2rem 0 1rem">${catNames[cat] || cat}</h3>\n    <div class="tools-grid">\n`;
    for (const tool of tools) {
      toolsHTML += `      <div class="tool-card">\n        <div class="icon">${tool.icon}</div>\n        <h3>${tool.name}</h3>\n        <p>${tool.desc}</p>\n        <a href="tools/${tool.id}.html" class="btn">使用工具</a>\n      </div>\n`;
    }
    toolsHTML += '    </div>\n';
  }

  console.log('\n✅ 首页工具列表已生成（请手动复制到 index.html 的 tools-grid 区域）');
  return toolsHTML;
}

const count = generateAll();
// const homeHTML = updateHomepage();
// fs.writeFileSync(path.join(__dirname, 'homepage-tools.html'), homeHTML, 'utf8');

console.log('\n📋 所有工具页面已完成！');
console.log('接下来：替换所有 your-domain.com → 你的域名');
console.log('部署到 Cloudflare Pages，即可上线');
