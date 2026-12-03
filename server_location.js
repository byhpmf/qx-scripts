if ($response.statusCode != 200) {
  $done(null);
}
let obj = JSON.parse($response.body);
const ip = obj['query'] || "未知IP";
let isp = obj['isp'] || obj['org'] || obj['as'] || "未知服务商";
if (isp === obj['as']) {
  isp = isp.replace(/^AS\d+\s+/i, '');
}
let title = ip + '｜' + isp;
let subtitle = '';
let description = 'IP：' + ip + '\n' + '服务商：' + isp;
$done({ title, subtitle, ip, description });
