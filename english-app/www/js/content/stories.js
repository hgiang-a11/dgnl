/*
 * TRUYỆN TRINH THÁM: chỉ dùng từ đã học đến hết bài "requiresLesson".
 * Đáp án đúng đặt ở vị trí answer; app tự xáo thứ tự khi hiển thị.
 */
(function () {
  const D = (window.COURSE_DATA = window.COURSE_DATA || { lessons: [], grammar: [], stories: [] });
  const S = (o) => D.stories.push(o);
  const ln = (en, vi) => ({ en, vi });

  S({ id: 's01', title: 'Bữa sáng của Lan', icon: '🍞', level: 'A0', requiresLesson: 5, art: ['#ff9a62', '#ff5e8a'],
    lines: [
      ln('Good morning, friend.', 'Chào buổi sáng, bạn.'),
      ln('Hello, I am Lan.', 'Xin chào, tôi là Lan.'),
      ln('This is my family.', 'Đây là gia đình tôi.'),
      ln('This is my bread.', 'Đây là bánh mì của tôi.'),
      ln('This is my milk.', 'Đây là sữa của tôi.'),
      ln('This is an apple.', 'Đây là một quả táo.'),
      ln('It is red.', 'Nó màu đỏ.'),
      ln('Thank you, friend.', 'Cảm ơn, bạn.'),
      ln('Yes, please.', 'Vâng, làm ơn.'),
      ln('Goodbye, my friend.', 'Tạm biệt, bạn của tôi.'),
    ],
    questions: [
      { q: 'Bữa sáng có những món nào?', options: ['Bánh mì, sữa và táo', 'Cơm, trà và cà phê', 'Bia và nước ép', 'Trứng và cơm'], answer: 0 },
      { q: 'Quả táo có màu gì?', options: ['Màu đỏ', 'Màu xanh', 'Màu đen', 'Màu vàng'], answer: 0 },
      { q: 'Câu nào nghĩa là "Chào buổi sáng, bạn"?', options: ['Good morning, friend.', 'Goodbye, my friend.', 'Thank you, friend.', 'Yes, please.'], answer: 0 },
      { q: 'Lan nói gì khi chia tay?', options: ['Goodbye, my friend.', 'Good morning, friend.', 'Hello, I am Lan.', 'Yes, please.'], answer: 0 },
    ] });

  S({ id: 's02', title: 'Con chó chạy đi đâu?', icon: '🐶', level: 'A0', requiresLesson: 8, art: ['#5b8cff', '#7b5cf0'],
    lines: [
      ln('The dog runs to the door.', 'Con chó chạy ra cửa.'),
      ln('The cat sits on the bed.', 'Con mèo ngồi trên giường.'),
      ln('The bird eats rice.', 'Con chim ăn cơm.'),
      ln('The fish drinks water.', 'Con cá uống nước.'),
      ln('The horse runs and the cow sleeps.', 'Con ngựa chạy và con bò ngủ.'),
      ln('I am at the window.', 'Tôi đứng ở cửa sổ.'),
      ln('The phone is on the table.', 'Điện thoại ở trên bàn.'),
      ln('The book is on the chair.', 'Quyển sách ở trên ghế.'),
      ln('The beer is in the fridge.', 'Bia ở trong tủ lạnh.'),
      ln('The lamp is on the couch.', 'Cái đèn ở trên đi văng.'),
    ],
    questions: [
      { q: 'Con chó chạy đến đâu?', options: ['Đến cửa', 'Đến cửa sổ', 'Lên giường', 'Vào tủ lạnh'], answer: 0 },
      { q: 'Con mèo ở đâu?', options: ['Trên giường', 'Trên ghế', 'Trong tủ lạnh', 'Trên bàn'], answer: 0 },
      { q: 'Con ngựa làm gì?', options: ['Chạy', 'Ăn', 'Ngủ', 'Đọc'], answer: 0 },
      { q: 'Bia ở đâu?', options: ['Trong tủ lạnh', 'Trên đi văng', 'Trên bàn', 'Trên giường'], answer: 0 },
    ] });

  S({ id: 's03', title: 'Chiếc túi biến mất ở chợ', icon: '👜', level: 'A1', requiresLesson: 20, art: ['#2dd4bf', '#3d8bff'],
    lines: [
      ln('It is Saturday morning.', 'Sáng thứ Bảy.'),
      ln('Lan and her mother go to the market by bus.', 'Lan và mẹ đi chợ bằng xe buýt.'),
      ln('Lan wants two apples.', 'Lan muốn hai quả táo.'),
      ln('Her mother buys bread and rice.', 'Mẹ cô ấy mua bánh mì và gạo.'),
      ln('How much is the bread?', 'Bánh mì giá bao nhiêu?'),
      ln('It is cheap.', 'Nó rẻ.'),
      ln('Where is the bag?', 'Cái túi đâu rồi?'),
      ln('The money is in the bag!', 'Tiền ở trong túi!'),
      ln('Lan is scared.', 'Lan sợ hãi.'),
      ln('The bag is on the bus!', 'Cái túi ở trên xe buýt!'),
      ln('Lan is happy. Thank you, driver!', 'Lan vui lắm. Cảm ơn bác tài xế!'),
    ],
    questions: [
      { q: 'Lan và mẹ đi chợ bằng gì?', options: ['Xe buýt', 'Xe đạp', 'Ô tô', 'Tàu hỏa'], answer: 0 },
      { q: 'Mẹ Lan mua gì?', options: ['Bánh mì và gạo', 'Táo và chuối', 'Trà và cà phê', 'Giày và mũ'], answer: 0 },
      { q: 'Tiền ở đâu?', options: ['Trong túi', 'Trên bàn', 'Trong tủ lạnh', 'Ở nhà'], answer: 0 },
      { q: 'Cuối cùng cái túi ở đâu?', options: ['Trên xe buýt', 'Ở chợ', 'Ở ngân hàng', 'Ở trường'], answer: 0 },
    ] });

  S({ id: 's04', title: 'Ai ăn bánh sinh nhật?', icon: '🎂', level: 'A1', requiresLesson: 25, art: ['#f472b6', '#8b5cf6'],
    lines: [
      ln('Yesterday was Sunday.', 'Hôm qua là Chủ nhật.'),
      ln('It was my birthday.', 'Đó là sinh nhật của tôi.'),
      ln('My family was at home.', 'Cả nhà tôi ở nhà.'),
      ln('There was a cake on the table.', 'Có một chiếc bánh trên bàn.'),
      ln("At six o'clock, the cake was not there!", 'Lúc sáu giờ, chiếc bánh không còn ở đó!'),
      ln('Where was the cake?', 'Chiếc bánh ở đâu?'),
      ln('My brother was in the park.', 'Anh trai tôi ở công viên.'),
      ln('My sister was at school.', 'Chị tôi ở trường.'),
      ln('The dog was on the couch.', 'Con chó ở trên đi văng.'),
      ln("The dog was happy. The dog's mouth was white!", 'Con chó rất vui. Miệng nó trắng xóa!'),
      ln('The dog likes cake!', 'Con chó thích bánh ngọt!'),
    ],
    questions: [
      { q: 'Sinh nhật là ngày nào?', options: ['Chủ nhật', 'Thứ Hai', 'Thứ Bảy', 'Thứ Sáu'], answer: 0 },
      { q: 'Lúc đầu chiếc bánh ở đâu?', options: ['Trên bàn', 'Trong tủ lạnh', 'Trên đi văng', 'Ở công viên'], answer: 0 },
      { q: 'Anh trai ở đâu?', options: ['Ở công viên', 'Ở trường', 'Ở nhà', 'Ở chợ'], answer: 0 },
      { q: 'Ai đã ăn chiếc bánh?', options: ['Con chó', 'Chị gái', 'Anh trai', 'Con mèo'], answer: 0 },
    ] });
})();
