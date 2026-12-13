// Self-building product mocks. [data-at] switches an element on at that beat position (0..3), [data-to] switches it off.
const row = (at, a, b, dup) => `<li data-at="${at}" class="${dup ? 'dup' : 'keep'}"><i></i><b>${a}</b><span>${b}</span></li>`;
export default [
  `<div class="m m-notify">
    <div class="m-h"><b>Alert stream</b><span data-at="0" data-to="1">unfiltered</span><span data-at="1" data-to="2">filtering</span><span data-at="2">1 alert</span></div>
    <ol class="steps">${['Threshold', 'Deduplicate', 'Correlate', 'Classify'].map((s, i) => `<li data-at="${1.1 + i * .18}">${s}</li>`).join('')}</ol>
    <ul class="alerts">
      ${row(0.05, 'Pump 04 temperature high', 'now', 0)}${row(.17, 'Pump 04 temperature high', 'repeat', 1)}${row(.29, 'Pump 04 back to normal', 'flip-flop', 1)}${row(.41, 'Pump 04 temperature high', 'repeat', 1)}${row(.53, 'Valve 11 signal lost', 'false positive', 1)}${row(.65, 'Pump 04 temperature high', 'repeat', 1)}
    </ul>
    <div class="esc" data-at="2.05"><h4>Critical <em>Pump 04 temperature</em></h4><ol><li data-at="2.2">Operator<small>SMS</small></li><li data-at="2.4">Supervisor<small>Email</small></li><li data-at="2.6">Admin<small>Email, SMS</small></li></ol></div>
  </div>`,
  `<div class="m m-gw">
    <div class="m-h"><b>Incoming</b><span>raw bytes</span></div>
    <div class="lanes">${[['MQTT', '7B 22 74 22 3A 37 32'], ['TCP', '02 1A 05 E6 00 58 03'], ['UDP', 'A5 01 0C 48 12 5E FF']].map((l, i) => `<div data-at="${.1 + i * .22}"><b>${l[0]}</b><code>${l[1]}</code><i></i></div>`).join('')}</div>
    <div class="dec" data-at="1.05"><div><small>Raw, kept</small><code>02 1A 05 E6<br>00 58 03</code></div><div data-at="1.35"><small>Decoded</small><code>{ rpm: <b>1510</b>,<br>&nbsp; battery: <b>88</b> }</code></div></div>
    <div class="rel" data-at="2.05"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="33"/><circle class="arc" cx="40" cy="40" r="33" pathLength="100"/><text x="40" y="46">95%</text></svg><div><h4>Delivery reliability</h4><p data-at="2.4">Replayed 1 message with the new parser</p></div></div>
  </div>`,
  `<div class="m m-mail">
    <div class="m-h"><b>Inbound mail</b><span data-at="0" data-to="1">blocked</span><span data-at="1" data-to="2">applying</span><span data-at="2">verified</span></div>
    <div class="flow">${['SES', 'S3 + KMS', 'Backend'].map((s, i) => `<div data-at="${2.1 + i * .22}"><b>${s}</b></div>`).join('<i></i>')}</div>
    <div class="term"><div data-at="0.1" data-to="1"><p>PUT object to S3</p><p data-at=".35"><strong>AccessDenied</strong></p><p data-at=".55">explicit deny in a service control policy</p><p data-at=".75">encryption header missing</p></div>
    <div data-at="1" ><p>$ terraform plan</p><p data-at="1.2">+ SES receipt rule</p><p data-at="1.35">+ encrypted S3 bucket</p><p data-at="1.5">+ SSM parameters</p><p data-at="1.65">+ read-only IAM policy</p><p data-at="1.82">$ terraform apply <strong>complete</strong></p></div></div>
    <p class="ok" data-at="2.6">Mail received, stored encrypted and processed</p>
  </div>`,
];
