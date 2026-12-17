/*
 * HỘI THOẠI NHẬP VAI cho phần Nói mức Khó (tự viết). A = máy nói, B = người học đọc to.
 * Hội thoại dài dần theo cấp độ; chỉ dùng từ đã học tính đến bài "requiresLesson". Kiểm tra: npm run check
 * Người mới (chưa tới bài của hội thoại đầu tiên) sẽ luyện bằng hội thoại ngắn của chính bài học.
 */
(function () {
  const D = (window.COURSE_DATA = window.COURSE_DATA || { lessons: [], grammar: [], stories: [] });
  D.talks = D.talks || [];
  const T = (o) => D.talks.push(o);

  T({ id: 't1', title: 'Làm quen bạn mới', requiresLesson: 3, lines: [
    ['A', 'Hello! Good morning.', 'Xin chào! Chào buổi sáng.'],
    ['B', 'Good morning!', 'Chào buổi sáng!'],
    ['A', 'What is your name?', 'Bạn tên là gì?'],
    ['B', 'My name is Lan. And your name?', 'Mình tên là Lan. Còn bạn?'],
    ['A', 'I am Nam. Nice to meet you, Lan.', 'Mình là Nam. Rất vui được gặp bạn, Lan.'],
    ['B', 'Nice to meet you too.', 'Mình cũng rất vui được gặp bạn.'],
    ['A', 'How old are you?', 'Bạn bao nhiêu tuổi?'],
    ['B', 'I am ten years old. And you?', 'Mình mười tuổi. Còn bạn?'],
    ['A', 'I am nine. Goodbye, Lan!', 'Mình chín tuổi. Tạm biệt Lan!'],
    ['B', 'Goodbye, my friend!', 'Tạm biệt bạn của mình!'],
  ] });

  T({ id: 't2', title: 'Buổi sáng ở nhà Mai', requiresLesson: 6, lines: [
    ['A', 'Good morning, Mai!', 'Chào buổi sáng, Mai!'],
    ['B', 'Good morning! Tea or coffee?', 'Chào buổi sáng! Bạn uống trà hay cà phê?'],
    ['A', 'Tea, please. And milk?', 'Cho mình trà nhé. Có sữa không?'],
    ['B', 'Yes. The milk is in the fridge.', 'Có. Sữa ở trong tủ lạnh.'],
    ['A', 'Thank you. Is this your room?', 'Cảm ơn. Đây là phòng của bạn à?'],
    ['B', 'Yes, it is my room. Look, a red lamp!', 'Ừ, đây là phòng mình. Nhìn này, một cái đèn màu đỏ!'],
    ['A', 'Red is my favorite color!', 'Màu đỏ là màu yêu thích của mình!'],
    ['B', 'My favorite color is blue.', 'Màu yêu thích của mình là màu xanh dương.'],
    ['A', 'Is that your book on the table?', 'Quyển sách trên bàn có phải của bạn không?'],
    ['B', 'Yes. That is my book.', 'Ừ. Đó là sách của mình.'],
    ['A', 'I love books! Goodbye, Mai.', 'Mình thích sách lắm! Tạm biệt Mai.'],
    ['B', 'Goodbye!', 'Tạm biệt!'],
  ] });

  T({ id: 't3', title: 'Một ngày thứ Bảy', requiresLesson: 11, lines: [
    ['A', 'Hello, Nam! What day is it today?', 'Chào Nam! Hôm nay là thứ mấy?'],
    ['B', 'Today is Saturday.', 'Hôm nay là thứ Bảy.'],
    ['A', 'Is it hot?', 'Trời có nóng không?'],
    ['B', 'No, it is warm. There is sun and wind.', 'Không, trời ấm. Có nắng và gió.'],
    ['A', 'I run with my dog. And you?', 'Mình chạy bộ với chó của mình. Còn bạn?'],
    ['B', 'I run with Lucky! Lucky can run and jump.', 'Mình chạy với Lucky! Lucky chạy nhảy giỏi lắm.'],
    ['A', 'Can your cat run too?', 'Con mèo của bạn có chạy được không?'],
    ['B', "No, it can't. It sleeps on my bed.", 'Không. Nó chỉ ngủ trên giường mình.'],
    ['A', 'Look! There are clouds. Is there rain tomorrow?', 'Nhìn kìa! Có mây. Ngày mai có mưa không?'],
    ['B', 'Yes. Tomorrow we sit and read.', 'Có. Ngày mai mình ngồi đọc sách.'],
    ['A', 'Good! I drink water and eat an apple.', 'Hay đấy! Mình uống nước và ăn một quả táo đây.'],
    ['B', 'Thank you, friend. Goodbye!', 'Cảm ơn bạn. Tạm biệt!'],
  ] });

  T({ id: 't4', title: 'Gặp lại bạn cũ', requiresLesson: 17, lines: [
    ['A', 'Hello, Mai! How are you?', 'Chào Mai! Bạn khỏe không?'],
    ['B', "I'm fine, thank you. And you?", 'Mình khỏe, cảm ơn. Còn bạn?'],
    ['A', "I'm tired. I get up at five o'clock.", 'Mình mệt lắm. Mình dậy lúc năm giờ.'],
    ['B', "Five o'clock? What is your job?", 'Năm giờ á? Bạn làm nghề gì?'],
    ['A', 'I am a nurse. I go to the hospital early.', 'Mình là y tá. Mình đến bệnh viện từ sớm.'],
    ['B', 'My sister is a nurse too!', 'Chị mình cũng là y tá đấy!'],
    ['A', 'And you? Are you a teacher?', 'Còn bạn? Bạn là giáo viên à?'],
    ['B', 'Yes, I am a teacher. I like my school.', 'Đúng, mình là giáo viên. Mình thích trường của mình.'],
    ['A', 'On Sunday, I play football in the park.', 'Chủ nhật, mình chơi bóng đá ở công viên.'],
    ['B', 'I like football too! I wear my red shirt.', 'Mình cũng thích bóng đá! Mình sẽ mặc áo đỏ.'],
    ['A', "Good! I'm happy. Goodbye, Mai!", 'Tuyệt! Mình vui quá. Tạm biệt Mai!'],
    ['B', 'Goodbye!', 'Tạm biệt!'],
  ] });

  T({ id: 't5', title: 'Sau kỳ nghỉ', requiresLesson: 25, lines: [
    ['A', 'Hello, Nam! Where were you last weekend?', 'Chào Nam! Cuối tuần trước bạn ở đâu?'],
    ['B', 'I was on holiday with my family.', 'Mình đi nghỉ cùng gia đình.'],
    ['A', 'By plane or by train?', 'Đi máy bay hay tàu hỏa?'],
    ['B', 'By train. The tickets were cheap.', 'Đi tàu hỏa. Vé rẻ lắm.'],
    ['A', 'Was it hot there?', 'Ở đó có nóng không?'],
    ['B', 'Yes, it was hot, but the water was warm.', 'Có, trời nóng, nhưng nước thì ấm.'],
    ['A', 'Were the restaurants expensive?', 'Nhà hàng có đắt không?'],
    ['B', 'No, they were cheap. I like the fish soup.', 'Không, rẻ lắm. Mình thích món súp cá.'],
    ['A', "I'm hungry now! Do you want some cake?", 'Giờ mình đói rồi! Bạn muốn ăn bánh ngọt không?'],
    ['B', 'Yes, please. Thank you!', 'Có, cảm ơn bạn!'],
    ['A', 'Tomorrow is my birthday. There is a party at my home.', 'Ngày mai là sinh nhật mình. Nhà mình có tiệc.'],
    ['B', 'Happy birthday! When is the party?', 'Chúc mừng sinh nhật! Mấy giờ bắt đầu tiệc?'],
    ['A', "At seven o'clock in the evening.", 'Lúc bảy giờ tối.'],
    ['B', 'Good! I can help you with the cake.', 'Tuyệt! Mình có thể giúp bạn làm bánh.'],
  ] });
})();
