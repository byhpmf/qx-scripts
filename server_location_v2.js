if ($response.statusCode != 200) {
  $done(null);
}
let obj = JSON.parse($response.body);
const ip = obj['query'] || "未知IP";
let isp = obj['isp'] || obj['org'] || obj['as'] || "未知服务商";
if (isp === obj['as']) {
  isp = isp.replace(/^AS\d+\s+/i, '');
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
let subtitle = ip + '｜' + isp;
let description = '国家地区：' + place + '\n' + 'IP：' + ip + '\n' + '服务商：' + isp;
$done({ title, subtitle, ip, description });
