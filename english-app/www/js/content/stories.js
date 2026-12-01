/*
 * TRUYỆN TRINH THÁM: chỉ dùng từ đã học đến hết bài "requiresLesson".
 * Đáp án đúng đặt ở vị trí answer; app tự xáo thứ tự khi hiển thị.
 */
(function () {
  const D = (window.COURSE_DATA = window.COURSE_DATA || { lessons: [], grammar: [], stories: [] });
  const S = (o) => D.stories.push(o);
  const ln = (en, vi) => ({ en, vi });

  S({ id: 's01', title: 'Chai sữa biến mất', icon: '🥛', level: 'A0', requiresLesson: 6, art: ['#ff9a62', '#ff5e8a'],
    lines: [
      ln('Good morning! I am Lan.', 'Chào buổi sáng! Mình là Lan.'),
      ln('I love milk and bread.', 'Mình thích sữa và bánh mì.'),
      ln('The bread is on the table.', 'Bánh mì ở trên bàn.'),
      ln('Is the milk in the fridge? No!', 'Sữa có trong tủ lạnh không? Không có!'),
      ln('Is it on the table? No.', 'Có ở trên bàn không? Cũng không.'),
      ln('Is it on the chair? No.', 'Hay ở trên ghế? Không nốt.'),
      ln('Look! My baby brother is on the couch.', 'Nhìn kìa! Em trai bé bỏng của mình đang ở trên ghế sofa.'),
      ln('The milk is on the couch too!', 'Chai sữa cũng ở trên ghế sofa!'),
      ln("My milk? It is the baby's milk!", 'Sữa của mình ư? Giờ là sữa của em bé rồi!'),
      ln('Tea, please!', 'Vậy cho mình xin trà nhé!'),
    ],
    questions: [
      { q: 'Lan thích gì cho bữa sáng?', options: ['Sữa và bánh mì', 'Trà và trứng', 'Cà phê', 'Cơm'], answer: 0 },
      { q: 'Bánh mì ở đâu?', options: ['Trên bàn', 'Trong tủ lạnh', 'Trên ghế', 'Trên ghế sofa'], answer: 0 },
      { q: 'Ai đã lấy chai sữa?', options: ['Em trai bé bỏng', 'Mẹ', 'Bố', 'Con mèo'], answer: 0 },
      { q: 'Cuối cùng Lan xin gì?', options: ['Trà', 'Sữa', 'Cà phê', 'Nước ép'], answer: 0 },
    ] });

  S({ id: 's02', title: 'Lucky đuổi mèo', icon: '🐶', level: 'A0', requiresLesson: 8, art: ['#5b8cff', '#7b5cf0'],
    lines: [
      ln('It is morning. Lucky, my dog, sleeps on the couch.', 'Buổi sáng. Lucky, chú chó của tôi, đang ngủ trên ghế sofa.'),
      ln('The cat walks to the table.', 'Con mèo đi về phía cái bàn.'),
      ln('Lucky runs to the table, and the cat jumps on the chair.', 'Lucky chạy tới bàn, con mèo liền nhảy lên ghế.'),
      ln('Lucky jumps, and the cat runs to the bed.', 'Lucky nhảy lên, con mèo chạy về phía giường.'),
      ln('A bird is at the window. It eats rice.', 'Một chú chim đậu ở cửa sổ. Nó đang ăn cơm.'),
      ln('Lucky runs to the window. The bird jumps on the lamp!', 'Lucky chạy ra cửa sổ. Chú chim nhảy lên cái đèn!'),
      ln('Lucky runs and runs and runs!', 'Lucky chạy mãi, chạy mãi không thôi!'),
      ln('Look! Lucky sleeps on my bed, and the cat sleeps on Lucky!', 'Nhìn kìa! Lucky ngủ trên giường tôi, còn con mèo ngủ trên lưng Lucky!'),
    ],
    questions: [
      { q: 'Lúc đầu Lucky ngủ ở đâu?', options: ['Trên ghế sofa', 'Trên giường', 'Ở cửa', 'Dưới bàn'], answer: 0 },
      { q: 'Con mèo nhảy lên đâu đầu tiên?', options: ['Lên ghế', 'Lên bàn', 'Lên đèn', 'Lên giường'], answer: 0 },
      { q: 'Chú chim nhảy lên đâu?', options: ['Lên cái đèn', 'Lên cửa sổ', 'Lên bàn', 'Lên ghế'], answer: 0 },
      { q: 'Cuối cùng con mèo ngủ ở đâu?', options: ['Trên lưng Lucky', 'Trên ghế sofa', 'Trong tủ lạnh', 'Ở cửa sổ'], answer: 0 },
    ] });

  S({ id: 's03', title: 'Chiếc túi biến mất ở chợ', icon: '👜', level: 'A1', requiresLesson: 20, art: ['#2dd4bf', '#3d8bff'],
    lines: [
      ln('It is Saturday morning.', 'Sáng thứ Bảy.'),
      ln('Lan and her mother go to the market by bus.', 'Lan và mẹ đi chợ bằng xe buýt.'),
      ln('Her mother buys bread, rice and two apples.', 'Mẹ mua bánh mì, gạo và hai quả táo.'),
      ln('Her mother wants to pay, but her bag isn\'t there!', 'Mẹ định trả tiền, nhưng cái túi không còn ở đó!'),
      ln('"Where is my bag? The money is in the bag!"', '"Túi của mẹ đâu rồi? Tiền ở trong túi mà!"'),
      ln('Lan is scared, but she knows the answer.', 'Lan sợ lắm, nhưng rồi cô bé chợt hiểu ra.'),
      ln('"The bag is on the bus!"', '"Cái túi ở trên xe buýt!"'),
      ln('They run to the bus. The driver is there with the bag.', 'Hai mẹ con chạy ra xe buýt. Bác tài xế đang đứng đó, tay cầm cái túi.'),
      ln('"Thank you, driver!" Lan and her mother are happy.', '"Cảm ơn bác tài xế!" Lan và mẹ vui lắm.'),
    ],
    questions: [
      { q: 'Lan và mẹ đi chợ bằng gì?', options: ['Xe buýt', 'Xe đạp', 'Ô tô', 'Tàu hỏa'], answer: 0 },
      { q: 'Mẹ Lan mua gì?', options: ['Bánh mì, gạo và hai quả táo', 'Chuối và cam', 'Trà và cà phê', 'Giày và mũ'], answer: 0 },
      { q: 'Vì sao mẹ không trả tiền được?', options: ['Vì cái túi không còn ở đó', 'Vì đồ quá đắt', 'Vì chợ đóng cửa', 'Vì mẹ quên đi chợ'], answer: 0 },
      { q: 'Ai giữ cái túi?', options: ['Bác tài xế', 'Người bán bánh mì', 'Lan', 'Một bác nông dân'], answer: 0 },
    ] });

  S({ id: 's04', title: 'Ai ăn bánh sinh nhật?', icon: '🎂', level: 'A1', requiresLesson: 25, art: ['#f472b6', '#8b5cf6'],
    lines: [
      ln('Last Sunday was my birthday.', 'Chủ nhật tuần trước là sinh nhật tôi.'),
      ln('There was a beautiful cake on the table.', 'Có một chiếc bánh thật đẹp ở trên bàn.'),
      ln("At five o'clock, we were in the park with my friends.", 'Lúc năm giờ, cả nhà đang ở công viên với các bạn của tôi.'),
      ln("At six o'clock, we were at home.", 'Sáu giờ, cả nhà về đến nhà.'),
      ln("But the cake wasn't on the table!", 'Nhưng chiếc bánh không còn trên bàn!'),
      ln('Where was the cake? Who was at home?', 'Chiếc bánh đâu rồi? Lúc đó ai ở nhà?'),
      ln('My brother was at school, and my sister was at the market.', 'Anh tôi ở trường, còn chị tôi ở chợ.'),
      ln('Lucky was at home. He was on the couch.', 'Chỉ có Lucky ở nhà. Nó đang nằm trên ghế sofa.'),
      ln('His mouth was white, and he was happy!', 'Miệng nó trắng xóa kem, và trông nó vui lắm!'),
      ln('Lucky likes cake too!', 'Hóa ra Lucky cũng thích bánh ngọt!'),
    ],
    questions: [
      { q: 'Sinh nhật vào khi nào?', options: ['Chủ nhật tuần trước', 'Thứ Bảy', 'Hôm nay', 'Ngày mai'], answer: 0 },
      { q: 'Lúc năm giờ cả nhà ở đâu?', options: ['Ở công viên', 'Ở nhà', 'Ở trường', 'Ở chợ'], answer: 0 },
      { q: 'Lúc sáu giờ chiếc bánh thế nào?', options: ['Không còn trên bàn', 'Vẫn ở trong tủ lạnh', 'Ở trường', 'Ở công viên'], answer: 0 },
      { q: 'Ai đã ăn chiếc bánh?', options: ['Chú chó Lucky', 'Anh trai', 'Chị gái', 'Con mèo'], answer: 0 },
    ] });
})();
