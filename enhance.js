/* Sangeetha Driving School - design add-on. Inline SVG only: no extra requests. */
(function () {
  /* ---- shared gradients + realistic accessory symbols (defined once, reused with <use>) ---- */
  const defs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="x-m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f2f4f7"/><stop offset=".35" stop-color="#8b919c"/><stop offset=".7" stop-color="#2a2e37"/><stop offset="1" stop-color="#a3a9b4"/></linearGradient>
<linearGradient id="x-r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e04a3f"/><stop offset=".55" stop-color="#a81d15"/><stop offset="1" stop-color="#4d0907"/></linearGradient>
<linearGradient id="x-k" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a3e48"/><stop offset="1" stop-color="#090a0d"/></linearGradient>
<linearGradient id="x-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4b667d"/><stop offset=".5" stop-color="#0f1620"/><stop offset="1" stop-color="#34495e"/></linearGradient>

<symbol id="x-steer" viewBox="0 0 200 200">
<circle cx="100" cy="100" r="93" fill="none" stroke="url(#x-m)" stroke-width="1.5" opacity=".7"/>
<circle cx="100" cy="100" r="85" fill="none" stroke="url(#x-k)" stroke-width="17"/>
<circle cx="100" cy="100" r="85" fill="none" stroke="#cf3b31" stroke-width="1.6" stroke-dasharray="4 5"/>
<path d="M17 100Q58 110 80 110H120Q142 110 183 100L178 124Q142 130 122 136H78Q58 130 22 124Z" fill="url(#x-k)" stroke="#4a4f5b"/>
<path d="M82 136L90 184H110L118 136Z" fill="url(#x-k)" stroke="#4a4f5b"/>
<circle cx="100" cy="112" r="25" fill="url(#x-k)" stroke="url(#x-m)" stroke-width="3"/>
<path d="M92 112l8-9 8 9-8 9z" fill="#cf3b31"/>
</symbol>

<symbol id="x-tyre" viewBox="0 0 200 200">
<circle cx="100" cy="100" r="97" fill="url(#x-k)"/>
<circle cx="100" cy="100" r="90" fill="none" stroke="#000" stroke-width="11" stroke-dasharray="7 5" opacity=".6"/>
<circle cx="100" cy="100" r="95" fill="none" stroke="#454a56" stroke-width="1"/>
<circle cx="100" cy="100" r="66" fill="#0b0c10"/>
<circle cx="100" cy="100" r="72" fill="none" stroke="#2a2d36" stroke-width="1" stroke-dasharray="2 4"/>
<circle cx="100" cy="100" r="58" fill="url(#x-m)"/>
<circle cx="100" cy="100" r="47" fill="#12141a"/>
<g fill="url(#x-m)"><path id="x-sp" d="M100 100L91 54Q100 49 109 54Z"/>
<use href="#x-sp" transform="rotate(72 100 100)"/><use href="#x-sp" transform="rotate(144 100 100)"/>
<use href="#x-sp" transform="rotate(216 100 100)"/><use href="#x-sp" transform="rotate(288 100 100)"/></g>
<circle cx="100" cy="100" r="13" fill="url(#x-m)"/><circle cx="100" cy="100" r="5" fill="#cf3b31"/>
</symbol>

<symbol id="x-door" viewBox="0 0 320 210">
<path d="M8 198V98Q8 84 22 80L64 72L92 24Q96 18 104 18H236Q246 18 250 26L284 86Q290 96 290 108V198Z" fill="url(#x-r)"/>
<path d="M82 80L102 38Q104 34 109 34H230Q235 34 238 38L268 80Z" fill="url(#x-g)"/>
<path d="M100 76L116 42" stroke="#fff" stroke-opacity=".22" stroke-width="7"/>
<path d="M16 84H284" stroke="url(#x-m)" stroke-width="3.5"/>
<path d="M16 142Q150 130 284 142" stroke="#fff" stroke-opacity=".25" fill="none" stroke-width="1.5"/>
<path d="M16 114Q150 102 284 114" stroke="#fff" stroke-opacity=".14" fill="none" stroke-width="8"/>
<path d="M150 90V196" stroke="#000" stroke-opacity=".35" stroke-width="1.5"/>
<rect x="188" y="97" width="60" height="20" rx="10" fill="#000" opacity=".35"/>
<rect x="194" y="102" width="46" height="9" rx="4.5" fill="url(#x-m)"/>
<path d="M66 66L42 62Q30 62 30 71Q30 80 44 80L68 78Z" fill="url(#x-r)" stroke="#000" stroke-opacity=".5"/>
<rect x="8" y="186" width="282" height="12" fill="#0a0b0e"/>
</symbol>

<symbol id="x-gear" viewBox="0 0 120 220">
<path d="M38 60Q38 8 60 8Q82 8 82 60Q82 78 60 78Q38 78 38 60Z" fill="url(#x-k)" stroke="#4a4f5b"/>
<path d="M50 22V50M70 22V50M50 36H70" stroke="#b8bcc6" stroke-width="2.2"/>
<rect x="43" y="72" width="34" height="7" rx="2" fill="#cf3b31"/>
<rect x="54" y="79" width="12" height="55" fill="url(#x-m)"/>
<path d="M28 192L48 130H72L92 192Z" fill="url(#x-k)" stroke="#4a4f5b"/>
<path d="M35 172H85M41 152H79" stroke="#cf3b31" stroke-width="1.5" stroke-dasharray="3 3"/>
<rect x="16" y="190" width="88" height="15" rx="4" fill="url(#x-m)"/>
</symbol>

<symbol id="x-pedals" viewBox="0 0 300 160">
<g><rect x="30" y="100" width="30" height="50" fill="url(#x-m)"/>
<rect x="10" y="26" width="70" height="86" rx="8" fill="url(#x-m)"/><rect x="15" y="31" width="60" height="76" rx="5" fill="url(#x-k)"/>
<path d="M18 46H72M18 60H72M18 74H72M18 88H72" stroke="#6a707c" stroke-width="3"/></g>
<g><rect x="125" y="100" width="30" height="50" fill="url(#x-m)"/>
<rect x="105" y="26" width="70" height="86" rx="8" fill="url(#x-m)"/><rect x="110" y="31" width="60" height="76" rx="5" fill="url(#x-k)"/>
<path d="M113 46H167M113 60H167M113 74H167M113 88H167" stroke="#6a707c" stroke-width="3"/><rect x="110" y="31" width="60" height="7" fill="#cf3b31"/></g>
<g transform="rotate(8 235 80)"><rect x="228" y="100" width="14" height="56" fill="url(#x-m)"/>
<rect x="212" y="10" width="46" height="110" rx="9" fill="url(#x-m)"/><rect x="217" y="15" width="36" height="100" rx="5" fill="url(#x-k)"/>
<path d="M220 30H250M220 44H250M220 58H250M220 72H250M220 86H250M220 100H250" stroke="#6a707c" stroke-width="3"/></g>
</symbol>

<symbol id="x-mirror" viewBox="0 0 170 120">
<path d="M150 68L166 104L128 112Z" fill="url(#x-k)"/>
<path d="M14 60Q14 18 68 16H128Q150 16 150 40V70Q150 98 124 98H58Q14 98 14 60Z" fill="url(#x-r)"/>
<path d="M26 58Q26 30 68 28H126Q140 28 140 42V68Q140 86 122 86H60Q26 86 26 58Z" fill="url(#x-g)"/>
<path d="M48 82L92 30" stroke="#fff" stroke-opacity=".18" stroke-width="9"/>
</symbol>

<symbol id="x-lplate" viewBox="0 0 100 100">
<rect x="5" y="5" width="90" height="90" rx="9" fill="#f1f1ea" stroke="url(#x-m)" stroke-width="3"/>
<path d="M33 20H50V66H72V80H33Z" fill="#cf3b31"/>
<circle cx="14" cy="14" r="2.5" fill="#777"/><circle cx="86" cy="14" r="2.5" fill="#777"/><circle cx="14" cy="86" r="2.5" fill="#777"/><circle cx="86" cy="86" r="2.5" fill="#777"/>
</symbol>
</defs></svg>`;
  document.body.insertAdjacentHTML('afterbegin', defs);

  /* ---- "How it works" flow section (reference-style layout, driving content) ---- */
  const L = [['📄', "Learner's licence", 'L.L.R. forms and slot booking'], ['🚦', 'Road signs & rules', 'Theory and mock questions'],
            ['🚗', 'Practice driving', 'Dual-control car, daily lessons'], ['🏁', 'RTO driving test', 'Mock test, then the real one']];
  const C = ['Enrolled', 'Learning', 'Test booked', 'Licence ready'];
  const ly = [55, 165, 275, 385], my = [195, 212, 228, 245];
  const lines = ly.map((y, i) => `M300 ${y}C350 ${y} 340 ${my[i]} 388 ${my[i]}`)
    .concat(ly.map((y, i) => `M612 ${my[i]}C660 ${my[i]} 650 ${y} 700 ${y}`));
  const flow = `<section id="flow" class="flow">
<div class="rv"><h2>Stop waiting.<em>Start driving.</em></h2>
<p class="sub">We handle the forms, the practice and the test booking, so you can focus on the road.</p></div>
<div class="fl-stage rv">
<svg class="fl-lines" viewBox="0 0 1000 440" preserveAspectRatio="none" aria-hidden="true">
<g class="g">${lines.map(d => `<path d="${d}"/>`).join('')}</g><g class="d">${lines.map(d => `<path d="${d}"/>`).join('')}</g></svg>
<div class="fl-l">${L.map(t => `<div class="fl-t"><i>${t[0]}</i><div>${t[1]}<small>${t[2]}</small></div></div>`).join('')}</div>
<div class="fl-core"><svg viewBox="0 0 320 92" role="img" aria-label="Red training car"><use href="#car"/></svg><b>Your training car</b></div>
<div class="fl-p"><div class="fl-ck">${C.map(c => `<div><span>✓</span>${c}</div>`).join('')}</div>
<div class="fl-ch"><div><svg viewBox="0 0 90 50" aria-hidden="true"><g fill="#cf3b31"><rect x="4" y="34" width="9" height="14" rx="1.5"/><rect x="19" y="27" width="9" height="21" rx="1.5"/><rect x="34" y="31" width="9" height="17" rx="1.5"/><rect x="49" y="20" width="9" height="28" rx="1.5"/><rect x="64" y="11" width="9" height="37" rx="1.5"/><rect x="78" y="2" width="9" height="46" rx="1.5"/></g></svg></div>
<div><svg viewBox="0 0 80 80" role="img" aria-label="4.7 out of 5 rating"><circle cx="40" cy="40" r="30" fill="none" stroke="#2a2f3b" stroke-width="10"/><circle cx="40" cy="40" r="30" fill="none" stroke="#cf3b31" stroke-width="10" stroke-dasharray="177 188.5" transform="rotate(-90 40 40)"/><text x="40" y="46" text-anchor="middle" fill="#fff" font-size="17" font-weight="700">4.7★</text></svg></div></div></div>
</div></section>`;
  const strip = document.querySelector('.strip');
  strip.insertAdjacentHTML('afterend', flow);
  const fs = document.getElementById('flow');
  const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io2.unobserve(e.target) } }), { threshold: .15 });
  fs.querySelectorAll('.rv').forEach(e => io2.observe(e));

  /* ---- background accessories, one pair per section (order: flow, about, courses, fleet, steps, reviews, rto, contact) ---- */
  const W = (a, b) => `width:clamp(${a}px,${b}vw,${a * 2}px)`;
  const cfg = [
    [['x-tyre', `left:-70px;bottom:-60px;${W(150, 22)};transform:rotate(-14deg)`], ['x-mirror', `right:3%;top:20px;${W(100, 12)};transform:rotate(8deg)`]],
    [['x-steer', `right:-70px;top:30px;${W(170, 26)};transform:rotate(-18deg)`], ['x-gear', `left:2%;bottom:20px;${W(60, 7)}`]],
    [['x-pedals', `right:3%;bottom:20px;${W(170, 24)}`], ['x-lplate', `left:2%;top:20px;${W(60, 7)};transform:rotate(-10deg)`]],
    [['x-door', `left:-40px;top:40px;${W(200, 30)};transform:rotate(-4deg)`], ['x-tyre', `right:-60px;bottom:-40px;${W(150, 22)};transform:rotate(20deg)`]],
    [['x-steer', `left:-80px;bottom:-60px;${W(160, 24)};transform:rotate(12deg)`], ['x-mirror', `right:4%;top:24px;${W(100, 12)};transform:rotate(-6deg)`]],
    [['x-tyre', `right:-60px;top:-30px;${W(150, 22)};transform:rotate(10deg)`], ['x-lplate', `left:3%;bottom:30px;${W(60, 7)};transform:rotate(8deg)`]],
    [['x-door', `right:-50px;bottom:20px;${W(200, 28)};transform:rotate(3deg)`], ['x-gear', `left:3%;top:30px;${W(60, 7)}`]],
    [['x-steer', `left:-70px;bottom:-40px;${W(160, 22)};transform:rotate(-10deg)`], ['x-pedals', `left:40%;top:10px;${W(150, 18)}`]]
  ];
  document.querySelectorAll('section').forEach((s, i) => {
    const c = cfg[i]; if (!c) return;
    s.insertAdjacentHTML('afterbegin', `<div class="deco" aria-hidden="true">${c.map(a =>
      `<svg viewBox="${a[0] === 'x-door' ? '0 0 320 210' : a[0] === 'x-gear' ? '0 0 120 220' : a[0] === 'x-pedals' ? '0 0 300 160' : a[0] === 'x-mirror' ? '0 0 170 120' : '0 0 200 200'}" style="${a[1]}"><use href="#${a[0]}"/></svg>`).join('')}</div>`);
  });
})();