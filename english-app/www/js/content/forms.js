/*
 * CÁC DẠNG BẤT QUY TẮC của từ (dùng khi tra nghĩa, tìm từ trong câu, chấm bài viết và kiểm tra nội dung).
 *   plural: số nhiều của danh từ · verb: quá khứ rồi quá khứ phân từ (giống nhau thì ghi một lần) · comp: so sánh hơn, so sánh nhất
 * Các dạng theo quy tắc (-s, -es, -ies, -ing, -ed, -er, -est, -ly) không cần ghi: xem Core.baseForms và Gen.forms.
 */
(function () {
  const D = (window.COURSE_DATA = window.COURSE_DATA || { lessons: [], grammar: [] });
  // "từ gốc: dạng dạng, từ gốc: dạng" → { 'từ gốc': ['dạng', 'dạng'] }
  const T = (s) => Object.fromEntries(s.split(',').map((x) => { const [k, v] = x.split(':'); return [k.trim(), v.trim().split(/\s+/)]; }));
  D.irregular = {
    plural: T(`man: men, woman: women, child: children, person: people, tooth: teeth, foot: feet, mouse: mice, goose: geese, knife: knives, wife: wives,
      life: lives, wolf: wolves, shelf: shelves, half: halves, thief: thieves, scarf: scarves, leaf: leaves, loaf: loaves, calf: calves, self: selves,
      sheep: sheep, fish: fish, deer: deer, aircraft: aircraft, spacecraft: spacecraft, species: species, series: series, businessman: businessmen,
      crisis: crises, thesis: theses, hypothesis: hypotheses, synthesis: syntheses, analysis: analyses, basis: bases, oasis: oases, diagnosis: diagnoses,
      nebula: nebulae, supernova: supernovae, cactus: cacti, stimulus: stimuli, phenomenon: phenomena, criterion: criteria, medium: media, datum: data,
      metamorphosis: metamorphoses, curriculum: curricula, hero: heroes, potato: potatoes, tomato: tomatoes, quiz: quizzes`),
    verb: T(`be: was were been, become: became become, begin: began begun, bend: bent, bet: bet, bind: bound, bite: bit bitten, bleed: bled, blow: blew blown,
      break: broke broken, bring: brought, build: built, burn: burnt, burst: burst, buy: bought, catch: caught, choose: chose chosen, come: came come,
      cost: cost, creep: crept, cut: cut, deal: dealt, dig: dug, do: did done, draw: drew drawn, dream: dreamt, drink: drank drunk, drive: drove driven,
      eat: ate eaten, fall: fell fallen, feed: fed, feel: felt, fight: fought, find: found, flee: fled, fly: flew flown, forbid: forbade forbidden,
      forget: forgot forgotten, forgive: forgave forgiven, freeze: froze frozen, get: got gotten, give: gave given, go: went gone, grow: grew grown,
      hang: hung, have: had, hear: heard, hide: hid hidden, hit: hit, hold: held, hurt: hurt, keep: kept, kneel: knelt, know: knew known, lay: laid,
      lead: led, lean: leant, leap: leapt, learn: learnt, leave: left, lend: lent, let: let, lie: lay lain, light: lit, lose: lost, make: made, mean: meant,
      meet: met, overcome: overcame overcome, pay: paid, plead: pled, put: put, quit: quit, read: read, ride: rode ridden, ring: rang rung, rise: rose risen,
      run: ran run, say: said, see: saw seen, seek: sought, sell: sold, send: sent, set: set, sew: sewed sewn, shake: shook shaken, shine: shone,
      shoot: shot, show: showed shown, shrink: shrank shrunk, shut: shut, sing: sang sung, sink: sank sunk, sit: sat, sleep: slept, slide: slid,
      smell: smelt, speak: spoke spoken, spend: spent, spill: spilt, spin: spun, split: split, spread: spread, spring: sprang sprung, stand: stood,
      steal: stole stolen, stick: stuck, sting: stung, strike: struck, swear: swore sworn, sweep: swept, swell: swelled swollen, swim: swam swum,
      swing: swung, take: took taken, teach: taught, tear: tore torn, tell: told, think: thought, throw: threw thrown, understand: understood,
      upset: upset, wake: woke woken, wear: wore worn, weave: wove woven, weep: wept, win: won, wind: wound, withdraw: withdrew withdrawn, write: wrote written`),
    comp: T('good: better best, bad: worse worst, far: farther farthest further furthest, little: less least, many: more most, much: more most, well: better best, badly: worse worst'),
  };
  // Danh từ không đếm được: không đi với a / an (dùng khi chấm câu tự viết, xem articles trong js/gen.js)
  D.uncountable = `water milk bread rice juice sugar salt food meat money cash music homework work information news advice luggage traffic weather
    furniture equipment knowledge evidence research software hardware data electricity energy power pollution oil gas gold silver wood paper plastic glass
    metal air oxygen soil sand dust smoke fire ice rain snow sunlight art history science justice poverty wealth health happiness courage patience honesty
    wisdom luck freedom peace progress traffic education employment unemployment inflation insurance machinery jewelry clothing butter cheese honey flour
    chocolate pepper oil sauce hair love fun nature behavior literature poetry technology medicine housework`.trim().split(/\s+/);
  // Tra ngược: dạng → [[từ gốc, loại], …]. past: quá khứ (hoặc quá khứ và phân từ giống nhau) · part: chỉ là quá khứ phân từ
  const BACK = new Map();
  const put = (form, base, kind) => { if (form !== base) { if (!BACK.has(form)) BACK.set(form, []); BACK.get(form).push([base, kind]); } };
  Object.entries(D.irregular.plural).forEach(([b, f]) => f.forEach((x) => put(x, b, 's')));
  Object.entries(D.irregular.verb).forEach(([b, f]) => f.forEach((x, i) => put(x, b, i && i === f.length - 1 ? 'part' : 'past')));
  Object.entries(D.irregular.comp).forEach(([b, f]) => f.forEach((x) => put(x, b, 'comp')));
  // Từ gốc có thể có của một dạng từ (chữ thường): made → [['make', 'past']] · bigger → [['bigge', 'comp'], ['bigg', 'comp'], ['big', 'comp']]
  // Loại: s (số nhiều, he/she/it) · ing · ed · past · part · comp (-er, -est) · ly · own ('s). Nơi gọi tự kiểm tra từ gốc có thật hay không.
  D.baseForms = (t) => {
    const out = (BACK.get(t) || []).slice();
    const cut = (n, tail, kind) => { const b = t.slice(0, t.length - n) + tail; if (b.length > 1) out.push([b, kind]); };
    const twin = (n) => t[t.length - n - 1] === t[t.length - n - 2]; // chữ cuối được gấp đôi: stopped, bigger, swimming
    if (/'s$/.test(t)) cut(2, '', 'own');
    if (/ies$/.test(t)) cut(3, 'y', 's');
    if (/es$/.test(t)) cut(2, '', 's');
    if (/[^s]s$/.test(t)) cut(1, '', 's');
    if (/ied$/.test(t)) cut(3, 'y', 'ed');
    if (/ed$/.test(t)) { cut(1, '', 'ed'); cut(2, '', 'ed'); if (twin(2)) cut(3, '', 'ed'); }
    if (/ing$/.test(t)) { cut(3, '', 'ing'); cut(3, 'e', 'ing'); if (twin(3)) cut(4, '', 'ing'); if (/ying$/.test(t)) cut(4, 'ie', 'ing'); }
    if (/ier$/.test(t)) cut(3, 'y', 'comp');
    if (/iest$/.test(t)) cut(4, 'y', 'comp');
    if (/er$/.test(t)) { cut(1, '', 'comp'); cut(2, '', 'comp'); if (twin(2)) cut(3, '', 'comp'); }
    if (/est$/.test(t)) { cut(2, '', 'comp'); cut(3, '', 'comp'); if (twin(3)) cut(4, '', 'comp'); }
    if (/ily$/.test(t)) cut(3, 'y', 'ly');
    if (/ly$/.test(t)) { cut(2, '', 'ly'); cut(1, 'e', 'ly'); if (/ally$/.test(t)) cut(4, '', 'ly'); }
    return out;
  };
})();
