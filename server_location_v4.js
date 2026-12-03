if ($response.statusCode != 200) {
  $done(null);
}
let obj = JSON.parse($response.body);
const ip = obj['query'] || "未知IP";
let isp = obj['isp'] || obj['org'] || obj['as'] || "未知服务商";
if (isp === obj['as']) {
  isp = isp.replace(/^AS\d+\s+/i, '');
}
let short = isp;
let suffix = /[,\s]+(Corporation|Incorporated|Inc\.?|Corp\.?|Company|Co\.?|Ltd\.?|Limited|LLC|L\.L\.C\.|GmbH|B\.V\.|Pte\.?|S\.A\.?|AG|PLC|Holdings?|Group|International|Technologies|Technology|Telecommunications?|Networks?|Communications?)\.?$/i;
while (suffix.test(short)) {
  short = short.replace(suffix, '');
}
short = short.replace(/[,\s]+$/, '') || isp;
if (/^hong kong broadband/i.test(short)) {
  short = 'HKBN';
}
if (short.length > 16) {
  let cut = short.slice(0, 16);
  let sp = cut.lastIndexOf(' ');
  short = sp >= 8 ? cut.slice(0, sp) : cut;
}
let flag = '';
let code = (obj['countryCode'] || '').toUpperCase();
if (code === 'TW') {
  flag = '🇨🇳';
} else if (/^[A-Z]{2}$/.test(code)) {
  flag = String.fromCodePoint(...[...code].map(c => 127397 + c.charCodeAt(0)));
}
let country = obj['country'] || "未知地区";
let city = obj['city'] || '';
if (/^[a-zA-Z\s.\-]+$/.test(city)) {
  city = obj['regionName'] || '';
}
let place = city && city !== country ? country + ' ' + city : country;
let title = flag ? flag + ' ' + place : place;
let subtitle = ip + '｜' + short;
let description = '国家地区：' + place + '\n' + 'IP：' + ip + '\n' + '服务商：' + isp;
$done({ title, subtitle, ip, description });
