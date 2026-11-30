/* Ghép nội dung các cấp thành window.COURSE. Thêm cấp mới: tạo file a2.js rồi thêm vào index.html. */
(function () {
  const D = window.COURSE_DATA || { lessons: [], grammar: [], stories: [] };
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
    stories: D.stories,
    names: ['lan', 'nam'],
  };
})();
