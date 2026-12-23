/*
 * BÀI ĐỌC VÀ HỘI THOẠI MẠCH LẠC CHO TỪNG BÀI (tự viết, dùng tự do).
 * Mỗi bài: một đoạn văn kể chuyện liền mạch + 3 câu hỏi đọc hiểu, và một đoạn hội thoại có đầu có cuối
 * (thay hội thoại cũ). Chỉ dùng từ đã học tính đến bài đó + từ bổ sung (extra) + tên riêng.
 * Câu hỏi: [câu hỏi, đáp án đúng, 3 đáp án sai] — app tự xáo thứ tự. Kiểm tra: npm run check
 */
(function () {
  const D = (window.COURSE_DATA = window.COURSE_DATA || { lessons: [], grammar: [] });
  const R = (no, o) => {
    const les = D.lessons.find((l) => l.no === no);
    if (!les) throw new Error('Không có bài ' + no);
    les.extra = (les.extra || []).concat(o.extra || []);
    les.reading = {
      title: o.title,
      lines: o.text.map(([en, vi]) => ({ en, vi })),
      questions: o.qs.map(([q, ...options]) => ({ q, options, answer: 0 })),
    };
    if (o.dialog) les.dialog = o.dialog;
  };

  R(1, {
    title: 'Những người bạn', extra: ['and', 'too', 'nice', 'to', 'meet'],
    text: [
      ['Hello! My name is Lan.', 'Xin chào! Tên tôi là Lan.'],
      ['Nam is my friend.', 'Nam là bạn của tôi.'],
      ['He is my good friend.', 'Cậu ấy là bạn tốt của tôi.'],
      ['Mai is my friend too.', 'Mai cũng là bạn của tôi.'],
      ['She is nice.', 'Bạn ấy rất dễ thương.'],
      ['We are friends.', 'Chúng tôi là bạn bè.'],
      ['Thank you, my friends!', 'Cảm ơn các bạn của tôi!'],
    ],
    qs: [
      ['Người kể chuyện tên là gì?', 'Lan', 'Nam', 'Mai', 'Hoa'],
      ['Nam là ai?', 'Bạn của Lan', 'Anh trai của Lan', 'Bố của Lan', 'Thầy giáo của Lan'],
      ['Câu "We are friends." nghĩa là gì?', 'Chúng tôi là bạn bè.', 'Chúng tôi là gia đình.', 'Cảm ơn các bạn.', 'Tạm biệt các bạn.'],
    ],
    dialog: [
      ['A', 'Hello! Good morning.', 'Xin chào! Chào buổi sáng.'],
      ['B', 'Good morning! What is your name?', 'Chào buổi sáng! Bạn tên là gì?'],
      ['A', 'My name is Lan. And what is your name?', 'Mình tên là Lan. Còn bạn tên là gì?'],
      ['B', 'I am Nam.', 'Mình là Nam.'],
      ['A', 'Nice to meet you, Nam.', 'Rất vui được gặp bạn, Nam.'],
      ['B', 'Nice to meet you too, Lan. Goodbye!', 'Mình cũng rất vui được gặp bạn, Lan. Tạm biệt!'],
    ],
  });

  R(2, {
    title: 'Gia đình của Nam', extra: ['love'],
    text: [
      ['Hello! I am Nam.', 'Xin chào! Tôi là Nam.'],
      ['This is my family.', 'Đây là gia đình tôi.'],
      ['This is my father, and this is my mother.', 'Đây là bố tôi, và đây là mẹ tôi.'],
      ['That is my grandfather, and that is my grandmother.', 'Kia là ông tôi, và kia là bà tôi.'],
      ['Lan is my sister. She is my friend too.', 'Lan là em gái tôi. Em ấy cũng là bạn của tôi.'],
      ['And this is my baby brother.', 'Và đây là em trai bé bỏng của tôi.'],
      ['I love my family.', 'Tôi yêu gia đình mình.'],
    ],
    qs: [
      ['Ai là em gái của Nam?', 'Lan', 'Mai', 'Bà của Nam', 'Mẹ của Nam'],
      ['"That is my grandfather." nghĩa là gì?', 'Kia là ông tôi.', 'Đây là bố tôi.', 'Kia là bà tôi.', 'Đây là em trai tôi.'],
      ['Nam cảm thấy thế nào về gia đình mình?', 'Nam yêu gia đình mình', 'Nam không thích gia đình', 'Nam thấy buồn', 'Nam thấy sợ'],
    ],
    dialog: [
      ['A', 'Hello, Mai! This is my family.', 'Chào Mai! Đây là gia đình mình.'],
      ['B', 'Is that your mother?', 'Kia có phải mẹ bạn không?'],
      ['A', 'Yes, that is my mother. And this is my father.', 'Ừ, kia là mẹ mình. Và đây là bố mình.'],
      ['B', 'Is this your baby sister?', 'Đây có phải em gái bé bỏng của bạn không?'],
      ['A', 'No, he is my baby brother!', 'Không, em ấy là em trai bé bỏng của mình!'],
      ['B', 'Hello, baby! Good morning!', 'Chào em bé! Chào buổi sáng!'],
    ],
  });

  R(3, {
    title: 'Mọi người bao nhiêu tuổi?', extra: ['how'],
    text: [
      ['My name is Lan. I am ten years old.', 'Tên tôi là Lan. Tôi mười tuổi.'],
      ['My brother Nam is eight years old.', 'Em trai tôi, Nam, tám tuổi.'],
      ['My sister is five.', 'Em gái tôi năm tuổi.'],
      ['And my baby brother is one year old.', 'Còn em trai bé bỏng của tôi một tuổi.'],
      ['My friend Mai is nine years old.', 'Bạn tôi, Mai, chín tuổi.'],
      ['We are friends seven days a week!', 'Chúng tôi chơi với nhau cả bảy ngày trong tuần!'],
    ],
    qs: [
      ['Lan bao nhiêu tuổi?', 'Mười tuổi', 'Tám tuổi', 'Năm tuổi', 'Chín tuổi'],
      ['Ai tám tuổi?', 'Nam', 'Mai', 'Lan', 'Em bé'],
      ['Em trai bé bỏng của Lan mấy tuổi?', 'Một tuổi', 'Hai tuổi', 'Ba tuổi', 'Năm tuổi'],
    ],
    dialog: [
      ['A', 'Hello! How old are you?', 'Chào bạn! Bạn bao nhiêu tuổi?'],
      ['B', 'I am nine years old. And you?', 'Mình chín tuổi. Còn bạn?'],
      ['A', 'I am ten.', 'Mình mười tuổi.'],
      ['B', 'Is your sister ten too?', 'Em gái bạn cũng mười tuổi à?'],
      ['A', 'No, she is five years old.', 'Không, em ấy năm tuổi.'],
      ['B', 'One, two, three, four, five. She is a baby!', 'Một, hai, ba, bốn, năm. Em ấy còn bé xíu!'],
    ],
  });

  R(4, {
    title: 'Màu yêu thích', extra: ['color', 'favorite'],
    text: [
      ['What is your favorite color?', 'Màu yêu thích của bạn là gì?'],
      ['My favorite color is blue.', 'Màu yêu thích của tôi là màu xanh dương.'],
      ['My friend Nam loves green.', 'Bạn tôi, Nam, thích màu xanh lá.'],
      ['My sister loves pink and purple.', 'Em gái tôi thích màu hồng và màu tím.'],
      ['My father? He loves black and white.', 'Còn bố tôi? Bố thích màu đen và màu trắng.'],
      ['And my mother loves red, orange and yellow.', 'Và mẹ tôi thích màu đỏ, màu cam và màu vàng.'],
      ['We love colors!', 'Cả nhà tôi đều yêu màu sắc!'],
    ],
    qs: [
      ['Màu yêu thích của người kể là gì?', 'Màu xanh dương', 'Màu xanh lá', 'Màu hồng', 'Màu đỏ'],
      ['Ai thích màu hồng và màu tím?', 'Em gái', 'Nam', 'Bố', 'Mẹ'],
      ['Bố thích những màu nào?', 'Đen và trắng', 'Đỏ và cam', 'Xanh lá', 'Vàng và nâu'],
    ],
    dialog: [
      ['A', 'Mai, what is your favorite color?', 'Mai ơi, màu yêu thích của bạn là gì?'],
      ['B', 'My favorite color is pink. And you, Nam?', 'Màu yêu thích của mình là màu hồng. Còn bạn, Nam?'],
      ['A', 'I love blue.', 'Mình thích màu xanh dương.'],
      ['B', 'Blue or green?', 'Xanh dương hay xanh lá?'],
      ['A', 'Blue! It is my color.', 'Xanh dương! Đó là màu của mình.'],
      ['B', 'Pink and blue. They are good colors!', 'Hồng và xanh dương. Đều là màu đẹp cả!'],
    ],
  });

  R(5, {
    title: 'Bữa sáng nhà Lan',
    text: [
      ['It is morning.', 'Bây giờ là buổi sáng.'],
      ['My mother loves coffee, and my father loves tea.', 'Mẹ tôi thích cà phê, còn bố tôi thích trà.'],
      ['I love milk and bread.', 'Tôi thích sữa và bánh mì.'],
      ['My brother loves eggs. Two eggs, please!', 'Em trai tôi thích trứng. Cho em ấy hai quả trứng nhé!'],
      ['My sister loves apples and apple juice.', 'Em gái tôi thích táo và nước ép táo.'],
      ['My grandfather loves rice and water.', 'Ông tôi thích cơm và nước lọc.'],
      ['Beer? No, thank you!', 'Bia ư? Không, cảm ơn!'],
    ],
    qs: [
      ['Mẹ của Lan thích uống gì?', 'Cà phê', 'Trà', 'Sữa', 'Bia'],
      ['Ai thích trứng?', 'Em trai', 'Bố', 'Mẹ', 'Em gái'],
      ['Lan thích gì?', 'Sữa và bánh mì', 'Trà và trứng', 'Bia và cơm', 'Cà phê'],
    ],
    dialog: [
      ['A', 'Good morning! Tea or coffee?', 'Chào buổi sáng! Trà hay cà phê ạ?'],
      ['B', 'Coffee, please.', 'Cho tôi cà phê.'],
      ['A', 'Milk?', 'Có cho sữa không ạ?'],
      ['B', 'Yes, please. And two eggs.', 'Có, làm ơn. Và hai quả trứng.'],
      ['A', 'Bread or rice?', 'Bánh mì hay cơm ạ?'],
      ['B', 'Bread, please. Thank you!', 'Bánh mì nhé. Cảm ơn!'],
    ],
  });

  R(6, {
    title: 'Phòng của tôi', extra: ['room', 'look'],
    text: [
      ['This is my room.', 'Đây là phòng của tôi.'],
      ['The bed is at the window.', 'Cái giường ở chỗ cửa sổ.'],
      ['The lamp is on the table.', 'Cái đèn ở trên bàn.'],
      ['My book is on the bed.', 'Quyển sách của tôi ở trên giường.'],
      ['My phone is on the chair.', 'Điện thoại của tôi ở trên ghế.'],
      ['The couch is at the door.', 'Ghế sofa ở chỗ cửa ra vào.'],
      ['I love my room!', 'Tôi yêu căn phòng của mình!'],
    ],
    qs: [
      ['Cái đèn ở đâu?', 'Trên bàn', 'Trên giường', 'Trên ghế', 'Trong tủ lạnh'],
      ['Quyển sách ở đâu?', 'Trên giường', 'Trên bàn', 'Ở cửa sổ', 'Trên ghế sofa'],
      ['Cái giường ở đâu?', 'Ở chỗ cửa sổ', 'Ở chỗ cửa ra vào', 'Trên bàn', 'Trong tủ lạnh'],
    ],
    dialog: [
      ['A', 'Mai, is my phone on the table?', 'Mai ơi, điện thoại của mình có trên bàn không?'],
      ['B', 'No, it is a book.', 'Không, đó là quyển sách.'],
      ['A', 'Is it on the chair or on the bed?', 'Thế nó ở trên ghế hay trên giường?'],
      ['B', 'No. Is it in the fridge?', 'Không có. Hay là ở trong tủ lạnh?'],
      ['A', 'In the fridge? No!', 'Trong tủ lạnh á? Không đâu!'],
      ['B', 'Look! It is on the couch.', 'Nhìn kìa! Nó ở trên ghế sofa.'],
      ['A', 'Thank you, Mai!', 'Cảm ơn Mai!'],
    ],
  });

  R(7, {
    title: 'Một ngày của Minh',
    text: [
      ['Hello! I am Minh.', 'Xin chào! Tôi là Minh.'],
      ['In the morning, I eat bread and drink milk.', 'Buổi sáng, tôi ăn bánh mì và uống sữa.'],
      ['My friends and I run and jump.', 'Tôi và các bạn chạy nhảy.'],
      ['We drink water and sit on the chairs.', 'Chúng tôi uống nước và ngồi lên ghế.'],
      ['I read a book and write my name.', 'Tôi đọc sách và viết tên mình.'],
      ['I love my day!', 'Tôi yêu một ngày của mình!'],
    ],
    qs: [
      ['Buổi sáng Minh ăn gì?', 'Bánh mì', 'Cơm', 'Trứng', 'Táo'],
      ['Minh và các bạn làm gì?', 'Chạy và nhảy', 'Ngủ', 'Đọc sách', 'Ăn cơm'],
      ['Minh viết gì?', 'Tên của mình', 'Một quyển sách', 'Số đếm', 'Màu sắc'],
    ],
    dialog: [
      ['A', 'I run and jump. And you, Nam?', 'Mình chạy và nhảy. Còn bạn, Nam?'],
      ['B', 'I walk. I read and write.', 'Mình đi bộ. Mình đọc và viết.'],
      ['A', 'We eat rice and drink water.', 'Chúng ta ăn cơm và uống nước nhé.'],
      ['B', 'Yes, please!', 'Ừ, được đó!'],
      ['A', 'Look! They sleep on the couch.', 'Nhìn kìa! Họ ngủ trên ghế sofa rồi.'],
      ['B', 'We sit and read a book.', 'Mình ngồi đọc sách thôi.'],
    ],
  });

  R(8, {
    title: 'Những con vật của ông', extra: ['animal'],
    text: [
      ['My grandfather loves animals.', 'Ông tôi yêu động vật.'],
      ['The dog, Lucky, runs to the door.', 'Chú chó Lucky chạy ra cửa.'],
      ['The cat sleeps on the couch.', 'Con mèo ngủ trên ghế sofa.'],
      ['The cow eats, and the horse runs.', 'Con bò ăn, còn con ngựa chạy.'],
      ['The duck drinks water.', 'Con vịt uống nước.'],
      ['The pig sleeps and sleeps!', 'Con lợn ngủ mãi không thôi!'],
      ['And the snake? No, thank you!', 'Còn con rắn ư? Thôi, cảm ơn!'],
    ],
    qs: [
      ['Lucky là con gì?', 'Con chó', 'Con mèo', 'Con ngựa', 'Con vịt'],
      ['Con mèo ngủ ở đâu?', 'Trên ghế sofa', 'Trên giường', 'Trên bàn', 'Ở cửa'],
      ['Con lợn làm gì?', 'Ngủ suốt', 'Chạy', 'Uống nước', 'Ăn cơm'],
    ],
    dialog: [
      ['A', 'Is that your dog?', 'Đó có phải chó của bạn không?'],
      ['B', 'Yes. It is Lucky. It runs and jumps.', 'Ừ. Nó là Lucky. Nó chạy nhảy suốt.'],
      ['A', 'And the cat?', 'Còn con mèo?'],
      ['B', 'The cat sleeps on my bed.', 'Con mèo ngủ trên giường của mình.'],
      ['A', 'Look! The bird drinks water.', 'Nhìn kìa! Con chim đang uống nước.'],
      ['B', 'And the fish? It is in the water!', 'Còn con cá? Nó ở dưới nước!'],
    ],
  });

  R(9, {
    title: 'Mùa hè và mùa đông',
    text: [
      ['In summer, it is hot.', 'Vào mùa hè, trời nóng.'],
      ['The sun is hot, and the water is warm.', 'Mặt trời nóng, còn nước thì ấm.'],
      ['We run and jump in the rain.', 'Chúng tôi chạy nhảy dưới mưa.'],
      ['In winter, it is cold.', 'Vào mùa đông, trời lạnh.'],
      ['There is wind, and there are clouds.', 'Có gió và có mây.'],
      ['There is snow on my window.', 'Có tuyết bám trên cửa sổ nhà tôi.'],
      ['I drink warm milk. I love summer and winter!', 'Tôi uống sữa ấm. Tôi yêu cả mùa hè và mùa đông!'],
    ],
    qs: [
      ['Mùa hè thời tiết thế nào?', 'Nóng', 'Lạnh', 'Có tuyết', 'Nhiều mây'],
      ['Mùa đông có gì?', 'Gió, mây và tuyết', 'Mặt trời nóng', 'Nước ấm', 'Mưa nóng'],
      ['Mùa đông người kể uống gì?', 'Sữa ấm', 'Nước lạnh', 'Bia', 'Cà phê'],
    ],
    dialog: [
      ['A', 'Is it hot?', 'Trời có nóng không?'],
      ['B', 'No, it is cold. There is wind.', 'Không, trời lạnh. Có gió nữa.'],
      ['A', 'Is there rain?', 'Có mưa không?'],
      ['B', 'Yes, there are clouds and rain.', 'Có, có mây và mưa.'],
      ['A', 'I love summer. Summer is warm.', 'Mình thích mùa hè. Mùa hè ấm áp.'],
      ['B', 'I love winter and snow!', 'Mình thích mùa đông và tuyết!'],
    ],
  });

  R(10, {
    title: 'Chú thỏ Mimi',
    text: [
      ['This is my rabbit, Mimi.', 'Đây là con thỏ của tôi, Mimi.'],
      ['Mimi is white, with pink eyes and pink ears.', 'Mimi màu trắng, có mắt hồng và tai hồng.'],
      ['Mimi can run and jump.', 'Mimi biết chạy và nhảy.'],
      ["It can't read, and it can't write!", 'Nó không biết đọc, cũng không biết viết!'],
      ['It eats apples and drinks water.', 'Nó ăn táo và uống nước.'],
      ['Mimi sleeps on my bed.', 'Mimi ngủ trên giường của tôi.'],
      ['I love Mimi!', 'Tôi yêu Mimi!'],
    ],
    qs: [
      ['Mimi là con gì?', 'Con thỏ', 'Con mèo', 'Con chó', 'Con vịt'],
      ['Mimi có thể làm gì?', 'Chạy và nhảy', 'Đọc sách', 'Viết chữ', 'Bơi'],
      ['Mắt và tai của Mimi màu gì?', 'Màu hồng', 'Màu xanh', 'Màu đen', 'Màu nâu'],
    ],
    dialog: [
      ['A', 'Nam, can you jump?', 'Nam ơi, bạn nhảy được không?'],
      ['B', 'Yes, I can! One, two, three!', 'Được chứ! Một, hai, ba!'],
      ['A', 'Can you stand on one leg?', 'Bạn đứng một chân được không?'],
      ['B', 'Yes, I can. Look!', 'Được. Nhìn này!'],
      ['A', 'Can you write with your foot?', 'Bạn viết bằng chân được không?'],
      ['B', "No, I can't! I write with my hand.", 'Không được! Mình viết bằng tay.'],
    ],
  });

  R(11, {
    title: 'Một tuần của Lan',
    text: [
      ['Today is Monday.', 'Hôm nay là thứ Hai.'],
      ['On Monday and Tuesday, I read and write.', 'Thứ Hai và thứ Ba, tôi đọc và viết.'],
      ['On Wednesday, I run and jump with my friends.', 'Thứ Tư, tôi chạy nhảy cùng các bạn.'],
      ['On Thursday, I read a book with my grandmother.', 'Thứ Năm, tôi đọc sách cùng bà.'],
      ['On Friday, my family eats rice and fish.', 'Thứ Sáu, cả nhà tôi ăn cơm với cá.'],
      ['On Saturday and Sunday, I sleep!', 'Thứ Bảy và Chủ nhật, tôi ngủ thật đã!'],
      ['Tomorrow is Tuesday.', 'Ngày mai là thứ Ba.'],
    ],
    qs: [
      ['Hôm nay là thứ mấy?', 'Thứ Hai', 'Thứ Ba', 'Chủ nhật', 'Thứ Sáu'],
      ['Thứ Năm Lan làm gì?', 'Đọc sách cùng bà', 'Ngủ', 'Chạy nhảy với bạn', 'Ăn cá'],
      ['Lan ngủ thật nhiều vào những ngày nào?', 'Thứ Bảy và Chủ nhật', 'Thứ Hai và thứ Ba', 'Thứ Tư', 'Thứ Sáu'],
    ],
    dialog: [
      ['A', 'What day is it today?', 'Hôm nay là thứ mấy?'],
      ['B', 'Today is Friday.', 'Hôm nay là thứ Sáu.'],
      ['A', 'And tomorrow is Saturday!', 'Vậy ngày mai là thứ Bảy!'],
      ['B', 'Yes! On Saturday, I sleep and read.', 'Đúng! Thứ Bảy mình ngủ và đọc sách.'],
      ['A', 'On Sunday, we run with Lucky.', 'Chủ nhật, mình chạy cùng Lucky nhé.'],
      ['B', 'Yes, please!', 'Ừ, nhất trí!'],
    ],
  });

  R(12, {
    title: 'Một ngày của Nam',
    text: [
      ["Nam gets up early, at six o'clock.", 'Nam dậy sớm, lúc sáu giờ.'],
      ["He eats breakfast at seven o'clock: bread and milk.", 'Cậu ấy ăn sáng lúc bảy giờ: bánh mì và sữa.'],
      ['He eats lunch with friends.', 'Cậu ấy ăn trưa cùng các bạn.'],
      ['In the afternoon, he reads and writes.', 'Buổi chiều, cậu ấy đọc và viết.'],
      ['In the evening, Nam eats dinner with the family.', 'Buổi tối, Nam ăn tối cùng cả nhà.'],
      ["At night, he sleeps at ten o'clock.", 'Ban đêm, cậu ấy đi ngủ lúc mười giờ.'],
      ['On Sunday, he gets up late!', 'Chủ nhật, cậu ấy dậy muộn!'],
    ],
    qs: [
      ['Nam dậy lúc mấy giờ?', 'Sáu giờ', 'Bảy giờ', 'Mười giờ', 'Tám giờ'],
      ['Nam ăn sáng món gì?', 'Bánh mì và sữa', 'Cơm và cá', 'Trứng và trà', 'Táo'],
      ['Ngày nào Nam dậy muộn?', 'Chủ nhật', 'Thứ Hai', 'Thứ Tư', 'Thứ Sáu'],
    ],
    dialog: [
      ['A', 'What time is it?', 'Mấy giờ rồi?'],
      ['B', "It is seven o'clock.", 'Bảy giờ rồi.'],
      ['A', "Seven o'clock? I am late!", 'Bảy giờ á? Mình muộn rồi!'],
      ['B', 'Eat breakfast, please! Bread and milk.', 'Ăn sáng đã nào! Bánh mì và sữa đây.'],
      ['A', 'Thank you! I get up early tomorrow.', 'Cảm ơn! Mai mình sẽ dậy sớm.'],
      ['B', 'Yes! And sleep early at night.', 'Đúng đó! Và buổi tối nhớ ngủ sớm.'],
    ],
  });

  R(13, {
    title: 'Mọi người làm nghề gì?',
    text: [
      ['My name is Mai. I am a student.', 'Tên tôi là Mai. Tôi là học sinh.'],
      ['My mother is a doctor.', 'Mẹ tôi là bác sĩ.'],
      ['My father is a driver. He gets up early.', 'Bố tôi là tài xế. Bố dậy sớm.'],
      ['My grandfather is a farmer. He loves cows and pigs.', 'Ông tôi là nông dân. Ông yêu bò và lợn.'],
      ['My sister is a nurse.', 'Chị tôi là y tá.'],
      ['My brother is a cook. He cooks rice and fish.', 'Anh tôi là đầu bếp. Anh nấu cơm và cá.'],
      ['And my friend Nam? He is a singer!', 'Còn bạn tôi, Nam? Cậu ấy là ca sĩ!'],
    ],
    qs: [
      ['Mẹ của Mai làm nghề gì?', 'Bác sĩ', 'Y tá', 'Giáo viên', 'Đầu bếp'],
      ['Ai là nông dân?', 'Ông', 'Bố', 'Anh trai', 'Nam'],
      ['Bố của Mai làm nghề gì?', 'Tài xế', 'Bác sĩ', 'Ca sĩ', 'Công nhân'],
    ],
    dialog: [
      ['A', 'What is your job?', 'Bạn làm nghề gì?'],
      ['B', 'I am a teacher. And you?', 'Tôi là giáo viên. Còn bạn?'],
      ['A', 'I am a nurse.', 'Tôi là y tá.'],
      ['B', 'A nurse! My sister is a nurse too.', 'Y tá à! Chị tôi cũng là y tá.'],
      ['A', 'Is your father a doctor?', 'Bố bạn là bác sĩ à?'],
      ['B', 'No, he is a farmer.', 'Không, bố tôi là nông dân.'],
    ],
  });

  R(14, {
    title: 'Thành phố của tôi',
    text: [
      ['I love my city.', 'Tôi yêu thành phố của mình.'],
      ['On Monday, I go to school.', 'Thứ Hai, tôi đi học.'],
      ['My mother is a doctor. She goes to the hospital early.', 'Mẹ tôi là bác sĩ. Mẹ đến bệnh viện từ sớm.'],
      ['My father goes to the bank.', 'Bố tôi đến ngân hàng.'],
      ['On Saturday, we go to the market and the shop.', 'Thứ Bảy, cả nhà đi chợ và đi cửa hàng.'],
      ['On Sunday, we walk in the park and eat lunch at a restaurant.', 'Chủ nhật, cả nhà đi dạo công viên và ăn trưa ở nhà hàng.'],
      ['In the evening, we go home.', 'Buổi tối, cả nhà về nhà.'],
    ],
    qs: [
      ['Mẹ đi đến đâu?', 'Bệnh viện', 'Ngân hàng', 'Trường học', 'Chợ'],
      ['Thứ Bảy cả nhà đi đâu?', 'Chợ và cửa hàng', 'Công viên', 'Nhà hàng', 'Bệnh viện'],
      ['Chủ nhật cả nhà ăn trưa ở đâu?', 'Ở nhà hàng', 'Ở nhà', 'Ở trường', 'Ở ngân hàng'],
    ],
    dialog: [
      ['A', 'Good morning, Nam! I go to the market.', 'Chào Nam! Mình đi chợ đây.'],
      ['B', 'I go to the park with Lucky.', 'Mình đi công viên với Lucky.'],
      ['A', 'Is the park on this street?', 'Công viên ở trên phố này à?'],
      ['B', 'Yes. The park is on this street.', 'Ừ. Công viên ở ngay phố này.'],
      ['A', 'And the restaurant?', 'Còn nhà hàng thì sao?'],
      ['B', 'It is at the market. We eat lunch there!', 'Nó ở chỗ chợ. Trưa nay mình ăn ở đó nhé!'],
    ],
  });

  R(15, {
    title: 'Quần áo mùa đông',
    text: [
      ['It is winter, and it is cold.', 'Đang là mùa đông, trời lạnh.'],
      ['Lan wears her red coat and her black hat.', 'Lan mặc áo khoác đỏ và đội mũ đen.'],
      ['Nam wears his blue jeans and his brown shoes.', 'Nam mặc quần jean xanh và đi giày nâu.'],
      ['Their mother wears a green coat.', 'Mẹ của hai bạn mặc áo khoác xanh lá.'],
      ['These are our socks: pink, yellow and purple!', 'Đây là tất của chúng tôi: hồng, vàng và tím!'],
      ['Those are our bags. We go to school.', 'Kia là cặp của chúng tôi. Chúng tôi đi học đây.'],
    ],
    qs: [
      ['Lan mặc áo khoác màu gì?', 'Màu đỏ', 'Màu xanh', 'Màu đen', 'Màu trắng'],
      ['Nam đi giày màu gì?', 'Màu nâu', 'Màu đen', 'Màu hồng', 'Màu trắng'],
      ['Đang là mùa gì?', 'Mùa đông', 'Mùa hè', 'Mùa xuân', 'Mùa thu'],
    ],
    dialog: [
      ['A', 'Are these your shoes?', 'Đây có phải giày của bạn không?'],
      ['B', 'No, those are my shoes. These are his shoes.', 'Không, kia mới là giày của mình. Đây là giày của cậu ấy.'],
      ['A', 'And this hat? Is it her hat?', 'Còn cái mũ này? Có phải mũ của bạn ấy không?'],
      ['B', 'Yes, it is her hat.', 'Đúng, đó là mũ của bạn ấy.'],
      ['A', 'It is cold. I wear my coat.', 'Trời lạnh quá. Mình mặc áo khoác đây.'],
      ['B', 'Wear your socks too!', 'Đi cả tất vào nữa nhé!'],
    ],
  });

  R(16, {
    title: 'Sở thích của gia đình tôi',
    text: [
      ['My family likes sport.', 'Gia đình tôi thích thể thao.'],
      ['My father likes football. He plays football on Sunday.', 'Bố tôi thích bóng đá. Bố chơi bóng đá vào Chủ nhật.'],
      ['My mother likes swimming in summer.', 'Mẹ tôi thích bơi vào mùa hè.'],
      ['My sister likes songs and dancing.', 'Chị tôi thích các bài hát và nhảy múa.'],
      ['My brother likes games and movies.', 'Em trai tôi thích trò chơi và phim.'],
      ['And I? I like reading books.', 'Còn tôi? Tôi thích đọc sách.'],
    ],
    qs: [
      ['Bố thích gì?', 'Bóng đá', 'Bơi', 'Âm nhạc', 'Phim'],
      ['Ai thích bơi?', 'Mẹ', 'Bố', 'Chị gái', 'Em trai'],
      ['Người kể thích làm gì?', 'Đọc sách', 'Chơi trò chơi', 'Nhảy múa', 'Chơi bóng đá'],
    ],
    dialog: [
      ['A', 'I like football. And you?', 'Mình thích bóng đá. Còn bạn?'],
      ['B', 'I like swimming.', 'Mình thích bơi.'],
      ['A', 'We play football on Saturday.', 'Thứ Bảy bọn mình chơi bóng đá đấy.'],
      ['B', 'Sorry, I like music and dancing.', 'Xin lỗi nhé, mình thích âm nhạc và nhảy múa hơn.'],
      ['A', 'And movies?', 'Còn phim thì sao?'],
      ['B', 'Yes! A movie on Sunday, please!', 'Thích chứ! Chủ nhật đi xem phim nhé!'],
    ],
  });

  R(17, {
    title: 'Lucky bị ốm à?',
    text: [
      ["Today, Lucky isn't happy.", 'Hôm nay, Lucky không vui.'],
      ["It isn't hungry, and it isn't thirsty.", 'Nó không đói, cũng không khát.'],
      ['It sleeps and sleeps.', 'Nó cứ ngủ mãi.'],
      ['Nam is sad. "Is Lucky sick?"', 'Nam buồn lắm. "Lucky bị ốm à?"'],
      ['Nam and his father go to the doctor with Lucky.', 'Nam và bố đưa Lucky đi bác sĩ.'],
      ['Lucky is fine. It is tired.', 'Lucky vẫn khỏe. Nó chỉ mệt thôi.'],
      ['Nam is happy, and Lucky is happy too!', 'Nam vui, và Lucky cũng vui!'],
    ],
    qs: [
      ['Hôm nay Lucky thế nào?', 'Không vui', 'Rất vui', 'Đói bụng', 'Khát nước'],
      ['Ai đưa Lucky đi bác sĩ?', 'Nam và bố', 'Mẹ', 'Lan', 'Bà'],
      ['Thật ra Lucky bị sao?', 'Chỉ mệt thôi', 'Bị ốm nặng', 'Bị đói', 'Bị sợ'],
    ],
    dialog: [
      ['A', 'How are you today?', 'Hôm nay bạn thế nào?'],
      ["B", "I'm not fine. I'm tired.", 'Mình không khỏe. Mình mệt.'],
      ['A', 'Are you hungry?', 'Bạn có đói không?'],
      ['B', "No, I'm not hungry. I'm thirsty.", 'Không, mình không đói. Mình khát.'],
      ['A', 'Drink water, please.', 'Uống nước đi.'],
      ['B', "Thank you. I'm fine!", 'Cảm ơn. Mình ổn rồi!'],
    ],
  });

  R(18, {
    title: 'Chuyến đi mùa hè',
    text: [
      ["In summer, my family travels to my grandmother's city.", 'Mùa hè, gia đình tôi đi du lịch đến thành phố của bà.'],
      ['We go by train.', 'Chúng tôi đi bằng tàu hỏa.'],
      ["The tickets are in my mother's bag.", 'Vé ở trong túi của mẹ.'],
      ['On the train, I read, and my brother sleeps.', 'Trên tàu, tôi đọc sách, còn em trai tôi ngủ.'],
      ["In the city, we go by taxi to my grandmother's home.", 'Đến thành phố, chúng tôi đi taxi tới nhà bà.'],
      ['My grandfather? He goes to the market by bike.', 'Còn ông tôi? Ông đi chợ bằng xe đạp.'],
      ['I like travelling by train!', 'Tôi thích đi du lịch bằng tàu hỏa!'],
    ],
    qs: [
      ['Gia đình đi du lịch bằng gì?', 'Tàu hỏa', 'Máy bay', 'Xe buýt', 'Thuyền'],
      ['Vé ở đâu?', 'Trong túi của mẹ', 'Trên bàn', 'Trong túi của bố', 'Ở nhà'],
      ['Ông đi chợ bằng gì?', 'Xe đạp', 'Ô tô', 'Taxi', 'Xe máy'],
    ],
    dialog: [
      ['A', 'I go to school by bus. And you?', 'Mình đi học bằng xe buýt. Còn bạn?'],
      ['B', 'I go by bike.', 'Mình đi xe đạp.'],
      ['A', 'In summer, we travel by plane!', 'Mùa hè, nhà mình đi du lịch bằng máy bay!'],
      ['B', 'By plane? I like planes!', 'Bằng máy bay à? Mình thích máy bay lắm!'],
      ['A', 'And you?', 'Còn nhà bạn?'],
      ['B', 'We travel by boat.', 'Nhà mình đi du lịch bằng thuyền.'],
    ],
  });

  R(19, {
    title: 'Đi chợ cùng mẹ', extra: ['but'],
    text: [
      ['On Saturday, I go to the market with my mother.', 'Thứ Bảy, tôi đi chợ cùng mẹ.'],
      ['My mother wants rice, eggs and fish.', 'Mẹ muốn mua gạo, trứng và cá.'],
      ['A farmer sells apples. "How much are the apples?"', 'Một bác nông dân bán táo. "Táo bao nhiêu tiền ạ?"'],
      ['The price is cheap. My mother buys ten apples.', 'Giá rẻ. Mẹ mua mười quả táo.'],
      ['I want a red hat, but it is expensive.', 'Tôi muốn một cái mũ đỏ, nhưng nó đắt quá.'],
      ['My mother pays with cash.', 'Mẹ trả bằng tiền mặt.'],
      ['We go home by bus.', 'Chúng tôi về nhà bằng xe buýt.'],
    ],
    qs: [
      ['Ai bán táo?', 'Một bác nông dân', 'Mẹ', 'Một tài xế', 'Một giáo viên'],
      ['Mẹ mua bao nhiêu quả táo?', 'Mười quả', 'Hai quả', 'Năm quả', 'Ba quả'],
      ['Vì sao không mua cái mũ đỏ?', 'Vì nó đắt', 'Vì nó rẻ', 'Vì nó màu xanh', 'Vì mẹ không thích'],
    ],
    dialog: [
      ['A', 'Good morning! I want this hat. How much is it?', 'Chào chị! Tôi muốn cái mũ này. Bao nhiêu tiền ạ?'],
      ['B', 'It is ten. It is cheap!', 'Mười nghìn thôi. Rẻ lắm!'],
      ['A', 'And these shoes? How much are they?', 'Còn đôi giày này? Bao nhiêu tiền ạ?'],
      ['B', 'They are expensive.', 'Đôi đó đắt đấy.'],
      ['A', 'I want the hat, please. Can I pay with cash?', 'Tôi lấy cái mũ nhé. Tôi trả tiền mặt được không?'],
      ['B', 'Yes, thank you!', 'Được ạ, cảm ơn!'],
    ],
  });

  R(20, {
    title: 'Cậu bé hay hỏi',
    text: [
      ['Minh is five years old.', 'Minh năm tuổi.'],
      ['He asks questions on Monday, on Tuesday and on Sunday!', 'Cậu bé hỏi suốt, thứ Hai, thứ Ba, cả Chủ nhật!'],
      ['"Why is the sun hot? Where does the rain go?"', '"Tại sao mặt trời nóng? Mưa đi đâu thế?"'],
      ['His mother knows the answers.', 'Mẹ cậu bé biết hết các câu trả lời.'],
      ['"Do you understand, Minh?" she asks.', '"Con hiểu chưa, Minh?" mẹ hỏi.'],
      ['"Yes! And why is the snow white?"', '"Dạ hiểu! Thế tại sao tuyết lại màu trắng?"'],
    ],
    qs: [
      ['Minh bao nhiêu tuổi?', 'Năm tuổi', 'Mười tuổi', 'Bảy tuổi', 'Ba tuổi'],
      ['Ai biết các câu trả lời?', 'Mẹ của Minh', 'Bố của Minh', 'Thầy giáo', 'Lan'],
      ['Câu hỏi cuối của Minh là gì?', 'Tại sao tuyết màu trắng?', 'Tại sao mặt trời nóng?', 'Mưa đi đâu?', 'Mẹ đi đâu?'],
    ],
    dialog: [
      ['A', 'Where is the bank?', 'Ngân hàng ở đâu ạ?'],
      ['B', 'It is on Green Street.', 'Nó ở phố Green.'],
      ['A', 'Sorry, which street?', 'Xin lỗi, phố nào ạ?'],
      ['B', 'Green Street. Do you know the park?', 'Phố Green. Bạn có biết công viên không?'],
      ['A', 'Yes, I know the park.', 'Vâng, tôi biết công viên.'],
      ['B', 'The bank is at the park.', 'Ngân hàng ở ngay chỗ công viên.'],
      ['A', 'Thank you! I understand.', 'Cảm ơn! Tôi hiểu rồi.'],
    ],
  });

  R(21, {
    title: 'Giờ học tiếng Anh',
    text: [
      ['Our English lesson is on Tuesday and Thursday.', 'Giờ học tiếng Anh của chúng tôi vào thứ Ba và thứ Năm.'],
      ['Our teacher is Tom. He teaches English.', 'Thầy giáo của chúng tôi là thầy Tom. Thầy dạy tiếng Anh.'],
      ['We learn English with songs and games.', 'Chúng tôi học tiếng Anh qua bài hát và trò chơi.'],
      ['I write in my notebook with a pencil.', 'Tôi viết vào vở bằng bút chì.'],
      ["Nam doesn't like homework.", 'Nam không thích bài tập về nhà.'],
      ['There is a test on Friday. Nam is scared!', 'Thứ Sáu có bài kiểm tra. Nam sợ lắm!'],
      ['On Friday, Nam is happy. He knows the answers!', 'Thứ Sáu, Nam lại vui. Cậu ấy biết hết các câu trả lời!'],
    ],
    qs: [
      ['Giờ học tiếng Anh vào những ngày nào?', 'Thứ Ba và thứ Năm', 'Thứ Hai và thứ Tư', 'Thứ Bảy', 'Chủ nhật'],
      ['Nam không thích gì?', 'Bài tập về nhà', 'Bài hát', 'Trò chơi', 'Tiếng Anh'],
      ['Thứ Sáu có gì?', 'Bài kiểm tra', 'Một bữa tiệc', 'Một bộ phim', 'Trận bóng đá'],
    ],
    dialog: [
      ['A', 'Is this your pen?', 'Đây có phải bút của bạn không?'],
      ['B', "No, my pen is blue. I don't know.", 'Không, bút của mình màu xanh. Mình không biết.'],
      ['A', 'Do you understand the homework?', 'Bạn có hiểu bài tập về nhà không?'],
      ['B', "No, I don't. Do you?", 'Không. Còn bạn?'],
      ['A', 'Yes. We learn it in the lesson today.', 'Có. Hôm nay mình học bài đó trên lớp rồi.'],
      ['B', 'Thank you! The test is tomorrow.', 'Cảm ơn nhé! Ngày mai kiểm tra rồi.'],
    ],
  });

  R(22, {
    title: 'Bữa tối của gia đình',
    text: [
      ["It is seven o'clock in the evening.", 'Bây giờ là bảy giờ tối.'],
      ['My mother is a good cook.', 'Mẹ tôi nấu ăn rất giỏi.'],
      ['There is some chicken soup and some rice on the table.', 'Trên bàn có súp gà và cơm.'],
      ["My brother doesn't like vegetables. He wants some meat.", 'Em trai tôi không thích rau. Em ấy muốn ăn thịt.'],
      ['Is there any cake?', 'Có bánh ngọt không?'],
      ["No, there isn't any cake.", 'Không, không có bánh ngọt.'],
      ['But there is some fruit: bananas and apples!', 'Nhưng có trái cây: chuối và táo!'],
    ],
    qs: [
      ['Trên bàn có món gì?', 'Súp gà và cơm', 'Bánh mì kẹp', 'Bánh ngọt', 'Cá'],
      ['Em trai không thích gì?', 'Rau', 'Thịt', 'Chuối', 'Súp'],
      ['Có bánh ngọt không?', 'Không có', 'Có rất nhiều', 'Có một cái', 'Có hai cái'],
    ],
    dialog: [
      ['A', "I'm hungry. Is there any bread?", 'Mình đói quá. Có bánh mì không?'],
      ['B', "No, there isn't any bread.", 'Không, không có bánh mì.'],
      ['A', 'Is there any rice?', 'Có cơm không?'],
      ['B', 'Yes, there is some rice and some chicken.', 'Có, có cơm và thịt gà.'],
      ['A', 'Some chicken, please! And some salt.', 'Cho mình ít gà nhé! Và chút muối.'],
      ['B', 'Yes! And some soup?', 'Được! Thêm chút súp không?'],
    ],
  });

  R(23, {
    title: 'Bạn tốt của tôi',
    text: [
      ['Mai is my good friend.', 'Mai là bạn tốt của tôi.'],
      ['She is tall and thin.', 'Bạn ấy cao và gầy.'],
      ['She has long black hair and brown eyes.', 'Bạn ấy có mái tóc đen dài và đôi mắt nâu.'],
      ['Mai is smart. She knows the answers in English lessons.', 'Mai thông minh lắm. Giờ tiếng Anh bạn ấy biết hết các câu trả lời.'],
      ['She is kind and funny.', 'Bạn ấy tốt bụng và vui tính.'],
      ['Mai has a dog. It is short and strong!', 'Mai có một con chó. Nó thấp nhưng khỏe lắm!'],
    ],
    qs: [
      ['Mai trông thế nào?', 'Cao và gầy', 'Thấp và khỏe', 'Thấp và gầy', 'Cao và khỏe'],
      ['Tóc của Mai thế nào?', 'Dài và đen', 'Ngắn và nâu', 'Dài và vàng', 'Ngắn và đen'],
      ['Con chó của Mai thế nào?', 'Thấp và khỏe', 'Cao và gầy', 'Vui tính', 'Thông minh'],
    ],
    dialog: [
      ['A', 'Who is that?', 'Đó là ai vậy?'],
      ['B', 'That is my brother. He is a student.', 'Đó là anh trai mình. Anh ấy là sinh viên.'],
      ['A', 'He is tall!', 'Anh ấy cao thế!'],
      ['B', 'Yes, and he is strong. He plays football.', 'Ừ, và anh ấy khỏe nữa. Anh ấy chơi bóng đá.'],
      ['A', 'Is he funny?', 'Anh ấy có vui tính không?'],
      ['B', 'Yes! He is kind and funny.', 'Có! Anh ấy tốt bụng và vui tính.'],
    ],
  });

  R(24, {
    title: 'Sáng Chủ nhật ở nhà',
    text: [
      ['It is Sunday morning. My family is at home now.', 'Bây giờ là sáng Chủ nhật. Cả nhà tôi đều ở nhà.'],
      ['My father is washing the car.', 'Bố tôi đang rửa xe ô tô.'],
      ['My mother is cleaning the windows.', 'Mẹ tôi đang lau cửa sổ.'],
      ['My brother is watching a movie, and my sister is listening to music.', 'Em trai tôi đang xem phim, còn chị tôi đang nghe nhạc.'],
      ['And I? I am helping my grandmother. We are cooking lunch.', 'Còn tôi? Tôi đang giúp bà. Hai bà cháu đang nấu bữa trưa.'],
      ['Lucky is waiting for lunch at the door!', 'Lucky đang ngồi đợi bữa trưa ở cửa!'],
    ],
    qs: [
      ['Bố đang làm gì?', 'Rửa xe ô tô', 'Xem phim', 'Nấu ăn', 'Lau cửa sổ'],
      ['Ai đang nghe nhạc?', 'Chị gái', 'Em trai', 'Mẹ', 'Bà'],
      ['Lucky đang làm gì?', 'Đợi bữa trưa ở cửa', 'Ngủ trên ghế sofa', 'Chạy trong công viên', 'Ăn bánh ngọt'],
    ],
    dialog: [
      ['A', 'Hello, Mai! What are you doing?', 'Chào Mai! Bạn đang làm gì đó?'],
      ['B', "I'm waiting for the bus. And you?", 'Mình đang đợi xe buýt. Còn bạn?'],
      ['A', "I'm walking to the park.", 'Mình đang đi bộ ra công viên.'],
      ['B', 'Is Nam with you?', 'Nam có đi cùng bạn không?'],
      ['A', 'No, he is cleaning his room now.', 'Không, cậu ấy đang dọn phòng.'],
      ['B', 'Look, my bus! Goodbye!', 'Nhìn kìa, xe buýt của mình tới rồi! Tạm biệt nhé!'],
    ],
  });

  R(25, {
    title: 'Sinh nhật cuối tuần trước',
    text: [
      ['Last weekend was my birthday.', 'Cuối tuần trước là sinh nhật tôi.'],
      ['I was ten years old.', 'Tôi tròn mười tuổi.'],
      ['There was a party at my home.', 'Đã có một bữa tiệc ở nhà tôi.'],
      ['My friends were there: Mai, Nam and Minh.', 'Các bạn tôi đều đến: Mai, Nam và Minh.'],
      ['There were some cakes and some juice.', 'Có bánh ngọt và nước ép.'],
      ['My mother was busy for two hours.', 'Mẹ tôi đã bận rộn suốt hai tiếng.'],
      ['It was a happy birthday!', 'Đó là một ngày sinh nhật thật vui!'],
    ],
    qs: [
      ['Sinh nhật diễn ra khi nào?', 'Cuối tuần trước', 'Hôm qua', 'Tháng trước', 'Ngày mai'],
      ['Người kể tròn bao nhiêu tuổi?', 'Mười tuổi', 'Chín tuổi', 'Tám tuổi', 'Bảy tuổi'],
      ['Ở bữa tiệc có gì?', 'Bánh ngọt và nước ép', 'Súp và cơm', 'Bia và cà phê', 'Bánh mì kẹp'],
    ],
    dialog: [
      ['A', 'Where were you last weekend?', 'Cuối tuần trước bạn ở đâu?'],
      ['B', 'I was on holiday with my family.', 'Mình đi nghỉ lễ cùng gia đình.'],
      ['A', 'Was it hot?', 'Trời có nóng không?'],
      ['B', 'Yes, it was hot. And you?', 'Có, nóng lắm. Còn bạn?'],
      ['A', 'I was at home. I was busy with homework.', 'Mình ở nhà. Mình bận làm bài tập.'],
      ['B', 'Two days of homework? Sorry!', 'Hai ngày làm bài tập á? Tội bạn quá!'],
    ],
  });
  // ===== TỪ BÀI 26: tạo tự động bởi scripts/build-content.mjs, không sửa tay =====
  R(26, {
    title: 'Hàng xóm của Nam',
    text: [
      ["Nam's home is on a long street.", 'Nhà Nam ở trên một con phố dài.'],
      ['His neighbors are kind people.', 'Hàng xóm của cậu là những người tốt bụng.'],
      ['The man in the white shirt is a doctor, and the young woman is a singer.', 'Người đàn ông mặc áo sơ mi trắng là bác sĩ, còn cô gái trẻ là ca sĩ.'],
      ["The singer's cat is black. The doctor's dog is brown.", 'Mèo của cô ca sĩ màu đen. Chó của bác sĩ màu nâu.'],
      ["Tom is Nam's friend. He is a funny boy, and his sister is a smart girl.", 'Tom là bạn của Nam. Cậu ấy vui tính, còn em gái cậu là một cô bé thông minh.'],
      ["Today there is a party at Tom's home.", 'Hôm nay có tiệc ở nhà Tom.'],
      ["The guests are adults and children. The children's cake is on the table.", 'Khách có cả người lớn lẫn trẻ em. Bánh của bọn trẻ ở trên bàn.'],
      ["There is a woman at the door. Is she a stranger? No, she is Nam's mother!", 'Có một người phụ nữ ở cửa. Người lạ à? Không, đó là mẹ của Nam!'],
    ],
    qs: [
      ['Con mèo màu đen là của ai?', 'Cô ca sĩ', 'Bác sĩ', 'Nam', 'Tom'],
      ['Hôm nay có gì ở nhà Tom?', 'Một bữa tiệc', 'Một bài kiểm tra', 'Một buổi học tiếng Anh', 'Một trận bóng đá'],
      ['Người phụ nữ ở cửa là ai?', 'Mẹ của Nam', 'Một người lạ', 'Cô ca sĩ', 'Em gái Tom'],
    ],
  });
  R(27, {
    title: 'Chiếc xe đạp mới của Minh',
    text: [
      ['Minh has two bikes: a red bike and a blue bike.', 'Minh có hai chiếc xe đạp: một chiếc màu đỏ và một chiếc màu xanh.'],
      ['The red bike is old and heavy. It is dirty too.', 'Chiếc màu đỏ vừa cũ vừa nặng. Nó còn bẩn nữa.'],
      ['The blue bike is new. It is lighter than the red bike.', 'Chiếc màu xanh mới tinh. Nó nhẹ hơn chiếc màu đỏ.'],
      ['It is more expensive too.', 'Nó cũng đắt hơn.'],
      ['Today it is raining, and the street is wet.', 'Hôm nay trời mưa, đường phố ướt hết.'],
      ['Minh goes to school on the old bike.', 'Minh đi học bằng chiếc xe cũ.'],
      ['His shoes are wet, but he is happy.', 'Giày cậu bị ướt, nhưng cậu vẫn vui.'],
      ['His new bike is at home. It is clean and dry!', 'Chiếc xe mới đang ở nhà. Nó vẫn sạch và khô!'],
    ],
    qs: [
      ['Chiếc xe nào nhẹ hơn?', 'Chiếc màu xanh', 'Chiếc màu đỏ', 'Hai chiếc bằng nhau', 'Chiếc màu đen'],
      ['Hôm nay trời thế nào?', 'Trời mưa', 'Trời nắng', 'Trời có tuyết', 'Trời nóng'],
      ['Vì sao chiếc xe mới vẫn khô?', 'Vì nó ở nhà', 'Vì trời nắng', 'Vì Minh vừa lau nó', 'Vì đường không ướt'],
    ],
  });
  R(28, {
    title: 'Cùng nấu bữa tối',
    text: [
      ['It is Saturday evening. Lan and Nam are in the kitchen.', 'Tối thứ Bảy. Lan và Nam đang ở trong bếp.'],
      ["\"Let's cook dinner for our mother and father!\"", '"Mình nấu bữa tối cho bố mẹ đi!"'],
      ['Nam washes the bowls and the plates.', 'Nam rửa bát và đĩa.'],
      ['The water is cold, and his hands are wet.', 'Nước thì lạnh, tay cậu ướt hết.'],
      ["\"Don't open the oven, Nam! It is hot!\"", '"Nam ơi, đừng mở lò nướng! Nóng đấy!"'],
      ['There are four glasses, four forks and four spoons on the table.', 'Trên bàn có bốn cái ly, bốn cái nĩa và bốn cái thìa.'],
      ['Their mother and father are at the door.', 'Bố mẹ đang đứng ở cửa.'],
      ["\"Look! It is dinner time! Please sit, and let's eat!\"", '"Bố mẹ nhìn này! Tới giờ ăn tối rồi! Mời bố mẹ ngồi, mình ăn thôi!"'],
    ],
    qs: [
      ['Ai đang ở trong bếp?', 'Lan và Nam', 'Bố và mẹ', 'Nam và bà', 'Lan và bố'],
      ['Vì sao Nam không nên mở lò nướng?', 'Vì nó nóng', 'Vì nó trống', 'Vì nó bẩn', 'Vì nó cũ'],
      ['Trên bàn có mấy cái nĩa?', 'Bốn', 'Hai', 'Ba', 'Năm'],
    ],
  });
  R(29, {
    title: 'Chìa khóa ở đâu?',
    text: [
      ['Mai has a new home. There is a garden in front of it.', 'Mai có nhà mới. Phía trước nhà có một khu vườn.'],
      ['The kitchen is between the living room and the bathroom.', 'Nhà bếp nằm giữa phòng khách và phòng tắm.'],
      ["Mai's bedroom is above the living room.", 'Phòng ngủ của Mai ở phía trên phòng khách.'],
      ['There is a mirror on the wall, next to her bed.', 'Có một chiếc gương trên tường, cạnh giường của cô bé.'],
      ["Now Mai is at the door, but she doesn't have the key!", 'Giờ Mai đang đứng ở cửa, nhưng cô bé không có chìa khóa!'],
      ['Is it in her bag? No. Is it under the chair? No.', 'Nó ở trong túi à? Không. Ở dưới ghế à? Cũng không.'],
      ['"Lan, do you have my key?" "No, but look at your cat!"', '"Lan ơi, bạn có cầm chìa khóa của mình không?" "Không, nhưng nhìn con mèo của bạn kìa!"'],
      ['The cat is on the roof, and the key is in its mouth!', 'Con mèo đang ở trên mái nhà, miệng ngậm chìa khóa!'],
    ],
    qs: [
      ['Nhà bếp nằm ở đâu?', 'Giữa phòng khách và phòng tắm', 'Phía trên phòng khách', 'Trong vườn', 'Cạnh phòng ngủ'],
      ['Mai không có gì trong tay?', 'Chìa khóa', 'Cái túi', 'Cái gương', 'Con mèo'],
      ['Con mèo đang ở đâu?', 'Trên mái nhà', 'Dưới ghế', 'Trong vườn', 'Trong bếp'],
    ],
  });
  R(30, {
    title: 'Bố trong phòng tắm',
    text: [
      ["My father always gets up at six o'clock.", 'Bố tôi luôn dậy lúc sáu giờ.'],
      ['He usually has a hot shower.', 'Bố thường tắm nước nóng.'],
      ['He often listens to music in the bathroom.', 'Bố hay nghe nhạc trong phòng tắm.'],
      ['Sometimes he is in the bathroom for one hour!', 'Có hôm bố ở trong phòng tắm cả tiếng đồng hồ!'],
      ['I wait at the door with my towel and my toothbrush.', 'Tôi đứng đợi ở cửa với khăn tắm và bàn chải đánh răng.'],
      ["Today there isn't any toothpaste, and the soap is on the floor.", 'Hôm nay hết kem đánh răng, còn xà phòng thì nằm dưới sàn.'],
      ["My father's comb is in the bathtub.", 'Lược của bố thì ở trong bồn tắm.'],
      ['Our bathroom is never clean in the morning, but my father is always happy!', 'Buổi sáng phòng tắm nhà tôi chẳng bao giờ sạch, nhưng bố thì lúc nào cũng vui!'],
    ],
    qs: [
      ['Bố luôn dậy lúc mấy giờ?', 'Sáu giờ', 'Bảy giờ', 'Tám giờ', 'Năm giờ'],
      ['Bố hay làm gì trong phòng tắm?', 'Nghe nhạc', 'Đọc sách', 'Uống cà phê', 'Gọi điện thoại'],
      ['Cái lược của bố ở đâu?', 'Trong bồn tắm', 'Dưới sàn nhà', 'Trên bàn', 'Trong túi'],
    ],
  });
  R(31, {
    title: 'Món súp của bà',
    text: [
      ['My grandmother is cooking soup in the kitchen.', 'Bà tôi đang nấu súp trong bếp.'],
      ["How many vegetables are there in her soup? Let's look!", 'Trong món súp của bà có bao nhiêu loại rau? Cùng xem nào!'],
      ['There are four carrots, five potatoes and two onions.', 'Có bốn củ cà rốt, năm củ khoai tây và hai củ hành tây.'],
      ['There are many mushrooms and many beans too.', 'Còn có nhiều nấm và nhiều đậu nữa.'],
      ["There isn't much garlic. My grandfather doesn't like it.", 'Không có nhiều tỏi. Ông tôi không thích tỏi.'],
      ['How much pepper does she want? Not much!', 'Bà muốn bao nhiêu hạt tiêu? Một chút thôi!'],
      ['Now the soup is hot. How many bowls do we want?', 'Giờ súp đã nóng. Cả nhà cần mấy bát đây?'],
      ["I want three bowls! I am always hungry at my grandmother's home.", 'Tôi muốn ba bát! Ở nhà bà lúc nào tôi cũng đói.'],
    ],
    qs: [
      ['Món súp có mấy củ khoai tây?', 'Năm', 'Bốn', 'Hai', 'Ba'],
      ['Vì sao súp không có nhiều tỏi?', 'Vì ông không thích tỏi', 'Vì nhà hết tỏi', 'Vì tỏi đắt', 'Vì bà không thích tỏi'],
      ['Bạn nhỏ muốn ăn mấy bát?', 'Ba', 'Một', 'Hai', 'Năm'],
    ],
  });
  R(32, {
    title: 'Ly nước ép của Mai',
    text: [
      ['Mai is in the kitchen. There is a lot of fruit on the table.', 'Mai đang ở trong bếp. Trên bàn có rất nhiều trái cây.'],
      ['There are a few grapes, a few strawberries and a big watermelon.', 'Có vài quả nho, vài quả dâu tây và một quả dưa hấu to.'],
      ['Mai wants a big glass of fruit juice.', 'Mai muốn một ly nước ép trái cây thật to.'],
      ['One mango, two peaches and a little lemon. Good!', 'Một quả xoài, hai quả đào và một chút chanh. Ngon rồi!'],
      ['"Do you want a little sugar, Minh?"', '"Em có muốn một chút đường không, Minh?"'],
      ["But Minh doesn't want a little sugar. He wants a lot of sugar!", 'Nhưng Minh không muốn một chút đường. Cậu muốn thật nhiều đường cơ!'],
      ['Mai drinks a little juice, and she is not happy.', 'Mai uống một chút và không vui chút nào.'],
      ['But Minh is happy. He drinks five glasses!', 'Còn Minh thì vui lắm. Cậu uống liền năm ly!'],
    ],
    qs: [
      ['Quả nào to?', 'Dưa hấu', 'Nho', 'Đào', 'Dâu tây'],
      ['Minh muốn gì?', 'Thật nhiều đường', 'Một chút chanh', 'Thật nhiều muối', 'Không có đường'],
      ['Minh uống mấy ly?', 'Năm', 'Một', 'Hai', 'Ba'],
    ],
  });
  R(33, {
    title: 'Sinh nhật ở nhà hàng',
    text: [
      ["It is Nam's birthday. His family is at a restaurant.", 'Hôm nay là sinh nhật Nam. Cả nhà cậu đang ở nhà hàng.'],
      ['His father would like beef and a big salad.', 'Bố muốn ăn thịt bò và một đĩa rau trộn lớn.'],
      ['His mother would like to eat seafood.', 'Mẹ muốn ăn hải sản.'],
      ["His grandmother doesn't like seafood. She would like pork noodles.", 'Bà không thích hải sản. Bà muốn ăn mì thịt heo.'],
      ['And Nam? He would like a pizza with a lot of cheese.', 'Còn Nam? Cậu muốn một chiếc pizza thật nhiều phô mai.'],
      ['"Would you like some ice cream too, Nam?"', '"Con có muốn ăn kem nữa không, Nam?"'],
      ['"Yes, please! I would like chocolate ice cream!"', '"Có ạ! Con muốn kem sô-cô-la!"'],
      ['And look! There is a big birthday cake behind the door!', 'Và nhìn kìa! Phía sau cánh cửa có một chiếc bánh sinh nhật thật to!'],
    ],
    qs: [
      ['Mẹ muốn ăn gì?', 'Hải sản', 'Thịt bò', 'Pizza', 'Mì thịt heo'],
      ['Ai không thích hải sản?', 'Bà', 'Bố', 'Mẹ', 'Nam'],
      ['Nam muốn ăn kem vị gì?', 'Sô-cô-la', 'Dâu tây', 'Xoài', 'Dừa'],
    ],
  });
  R(34, {
    title: 'Chiếc răng đầu tiên',
    text: [
      ["My sister's baby has a new tooth!", 'Em bé nhà chị tôi có một chiếc răng mới!'],
      ['His face is small, but his mouth is big.', 'Mặt em nhỏ nhưng miệng thì to.'],
      ['He is always hungry, so his fingers are always in his mouth.', 'Em lúc nào cũng đói, nên ngón tay lúc nào cũng ở trong miệng.'],
      ['My grandmother is happy because the baby is strong.', 'Bà tôi vui vì em bé khỏe mạnh.'],
      ["The baby likes to sit on my father's shoulders.", 'Em bé thích ngồi trên vai bố tôi.'],
      ["My father's back is tired, but his heart is warm.", 'Lưng bố tôi mỏi, nhưng lòng bố thì ấm áp.'],
      ['The baby wants to run, but his knees are not strong.', 'Em bé muốn chạy, nhưng đầu gối em chưa vững.'],
      ['So we walk and walk, and he is happy.', 'Vì vậy hai cậu cháu cứ đi bộ mãi, và em rất vui.'],
    ],
    qs: [
      ['Em bé mới có gì?', 'Một chiếc răng', 'Một đôi giày', 'Một quả bóng', 'Một chiếc mũ'],
      ['Em bé thích ngồi ở đâu?', 'Trên vai', 'Trên giường', 'Trên ghế', 'Dưới sàn nhà'],
      ['Vì sao em bé chưa chạy được?', 'Đầu gối chưa vững', 'Em đang ngủ', 'Em đang đói', 'Em bị ốm'],
    ],
  });
  R(35, {
    title: 'Minh đi khám răng',
    text: [
      ['Minh has a toothache today.', 'Hôm nay Minh bị đau răng.'],
      ["He has a headache too, so he can't sleep.", 'Cậu còn bị đau đầu nên không ngủ được.'],
      ['"Minh, you should go to the dentist."', '"Minh, con nên đi khám nha sĩ."'],
      ['But Minh is scared of the dentist!', 'Nhưng Minh sợ nha sĩ!'],
      ['The dentist is a young woman. She is kind and funny.', 'Nha sĩ là một cô còn trẻ, vừa hiền vừa vui tính.'],
      ["\"You eat a lot of chocolate, Minh. You shouldn't eat it at night.\"", '"Cháu ăn nhiều sô-cô-la quá, Minh à. Cháu không nên ăn vào ban đêm."'],
      ['"You should eat vegetables and fruit. They are healthy."', '"Cháu nên ăn rau và trái cây. Chúng tốt cho sức khỏe."'],
      ["Now Minh's tooth is fine, and he isn't scared.", 'Giờ răng Minh ổn rồi, và cậu cũng hết sợ.'],
    ],
    qs: [
      ['Vì sao Minh không ngủ được?', 'Vì đau răng và đau đầu', 'Vì trời nóng', 'Vì đói bụng', 'Vì có bài kiểm tra'],
      ['Nha sĩ là người thế nào?', 'Hiền và vui tính', 'Già và khó tính', 'Buồn bã', 'Bận rộn'],
      ['Minh không nên làm gì?', 'Ăn sô-cô-la vào ban đêm', 'Uống sữa', 'Ăn rau', 'Đi ngủ sớm'],
    ],
  });
  R(36, {
    title: 'Một ngày ở sở thú',
    text: [
      ['Lan and her father are at the zoo today.', 'Hôm nay Lan và bố đi sở thú.'],
      ['It is the biggest zoo in the city, and it is full of children.', 'Đây là sở thú lớn nhất thành phố, và có rất đông trẻ em.'],
      ['The elephants are the heaviest animals. They are eating bananas.', 'Voi là con vật nặng nhất. Chúng đang ăn chuối.'],
      ['The giraffe is the tallest animal. Its head is above the wall!', 'Hươu cao cổ là con vật cao nhất. Đầu nó cao hơn cả bức tường!'],
      ['The zebras are black and white, and the lion is sleeping in the sun.', 'Ngựa vằn có màu đen trắng, còn sư tử đang ngủ dưới nắng.'],
      ['Lan is scared of the wolf, but she likes the baby kangaroo.', 'Lan sợ chó sói, nhưng cô bé thích chuột túi con.'],
      ["Where is the monkey? It is on the roof, and it has Lan's hat!", 'Con khỉ đâu rồi? Nó ở trên mái nhà, và nó đang cầm mũ của Lan!'],
      ['Lan is not angry. It is the best day of the week!', 'Lan không giận. Hôm nay là ngày vui nhất trong tuần!'],
    ],
    qs: [
      ['Con vật nào cao nhất?', 'Hươu cao cổ', 'Voi', 'Ngựa vằn', 'Chuột túi'],
      ['Lan sợ con gì?', 'Chó sói', 'Sư tử', 'Khỉ', 'Voi'],
      ['Con khỉ lấy gì của Lan?', 'Cái mũ', 'Cái túi', 'Quả chuối', 'Chiếc giày'],
    ],
  });
  R(37, {
    title: 'Trong vườn của bà',
    text: [
      ["It is a hot afternoon. Minh is in his grandmother's garden.", 'Một buổi chiều nóng nực. Minh đang ở trong vườn của bà.'],
      ['There is a blue butterfly above the beans. It is as light as a tissue.', 'Có một con bướm xanh bay phía trên luống đậu. Nó nhẹ như tờ khăn giấy.'],
      ['The bees are as busy as his mother on Monday morning.', 'Mấy con ong bận rộn như mẹ cậu vào sáng thứ Hai.'],
      ['A big frog is sitting next to the water. It is as green as a cucumber.', 'Một con ếch to đang ngồi cạnh vũng nước. Nó xanh như dưa chuột.'],
      ["A snail and a turtle are walking. The snail isn't as big as the turtle, but it is not scared.", 'Ốc sên và rùa đang đi. Ốc sên không to bằng rùa, nhưng nó chẳng sợ.'],
      ["Now there is a mouse under Minh's chair!", 'Giờ thì có một con chuột dưới ghế của Minh!'],
      ['Minh jumps on the chair. His face is as white as milk.', 'Minh nhảy lên ghế. Mặt cậu trắng bệch như sữa.'],
      ['But his grandmother is not scared. She is as strong as a bear!', 'Nhưng bà thì không sợ. Bà khỏe như gấu!'],
    ],
    qs: [
      ['Con ếch màu gì?', 'Xanh lá', 'Nâu', 'Vàng', 'Đen'],
      ['Con gì ở dưới ghế của Minh?', 'Con chuột', 'Con nhện', 'Con rùa', 'Con rắn'],
      ['Ai không sợ chuột?', 'Bà', 'Minh', 'Mẹ', 'Bố'],
    ],
  });
  R(38, {
    title: 'Hòn đảo nhỏ',
    text: [
      ['Look at this island. It is very small, and it is in a big lake.', 'Nhìn hòn đảo này xem. Nó rất nhỏ và nằm giữa một cái hồ lớn.'],
      ['There is a mountain on the island, and there is a forest next to the mountain.', 'Trên đảo có một ngọn núi, và cạnh núi có một khu rừng.'],
      ['The forest is very old. The trees are as tall as a hospital!', 'Khu rừng rất già. Cây trong rừng cao như cả tòa bệnh viện!'],
      ['There is a man on the island. The man has a dog, a cow and a boat.', 'Trên đảo có một người đàn ông. Ông có một con chó, một con bò và một chiếc thuyền.'],
      ['The cow eats grass, and the dog swims in the river.', 'Con bò ăn cỏ, còn con chó bơi ở sông.'],
      ['In the evening, the man sits under a tree near the beach.', 'Buổi tối, người đàn ông ngồi dưới một cái cây gần bãi cát.'],
      ['He plays music, and the birds listen to it.', 'Ông chơi nhạc, và đàn chim ngồi nghe.'],
      ['There are flowers, birds and music. He is a very happy man.', 'Có hoa, có chim, có nhạc. Ông là người rất hạnh phúc.'],
    ],
    qs: [
      ['Hòn đảo nằm ở đâu?', 'Trong một cái hồ lớn', 'Ngoài biển', 'Trên núi', 'Giữa thành phố'],
      ['Con chó bơi ở đâu?', 'Ở sông', 'Ở biển', 'Trong bồn tắm', 'Ở hồ bơi'],
      ['Buổi tối người đàn ông ngồi ở đâu?', 'Dưới một cái cây', 'Trên thuyền', 'Trên núi', 'Trong bếp'],
    ],
  });
  R(39, {
    title: 'Đêm có bão',
    text: [
      ['It is Friday night. Lan and her brother are at the window.', 'Tối thứ Sáu. Lan và em trai đang đứng bên cửa sổ.'],
      ['The sky is black. There is no moon, and there are no stars.', 'Trời tối đen. Không có trăng, cũng chẳng có sao.'],
      ['Look, lightning! And now listen, thunder!', 'Nhìn kìa, chớp! Rồi nghe này, sấm!'],
      ["Lan's brother is scared. \"Will the storm be very strong?\"", 'Em trai Lan sợ. "Bão có mạnh lắm không chị?"'],
      ["\"No, it won't. And I will sit next to your bed.\"", '"Không đâu. Với lại chị sẽ ngồi cạnh giường em."'],
      ['Their mother is in the kitchen. They will have some hot milk.', 'Mẹ đang ở trong bếp. Hai chị em sẽ được uống sữa nóng.'],
      ['Tomorrow the weather will be better. The morning will be cold, but the afternoon will be warm.', 'Ngày mai thời tiết sẽ đẹp hơn. Buổi sáng sẽ lạnh, nhưng buổi chiều trời sẽ ấm.'],
      ["Now Lan's brother is not scared. He is sleeping.", 'Giờ em trai Lan không sợ nữa. Em ngủ rồi.'],
    ],
    qs: [
      ['Hôm nay là tối thứ mấy?', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật', 'Thứ Hai'],
      ['Em trai Lan sợ điều gì?', 'Cơn bão', 'Con chó', 'Bài kiểm tra', 'Nha sĩ'],
      ['Ngày mai thời tiết thế nào?', 'Đẹp hơn', 'Bão mạnh hơn', 'Có tuyết', 'Lạnh hơn'],
    ],
  });
  R(40, {
    title: 'Thành phố ngày xưa',
    text: [
      ['Nam is walking in the city with his grandmother.', 'Nam đang đi dạo trong thành phố cùng bà.'],
      ['"Look at this corner, Nam. There was a small church there."', '"Nam này, cháu nhìn góc phố này xem. Ngày xưa ở đó có một nhà thờ nhỏ."'],
      ['Now it is a big hotel.', 'Giờ nó là một khách sạn lớn.'],
      ['There were two factories near the river, so the water was very dirty.', 'Ngày xưa có hai nhà máy gần sông nên nước sông rất bẩn.'],
      ['Now there is a park, and children swim in the river.', 'Giờ ở đó là công viên, và bọn trẻ bơi dưới sông.'],
      ["\"Was there an airport, Grandmother?\" \"No, there wasn't. There was one old station.\"", '"Có sân bay không hả bà?" "Không có. Chỉ có một nhà ga cũ thôi."'],
      ['"And was there a library?" "Yes! Your grandfather and I were always there."', '"Thế có thư viện không ạ?" "Có chứ! Ông cháu và bà lúc nào cũng ở đó."'],
      ['The library is there today too. It is the most beautiful library in the city.', 'Đến hôm nay thư viện vẫn còn đó. Đó là thư viện đẹp nhất thành phố.'],
    ],
    qs: [
      ['Nhà thờ nhỏ ngày xưa giờ là gì?', 'Khách sạn', 'Thư viện', 'Công viên', 'Nhà máy'],
      ['Vì sao ngày xưa nước sông bẩn?', 'Vì có hai nhà máy ở gần', 'Vì có nhiều thuyền', 'Vì có chợ', 'Vì có bão'],
      ['Ngày xưa ông bà hay ở đâu?', 'Thư viện', 'Sân bay', 'Nhà thờ', 'Khách sạn'],
    ],
  });
  R(41, {
    title: 'Chiếc xe tải của bố',
    text: [
      ["Tom's father is a truck driver.", 'Bố của Tom là tài xế xe tải.'],
      ["He has to get up at four o'clock.", 'Bố phải dậy lúc bốn giờ.'],
      ["There isn't a lot of traffic on the road early in the morning.", 'Sáng sớm, đường không đông xe.'],
      ['He has to find a gas station because the truck is always thirsty!', 'Bố phải tìm trạm xăng, vì chiếc xe tải lúc nào cũng khát!'],
      ['He must wait at the red traffic lights, but he is never angry.', 'Bố phải chờ đèn đỏ, nhưng bố không bao giờ bực.'],
      ["He has to be at the ship at seven o'clock. The passengers want their bags!", 'Bảy giờ bố phải có mặt ở chỗ con tàu. Hành khách đang cần hành lý của họ!'],
      ['His truck is as big as five cars, so the parking lot is always full.', 'Chiếc xe tải của bố to bằng năm chiếc ô tô nên bãi đỗ xe lúc nào cũng chật.'],
      ['Today Tom is with his father. He has to wear a helmet near the ship, and he is very happy.', 'Hôm nay Tom đi cùng bố. Cậu phải đội mũ bảo hiểm khi ở gần tàu, và cậu vui lắm.'],
    ],
    qs: [
      ['Bố của Tom làm nghề gì?', 'Tài xế xe tải', 'Bác sĩ', 'Nông dân', 'Đầu bếp'],
      ['Bố phải dậy lúc mấy giờ?', 'Bốn giờ', 'Sáu giờ', 'Bảy giờ', 'Mười giờ'],
      ['Chiếc xe tải to bằng mấy ô tô?', 'Năm', 'Hai', 'Ba', 'Mười'],
    ],
  });
  R(42, {
    title: 'Tấm bản đồ của Minh',
    text: [
      ['Minh has a map. He wants to find the old library.', 'Minh có một tấm bản đồ. Cậu muốn tìm thư viện cũ.'],
      ['"Go north, past the post office and through the market."', '"Đi về phía bắc, qua bưu điện rồi xuyên qua chợ."'],
      ['"Turn left at the bank and walk along the river."', '"Đến ngân hàng thì rẽ trái và đi dọc bờ sông."'],
      ['Minh walks straight, but he turns right at the traffic light.', 'Minh đi thẳng, nhưng đến đèn giao thông cậu lại rẽ phải.'],
      ['He walks across the bridge and into the forest.', 'Cậu đi qua cầu rồi vào rừng.'],
      ["There aren't any books there, but there are a lot of monkeys!", 'Ở đó chẳng có quyển sách nào, chỉ có rất nhiều khỉ!'],
      ['"The library is in the west, but I am in the east!"', '"Thư viện ở phía tây, mà mình lại đang ở phía đông!"'],
      ['He has to walk home, and he is very tired.', 'Cậu phải đi bộ về nhà, và mệt lử.'],
    ],
    qs: [
      ['Minh muốn tìm gì?', 'Thư viện cũ', 'Bảo tàng', 'Khu rừng', 'Cái chợ'],
      ['Ở đèn giao thông, Minh đi hướng nào?', 'Rẽ phải', 'Rẽ trái', 'Đi thẳng', 'Quay về'],
      ['Trong rừng có gì?', 'Rất nhiều khỉ', 'Rất nhiều sách', 'Một nhà thờ', 'Một cái chợ'],
    ],
  });
  R(43, {
    title: 'Chuyến leo núi',
    text: [
      ["Last Sunday Lan's family climbed a mountain.", 'Chủ nhật trước, gia đình Lan đi leo núi.'],
      ["They arrived at six o'clock in the morning.", 'Họ đến nơi lúc sáu giờ sáng.'],
      ['Her father carried the water, and her brother carried the sandwiches.', 'Bố mang nước, còn em trai mang bánh mì kẹp.'],
      ["A small dog followed Lan's family. It was thin and hungry.", 'Một chú chó nhỏ đi theo cả nhà. Nó gầy và đói.'],
      ['They walked and walked, and the dog walked too.', 'Cả nhà đi mãi, và chú chó cũng đi theo.'],
      ["At ten o'clock they stopped under a big tree.", 'Đến mười giờ, họ dừng lại dưới một cái cây to.'],
      ["Lan's brother opened his bag. There weren't any sandwiches in it!", 'Em trai Lan mở túi ra. Trong túi chẳng còn cái bánh nào!'],
      ["They looked at the dog. It wasn't hungry now!", 'Cả nhà nhìn chú chó. Giờ nó hết đói rồi!'],
    ],
    qs: [
      ['Ai mang nước?', 'Bố', 'Lan', 'Em trai', 'Mẹ'],
      ['Họ dừng lại ở đâu?', 'Dưới một cái cây to', 'Cạnh dòng sông', 'Trên mái nhà', 'Ở khách sạn'],
      ['Ai đã ăn bánh mì kẹp?', 'Chú chó', 'Em trai', 'Lan', 'Bố'],
    ],
  });
  R(44, {
    title: 'Quả bóng đỏ',
    text: [
      ["Yesterday Nam's father gave Nam a red ball.", 'Hôm qua bố tặng Nam một quả bóng đỏ.'],
      ['Nam took the ball and went to the park with Lucky.', 'Nam cầm bóng đi ra công viên cùng Lucky.'],
      ['He threw the ball, and Lucky caught it.', 'Cậu ném bóng, và Lucky bắt được.'],
      ['Lucky was so happy, and he threw the ball into the lake!', 'Lucky mừng quá, quăng luôn quả bóng xuống hồ!'],
      ['He jumped into the cold water.', 'Nó nhảy xuống làn nước lạnh.'],
      ['He held the ball in his mouth, but a big duck pulled it!', 'Nó ngậm được quả bóng, nhưng một con vịt to lại kéo bóng đi!'],
      ['Nam put some bread on the grass. The duck saw the bread and went to it.', 'Nam đặt ít bánh mì lên cỏ. Con vịt thấy bánh liền đi tới.'],
      ['Now Lucky had the ball, and the duck had lunch!', 'Thế là Lucky có bóng, còn con vịt có bữa trưa!'],
    ],
    qs: [
      ['Ai tặng Nam quả bóng?', 'Bố', 'Mẹ', 'Ông', 'Lan'],
      ['Quả bóng rơi xuống đâu?', 'Hồ', 'Sông', 'Biển', 'Vườn'],
      ['Nam dùng gì để dụ con vịt?', 'Bánh mì', 'Cá', 'Cơm', 'Táo'],
    ],
  });
  R(45, {
    title: 'Bí mật của Tom',
    text: [
      ["Yesterday was Lan's birthday, but Tom didn't say \"Happy birthday\".", 'Hôm qua là sinh nhật Lan, nhưng Tom không nói "Chúc mừng sinh nhật".'],
      ["He didn't smile, and he didn't talk to Lan.", 'Cậu không cười, cũng không nói chuyện với Lan.'],
      ['He whispered to Nam and Mai in the classroom.', 'Cậu thì thầm với Nam và Mai trong lớp.'],
      ['Lan was very sad. She went home and cried.', 'Lan buồn lắm. Cô bé về nhà và khóc.'],
      ['Her mother smiled. "Open the living room door, Lan."', 'Mẹ mỉm cười. "Con mở cửa phòng khách đi, Lan."'],
      ['"Happy birthday!" Tom, Nam and Mai shouted.', '"Chúc mừng sinh nhật!" Tom, Nam và Mai hét lên.'],
      ['There was a big cake on the table, and her mother laughed.', 'Trên bàn có một chiếc bánh to, và mẹ cô bé cười vang.'],
      ["\"We invited ten friends, but we didn't tell you!\"", '"Bọn mình mời mười người bạn, nhưng không nói cho bạn biết!"'],
    ],
    qs: [
      ['Hôm qua là ngày gì của Lan?', 'Sinh nhật', 'Ngày thi', 'Ngày nghỉ', 'Ngày đầu đi học'],
      ['Tom thì thầm với ai trong lớp?', 'Nam và Mai', 'Lan', 'Mẹ của Lan', 'Cô giáo'],
      ['Có mấy người bạn được mời?', 'Mười', 'Ba', 'Năm', 'Bảy'],
    ],
  });
  R(46, {
    title: 'Ngày thi của Nam',
    text: [
      ["Today Nam has an English exam. Yesterday he didn't read his books. He played football!", 'Hôm nay Nam thi tiếng Anh. Hôm qua cậu không đọc sách. Cậu đi đá bóng!'],
      ["It is eight o'clock. He opens his backpack.", 'Tám giờ. Cậu mở ba lô ra.'],
      ['"Did I take my pen? Yes, I did. Did I take my ruler and my eraser? Yes!"', '"Mình có mang bút không nhỉ? Có. Mình có mang thước với tẩy không? Có!"'],
      ['But where is his dictionary? It is at home, on his bed!', 'Nhưng từ điển đâu rồi? Nó ở nhà, trên giường của cậu!'],
      ['The teacher writes on the blackboard: "Page one, ten exercises."', 'Cô giáo viết lên bảng: "Trang một, mười bài tập."'],
      ["Nam looks at page one. He doesn't understand it!", 'Nam nhìn trang một. Cậu chẳng hiểu gì!'],
      ['He does two exercises, and there are five mistakes.', 'Cậu làm hai bài, và có năm lỗi sai.'],
      ["\"Did you learn at home, Nam?\" \"No, I didn't. I am sorry. I will learn today!\"", '"Ở nhà em có học bài không, Nam?" "Dạ không. Em xin lỗi. Hôm nay em sẽ học ạ!"'],
    ],
    qs: [
      ['Hôm qua Nam làm gì?', 'Chơi bóng đá', 'Học tiếng Anh', 'Đọc sách', 'Đi chợ'],
      ['Trong ba lô của Nam không có gì?', 'Từ điển', 'Bút', 'Thước kẻ', 'Cục tẩy'],
      ['Nam có mấy lỗi sai?', 'Năm', 'Hai', 'Mười', 'Một'],
    ],
  });
  R(47, {
    title: 'Các môn học của Mai',
    text: [
      ["Mai's school is big, and there are a lot of subjects.", 'Trường của Mai rất lớn, và có rất nhiều môn học.'],
      ['On Monday she has math and physics. The lessons are too long, and she is always hungry.', 'Thứ Hai cô bé học toán và vật lý. Giờ học quá dài, nên lúc nào cô bé cũng đói.'],
      ["On Tuesday there is chemistry. The room is small, and there aren't enough chairs.", 'Thứ Ba có môn hóa. Phòng học nhỏ và không có đủ ghế.'],
      ['On Wednesday she has geography. The map is too big for the wall!', 'Thứ Tư có môn địa lý. Tấm bản đồ quá to so với bức tường!'],
      ["On Thursday there is biology. Minh touches the frogs, but Mai doesn't. They are too cold and too wet!", 'Thứ Năm có môn sinh học. Minh chạm vào mấy con ếch, còn Mai thì không. Chúng quá lạnh và quá ướt!'],
      ['But on Friday there is art, and Mai is very happy.', 'Nhưng thứ Sáu có môn mỹ thuật, và Mai rất vui.'],
      ['For Mai, one hour of art is not long enough.', 'Với Mai, một tiếng mỹ thuật là không đủ.'],
    ],
    qs: [
      ['Giờ hóa có vấn đề gì?', 'Không đủ ghế', 'Quá dài', 'Phòng quá nóng', 'Không có bản đồ'],
      ['Vì sao Mai không chạm vào mấy con ếch?', 'Vì chúng quá lạnh và ướt', 'Vì chúng quá to', 'Vì chúng đang ngủ', 'Vì cô giáo không cho'],
      ['Thứ Sáu Mai học môn gì?', 'Mỹ thuật', 'Toán', 'Địa lý', 'Hóa học'],
    ],
  });
  R(48, {
    title: 'Ông học dùng máy tính',
    text: [
      ["Nam's grandfather has a new computer. The screen is very big.", 'Ông của Nam có máy tính mới. Màn hình rất to.'],
      ['"Nam, could you help me, please?" "Yes, Grandfather!"', '"Nam ơi, cháu giúp ông được không?" "Vâng, thưa ông!"'],
      ['"Can I listen to music on this computer?" "Yes, you can. You can use my headphones."', '"Ông nghe nhạc trên máy này được không?" "Được ạ. Ông dùng tai nghe của cháu này."'],
      ["But there isn't any music. The cat is sitting on the keyboard!", 'Nhưng chẳng nghe thấy nhạc gì cả. Con mèo đang ngồi trên bàn phím!'],
      ['Nam holds the cat, and his grandfather opens a website.', 'Nam bế con mèo, còn ông mở một trang web.'],
      ["\"What is my password?\" Nam doesn't know.", '"Mật khẩu của ông là gì nhỉ?" Nam không biết.'],
      ['His grandfather wrote it and put it in his old coat.', 'Ông đã viết nó ra rồi cất trong chiếc áo khoác cũ.'],
      ['And where is the coat? Grandmother washed it this morning!', 'Thế cái áo đâu rồi? Sáng nay bà giặt mất rồi!'],
    ],
    qs: [
      ['Ông mới có gì?', 'Máy tính', 'Điện thoại', 'Máy ảnh', 'Máy in'],
      ['Con gì ngồi trên bàn phím?', 'Con mèo', 'Con chó', 'Con chuột', 'Con chim'],
      ['Ông cất mật khẩu ở đâu?', 'Trong áo khoác cũ', 'Dưới bàn phím', 'Trong tủ lạnh', 'Dưới giường'],
    ],
  });
  R(49, {
    title: 'Nghề tương lai',
    text: [
      ["Today Lan's teacher asks: \"What are you going to be?\"", 'Hôm nay cô giáo của Lan hỏi: "Sau này các em định làm nghề gì?"'],
      ['Nam is going to be a police officer because he is strong.', 'Nam định làm cảnh sát vì cậu khỏe mạnh.'],
      ['Tom is going to be a pilot. He wants to travel to ten islands.', 'Tom định làm phi công. Cậu muốn du lịch tới mười hòn đảo.'],
      ["Mai is going to be an artist. She isn't going to work in a factory.", 'Mai định làm họa sĩ. Cô bé không định làm việc trong nhà máy.'],
      ['Minh is going to be a businessman. He is going to have a big car and two secretaries!', 'Minh định làm doanh nhân. Cậu sẽ có một chiếc ô tô to và hai thư ký!'],
      ["And Lan? A lawyer? An engineer? She doesn't know.", 'Còn Lan? Luật sư à? Kỹ sư à? Cô bé không biết.'],
      ['"I like cakes, and I like people. I am going to work in a restaurant!"', '"Em thích bánh ngọt, và em thích mọi người. Em sẽ làm ở nhà hàng ạ!"'],
      ['Her teacher laughs. "Good! We are going to have dinner there!"', 'Cô giáo cười. "Hay lắm! Cả lớp mình sẽ đến đó ăn tối!"'],
    ],
    qs: [
      ['Tom định làm nghề gì?', 'Phi công', 'Cảnh sát', 'Họa sĩ', 'Luật sư'],
      ['Minh muốn có mấy thư ký?', 'Hai', 'Một', 'Ba', 'Mười'],
      ['Lan định làm việc ở đâu?', 'Nhà hàng', 'Bệnh viện', 'Nhà máy', 'Trường học'],
    ],
  });
  R(50, {
    title: 'Cuộc đua',
    text: [
      ['There is a big race at the stadium today.', 'Hôm nay có một cuộc đua lớn ở sân vận động.'],
      ['Nam runs very fast. Minh runs slowly, but he works hard.', 'Nam chạy rất nhanh. Minh chạy chậm, nhưng cậu chăm chỉ.'],
      ['Nam runs quickly past the trees. He looks at Minh and laughs.', 'Nam chạy vụt qua hàng cây. Cậu nhìn Minh rồi cười.'],
      ['"I have enough time for an ice cream!"', '"Mình có đủ thời gian để ăn một cây kem!"'],
      ['He sits under a tree and eats slowly. He closes his eyes.', 'Cậu ngồi dưới gốc cây, thong thả ăn kem. Rồi cậu nhắm mắt lại.'],
      ["Minh doesn't stop. He runs slowly past Nam.", 'Minh không dừng lại. Cậu chạy chầm chậm ngang qua Nam.'],
      ['Nam opens his eyes and runs fast, but it is too late.', 'Nam mở mắt ra rồi chạy thật nhanh, nhưng đã quá muộn.'],
      ['Minh is the winner! He smiles happily, and he eats an ice cream too.', 'Minh thắng cuộc! Cậu mỉm cười hạnh phúc, và cũng ăn một cây kem.'],
    ],
    qs: [
      ['Ai chạy chậm nhưng chăm chỉ?', 'Minh', 'Nam', 'Tom', 'Lan'],
      ['Nam dừng lại làm gì?', 'Ăn kem', 'Uống nước', 'Gọi điện thoại', 'Chờ Minh'],
      ['Ai thắng cuộc?', 'Minh', 'Nam', 'Tom', 'Không ai cả'],
    ],
  });
  R(51, {
    title: 'Ban nhạc gia đình',
    text: [
      ["Every Saturday there is a concert in Tom's living room.", 'Thứ Bảy nào cũng có một buổi hòa nhạc trong phòng khách nhà Tom.'],
      ['His father plays the guitar, and his mother plays the piano.', 'Bố chơi ghi-ta, còn mẹ chơi dương cầm.'],
      ['Tom plays the drums. He plays well, but he plays too hard!', 'Tom chơi trống. Cậu chơi giỏi, nhưng đánh mạnh quá!'],
      ["His sister has a violin, but today she isn't playing it.", 'Em gái cậu có đàn vĩ cầm, nhưng hôm nay cô bé không chơi.'],
      ['She is watching a cartoon, and she is eating ice cream.', 'Cô bé đang xem phim hoạt hình và ăn kem.'],
      ['Now their neighbor is at the door. Is she angry?', 'Giờ thì cô hàng xóm đang đứng ở cửa. Cô ấy giận à?'],
      ['No! She is holding a camera. "May I take a photo of your band?"', 'Không! Cô ấy đang cầm máy ảnh. "Tôi chụp ban nhạc nhà mình một bức được không?"'],
      ['Now the photo is on the wall, next to a painting of their cat.', 'Giờ bức ảnh ở trên tường, cạnh bức tranh vẽ con mèo.'],
    ],
    qs: [
      ['Buổi hòa nhạc diễn ra vào thứ mấy?', 'Thứ Bảy', 'Thứ Sáu', 'Chủ nhật', 'Thứ Hai'],
      ['Em gái Tom đang làm gì?', 'Xem phim hoạt hình', 'Chơi vĩ cầm', 'Chơi trống', 'Chụp ảnh'],
      ['Cô hàng xóm muốn làm gì?', 'Chụp ảnh ban nhạc', 'Chơi dương cầm', 'Mua bức tranh', 'Gọi cảnh sát'],
    ],
  });
  R(52, {
    title: 'Tan tiệc',
    text: [
      ["Mai's party was very good. Now the guests are going home.", 'Bữa tiệc của Mai rất vui. Giờ khách đang ra về.'],
      ["But there are a lot of clothes on Mai's bed!", 'Nhưng trên giường của Mai có cả đống quần áo!'],
      ["\"Is this scarf yours, Lan?\" \"No, mine is red. That scarf is Tom's.\"", '"Cái khăn này của bạn à, Lan?" "Không, của mình màu đỏ. Khăn đó là của Tom."'],
      ['"And the boots?" "They are mine! Thank you!"', '"Còn đôi ủng?" "Của mình đấy! Cảm ơn bạn!"'],
      ["Nam is wearing a big jacket. \"Nam, that isn't yours! It is my father's!\"", 'Nam đang mặc một cái áo khoác rộng thùng thình. "Nam ơi, đó không phải của bạn! Của bố mình mà!"'],
      ["Tom is holding a necklace. \"This isn't mine!\" Mai laughs. \"It is my mother's.\"", 'Tom đang cầm một sợi dây chuyền. "Cái này đâu phải của mình!" Mai cười. "Của mẹ mình đấy."'],
      ["Now there are two gloves on the floor. They aren't Lan's, and they aren't Tom's.", 'Giờ còn một đôi găng tay trên sàn. Không phải của Lan, cũng không phải của Tom.'],
      ['Lucky takes the gloves and runs. Now they are his!', 'Lucky ngậm lấy rồi chạy mất. Giờ thì chúng là của nó!'],
    ],
    qs: [
      ['Khăn của Lan màu gì?', 'Đỏ', 'Xanh', 'Đen', 'Vàng'],
      ['Áo khoác Nam đang mặc là của ai?', 'Bố của Mai', 'Tom', 'Nam', 'Lan'],
      ['Cuối cùng ai lấy đôi găng tay?', 'Lucky', 'Tom', 'Mai', 'Lan'],
    ],
  });
  R(53, {
    title: 'Bố đi mua quần áo',
    text: [
      ["Nam's father is in a big shop. He is buying clothes for his family.", 'Bố của Nam đang ở một cửa hàng lớn. Bố mua quần áo cho cả nhà.'],
      ['For Nam, he buys a T-shirt and shorts. He will give them to him on Sunday.', 'Bố mua cho Nam một cái áo thun và một cái quần đùi. Chủ nhật bố sẽ tặng cậu.'],
      ['For his daughter, he wants a skirt. "Is it too short for her?"', 'Bố muốn mua cho con gái một chiếc chân váy. "Nó có ngắn quá với con bé không?"'],
      ["For Nam's mother, he buys a red sweater. She will like it.", 'Bố mua cho mẹ Nam một chiếc áo len đỏ. Mẹ sẽ thích nó.'],
      ["He looks at a suit and a tie, but he doesn't buy them. They are too expensive.", 'Bố ngắm một bộ vest và một chiếc cà vạt, nhưng không mua. Chúng quá đắt.'],
      ['He puts his hand in his pocket. It is empty! Where is his wallet?', 'Bố thò tay vào túi. Trống không! Cái ví đâu rồi?'],
      ['His daughter runs into the shop. "Your wallet was in your pajamas!"', 'Con gái bố chạy vào cửa hàng. "Ví của bố ở trong bộ đồ ngủ mà!"'],
      ['Her father laughs and gives her an ice cream.', 'Bố cười và mua cho cô bé một cây kem.'],
    ],
    qs: [
      ['Bố mua gì cho Nam?', 'Áo thun và quần đùi', 'Bộ vest', 'Áo len', 'Đồ bơi'],
      ['Vì sao bố không mua bộ vest?', 'Vì quá đắt', 'Vì quá nhỏ', 'Vì quá dài', 'Vì quá cũ'],
      ['Cái ví của bố ở đâu?', 'Trong bộ đồ ngủ', 'Trong ba lô', 'Trong xe', 'Trên bàn'],
    ],
  });
  R(54, {
    title: 'Đêm hội đèn lồng',
    text: [
      ['It is the night of the lanterns. Everyone is on the street.', 'Đêm nay là đêm hội đèn lồng. Mọi người đều ra đường.'],
      ['The children are wearing funny costumes, and someone is playing a big drum.', 'Bọn trẻ mặc đồ hóa trang ngộ nghĩnh, và có ai đó đang đánh trống to.'],
      ['Minh is a lion, and Mai is a butterfly.', 'Minh là sư tử, còn Mai là bươm bướm.'],
      ['Lan has a beautiful lantern, but there is nothing in it!', 'Lan có một chiếc đèn lồng rất đẹp, nhưng bên trong chẳng có gì!'],
      ['"Does anyone have a candle?" Nam has something in his pocket. It is a small candle!', '"Có ai có nến không?" Nam có cái gì đó trong túi áo. Là một cây nến nhỏ!'],
      ["Now Lan's lantern is the most beautiful lantern in the parade.", 'Giờ đèn lồng của Lan là chiếc đẹp nhất trong đoàn diễu hành.'],
      ["At nine o'clock there are fireworks in the sky, and everyone is looking at them.", 'Chín giờ có pháo hoa trên trời, và mọi người đều ngắm.'],
      ["Someone is eating Minh's cake, but he doesn't know. It is Lucky, in a cat costume!", 'Có ai đó đang ăn bánh của Minh mà cậu không biết. Là Lucky, trong bộ đồ mèo!'],
    ],
    qs: [
      ['Minh hóa trang thành con gì?', 'Sư tử', 'Bướm', 'Mèo', 'Hổ'],
      ['Lan cần thứ gì cho chiếc đèn lồng?', 'Cây nến', 'Quả bóng bay', 'Tấm thiệp', 'Cái trống'],
      ['Ai đang ăn bánh của Minh?', 'Lucky', 'Nam', 'Mai', 'Lan'],
    ],
  });
  R(55, {
    title: 'Chuyến cắm trại',
    text: [
      ["Nam's family is on a trip to a small island.", 'Gia đình Nam đang đi chơi ở một hòn đảo nhỏ.'],
      ["They don't have to find a hotel because they have a big tent.", 'Họ không cần tìm khách sạn vì đã có một chiếc lều to.'],
      ["Nam's mother gives everyone a job. \"Nam, you mustn't lose the passports!\"", 'Mẹ Nam giao việc cho mọi người. "Nam, con không được làm mất hộ chiếu đấy!"'],
      ['Nam puts them in his pocket and runs to the beach.', 'Nam cất hộ chiếu vào túi quần rồi chạy ra bãi biển.'],
      ["He doesn't have to study today, so he swims for three hours.", 'Hôm nay cậu không phải học nên cậu bơi suốt ba tiếng.'],
      ['In the evening he puts his hand in his pocket. The passports are wet!', 'Buổi tối cậu thò tay vào túi. Hộ chiếu ướt hết!'],
      ['His father puts them next to a candle, and everyone waits.', 'Bố đặt chúng cạnh cây nến, và cả nhà ngồi chờ.'],
      ["Nam writes a postcard to Lan: \"You mustn't swim with your passport!\"", 'Nam viết bưu thiếp cho Lan: "Bạn không được mang hộ chiếu đi bơi đâu nhé!"'],
    ],
    qs: [
      ['Gia đình Nam ngủ ở đâu?', 'Trong lều', 'Ở khách sạn', 'Trên thuyền', 'Trong xe'],
      ['Nam phải giữ thứ gì?', 'Hộ chiếu', 'Va li', 'Bưu thiếp', 'Cái lều'],
      ['Chuyện gì đã xảy ra với hộ chiếu?', 'Bị ướt', 'Bị mất', 'Bị cháy', 'Bị rách'],
    ],
  });
  R(56, {
    title: 'Cô bạn mới',
    text: [
      ["There is a new girl in Nam's classroom. She sits next to the window, and she never talks.", 'Lớp Nam có một bạn gái mới. Cô bé ngồi cạnh cửa sổ và chẳng bao giờ nói chuyện.'],
      ["It is hard to be friendly to her because she doesn't smile.", 'Khó mà thân thiện với cô bé vì cô bé không cười.'],
      ['"She is rude," Tom whispers. "It is polite to say hello!"', '"Bạn ấy bất lịch sự," Tom thì thầm. "Chào hỏi mới là lịch sự chứ!"'],
      ['But Nam is patient. He smiles at her every morning.', 'Nhưng Nam kiên nhẫn. Sáng nào cậu cũng mỉm cười với cô bé.'],
      ["On Friday she doesn't have any lunch, so Nam gives her his sandwich.", 'Thứ Sáu cô bé không có bữa trưa nên Nam cho cô bé cái bánh mì kẹp của mình.'],
      ['"It is very generous of you," she says. "I am not rude. I am shy."', '"Bạn hào phóng quá," cô bé nói. "Mình không bất lịch sự đâu. Mình nhát thôi."'],
      ['On Monday the girl gives Nam a big chocolate cake, and she smiles at everyone.', 'Thứ Hai, cô bé tặng Nam một chiếc bánh sô-cô-la to và mỉm cười với mọi người.'],
      ['Tom wants some cake too, but it is hard for him to say sorry!', 'Tom cũng muốn ăn bánh, nhưng cậu khó mở lời xin lỗi quá!'],
    ],
    qs: [
      ['Vì sao cô bạn mới không nói chuyện?', 'Vì cô bé nhút nhát', 'Vì cô bé thô lỗ', 'Vì cô bé bị ốm', 'Vì cô bé giận Nam'],
      ['Thứ Sáu Nam cho cô bé thứ gì?', 'Bánh mì kẹp', 'Bánh sô-cô-la', 'Quyển sách', 'Tấm thiệp'],
      ['Tom thấy khó làm việc gì?', 'Nói lời xin lỗi', 'Ăn hết bánh', 'Dậy sớm', 'Làm bài tập'],
    ],
  });
  R(57, {
    title: 'Trận đấu của Nam',
    text: [
      ['Nam is excited. Today his team has a big football game.', 'Nam háo hức. Hôm nay đội cậu có một trận bóng đá lớn.'],
      ['His father, his mother and his grandmother are at the stadium. They are very proud of him.', 'Bố, mẹ và bà đều có mặt ở sân vận động. Cả nhà rất tự hào về cậu.'],
      ['But Nam is nervous too. The players on the red team are tall and fast.', 'Nhưng Nam cũng hồi hộp. Các cầu thủ đội áo đỏ vừa cao vừa nhanh.'],
      ['The first hour is boring. There are no goals, and his grandmother is tired.', 'Một tiếng đầu thật chán. Không có bàn thắng nào, và bà thì mệt.'],
      ['But the last ten minutes are exciting! Nam runs fast and puts the ball in the goal!', 'Nhưng mười phút cuối thì hấp dẫn! Nam chạy thật nhanh và đưa bóng vào khung thành!'],
      ['Everyone shouts, and his father jumps on his chair.', 'Mọi người hò reo, còn bố nhảy cả lên ghế.'],
      ["The chair isn't strong enough. Now his father is on the floor, and he is very embarrassed!", 'Cái ghế không đủ chắc. Giờ bố ngồi bệt dưới sàn, ngượng đỏ mặt!'],
      ['The family goes home, tired but happy. It was the most exciting game of the year.', 'Cả nhà ra về, mệt nhưng vui. Đó là trận đấu hấp dẫn nhất trong năm.'],
    ],
    qs: [
      ['Vì sao một tiếng đầu lại chán?', 'Vì không có bàn thắng nào', 'Vì trời mưa', 'Vì Nam không chơi', 'Vì sân vận động vắng'],
      ['Ai ghi bàn?', 'Nam', 'Tom', 'Minh', 'Bố của Nam'],
      ['Vì sao bố ngượng?', 'Vì ghế gãy và bố ngã', 'Vì bố ngủ quên', 'Vì bố đến muộn', 'Vì đội của Nam chơi dở'],
    ],
  });
  R(58, {
    title: 'Tấm ảnh gia đình',
    text: [
      ["Lan is looking at a photo which is on her grandmother's wall.", 'Lan đang ngắm một tấm ảnh treo trên tường nhà bà.'],
      ["There are ten people in it, and Lan doesn't know everyone.", 'Trong ảnh có mười người, và Lan không biết hết mọi người.'],
      ['"The boy who is holding a cat is your uncle," says her grandmother.', '"Cậu bé đang bế con mèo là chú của cháu đấy," bà nói.'],
      ['"And the woman who is wearing a big hat?" "That is my aunt. Her hats were as big as umbrellas!"', '"Còn người phụ nữ đội mũ to ạ?" "Đó là dì của bà. Mũ của dì to như cái ô!"'],
      ['"Who is the girl that is crying?" Her grandmother laughs. "That is your mother!"', '"Cô bé đang khóc là ai ạ?" Bà cười. "Là mẹ cháu đấy!"'],
      ['"Why did she cry?" "Because her cousin ate the cake that was for her birthday."', '"Sao mẹ lại khóc ạ?" "Vì người anh họ ăn mất chiếc bánh dành cho sinh nhật mẹ cháu."'],
      ['Now the cousin who ate the cake is a dentist.', 'Bây giờ, người anh họ đã ăn chiếc bánh ấy là nha sĩ.'],
      ["He always tells Lan, \"Don't eat too much cake!\"", 'Lúc nào bác ấy cũng bảo Lan: "Đừng ăn nhiều bánh ngọt quá nhé!"'],
    ],
    qs: [
      ['Tấm ảnh ở đâu?', 'Trên tường nhà bà', 'Trong ví của Lan', 'Trong quyển sách', 'Trên bàn của mẹ'],
      ['Cô bé đang khóc trong ảnh là ai?', 'Mẹ của Lan', 'Lan', 'Dì của bà', 'Chị họ của Lan'],
      ['Vì sao cô bé khóc?', 'Vì người anh họ ăn mất bánh', 'Vì lạc con mèo', 'Vì sợ máy ảnh', 'Vì bị đau răng'],
    ],
  });
  R(59, {
    title: 'Tấm bưu thiếp của ông',
    text: [
      ['My grandfather and grandmother have a long and happy marriage.', 'Ông bà tôi có một cuộc hôn nhân dài lâu và hạnh phúc.'],
      ['In his youth, my grandfather used to be a soldier, and he used to ride a motorbike.', 'Thời trẻ, ông tôi từng là lính, và ông hay đi xe máy.'],
      ['My grandmother used to work in a post office. She was shy and very beautiful.', 'Bà tôi từng làm việc ở bưu điện. Bà nhút nhát và rất đẹp.'],
      ['Every day he used to go to the post office and buy a postcard.', 'Ngày nào ông cũng đến bưu điện mua một tấm bưu thiếp.'],
      ['"Why do you buy a postcard every day?" "Because I want to talk to you!"', '"Sao ngày nào anh cũng mua bưu thiếp vậy?" "Vì anh muốn nói chuyện với em!"'],
      ["In my mother's childhood, they used to have a small garden and ten ducks.", 'Hồi mẹ tôi còn nhỏ, ông bà từng có một khu vườn nhỏ và mười con vịt.'],
      ["Now they don't work, but their retirement is never boring.", 'Giờ ông bà không làm việc nữa, nhưng tuổi hưu của ông bà chẳng bao giờ buồn chán.'],
      ['And every year, on her birthday, my grandfather gives my grandmother a postcard.', 'Và năm nào cũng vậy, vào sinh nhật bà, ông lại tặng bà một tấm bưu thiếp.'],
    ],
    qs: [
      ['Thời trẻ ông từng làm gì?', 'Đi lính', 'Lái máy bay', 'Làm ở bưu điện', 'Làm nông dân'],
      ['Vì sao ngày nào ông cũng mua bưu thiếp?', 'Vì muốn nói chuyện với bà', 'Vì thích sưu tầm', 'Vì phải gửi cho mẹ', 'Vì bưu thiếp rất rẻ'],
      ['Vào sinh nhật bà, ông tặng gì?', 'Một tấm bưu thiếp', 'Một bông hoa', 'Một chiếc nhẫn', 'Một con vịt'],
    ],
  });
  R(60, {
    title: 'Tập hồ sơ biến mất',
    text: [
      ["It is nine o'clock, and Nam's mother is at her desk.", 'Chín giờ, mẹ của Nam đang ngồi ở bàn làm việc.'],
      ['She has had two cups of coffee and one long meeting.', 'Mẹ đã uống hai tách cà phê và họp một cuộc họp dài.'],
      ['The boss has changed the schedule, so the deadline is today!', 'Sếp đã đổi lịch trình nên hạn chót là hôm nay!'],
      ["She has finished the document, but she can't find the file.", 'Mẹ đã làm xong tài liệu, nhưng không tìm thấy tập hồ sơ đâu.'],
      ['Her colleagues have looked on the photocopier, on the floor and behind the computers.', 'Các đồng nghiệp đã tìm trên máy photocopy, dưới sàn và sau máy tính.'],
      ["Nam's mother opens her lunch bag. The sandwich isn't there, but the file is!", 'Mẹ Nam mở túi đựng bữa trưa. Bánh mì kẹp không có, nhưng tập hồ sơ thì có!'],
      ["She has put the sandwich on the boss's desk!", 'Thì ra mẹ đã đặt cái bánh mì kẹp lên bàn của sếp!'],
      ['"Thank you," says the boss. "I have eaten your document. It was very good!"', '"Cảm ơn chị," sếp nói. "Tôi ăn hết tài liệu của chị rồi. Ngon lắm!"'],
    ],
    qs: [
      ['Vì sao mọi người phải tìm gấp?', 'Vì hạn chót là hôm nay', 'Vì văn phòng sắp đóng cửa', 'Vì sếp đang giận', 'Vì trời sắp mưa'],
      ['Tập hồ sơ ở đâu?', 'Trong túi đựng bữa trưa', 'Trên máy photocopy', 'Dưới sàn', 'Sau máy tính'],
      ['Sếp đã ăn gì?', 'Bánh mì kẹp', 'Bánh ngọt', 'Mì', 'Cơm'],
    ],
  });
  R(61, {
    title: 'Buổi phỏng vấn',
    text: [
      ["Minh's uncle has been a driver for ten years, but he wants a new job.", 'Chú của Minh làm tài xế được mười năm, nhưng chú muốn đổi việc.'],
      ['Last week he applied for a job at a big hotel, and today he has an interview.', 'Tuần trước chú nộp đơn vào một khách sạn lớn, và hôm nay chú đi phỏng vấn.'],
      ["He has been in the office since eight o'clock. He is very nervous.", 'Chú có mặt ở văn phòng từ tám giờ. Chú hồi hộp lắm.'],
      ['"What skills do you have?" the employer asks.', '"Anh có kỹ năng gì?" bà chủ hỏi.'],
      ['"I drive well, I am patient, and I can cook noodles."', '"Tôi lái xe giỏi, tôi kiên nhẫn, và tôi biết nấu phở."'],
      ["The employer smiles. \"We don't want a driver. We want a cook!\"", 'Bà chủ mỉm cười. "Chúng tôi không cần tài xế. Chúng tôi cần đầu bếp!"'],
      ["Minh's uncle cooks beef noodles in the hotel kitchen, and everyone eats two bowls.", 'Chú của Minh nấu phở bò trong bếp khách sạn, và ai cũng ăn hai bát.'],
      ['He has been a cook for three weeks now, and the employees always come early for lunch!', 'Giờ chú làm đầu bếp được ba tuần rồi, và nhân viên lúc nào cũng xuống ăn trưa sớm!'],
    ],
    qs: [
      ['Chú của Minh làm tài xế bao lâu rồi?', 'Mười năm', 'Hai năm', 'Ba tuần', 'Tám tháng'],
      ['Khách sạn cần tuyển ai?', 'Đầu bếp', 'Tài xế', 'Thư ký', 'Bồi bàn'],
      ['Chú đã nấu món gì?', 'Phở bò', 'Cơm gà', 'Bánh ngọt', 'Súp rau'],
    ],
  });
  R(62, {
    title: 'Tấm thiệp đi lạc',
    text: [
      ['Lan has just written a card to her grandmother.', 'Lan vừa viết một tấm thiệp cho bà.'],
      ['She has put it in a blue envelope with a beautiful stamp.', 'Cô bé đã cho nó vào chiếc phong bì xanh và dán một con tem thật đẹp.'],
      ["Her grandmother has never used email, so she always waits for Lan's cards.", 'Bà chưa bao giờ dùng thư điện tử nên lúc nào bà cũng mong thiệp của Lan.'],
      ['One week later, her grandmother calls. "Have you sent the card yet?" "Yes, I have already sent it!"', 'Một tuần sau, bà gọi điện. "Cháu gửi thiệp chưa?" "Cháu gửi rồi ạ!"'],
      ["They wait and wait, but the card hasn't arrived.", 'Hai bà cháu chờ mãi mà thiệp vẫn chưa đến.'],
      ["Today Lan has received a blue envelope. There isn't an address on it!", 'Hôm nay Lan nhận được một chiếc phong bì xanh. Trên đó không có địa chỉ!'],
      ["It is her card! She didn't write her grandmother's address.", 'Là tấm thiệp của cô bé! Cô bé đã không viết địa chỉ của bà.'],
      ["Lan takes the bus to her grandmother's home. \"This is the best card,\" says her grandmother, \"because you came with it!\"", 'Lan đi xe buýt đến nhà bà. "Đây là tấm thiệp tuyệt nhất," bà nói, "vì cháu đến cùng với nó!"'],
    ],
    qs: [
      ['Vì sao tấm thiệp không đến nơi?', 'Vì không ghi địa chỉ', 'Vì không dán tem', 'Vì phong bì bị rách', 'Vì bưu điện đóng cửa'],
      ['Bà chưa bao giờ dùng thứ gì?', 'Thư điện tử', 'Điện thoại', 'Tem', 'Xe buýt'],
      ['Cuối cùng Lan làm gì?', 'Mang thiệp đến nhà bà', 'Gửi thiệp lần nữa', 'Gọi cho bưu điện', 'Viết thư điện tử'],
    ],
  });
  R(63, {
    title: 'Tên trộm bánh mì',
    text: [
      ['Last night Tom turned on his camera and put it in the living room.', 'Tối qua Tom bật máy quay rồi đặt nó trong phòng khách.'],
      ['He wanted to find out who eats his sandwiches at night.', 'Cậu muốn tìm ra ai ăn bánh mì của cậu vào ban đêm.'],
      ['In the morning he turned on his computer, logged in and watched the video.', 'Buổi sáng, cậu bật máy tính, đăng nhập và xem đoạn phim.'],
      ["At two o'clock, someone opened the kitchen door. It was Lucky!", 'Lúc hai giờ, có ai đó mở cửa bếp. Là Lucky!'],
      ['Lucky turned on the lamp, opened the fridge and took a sandwich.', 'Lucky bật đèn, mở tủ lạnh và lấy một cái bánh mì kẹp.'],
      ['He ate it on the couch, and he turned the lamp off too!', 'Nó ăn trên ghế sofa, xong còn tắt cả đèn nữa!'],
      ['Tom laughed and uploaded the video. Many people have already downloaded it.', 'Tom cười rồi tải đoạn phim lên mạng. Đã có nhiều người tải nó về.'],
      ['Now Lucky has a lot of friends on the internet, and Tom puts his sandwiches above the fridge.', 'Giờ Lucky có rất nhiều bạn trên mạng, còn Tom thì cất bánh mì lên nóc tủ lạnh.'],
    ],
    qs: [
      ['Tom muốn tìm ra điều gì?', 'Ai ăn bánh mì ban đêm', 'Ai lấy máy quay', 'Ai tắt mạng', 'Ai mở cửa sổ'],
      ['Lucky ăn bánh ở đâu?', 'Trên ghế sofa', 'Trong bếp', 'Dưới bàn', 'Trong vườn'],
      ['Tom làm gì với đoạn phim?', 'Tải lên mạng', 'Xóa đi', 'Gửi cho mẹ', 'Bán lấy tiền'],
    ],
  });
  R(64, {
    title: 'Con heo đất của Mai',
    text: [
      ["Mai has a small pink pig. It isn't an animal. It is her bank!", 'Mai có một con heo nhỏ màu hồng. Nó không phải con vật. Nó là ngân hàng của cô bé!'],
      ['Every week she puts some coins into it because she plans to buy a guitar.', 'Tuần nào cô bé cũng bỏ vài đồng xu vào đó vì dự định mua một cây ghi-ta.'],
      ['Today Minh wants to borrow some money. "I promise to pay you tomorrow!"', 'Hôm nay Minh muốn mượn ít tiền. "Mình hứa mai trả bạn!"'],
      ['Mai decides to lend him three coins.', 'Mai quyết định cho cậu mượn ba đồng xu.'],
      ["One month later, Minh hasn't paid her yet. \"Sorry! I need to find my wallet!\"", 'Một tháng sau, Minh vẫn chưa trả. "Xin lỗi! Mình phải tìm ví đã!"'],
      ['On Saturday he comes with three coins and a very big bag.', 'Thứ Bảy, cậu đến với ba đồng xu và một cái túi rất to.'],
      ["In the bag there is a guitar! \"It was my brother's, and he wants to give it to you.\"", 'Trong túi là một cây ghi-ta! "Đàn của anh mình đấy, anh muốn tặng bạn."'],
      ['Mai is very happy. Now she plans to buy a drum for Minh!', 'Mai vui lắm. Giờ cô bé lại dự định mua một cái trống cho Minh!'],
    ],
    qs: [
      ['Mai để dành tiền để mua gì?', 'Ghi-ta', 'Trống', 'Xe đạp', 'Con heo'],
      ['Minh mượn mấy đồng xu?', 'Ba', 'Hai', 'Năm', 'Mười'],
      ['Trong cái túi to có gì?', 'Cây ghi-ta cũ của anh Minh', 'Cái trống', 'Rất nhiều tiền xu', 'Con heo màu hồng'],
    ],
  });
  R(65, {
    title: 'Em gái không có mã vạch',
    text: [
      ['There is such a big sale at the market that everyone in the city is there.', 'Chợ giảm giá lớn đến nỗi cả thành phố đều có mặt.'],
      ["Nam's mother takes a shopping cart, and his little sister sits in it.", 'Mẹ Nam lấy một chiếc xe đẩy, và em gái cậu ngồi vào trong.'],
      ["The market is so busy that Nam can't find his mother.", 'Chợ đông đến nỗi Nam không tìm thấy mẹ.'],
      ['He looks for her between the shirts, behind the shoes and under a table.', 'Cậu tìm mẹ giữa mấy hàng áo, sau kệ giày và cả dưới gầm bàn.'],
      ['His mother is paying. Her cart is so full that the cashier is tired.', 'Mẹ đang trả tiền. Xe đẩy đầy đến nỗi cô thu ngân phát mệt.'],
      ["\"Shirts, milk, a lamp... and a little girl? I can't find her barcode!\"", '"Áo, sữa, đèn… và một bé gái? Tôi không tìm thấy mã vạch của bé này!"'],
      ["Everyone laughs. \"She isn't for sale!\" says Nam's mother.", 'Mọi người cười ồ. "Bé này không bán đâu ạ!" mẹ Nam nói.'],
      ['"Can we have a refund for her?" Nam asks.', '"Mình trả em lại để lấy tiền được không ạ?" Nam hỏi.'],
    ],
    qs: [
      ['Vì sao Nam không tìm thấy mẹ?', 'Vì chợ quá đông', 'Vì mẹ đã về nhà', 'Vì trời tối', 'Vì mẹ ở cửa hàng khác'],
      ['Ai ngồi trong xe đẩy?', 'Em gái của Nam', 'Nam', 'Con chó', 'Mẹ của Nam'],
      ['Cô thu ngân không tìm thấy thứ gì?', 'Mã vạch của em bé', 'Biên lai', 'Cái đèn', 'Hộp sữa'],
    ],
  });
  R(66, {
    title: 'Món phở của bà',
    text: [
      ["In Minh's family, noodles are always made by his grandmother.", 'Ở nhà Minh, món phở lúc nào cũng do bà nấu.'],
      ['Every Sunday the beef is washed, and the onions are sliced.', 'Chủ nhật nào cũng vậy, thịt bò được rửa sạch, hành tây được thái lát.'],
      ['The soup is boiled for five hours and stirred with a long spoon.', 'Nước dùng được ninh suốt năm tiếng và khuấy bằng một cái muỗng dài.'],
      ['"What is the most important ingredient?" Minh asks. "It is not written in the recipe," she whispers.', '"Nguyên liệu quan trọng nhất là gì ạ?" Minh hỏi. "Nó không được ghi trong công thức đâu," bà thì thầm.'],
      ['Today she is at the market, so Minh decides to cook.', 'Hôm nay bà đi chợ nên Minh quyết định nấu.'],
      ['The ingredients are fresh, and every page of the recipe is followed.', 'Nguyên liệu tươi ngon, và trang công thức nào cũng được làm theo.'],
      ["But his soup isn't as good as his grandmother's!", 'Nhưng nước dùng của cậu không ngon bằng của bà!'],
      ["She comes home and smiles. \"Noodles aren't made in ten minutes. They are made with time and love!\"", 'Bà về nhà và mỉm cười. "Phở không nấu trong mười phút được đâu. Phở được nấu bằng thời gian và tình thương!"'],
    ],
    qs: [
      ['Nước dùng của bà được ninh trong bao lâu?', 'Năm tiếng', 'Mười phút', 'Một tiếng', 'Hai ngày'],
      ['Vì sao hôm nay Minh tự nấu?', 'Vì bà đi chợ', 'Vì bà bị ốm', 'Vì mẹ bảo cậu nấu', 'Vì hôm nay là sinh nhật bà'],
      ['Điều gì không được ghi trong công thức?', 'Thời gian và tình thương', 'Muối', 'Hành tây', 'Thịt bò'],
    ],
  });
  R(67, {
    title: 'Nhà hàng của Tom',
    text: [
      ["Tom enjoys cooking, and today his family is eating at Tom's Restaurant. It is his kitchen!", 'Tom thích nấu ăn, và hôm nay cả nhà ăn ở Nhà hàng Tom. Thật ra đó là căn bếp nhà cậu!'],
      ['His sister is the waiter. "Do you mind waiting? The chef is busy."', 'Em gái cậu làm phục vụ. "Quý khách chờ một chút nhé? Đầu bếp đang bận."'],
      ['On the menu there is spicy soup, sour salad and chicken.', 'Trong thực đơn có súp cay, rau trộn chua và gà.'],
      ['"I avoid eating spicy soup," says his mother, so she orders the chicken.', '"Mẹ tránh ăn súp cay," mẹ nói, nên mẹ gọi món gà.'],
      ['The soup is so spicy that his father keeps drinking water.', 'Món súp cay đến nỗi bố cứ uống nước liên tục.'],
      ['And the chicken is as sweet as a cake! Tom put sugar on it, not salt.', 'Còn món gà thì ngọt như bánh! Tom đã rắc đường chứ không phải muối.'],
      ['But they keep smiling because Tom worked very hard.', 'Nhưng cả nhà vẫn mỉm cười vì Tom đã rất cố gắng.'],
      ["Tom's father leaves a big tip: a ticket for a cooking lesson!", 'Bố để lại một khoản "tiền boa" lớn: tấm vé học nấu ăn!'],
    ],
    qs: [
      ['Nhà hàng của Tom ở đâu?', 'Trong bếp nhà Tom', 'Ở chợ', 'Trong khách sạn', 'Ở trường'],
      ['Vì sao món gà lại ngọt?', 'Vì Tom rắc đường thay vì muối', 'Vì Tom cho thêm bánh', 'Vì gà nấu với trái cây', 'Vì mẹ thích ăn ngọt'],
      ['Bố để lại gì cho Tom?', 'Vé học nấu ăn', 'Tiền', 'Thực đơn mới', 'Cái chảo'],
    ],
  });
  R(68, {
    title: 'Chuyến bay đầu tiên của bà',
    text: [
      ["Lan's grandmother has never been on a plane. Today she is flying to the south with Lan.", 'Bà của Lan chưa bao giờ đi máy bay. Hôm nay bà bay vào miền nam cùng Lan.'],
      ['"Hold your boarding pass until we go through the gate," says Lan.', '"Bà cầm thẻ lên máy bay cho đến khi mình qua cổng nhé," Lan nói.'],
      ['There is a delay, so they wait for two hours, and her grandmother talks to everyone.', 'Chuyến bay bị trễ nên hai bà cháu chờ hai tiếng, và bà bắt chuyện với tất cả mọi người.'],
      ["On the plane she holds Lan's hand. \"Will you tell me when we are in the sky?\"", 'Trên máy bay, bà nắm tay Lan. "Khi nào lên tới trời thì bảo bà nhé?"'],
      ['The plane goes fast on the runway, and her grandmother closes her eyes.', 'Máy bay chạy nhanh trên đường băng, và bà nhắm mắt lại.'],
      ["\"I won't open them until we arrive!\"", '"Bà sẽ không mở mắt cho đến khi tới nơi đâu!"'],
      ['After ten minutes she opens one eye. "Look! The clouds are under us!"', 'Mười phút sau, bà hé một mắt. "Nhìn kìa! Mây ở dưới mình kìa!"'],
      ['When they arrive, her grandmother asks, "When is the next flight?"', 'Khi đến nơi, bà hỏi: "Bao giờ có chuyến bay tiếp theo hả cháu?"'],
    ],
    qs: [
      ['Hai bà cháu phải chờ bao lâu?', 'Hai tiếng', 'Mười phút', 'Hai ngày', 'Một tiếng'],
      ['Khi máy bay chạy trên đường băng, bà làm gì?', 'Nhắm mắt', 'Hát', 'Ngủ', 'Chụp ảnh'],
      ['Cuối cùng bà thấy đi máy bay thế nào?', 'Rất thích, muốn bay tiếp', 'Rất sợ, không đi nữa', 'Chán và buồn ngủ', 'Quá đắt tiền'],
    ],
  });
  R(69, {
    title: 'Tiếng nhạc trong phòng tắm',
    text: [
      ["Nam's family checks in at a big hotel near the sea.", 'Gia đình Nam nhận phòng ở một khách sạn lớn gần biển.'],
      ['"Could you tell me where our room is?" his father asks at reception. "It is on floor ten."', '"Cô cho tôi hỏi phòng chúng tôi ở đâu?" bố hỏi ở quầy lễ tân. "Ở tầng mười ạ."'],
      ['The elevator is full, so they climb the stairs with four suitcases!', 'Thang máy đầy người nên cả nhà leo cầu thang bộ với bốn cái va li!'],
      ['The room has big pillows, warm blankets and a beautiful view of the beach.', 'Phòng có gối to, chăn ấm và khung cảnh bãi biển tuyệt đẹp.'],
      ["At night Nam can't sleep. \"Do you know who is playing music in our bathroom?\" he whispers.", 'Ban đêm Nam không ngủ được. "Bố có biết ai đang bật nhạc trong phòng tắm mình không?" cậu thì thầm.'],
      ['His father opens the door. There is a phone between the towels!', 'Bố mở cửa. Có một chiếc điện thoại nằm giữa mấy cái khăn tắm!'],
      ['In the morning the housekeeper comes. "Do you know where my phone is?"', 'Buổi sáng, cô dọn phòng đến. "Nhà mình có biết điện thoại của tôi ở đâu không ạ?"'],
      ["\"Yes,\" says Nam. \"It played music for me until three o'clock!\"", '"Dạ có," Nam nói. "Nó bật nhạc cho cháu nghe tới tận ba giờ sáng!"'],
    ],
    qs: [
      ['Vì sao cả nhà phải leo cầu thang bộ?', 'Vì thang máy đầy người', 'Vì thang máy bị hỏng', 'Vì phòng ở tầng hai', 'Vì bố thích đi bộ'],
      ['Thứ gì phát ra tiếng nhạc trong phòng tắm?', 'Điện thoại của cô dọn phòng', 'Máy tính của bố', 'Đồng hồ của Nam', 'Vòi nước'],
      ['Vì sao Nam không ngủ được?', 'Vì nhạc kêu tới ba giờ sáng', 'Vì trời quá nóng', 'Vì gối quá cứng', 'Vì cậu đói bụng'],
    ],
  });
  R(70, {
    title: 'Ai đã ăn cái bánh?',
    text: [
      ["At three o'clock yesterday, someone ate grandmother's cake.", 'Ba giờ chiều hôm qua, có ai đó đã ăn mất cái bánh của bà.'],
      ["\"What were you doing at three o'clock?\" she asks everyone.", '"Lúc ba giờ mọi người đang làm gì?" bà hỏi cả nhà.'],
      ['"I was repairing my bike in the garden," says Nam. His hands are very dirty.', '"Cháu đang sửa xe đạp ngoài vườn," Nam nói. Tay cậu lấm lem.'],
      ['"I was folding the laundry," says his mother. There are ten shirts on the bed.', '"Con đang gấp quần áo," mẹ nói. Trên giường có mười cái áo.'],
      ['"I was sweeping the stairs," says his sister with a broom in her hand.', '"Cháu đang quét cầu thang," em gái nói, tay cầm cây chổi.'],
      ["His father doesn't say anything, but there is sugar on his tie!", 'Bố chẳng nói gì, nhưng trên cà vạt của bố có dính đường!'],
      ['"I was working," he says. "And I was eating," he whispers.', '"Con đang làm việc," bố nói. "Và đang ăn," bố thì thầm.'],
      ['Now his father is mopping all the floors, and his grandmother is baking a new cake.', 'Giờ thì bố đang lau tất cả các sàn nhà, còn bà đang nướng một chiếc bánh mới.'],
    ],
    qs: [
      ['Lúc ba giờ Nam đang làm gì?', 'Sửa xe đạp', 'Gấp quần áo', 'Quét cầu thang', 'Ăn bánh'],
      ['Điều gì làm lộ ra người ăn bánh?', 'Đường dính trên cà vạt', 'Bàn tay lấm lem', 'Cây chổi', 'Mười cái áo trên giường'],
      ['Cuối cùng bố phải làm gì?', 'Lau sàn nhà', 'Nướng bánh', 'Gấp quần áo', 'Sửa xe đạp'],
    ],
  });
  R(71, {
    title: 'Cái bóng đèn',
    text: [
      ["The light bulb in Tom's bedroom doesn't work. \"It takes two minutes,\" says his father.", 'Bóng đèn trong phòng ngủ của Tom không sáng. "Hai phút là xong," bố nói.'],
      ['It takes him ten minutes to find a new light bulb. It is in the sock drawer!', 'Bố mất mười phút để tìm bóng đèn mới. Nó nằm trong ngăn kéo đựng tất!'],
      ["He isn't tall enough to touch the ceiling, so he stands on the armchair.", 'Bố không đủ cao để với tới trần nhà nên đứng lên ghế bành.'],
      ['He holds the curtain with one hand. Now the curtain is on the floor!', 'Một tay bố bám vào rèm. Thế là rèm rơi luôn xuống sàn!'],
      ['He puts his coffee on the shelf, and Lucky jumps on it.', 'Bố đặt cà phê lên kệ, và Lucky nhảy lên đó.'],
      ['It takes him two hours to clean the carpet.', 'Bố mất hai tiếng để giặt sạch tấm thảm.'],
      ["At nine o'clock Tom comes in and turns on the lamp.", 'Chín giờ, Tom bước vào và bật đèn.'],
      ['"Look, Father! The old light bulb is fine. It was just off!"', '"Bố nhìn này! Bóng cũ vẫn tốt. Chỉ là chưa bật thôi!"'],
    ],
    qs: [
      ['Bóng đèn mới nằm ở đâu?', 'Trong ngăn kéo đựng tất', 'Trên kệ', 'Trong tủ quần áo', 'Dưới tấm thảm'],
      ['Bố mất bao lâu để giặt tấm thảm?', 'Hai tiếng', 'Hai phút', 'Mười phút', 'Chín tiếng'],
      ['Thật ra bóng đèn cũ thế nào?', 'Vẫn tốt, chỉ là chưa bật', 'Bị cháy', 'Bị vỡ', 'Bị mất'],
    ],
  });
  R(72, {
    title: 'Ngôi nhà mới của Lucky',
    text: [
      ['Last Saturday Tom made a small home for Lucky by himself.', 'Thứ Bảy vừa rồi, Tom tự tay làm một ngôi nhà nhỏ cho Lucky.'],
      ['"Do you need help?" asked his father. "No, thank you. I can do it myself!"', '"Con có cần giúp không?" bố hỏi. "Không ạ, con cảm ơn. Con tự làm được!"'],
      ["He took a saw, a hammer and ten nails. \"Be careful! Don't cut yourself!\" said his mother.", 'Cậu lấy cái cưa, cái búa và mười cây đinh. "Cẩn thận! Đừng để đứt tay!" mẹ nói.'],
      ['He climbed the ladder to find the glue, and he sat on the screwdriver.', 'Cậu trèo lên thang để tìm keo, rồi lại ngồi trúng cái tua vít.'],
      ['It took him six hours, but he was very proud of himself.', 'Cậu mất sáu tiếng, nhưng rất tự hào về bản thân.'],
      ["Lucky looked at his new home, but he didn't go in. The door was too small!", 'Lucky ngắm ngôi nhà mới nhưng không vào. Cửa bé quá!'],
      ['Now three cats sleep in it every night.', 'Giờ thì đêm nào cũng có ba con mèo ngủ trong đó.'],
      ["And Lucky? He found himself a better bed. It is Tom's bed!", 'Còn Lucky? Nó tự tìm được một chiếc giường tốt hơn. Đó là giường của Tom!'],
    ],
    qs: [
      ['Tom làm ngôi nhà trong bao lâu?', 'Sáu tiếng', 'Mười phút', 'Hai ngày', 'Một tiếng'],
      ['Vì sao Lucky không vào nhà mới?', 'Vì cửa quá nhỏ', 'Vì có mèo bên trong', 'Vì nhà có mùi keo', 'Vì nó sợ cái cưa'],
      ['Cuối cùng Lucky ngủ ở đâu?', 'Trên giường của Tom', 'Trong nhà mới', 'Ngoài vườn', 'Dưới cái thang'],
    ],
  });
  R(73, {
    title: 'Mũi tiêm của Minh',
    text: [
      ['Minh had a fever, so his mother took him to the hospital.', 'Minh bị sốt nên mẹ đưa cậu đến bệnh viện.'],
      ['The doctor asked him to open his mouth. "You need an injection," she said.', 'Bác sĩ bảo cậu há miệng ra. "Cháu cần tiêm một mũi," cô nói.'],
      ['Minh told his mother to wait outside. "I am very brave," he said.', 'Minh bảo mẹ chờ bên ngoài. "Con dũng cảm lắm," cậu nói.'],
      ['The nurse asked him not to look at the needle, so he closed his eyes.', 'Cô y tá bảo cậu đừng nhìn cây kim nên cậu nhắm mắt lại.'],
      ['He shouted so much that his mother came in.', 'Cậu hét to đến nỗi mẹ phải chạy vào.'],
      ["\"But I haven't touched you yet!\" said the nurse.", '"Nhưng cô đã chạm vào cháu đâu!" cô y tá nói.'],
      ['One minute later he had a small bandage with a lion on it.', 'Một phút sau, cậu có một miếng băng nhỏ in hình sư tử.'],
      ["The next day he told everyone at school, \"The needle was very big, and I didn't cry!\"", 'Hôm sau cậu kể với cả lớp: "Cây kim to lắm nhé, mà mình chẳng khóc chút nào!"'],
    ],
    qs: [
      ['Vì sao Minh đến bệnh viện?', 'Vì bị sốt', 'Vì bị gãy chân', 'Vì đau răng', 'Vì đi thăm bà'],
      ['Cô y tá dặn Minh điều gì?', 'Đừng nhìn cây kim', 'Đừng khóc', 'Chờ bên ngoài', 'Uống nhiều nước'],
      ['Khi Minh hét lên, cô y tá đã tiêm chưa?', 'Chưa', 'Rồi', 'Đang tiêm', 'Đã tiêm hai mũi'],
    ],
  });
  R(74, {
    title: 'Cái chân gãy của Nam',
    text: [
      ['Nam is in bed with a broken leg. There are two crutches next to him.', 'Nam nằm trên giường với một cái chân gãy. Bên cạnh là hai cái nạng.'],
      ['"What happened?" asks Lan. "Was it an accident?"', '"Chuyện gì vậy?" Lan hỏi. "Tai nạn à?"'],
      ['"I was climbing a mountain when I met a bear!" says Nam.', '"Mình đang leo núi thì gặp một con gấu!" Nam nói.'],
      ['"While I was running, the bear was running behind me. It was as big as a truck!"', '"Trong khi mình chạy thì con gấu chạy ngay phía sau. Nó to như xe tải!"'],
      ["\"And the bruise on your face?\" \"That was the bear's hand!\"", '"Còn vết bầm trên mặt?" "Bàn tay con gấu đấy!"'],
      ["Nam's mother came in while they were talking.", 'Mẹ Nam bước vào trong khi hai bạn đang nói chuyện.'],
      ['"He was jumping on his bed when it broke," she said.', '"Nó đang nhảy trên giường thì giường gãy," mẹ nói.'],
      ['Lan laughed and wrote a card for him: "Be careful! There are bears in your bedroom!"', 'Lan cười rồi viết cho cậu một tấm thiệp: "Cẩn thận nhé! Trong phòng ngủ của bạn có gấu đấy!"'],
    ],
    qs: [
      ['Nam kể rằng cậu gặp con gì?', 'Con gấu', 'Con hổ', 'Con rắn', 'Con cá sấu'],
      ['Thật ra Nam bị gãy chân khi đang làm gì?', 'Nhảy trên giường', 'Leo núi', 'Đi xe đạp', 'Chơi bóng đá'],
      ['Ai kể cho Lan nghe sự thật?', 'Mẹ của Nam', 'Bố của Nam', 'Bác sĩ', 'Tom'],
    ],
  });
  R(75, {
    title: 'Bố đi tập',
    text: [
      ["Nam's father wanted to lose weight, so he went to the gym.", 'Bố Nam muốn giảm cân nên đến phòng tập.'],
      ['He bought new shoes and a red T-shirt in order to look strong.', 'Bố mua giày mới và áo thun đỏ để trông cho khỏe khoắn.'],
      ['The coach told him to stretch his arms and legs first.', 'Huấn luyện viên bảo bố giãn cơ tay chân trước đã.'],
      ['After two minutes he was sweating. "I need to rest so that I have more energy."', 'Sau hai phút bố đã đổ mồ hôi. "Tôi cần nghỉ một chút để có thêm năng lượng."'],
      ['He rested for an hour and talked to everyone in the gym.', 'Bố nghỉ cả tiếng và trò chuyện với mọi người trong phòng tập.'],
      ['At home he eats salad for dinner so that he can have cake for dessert!', 'Ở nhà, bữa tối bố ăn rau trộn để được ăn bánh ngọt tráng miệng!'],
      ["One month later he hasn't lost any weight, but he has ten new friends.", 'Một tháng sau, bố chẳng giảm được cân nào, nhưng có thêm mười người bạn mới.'],
      ["\"I don't go to the gym to build muscle,\" he laughs. \"I go to meet my friends!\"", '"Bố đâu có đến phòng tập để tăng cơ," bố cười. "Bố đến để gặp bạn bè!"'],
    ],
    qs: [
      ['Lúc đầu bố đến phòng tập để làm gì?', 'Để giảm cân', 'Để gặp bạn', 'Để học bơi', 'Để mua giày'],
      ['Bố ăn rau trộn vào bữa tối để làm gì?', 'Để được ăn bánh tráng miệng', 'Để ngủ ngon', 'Để tăng cơ', 'Để mẹ vui'],
      ['Một tháng sau, bố có thêm gì?', 'Mười người bạn mới', 'Nhiều cơ bắp', 'Đôi giày mới', 'Một huấn luyện viên mới'],
    ],
  });
  R(76, {
    title: 'Bãi biển sạch',
    text: [
      ['On Saturday Mai and her friends go to the beach. There is a lot of plastic on it.', 'Thứ Bảy, Mai và các bạn ra bãi biển. Ở đó có rất nhiều rác nhựa.'],
      ['"If we work as a team, the beach will be clean today," says Mai.', '"Nếu mình làm cùng nhau, hôm nay bãi biển sẽ sạch," Mai nói.'],
      ['"If I pick up waste, my hands will be dirty," says Minh. He sits under an umbrella.', '"Nếu nhặt rác, tay mình sẽ bẩn," Minh nói. Cậu ngồi dưới ô.'],
      ['Lan finds six bottles, Nam finds two old boots, and Tom finds a chair!', 'Lan nhặt được sáu cái chai, Nam nhặt được đôi ủng cũ, còn Tom nhặt được cả một cái ghế!'],
      ['A small turtle is coming out of the sea. There is a plastic bag on its head.', 'Một chú rùa nhỏ đang bò từ biển lên. Trên đầu nó có một cái túi nhựa.'],
      ['Minh jumps up and runs to it. He takes off the bag, and the turtle goes back into the sea.', 'Minh bật dậy chạy tới. Cậu gỡ cái túi ra, và chú rùa trở về biển.'],
      ["\"If we don't protect nature, the animals won't have a home,\" says Minh.", '"Nếu mình không bảo vệ thiên nhiên, các con vật sẽ không còn nhà nữa," Minh nói.'],
      ['Now his hands are the dirtiest hands on the beach, and he is proud of them!', 'Giờ tay cậu bẩn nhất bãi biển, và cậu tự hào về điều đó!'],
    ],
    qs: [
      ['Lúc đầu vì sao Minh không nhặt rác?', 'Vì sợ bẩn tay', 'Vì bị mệt', 'Vì trời nắng', 'Vì bận chơi bóng'],
      ['Con vật nào cần giúp?', 'Chú rùa', 'Con cá', 'Con chim', 'Con cua'],
      ['Tom nhặt được gì?', 'Một cái ghế', 'Đôi ủng cũ', 'Sáu cái chai', 'Cái ô'],
    ],
  });
  R(77, {
    title: 'Chú chó trên mái nhà',
    text: [
      ['Last summer there was a big flood in a small village.', 'Mùa hè năm ngoái, có một trận lũ lớn ở một ngôi làng nhỏ.'],
      ['The bridge was destroyed, and the roads were closed.', 'Cây cầu bị phá hủy, và các con đường bị chặn.'],
      ['The people were taken by boat to a school on a mountain.', 'Người dân được đưa bằng thuyền đến một ngôi trường trên núi.'],
      ["A little girl was crying because her dog wasn't with her.", 'Một bé gái khóc vì chú chó của em không ở bên.'],
      ['That night a soldier was going past the village when he saw two small eyes on a roof.', 'Đêm đó, một chú lính đang đi ngang qua làng thì thấy hai con mắt nhỏ trên mái nhà.'],
      ['It was the dog! It was cold and hungry, but it was fine.', 'Là chú chó! Nó vừa lạnh vừa đói, nhưng vẫn ổn.'],
      ["It was rescued, and it was carried to the school in the soldier's coat.", 'Nó được cứu và được bế về trường trong chiếc áo khoác của chú lính.'],
      ['The girl smiled for the first time in two days.', 'Lần đầu tiên sau hai ngày, cô bé mỉm cười.'],
    ],
    qs: [
      ['Người dân được đưa đi bằng gì?', 'Thuyền', 'Máy bay', 'Xe tải', 'Xe buýt'],
      ['Vì sao cô bé khóc?', 'Vì chú chó không ở bên', 'Vì em bị đói', 'Vì em bị ốm', 'Vì em bị lạc mẹ'],
      ['Chú chó được tìm thấy ở đâu?', 'Trên mái nhà', 'Dưới cầu', 'Trong trường', 'Trên cây'],
    ],
  });
  R(78, {
    title: 'Hai cái tên trong hang',
    text: [
      ["Lan's grandfather was born in a green valley between two hills.", 'Ông của Lan sinh ra ở một thung lũng xanh giữa hai ngọn đồi.'],
      ['Last summer he took her to the village where he was a boy.', 'Mùa hè năm ngoái, ông đưa cô bé về ngôi làng nơi ông lớn lên.'],
      ['"This is the field where I played football," he said. "And that is the river where I lost my new shoes!"', '"Đây là cánh đồng nơi ông chơi bóng," ông nói. "Còn kia là con sông nơi ông làm mất đôi giày mới!"'],
      ['They climbed a cliff and found a small cave.', 'Hai ông cháu leo lên vách đá và tìm thấy một cái hang nhỏ.'],
      ['"I remember the day when I wrote my name on this wall," he said.', '"Ông nhớ ngày ông viết tên mình lên vách hang này," ông nói.'],
      ['Lan looked at the wall. There were two names on it!', 'Lan nhìn lên vách. Trên đó có hai cái tên!'],
      ['"Who is the girl whose name is next to yours?" she asked.', '"Cô bé có tên cạnh tên ông là ai vậy ạ?" Lan hỏi.'],
      ['Her grandfather smiled. "She is at home now, and she is cooking our dinner!"', 'Ông mỉm cười. "Giờ bà ấy đang ở nhà nấu bữa tối cho hai ông cháu mình đấy!"'],
    ],
    qs: [
      ['Ông của Lan sinh ra ở đâu?', 'Trong một thung lũng', 'Trên một hòn đảo', 'Ở thành phố lớn', 'Gần sa mạc'],
      ['Ông làm mất đôi giày ở đâu?', 'Ở con sông', 'Trong hang', 'Trên đồi', 'Ngoài cánh đồng'],
      ['Cô bé có tên trên vách hang là ai?', 'Bà của Lan', 'Mẹ của Lan', 'Dì của Lan', 'Cô giáo của ông'],
    ],
  });
  R(79, {
    title: 'Con dê thông minh',
    text: [
      ["Tom's uncle has a small farm with three cows, nine sheep and one goat.", 'Chú của Tom có một nông trại nhỏ với ba con bò, chín con cừu và một con dê.'],
      ['Although the goat is small, it is the smartest animal on the farm.', 'Dù nhỏ, con dê lại là con vật thông minh nhất nông trại.'],
      ['The fence is tall, but every morning the goat is in the corn field.', 'Hàng rào cao, nhưng sáng nào con dê cũng ở trong ruộng ngô.'],
      ["Tom's uncle closed the barn door with a rope. The goat ate the rope.", 'Chú của Tom buộc cửa nhà kho bằng dây thừng. Con dê ăn luôn sợi dây thừng.'],
      ['Although he was angry, he laughed.', 'Dù tức giận, chú vẫn bật cười.'],
      ['This year there was a drought, and the soil was very dry.', 'Năm nay hạn hán, đất rất khô.'],
      ['But one day the goat found water behind the hill!', 'Nhưng một hôm, con dê tìm thấy nước ở sau đồi!'],
      ['The crops survived, and now there is a small door for the goat in the fence.', 'Cây trồng sống sót, và giờ trên hàng rào có một cánh cửa nhỏ dành riêng cho con dê.'],
    ],
    qs: [
      ['Sáng nào con dê cũng ở đâu?', 'Trong ruộng ngô', 'Trong nhà kho', 'Trên đồi', 'Trong bếp'],
      ['Con dê đã làm gì với sợi dây thừng?', 'Ăn mất', 'Giấu đi', 'Kéo đứt', 'Mang về nhà'],
      ['Con dê đã giúp nông trại thế nào?', 'Tìm thấy nước', 'Đuổi chim', 'Kéo máy cày', 'Gọi hàng xóm'],
    ],
  });
  R(80, {
    title: 'Căn nhà trên cây',
    text: [
      ["Nam's father works for a construction company. He has built ten buildings and two bridges.", 'Bố Nam làm ở công ty xây dựng. Bố đã xây mười tòa nhà và hai cây cầu.'],
      ['Last year he built a skyscraper with a very big crane.', 'Năm ngoái, bố xây một tòa nhà chọc trời bằng chiếc cần cẩu khổng lồ.'],
      ['"Have you ever built a home in a tree?" Nam asked last Sunday.', '"Bố đã bao giờ xây nhà trên cây chưa?" Nam hỏi hôm Chủ nhật vừa rồi.'],
      ["\"No, I haven't,\" said his father with a big smile.", '"Chưa," bố nói với nụ cười thật tươi.'],
      ['They bought wood and nails, and they worked all afternoon.', 'Hai bố con mua gỗ và đinh, rồi làm suốt cả buổi chiều.'],
      ['It is smaller than a skyscraper, but Nam has slept in it every night since Sunday.', 'Nó nhỏ hơn tòa nhà chọc trời, nhưng từ Chủ nhật đến giờ đêm nào Nam cũng ngủ ở đó.'],
      ['Last night it rained, and his father climbed up with an umbrella.', 'Tối qua trời mưa, và bố trèo lên với một cái ô.'],
      ['"I have built a lot of towers," he said, "but I have never built anything better."', '"Bố đã xây rất nhiều tòa tháp," bố nói, "nhưng chưa bao giờ xây được cái gì tuyệt hơn cái này."'],
    ],
    qs: [
      ['Bố của Nam làm ở đâu?', 'Công ty xây dựng', 'Bệnh viện', 'Trường học', 'Nông trại'],
      ['Chủ nhật hai bố con đã xây gì?', 'Nhà trên cây', 'Cây cầu', 'Tòa tháp', 'Hàng rào'],
      ['Tối qua bố trèo lên với cái gì?', 'Cái ô', 'Cái đèn', 'Cái búa', 'Cái chăn'],
    ],
  });
  R(81, {
    title: 'Con hổ trong công viên',
    text: [
      ['Yesterday there was a big headline in the newspaper: "There Is a Tiger in Our Park!"', 'Hôm qua, trên báo có một tiêu đề lớn: "Có hổ trong công viên!"'],
      ['A man told a journalist that the tiger was orange and very big.', 'Một người đàn ông nói với nhà báo rằng con hổ màu cam và rất to.'],
      ['A woman told a reporter that it could climb trees.', 'Một phụ nữ kể với phóng viên rằng nó biết trèo cây.'],
      ['A boy said that the tiger was eating his sandwich!', 'Một cậu bé nói rằng con hổ đang ăn bánh mì của cậu!'],
      ['The news was broadcast on every channel, and the park was closed.', 'Tin này được phát sóng trên mọi kênh, và công viên bị đóng cửa.'],
      ['The police found the tiger behind a tree. It was sleeping in the sun.', 'Cảnh sát tìm thấy con hổ sau một gốc cây. Nó đang ngủ dưới nắng.'],
      ['"That is my cat!" said a little girl. "I told him that he ate too much!"', '"Mèo của cháu mà!" một bé gái nói. "Cháu đã bảo là nó ăn nhiều quá rồi!"'],
      ['Today there is a new headline: "The Biggest Cat in the City!"', 'Hôm nay có tiêu đề mới: "Con mèo to nhất thành phố!"'],
    ],
    qs: [
      ['Theo người phụ nữ, "con hổ" biết làm gì?', 'Trèo cây', 'Bơi', 'Nói chuyện', 'Mở cửa'],
      ['"Con hổ" thật ra là gì?', 'Một con mèo rất to', 'Một con chó', 'Một người mặc đồ hóa trang', 'Một con sư tử'],
      ['Vì sao công viên bị đóng cửa?', 'Vì có tin là có hổ', 'Vì trời mưa to', 'Vì đang xây dựng', 'Vì có cuộc đua'],
    ],
  });
  R(82, {
    title: 'Vai diễn đầu tiên của Minh',
    text: [
      ["There is a new movie at Minh's school, and Minh is an actor in it!", 'Trường Minh có một bộ phim mới, và Minh là diễn viên trong đó!'],
      ["\"You are the hero, aren't you?\" asks his mother.", '"Con đóng vai anh hùng, phải không?" mẹ hỏi.'],
      ['"No, I am not. Nam is the hero, and Mai is the actress in the long dress."', '"Không ạ. Nam là anh hùng, còn Mai là nữ diễn viên mặc váy dài."'],
      ["\"But you have an important character, don't you?\" asks his father.", '"Nhưng nhân vật của con quan trọng, đúng không?" bố hỏi.'],
      ['"Yes! I am in every scene. The director said that I was very good!"', '"Vâng! Cảnh nào cũng có con. Đạo diễn bảo con diễn rất tốt!"'],
      ['On Saturday the family goes to watch the movie.', 'Thứ Bảy, cả nhà đi xem phim.'],
      ['In the first scene, Nam is standing next to a big green tree. The tree is smiling!', 'Ở cảnh đầu tiên, Nam đứng cạnh một cái cây to màu xanh. Cái cây đang cười!'],
      ["\"That is our son, isn't it?\" whispers his father. It is the best tree in the movie!", '"Con trai mình đấy, phải không?" bố thì thầm. Đúng là cái cây đỉnh nhất phim!'],
    ],
    qs: [
      ['Ai đóng vai anh hùng?', 'Nam', 'Minh', 'Tom', 'Mai'],
      ['Minh đóng vai gì?', 'Cái cây', 'Cảnh sát', 'Anh hùng', 'Đạo diễn'],
      ['Gia đình xem phim vào ngày nào?', 'Thứ Bảy', 'Chủ nhật', 'Thứ Sáu', 'Thứ Hai'],
    ],
  });
  R(83, {
    title: 'Tên trộm trong vườn',
    text: [
      ["At two o'clock last night, someone was walking in Mai's garden.", 'Hai giờ đêm qua, có ai đó đi lại trong vườn nhà Mai.'],
      ['"It might be a thief," whispered her brother. "He may have a knife!"', '"Có thể là trộm đấy," anh trai thì thầm. "Có khi hắn có dao!"'],
      ['"It could be a cat," said Mai, but her hands were cold.', '"Có thể chỉ là mèo thôi," Mai nói, nhưng tay cô bé lạnh ngắt.'],
      ['Their father took a broom, and their mother called the police station.', 'Bố cầm cây chổi, còn mẹ gọi cho đồn cảnh sát.'],
      ['The kitchen door opened slowly. "Stop!" shouted their father.', 'Cửa bếp từ từ mở ra. "Đứng lại!" bố hét.'],
      ['It was their grandfather! He was in his pajamas, and there was a cake in his hand.', 'Là ông nội! Ông mặc đồ ngủ, tay cầm một cái bánh.'],
      ['"You might arrest me," he said, "but this cake is delicious!"', '"Bắt ông thì bắt," ông nói, "nhưng bánh này ngon lắm!"'],
      ['Everyone sat at the table and helped him finish it.', 'Cả nhà ngồi vào bàn và giúp ông ăn cho hết.'],
    ],
    qs: [
      ['Anh trai Mai nghĩ đó là ai?', 'Tên trộm', 'Con mèo', 'Hàng xóm', 'Cảnh sát'],
      ['Mẹ gọi cho ai?', 'Đồn cảnh sát', 'Bệnh viện', 'Ông nội', 'Hàng xóm'],
      ['Người trong vườn thật ra là ai?', 'Ông nội', 'Tên trộm', 'Bố', 'Hàng xóm'],
    ],
  });
  R(84, {
    title: 'Bức thư từ ký túc xá',
    text: [
      ["Lan's brother is in his first semester at university. Yesterday he sent an email to his mother.", 'Anh của Lan đang học học kỳ đầu tiên ở trường đại học. Hôm qua anh gửi thư cho mẹ.'],
      ['"The campus is beautiful, and the university is famous for its science lectures."', '"Khuôn viên trường rất đẹp, và trường nổi tiếng về các bài giảng khoa học."'],
      ['"My professor is interested in snakes, and she takes them to every lecture!"', '"Giáo sư của con rất mê rắn, và buổi giảng nào cô cũng mang rắn theo!"'],
      ['"I am not afraid of assignments, but I am afraid of snakes."', '"Con không sợ bài tập, nhưng con sợ rắn."'],
      ['"The dormitory is different from our home. Four boys sleep in one small room."', '"Ký túc xá khác với nhà mình. Bốn đứa con trai ngủ chung một phòng nhỏ."'],
      ['"I am very good at cooking noodles now. I have eaten them for two weeks!"', '"Giờ con nấu mì giỏi lắm. Con ăn mì suốt hai tuần nay rồi!"'],
      ['His mother was proud of him, but she was worried too.', 'Mẹ rất tự hào về anh, nhưng cũng lo lắng.'],
      ['The next day she sent him a suitcase. It was full of rice, meat and vegetables!', 'Hôm sau, mẹ gửi cho anh một chiếc va li. Bên trong đầy gạo, thịt và rau!'],
    ],
    qs: [
      ['Trường của anh Lan nổi tiếng về gì?', 'Các bài giảng khoa học', 'Đội bóng', 'Thư viện', 'Món mì'],
      ['Anh của Lan sợ gì?', 'Rắn', 'Bài tập', 'Giáo sư', 'Các bạn cùng phòng'],
      ['Vì sao mẹ gửi thịt và rau cho anh?', 'Vì anh ăn mì suốt hai tuần', 'Vì anh bị ốm', 'Vì sắp đến lễ', 'Vì anh nhờ gửi'],
    ],
  });
  R(85, {
    title: 'Giờ toán của Minh',
    text: [
      ['"If you cut a square in half, you get two triangles," says the teacher.', '"Nếu cắt chéo hình vuông làm đôi, em được hai hình tam giác," cô giáo nói.'],
      ['Minh takes a knife and cuts his square cheese sandwich. "It is true!"', 'Minh lấy dao cắt chiếc bánh mì phô mai hình vuông. "Đúng thật!"'],
      ['He eats one half very quickly.', 'Cậu ăn vèo một nửa.'],
      ['"If you cut a triangle in half, you get two smaller triangles," says the teacher.', '"Nếu cắt đôi hình tam giác, em được hai hình tam giác nhỏ hơn," cô nói.'],
      ['Minh cuts his triangle and eats half of it.', 'Minh cắt hình tam giác của mình rồi ăn một nửa.'],
      ['He keeps cutting and eating, cutting and eating.', 'Cậu cứ cắt rồi ăn, cắt rồi ăn.'],
      ['"Minh, how many triangles do you have now?" the teacher asks.', '"Minh, giờ em có bao nhiêu hình tam giác?" cô hỏi.'],
      ["\"I don't have any! If I learn math, I always get hungry!\"", '"Dạ không còn cái nào! Cứ học toán là em lại đói ạ!"'],
    ],
    qs: [
      ['Cắt đôi hình vuông thì Minh được gì?', 'Hai hình tam giác', 'Hai hình tròn', 'Bốn hình vuông', 'Một hình tròn'],
      ['Minh dùng gì để cắt thử?', 'Chiếc bánh mì phô mai', 'Tờ giấy', 'Quyển vở', 'Quả táo'],
      ['Vì sao cuối cùng Minh không còn hình nào?', 'Vì đã ăn hết', 'Vì làm rơi', 'Vì cho bạn', 'Vì cô giáo thu lại'],
    ],
  });
  R(86, {
    title: 'Công ty nước chanh',
    text: [
      ["Nam, Mai and Minh have launched a small company. They sell lemon juice in front of Nam's home.", 'Nam, Mai và Minh vừa mở một công ty nhỏ. Cả nhóm bán nước chanh trước nhà Nam.'],
      ['Each of them has an important job. Nam is the director, Mai talks to clients, and Minh cuts the lemons.', 'Mỗi người đều có một việc quan trọng. Nam là giám đốc, Mai nói chuyện với khách, còn Minh cắt chanh.'],
      ['The budget for lemons and sugar is very small: just six coins.', 'Ngân sách mua chanh và đường rất ít: chỉ sáu đồng xu.'],
      ['"I need a contract," says Minh. "Everyone who works has a salary!"', '"Mình cần hợp đồng," Minh nói. "Ai đi làm cũng phải có lương chứ!"'],
      ["They negotiate for an hour. In the contract, Minh's salary is two glasses of juice every day.", 'Cả nhóm thương lượng suốt một tiếng. Theo hợp đồng, lương của Minh là hai ly nước chanh mỗi ngày.'],
      ['It is a hot afternoon, and the number of clients is surprising.', 'Chiều hôm đó trời nóng, và số khách đông đến bất ngờ.'],
      ["But at five o'clock there isn't any juice, and the profit is very small.", 'Nhưng đến năm giờ thì hết sạch nước chanh, mà lợi nhuận lại rất ít.'],
      ["\"The contract says two glasses,\" says Minh with a full stomach, \"but it doesn't say how big!\"", '"Hợp đồng ghi hai ly," Minh nói với cái bụng căng tròn, "nhưng đâu có ghi ly to cỡ nào!"'],
    ],
    qs: [
      ['Công ty của ba bạn bán gì?', 'Nước chanh', 'Bánh ngọt', 'Kem', 'Cà phê'],
      ['Lương của Minh là gì?', 'Hai ly nước chanh mỗi ngày', 'Sáu đồng xu', 'Một cái bánh', 'Một ngày nghỉ'],
      ['Vì sao lợi nhuận rất ít?', 'Vì Minh uống quá nhiều', 'Vì không có khách', 'Vì chanh quá đắt', 'Vì trời mưa'],
    ],
  });
  R(87, {
    title: 'Cuộc họp gia đình',
    text: [
      ["On Sunday evening Lan's family had an important meeting. Her father wrote the agenda.", 'Tối Chủ nhật, gia đình Lan có một cuộc họp quan trọng. Bố viết chương trình họp.'],
      ['There were four participants and one proposal: "We need a dog."', 'Có bốn người tham gia và một đề xuất: "Nhà mình cần nuôi một con chó."'],
      ['Lan gave a long presentation with charts. "Look! Children who have dogs are happier!"', 'Lan trình bày rất dài, có cả biểu đồ. "Bố mẹ nhìn này! Trẻ em nuôi chó vui vẻ hơn!"'],
      ['"I suggest that we discuss it next year," said her father.', '"Bố đề nghị để sang năm hãy thảo luận," bố nói.'],
      ['"I recommend that you look at page two," said Lan. "People who have dogs walk more and lose weight."', '"Con đề nghị bố xem trang hai," Lan nói. "Người nuôi chó đi bộ nhiều hơn và giảm được cân."'],
      ['Her mother laughed. "I request that we approve the proposal now!"', 'Mẹ cười. "Mẹ đề nghị phê duyệt ngay bản đề xuất này!"'],
      ['"It is important that Lan get up early and walk the dog," said her father.', '"Điều quan trọng là Lan phải dậy sớm dắt chó đi dạo," bố nói.'],
      ["The next morning at six o'clock, who was walking the dog in the rain? Her father!", 'Sáu giờ sáng hôm sau, ai đang dắt chó đi dạo dưới mưa? Là bố!'],
    ],
    qs: [
      ['Lan đề xuất điều gì?', 'Nuôi một con chó', 'Đi du lịch', 'Mua nhà mới', 'Hoãn cuộc họp'],
      ['Theo trang hai, nuôi chó có lợi gì?', 'Đi bộ nhiều và giảm cân', 'Ngủ ngon hơn', 'Tiết kiệm tiền', 'Học giỏi hơn'],
      ['Cuối cùng ai dắt chó đi dạo?', 'Bố', 'Lan', 'Mẹ', 'Em trai Lan'],
    ],
  });
  R(88, {
    title: 'Chiến dịch tìm thỏ',
    text: [
      ["Mimi, Mai's white rabbit, ran out of the garden last Monday.", 'Thứ Hai tuần trước, Mimi, con thỏ trắng của Mai, chạy ra khỏi vườn.'],
      ['Mai and Tom launched a big campaign to find her.', 'Mai và Tom mở một chiến dịch lớn để tìm nó.'],
      ["They wrote a slogan, \"Small Rabbit, Big Love\", and Tom's uncle gave them a billboard next to the road.", 'Hai bạn viết khẩu hiệu "Thỏ nhỏ, tình to", và chú của Tom cho mượn cả tấm bảng quảng cáo bên đường.'],
      ['They gave leaflets to every neighbor. The target was six streets.', 'Hai bạn phát tờ rơi cho từng nhà hàng xóm. Mục tiêu là sáu con phố.'],
      ['The leaflet had one question: "Is there a white rabbit in your garden?"', 'Tờ rơi chỉ có một câu hỏi: "Trong vườn nhà bạn có con thỏ trắng nào không?"'],
      ['The success was a surprise: nine people called, and they had nine white rabbits!', 'Thành công đến bất ngờ: chín người gọi tới, với chín con thỏ trắng!'],
      ["But Mimi wasn't one of them.", 'Nhưng Mimi không nằm trong số đó.'],
      ['That night Mai found her rabbit under the bed. She was eating the leaflets!', 'Tối hôm đó, Mai tìm thấy con thỏ dưới gầm giường. Nó đang gặm tờ rơi!'],
    ],
    qs: [
      ['Mai và Tom mở chiến dịch để làm gì?', 'Tìm con thỏ Mimi', 'Bán thỏ', 'Quảng cáo cửa hàng', 'Giúp hàng xóm dọn vườn'],
      ['Có bao nhiêu người gọi tới?', 'Chín', 'Sáu', 'Một', 'Hai'],
      ['Thật ra Mimi ở đâu?', 'Dưới gầm giường', 'Trong vườn hàng xóm', 'Trên đường', 'Ở nhà chú của Tom'],
    ],
  });
  R(89, {
    title: 'Nhà máy sô-cô-la',
    text: [
      ["Tom's uncle works in a chocolate factory, and today Tom and Minh are there with him.", 'Chú của Tom làm ở nhà máy sô-cô-la, và hôm nay Tom với Minh đến đó cùng chú.'],
      ['"White coats must be worn, and your hands must be washed," says his uncle.', '"Phải mặc áo trắng, và phải rửa tay sạch," chú nói.'],
      ['The raw material is being mixed by big machinery.', 'Nguyên liệu thô đang được những cỗ máy lớn trộn đều.'],
      ['On the assembly line, every chocolate is inspected by a woman with glasses.', 'Trên dây chuyền, từng viên sô-cô-la được một cô đeo kính kiểm tra kỹ.'],
      ["\"And the chocolates with defects?\" asks Minh. \"They can't be sold,\" she says. \"They are eaten by our guests.\"", '"Thế còn mấy viên bị lỗi?" Minh hỏi. "Chúng không được bán," cô nói. "Chúng được để cho khách ăn."'],
      ['Minh sits next to her. "This one has a defect. This one too! And this one!"', 'Minh ngồi xuống cạnh cô. "Viên này bị lỗi. Viên này nữa! Cả viên này!"'],
      ['After ten minutes the assembly line had to be stopped.', 'Mười phút sau, dây chuyền phải dừng lại.'],
      ["There wasn't any chocolate on it!", 'Trên đó chẳng còn viên sô-cô-la nào!'],
    ],
    qs: [
      ['Vào nhà máy phải làm gì?', 'Mặc áo trắng và rửa tay', 'Mua vé', 'Ăn sáng', 'Tắt điện thoại'],
      ['Sô-cô-la bị lỗi được làm gì?', 'Để cho khách ăn', 'Vứt đi', 'Bán rẻ', 'Nấu lại'],
      ['Vì sao dây chuyền phải dừng?', 'Vì Minh ăn hết sô-cô-la', 'Vì máy hỏng', 'Vì mất điện', 'Vì hết giờ làm'],
    ],
  });
  R(90, {
    title: 'Bưu kiện dễ vỡ',
    text: [
      ["Lan's grandmother sent her a parcel for her birthday.", 'Bà gửi cho Lan một bưu kiện mừng sinh nhật.'],
      ['It had to arrive by Saturday, and there was a big label on it: "FRAGILE!"', 'Nó phải đến chậm nhất là thứ Bảy, và trên đó có dán nhãn to: "DỄ VỠ!"'],
      ['During the week Lan called the post office every day. "It will be delivered within two days," they said.', 'Suốt tuần, ngày nào Lan cũng gọi cho bưu điện. "Hàng sẽ được giao trong vòng hai ngày," họ nói.'],
      ["On Saturday she waited at the window until four o'clock.", 'Thứ Bảy, cô bé chờ bên cửa sổ đến tận bốn giờ.'],
      ['At last the courier arrived. He was walking very slowly with the parcel in his arms.', 'Cuối cùng người giao hàng cũng đến. Anh ôm bưu kiện, bước đi thật chậm.'],
      ["\"Be careful!\" he whispered. \"It is so fragile that I didn't sleep last night!\"", '"Cẩn thận nhé!" anh thì thầm. "Nó dễ vỡ đến nỗi tối qua tôi không ngủ được!"'],
      ['Lan opened it. There were two pillows and a card.', 'Lan mở ra. Bên trong là hai cái gối và một tấm thiệp.'],
      ['"Now people are always careful with my parcels," her grandmother wrote.', '"Dán nhãn thế thì ai cũng nhẹ tay với bưu kiện của bà," bà viết.'],
    ],
    qs: [
      ['Bưu kiện phải đến chậm nhất khi nào?', 'Thứ Bảy', 'Thứ Hai', 'Thứ Sáu', 'Chủ nhật'],
      ['Trong bưu kiện có gì?', 'Hai cái gối và tấm thiệp', 'Mấy chiếc ly', 'Một cái gương', 'Cái đồng hồ'],
      ['Vì sao bà dán nhãn "dễ vỡ"?', 'Để mọi người nhẹ tay', 'Vì bên trong có ly', 'Vì bưu điện yêu cầu', 'Vì bà viết nhầm'],
    ],
  });
  R(91, {
    title: 'Thực tập sinh tóc trắng',
    text: [
      ["Last Monday a new intern arrived at the office where Nam's mother works.", 'Thứ Hai vừa rồi, một thực tập sinh mới đến văn phòng nơi mẹ Nam làm việc.'],
      ['He was an old man with white hair, and he spoke very politely.', 'Đó là một ông cụ tóc trắng, nói năng rất lịch sự.'],
      ["\"He is older than my father!\" whispered Nam's mother, but she taught him patiently.", '"Ông ấy còn lớn tuổi hơn bố mình!" mẹ Nam thì thầm, nhưng mẹ vẫn kiên nhẫn chỉ việc cho ông.'],
      ['He carefully cleaned the tables, and he happily carried coffee to everyone.', 'Ông cẩn thận lau bàn và vui vẻ mang cà phê cho mọi người.'],
      ['Some employees talked to him rudely because he worked slowly.', 'Một số nhân viên nói chuyện thô lỗ với ông vì ông làm chậm.'],
      ['On Friday there was an important meeting. The supervisor opened the door nervously.', 'Thứ Sáu có một cuộc họp quan trọng. Người giám sát hồi hộp mở cửa.'],
      ["The intern was sitting in the boss's chair! \"I am the new director,\" he said.", 'Ông thực tập sinh đang ngồi ở ghế của sếp! "Tôi là giám đốc mới," ông nói.'],
      ["Nam's mother received a big bonus, and the rude employees received a heavier workload!", 'Mẹ Nam được thưởng lớn, còn mấy nhân viên thô lỗ thì được giao thêm việc!'],
    ],
    qs: [
      ['Thực tập sinh mới là người thế nào?', 'Một ông cụ tóc trắng lịch sự', 'Một chàng trai trẻ', 'Một cô gái nhút nhát', 'Một người thô lỗ'],
      ['Ông cụ thật ra là ai?', 'Giám đốc mới', 'Khách hàng', 'Bố của Nam', 'Người dọn phòng'],
      ['Vì sao mẹ Nam được thưởng?', 'Vì đã kiên nhẫn giúp ông', 'Vì làm nhanh nhất', 'Vì mang cà phê cho sếp', 'Vì làm thêm giờ'],
    ],
  });
  R(92, {
    title: 'Con rô-bốt của bố',
    text: [
      ["Nam's father has been building a robot in the living room since last summer.", 'Bố Nam chế tạo rô-bốt trong phòng khách từ mùa hè năm ngoái.'],
      ['"It will cook, sweep and wash," he says proudly. "I have been installing its software all week."', '"Nó sẽ biết nấu ăn, quét nhà và rửa bát," bố tự hào nói. "Cả tuần nay bố cài phần mềm cho nó."'],
      ["Nam's mother has been waiting patiently, but the kitchen is extremely dirty.", 'Mẹ Nam vẫn kiên nhẫn chờ, nhưng căn bếp thì bẩn kinh khủng.'],
      ['This evening his father turns on the robot. Its red eyes open slowly.', 'Tối nay, bố bật rô-bốt lên. Đôi mắt đỏ của nó từ từ mở ra.'],
      ['"Good evening. I have been sleeping for a long time. What should I do?"', '"Chào buổi tối. Tôi đã ngủ rất lâu rồi. Tôi nên làm gì?"'],
      ["\"Please wash the plates!\" says Nam's mother.", '"Làm ơn rửa bát đi!" mẹ Nam nói.'],
      ['The robot looks at the dirty kitchen for ten minutes. "Sorry, my battery is empty," it says, and it closes its eyes.', 'Con rô-bốt nhìn căn bếp bẩn suốt mười phút. "Xin lỗi, tôi hết pin rồi," nó nói rồi nhắm mắt lại.'],
      ['"It is just like your father!" laughs his mother.', '"Y hệt bố con!" mẹ cười.'],
    ],
    qs: [
      ['Bố chế tạo rô-bốt từ khi nào?', 'Từ mùa hè năm ngoái', 'Từ tuần trước', 'Từ sáng nay', 'Từ hai năm trước'],
      ['Mẹ nhờ rô-bốt làm gì?', 'Rửa bát', 'Quét nhà', 'Nấu ăn', 'Giặt đồ'],
      ['Rô-bốt trả lời thế nào?', 'Nói là hết pin', 'Nói là không biết làm', 'Làm ngay', 'Nhờ Nam làm hộ'],
    ],
  });
  R(93, {
    title: 'Mật khẩu của Tom',
    text: [
      ['Tom has a new computer, and he is extremely careful with it.', 'Tom có máy tính mới và cậu cực kỳ cẩn thận với nó.'],
      ["\"You can't use it unless you know the password,\" he tells his sister.", '"Em không dùng được đâu, trừ khi em biết mật khẩu," cậu bảo em gái.'],
      ['He has installed a firewall, and he has a backup in case a hacker comes.', 'Cậu đã cài tường lửa và có cả bản sao lưu phòng khi tin tặc tấn công.'],
      ['But today there is a suspicious message on his screen: "Your sandwiches are delicious!"', 'Nhưng hôm nay có một tin nhắn đáng ngờ trên màn hình: "Bánh mì của anh ngon lắm!"'],
      ['"It is a hacker!" shouts Tom. "He was in my computer and in my kitchen!"', '"Là tin tặc!" Tom hét. "Hắn vào cả máy tính lẫn nhà bếp của mình!"'],
      ["His sister laughs. \"My hands aren't dirty, but yours are. Look at them!\"", 'Em gái cậu cười. "Tay em đâu có bẩn, tay anh mới bẩn kìa. Anh nhìn đi!"'],
      ['Tom looks at his hand. The password is written on it!', 'Tom nhìn xuống bàn tay. Mật khẩu viết ngay trên đó!'],
      ["Now his sister can use the computer, as long as she doesn't eat his lunch.", 'Giờ em gái được dùng máy tính, miễn là không ăn mất bữa trưa của cậu.'],
    ],
    qs: [
      ['Ai viết tin nhắn trên màn hình?', 'Em gái của Tom', 'Một tin tặc', 'Bố của Tom', 'Chính Tom'],
      ['Tom để lộ mật khẩu thế nào?', 'Viết lên tay', 'Nói trong mơ', 'Gửi thư điện tử', 'Dán lên màn hình'],
      ['Em gái được dùng máy tính với điều kiện gì?', 'Không ăn bữa trưa của Tom', 'Dọn phòng cho Tom', 'Trả tiền', 'Học bài trước'],
    ],
  });
  R(94, {
    title: 'Phát hiện của Nam',
    text: [
      ['Nam is in the school laboratory. He wants to find something new.', 'Nam đang ở phòng thí nghiệm của trường. Cậu muốn tìm ra điều gì đó mới mẻ.'],
      ['He puts a blue substance into a glass and mixes it with a white one.', 'Cậu cho một chất màu xanh vào ly rồi trộn với một chất màu trắng.'],
      ['The glass gets hot, and green smoke comes out of it.', 'Cái ly nóng lên, và khói xanh bốc ra.'],
      ['"If I were you, I would stop," says Mai nervously.', '"Nếu mình là bạn, mình sẽ dừng lại," Mai lo lắng nói.'],
      ['But Nam looks at it under the microscope. "There is something in it, and it has six legs!"', 'Nhưng Nam soi nó dưới kính hiển vi. "Có cái gì đó trong này, mà nó có sáu chân!"'],
      ['"It is a discovery! A new insect!" he shouts.', '"Một khám phá! Một loài côn trùng mới!" cậu hét lên.'],
      ["The teacher analyzes it for a minute. \"It is an ant,\" she says, \"and it doesn't like your experiment!\"", 'Cô giáo phân tích một phút. "Đó là một con kiến," cô nói, "và nó không thích thí nghiệm của em đâu!"'],
      ['"If ants could talk, that one would shout at me," says Nam, and he carries it back to the garden.', '"Nếu kiến biết nói, con đó chắc sẽ mắng em," Nam nói rồi mang nó trở lại vườn.'],
    ],
    qs: [
      ['Khi Nam trộn hai chất, điều gì xảy ra?', 'Ly nóng lên và có khói xanh', 'Cái ly bị vỡ', 'Nước đóng băng', 'Không có gì'],
      ['Nam nhìn thấy gì dưới kính hiển vi?', 'Thứ gì đó có sáu chân', 'Một hạt muối', 'Một ngôi sao', 'Một bông hoa'],
      ['"Khám phá" của Nam thật ra là gì?', 'Một con kiến', 'Một con nhện', 'Một con ong', 'Một hạt đường'],
    ],
  });
  R(95, {
    title: 'Phi hành gia Minh',
    text: [
      ['"This time tomorrow, I will be flying to the moon!" Minh tells his family.', '"Giờ này ngày mai con sẽ đang bay lên mặt trăng!" Minh nói với cả nhà.'],
      ['He has built a rocket in the garden with two chairs, a blanket and an umbrella.', 'Cậu làm một chiếc tên lửa trong vườn bằng hai cái ghế, một cái chăn và một cái ô.'],
      ["\"I will be sleeping in orbit tonight, so please don't wait for me,\" he says.", '"Tối nay con sẽ ngủ trên quỹ đạo, nên đừng chờ con nhé," cậu nói.'],
      ['His mother gives him a sandwich. "Astronauts get hungry too," she says.', 'Mẹ đưa cho cậu một cái bánh mì. "Phi hành gia cũng biết đói mà," mẹ nói.'],
      ["At ten o'clock Minh is sitting in his rocket. He is looking at the stars and waiting for a comet.", 'Mười giờ, Minh ngồi trong tên lửa, ngắm sao và chờ sao chổi.'],
      ['"Without gravity, this sandwich would fly," he whispers. But it goes straight into his stomach.', '"Nếu không có trọng lực, cái bánh này sẽ bay," cậu thì thầm. Nhưng chiếc bánh đi thẳng vào bụng cậu.'],
      ['At midnight the rain comes, and the astronaut runs back into the kitchen.', 'Nửa đêm trời đổ mưa, và phi hành gia chạy ù vào bếp.'],
      ['"How was the moon?" asks his father. "Very wet!" says Minh. "Next time I will be flying to the sun!"', '"Mặt trăng thế nào?" bố hỏi. "Ướt lắm ạ!" Minh nói. "Lần sau con sẽ bay lên mặt trời!"'],
    ],
    qs: [
      ['Minh làm tên lửa bằng gì?', 'Hai cái ghế, cái chăn và cái ô', 'Mấy cái hộp giấy', 'Chiếc xe đạp cũ', 'Cái máy giặt hỏng'],
      ['Mẹ đưa cho Minh cái gì?', 'Một cái bánh mì', 'Mũ bảo hiểm', 'Kính thiên văn', 'Áo khoác'],
      ['Vì sao nửa đêm Minh chạy vào bếp?', 'Vì trời mưa', 'Vì sợ bóng tối', 'Vì đói', 'Vì bố gọi'],
    ],
  });
  R(96, {
    title: 'Con mèo và mấy tấm pin',
    text: [
      ["Due to the price of electricity, Nam's grandfather built a small wind turbine behind his home.", 'Vì giá điện, ông của Nam dựng một chiếc tua-bin gió nhỏ sau nhà.'],
      ['"It is renewable energy! I will never pay for electricity again," he said proudly.', '"Đây là năng lượng tái tạo! Ông sẽ không bao giờ phải trả tiền điện nữa," ông tự hào nói.'],
      ["But there wasn't any wind that week, and the family had dinner with candles.", 'Nhưng cả tuần đó trời lặng gió, và cả nhà phải ăn tối dưới ánh nến.'],
      ['The next week, because of a big storm, the turbine turned too fast and the lamps broke.', 'Tuần sau, vì một cơn bão lớn, tua-bin quay quá nhanh và mấy cái đèn hỏng hết.'],
      ['So he put six solar panels on the roof. Thanks to the sun, the fridge worked well.', 'Thế là ông lắp sáu tấm pin mặt trời lên mái. Nhờ có nắng, tủ lạnh chạy ngon lành.'],
      ['But one afternoon the electricity stopped again, and he climbed up the ladder.', 'Nhưng một buổi chiều, điện lại mất, và ông trèo thang lên xem.'],
      ['His cat was sleeping on the solar panels because they were warm!', 'Con mèo của ông đang ngủ trên mấy tấm pin vì chỗ đó ấm!'],
      ['"We have no electricity because of a cat," he laughed, "but she has the warmest bed in the village!"', '"Mất điện chỉ vì một con mèo," ông cười, "nhưng nó có chiếc giường ấm nhất làng!"'],
    ],
    qs: [
      ['Vì sao tuần đầu nhà ông không có điện?', 'Vì trời không có gió', 'Vì có bão', 'Vì con mèo', 'Vì hết nhiên liệu'],
      ['Vì sao mấy cái đèn bị hỏng?', 'Vì tua-bin quay quá nhanh', 'Vì con mèo làm vỡ', 'Vì đèn quá cũ', 'Vì trời mưa'],
      ['Vì sao mấy tấm pin ngừng hoạt động?', 'Vì con mèo nằm ngủ trên đó', 'Vì trời tối', 'Vì bị vỡ', 'Vì dây bị đứt'],
    ],
  });
  R(97, {
    title: 'Cái cây của Tom',
    text: [
      ["The summers are getting hotter and hotter, and Mai's classroom is like an oven.", 'Mùa hè ngày một nóng hơn, và lớp của Mai như cái lò nướng.'],
      ['"The more trees we plant, the better the air is," says the teacher.', '"Chúng ta trồng càng nhiều cây, không khí càng trong lành," cô giáo nói.'],
      ['On Monday every student plants a small tree in front of the school.', 'Thứ Hai, mỗi học sinh trồng một cái cây nhỏ trước cổng trường.'],
      ['"The more it drinks, the faster it gets tall!" says Tom, and he gives his tree ten bottles of water.', '"Uống càng nhiều nước, nó càng cao nhanh!" Tom nói rồi tưới cho cây của mình mười chai nước.'],
      ['The next morning his tree is standing in a small lake. "It is an endangered tree now!" he says sadly.', 'Sáng hôm sau, cây của cậu đứng giữa một cái hồ nhỏ. "Giờ nó thành cây có nguy cơ tuyệt chủng rồi!" cậu buồn bã nói.'],
      ['Mai helps him plant it again. "Give it one bottle a week," she suggests.', 'Mai giúp cậu trồng lại. "Mỗi tuần tưới một chai thôi," cô bé gợi ý.'],
      ['After a year, the tree is taller than the teacher, and birds come to it every morning.', 'Một năm sau, cái cây cao hơn cả cô giáo, và sáng nào chim cũng bay đến.'],
      ['"The less I do, the better it looks," says Tom. "I love conservation!"', '"Mình càng ít làm, cây càng đẹp," Tom nói. "Mình mê công việc bảo tồn này quá!"'],
    ],
    qs: [
      ['Vì sao cây của Tom suýt chết?', 'Vì Tom tưới quá nhiều nước', 'Vì trời quá nóng', 'Vì bị chó cắn', 'Vì trồng trong nhà'],
      ['Mai khuyên Tom điều gì?', 'Mỗi tuần tưới một chai', 'Trồng cây khác', 'Tưới mỗi ngày', 'Mang cây vào lớp'],
      ['Sau một năm, cái cây thế nào?', 'Cao hơn cô giáo', 'Vẫn nhỏ xíu', 'Đã chết', 'Có nhiều quả'],
    ],
  });
  R(98, {
    title: 'Thầy giáo gầy',
    text: [
      ['There is a skeleton in the biology classroom. The students call it "the thin teacher".', 'Trong lớp sinh học có một bộ xương. Học sinh gọi nó là "thầy giáo gầy".'],
      ["On Monday one of its hands was on the teacher's desk. On Tuesday the other hand was in the fridge!", 'Thứ Hai, một bàn tay của nó nằm trên bàn cô giáo. Thứ Ba, bàn tay còn lại nằm trong tủ lạnh!'],
      ['"Who is doing this?" asked the teacher. "The other teachers are scared!"', '"Ai làm trò này vậy?" cô giáo hỏi. "Các thầy cô khác sợ lắm đấy!"'],
      ['On Wednesday there was a hat on its skull and a beautiful scarf next to its spine.', 'Thứ Tư, trên hộp sọ có một chiếc mũ, còn cạnh cột sống là một chiếc khăn rất đẹp.'],
      ['Some students laughed, but others were nervous because they had a biology test that day.', 'Một số bạn cười, nhưng những bạn khác thì hồi hộp vì hôm đó có bài kiểm tra sinh học.'],
      ['Mai looked at the skeleton and smiled. There was a small label with a name on every bone!', 'Mai nhìn bộ xương và mỉm cười. Trên mỗi khúc xương đều có một tấm nhãn nhỏ ghi tên!'],
      ['"Thanks to the thin teacher, I know them all now," she whispered.', '"Nhờ thầy giáo gầy mà giờ mình thuộc hết rồi," cô bé thì thầm.'],
      ['The next day there was another label on it: "The Best Teacher of the Year".', 'Hôm sau, trên người nó có thêm một tấm nhãn nữa: "Giáo viên xuất sắc nhất năm".'],
    ],
    qs: [
      ['Học sinh gọi bộ xương là gì?', 'Thầy giáo gầy', 'Ông già', 'Bạn mới', 'Bác sĩ'],
      ['Thứ Ba, bàn tay còn lại ở đâu?', 'Trong tủ lạnh', 'Trên bàn cô giáo', 'Trong vườn', 'Trên mái nhà'],
      ['Trên mỗi khúc xương có gì?', 'Tấm nhãn ghi tên', 'Một bông hoa', 'Một con số', 'Chữ ký của cô giáo'],
    ],
  });
  R(99, {
    title: 'Căn bệnh của Lucky',
    text: [
      ["Last Friday Lucky didn't eat his dinner, and Tom was very worried.", 'Thứ Sáu tuần trước, Lucky bỏ bữa tối, và Tom lo lắm.'],
      ['"He had never said no to meat before," he told the doctor.', '"Trước đây nó chưa bao giờ chê thịt," cậu kể với bác sĩ.'],
      ["The doctor looked at the dog's eyes, ears and stomach. \"Are there any other symptoms?\"", 'Bác sĩ xem mắt, tai và bụng con chó. "Có triệu chứng nào khác không?"'],
      ["\"He can't jump, and he sleeps all day,\" said Tom. \"Will he recover?\"", '"Nó không nhảy được, và ngủ cả ngày," Tom nói. "Nó có khỏi không ạ?"'],
      ['"Did you have a party this week?" asked the doctor. Tom remembered.', '"Tuần này nhà cháu có tiệc không?" bác sĩ hỏi. Tom chợt nhớ ra.'],
      ['Before the guests left, they had given Lucky eight sandwiches and half of the birthday cake!', 'Trước khi ra về, khách đã cho Lucky ăn tám cái bánh mì và nửa cái bánh sinh nhật!'],
      ['"I can diagnose this disease now," the doctor laughed. "It is called too much love."', '"Giờ thì bác sĩ chẩn đoán được rồi," bác sĩ cười. "Bệnh này gọi là được yêu quá nhiều."'],
      ['"The treatment? A long walk every day, and no cake!" Lucky looked at her very sadly.', '"Cách điều trị à? Ngày nào cũng đi bộ thật lâu, và không được ăn bánh!" Lucky nhìn bác sĩ buồn thiu.'],
    ],
    qs: [
      ['Lucky có triệu chứng gì?', 'Bỏ ăn, không nhảy được, ngủ cả ngày', 'Ho và sốt', 'Đau răng', 'Bị thương ở chân'],
      ['Khách đã cho Lucky ăn gì?', 'Tám cái bánh mì và nửa cái bánh', 'Một con gà', 'Rất nhiều kem', 'Sô-cô-la'],
      ['Cách điều trị của bác sĩ là gì?', 'Đi bộ mỗi ngày và không ăn bánh', 'Uống thuốc mỗi ngày', 'Phẫu thuật', 'Nằm yên trên giường'],
    ],
  });
  R(100, {
    title: 'Tuần ăn uống lành mạnh',
    text: [
      ["Nam's mother has read an article on nutrition. \"All of us need more vitamins!\" she says.", 'Mẹ Nam vừa đọc một bài báo về dinh dưỡng. "Cả nhà mình đều cần thêm vitamin!" mẹ nói.'],
      ['On Monday every plate is green, and none of them say anything.', 'Thứ Hai, đĩa nào cũng toàn rau xanh, và chẳng ai nói câu nào.'],
      ['On Tuesday there is bean soup for lunch and bean salad for dinner. "Beans have a lot of protein and fiber!"', 'Thứ Ba, trưa ăn súp đậu, tối ăn sa lát đậu. "Đậu có nhiều chất đạm và chất xơ lắm!"'],
      ["On Wednesday Nam's father has no appetite. \"I have a meeting tonight,\" he says, and he leaves quickly.", 'Thứ Tư, bố Nam không thèm ăn gì. "Tối nay bố có cuộc họp," bố nói rồi đi thật nhanh.'],
      ["At seven o'clock Nam and his sister are hungry, so they go to the pizza restaurant on the corner.", 'Bảy giờ, Nam và em gái đói bụng nên ra quán pizza ở góc phố.'],
      ['Most of the tables are full, and their father is sitting at one of them with a very big pizza!', 'Hầu hết các bàn đều kín chỗ, và bố đang ngồi ở một bàn với chiếc pizza to đùng!'],
      ['"It has tomatoes, mushrooms and onions," he whispers. "Each of them is a vegetable!"', '"Bánh này có cà chua, nấm và hành tây," bố thì thầm. "Món nào cũng là rau cả!"'],
      ["The door opens, and their mother comes in. \"One pizza, please,\" she says. \"I can't eat any more beans!\"", 'Cửa mở, và mẹ bước vào. "Cho tôi một cái pizza," mẹ nói. "Tôi không ăn nổi đậu nữa rồi!"'],
    ],
    qs: [
      ['Thứ Ba cả nhà ăn gì?', 'Súp đậu và sa lát đậu', 'Pizza', 'Thịt bò', 'Cá và khoai tây'],
      ['Tối thứ Tư bố nói bố đi đâu?', 'Đi họp', 'Đi tập thể dục', 'Đi mua rau', 'Đi thăm ông bà'],
      ['Cuối cùng ai bước vào quán pizza?', 'Mẹ', 'Ông nội', 'Cô giáo', 'Bác sĩ'],
    ],
  });
  R(101, {
    title: 'Bà lên thành phố',
    text: [
      ["Lan's grandmother is used to village life. Last week she came to the city for the first time.", 'Bà của Lan đã quen với cuộc sống ở làng. Tuần trước, lần đầu tiên bà lên thành phố.'],
      ['"I am not used to elevators!" she said, and she climbed ten floors with her suitcase.', '"Bà không quen đi thang máy!" bà nói rồi xách va li leo bộ mười tầng lầu.'],
      ["She isn't used to getting up late, so she cooks fish soup at four o'clock every morning.", 'Bà không quen dậy muộn, nên bốn giờ sáng nào bà cũng nấu súp cá.'],
      ["At first the neighbors were angry. They weren't used to fish soup at four in the morning!", 'Lúc đầu hàng xóm tức lắm. Họ đâu quen với súp cá lúc bốn giờ sáng!'],
      ['But she has a friendly personality, and she carried a bowl of soup to every door.', 'Nhưng bà có tính tình thân thiện, và bà mang đến từng nhà một bát súp.'],
      ['Now the neighbors are getting used to it. They get up early, eat with her and laugh a lot.', 'Giờ thì hàng xóm đang quen dần. Họ dậy sớm, ăn cùng bà và cười rất nhiều.'],
      ['Yesterday she went back to her village.', 'Hôm qua bà về lại làng.'],
      ["At four o'clock this morning, ten hungry people were standing outside Lan's door!", 'Bốn giờ sáng nay, mười người đói bụng đứng chờ trước cửa nhà Lan!'],
    ],
    qs: [
      ['Vì sao bà leo bộ mười tầng lầu?', 'Vì bà không quen đi thang máy', 'Vì thang máy hỏng', 'Vì bà muốn tập thể dục', 'Vì Lan bảo thế'],
      ['Lúc đầu hàng xóm thấy thế nào?', 'Tức giận', 'Rất vui', 'Buồn', 'Sợ hãi'],
      ['Bà mang gì đến từng nhà?', 'Một bát súp', 'Một bó hoa', 'Bánh ngọt', 'Một con cá'],
    ],
  });
  R(102, {
    title: 'Hiệu trưởng một ngày',
    text: [
      ['Today the principal is sick, and he lets Minh be the principal for one day.', 'Hôm nay thầy hiệu trưởng bị ốm, và thầy cho Minh làm hiệu trưởng một ngày.'],
      ['Minh sits at the big desk. "I will let everyone play football all morning!" he says.', 'Minh ngồi vào chiếc bàn lớn. "Em sẽ cho mọi người đá bóng cả buổi sáng!" cậu nói.'],
      ['He gets the cook to put ten different ice creams on the lunch menu.', 'Cậu nhờ đầu bếp đưa mười loại kem khác nhau vào thực đơn bữa trưa.'],
      ['After lunch he makes the teachers do homework.', 'Sau bữa trưa, cậu bắt các thầy cô làm bài tập về nhà.'],
      ["But at two o'clock, a lot of students come to his office. \"The ice cream made us sick!\" they say.", 'Nhưng đến hai giờ, rất nhiều học sinh kéo đến văn phòng. "Tại kem mà chúng em ốm!" các bạn nói.'],
      ['The teachers come too. "We have finished our homework. Now you have to read every page!"', 'Các thầy cô cũng đến. "Thầy cô làm bài xong rồi. Giờ em phải đọc từng trang nhé!"'],
      ["Minh reads until six o'clock, and he calls the principal.", 'Minh đọc đến tận sáu giờ rồi gọi cho thầy hiệu trưởng.'],
      ['"Please come back tomorrow," he says. "Let me be a student again!"', '"Ngày mai thầy đi làm lại đi ạ," cậu nói. "Cho em làm học sinh lại đi!"'],
    ],
    qs: [
      ['Vì sao Minh được làm hiệu trưởng?', 'Vì thầy hiệu trưởng bị ốm', 'Vì Minh học giỏi nhất', 'Vì Minh thắng cuộc thi', 'Vì hôm đó là sinh nhật Minh'],
      ['Sau bữa trưa Minh bắt các thầy cô làm gì?', 'Làm bài tập về nhà', 'Đá bóng', 'Dọn vệ sinh', 'Nấu ăn'],
      ['Cuối cùng Minh muốn gì?', 'Được làm học sinh trở lại', 'Làm hiệu trưởng thêm một ngày', 'Ăn thêm kem', 'Nghỉ học'],
    ],
  });
  R(103, {
    title: 'Kiệt tác của Mimi',
    text: [
      ['Mai has a white canvas, and she wants to do a portrait of Mimi, her rabbit.', 'Mai có một tấm vải vẽ trắng và muốn vẽ chân dung Mimi, con thỏ của mình.'],
      ['But Mimi neither sits nor stands. She just runs.', 'Nhưng Mimi chẳng chịu ngồi cũng chẳng chịu đứng. Nó cứ chạy.'],
      ['She jumps into both the red bowl and the blue bowl, and she runs across the canvas!', 'Nó nhảy vào cả bát màu đỏ lẫn bát màu xanh rồi chạy ngang tấm vải!'],
      ['"Now it is neither a portrait nor a painting!" shouts Mai.', '"Giờ nó chẳng ra chân dung mà cũng chẳng ra bức tranh!" Mai hét lên.'],
      ['Her uncle, who is an architect, looks at it for a long time.', 'Chú của Mai, một kiến trúc sư, ngắm nó rất lâu.'],
      ['"It is not only beautiful but also exciting! Who is the artist?" he asks.', '"Nó không chỉ đẹp mà còn thú vị nữa! Họa sĩ là ai thế?" chú hỏi.'],
      ['On Sunday both Mai and Mimi are at a big exhibition in the city gallery.', 'Chủ nhật, cả Mai lẫn Mimi đều có mặt ở cuộc triển lãm lớn tại phòng trưng bày thành phố.'],
      ['Everyone wants to buy the masterpiece, but the artist just wants a carrot.', 'Ai cũng muốn mua kiệt tác, còn "họa sĩ" chỉ muốn một củ cà rốt.'],
    ],
    qs: [
      ['Mai định vẽ gì?', 'Chân dung con thỏ Mimi', 'Chân dung chú', 'Một tòa nhà', 'Một bó hoa'],
      ['Mimi đã làm gì với tấm vải?', 'Chạy ngang qua với chân đầy màu', 'Ngồi yên bên cạnh', 'Ăn mất một góc', 'Làm đổ nước lên'],
      ['Chú của Mai làm nghề gì?', 'Kiến trúc sư', 'Họa sĩ', 'Giáo viên', 'Bác sĩ'],
    ],
  });
  R(104, {
    title: 'Buổi hòa nhạc của Tom',
    text: [
      ['Tom plays the drum in the school orchestra. Tonight the concert starts at seven.', 'Tom chơi trống trong dàn nhạc của trường. Tối nay buổi hòa nhạc bắt đầu lúc bảy giờ.'],
      ["At six o'clock he stops to buy a sandwich, and he forgets to look at the time.", 'Sáu giờ, cậu dừng lại mua bánh mì và quên xem giờ.'],
      ['When he arrives, the orchestra is playing, and the conductor is looking at him angrily.', 'Khi cậu đến nơi, dàn nhạc đang chơi, còn nhạc trưởng nhìn cậu đầy tức giận.'],
      ['Tom runs to the stage, but where is his drum? He remembers putting it on the bus!', 'Tom chạy lên sân khấu, nhưng cái trống đâu rồi? Cậu nhớ là đã để nó trên xe buýt!'],
      ['So he starts playing on a chair with two spoons.', 'Thế là cậu bắt đầu gõ lên ghế bằng hai cái thìa.'],
      ['The rhythm is so good that the audience stops talking and starts to dance!', 'Nhịp điệu hay đến nỗi khán giả ngừng nói chuyện và bắt đầu nhảy múa!'],
      ["The applause doesn't stop for ten minutes.", 'Tiếng vỗ tay không ngớt suốt mười phút.'],
      ['"Next time," whispers the conductor, "remember to forget your drum again!"', '"Lần sau," nhạc trưởng thì thầm, "nhớ quên trống nữa nhé!"'],
    ],
    qs: [
      ['Vì sao Tom đến muộn?', 'Vì dừng lại mua bánh mì và quên xem giờ', 'Vì kẹt xe', 'Vì ngủ quên', 'Vì trời mưa'],
      ['Tom để quên trống ở đâu?', 'Trên xe buýt', 'Ở nhà', 'Ở tiệm bánh', 'Trong lớp'],
      ['Cuối cùng Tom chơi bằng gì?', 'Cái ghế và hai cái thìa', 'Đàn guitar', 'Cái nồi', 'Quả bóng'],
    ],
  });
  R(105, {
    title: 'Kho báu trong vườn',
    text: [
      ["Minh has an ancient map found in his grandfather's desk.", 'Minh có một tấm bản đồ cổ tìm thấy trong bàn của ông.'],
      ["\"Look at the red circle next to the lemon tree! It is a king's treasure!\" he shouts.", '"Nhìn vòng tròn đỏ cạnh cây chanh này! Kho báu của một vị vua!" cậu hét lên.'],
      ['He calls his friends playing in the street, and they bring spoons and forks.', 'Cậu gọi đám bạn đang chơi ngoài phố, và cả bọn mang theo thìa với nĩa.'],
      ['After two hours they find an old suitcase under the tree.', 'Sau hai tiếng, cả bọn tìm thấy một chiếc va li cũ dưới gốc cây.'],
      ['There is no money in it. There is just a small car, a ball and a card written by a child.', 'Trong đó không có tiền. Chỉ có một chiếc ô tô nhỏ, một quả bóng và một tấm thiệp do một đứa trẻ viết.'],
      ['"I am the king of this garden, and this is my treasure. I am eight years old."', '"Ta là vua của khu vườn này, và đây là kho báu của ta. Ta tám tuổi."'],
      ["\"You found it!\" laughs the old man standing behind them. It is Minh's grandfather!", '"Các cháu tìm ra rồi!" ông cụ đứng sau lưng cả bọn cười. Là ông của Minh!'],
      ['That evening the king of the garden plays with his little car until dinner.', 'Chiều hôm đó, "vua khu vườn" chơi với chiếc ô tô nhỏ đến tận bữa tối.'],
    ],
    qs: [
      ['Minh tìm thấy bản đồ ở đâu?', 'Trong bàn của ông', 'Trong viện bảo tàng', 'Dưới gốc cây', 'Trong thư viện'],
      ['Trong va li có gì?', 'Ô tô nhỏ, quả bóng và tấm thiệp', 'Rất nhiều tiền', 'Quần áo cũ', 'Vương miện'],
      ['"Vua khu vườn" là ai?', 'Ông của Minh', 'Minh', 'Bác hàng xóm', 'Một vị vua cổ đại'],
    ],
  });
  R(106, {
    title: 'Bầu lớp trưởng',
    text: [
      ["There is an election in Nam's classroom today. Both Nam and Mai want to be the president.", 'Hôm nay lớp Nam có một cuộc bầu cử. Cả Nam lẫn Mai đều muốn làm lớp trưởng.'],
      ['"Vote for me!" says Nam. "My policy is very short: no homework!"', '"Hãy bầu cho mình!" Nam nói. "Chính sách của mình rất ngắn gọn: không bài tập về nhà!"'],
      ["The students love it. However, the teacher doesn't smile.", 'Các bạn mê lắm. Tuy nhiên, cô giáo thì không cười.'],
      ['"I will plant ten trees," says Mai. "Moreover, I will help everyone with math."', '"Mình sẽ trồng mười cái cây," Mai nói. "Hơn nữa, mình sẽ giúp mọi người học toán."'],
      ['All the young citizens vote. Nam gets nine votes, and Mai gets ten.', 'Tất cả các "công dân" nhỏ tuổi bỏ phiếu. Nam được chín phiếu, Mai được mười phiếu.'],
      ['"Who voted for Mai?" asks Nam. "I did," whispers Minh, his best friend.', '"Ai bầu cho Mai thế?" Nam hỏi. "Mình đấy," Minh, bạn thân nhất của cậu, thì thầm.'],
      ["\"I need help with math. Otherwise, my mother won't let me play football with you!\"", '"Mình cần người giúp môn toán. Nếu không, mẹ không cho mình đá bóng với cậu đâu!"'],
      ['Nam laughs. "I need help too. Therefore, next year I will vote for Mai!"', 'Nam cười. "Mình cũng cần giúp. Vì vậy, năm sau mình sẽ bầu cho Mai!"'],
    ],
    qs: [
      ['Chính sách của Nam là gì?', 'Không có bài tập về nhà', 'Trồng cây', 'Ăn kem mỗi ngày', 'Nghỉ học thứ Sáu'],
      ['Ai thắng cuộc bầu cử?', 'Mai', 'Nam', 'Minh', 'Cô giáo'],
      ['Vì sao Minh bầu cho Mai?', 'Vì cần Mai giúp môn toán', 'Vì giận Nam', 'Vì thích trồng cây', 'Vì được cho kem'],
    ],
  });
  R(107, {
    title: 'Phiên tòa trong bếp',
    text: [
      ["There is a trial in the kitchen. Nam's father is the judge. Someone has eaten the fish!", 'Trong bếp có một phiên tòa. Bố Nam làm thẩm phán. Ai đó đã ăn mất con cá!'],
      ['"The cat must be guilty," says Nam. "She loves fish."', '"Chắc hẳn con mèo có tội," Nam nói. "Nó mê cá lắm."'],
      ["\"It can't be her,\" says his sister. \"She has been sleeping on my bed all afternoon. She is innocent!\"", '"Không thể là nó được," em gái cậu nói. "Cả chiều nay nó ngủ trên giường em. Nó vô tội!"'],
      ["The judge looks at the next suspect, Nam's grandfather, who is reading a newspaper.", 'Thẩm phán nhìn sang nghi phạm tiếp theo, ông của Nam, đang đọc báo.'],
      ["\"It can't be me,\" he says. \"I don't have any teeth!\"", '"Không thể là ông," ông nói. "Ông làm gì còn răng!"'],
      ["Nam's sister finds some evidence under the table: a fish bone and a red sock.", 'Em gái Nam tìm thấy bằng chứng dưới bàn: một khúc xương cá và một chiếc tất đỏ.'],
      ["Everyone looks at the judge's feet. He is wearing just one red sock!", 'Mọi người nhìn xuống chân thẩm phán. Ông chỉ đi có một chiếc tất đỏ!'],
      ['"I confess!" laughs his father. The penalty? He must wash the plates for a week.', '"Bố thú nhận!" bố cậu cười. Hình phạt ư? Bố phải rửa bát một tuần.'],
    ],
    qs: [
      ['Vì sao con mèo vô tội?', 'Vì nó ngủ suốt buổi chiều', 'Vì nó không thích cá', 'Vì nó bị ốm', 'Vì nó ở ngoài vườn'],
      ['Bằng chứng dưới bàn là gì?', 'Khúc xương cá và chiếc tất đỏ', 'Một cái nĩa', 'Chiếc kính của ông', 'Một sợi lông mèo'],
      ['Ai đã ăn con cá?', 'Bố của Nam', 'Con mèo', 'Ông của Nam', 'Em gái của Nam'],
    ],
  });
  R(108, {
    title: 'Trận chiến gối',
    text: [
      ["Last night there was a big battle in Nam's bedroom. Nam and Tom were one army, and Nam's two sisters were the enemy.", 'Tối qua có một trận chiến lớn trong phòng ngủ của Nam. Nam và Tom là một đội quân, còn hai em gái của Nam là kẻ địch.'],
      ['The weapons were pillows, and the shields were two old suitcases.', 'Vũ khí là gối, còn khiên là hai chiếc va li cũ.'],
      ['The girls attacked first. Nam defended his bed, but Tom was eating a cake.', 'Phe con gái tấn công trước. Nam giữ giường của mình, còn Tom thì mải ăn bánh.'],
      ['In two minutes the enemy had taken the bed!', 'Chỉ hai phút sau, kẻ địch đã chiếm được cái giường!'],
      ['"If you had defended the door, we would have won!" shouted Nam.', '"Nếu cậu giữ cửa thì bọn mình đã thắng rồi!" Nam hét.'],
      ["\"If I hadn't finished the cake, they would have taken it too!\" said Tom.", '"Nếu mình không ăn hết bánh thì chúng nó cũng đã lấy mất rồi!" Tom nói.'],
      ["The door opened, and Nam's mother looked at the lamp. There was a pillow on it!", 'Cửa mở ra, và mẹ Nam nhìn lên cái đèn. Có một cái gối nằm trên đó!'],
      ["\"If you had gone to bed early, you wouldn't have had to clean this room now!\" So both armies lost the battle.", '"Nếu các con đi ngủ sớm thì giờ đã không phải dọn phòng!" Thế là cả hai đội quân đều thua trận.'],
    ],
    qs: [
      ['Vũ khí trong trận chiến là gì?', 'Gối', 'Bóng', 'Va li', 'Chăn'],
      ['Vì sao Tom không giữ cửa?', 'Vì mải ăn bánh', 'Vì ngủ quên', 'Vì sợ', 'Vì bị thương'],
      ['Cuối cùng cả bọn phải làm gì?', 'Dọn phòng', 'Rửa bát', 'Xin lỗi hàng xóm', 'Học bài'],
    ],
  });
  R(109, {
    title: 'Chiếc xe của ông',
    text: [
      ["Nam's grandfather has a very old car, and he never has it repaired.", 'Ông của Nam có một chiếc ô tô rất cũ, và ông chẳng bao giờ đem đi sửa.'],
      ["\"You should have the brakes checked, the tires changed and the windshield cleaned!\" says Nam's father.", '"Bố nên cho kiểm tra phanh, thay lốp và lau kính chắn gió đi!" bố Nam nói.'],
      ['So on Monday his grandfather has the engine repaired. On Tuesday he has new tires put on.', 'Thế là thứ Hai ông cho sửa động cơ. Thứ Ba ông cho lắp lốp mới.'],
      ['On Wednesday he gets the old steering wheel changed. The car is like new!', 'Thứ Tư ông cho thay cái vô lăng cũ. Chiếc xe như mới!'],
      ['On Thursday the family goes on a trip, but there is a very long traffic jam.', 'Thứ Năm cả nhà đi chơi, nhưng đường kẹt xe rất dài.'],
      ['They wait in one lane for two hours. An old pedestrian walks past them with her dog.', 'Họ chờ trên một làn đường suốt hai tiếng. Một bà cụ dắt chó đi bộ ngang qua.'],
      ['Ten minutes later she comes back with an ice cream and waits next to their window.', 'Mười phút sau, bà quay lại với một cây kem và đứng cạnh cửa xe của họ.'],
      ['"Next time," laughs his grandfather, "I will have my shoes repaired, not my car!"', '"Lần sau," ông cười, "ông sẽ đem giày đi sửa chứ không sửa xe nữa!"'],
    ],
    qs: [
      ['Thứ Hai ông cho sửa gì?', 'Động cơ', 'Lốp xe', 'Vô lăng', 'Kính chắn gió'],
      ['Vì sao chuyến đi bị chậm?', 'Vì kẹt xe', 'Vì xe hỏng', 'Vì trời mưa', 'Vì ông quên đường'],
      ['Vì sao ông muốn đem giày đi sửa?', 'Vì đi bộ còn nhanh hơn đi xe', 'Vì giày bị rách khi leo núi', 'Vì xe đã bị bán', 'Vì ông sắp đi nhảy'],
    ],
  });
  R(110, {
    title: 'Chú vịt ở đài phun nước',
    text: [
      ['There is an old fountain in the city, very near the highway.', 'Trong thành phố có một đài phun nước cũ, rất gần đường cao tốc.'],
      ['In spite of the noise, a white duck comes to it every morning.', 'Bất chấp tiếng ồn, sáng nào một con vịt trắng cũng đến đó.'],
      ['The residents love her. They have lunch on the sidewalk and give her some bread.', 'Cư dân ở đó rất quý nó. Họ ăn trưa trên vỉa hè và cho nó vài mẩu bánh mì.'],
      ['Last summer the duck had six babies. One day she decided to take them to the lake.', 'Mùa hè năm ngoái, con vịt có sáu con con. Một hôm, nó quyết định đưa đàn con ra hồ.'],
      ['Despite the traffic, she walked straight across the highway!', 'Bất chấp xe cộ, nó đi thẳng qua đường cao tốc!'],
      ['All the cars stopped. Although everyone was late for work, they smiled and took photos.', 'Tất cả xe cộ dừng lại. Dù ai cũng trễ giờ làm, họ vẫn mỉm cười và chụp ảnh.'],
      ['A police officer walked in front of the ducks and said "please" and "thank you" to every driver.', 'Một anh cảnh sát đi trước đàn vịt, nói "làm ơn" và "cảm ơn" với từng tài xế.'],
      ['Now there is a small tunnel under the highway. The label on it says: "Ducks First!"', 'Giờ dưới đường cao tốc có một đường hầm nhỏ. Tấm biển trên đó ghi: "Ưu tiên vịt!"'],
    ],
    qs: [
      ['Sáng nào con vịt cũng đến đâu?', 'Đài phun nước gần đường cao tốc', 'Cái ao trong làng', 'Vỉa hè trước chợ', 'Bờ sông'],
      ['Con vịt đưa đàn con đi đâu?', 'Ra hồ', 'Đến trường', 'Về nông trại', 'Ra chợ'],
      ['Giờ dưới đường cao tốc có gì?', 'Một đường hầm nhỏ cho vịt', 'Một cây cầu', 'Một cái hồ', 'Một cửa hàng'],
    ],
  });
  R(111, {
    title: 'Căn phòng của bà cụ',
    text: [
      ["Mai's cousin is looking for a comfortable and affordable room.", 'Anh họ của Mai đang tìm một căn phòng thoải mái và giá vừa phải.'],
      ['The first room is cheap, but the stairs are dangerous, and the furniture is useless.', 'Phòng đầu tiên thì rẻ, nhưng cầu thang nguy hiểm, còn đồ đạc thì vô dụng.'],
      ['The next room is beautiful, but the rent is too expensive for a student.', 'Phòng tiếp theo thì đẹp, nhưng tiền thuê quá đắt với một sinh viên.'],
      ['The last landlord is a friendly old woman. "The rent is cheap," she says, "but please read the lease carefully."', 'Chủ nhà cuối cùng là một bà cụ thân thiện. "Tiền thuê rẻ lắm," bà nói, "nhưng cháu đọc kỹ hợp đồng nhé."'],
      ['He reads: "The tenant must have dinner with the landlord every evening."', 'Anh đọc: "Người thuê phải ăn tối cùng chủ nhà mỗi tối."'],
      ['That evening the table is full, and the soup is delicious. "Are you a professional chef?" he asks.', 'Tối hôm đó, bàn ăn đầy ắp, và món súp ngon tuyệt. "Bà là đầu bếp chuyên nghiệp ạ?" anh hỏi.'],
      ['"No," she smiles. "My children are in the city, and a big table is useless for one old woman."', '"Không," bà mỉm cười. "Con cái bà ở thành phố cả, mà bàn to thế này thì một bà già dùng làm gì."'],
      ['A year later he is heavier and happier, and he never forgets to pay the rent!', 'Một năm sau, anh nặng cân hơn, vui vẻ hơn và chẳng bao giờ quên trả tiền thuê!'],
    ],
    qs: [
      ['Vì sao anh không thuê phòng đầu tiên?', 'Vì cầu thang nguy hiểm và đồ đạc vô dụng', 'Vì giá quá đắt', 'Vì xa trường', 'Vì hàng xóm ồn ào'],
      ['Hợp đồng có điều kiện gì?', 'Ăn tối cùng chủ nhà mỗi tối', 'Dọn nhà mỗi ngày', 'Không được nuôi chó', 'Trả tiền trước một năm'],
      ['Vì sao bà cụ muốn có người ăn cùng?', 'Vì con cái bà ở xa', 'Vì bà mở nhà hàng', 'Vì bà nấu quá mặn', 'Vì bà sợ trộm'],
    ],
  });
  R(112, {
    title: 'Chiếc váy quả chanh',
    text: [
      ["There is a fashion party at Mai's school. Everyone has to wear something new.", 'Trường Mai có một bữa tiệc thời trang. Ai cũng phải mặc đồ mới.'],
      ['"I would rather buy a dress," says Mai, "but I have no money."', '"Cháu thích mua váy hơn," Mai nói, "nhưng cháu không có tiền."'],
      ['"You had better sew one!" says her grandmother, and she takes the old kitchen curtains.', '"Thế thì cháu nên tự may đi!" bà nói rồi lấy mấy tấm rèm bếp cũ.'],
      ['The curtains have a lemon pattern. "I prefer flowers to lemons," whispers Mai.', 'Rèm có hoa văn hình quả chanh. "Cháu thích hoa hơn chanh," Mai thì thầm.'],
      ['They sew all night, and her grandmother makes some jewelry from red beans.', 'Hai bà cháu may suốt đêm, và bà làm trang sức từ hạt đậu đỏ.'],
      ['At the party a famous designer looks at all the expensive dresses and leather jackets.', 'Ở bữa tiệc, một nhà thiết kế nổi tiếng ngắm hết những chiếc váy đắt tiền và áo khoác da.'],
      ['He stops in front of Mai. "I would rather have this dress than ten others!" he says.', 'Ông dừng lại trước mặt Mai. "Tôi thà có chiếc váy này còn hơn mười chiếc khác!" ông nói.'],
      ["The next week every shop is selling lemon dresses, and Mai's kitchen still has no curtains!", 'Tuần sau, cửa hàng nào cũng bán váy hình quả chanh, còn bếp nhà Mai thì vẫn chưa có rèm!'],
    ],
    qs: [
      ['Chiếc váy của Mai được may từ gì?', 'Rèm bếp cũ', 'Vải mới mua', 'Khăn của bà', 'Áo khoác da'],
      ['Hoa văn trên váy là gì?', 'Quả chanh', 'Bông hoa', 'Con thỏ', 'Ngôi sao'],
      ['Tuần sau có chuyện gì?', 'Cửa hàng nào cũng bán váy hình quả chanh', 'Mai trở thành thợ may', 'Bà mua rèm mới', 'Bữa tiệc bị hoãn'],
    ],
  });
  R(113, {
    title: 'Bữa tối của Nam và Minh',
    text: [
      ["Yesterday Nam and Minh cooked dinner for Nam's family.", 'Hôm qua Nam và Minh nấu bữa tối cho cả nhà Nam.'],
      ['They peeled the potatoes, but they should have washed them first.', 'Hai bạn gọt khoai tây, nhưng đáng lẽ phải rửa khoai trước.'],
      ['They chopped ten onions and cried like babies. "We could have chopped just one!" said Minh.', 'Hai bạn băm mười củ hành và khóc như em bé. "Đáng lẽ mình chỉ cần băm một củ thôi!" Minh nói.'],
      ['They grilled the fish and watched a football game. They should have watched the fish!', 'Hai bạn vừa nướng cá vừa xem bóng đá. Đáng lẽ phải canh con cá mới đúng!'],
      ['After an hour the fish was black, and the kitchen was full of smoke.', 'Một tiếng sau, con cá đen thui, và căn bếp đầy khói.'],
      ["Nam's mother opened the fridge. \"You shouldn't have worked so hard,\" she smiled. \"We have leftovers!\"", 'Mẹ Nam mở tủ lạnh. "Các con đâu cần vất vả thế," mẹ cười. "Nhà mình còn đồ ăn thừa mà!"'],
      ['So they all ate cold leftovers, raw carrots and some ripe mangoes.', 'Thế là cả nhà ăn đồ thừa nguội, cà rốt sống và mấy quả xoài chín.'],
      ['"It could have been worse," said his father. "You could have invited guests!"', '"Vẫn còn may chán," bố nói. "Các con mà mời cả khách nữa thì sao!"'],
    ],
    qs: [
      ['Đáng lẽ hai bạn nên làm gì trước khi gọt khoai?', 'Rửa khoai', 'Luộc khoai', 'Ăn cơm', 'Bật quạt'],
      ['Vì sao cá bị cháy đen?', 'Vì hai bạn mải xem bóng đá', 'Vì con cá quá to', 'Vì quên rửa cá', 'Vì ngủ quên'],
      ['Cuối cùng cả nhà ăn gì?', 'Đồ ăn thừa, cà rốt sống và xoài chín', 'Cá nướng', 'Pizza', 'Cơm gà'],
    ],
  });
  R(114, {
    title: 'Bức ảnh cả lớp',
    text: [
      ["A man with a big camera has come to Mai's school today.", 'Hôm nay một chú mang máy ảnh to đến trường của Mai.'],
      ["\"Smile, and don't blink!\" he says. One, two, three! Minh blinks. \"I wish I hadn't done that,\" he says.", '"Cười lên, và đừng chớp mắt!" chú nói. Một, hai, ba! Minh chớp mắt. "Ước gì mình đừng làm thế," cậu nói.'],
      ['The next time Tom sneezes, and Nam yawns. The man frowns.', 'Lần sau thì Tom hắt hơi, còn Nam ngáp. Chú cau mày.'],
      ['"If only you could stop for one minute!" he shouts. The students nod.', '"Giá mà các cháu dừng lại được một phút!" chú hét lên. Cả lớp gật đầu.'],
      ['Now everyone is smiling, but the teacher is waving to a friend.', 'Giờ thì ai cũng cười, nhưng cô giáo lại đang vẫy tay với một người bạn.'],
      ['After ten photos the man kneels on the grass. "I wish I had learned to cook," he whispers.', 'Chụp đến lần thứ mười, chú quỳ xuống bãi cỏ. "Ước gì ngày xưa mình học nấu ăn," chú thì thầm.'],
      ['On Friday the photos arrive. In the funniest one, Minh is blinking, Tom is sneezing, and Nam is yawning.', 'Thứ Sáu, ảnh được gửi đến. Trong bức buồn cười nhất, Minh đang chớp mắt, Tom đang hắt hơi, còn Nam đang ngáp.'],
      ['"I wish every photo were like this!" laughs Mai, and she puts it on her wall.', '"Ước gì bức ảnh nào cũng thế này!" Mai cười rồi treo nó lên tường.'],
    ],
    qs: [
      ['Lần chụp đầu tiên, ai chớp mắt?', 'Minh', 'Tom', 'Nam', 'Mai'],
      ['Lần chụp sau đó, Tom làm gì?', 'Hắt hơi', 'Ngáp', 'Vẫy tay', 'Huýt sáo'],
      ['Mai treo bức ảnh nào lên tường?', 'Bức buồn cười nhất', 'Bức ai cũng nhìn thẳng', 'Bức chỉ có cô giáo', 'Bức chụp chú thợ ảnh'],
    ],
  });
  R(115, {
    title: 'Cuộc phiêu lưu trong vườn',
    text: [
      ['Nam and Tom are planning a big adventure in the garden.', 'Nam và Tom đang lên kế hoạch cho một cuộc phiêu lưu lớn trong vườn.'],
      ["\"By nine o'clock we will have crossed the wilderness,\" says Nam. The wilderness is his mother's flowers.", '"Đến chín giờ chúng ta sẽ vượt qua vùng hoang dã," Nam nói. Vùng hoang dã chính là luống hoa của mẹ.'],
      ['"By ten we will have reached the summit!" says Tom. The summit is an old lemon tree.', '"Đến mười giờ chúng ta sẽ lên tới đỉnh núi!" Tom nói. Đỉnh núi là một cây chanh già.'],
      ['They have a compass, an umbrella for a parachute and two big spoons for paddles.', 'Hai bạn có la bàn, một cái ô làm dù và hai cái thìa to làm mái chèo.'],
      ["Nam's mother opens the window. \"By the time you come back, your sister will have eaten the chocolate cake!\"", 'Mẹ Nam mở cửa sổ. "Lúc các con quay về thì em con đã ăn hết bánh sô-cô-la rồi đấy!"'],
      ['The two explorers look at the summit. They look at the kitchen.', 'Hai nhà thám hiểm nhìn lên đỉnh núi. Rồi nhìn vào bếp.'],
      ['In one minute they have crossed the wilderness again, and they are sitting at the table.', 'Chỉ một phút sau, họ đã băng ngược qua vùng hoang dã và ngồi vào bàn.'],
      ['"The best adventures," says Tom with a full mouth, "always finish in the kitchen."', '"Những cuộc phiêu lưu hay nhất," Tom nói với cái miệng đầy bánh, "luôn kết thúc trong bếp."'],
    ],
    qs: [
      ['"Vùng hoang dã" thật ra là gì?', 'Luống hoa của mẹ', 'Khu rừng', 'Sa mạc', 'Công viên'],
      ['Hai bạn dùng gì làm dù?', 'Cái ô', 'Cái chăn', 'Tấm rèm', 'Cái mũ'],
      ['Vì sao hai nhà thám hiểm quay về?', 'Vì sợ em ăn hết bánh', 'Vì trời mưa', 'Vì bị lạc', 'Vì mất la bàn'],
    ],
  });
  R(116, {
    title: 'Cuộc kiểm toán con heo đất',
    text: [
      ["Nam's money is kept in a big plastic pig. The pig is his most important asset.", 'Tiền của Nam được cất trong một con heo nhựa to. Con heo là tài sản quan trọng nhất của cậu.'],
      ['Every Sunday an audit is done by his little sister, who is extremely careful with coins.', 'Chủ nhật nào em gái cậu, vốn cực kỳ kỹ tính với từng đồng xu, cũng làm một cuộc kiểm toán.'],
      ['"Your revenue this week is two coins," she says, "but four ice creams were bought. This is a recession!"', '"Doanh thu tuần này của anh là hai đồng xu," cô bé nói, "nhưng anh đã mua bốn cây kem. Đây là suy thoái!"'],
      ["\"It isn't a recession. It is inflation!\" says Nam. \"Ice cream is getting more expensive every week.\"", '"Đâu phải suy thoái. Là lạm phát đấy!" Nam nói. "Kem tuần nào cũng đắt hơn."'],
      ['"If you keep eating, the pig will be near bankruptcy by Friday," she says.', '"Anh mà cứ ăn mãi thì đến thứ Sáu con heo phá sản mất," cô bé nói.'],
      ["She suggests that he wash their neighbors' cars, and Nam agrees.", 'Cô bé gợi ý cậu đi rửa xe cho hàng xóm, và Nam đồng ý.'],
      ["A month later the pig is so heavy that Nam can't carry it.", 'Một tháng sau, con heo nặng đến nỗi Nam không bê nổi.'],
      ['His sister receives her first dividend: two big ice creams. "I like this stock market!" she says.', 'Em gái cậu nhận được khoản cổ tức đầu tiên: hai cây kem to. "Em thích thị trường chứng khoán này!" cô bé nói.'],
    ],
    qs: [
      ['Ai kiểm toán con heo đất?', 'Em gái của Nam', 'Mẹ của Nam', 'Cô giáo', 'Nam tự làm'],
      ['Em gái gợi ý Nam làm gì?', 'Rửa xe cho hàng xóm', 'Bán kem', 'Đi vay tiền', 'Đập con heo'],
      ['Khoản cổ tức đầu tiên của em gái là gì?', 'Hai cây kem to', 'Hai đồng xu', 'Một con heo mới', 'Một chiếc xe'],
    ],
  });
  R(117, {
    title: 'Chiến lược dọn phòng',
    text: [
      ["Lan's bedroom is extremely dirty, and her mother wants it cleaned by noon.", 'Phòng ngủ của Lan bẩn kinh khủng, và mẹ muốn nó được dọn xong trước trưa.'],
      ['Lan enjoys making strategies, so she invites Nam, Mai and Minh.', 'Lan thích vạch chiến lược, nên cô bé mời Nam, Mai và Minh đến.'],
      ['"My vision is a floor without socks," she says. "Our objective is to finish before lunch."', '"Tầm nhìn của mình là một sàn nhà không có tất," cô bé nói. "Mục tiêu của chúng ta là xong trước bữa trưa."'],
      ['She delegates everything. Nam sweeps, Mai folds the clothes, and Minh carries the books.', 'Việc gì Lan cũng giao cho người khác. Nam quét nhà, Mai gấp quần áo, còn Minh bê sách.'],
      ['"And you?" asks Nam. "I am accountable for the music!" says Lan.', '"Thế còn cậu?" Nam hỏi. "Mình chịu trách nhiệm phần âm nhạc!" Lan nói.'],
      ['After ten minutes her friends stop working. They have reached a consensus: this team must be restructured.', 'Mười phút sau, các bạn ngừng tay. Cả nhóm đã nhất trí: đội này phải được tái cơ cấu.'],
      ['Now Lan sweeps, folds and carries, and her friends enjoy listening to the music.', 'Giờ thì Lan quét, gấp và bê, còn các bạn thì tận hưởng âm nhạc.'],
      ['At noon her mother opens the door. "What good leadership!" she says. "Lan, you must have worked very hard!"', 'Đến trưa, mẹ mở cửa. "Lãnh đạo giỏi thật!" mẹ nói. "Lan, chắc hẳn con đã làm việc vất vả lắm!"'],
    ],
    qs: [
      ['Mẹ muốn phòng được dọn xong khi nào?', 'Trước trưa', 'Trước tối', 'Ngày mai', 'Cuối tuần'],
      ['Lúc đầu Lan chịu trách nhiệm việc gì?', 'Âm nhạc', 'Quét nhà', 'Gấp quần áo', 'Bê sách'],
      ['Các bạn đã nhất trí điều gì?', 'Đội này phải được tái cơ cấu', 'Đi về nhà', 'Đòi trả lương', 'Gọi mẹ của Lan'],
    ],
  });
  R(118, {
    title: 'Ô cho chó',
    text: [
      ['Tom is a young entrepreneur, and he has found a niche: umbrellas for dogs.', 'Tom là một nhà khởi nghiệp trẻ, và cậu đã tìm ra một thị trường ngách: ô cho chó.'],
      ['"When it rains, every dog in the city will need one!" he tells Minh.', '"Khi trời mưa, con chó nào trong thành phố cũng sẽ cần một cái!" cậu nói với Minh.'],
      ['The first prototype is made of an old umbrella and a belt, and Lucky has to test it.', 'Nguyên mẫu đầu tiên được làm từ một cái ô cũ và một cái thắt lưng, và Lucky phải thử nó.'],
      ["\"We won't launch the product until he has walked for an hour,\" says Tom.", '"Chúng ta sẽ chưa ra mắt sản phẩm cho đến khi nó đi bộ được một tiếng," Tom nói.'],
      ['As soon as they leave home, a strong wind comes, and Lucky is in the air!', 'Vừa ra khỏi nhà, một cơn gió mạnh thổi tới, và Lucky bay lên không trung!'],
      ["One minute later he is sitting on their competitor's roof.", 'Một phút sau, nó đang ngồi trên mái nhà của đối thủ.'],
      ["\"This isn't an umbrella,\" says Minh. \"It is a breakthrough: the first parachute for dogs!\"", '"Đây không phải là cái ô," Minh nói. "Đây là một bước đột phá: chiếc dù đầu tiên cho chó!"'],
      ['They will write the patent as soon as someone brings a ladder.', 'Hai bạn sẽ viết bằng sáng chế ngay khi có người mang thang đến.'],
    ],
    qs: [
      ['Thị trường ngách mà Tom tìm ra là gì?', 'Ô cho chó', 'Giày cho mèo', 'Mũ cho thỏ', 'Áo mưa cho trẻ em'],
      ['Nguyên mẫu được làm từ gì?', 'Cái ô cũ và cái thắt lưng', 'Gỗ và đinh', 'Cái chăn', 'Túi ni lông'],
      ['Minh gọi sản phẩm đó là gì?', 'Chiếc dù đầu tiên cho chó', 'Cái ô đắt nhất', 'Cái mũ mới', 'Cái thang biết bay'],
    ],
  });
  R(119, {
    title: 'Chó hay mèo?',
    text: [
      ["Today there is a big debate at Lan's school: dogs or cats?", 'Hôm nay ở trường Lan có một cuộc tranh luận lớn: chó hay mèo?'],
      ['Tom defends dogs. "Could you tell me which animal rescues people in the mountains?" he asks.', 'Tom bênh vực loài chó. "Bạn cho mình biết con vật nào cứu người trên núi được không?" cậu hỏi.'],
      ['Lan defends cats. "Do you know how many mice a cat can catch in one night?"', 'Lan bênh vực loài mèo. "Bạn có biết một đêm mèo bắt được bao nhiêu con chuột không?"'],
      ["\"That is just an assumption!\" shouts Tom. \"My neighbor's cat is scared of mice!\"", '"Đó chỉ là giả định thôi!" Tom hét. "Con mèo nhà hàng xóm mình còn sợ chuột kìa!"'],
      ['The argument gets longer and longer, and neither of them wants a compromise.', 'Cuộc cãi vã ngày một dài, và chẳng ai chịu thỏa hiệp.'],
      ['While they are shouting, the door opens, and Lucky walks in with a small cat on his back.', 'Trong lúc hai bạn đang hét, cửa mở ra, và Lucky bước vào với một chú mèo nhỏ trên lưng.'],
      ["The two animals sit next to each other and eat Tom's sandwich.", 'Hai con vật ngồi cạnh nhau và xơi bánh mì của Tom.'],
      ['"From their perspective, the debate has finished," smiles the teacher. "Could you tell me who has won?"', '"Theo góc nhìn của chúng thì cuộc tranh luận kết thúc rồi," cô giáo mỉm cười. "Các em cho cô biết ai thắng nào?"'],
    ],
    qs: [
      ['Tom bênh vực con vật nào?', 'Chó', 'Mèo', 'Thỏ', 'Chim'],
      ['Lan hỏi Tom điều gì?', 'Một đêm mèo bắt được bao nhiêu con chuột', 'Chó ngủ mấy tiếng một ngày', 'Ai nuôi con mèo', 'Vì sao chó hay sủa'],
      ['Hai con vật đã làm gì?', 'Ngồi cạnh nhau ăn bánh mì của Tom', 'Đánh nhau', 'Chạy ra vườn', 'Ngủ trên bàn'],
    ],
  });
  R(120, {
    title: 'Món súp màu xanh',
    text: [
      ['Minh writes a small tabloid for his school because he wants to be famous.', 'Minh viết một tờ báo lá cải nhỏ cho trường vì cậu muốn nổi tiếng.'],
      ['On Monday he was walking past the kitchen when he saw the principal with a big green spoon.', 'Hôm thứ Hai, cậu đang đi ngang qua bếp thì nhìn thấy thầy hiệu trưởng cầm một cái thìa to màu xanh.'],
      ['"The principal was cooking frogs!" he wrote, and he sent the article to everyone.', '"Hiệu trưởng đang nấu ếch!" cậu viết rồi gửi bài báo cho tất cả mọi người.'],
      ["By two o'clock the misinformation had spread to every classroom.", 'Đến hai giờ, thông tin sai lệch đã lan tới mọi lớp học.'],
      ['The principal called a press conference in the gym. Ten young reporters were waiting for him.', 'Thầy hiệu trưởng mở họp báo trong phòng tập. Mười phóng viên nhí đang chờ thầy.'],
      ['"Could you tell us what you were doing at noon?" asked Mai. "I was making cucumber soup. Would you like some?"', '"Thầy cho chúng em biết lúc trưa thầy đang làm gì được không ạ?" Mai hỏi. "Thầy nấu súp dưa chuột. Các em ăn thử không?"'],
      ["Minh's face was getting redder and redder. He hadn't asked any questions before he wrote the article.", 'Mặt Minh ngày một đỏ. Trước khi viết bài, cậu đã không hỏi câu nào.'],
      ['The next day there was a new headline: "Sorry! It Was Cucumber!" It was the most credible article in the history of his tabloid.', 'Hôm sau có một tiêu đề mới: "Xin lỗi! Là dưa chuột!" Đó là bài báo đáng tin nhất trong lịch sử tờ báo của cậu.'],
    ],
    qs: [
      ['Minh đã viết tin gì sai?', 'Hiệu trưởng nấu ếch', 'Trường sắp đóng cửa', 'Mai thắng cuộc thi', 'Bếp bị cháy'],
      ['Thật ra thầy hiệu trưởng nấu gì?', 'Súp dưa chuột', 'Súp ếch', 'Súp gà', 'Trà xanh'],
      ['Minh đã quên làm gì trước khi viết bài?', 'Đặt câu hỏi', 'Chụp ảnh', 'Xin phép mẹ', 'Ký tên'],
    ],
  });
  R(121, {
    title: 'Mười chiếc khăn',
    text: [
      ['Every winter an old homeless woman sits in front of the library.', 'Mùa đông nào cũng có một bà cụ vô gia cư ngồi trước thư viện.'],
      ['Mai walks past her every day and gives her some bread.', 'Ngày nào Mai cũng đi ngang qua và cho bà ít bánh mì.'],
      ['"What are you doing?" asks Mai one morning. "I am making a scarf," says the old woman. "It takes a week to make one."', '"Bà đang làm gì thế ạ?" một sáng nọ Mai hỏi. "Bà làm khăn," bà cụ nói. "Mất một tuần mới xong một chiếc."'],
      ['On Saturday Mai comes back with four other volunteers and a bag full of old sweaters.', 'Thứ Bảy, Mai quay lại cùng bốn tình nguyện viên khác và một túi đầy áo len cũ.'],
      ['It takes them all afternoon to learn, but the old woman is a very patient teacher.', 'Cả nhóm mất cả buổi chiều để học, nhưng bà cụ là một cô giáo rất kiên nhẫn.'],
      ['In a month they make ten beautiful scarves, and a charity sells them at the Christmas market.', 'Trong một tháng, cả nhóm làm được mười chiếc khăn đẹp, và một tổ chức từ thiện bán chúng ở chợ Giáng sinh.'],
      ['The money is enough to pay the rent of a small, warm room for the old woman.', 'Số tiền đủ để trả tiền thuê một căn phòng nhỏ ấm áp cho bà cụ.'],
      ['"It took me ten years to find a home," she says, "and it took you one month to find me."', '"Bà mất mười năm mới tìm được một mái nhà," bà nói, "còn các cháu chỉ mất một tháng để tìm thấy bà."'],
    ],
    qs: [
      ['Mùa đông nào bà cụ cũng ngồi ở đâu?', 'Trước thư viện', 'Trong nhà ga', 'Cạnh trường học', 'Ở chợ'],
      ['Bà cụ dạy các bạn nhỏ làm gì?', 'Làm khăn', 'Nấu súp', 'Đọc sách', 'Vẽ tranh'],
      ['Số tiền bán khăn được dùng làm gì?', 'Trả tiền thuê phòng cho bà cụ', 'Mua sách', 'Mở cửa hàng', 'Đi du lịch'],
    ],
  });
  R(122, {
    title: 'Lucky ở sân bay',
    text: [
      ['Lucky is working at the airport this week. He helps the customs officers catch people who smuggle animals.', 'Tuần này Lucky làm việc ở sân bay. Nó giúp nhân viên hải quan bắt những kẻ buôn lậu động vật.'],
      ['A man with a big suitcase stops in front of him. "Good dog," he whispers, and he gives Lucky a bone.', 'Một người đàn ông xách va li to dừng lại trước mặt nó. "Chó ngoan," hắn thì thầm rồi đưa cho Lucky một khúc xương.'],
      ["He is bribing a police dog! Lucky takes the bone, but he doesn't leave.", 'Hắn đang hối lộ một chú chó cảnh sát! Lucky nhận khúc xương, nhưng nó không bỏ đi.'],
      ['"There are just clothes in my suitcase," the man tells an officer. "I folded them myself."', '"Trong va li tôi chỉ có quần áo thôi," người đàn ông nói với nhân viên. "Tôi tự tay gấp đấy."'],
      ['While he is talking, the suitcase shouts: "Help! Help!"', 'Trong lúc hắn đang nói, chiếc va li hét lên: "Cứu với! Cứu với!"'],
      ['It is full of birds that can talk! One of them gives the best testimony of the day.', 'Bên trong toàn là chim biết nói! Một con đưa ra lời khai hay nhất trong ngày.'],
      ['Now the man is in custody, and the birds are back in the forest.', 'Giờ người đàn ông bị tạm giam, còn đàn chim đã về rừng.'],
      ['And Lucky? He has eaten the evidence by himself.', 'Còn Lucky? Nó đã tự mình xơi luôn tang vật.'],
    ],
    qs: [
      ['Lucky làm gì ở sân bay?', 'Giúp bắt kẻ buôn lậu động vật', 'Chở hành lý', 'Đón khách', 'Canh cửa hàng'],
      ['Người đàn ông hối lộ Lucky bằng gì?', 'Một khúc xương', 'Tiền', 'Cái bánh', 'Quả bóng'],
      ['Trong va li có gì?', 'Chim biết nói', 'Quần áo', 'Con khỉ', 'Tiền mặt'],
    ],
  });
  R(123, {
    title: 'Hiệp ước trên khăn giấy',
    text: [
      ['Nam and his sister sleep in one bedroom, and they have an argument every day.', 'Nam và em gái ngủ chung một phòng, và ngày nào hai anh em cũng cãi nhau.'],
      ["On Monday she put red tape on the floor. \"This is the border,\" she told him. \"Don't cross it!\"", 'Thứ Hai, cô bé dán băng dính đỏ trên sàn. "Đây là biên giới," cô bé bảo cậu. "Cấm vượt qua!"'],
      ['But the door was in her territory, and the window was in his.', 'Nhưng cửa ra vào nằm trong lãnh thổ của em, còn cửa sổ nằm trong lãnh thổ của cậu.'],
      ['Nam asked her to open the border because he had to go to the bathroom. She told him to use the window!', 'Nam nhờ em mở biên giới vì cậu cần đi vệ sinh. Cô bé bảo cậu đi bằng cửa sổ!'],
      ['Their mother, the best diplomat in the family, asked them to sit at the kitchen table.', 'Mẹ, nhà ngoại giao giỏi nhất gia đình, bảo hai anh em ngồi vào bàn ăn.'],
      ['She told Nam to give his sister two chocolates a week, and she told his sister to open the door.', 'Mẹ bảo Nam mỗi tuần đưa em hai viên sô-cô-la, và bảo cô bé mở cửa cho anh.'],
      ['They wrote the treaty on a napkin, and the ceasefire started before dinner.', 'Hai anh em viết hiệp ước lên khăn giấy, và lệnh ngừng bắn bắt đầu trước bữa tối.'],
      ['That evening there was a new alliance: the two children asked their mother to buy more chocolate!', 'Tối hôm đó có một liên minh mới: hai đứa trẻ cùng xin mẹ mua thêm sô-cô-la!'],
    ],
    qs: [
      ['Em gái Nam dùng gì làm biên giới?', 'Băng dính đỏ', 'Sợi dây', 'Cái chăn', 'Mấy quyển sách'],
      ['Vì sao Nam cần mở cửa biên giới?', 'Vì cần đi vệ sinh', 'Vì đói', 'Vì muốn đi ngủ', 'Vì phải đi học'],
      ['Hiệp ước được viết ở đâu?', 'Trên khăn giấy', 'Trên tường', 'Trong quyển vở', 'Trên bảng'],
    ],
  });
  R(124, {
    title: 'Kẻ săn mồi trong bếp',
    text: [
      ['Minh loves biology, and last night he was reading a book on evolution in bed.', 'Minh mê môn sinh học, và tối qua cậu nằm trên giường đọc một quyển sách về sự tiến hóa.'],
      ['While he was reading, a noise came from the kitchen.', 'Trong lúc cậu đang đọc, có tiếng động vọng ra từ bếp.'],
      ['"It must be a predator!" he whispered. "The kitchen is its new habitat."', '"Chắc chắn là một kẻ săn mồi!" cậu thì thầm. "Nhà bếp là môi trường sống mới của nó."'],
      ['He put on his helmet and walked slowly to the door.', 'Cậu đội mũ bảo hiểm rồi chậm rãi bước tới cửa.'],
      ['Something big was standing in front of the fridge, and it was eating.', 'Có thứ gì đó to lớn đang đứng trước tủ lạnh, và nó đang ăn.'],
      ['"What species are you?" shouted Minh, and he turned on the light.', '"Ngươi thuộc loài nào?" Minh hét lên rồi bật đèn.'],
      ['It was his father, with a chicken leg in each hand.', 'Đó là bố cậu, mỗi tay một cái đùi gà.'],
      ['"Half of your genes come from me," said his father, "so you must be hungry too!"', '"Một nửa số gen của con là từ bố," bố nói, "nên chắc con cũng đói rồi!"'],
    ],
    qs: [
      ['Minh đang làm gì khi có tiếng động?', 'Đọc sách về sự tiến hóa', 'Ngủ', 'Ăn tối', 'Xem phim'],
      ['Minh đội gì trước khi ra bếp?', 'Mũ bảo hiểm', 'Khăn quàng', 'Cái nồi', 'Mũ len'],
      ['"Kẻ săn mồi" thật ra là ai?', 'Bố của Minh', 'Con mèo', 'Tên trộm', 'Lucky'],
    ],
  });
  R(125, {
    title: 'Quả trứng biến mất',
    text: [
      ["Mai's science teacher told the students to do an experiment at home.", 'Cô giáo dạy khoa học bảo các học sinh làm một thí nghiệm ở nhà, và Mai rất háo hức.'],
      ['Mai put an egg in a glass of lemon juice in order to study acid.', 'Mai bỏ một quả trứng vào cốc nước chanh để nghiên cứu axit.'],
      ["She wrote \"Don't touch!\" on the glass so that everyone would be careful.", 'Cô bé viết "Đừng chạm vào!" lên cốc để mọi người cẩn thận.'],
      ['The next morning the glass was empty. There was no solid and no liquid!', 'Sáng hôm sau, cái cốc trống không. Không còn chất rắn, cũng chẳng còn chất lỏng!'],
      ['"The acid has eaten the egg!" shouted Mai. "This is a breakthrough!"', '"Axit đã ăn mất quả trứng!" Mai hét lên. "Đây là một bước đột phá!"'],
      ['She took her notebook to school to tell her teacher everything.', 'Cô bé mang vở đến trường để kể hết cho cô giáo.'],
      ['That evening her grandfather asked, "Could you make that soup again? It was a little sour, but I slept very well!"', 'Tối hôm đó, ông hỏi: "Cháu nấu lại món súp đó được không? Hơi chua một chút, nhưng ông ngủ rất ngon!"'],
      ['Mai opened her notebook and wrote: "Grandfathers are stronger than acid."', 'Mai mở vở ra và viết: "Ông mạnh hơn cả axit."'],
    ],
    qs: [
      ['Mai bỏ gì vào cốc nước chanh?', 'Một quả trứng', 'Một cục nam châm', 'Một viên đá', 'Một đồng xu'],
      ['Sáng hôm sau cái cốc thế nào?', 'Trống không', 'Bị vỡ', 'Đầy nước', 'Có màu xanh'],
      ['Ai đã ăn quả trứng?', 'Ông của Mai', 'Cô giáo', 'Con mèo', 'Lan'],
    ],
  });
  R(126, {
    title: 'Bác sĩ Mai',
    text: [
      ['Mai wants to be a doctor, so she has bought a stethoscope to check her rabbit, Mimi.', 'Mai muốn làm bác sĩ, nên cô bé đã mua một cái ống nghe để khám cho chú thỏ Mimi.'],
      ['"If you are quiet, I will give you a carrot," she says.', '"Nếu em ngồi yên, chị sẽ cho em một củ cà rốt," cô bé nói.'],
      ["She listens to Mimi's heart. It is extremely fast!", 'Cô bé nghe tim của Mimi. Tim đập cực kỳ nhanh!'],
      ['"Your heart is running!" she shouts. "Do you have a chronic disease?"', '"Tim em đang chạy này!" cô bé hét lên. "Em bị bệnh mãn tính à?"'],
      ['Mimi sneezes, and a minute later Mai sneezes too.', 'Mimi hắt hơi, và một phút sau Mai cũng hắt hơi.'],
      ['"It is contagious! If I go to school, all my friends will sneeze!"', '"Bệnh này lây! Nếu mình đi học, các bạn sẽ hắt hơi hết!"'],
      ['Her mother looks at the floor and smiles. "There is pepper on the floor. If you clean it, both of you will recover in a minute."', 'Mẹ nhìn xuống sàn rồi mỉm cười. "Có hạt tiêu trên sàn kìa. Con mà lau đi thì cả hai sẽ khỏi trong một phút."'],
      ["Mai cleans the floor, and Mimi gets three carrots. A rabbit's heart is always fast, but it is faster when there is a carrot!", 'Mai lau sàn, còn Mimi được ba củ cà rốt. Tim thỏ lúc nào cũng đập nhanh, nhưng còn nhanh hơn khi có cà rốt!'],
    ],
    qs: [
      ['Mai mua gì để khám cho Mimi?', 'Ống nghe', 'Kim tiêm', 'Áo trắng', 'Cái giường nhỏ'],
      ['Vì sao Mai và Mimi hắt hơi?', 'Vì có hạt tiêu trên sàn', 'Vì bị cảm', 'Vì trời lạnh', 'Vì phòng nhiều hoa'],
      ['Mimi được thưởng gì?', 'Ba củ cà rốt', 'Một cái bánh', 'Viên thuốc', 'Cái chăn mới'],
    ],
  });
  R(127, {
    title: 'Chuyện ở phòng khám',
    text: [
      ['Tom has a phobia of spiders, and last Friday he was taken to a doctor by his mother.', 'Tom mắc chứng sợ nhện, và thứ Sáu tuần trước mẹ đưa cậu đến gặp bác sĩ.'],
      ['"When did your phobia start?" she asked. "When I was six," said Tom. "My sandwich was stolen by a spider!"', '"Cháu sợ nhện từ bao giờ?" bác sĩ hỏi. "Từ hồi sáu tuổi ạ," Tom nói. "Bánh mì của cháu bị một con nhện lấy trộm!"'],
      ['"Was it a big spider?" "In my perception, it was bigger than my father!"', '"Con nhện đó to không?" "Theo cảm nhận của cháu, nó còn to hơn cả bố cháu!"'],
      ['The doctor listened with empathy. While she was writing, a small black spider walked across her desk.', 'Bác sĩ lắng nghe đầy đồng cảm. Trong lúc cô đang viết, một con nhện đen nhỏ bò ngang bàn.'],
      ['Someone shouted, and a chair was thrown across the room.', 'Có người hét lên, và một cái ghế bị ném ngang phòng.'],
      ['A minute later the doctor was standing on the cabinet, and Tom was holding a glass.', 'Một phút sau, bác sĩ đang đứng trên nóc tủ, còn Tom đang cầm một cái cốc.'],
      ['The spider was caught and carried to the garden by a very proud boy.', 'Con nhện được một cậu bé đầy tự hào bắt lại và mang ra vườn.'],
      ['"You have overcome your phobia!" said the doctor. "Could you help me with mine now?"', '"Cháu đã vượt qua nỗi sợ của mình rồi!" bác sĩ nói. "Giờ cháu giúp cô vượt qua nỗi sợ của cô nhé?"'],
    ],
    qs: [
      ['Tom sợ con gì?', 'Nhện', 'Chuột', 'Chó', 'Ong'],
      ['Khi con nhện xuất hiện, bác sĩ làm gì?', 'Đứng lên nóc tủ', 'Bắt con nhện', 'Gọi mẹ của Tom', 'Ngồi viết tiếp'],
      ['Ai mang con nhện ra vườn?', 'Tom', 'Bác sĩ', 'Mẹ của Tom', 'Y tá'],
    ],
  });
  R(128, {
    title: 'Ba chiếc pizza bay',
    text: [
      ["Minh's uncle works for a company whose drones deliver pizza.", 'Chú của Minh làm cho một công ty có những chiếc máy bay không người lái chuyên giao pizza.'],
      ['On Sunday, the day when Minh had his birthday party, his uncle sent him three pizzas.', 'Chủ nhật, ngày Minh tổ chức tiệc sinh nhật, chú gửi cho cậu ba chiếc pizza.'],
      ["The drone's algorithm was new. It looked for the garden where there was the most noise.", 'Thuật toán của chiếc máy bay còn mới. Nó tìm khu vườn ồn ào nhất.'],
      ["But Minh's neighbor is a farmer whose pigs make a lot of noise at lunch.", 'Nhưng hàng xóm của Minh là một bác nông dân có đàn lợn rất ồn ào vào giờ ăn trưa.'],
      ['At noon the children were waiting at the table when they saw the drone above the farm.', 'Đến trưa, lũ trẻ đang ngồi chờ bên bàn thì thấy chiếc máy bay ở phía trên nông trại.'],
      ["\"No! That isn't my party!\" shouted Minh, but the three pizzas were already in the barn.", '"Không! Đó đâu phải tiệc của mình!" Minh hét lên, nhưng ba chiếc pizza đã nằm trong chuồng lợn.'],
      ['The farmer laughed and brought them ten sandwiches and a big bowl of strawberries.', 'Bác nông dân bật cười rồi mang cho lũ trẻ mười chiếc bánh mì và một bát dâu tây to.'],
      ['"It is the best birthday I have ever had," said Minh, "and the best one those pigs have ever had!"', '"Đây là sinh nhật vui nhất của cháu," Minh nói, "và cũng là sinh nhật vui nhất của mấy chú lợn!"'],
    ],
    qs: [
      ['Công ty của chú Minh dùng gì để giao pizza?', 'Máy bay không người lái', 'Xe máy', 'Rô-bốt', 'Ngựa'],
      ['Thuật toán tìm khu vườn như thế nào?', 'Ồn ào nhất', 'Nhiều hoa nhất', 'Rộng nhất', 'Gần nhất'],
      ['Ai đã ăn ba chiếc pizza?', 'Đàn lợn', 'Các bạn của Minh', 'Bác nông dân', 'Chú của Minh'],
    ],
  });
  R(129, {
    title: 'Lâu đài cho Lucky',
    text: [
      ["Nam wants to be an architect, and his first client is Lucky, Tom's dog.", 'Nam muốn làm kiến trúc sư, và khách hàng đầu tiên của cậu là Lucky, chú chó của Tom.'],
      ['The blueprint has four columns, a dome, a courtyard and a very small chandelier.', 'Bản thiết kế có bốn cây cột, một mái vòm, một sân trong và một chiếc đèn chùm rất nhỏ.'],
      ['Although the boys have just two hammers and some old wood, they work all weekend.', 'Mặc dù chỉ có hai cái búa và ít gỗ cũ, hai cậu bé làm việc suốt cuối tuần.'],
      ["Tom stands on the scaffolding, which is his mother's kitchen table.", 'Tom đứng trên giàn giáo, cũng chính là cái bàn bếp của mẹ.'],
      ['On Sunday evening the castle is finished, and there is a mosaic of bones above the door.', 'Tối Chủ nhật, lâu đài hoàn thành, và phía trên cửa có một bức tranh khảm hình những khúc xương.'],
      ['"This is your new home!" says Nam, but Lucky looks at it and yawns.', '"Đây là nhà mới của em!" Nam nói, nhưng Lucky nhìn nó rồi ngáp.'],
      ['Although the castle has a dome and a chandelier, Lucky sleeps under the scaffolding.', 'Mặc dù lâu đài có mái vòm và đèn chùm, Lucky lại ngủ dưới giàn giáo.'],
      ['"Clients!" says Nam, and he shrugs. "They never read the blueprint."', '"Khách hàng là thế đấy!" Nam nhún vai nói. "Họ chẳng bao giờ đọc bản thiết kế."'],
    ],
    qs: [
      ['Khách hàng đầu tiên của Nam là ai?', 'Lucky', 'Mẹ của Tom', 'Mai', 'Cô giáo'],
      ['Giàn giáo của Tom thật ra là gì?', 'Cái bàn bếp của mẹ', 'Cái thang', 'Cái ghế', 'Cái giường'],
      ['Cuối cùng Lucky ngủ ở đâu?', 'Dưới giàn giáo', 'Trong lâu đài', 'Trên mái vòm', 'Ngoài cổng'],
    ],
  });
  R(130, {
    title: 'Tác giả bí mật',
    text: [
      ['Lan has written many poems, but she had never written a novel until last month.', 'Lan đã viết nhiều bài thơ, nhưng mãi đến tháng trước cô bé mới viết tiểu thuyết.'],
      ['The genre was comedy, and the protagonist was a turtle who wanted to be a pilot.', 'Thể loại là hài, và nhân vật chính là một chú rùa muốn làm phi công.'],
      ['Every night she wrote one page and left the manuscript on the kitchen table.', 'Tối nào cô bé cũng viết một trang rồi để bản thảo trên bàn bếp.'],
      ['But every morning there was another page after hers, and the plot was getting better and better!', 'Nhưng sáng nào cũng có thêm một trang nữa sau trang của cô bé, và cốt truyện ngày một hay hơn!'],
      ["\"Have you read my manuscript?\" she asked her father. \"No,\" he said, \"I haven't read a novel for ten years!\"", '"Bố đọc bản thảo của con à?" cô bé hỏi bố. "Không," bố nói, "mười năm nay bố có đọc quyển tiểu thuyết nào đâu!"'],
      ['One night she waited behind the curtain, and at midnight someone came into the kitchen.', 'Một đêm nọ, cô bé nấp chờ sau tấm rèm, và đến nửa đêm có người bước vào bếp.'],
      ['It was her grandmother, with a pen and a cup of tea!', 'Đó là bà, với một cây bút và một tách trà!'],
      ['"I have always wanted to be an author," smiled the old woman, "but I have never had such a good protagonist."', '"Bà lúc nào cũng muốn làm nhà văn," bà mỉm cười, "nhưng chưa bao giờ bà có một nhân vật chính hay đến thế."'],
    ],
    qs: [
      ['Nhân vật chính trong truyện của Lan là ai?', 'Một chú rùa muốn làm phi công', 'Một con mèo biết bay', 'Một vị vua', 'Một cô ca sĩ'],
      ['Lan để bản thảo ở đâu?', 'Trên bàn bếp', 'Dưới gối', 'Trong cặp', 'Trên giá sách'],
      ['Ai đã viết thêm vào bản thảo?', 'Bà của Lan', 'Bố của Lan', 'Nam', 'Cô giáo'],
    ],
  });
  R(131, {
    title: 'Cổ vật dưới gốc cây',
    text: [
      ['On Saturday Nam found an old bowl under a tree, and there was an inscription on it.', 'Thứ Bảy, Nam tìm thấy một cái bát cũ dưới gốc cây, trên đó có một dòng chữ khắc.'],
      ['He told Minh that it was an ancient artifact.', 'Cậu bảo Minh rằng đó là một cổ vật.'],
      ['Minh said that the inscription must be a hieroglyph, and Mai said that they would all be famous.', 'Minh nói dòng chữ đó chắc hẳn là chữ tượng hình, còn Mai nói cả nhóm sẽ nổi tiếng.'],
      ['They started an excavation with three spoons, and after two hours they had found a bone and a sock.', 'Cả nhóm bắt đầu cuộc khai quật bằng ba cái thìa, và hai tiếng sau họ tìm thấy một khúc xương và một chiếc tất.'],
      ['"The bone must be a fossil," whispered Nam, "and the sock is a relic of a lost dynasty!"', '"Khúc xương chắc hẳn là hóa thạch," Nam thì thầm, "còn chiếc tất là di vật của một triều đại đã mất!"'],
      ['While they were cleaning the bowl, Tom arrived with Lucky.', 'Trong lúc cả nhóm đang lau cái bát, Tom dẫn Lucky đến.'],
      ["Tom read the inscription and laughed. He told them that it was his dog's name.", 'Tom đọc dòng chữ rồi bật cười. Cậu bảo các bạn rằng đó là tên con chó của cậu.'],
      ['Lucky said nothing, but he took his sock and his fossil and ran home.', 'Lucky chẳng nói gì, nhưng nó ngoạm chiếc tất và khúc hóa thạch của mình rồi chạy về nhà.'],
    ],
    qs: [
      ['Nam tìm thấy gì dưới gốc cây?', 'Một cái bát có khắc chữ', 'Một bức tượng', 'Một xác ướp', 'Một chiếc nhẫn'],
      ['Cả nhóm dùng gì để khai quật?', 'Ba cái thìa', 'Cái xẻng', 'Đôi tay', 'Cái búa'],
      ['Dòng chữ trên cái bát thật ra là gì?', 'Tên của Lucky', 'Tên một vị vua', 'Tên của Nam', 'Chữ tượng hình'],
    ],
  });
  R(132, {
    title: 'Con mèo của ngôi đền',
    text: [
      ['There is a small temple on a hill, and its only residents are an old monk and a black cat.', 'Trên đồi có một ngôi đền nhỏ, và chỉ có một nhà sư già cùng một chú mèo đen ở đó.'],
      ['Every morning the monk drinks tea in the courtyard. It is his ritual.', 'Sáng nào nhà sư cũng uống trà ở sân trong. Đó là nghi lễ của ông.'],
      ["One day a tourist stopped at the gate. \"You aren't keeping a black cat in a sacred temple, are you?\" he asked.", 'Một hôm, một du khách dừng lại ở cổng. "Ông không nuôi mèo đen trong ngôi đền thiêng liêng đấy chứ?" anh ta hỏi.'],
      ["\"That is just a superstition, isn't it?\" smiled the monk, and he gave him some tea.", '"Chỉ là mê tín thôi, phải không?" nhà sư mỉm cười rồi mời anh ta chén trà.'],
      ["That night there was a big storm, and the tourist couldn't find the trail.", 'Đêm đó có bão lớn, và người du khách không tìm được đường mòn.'],
      ['He was cold and scared when he saw two small green lights in front of him.', 'Anh ta đang vừa lạnh vừa sợ thì nhìn thấy hai đốm sáng nhỏ màu xanh trước mặt.'],
      ['They were the eyes of the black cat! He followed them back to the temple.', 'Đó là đôi mắt của chú mèo đen! Anh ta đi theo chúng về lại ngôi đền.'],
      ["\"This cat is sacred, isn't it?\" he asked. \"No,\" said the monk, \"it is just hungry. You have a fish in your bag, don't you?\"", '"Con mèo này linh thiêng, phải không ạ?" anh ta hỏi. "Không," nhà sư nói, "nó chỉ đói thôi. Trong túi anh có cá, đúng không?"'],
    ],
    qs: [
      ['Sáng nào nhà sư cũng làm gì?', 'Uống trà ở sân trong', 'Leo núi', 'Bán vé', 'Quét đường'],
      ['Người du khách nhìn thấy gì trong cơn bão?', 'Hai đốm sáng màu xanh', 'Một chiếc xe', 'Một ngọn nến', 'Một ngôi làng'],
      ['Theo nhà sư, vì sao chú mèo đi tìm người du khách?', 'Vì trong túi anh ta có cá', 'Vì nó linh thiêng', 'Vì nó sợ bão', 'Vì nó bị lạc'],
    ],
  });
  R(133, {
    title: 'Đêm ở ngọn hải đăng',
    text: [
      ["Lan's uncle works in a lighthouse on a small island, and this summer Lan is his guest.", 'Chú của Lan làm việc ở một ngọn hải đăng trên hòn đảo nhỏ, và hè này Lan là khách của chú.'],
      ['One night the light bulb broke while a big storm was coming.', 'Một đêm nọ, bóng đèn bị hỏng đúng lúc một cơn bão lớn đang kéo đến.'],
      ['"There might be a ship near the coral reef!" said her uncle. "It could be the next shipwreck!"', '"Có thể có một con tàu gần rạn san hô!" chú nói. "Nó có thể là xác tàu đắm tiếp theo mất!"'],
      ['Lan took every candle, lamp and phone on the island and put them in front of a big mirror.', 'Lan gom hết nến, đèn và điện thoại trên đảo rồi đặt trước một tấm gương lớn.'],
      ["The light wasn't strong, but it was enough. An hour later a small boat arrived at the harbor.", 'Ánh sáng không mạnh, nhưng thế là đủ. Một tiếng sau, một chiếc thuyền nhỏ cập bến cảng.'],
      ['The current had carried it for three hours, and its engine was broken.', 'Dòng chảy đã cuốn nó đi suốt ba tiếng, và động cơ thì hỏng.'],
      ['A wet man climbed out and smiled. "Sorry I am late," he said. "I am the electrician. I have your new light bulb!"', 'Một người đàn ông ướt sũng trèo ra và mỉm cười. "Xin lỗi tôi đến muộn," anh nói. "Tôi là thợ điện đây. Tôi mang bóng đèn mới cho mọi người!"'],
      ['That night the lighthouse had a new light, and the electrician had a hot bowl of seaweed soup.', 'Đêm đó, ngọn hải đăng có ánh đèn mới, còn anh thợ điện có một bát canh rong biển nóng hổi.'],
    ],
    qs: [
      ['Chú của Lan làm việc ở đâu?', 'Ngọn hải đăng', 'Bến cảng', 'Tàu ngầm', 'Nhà hàng'],
      ['Lan dùng gì để tạo ánh sáng?', 'Nến, đèn, điện thoại và gương', 'Một đống củi', 'Pháo hoa', 'Đèn xe ô tô'],
      ['Người trên thuyền là ai?', 'Thợ điện mang bóng đèn mới', 'Một tên trộm', 'Bố của Lan', 'Một nhà thám hiểm'],
    ],
  });
  R(134, {
    title: 'Viên pha lê biết tan',
    text: [
      ['Minh is interested in minerals, and his pockets are always full of stones.', 'Minh mê khoáng chất, và túi quần cậu lúc nào cũng đầy đá.'],
      ['Last month his school visited a canyon that is famous for its crystals.', 'Tháng trước, trường cậu đi thăm một hẻm núi nổi tiếng về pha lê.'],
      ['In the sediment near the river, Minh found a beautiful green one.', 'Trong lớp trầm tích gần con sông, Minh tìm thấy một viên màu xanh tuyệt đẹp.'],
      ['"It is different from all my other stones," he told his friends. "It must come from an ancient eruption!"', '"Nó khác hẳn mọi viên đá khác của mình," cậu kể với các bạn. "Chắc chắn nó sinh ra từ một vụ phun trào thời cổ đại!"'],
      ['He was so proud of it that he slept with the crystal under his pillow.', 'Cậu tự hào về nó đến mức để viên pha lê dưới gối khi ngủ.'],
      ['On Sunday he washed it in warm water, and it got smaller and smaller. "Erosion!" he shouted.', 'Chủ nhật, cậu rửa nó trong nước ấm, và nó cứ nhỏ dần, nhỏ dần. "Xói mòn!" cậu hét lên.'],
      ['"No," laughed his mother, "it is my soap! I lost it when we were camping near that canyon!"', '"Không phải," mẹ bật cười, "đó là xà phòng của mẹ! Mẹ đánh rơi nó hồi nhà mình cắm trại gần hẻm núi đó!"'],
      ['Minh opened his notebook and wrote: "Soap crystal. Good for dirty hands."', 'Minh mở sổ ra và ghi: "Pha lê xà phòng. Rất tốt cho tay bẩn."'],
    ],
    qs: [
      ['Minh tìm thấy "viên pha lê" ở đâu?', 'Trong hẻm núi', 'Trên bãi biển', 'Trong vườn', 'Ở cửa hàng'],
      ['Minh để viên pha lê ở đâu khi ngủ?', 'Dưới gối', 'Trên bàn', 'Trong tủ lạnh', 'Trong cặp'],
      ['"Viên pha lê" thật ra là gì?', 'Cục xà phòng của mẹ', 'Viên kẹo', 'Mảnh chai', 'Viên đá quý'],
    ],
  });
  R(135, {
    title: 'Bí quyết của vườn táo',
    text: [
      ["Nam's grandfather has an orchard, and his apples are the sweetest in the village.", 'Ông của Nam có một vườn cây ăn quả, và táo của ông ngọt nhất làng.'],
      ["He doesn't use any pesticide, and he never buys fertilizer.", 'Ông không dùng chút thuốc trừ sâu nào, và cũng chẳng bao giờ mua phân bón.'],
      ['"If the soil is fertile, the trees are happy," he says. "And if the trees are happy, the apples are sweet."', '"Đất màu mỡ thì cây vui," ông nói. "Mà cây vui thì táo ngọt."'],
      ['"But how do you make them happy?" asks Nam. "I talk to them every morning," whispers his grandfather.', '"Nhưng làm sao để cây vui ạ?" Nam hỏi. "Sáng nào ông cũng trò chuyện với chúng," ông thì thầm.'],
      ['The next day Nam gets up early and tells the trees everything: his exams, his football team and his mistakes in math.', 'Hôm sau, Nam dậy sớm và kể cho cây nghe mọi thứ: các bài thi, đội bóng và những lỗi sai môn toán của cậu.'],
      ['An hour later there are ten apples on the grass. "Are they bored?" asks Nam.', 'Một tiếng sau, có mười quả táo rụng trên cỏ. "Chúng chán ạ?" Nam hỏi.'],
      ['"No," laughs his grandfather. "If an apple is ripe, it comes off the tree."', '"Không," ông cười. "Táo chín thì nó rụng khỏi cây thôi."'],
      ['"If I talk, the apples get ripe," Nam tells everyone at school. "I am an organic fertilizer!"', '"Cứ mình nói chuyện là táo chín," Nam khoe với cả trường. "Mình là phân bón hữu cơ đấy!"'],
    ],
    qs: [
      ['Ông của Nam không dùng gì trong vườn?', 'Thuốc trừ sâu', 'Nước', 'Cái thang', 'Đôi găng'],
      ['Theo ông, làm thế nào để cây vui?', 'Trò chuyện với cây mỗi sáng', 'Mở nhạc', 'Tưới sữa', 'Treo đèn'],
      ['Vì sao táo rụng?', 'Vì đã chín', 'Vì chán', 'Vì gió to', 'Vì Nam rung cây'],
    ],
  });
  R(136, {
    title: 'Bốn người bạn leo núi',
    text: [
      ['Each of the four friends has a very different personality.', 'Mỗi người trong bốn người bạn có một tính cách rất khác nhau.'],
      ['Lan is ambitious, Nam is optimistic, Mai is cautious, and Minh is extremely meticulous.', 'Lan tham vọng, Nam lạc quan, Mai thận trọng, còn Minh thì cực kỳ tỉ mỉ.'],
      ['On Sunday they climbed a mountain. "We will reach the summit within an hour!" said Lan.', 'Chủ nhật, cả nhóm đi leo núi. "Trong vòng một tiếng chúng ta sẽ lên tới đỉnh!" Lan nói.'],
      ["\"The sky is blue. We don't need any coats,\" said Nam. Behind him, a number of black clouds were waiting.", '"Trời xanh thế kia. Chúng ta không cần áo khoác đâu," Nam nói. Phía sau cậu, mấy đám mây đen đang chờ sẵn.'],
      ['Mai had brought a rope, a tent and ten sandwiches. Minh had written a schedule for every minute.', 'Mai mang theo dây thừng, lều và mười chiếc bánh mì. Minh đã viết lịch trình cho từng phút một.'],
      ["Ten minutes later it was raining, and everyone was sitting in Mai's tent.", 'Mười phút sau trời mưa, và cả nhóm phải ngồi trong lều của Mai.'],
      ["\"Ten o'clock: get wet,\" Minh read from his schedule. \"I knew that Nam would forget the coats.\"", '"Mười giờ: bị ướt," Minh đọc lịch trình. "Mình biết trước là Nam sẽ quên áo khoác mà."'],
      ['None of them reached the summit, but all of them laughed until evening.', 'Không ai lên tới đỉnh, nhưng cả nhóm cười đùa đến tận chiều tối.'],
    ],
    qs: [
      ['Ai là người thận trọng?', 'Mai', 'Lan', 'Nam', 'Minh'],
      ['Vì sao cả nhóm ngồi trong lều?', 'Vì trời mưa', 'Vì mệt', 'Vì trời tối', 'Vì lạc đường'],
      ['Trong lịch trình, Minh viết gì cho lúc mười giờ?', 'Bị ướt', 'Ăn trưa', 'Lên tới đỉnh', 'Về nhà'],
    ],
  });
  R(137, {
    title: 'Chiếc bánh lúc nửa đêm',
    text: [
      ["Mai's father is on a diet. His doctor insisted that he stop eating cake.", 'Bố của Mai đang ăn kiêng. Bác sĩ nhất quyết yêu cầu bố ngừng ăn bánh ngọt.'],
      ["At midnight he tiptoed to the kitchen. He didn't want to wake up his family.", 'Nửa đêm, bố nhón chân vào bếp. Bố không muốn đánh thức cả nhà.'],
      ['Mimi, who was wandering through the kitchen, leaped across the floor.', 'Mimi, đang đi lang thang trong bếp, nhảy vọt ngang sàn nhà.'],
      ['He stumbled on a carrot, and the cake glided through the air like a bird.', 'Bố vấp phải một củ cà rốt, và chiếc bánh lướt đi trong không khí như một chú chim.'],
      ['When the light turned on, the cake was on his head, and Mai and her mother were looking at him.', 'Khi đèn bật sáng, chiếc bánh đang nằm trên đầu bố, còn Mai và mẹ thì đang nhìn bố.'],
      ['"I suggest that you take a shower," said her mother.', '"Em đề nghị anh đi tắm đi," mẹ Mai nói.'],
      ['"And I recommend that he crawl to the bathroom," laughed Mai. "There is chocolate on his shoes!"', '"Còn con khuyên bố nên bò vào phòng tắm," Mai cười. "Giày bố dính đầy sô-cô-la kìa!"'],
      ['The next morning he limped into the kitchen and ate a carrot. Mimi was very angry.', 'Sáng hôm sau, bố đi khập khiễng vào bếp và ăn một củ cà rốt. Mimi giận lắm.'],
    ],
    qs: [
      ['Vì sao bố của Mai đi nhón chân?', 'Vì không muốn cả nhà thức giấc', 'Vì bị đau chân', 'Vì sàn nhà ướt', 'Vì sợ chuột'],
      ['Bố vấp phải cái gì?', 'Một củ cà rốt', 'Cái ghế', 'Đôi giày', 'Con mèo'],
      ['Sáng hôm sau, vì sao Mimi giận?', 'Vì bố ăn mất cà rốt', 'Vì bị tắm', 'Vì hết bánh', 'Vì bị đánh thức'],
    ],
  });
  R(138, {
    title: 'Con nhện trong thư viện',
    text: [
      ['It was a quiet afternoon at the library, and Lan was doing her biology assignment.', 'Đó là một buổi chiều yên tĩnh ở thư viện, và Lan đang làm bài tập sinh học.'],
      ['Behind a shelf, Nam and Minh were gossiping and giggling.', 'Sau một giá sách, Nam và Minh đang buôn chuyện và cười khúc khích.'],
      ["An old man with a newspaper stared at them, but they didn't stop.", 'Một ông cụ cầm tờ báo nhìn chằm chằm hai cậu, nhưng hai cậu không dừng lại.'],
      ['"You should scold them," mumbled Lan. The old man just shrugged.', '"Ông nên la mắng họ đi ạ," Lan lầm bầm. Ông cụ chỉ nhún vai.'],
      ["A minute later Nam had a glimpse of a big black spider on Minh's shoulder.", 'Một phút sau, Nam thoáng thấy một con nhện đen to trên vai Minh.'],
      ['Nam stuttered, Minh screamed, and everyone in the library stared at them.', 'Nam nói lắp bắp, Minh thì hét toáng lên, và cả thư viện nhìn chằm chằm vào hai cậu.'],
      ['The old man walked slowly to Minh and picked up the spider. It was plastic.', 'Ông cụ chậm rãi bước tới chỗ Minh và nhặt con nhện lên. Nó bằng nhựa.'],
      ['"It is mine," he said with a smile. "It is the best treatment for noise."', '"Của ông đấy," ông mỉm cười nói. "Đó là cách trị ồn ào hay nhất."'],
    ],
    qs: [
      ['Nam và Minh đang làm gì sau giá sách?', 'Buôn chuyện và cười khúc khích', 'Đọc sách', 'Ngủ', 'Làm bài tập'],
      ['Con nhện trên vai Minh làm bằng gì?', 'Nhựa', 'Giấy', 'Gỗ', 'Vải'],
      ['Con nhện là của ai?', 'Ông cụ', 'Lan', 'Nam', 'Cô giáo'],
    ],
  });
  R(139, {
    title: 'Con tàu trong chai',
    text: [
      ["For years a tiny ship has been kept on the desk of Lan's grandfather.", 'Nhiều năm nay, một con tàu bé xíu được đặt trên bàn của ông Lan.'],
      ['It is in a transparent bottle with a very narrow neck.', 'Nó nằm trong một cái chai trong suốt có cổ rất hẹp.'],
      ["\"How was the ship put into the bottle?\" asks Lan. \"It can't be done!\"", '"Làm sao người ta cho được con tàu vào chai ạ?" Lan hỏi. "Không thể nào làm được!"'],
      ['"That question has been asked by everyone in this family," he smiles.', '"Cả nhà này ai cũng từng hỏi câu đó," ông mỉm cười.'],
      ['Lan looks at the bottle for an hour. The glass is smooth, and it has never been cut.', 'Lan ngắm cái chai suốt một tiếng. Lớp thủy tinh nhẵn mịn, chưa từng bị cắt.'],
      ['"Was the ship put into the bottle when it was a baby?" asks her little brother.', '"Có phải con tàu được cho vào chai lúc nó còn là em bé không ạ?" em trai Lan hỏi.'],
      ['Her grandfather laughs until he cries. "That is the best answer that has ever been given!"', 'Ông cười đến chảy nước mắt. "Đó là câu trả lời hay nhất từ trước đến giờ!"'],
      ['That evening he takes an empty bottle, sharp scissors and some wood from the drawer. "Tonight," he whispers, "you will both be told everything."', 'Tối hôm đó, ông lấy từ ngăn kéo một cái chai rỗng, chiếc kéo sắc và ít gỗ. "Tối nay," ông thì thầm, "hai cháu sẽ được biết tất cả."'],
    ],
    qs: [
      ['Con tàu nằm ở đâu?', 'Trong một cái chai trong suốt', 'Trong ngăn kéo', 'Trên mái nhà', 'Ngoài bến cảng'],
      ['Theo em trai Lan, con tàu được cho vào chai lúc nào?', 'Lúc nó còn là em bé', 'Lúc nửa đêm', 'Lúc trời mưa', 'Lúc chai bị vỡ'],
      ['Buổi tối ông lấy ra những gì?', 'Chai rỗng, kéo sắc và gỗ', 'Một con tàu khác', 'Kính hiển vi', 'Cái búa'],
    ],
  });
  R(140, {
    title: 'Con tin trong nhà bếp',
    text: [
      ["During lunch the siren started at Lan's school, and the teachers evacuated every classroom within four minutes.", 'Trong giờ ăn trưa, còi báo động ở trường Lan vang lên, và các thầy cô sơ tán hết các lớp học trong vòng bốn phút.'],
      ['"Was there an explosion?" asked Mai. "Has the roof collapsed?" asked Tom.', '"Có vụ nổ à?" Mai hỏi. "Mái nhà sập rồi à?" Tom hỏi.'],
      ['They waited in the garden until the firefighters arrived.', 'Mọi người chờ ngoài vườn cho đến khi lính cứu hỏa tới.'],
      ['"All the students are safe," said the principal, "but the cook is still in the kitchen! He is a hostage!"', '"Tất cả học sinh đều an toàn," thầy hiệu trưởng nói, "nhưng bác đầu bếp vẫn còn trong bếp! Bác ấy là con tin!"'],
      ['The firefighters opened the door. There was a lot of smoke, and a man was standing on a table.', 'Lính cứu hỏa mở cửa. Khói mù mịt, và một người đàn ông đang đứng trên bàn.'],
      ["\"Don't come in!\" he shouted. \"It is under the oven!\"", '"Đừng vào!" bác hét lên. "Nó ở dưới lò nướng!"'],
      ['It was a tiny mouse. The cook had been too scared to leave, and his fish had burned.', 'Đó là một con chuột bé xíu. Bác đầu bếp sợ quá không dám ra, và món cá của bác đã cháy khét.'],
      ["By two o'clock everything was fine again. The only casualty was the fish.", 'Đến hai giờ, mọi thứ lại ổn cả. "Thương vong" duy nhất là món cá.'],
    ],
    qs: [
      ['Chuyện xảy ra lúc nào?', 'Trong giờ ăn trưa', 'Buổi sáng sớm', 'Nửa đêm', 'Giờ tan học'],
      ['Bác đầu bếp sợ cái gì?', 'Một con chuột', 'Khói', 'Con nhện', 'Vụ nổ'],
      ['"Thương vong" duy nhất là gì?', 'Món cá', 'Con chuột', 'Cái bàn', 'Cái lò nướng'],
    ],
  });
  R(141, {
    title: 'Luận văn về bánh mì',
    text: [
      ['For the school exhibition, Nam is writing the first thesis of his life.', 'Để tham gia triển lãm của trường, Nam đang viết bản luận văn đầu tiên trong đời.'],
      ['His hypothesis is that homework makes students hungry.', 'Giả thuyết của cậu là bài tập về nhà làm học sinh đói bụng.'],
      ['His methodology is careful: he does one exercise, eats one sandwich and writes everything in a notebook.', 'Phương pháp luận của cậu rất cẩn thận: làm một bài tập, ăn một cái bánh mì rồi ghi hết vào sổ.'],
      ['After six sandwiches he has a lot of empirical evidence and a very full stomach.', 'Sau sáu cái bánh mì, cậu có rất nhiều bằng chứng thực nghiệm và một cái bụng căng tròn.'],
      ['His teacher scrutinizes every page. "There is a correlation," she says. "But are you hungry because of the homework, or because you are Nam?"', 'Cô giáo xem xét kỹ lưỡng từng trang. "Có sự tương quan đấy," cô nói. "Nhưng em đói vì bài tập, hay vì em là Nam?"'],
      ['Everyone laughs, and Minh wants to do the experiment again.', 'Cả lớp cười ồ, còn Minh thì muốn làm lại thí nghiệm.'],
      ["Nam isn't the winner, but his new paradigm has changed the school: there are sandwiches in the library every Friday.", 'Nam không đoạt giải, nhưng mô hình tư duy mới của cậu đã thay đổi cả trường: thứ Sáu nào trong thư viện cũng có bánh mì.'],
      ['The last page of his thesis has just one citation: "My mother, in the kitchen."', 'Trang cuối luận văn của cậu chỉ có đúng một trích dẫn: "Mẹ em, trong bếp."'],
    ],
    qs: [
      ['Giả thuyết của Nam là gì?', 'Bài tập về nhà làm học sinh đói bụng', 'Bánh mì giúp nhớ lâu', 'Ngủ nhiều thì học giỏi', 'Trẻ em ghét toán'],
      ['Phương pháp của Nam là gì?', 'Làm một bài tập rồi ăn một cái bánh mì', 'Hỏi các bạn', 'Đọc mười quyển sách', 'Ngủ trong thư viện'],
      ['Nhờ nghiên cứu của Nam, trường có gì mới?', 'Bánh mì trong thư viện mỗi thứ Sáu', 'Thêm bài tập', 'Phòng thí nghiệm mới', 'Một ngày nghỉ'],
    ],
  });
  R(142, {
    title: 'Lô-gic của chiếc bánh',
    text: [
      ['Minh has been reading a book on logic for a week, and now he has a question for everything.', 'Suốt một tuần nay Minh đọc một quyển sách về lô-gic, và giờ việc gì cậu cũng đặt câu hỏi.'],
      ['"Why do I have to wash the plates?" he asks. "They will be dirty again tomorrow. It is a paradox!"', '"Sao cháu phải rửa bát ạ?" cậu hỏi. "Mai chúng lại bẩn thôi. Đó là một nghịch lý!"'],
      ['"And why should I get up early? Is it a question of morality?"', '"Còn sao cháu phải dậy sớm? Đó có phải là vấn đề đạo đức không ạ?"'],
      ['His mother has been listening with skepticism, but his grandmother smiles.', 'Mẹ nãy giờ nghe với vẻ hoài nghi, còn bà thì mỉm cười.'],
      ['"Your logic is very strong," says his grandmother. "So I have a dilemma. I have baked an apple cake."', '"Lô-gic của cháu vững lắm," bà nói. "Thế thì bà khó xử quá. Bà vừa nướng một chiếc bánh táo."'],
      ["\"If you eat it today, there won't be any tomorrow. So why should you eat it?\"", '"Hôm nay cháu ăn thì mai sẽ chẳng còn. Vậy cháu ăn làm gì?"'],
      ['Minh looks at the cake, at the plates and at his grandmother.', 'Minh nhìn chiếc bánh, nhìn chồng bát, rồi nhìn bà.'],
      ['"I have found enlightenment," he says, and he washes every plate.', '"Cháu được khai sáng rồi ạ," cậu nói, rồi rửa sạch từng cái bát.'],
    ],
    qs: [
      ['Minh đang đọc sách về gì?', 'Lô-gic', 'Nấu ăn', 'Lịch sử', 'Bóng đá'],
      ['Bà đã nướng gì?', 'Bánh táo', 'Bánh mì', 'Gà', 'Khoai tây'],
      ['Cuối cùng Minh làm gì?', 'Rửa sạch bát', 'Đi ngủ', 'Bỏ chạy', 'Viết sách'],
    ],
  });
  R(143, {
    title: 'Tập đoàn nước chanh',
    text: [
      ['This summer is extremely hot, and Lan and Nam are selling lemon juice in front of the park.', 'Hè này nóng kinh khủng, và Lan với Nam bán nước chanh trước công viên.'],
      ['On Monday they have a monopoly, and every child in the street is their customer.', 'Thứ Hai, hai bạn giữ thế độc quyền, và đứa trẻ nào trên phố cũng là khách của họ.'],
      ['"As long as it is hot, we will have a surplus!" laughs Nam.', '"Miễn là trời còn nóng, chúng ta sẽ có thặng dư!" Nam cười.'],
      ['On Tuesday Minh and Tom open another table, and their juice is cheaper.', 'Thứ Ba, Minh và Tom mở thêm một bàn khác, và nước của hai cậu rẻ hơn.'],
      ['"Unless we do something, we will be insolvent by Friday!" says Lan.', '"Nếu mình không làm gì thì đến thứ Sáu là mất khả năng thanh toán!" Lan nói.'],
      ['She puts a tariff on ice, because the only fridge near the park is in her kitchen.', 'Cô bé đánh thuế quan lên nước đá, vì chiếc tủ lạnh duy nhất gần công viên nằm trong bếp nhà cô.'],
      ['On Wednesday it rains. There are no customers, just four wet friends and a surplus of lemons.', 'Thứ Tư trời mưa. Chẳng có khách nào, chỉ có bốn người bạn ướt sũng và một đống chanh dư.'],
      ['So they start a conglomerate: two of them make tea, two of them bake a cake, and they eat everything themselves.', 'Thế là họ lập một tập đoàn đa ngành: hai bạn pha trà, hai bạn nướng bánh, và cả nhóm tự ăn hết sạch.'],
    ],
    qs: [
      ['Lan và Nam bán gì?', 'Nước chanh', 'Kem', 'Bánh mì', 'Trà'],
      ['Vì sao Lan đánh thuế được lên nước đá?', 'Vì tủ lạnh nằm trong bếp nhà cô', 'Vì cô là cảnh sát', 'Vì đá rất đắt', 'Vì Minh đồng ý'],
      ['Thứ Tư chuyện gì xảy ra?', 'Trời mưa và không có khách', 'Minh đóng cửa hàng', 'Tủ lạnh hỏng', 'Lan hết chanh'],
    ],
  });
  R(144, {
    title: 'Cuộc đảo chính trước giờ ăn tối',
    text: [
      ["In Nam's family, his father always decides which channel they watch.", 'Trong nhà Nam, bố luôn là người quyết định cả nhà xem kênh nào.'],
      ['"This is an autocracy!" says his little sister. "If there were an election, you would lose!"', '"Đây là chế độ chuyên quyền!" em gái cậu nói. "Nếu có bầu cử, bố sẽ thua cho xem!"'],
      ['The two children and their grandmother start a coalition. Their ideology is this: cartoons before dinner!', 'Hai đứa trẻ và bà lập một liên minh. Hệ tư tưởng của họ là: phim hoạt hình trước bữa tối!'],
      ['Nam is the lobbyist: he brings his mother a cup of tea and asks for her vote.', 'Nam là người vận động hành lang: cậu mang cho mẹ tách trà và xin lá phiếu của mẹ.'],
      ['On Saturday there is a referendum in the kitchen. Four people vote for cartoons, and one man votes for football.', 'Thứ Bảy, một cuộc trưng cầu dân ý diễn ra trong bếp. Bốn người bỏ phiếu cho phim hoạt hình, một người bỏ phiếu cho bóng đá.'],
      ['His father stands up. "If you impeached me," he says sadly, "who would cook dinner?"', 'Bố đứng dậy. "Nếu mọi người luận tội bố," bố buồn bã nói, "thì ai sẽ nấu bữa tối?"'],
      ['Everyone is very quiet. It is the best rhetoric of the year.', 'Cả nhà im phăng phắc. Đó là màn hùng biện hay nhất năm.'],
      ['That evening they watch football, and they all eat his delicious noodles.', 'Tối hôm đó, cả nhà xem bóng đá và cùng ăn món mì ngon tuyệt của bố.'],
    ],
    qs: [
      ['Ai luôn quyết định xem kênh nào?', 'Bố của Nam', 'Mẹ của Nam', 'Bà', 'Em gái của Nam'],
      ['Liên minh muốn xem gì?', 'Phim hoạt hình', 'Bóng đá', 'Tin tức', 'Ca nhạc'],
      ['Vì sao cuối cùng cả nhà xem bóng đá?', 'Vì bố là người nấu bữa tối', 'Vì ti vi hỏng', 'Vì bà đổi ý', 'Vì hết phim hoạt hình'],
    ],
  });
  R(145, {
    title: 'Phiên tòa trong bếp',
    text: [
      ["The apple cake has been stolen, and there is a trial in Mai's kitchen.", 'Chiếc bánh táo bị lấy trộm, và một phiên tòa diễn ra trong bếp nhà Mai.'],
      ["The plaintiff is Mai's mother, and the defendant is Mimi the rabbit.", 'Nguyên đơn là mẹ của Mai, còn bị cáo là thỏ Mimi.'],
      ["\"There is cake on the defendant's ears!\" says Nam, the prosecutor. \"We must indict this rabbit!\"", '"Trên tai bị cáo có bánh!" Nam, công tố viên, nói. "Chúng ta phải truy tố con thỏ này!"'],
      ['"It is an infringement of every statute in this kitchen!" shouts Tom from the jury.', '"Đây là sự vi phạm mọi đạo luật trong căn bếp này!" Tom hét lên từ hàng ghế bồi thẩm.'],
      ["Minh, the lawyer, has sent a subpoena to Mai's father, who is very nervous.", 'Minh, luật sư, đã gửi trát hầu tòa cho bố của Mai, và bố đang rất lo lắng.'],
      ["\"Rabbits can't open a fridge,\" says Minh. \"Remember, perjury is a crime! Who opened it?\"", '"Thỏ đâu mở được tủ lạnh," Minh nói. "Xin nhớ khai man là phạm tội đấy ạ! Ai đã mở?"'],
      ["\"I did,\" confesses Mai's father. \"Mimi just helped me.\"", '"Là bố," bố của Mai thú nhận. "Mimi chỉ giúp bố thôi."'],
      ["The jury acquits Mimi. This time tomorrow, Mai's father will be baking a new cake.", 'Bồi thẩm đoàn tuyên Mimi trắng án. Giờ này ngày mai, bố của Mai sẽ đang nướng một chiếc bánh mới.'],
    ],
    qs: [
      ['Nguyên đơn là ai?', 'Mẹ của Mai', 'Nam', 'Mimi', 'Bố của Mai'],
      ['Minh dùng lý lẽ nào để bảo vệ Mimi?', 'Thỏ không mở được tủ lạnh', 'Thỏ không ăn bánh', 'Mimi đang ngủ', 'Bánh chưa mất'],
      ['Giờ này ngày mai bố của Mai sẽ làm gì?', 'Nướng một chiếc bánh mới', 'Đi làm', 'Đến tòa án', 'Mua tủ lạnh'],
    ],
  });
  R(146, {
    title: 'Ông cụ đội mũ tím',
    text: [
      ["The apartment above Nam's is home to an eccentric old man.", 'Căn hộ phía trên nhà Nam là nhà của một ông cụ lập dị.'],
      ['He always wears a purple hat, and he walks his duck in the park every day.', 'Lúc nào ông cũng đội mũ tím, và ngày nào ông cũng dắt vịt đi dạo trong công viên.'],
      ['Because he is so frugal, everyone says that he has no money.', 'Vì ông quá tằn tiện, ai cũng bảo ông không có tiền.'],
      ['One day a pompous businessman wanted to buy their building and make it a hotel.', 'Một hôm, một doanh nhân vênh váo muốn mua tòa nhà của họ để làm khách sạn.'],
      ['He was ruthless: every tenant had to leave within a month.', 'Ông ta rất tàn nhẫn: mọi người thuê nhà phải dọn đi trong vòng một tháng.'],
      ['The old man put on his purple hat and went to the meeting with his duck.', 'Ông cụ đội chiếc mũ tím và dắt vịt đến cuộc họp.'],
      ["\"I bought this building nine years ago,\" he said, \"and it isn't for sale.\"", '"Tôi đã mua tòa nhà này chín năm trước," ông nói, "và nó không bán."'],
      ['Thanks to the eccentric old man, everyone still has a home, and the duck has a new friend: Nam.', 'Nhờ ông cụ lập dị, mọi người vẫn còn nhà, còn chú vịt thì có một người bạn mới: Nam.'],
    ],
    qs: [
      ['Ngày nào ông cụ cũng làm gì?', 'Dắt vịt đi dạo', 'Bán mũ', 'Câu cá', 'Quét cầu thang'],
      ['Vì sao mọi người bảo ông không có tiền?', 'Vì ông tằn tiện', 'Vì ông ngủ ngoài trời', 'Vì ông hay đi vay', 'Vì ông không có nhà'],
      ['Vì sao doanh nhân không mua được tòa nhà?', 'Vì ông cụ là chủ tòa nhà', 'Vì ông ta hết tiền', 'Vì thành phố cấm', 'Vì tòa nhà bị sập'],
    ],
  });
  R(147, {
    title: 'Chiến lược im lặng',
    text: [
      ["Minh's football team has lost nine games, and the coach is in despair.", 'Đội bóng của Minh đã thua chín trận, và huấn luyện viên rơi vào tuyệt vọng.'],
      ['The more he shouts, the worse they play.', 'Ông càng hét, cả đội càng đá tệ.'],
      ['On Sunday he has a new strategy: he says nothing and eats a sandwich with serenity.', 'Chủ nhật, ông có chiến lược mới: không nói gì và thanh thản ăn bánh mì.'],
      ['The children look at him in awe. "Is he sick?" whispers Nam.', 'Bọn trẻ nhìn ông đầy kinh ngạc. "Thầy ốm à?" Nam thì thầm.'],
      ["The less he shouts, the better they play, and in the last minute Minh's shoe flies into the goal with the ball!", 'Ông càng ít hét, cả đội càng đá hay, và ở phút cuối cùng, chiếc giày của Minh bay vào gôn cùng quả bóng!'],
      ['There is euphoria. The players carry their coach across the field, and he cries.', 'Cả sân vỡ òa. Các cầu thủ khiêng huấn luyện viên chạy ngang sân, và ông bật khóc.'],
      ['"Are you crying because we won?" asks Minh. "No," says the coach, "because someone has sat on my sandwich!"', '"Thầy khóc vì chúng em thắng ạ?" Minh hỏi. "Không," huấn luyện viên nói, "vì có đứa ngồi lên bánh mì của thầy rồi!"'],
    ],
    qs: [
      ['Đội bóng của Minh đã thua mấy trận?', 'Chín trận', 'Hai trận', 'Năm trận', 'Mười trận'],
      ['Chiến lược mới của huấn luyện viên là gì?', 'Không nói gì và ăn bánh mì', 'Hét to hơn', 'Đổi hết cầu thủ', 'Tập đến tối'],
      ['Vì sao huấn luyện viên khóc?', 'Vì có người ngồi lên bánh mì của ông', 'Vì đội thua', 'Vì đau chân', 'Vì nhớ nhà'],
    ],
  });
  R(148, {
    title: 'Tiếng động lúc bốn giờ sáng',
    text: [
      ["Tom can't sleep. One of his windows is closed, but the other is open.", 'Tom không ngủ được. Một cửa sổ đã đóng, nhưng cái kia thì vẫn mở.'],
      ['The trees rustle, a door creaks, and something murmurs in the kitchen.', 'Cây cối xào xạc, một cánh cửa kêu cót két, và có gì đó rì rầm trong bếp.'],
      ['"It is a thief," he tells Lucky, "and there may be others!"', '"Là trộm đấy," cậu bảo Lucky, "mà có khi còn mấy tên khác nữa!"'],
      ['There is a thud, and another, and a lot of plates clatter.', 'Một tiếng uỵch, rồi một tiếng nữa, và bát đĩa kêu loảng xoảng.'],
      ['Tom takes his guitar in one hand and his helmet in the other, and he opens the door.', 'Tom một tay cầm đàn, tay kia cầm mũ bảo hiểm, rồi mở cửa.'],
      ['Eggs are sizzling in the pan, and his father is humming. It is four in the morning, and his mother and father are making breakfast for their trip.', 'Trứng đang xèo xèo trong chảo, còn bố thì ngân nga. Lúc đó là bốn giờ sáng, và bố mẹ đang làm bữa sáng cho chuyến đi.'],
      ['When they look at Tom, they both shriek. "A thief with a guitar!" shouts his father.', 'Vừa nhìn thấy Tom, cả hai cùng thét lên. "Có trộm cầm đàn!" bố hét.'],
      ["Lucky doesn't shriek. He eats one of the eggs, and a minute later he eats the other.", 'Lucky chẳng thét gì cả. Nó ăn một quả trứng, và một phút sau ăn nốt quả kia.'],
    ],
    qs: [
      ['Vì sao Tom không ngủ được?', 'Vì có nhiều tiếng động', 'Vì đói', 'Vì nóng', 'Vì sắp thi'],
      ['Tom cầm theo những gì?', 'Cây đàn và mũ bảo hiểm', 'Cái chảo', 'Cái ô', 'Quả bóng'],
      ['Ai đang ở trong bếp?', 'Bố mẹ của Tom', 'Tên trộm', 'Con mèo', 'Hàng xóm'],
    ],
  });
  R(149, {
    title: 'Bóng đen sau tấm rèm',
    text: [
      ['By the time Mai got home, the sun had gone, and the light in the living room was dim.', 'Khi Mai về đến nhà, mặt trời đã lặn, và ánh sáng trong phòng khách lờ mờ.'],
      ['A candle flickered on the table. Someone had put ten plates next to it.', 'Một ngọn nến bập bùng trên bàn. Ai đó đã đặt mười cái đĩa bên cạnh.'],
      ['"Mother?" she whispered, but there was no answer.', '"Mẹ ơi?" cô bé thì thầm, nhưng không có tiếng trả lời.'],
      ['There was a silhouette behind the curtain. It was tall, and it had two long ears!', 'Sau tấm rèm có một bóng đen. Nó cao, và có hai cái tai dài!'],
      ['Mai had never been so scared. She picked up a pillow and shouted, "Who are you?"', 'Mai chưa bao giờ sợ đến thế. Cô bé vớ lấy cái gối và hét lên: "Ai đấy?"'],
      ['Lanterns glowed, luminous stars shimmered on the ceiling, and everyone shouted, "Happy birthday!"', 'Đèn lồng sáng lên, những ngôi sao dạ quang lung linh trên trần, và mọi người hét lên: "Chúc mừng sinh nhật!"'],
      ['Nam came out from behind the curtain with Mimi on his head. Mai had forgotten her birthday!', 'Nam bước ra từ sau tấm rèm, trên đầu là Mimi. Mai đã quên mất sinh nhật của mình!'],
      ["Her smile was so radiant that they didn't need the lamp.", 'Nụ cười của cô bé rạng rỡ đến mức cả nhà chẳng cần bật đèn.'],
    ],
    qs: [
      ['Khi Mai về nhà, phòng khách thế nào?', 'Lờ mờ, chỉ có một ngọn nến', 'Sáng trưng', 'Đầy khói', 'Có nhiều người đang nhảy'],
      ['Bóng đen có hai cái tai dài thật ra là ai?', 'Nam đội Mimi trên đầu', 'Một con ngựa', 'Tên trộm', 'Bố của Mai'],
      ['Mai đã quên điều gì?', 'Sinh nhật của mình', 'Chìa khóa nhà', 'Bài tập', 'Tắt nến'],
    ],
  });
  R(150, {
    title: 'Ngắm bình minh',
    text: [
      ['The four friends want to watch the dawn, so all of them put their tents in a meadow.', 'Bốn người bạn muốn ngắm bình minh, nên cả nhóm dựng lều trên một đồng cỏ.'],
      ['At dusk there is a warm breeze, and a brook murmurs behind a thicket.', 'Lúc chạng vạng có làn gió nhẹ ấm áp, và một con suối nhỏ rì rầm sau bụi cây rậm.'],
      ['"Each of us has an alarm," says Minh. "None of us will be late!"', '"Mỗi người đều có chuông báo thức," Minh nói. "Sẽ không ai dậy muộn đâu!"'],
      ['But they talk until midnight, and most of them forget to turn on their alarms.', 'Nhưng cả nhóm nói chuyện đến nửa đêm, và hầu hết quên bật chuông báo thức.'],
      ['When Lan wakes up, the sky is red and beautiful. "Get up! It is dawn!" she shouts.', 'Khi Lan thức dậy, bầu trời đỏ rực tuyệt đẹp. "Dậy đi! Bình minh rồi!" cô bé hét lên.'],
      ['All of them sit on the grass and look at the horizon in awe.', 'Cả nhóm ngồi trên cỏ và ngắm đường chân trời đầy thán phục.'],
      ['Ten minutes later the stars start to glimmer. "Why is it getting dim?" asks Nam.', 'Mười phút sau, những vì sao bắt đầu le lói. "Sao trời lại tối dần thế?" Nam hỏi.'],
      ["\"This isn't dawn,\" laughs Mai. \"It is dusk! We have slept all day!\"", '"Đây đâu phải bình minh," Mai bật cười. "Là chạng vạng! Chúng ta đã ngủ cả ngày rồi!"'],
    ],
    qs: [
      ['Các bạn muốn ngắm gì?', 'Bình minh', 'Nhật thực', 'Đàn chim', 'Thác nước'],
      ['Vì sao cả nhóm dậy muộn?', 'Vì quên bật chuông báo thức', 'Vì trời mưa', 'Vì bị lạc', 'Vì lều bị bay'],
      ['Lúc Lan gọi các bạn dậy thật ra là lúc nào?', 'Chạng vạng', 'Bình minh', 'Giữa trưa', 'Nửa đêm'],
    ],
  });
  R(151, {
    title: 'Hiệp sĩ áo giáp chảo',
    text: [
      ["Lan's school has a costume party, and Nam is a knight.", 'Trường của Lan có tiệc hóa trang, và Nam là hiệp sĩ.'],
      ['His armor is made of old pans, and his sword is an umbrella.', 'Áo giáp của cậu làm từ mấy cái chảo cũ, còn thanh kiếm là một chiếc ô.'],
      ["He isn't used to walking in it, and he clatters like a kitchen.", 'Cậu chưa quen mặc nó đi lại, và cậu kêu loảng xoảng như cả một căn bếp.'],
      ['Lan, the queen, has a crown and a throne with four wheels.', 'Lan, nữ hoàng, có vương miện và một chiếc ngai vàng gắn bốn bánh xe.'],
      ['"Knight! Pull my chariot!" she shouts. "I am not used to walking!"', '"Hiệp sĩ! Kéo cỗ xe của ta!" cô bé hét lên. "Ta không quen đi bộ!"'],
      ['Nam pulls her across the football field, and they both stumble into a small moat made by the rain.', 'Nam kéo cô bé ngang sân bóng, và cả hai ngã nhào xuống một cái hào nước nhỏ do mưa tạo thành.'],
      ['Minh and Mai, two hungry peasants, stop eating and laugh until they cry.', 'Minh và Mai, hai người nông dân đói bụng, ngừng ăn và cười chảy nước mắt.'],
      ['The queen stands up, wet and dirty. "A good queen gets used to everything," she says.', 'Nữ hoàng đứng dậy, ướt sũng và lấm lem. "Một nữ hoàng giỏi thì cái gì cũng quen được," cô bé nói.'],
    ],
    qs: [
      ['Áo giáp của Nam làm từ gì?', 'Mấy cái chảo cũ', 'Giấy', 'Gỗ', 'Nhựa'],
      ['Nữ hoàng Lan bảo Nam làm gì?', 'Kéo cỗ xe', 'Hát một bài', 'Nấu ăn', 'Bắt tên trộm'],
      ['"Hào nước" ở đâu mà có?', 'Do trời mưa', 'Do Minh đào', 'Do vòi nước vỡ', 'Do lính cứu hỏa'],
    ],
  });
  R(152, {
    title: 'Món đặc sản giòn tan',
    text: [
      ["A famous connoisseur is coming to dinner, and Mai's mother is extremely nervous.", 'Một người sành ăn nổi tiếng sắp đến ăn tối, và mẹ của Mai vô cùng lo lắng.'],
      ['She has marinated the duck for two days, and she makes Mai wash every plate three times.', 'Mẹ đã ướp thịt vịt suốt hai ngày, và bắt Mai rửa mỗi cái đĩa ba lần.'],
      ["\"Let me help you with the garnish,\" says Mai's father, and he puts a flower on the duck.", '"Để anh trang trí món ăn giúp em," bố của Mai nói rồi đặt một bông hoa lên món vịt.'],
      ['The connoisseur looks at everything, eats very slowly and says nothing.', 'Vị khách sành ăn ngắm nghía mọi món, ăn rất chậm và chẳng nói gì.'],
      ['When he looks at a small bowl on the floor, he smiles. "And what is this crunchy delicacy?" he asks.', 'Khi nhìn thấy một cái bát nhỏ trên sàn, ông mỉm cười. "Còn món đặc sản giòn tan này là gì vậy?" ông hỏi.'],
      ['Before anyone can stop him, he eats all of it. "Delicious! Could you have your chef write the recipe for me?"', 'Chưa ai kịp ngăn, ông đã ăn sạch. "Ngon tuyệt! Nhờ đầu bếp viết công thức cho tôi được không?"'],
      ['No one knows what to say. Mimi looks at her empty bowl.', 'Chẳng ai biết nói gì. Mimi nhìn cái bát trống không của mình.'],
      ['"The chef is my rabbit," whispers Mai. "And that was her dinner."', '"Đầu bếp là con thỏ của cháu ạ," Mai thì thầm. "Và đó là bữa tối của nó."'],
    ],
    qs: [
      ['Ai sắp đến ăn tối?', 'Một người sành ăn nổi tiếng', 'Bà ngoại', 'Cô giáo', 'Bác sĩ'],
      ['Mẹ của Mai đã ướp món gì?', 'Thịt vịt', 'Cá', 'Đậu', 'Thịt lợn'],
      ['"Món đặc sản giòn tan" thật ra là gì?', 'Bữa tối của thỏ Mimi', 'Cánh gà', 'Hành phi', 'Bánh quy'],
    ],
  });
  R(153, {
    title: 'Viên thuốc của bà',
    text: [
      ['Both Nam and his little sister say that they are sick this morning.', 'Sáng nay cả Nam lẫn em gái đều bảo mình bị ốm.'],
      ['"I have not only a headache but also a cardiovascular disease," says Nam.', '"Cháu không chỉ đau đầu mà còn bị bệnh tim mạch nữa," Nam nói.'],
      ['"And I have an inflammation in my school bag," says his sister.', '"Còn cháu bị viêm cặp sách," em gái cậu nói.'],
      ['Their grandmother, an old nurse, looks at both of them very carefully.', 'Bà, vốn là một y tá lâu năm, nhìn thật kỹ cả hai cháu.'],
      ["\"The prognosis isn't good,\" she says. \"You need either an operation or these pills.\"", '"Tiên lượng không tốt lắm," bà nói. "Các cháu cần hoặc là phẫu thuật, hoặc là uống mấy viên thuốc này."'],
      ['Neither Nam nor his sister likes scalpels, so they take the pills. They are brown and very sweet.', 'Cả Nam lẫn em gái đều không thích dao mổ, nên hai anh em uống thuốc. Thuốc màu nâu và rất ngọt.'],
      ['Ten minutes later both children are in remission, and they run to school.', 'Mười phút sau, bệnh của cả hai đều thuyên giảm, và chúng chạy đến trường.'],
      ['Their grandmother eats the last chocolate. "This placebo is not only cheap but also delicious!" she says.', 'Bà ăn nốt viên sô-cô-la cuối cùng. "Loại giả dược này không chỉ rẻ mà còn ngon nữa!" bà nói.'],
    ],
    qs: [
      ['Sáng nay hai anh em nói gì?', 'Cả hai bị ốm', 'Trường nghỉ học', 'Cả hai muốn đi bơi', 'Mất cặp sách'],
      ['Vì sao hai anh em chịu uống thuốc?', 'Vì sợ dao mổ', 'Vì đói', 'Vì mẹ bắt', 'Vì thuốc đẹp'],
      ['"Viên thuốc" thật ra là gì?', 'Sô-cô-la', 'Vitamin', 'Kẹo bạc hà', 'Hạt đậu'],
    ],
  });
  R(154, {
    title: 'Thiên thạch trên mái nhà',
    text: [
      ["At midnight there was a big thud on Minh's roof.", 'Nửa đêm, có tiếng uỵch lớn trên mái nhà Minh.'],
      ['Minh stopped reading and ran to the garden. There was a hole in the roof!', 'Minh ngừng đọc sách và chạy ra vườn. Trên mái nhà có một cái lỗ!'],
      ['"It must be a meteorite!" he shouted. "Remember to wear gloves. There may be cosmic radiation!"', '"Chắc chắn là thiên thạch!" cậu hét lên. "Nhớ đeo găng tay. Có thể có bức xạ vũ trụ đấy!"'],
      ['He sent a photo to the observatory, but he forgot to write his address.', 'Cậu gửi một tấm ảnh cho đài thiên văn, nhưng quên ghi địa chỉ.'],
      ['At dawn his father climbed the ladder and found something black and heavy.', 'Lúc bình minh, bố cậu trèo thang lên và tìm thấy một vật đen sì, nặng trịch.'],
      ['"It is my pan!" he said. "I remember lending it to your uncle last week."', '"Là cái chảo của bố!" bố nói. "Bố nhớ là tuần trước đã cho chú con mượn."'],
      ["Behind the fence, Minh's uncle was repairing his new catapult. \"Sorry!\" he shouted. \"I forgot to tell you!\"", 'Sau hàng rào, chú của Minh đang sửa chiếc máy bắn đá mới. "Xin lỗi nhé!" chú hét lên. "Chú quên báo trước!"'],
      ['Minh kept the pan. Its label says: "Kitchen meteorite. Please stop laughing."', 'Minh giữ lại cái chảo. Trên nhãn ghi: "Thiên thạch nhà bếp. Xin đừng cười nữa."'],
    ],
    qs: [
      ['Minh nghĩ cái gì đã rơi xuống mái nhà?', 'Thiên thạch', 'Con mèo', 'Quả bóng', 'Cành cây'],
      ['Minh quên làm gì khi gửi ảnh cho đài thiên văn?', 'Ghi địa chỉ', 'Ký tên', 'Đeo găng tay', 'Chụp cái lỗ'],
      ['Vật trên mái nhà thật ra là gì?', 'Cái chảo', 'Hòn đá', 'Cái ấm', 'Cái đèn'],
    ],
  });
  R(155, {
    title: 'Kiệt tác ở phòng cuối',
    text: [
      ['Lan is visiting an avant-garde exhibition with her father, who prefers old paintings.', 'Lan đi xem một triển lãm tiên phong cùng bố, người vốn thích tranh xưa hơn.'],
      ['They walk past an abstract portrait made of noodles and a tapestry made of socks.', 'Hai bố con đi qua một bức chân dung trừu tượng làm bằng mì và một tấm thảm thêu làm từ những chiếc tất.'],
      ["\"I don't understand anything,\" mumbles her father.", '"Bố chẳng hiểu gì cả," bố lầm bầm.'],
      ['In the last room there is a mop standing in a bowl of water.', 'Ở phòng cuối cùng có một cây lau nhà dựng trong chậu nước.'],
      ['"Now this is art!" he says in awe. "Look at the symmetry! What an aesthetic silhouette!"', '"Đây mới là nghệ thuật!" bố thán phục nói. "Nhìn sự đối xứng kìa! Dáng hình thật thẩm mỹ!"'],
      ['The people standing next to him nod and take photos.', 'Những người đứng cạnh bố gật gù và chụp ảnh.'],
      ['A woman wearing an old uniform walks in, picks up the mop and cleans the floor.', 'Một người phụ nữ mặc đồng phục cũ bước vào, cầm cây lau nhà lên và lau sàn.'],
      ['"That masterpiece," whispers the curator, "works every day from six to nine."', '"Kiệt tác đó," người quản lý bảo tàng thì thầm, "ngày nào cũng làm việc từ sáu giờ đến chín giờ."'],
    ],
    qs: [
      ['Tấm thảm thêu trong triển lãm làm từ gì?', 'Những chiếc tất', 'Mì', 'Giấy', 'Lông cừu'],
      ['Bố của Lan khen ngợi cái gì?', 'Một cây lau nhà', 'Bức chân dung', 'Một cái ghế', 'Bức tượng'],
      ['Người phụ nữ mặc đồng phục làm gì?', 'Cầm cây lau nhà lên lau sàn', 'Chụp ảnh', 'Bán vé', 'Vẽ tranh'],
    ],
  });
  R(156, {
    title: 'Buổi hòa nhạc mất điện',
    text: [
      ['Mai plays the violin in a quartet, and their first concert is tonight.', 'Mai chơi vĩ cầm trong một nhóm tứ tấu, và tối nay là buổi hòa nhạc đầu tiên của nhóm.'],
      ['They play the overture very well. However, after two minutes all the lights go out.', 'Cả nhóm chơi khúc dạo đầu rất hay. Tuy nhiên, sau hai phút, đèn tắt hết.'],
      ["They can't read their music. Moreover, the audience is starting to leave.", 'Các bạn không đọc được bản nhạc. Hơn nữa, khán giả bắt đầu bỏ về.'],
      ['"We must improvise," whispers Mai. "Otherwise, the concert is finished."', '"Chúng ta phải ứng biến," Mai thì thầm. "Nếu không, buổi hòa nhạc coi như xong."'],
      ['She plays very slowly, like rain on a roof, and the others follow her tempo.', 'Cô bé chơi thật chậm, như tiếng mưa trên mái nhà, và các bạn chơi theo nhịp độ của cô.'],
      ['The harmony is so beautiful that people sit again and turn on their phones. The theater glows like a sky full of stars.', 'Hòa âm hay đến mức mọi người ngồi lại và bật điện thoại lên. Nhà hát sáng dịu như bầu trời đầy sao.'],
      ['After three encores, a famous virtuoso comes to the stage. "Who wrote that music?" he asks.', 'Sau ba tiết mục diễn thêm, một nghệ sĩ bậc thầy nổi tiếng bước lên sân khấu. "Ai viết bản nhạc đó vậy?" ông hỏi.'],
      ['"The electrician," says Mai. "Without him, we would have played an old symphony!"', '"Chú thợ điện ạ," Mai nói. "Không có chú ấy thì bọn cháu đã chơi một bản giao hưởng cũ rồi!"'],
    ],
    qs: [
      ['Chuyện gì xảy ra sau khúc dạo đầu?', 'Đèn tắt hết', 'Đàn bị đứt dây', 'Trời mưa', 'Mai bị ốm'],
      ['Nhóm của Mai đã làm gì?', 'Ứng biến', 'Bỏ về', 'Đợi đèn sáng', 'Kể chuyện cười'],
      ['Theo Mai, bản nhạc đó là nhờ ai?', 'Chú thợ điện', 'Nhạc trưởng', 'Cô giáo', 'Khán giả'],
    ],
  });
  R(157, {
    title: 'Ai phá tòa lâu đài?',
    text: [
      ["For her mother's birthday, Lan has built a castle out of chocolate.", 'Mừng sinh nhật mẹ, Lan đã xây một tòa lâu đài bằng sô-cô-la.'],
      ['When she comes home from school, the tower has crumbled, and the walls have disintegrated.', 'Khi cô bé đi học về, tòa tháp đã sụp, còn các bức tường thì tan rã.'],
      ['"Someone must have smashed it!" she cries. "It must be Nam. He was hungry this morning!"', '"Chắc hẳn ai đó đã đập vỡ nó!" cô bé khóc. "Chắc là Nam. Sáng nay cậu ấy đói bụng mà!"'],
      ["\"It can't have been me,\" says Nam. \"I was at school with you!\"", '"Không thể là mình được," Nam nói. "Mình ở trường với cậu mà!"'],
      ["\"It must have been Lucky,\" says Tom. \"But his mouth is clean, so it can't be him.\"", '"Chắc là Lucky rồi," Tom nói. "Nhưng miệng nó sạch bong, nên không thể là nó."'],
      ['Minh touches the table. It is very hot. He looks at the sun in the window and at the brown lake on the floor.', 'Minh chạm vào cái bàn. Nó rất nóng. Cậu nhìn mặt trời ngoài cửa sổ, rồi nhìn cái hồ màu nâu trên sàn.'],
      ['"No one demolished your castle," he says. "It must have melted!"', '"Chẳng ai phá lâu đài của cậu cả," cậu nói. "Chắc chắn là nó tan chảy rồi!"'],
      ["They put everything in cups, and Lan's mother drinks the best hot castle of her life.", 'Cả nhóm múc hết vào cốc, và mẹ của Lan được uống "tòa lâu đài nóng" ngon nhất đời mình.'],
    ],
    qs: [
      ['Lâu đài của Lan làm bằng gì?', 'Sô-cô-la', 'Cát', 'Giấy', 'Gỗ'],
      ['Vì sao không thể là Lucky?', 'Vì miệng nó sạch bong', 'Vì nó đang ngủ', 'Vì nó bị nhốt', 'Vì nó sợ sô-cô-la'],
      ['Thật ra tòa lâu đài bị làm sao?', 'Bị nắng làm tan chảy', 'Bị Nam ăn', 'Bị gió thổi bay', 'Bị mèo làm đổ'],
    ],
  });
  R(158, {
    title: 'Trang giấy bí ẩn',
    text: [
      ["In his grandmother's old recipe book, Nam found a brown page that no one could read.", 'Trong quyển sách công thức nấu ăn cũ của bà, Nam tìm thấy một trang giấy ố nâu mà không ai đọc nổi.'],
      ['"It is an ancient document!" said Minh, and the four friends pondered it all afternoon.', '"Đây là tài liệu cổ!" Minh nói, và bốn người bạn ngẫm nghĩ về nó suốt buổi chiều.'],
      ['Lan inferred from the brown color that it had come from a castle.', 'Từ màu nâu, Lan suy ra rằng nó đến từ một lâu đài.'],
      ['Mai speculated that a queen had written it, and Tom envisaged a room full of jewelry.', 'Mai suy đoán rằng một nữ hoàng đã viết ra nó, còn Tom hình dung một căn phòng đầy trang sức.'],
      ["At dusk they deciphered this: \"Be patient, and don't cry when you chop.\"", 'Lúc chạng vạng, các bạn giải mã được câu này: "Hãy kiên nhẫn, và đừng khóc khi thái."'],
      ['"Chop? Was it a crime?" whispered Nam nervously.', '"Thái ấy à? Hay đây là một vụ án?" Nam lo lắng thì thầm.'],
      ['His grandmother looked at the page and laughed. "It is my onion soup!"', 'Bà nhìn trang giấy rồi bật cười. "Là món súp hành của bà đấy!"'],
      ['"If you had asked me first, you would have had soup for lunch!"', '"Nếu hỏi bà trước thì các cháu đã có súp ăn trưa rồi!"'],
    ],
    qs: [
      ['Nam tìm thấy trang giấy ở đâu?', 'Trong sách công thức nấu ăn của bà', 'Trong lâu đài', 'Trong bảo tàng', 'Trong cặp của Minh'],
      ['Tom hình dung ra điều gì?', 'Căn phòng đầy trang sức', 'Một nữ hoàng', 'Một vụ án', 'Một bát súp'],
      ['Trang giấy đó thật ra là gì?', 'Công thức món súp hành', 'Bản đồ kho báu', 'Thư của nữ hoàng', 'Một bài thơ'],
    ],
  });
  R(159, {
    title: 'Bộ vest tiên phong',
    text: [
      ["For his aunt's wedding, Nam's mother has a suit made for him.", 'Để đi dự đám cưới của cô, mẹ đặt may cho Nam một bộ vest.'],
      ["The tailor rambles on his vacation, his dog and his neighbor, and he doesn't look at his scissors.", 'Ông thợ may nói lan man về kỳ nghỉ, con chó và người hàng xóm, chẳng nhìn gì đến cây kéo.'],
      ['On Saturday the suit arrives. One leg is long, and the other is very short.', 'Thứ Bảy, bộ vest được gửi đến. Một ống quần thì dài, ống kia thì ngắn cũn.'],
      ['"It is avant-garde!" boasts the tailor. "Famous actors have their suits made like this!"', '"Kiểu tiên phong đấy!" ông thợ may khoe khoang. "Mấy diễn viên nổi tiếng toàn đặt may vest thế này!"'],
      ["\"Please don't make me go,\" pleads Nam. \"Everyone will mock me!\"", '"Đừng bắt con đi mà," Nam van xin. "Mọi người sẽ chế nhạo con mất!"'],
      ['His mother coaxes him out of his room, and they arrive late.', 'Mẹ dỗ dành mãi cậu mới ra khỏi phòng, và hai mẹ con đến muộn.'],
      ['His father, his grandfather and both of his uncles are standing at the door. They have all had one leg of their suits cut!', 'Bố, ông và hai người chú đang đứng ở cửa. Ai cũng đã cho cắt ngắn một ống quần!'],
      ['No one ridicules Nam that day, and the tailor boasts that it was his plan.', 'Hôm đó chẳng ai giễu cợt Nam, còn ông thợ may thì khoe rằng đó là kế hoạch của ông.'],
    ],
    qs: [
      ['Bộ vest của Nam bị làm sao?', 'Một ống quần dài, một ống ngắn', 'Quá rộng', 'Bị rách', 'Sai màu'],
      ['Vì sao Nam không muốn đi?', 'Vì sợ bị chế nhạo', 'Vì bị ốm', 'Vì phải học bài', 'Vì không thích cô'],
      ['Bố, ông và các chú đã làm gì?', 'Cho cắt ngắn một ống quần giống Nam', 'Mắng ông thợ may', 'Mua vest mới cho Nam', 'Bỏ về trước'],
    ],
  });
  R(160, {
    title: 'Vật gia truyền của người ăn xin',
    text: [
      ['There was an extravagant king who had a mansion for every day of the week.', 'Ngày xưa có một vị vua phung phí, mỗi ngày trong tuần ở một dinh thự khác nhau.'],
      ['His dinners were lavish, and his bed was made of jewelry.', 'Những bữa tối của ông rất xa hoa, còn giường thì làm bằng trang sức.'],
      ["In spite of his fortune, he was always sad, and he couldn't sleep.", 'Dù có cả gia tài, lúc nào ông cũng buồn, và ông không ngủ được.'],
      ['One cold night a destitute beggar came to the door and asked for a little soup.', 'Một đêm lạnh giá, một người ăn xin cơ cực đến gõ cửa xin chút súp.'],
      ['"Despite the blizzard, you are smiling," said the king. "Why?"', '"Bão tuyết thế này mà ngươi vẫn mỉm cười," nhà vua nói. "Vì sao?"'],
      ['"Because I have an heirloom from my mother," said the beggar, and he hummed an old song.', '"Vì tôi có một vật gia truyền của mẹ," người ăn xin nói rồi ngân nga một bài hát cổ.'],
      ['The king listened, and for the first time in a year he slept until morning.', 'Nhà vua lắng nghe, và lần đầu tiên trong một năm, ông ngủ một mạch đến sáng.'],
      ['Now the beggar has a warm room in the castle, and the thrifty king has just one mansion, one coat and nine old songs.', 'Giờ người ăn xin có một căn phòng ấm áp trong lâu đài, còn nhà vua tiết kiệm chỉ giữ một dinh thự, một chiếc áo khoác và chín bài hát cổ.'],
    ],
    qs: [
      ['Lúc đầu nhà vua có bao nhiêu dinh thự?', 'Mỗi ngày trong tuần một cái', 'Một cái', 'Hai cái', 'Chín cái'],
      ['"Vật gia truyền" của người ăn xin là gì?', 'Một bài hát cổ', 'Một chiếc nhẫn', 'Một chiếc áo khoác', 'Một bát súp'],
      ['Sau khi nghe hát, nhà vua thế nào?', 'Ngủ một mạch đến sáng', 'Nổi giận', 'Bật khóc', 'Bỏ đi'],
    ],
  });
  R(161, {
    title: 'Điệp vụ sinh nhật',
    text: [
      ["For Minh's birthday, his friends have a delicious conspiracy.", 'Mừng sinh nhật Minh, các bạn cậu có một âm mưu ngon lành.'],
      ['Lan is baking a cake, and Tom, the decoy, is playing tennis with Minh.', 'Lan nướng bánh, còn Tom, "mồi nhử", thì chơi quần vợt với Minh.'],
      ["But Minh is careful. There is chocolate on Tom's shirt! \"Espionage!\" he whispers.", 'Nhưng Minh rất cẩn thận. Trên áo Tom dính sô-cô-la! "Có gián điệp!" cậu thì thầm.'],
      ["He puts on a disguise, his grandmother's coat and a big hat, and he follows Tom home.", 'Cậu cải trang bằng áo khoác của bà và một chiếc mũ rộng vành, rồi theo Tom về nhà.'],
      ["\"Don't betray us, Lucky!\" someone is saying behind the door. \"He can't know!\"", '"Đừng phản bội bọn mình nhé, Lucky!" có ai đó nói sau cánh cửa. "Không được để cậu ấy biết!"'],
      ['Minh opens the door. "I know everything! Who are you deceiving?"', 'Minh mở cửa. "Tôi biết hết rồi! Các người đang lừa ai?"'],
      ['"An impostor!" shouts Nam, and he throws the cake at the old woman.', '"Kẻ mạo danh!" Nam hét lên rồi ném cả chiếc bánh vào "bà cụ".'],
      ['"It is a surprising, beautiful and very delicious birthday," laughs Minh, with cream on his ears.', '"Đúng là một sinh nhật bất ngờ, đẹp đẽ và rất ngon," Minh cười, hai tai dính đầy kem.'],
    ],
    qs: [
      ['Vai của Tom trong âm mưu là gì?', 'Làm mồi nhử', 'Nướng bánh', 'Canh cửa', 'Mua quà'],
      ['Minh cải trang thành ai?', 'Một bà cụ', 'Cảnh sát', 'Đầu bếp', 'Bác sĩ'],
      ['Nam làm gì khi Minh mở cửa?', 'Ném bánh vào cậu', 'Bỏ chạy', 'Hát mừng sinh nhật', 'Trốn sau rèm'],
    ],
  });
  R(162, {
    title: 'Chiếc đồng hồ cát vĩnh cửu',
    text: [
      ["Nam's test is imminent, but he would rather watch cartoons than study.", 'Bài kiểm tra của Nam sắp đến, nhưng cậu thích xem phim hoạt hình hơn là học.'],
      ['"You had better start," says his grandfather, and he gives him an ancient hourglass. "Study until it is empty."', '"Cháu nên bắt đầu đi thôi," ông nói rồi đưa cho cậu một chiếc đồng hồ cát cổ. "Học đến khi cát chảy hết nhé."'],
      ['Nam opens his book, but his work is sporadic: one exercise, one sandwich, one exercise, one apple.', 'Nam mở sách, nhưng cậu học ngắt quãng: một bài tập, một cái bánh mì, một bài tập, một quả táo.'],
      ["After an hour the hourglass isn't empty, and after two hours it still isn't empty. \"It is eternal!\" he cries.", 'Sau một tiếng, cát vẫn chưa chảy hết, và sau hai tiếng, cát vẫn chưa chảy hết. "Nó vĩnh cửu rồi!" cậu kêu lên.'],
      ['When he has finished every exercise, he takes it to his grandfather. "This hourglass is broken," he says.', 'Khi làm xong hết bài tập, cậu mang nó đến cho ông. "Chiếc đồng hồ cát này hỏng rồi ạ," cậu nói.'],
      ["His grandfather smiles. \"It isn't broken. Every time you went to the kitchen, I turned it.\"", 'Ông mỉm cười. "Nó không hỏng đâu. Cứ mỗi lần cháu vào bếp, ông lại lật nó."'],
      ['The next morning Nam is the first student to finish the test.', 'Sáng hôm sau, Nam là học sinh đầu tiên làm xong bài kiểm tra.'],
      ["\"My grandfather is older than a millennium,\" he tells his friends, \"but he isn't obsolete!\"", '"Ông tớ già hơn cả một thiên niên kỷ," cậu kể với các bạn, "nhưng ông không hề lỗi thời!"'],
    ],
    qs: [
      ['Ông bảo Nam học đến khi nào?', 'Khi cát chảy hết', 'Khi trời tối', 'Khi mẹ về', 'Khi hết bánh mì'],
      ['Vì sao đồng hồ cát mãi không chảy hết?', 'Vì ông lật nó mỗi lần Nam vào bếp', 'Vì nó bị hỏng', 'Vì cát bị ướt', 'Vì Nam làm rơi nó'],
      ['Hôm sau Nam làm bài kiểm tra thế nào?', 'Xong đầu tiên', 'Bỏ trống', 'Đến muộn', 'Xong cuối cùng'],
    ],
  });
  R(163, {
    title: 'Miếng hổ phách của Lucky',
    text: [
      ['Next to the granite stairs, Lucky found a small yellow stone with an ant in it.', 'Bên cạnh bậc thang đá hoa cương, Lucky tìm thấy một viên đá nhỏ màu vàng, bên trong có một con kiến.'],
      ['"It is amber!" shouted Tom. "This ant could have met an ancient queen!"', '"Là hổ phách!" Tom hét lên. "Con kiến này có khi đã từng gặp một nữ hoàng cổ đại!"'],
      ['He put the gem in a velvet bag and took it to the museum.', 'Cậu cho viên đá quý vào túi nhung và mang đến bảo tàng.'],
      ['He walked past marble statues, porcelain cups and old parchments, and he envisaged his name on a label.', 'Cậu đi qua những bức tượng cẩm thạch, tách sứ và những tấm giấy da cũ, và hình dung tên mình trên một tấm nhãn.'],
      ['The curator looked at it under a microscope for a long time.', 'Người quản lý bảo tàng soi nó dưới kính hiển vi hồi lâu.'],
      ['"You could have eaten it," she said. "It is cheese from last summer!"', '"Cháu đã có thể ăn nó đấy," cô nói. "Đây là phô mai từ hè năm ngoái!"'],
      ['"I should have asked my dog first," mumbled Tom, and everyone laughed.', '"Đáng lẽ cháu nên hỏi con chó của cháu trước," Tom lầm bầm, và mọi người bật cười.'],
      ['But now the cheese is next to the porcelain cups, and its label says: "Found by Lucky, a young archaeologist."', 'Nhưng giờ miếng phô mai nằm cạnh những chiếc tách sứ, và trên nhãn ghi: "Người tìm thấy: Lucky, nhà khảo cổ trẻ tuổi."'],
    ],
    qs: [
      ['Tom nghĩ Lucky tìm thấy gì?', 'Hổ phách', 'Ngà voi', 'Cẩm thạch', 'Vàng'],
      ['Viên đá màu vàng thật ra là gì?', 'Miếng phô mai cũ', 'Một miếng nhựa', 'Một viên sỏi', 'Một cái cúc áo'],
      ['Theo tấm nhãn, ai là người tìm thấy nó?', 'Lucky', 'Tom', 'Người quản lý bảo tàng', 'Con kiến'],
    ],
  });
  R(164, {
    title: 'Tiếng vĩ cầm ở tầng trên',
    text: [
      ['Mai wishes she could play the violin like her aunt, a famous virtuoso.', 'Mai ước mình chơi vĩ cầm được như dì, một nghệ sĩ bậc thầy nổi tiếng.'],
      ["At first she plays so badly that her neighbors can't endure it.", 'Lúc đầu cô bé chơi dở đến mức hàng xóm không chịu đựng nổi.'],
      ['"I wish I had an apartment on the moon!" rants the old man next door.', '"Ước gì tôi có căn hộ trên mặt trăng!" ông cụ nhà bên giận dữ nói.'],
      ["Mimi doesn't hesitate. She retaliates and eats the music!", 'Mimi chẳng do dự chút nào. Nó trả đũa bằng cách ăn luôn bản nhạc!'],
      ['But Mai perseveres. She never procrastinates, and she plays every evening for an hour.', 'Nhưng Mai vẫn kiên trì. Cô bé không bao giờ trì hoãn, và tối nào cũng chơi một tiếng.'],
      ['A year later the old man opens his window, sits next to it and listens until the last minute.', 'Một năm sau, ông cụ mở cửa sổ, ngồi xuống bên cạnh và lắng nghe đến phút cuối cùng.'],
      ["\"I wish I hadn't shouted at you,\" he says, and his eyes are wet.", '"Ước gì hồi đó ông đã không quát cháu," ông nói, đôi mắt ướt đẫm.'],
      ['"And I wish we both had an apartment on the moon," laughs Mai. "The concert would be beautiful there!"', '"Còn cháu thì ước cả hai ông cháu mình đều có căn hộ trên mặt trăng," Mai cười. "Hòa nhạc trên đó chắc tuyệt lắm!"'],
    ],
    qs: [
      ['Lúc đầu hàng xóm thấy tiếng đàn của Mai thế nào?', 'Không chịu đựng nổi', 'Rất hay', 'Quá nhỏ', 'Buồn ngủ'],
      ['Mimi "trả đũa" bằng cách nào?', 'Ăn bản nhạc', 'Cắn dây đàn', 'Bỏ nhà đi', 'Ngủ trên đàn'],
      ['Một năm sau, ông cụ làm gì?', 'Mở cửa sổ ngồi nghe', 'Chuyển nhà', 'Mua đàn', 'Gọi cảnh sát'],
    ],
  });
  R(165, {
    title: 'Con bướm màu tím',
    text: [
      ['The four friends find a small green worm in the school garden, and they take it to their classroom.', 'Bốn người bạn tìm thấy một con sâu nhỏ màu xanh trong vườn trường và mang nó vào lớp.'],
      ['Every day they give it fresh vegetables, and the vegetables dwindle very fast.', 'Ngày nào các bạn cũng cho nó ăn rau tươi, và rau cứ vơi đi rất nhanh.'],
      ['One morning it stops eating and sleeps in a small brown bed.', 'Một buổi sáng, nó ngừng ăn và ngủ trong một "chiếc giường" nhỏ màu nâu.'],
      ['"By the time it wakes up, it will have transformed," whispers Lan.', '"Đến lúc thức dậy, nó sẽ biến đổi hoàn toàn," Lan thì thầm.'],
      ['One night the temperature plummets, so Nam puts his warm hat on it.', 'Một đêm nhiệt độ lao dốc, nên Nam lấy chiếc mũ ấm của mình ủ cho nó.'],
      ["On the last day of school, a purple butterfly sits on Mai's hand. \"What a metamorphosis!\" says Minh.", 'Ngày cuối cùng của năm học, một con bướm màu tím đậu trên tay Mai. "Đúng là một cuộc lột xác!" Minh nói.'],
      ['"And us?" asks Tom. "By next summer, we will have transformed too."', '"Thế còn bọn mình?" Tom hỏi. "Đến hè năm sau, bọn mình cũng sẽ khác đi nhiều."'],
      ['"Yes," smiles Lan, "but we will still be friends, and Nam will still be hungry!"', '"Ừ," Lan mỉm cười, "nhưng bọn mình vẫn sẽ là bạn, và Nam thì vẫn sẽ đói bụng!"'],
    ],
    qs: [
      ['Các bạn tìm thấy gì trong vườn trường?', 'Một con sâu nhỏ màu xanh', 'Một con bướm', 'Một quả trứng', 'Một con thỏ'],
      ['Vì sao Nam ủ mũ cho nó?', 'Vì trời đột nhiên lạnh', 'Vì sợ nó trốn', 'Vì trời mưa', 'Vì mũ bị ướt'],
      ['Theo Lan, đến hè năm sau điều gì vẫn không đổi?', 'Họ vẫn là bạn và Nam vẫn đói', 'Con sâu vẫn ngủ', 'Họ vẫn học lớp cũ', 'Khu vườn vẫn xanh'],
    ],
  });
  // ===== HẾT PHẦN TẠO TỰ ĐỘNG =====
})();
