/* Ghép nội dung các cấp thành window.COURSE. Cấp chưa có bài nào thì tự hiện "Sắp có" (soon). Cách viết thêm bài: docs/PROMPT_TAO_NOI_DUNG.md */
(function () {
  const D = window.COURSE_DATA || { lessons: [], grammar: [] };
  D.lessons.sort((a, b) => a.no - b.no);
  window.COURSE = {
    phases: [
      { id: 'A0', name: 'A0 · Làm quen', desc: 'Chào hỏi, số đếm, màu sắc, đồ vật, con vật', color: '#34d17a' },
      { id: 'A1', name: 'A1 · Sơ cấp', desc: 'Thói quen, nơi chốn, mua sắm, hỏi đáp, quá khứ đơn giản', color: '#3d8bff' },
      { id: 'A2', name: 'A2 · Tiền trung cấp', desc: 'Nhà bếp, sức khỏe, thành phố, du lịch, quá khứ và dự định', color: '#8b5cf6' },
      { id: 'B1', name: 'B1 · Trung cấp', desc: 'Công việc, tiền bạc, sân bay, tin tức, hiện tại hoàn thành, câu bị động', color: '#f59e0b' },
      { id: 'B2', name: 'B2 · Trung cao cấp', desc: 'Kinh doanh, công nghệ, y tế, luật pháp, câu điều kiện, câu ghép', color: '#f97316' },
      { id: 'C1', name: 'C1 · Cao cấp', desc: 'Tài chính, khoa học, xã hội, văn học, ôn lại ngữ pháp B1–B2', color: '#ef4444' },
      { id: 'C2', name: 'C2 · Thành thạo', desc: 'Học thuật, triết học, nghệ thuật, từ ngữ tinh tế, ôn lại ngữ pháp B2', color: '#ec4899' },
    ].map((p) => (D.lessons.some((l) => l.phase === p.id) ? p : Object.assign(p, { desc: 'Sắp có', soon: true }))),
    lessons: D.lessons,
    grammar: D.grammar,
    cases: D.cases || [], // vụ án của tab Truyện (cases-a0.js … cases-c2.js)
    caseWords: D.caseWords || {}, // nghĩa các từ hay gặp trong vụ án từ A2 trở lên (cases-gloss.js)
    talks: D.talks || [],
    drills: D.drills || {}, // câu luyện ngữ pháp của sao 2 và sao 3 (drills.js)
    bank: D.bank || {}, // kho từ theo trình độ (bank.js): từ của rương thưởng mỗi ngày
    irregular: D.irregular, uncountable: D.uncountable, baseForms: D.baseForms, // các dạng của từ (forms.js)
    pos: D.pos || {},
    posNames: D.posNames || {},
    names: ['lan', 'nam', 'mai', 'minh', 'tom', 'lucky', 'mimi'],
    // Nghĩa của từ nối, từ ngữ pháp, từ bổ sung (chạm vào từ trong bài đọc để xem)
    gloss: {
      my: 'của tôi', your: 'của bạn', what: 'gì, cái gì', and: 'và', too: 'cũng', nice: 'dễ thương, vui', to: 'đến, để', meet: 'gặp',
      love: 'yêu, rất thích', how: 'thế nào, bao nhiêu', color: 'màu sắc', favorite: 'yêu thích', room: 'căn phòng', look: 'nhìn',
      animal: 'động vật', but: 'nhưng', day: 'ngày', year: 'năm', old: 'tuổi, cũ', week: 'tuần', or: 'hoặc, hay', time: 'thời gian, giờ',
      of: 'của', i: 'tôi', am: 'là, thì', you: 'bạn', are: 'là, thì', he: 'anh ấy, cậu ấy', is: 'là, thì', she: 'cô ấy, bạn ấy', it: 'nó',
      we: 'chúng tôi, chúng ta', they: 'họ, chúng nó', this: 'đây, cái này', that: 'kia, cái đó', a: 'một', an: 'một', the: 'cái, con (đã biết)',
      in: 'trong, ở, vào', on: 'trên, vào (thứ)', at: 'ở, lúc', there: 'ở đó; có (There is/are)', can: 'có thể', "can't": 'không thể',
      with: 'với, bằng', go: 'đi', these: 'những cái này', those: 'những cái kia', her: 'của cô ấy', his: 'của anh ấy', our: 'của chúng tôi',
      their: 'của họ', not: 'không', "isn't": 'không phải, không', "aren't": 'không phải, không', "i'm": 'tôi là, tôi đang', by: 'bằng (phương tiện)',
      do: 'làm; dùng để hỏi', does: 'làm; dùng để hỏi', "don't": 'không (làm gì)', "doesn't": 'không (làm gì)', some: 'một vài, một ít',
      any: 'nào, chút nào', have: 'có', has: 'có', for: 'cho, để, trong (bao lâu)', now: 'bây giờ', was: 'đã là, đã ở', were: 'đã là, đã ở',
      "wasn't": 'đã không', "weren't": 'đã không', its: 'của nó', good: 'tốt, giỏi', morning: 'buổi sáng', then: 'rồi, sau đó',
      // Bài 26 trở đi: từ ngữ pháp và các từ nằm trong một cụm (light bulb, scuba diving…)
      be: 'thì, là, ở', been: 'đã, từng (của be)', get: 'nhận, lấy; trở nên', so: 'vì vậy; rất', as: 'như, bằng; khi', from: 'từ', would: 'sẽ, muốn (would like)', could: 'có thể, đã có thể', might: 'có lẽ, có thể',
      unless: 'trừ khi', none: 'không cái nào, không ai', nor: 'cũng không (neither … nor)', rather: 'thích … hơn (would rather)', spite: 'mặc dù (in spite of)', due: 'do, vì (due to)', thanks: 'cảm ơn; nhờ có (thanks to)', thank: 'cảm ơn',
      left: 'bên trái; đã rời đi, để lại (của leave)', found: 'đã tìm thấy (của find); thành lập', saw: 'đã nhìn thấy (của see); cái cưa', born: 'được sinh ra', noon: '12 giờ trưa', melt: 'tan chảy', sing: 'hát',
      post: 'bưu điện (post office)', japan: 'nước Nhật', log: 'đăng nhập (log in)', cart: 'xe đẩy', 'three-hour': 'dài ba giờ', vacuum: 'hút bụi', cleaner: 'máy làm sạch; sạch hơn', machine: 'máy', bulb: 'bóng đèn',
      solar: 'thuộc về mặt trời', panel: 'tấm', turbine: 'tua-bin (máy phát điện nhờ gió, nước)', dioxide: 'khí CO₂ (carbon dioxide)', unpopular: 'không được ưa thích', scuba: 'lặn có bình khí (scuba diving)', diving: 'lặn',
      stock: 'cổ phiếu', coral: 'san hô', reef: 'rạn (san hô)',
    },
  };
})();
