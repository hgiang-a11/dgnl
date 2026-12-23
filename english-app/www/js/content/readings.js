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
  // ===== HẾT PHẦN TẠO TỰ ĐỘNG =====
})();
