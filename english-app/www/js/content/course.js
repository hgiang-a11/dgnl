/* Ghép nội dung các cấp thành window.COURSE. Thêm cấp mới: tạo file a2.js rồi thêm vào index.html. */
(function () {
  const D = window.COURSE_DATA || { lessons: [], grammar: [] };
  D.lessons.sort((a, b) => a.no - b.no);
  window.COURSE = {
    phases: [
      { id: 'A0', name: 'A0 · Làm quen', desc: 'Chào hỏi, số đếm, màu sắc, đồ vật, con vật', color: '#34d17a' },
      { id: 'A1', name: 'A1 · Sơ cấp', desc: 'Thói quen, nơi chốn, mua sắm, hỏi đáp, quá khứ đơn giản', color: '#3d8bff' },
      { id: 'A2', name: 'A2 · Tiền trung cấp', desc: 'Sắp có', color: '#8b5cf6', soon: true },
      { id: 'B1', name: 'B1 · Trung cấp', desc: 'Sắp có', color: '#f59e0b', soon: true },
      { id: 'B2', name: 'B2 · Trung cao cấp', desc: 'Sắp có', color: '#f97316', soon: true },
      { id: 'C1', name: 'C1 · Cao cấp', desc: 'Sắp có', color: '#ef4444', soon: true },
      { id: 'C2', name: 'C2 · Thành thạo', desc: 'Sắp có', color: '#ec4899', soon: true },
    ],
    lessons: D.lessons,
    grammar: D.grammar,
    cases: D.cases || [], // vụ án của tab Truyện (cases-a0.js … cases-c2.js)
    caseWords: D.caseWords || {}, // nghĩa các từ hay gặp trong vụ án từ A2 trở lên (cases-gloss.js)
    talks: D.talks || [],
    drills: D.drills || {}, // câu luyện ngữ pháp của sao 2 và sao 3 (drills.js)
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
    },
  };
})();
