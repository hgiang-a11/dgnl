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
  // ===== HẾT PHẦN TẠO TỰ ĐỘNG =====
})();
