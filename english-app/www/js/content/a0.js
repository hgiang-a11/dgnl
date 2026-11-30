/*
 * CẤP A0 – LÀM QUEN (bài 1–10). Mỗi bài: 10 từ, 1 điểm ngữ pháp, 1 hội thoại, 1 câu hỏi nói.
 * Quy tắc: mọi câu tiếng Anh chỉ dùng từ của bài này và các bài trước, cộng các từ ngữ pháp được phép
 * (grammar.allow) và từ bổ sung của bài (extra). Kiểm tra: npm run check
 */
(function () {
  const D = (window.COURSE_DATA = window.COURSE_DATA || { lessons: [], grammar: [], stories: [] });
  const W = (en, vi, ipa, emoji, exEn, exVi, enCh, viCh) => ({ en, vi, ipa, emoji, ex: { en: exEn, vi: exVi, enChunks: enCh, viChunks: viCh } });
  const L = (no, title, icon, grammarId, words, more) => D.lessons.push({
    id: 'A0-' + String(no).padStart(2, '0'), no, phase: 'A0', title, icon, grammarId, words,
    extra: more.extra || [], dialog: more.dialog, ask: more.ask,
  });

  L(1, 'Chào hỏi', '👋', 'g01', [
    W('hello', 'xin chào', '/həˈloʊ/', '👋', 'Hello, I am Lan.', 'Xin chào, tôi là Lan.', ['Hello,', 'I am', 'Lan.'], ['Xin chào,', 'tôi là', 'Lan.']),
    W('goodbye', 'tạm biệt', '/ˌɡʊdˈbaɪ/', '🚶', 'Goodbye, my friend.', 'Tạm biệt, bạn của tôi.', ['Goodbye,', 'my friend.'], ['Tạm biệt,', 'bạn của tôi.']),
    W('thank you', 'cảm ơn', '/ˈθæŋk juː/', '🙏', 'Thank you, friend.', 'Cảm ơn, bạn.', ['Thank you,', 'friend.'], ['Cảm ơn,', 'bạn.']),
    W('please', 'làm ơn', '/pliːz/', '🥺', 'Yes, please.', 'Vâng, làm ơn.', ['Yes,', 'please.'], ['Vâng,', 'làm ơn.']),
    W('sorry', 'xin lỗi', '/ˈsɒri/', '😔', 'I am sorry.', 'Tôi xin lỗi.', ['I am', 'sorry.'], ['Tôi', 'xin lỗi.']),
    W('yes', 'vâng, có', '/jes/', '✅', 'Yes, I am Lan.', 'Vâng, tôi là Lan.', ['Yes,', 'I am Lan.'], ['Vâng,', 'tôi là Lan.']),
    W('no', 'không', '/noʊ/', '❌', 'No, thank you.', 'Không, cảm ơn.', ['No,', 'thank you.'], ['Không,', 'cảm ơn.']),
    W('name', 'tên', '/neɪm/', '🏷️', 'My name is Lan.', 'Tên tôi là Lan.', ['My name is', 'Lan.'], ['Tên tôi là', 'Lan.']),
    W('friend', 'bạn', '/frend/', '🧑‍🤝‍🧑', 'You are my friend.', 'Bạn là bạn tôi.', ['You are', 'my friend.'], ['Bạn là', 'bạn tôi.']),
    W('good morning', 'chào buổi sáng', '/ɡʊd ˈmɔːrnɪŋ/', '🌅', 'Good morning, friend.', 'Chào buổi sáng, bạn.', ['Good morning,', 'friend.'], ['Chào buổi sáng,', 'bạn.']),
  ], {
    extra: ['my', 'your', 'what'],
    dialog: [['A', 'Hello, I am Lan.', 'Xin chào, tôi là Lan.'], ['B', 'Good morning, Lan. I am Nam.', 'Chào buổi sáng, Lan. Tôi là Nam.'], ['A', 'Nam, you are my friend.', 'Nam, bạn là bạn của tôi.'], ['B', 'Thank you, Lan. Goodbye!', 'Cảm ơn Lan. Tạm biệt!']],
    ask: { q: 'What is your name?', vi: 'Tên bạn là gì?', sample: 'My name is Lan. I am your friend. Good morning!' },
  });

  L(2, 'Gia đình', '👪', 'g02', [
    W('mother', 'mẹ', '/ˈmʌðər/', '👩', 'This is my mother.', 'Đây là mẹ tôi.', ['This is', 'my mother.'], ['Đây là', 'mẹ tôi.']),
    W('father', 'bố', '/ˈfɑːðər/', '👨', 'This is my father.', 'Đây là bố tôi.', ['This is', 'my father.'], ['Đây là', 'bố tôi.']),
    W('sister', 'em gái, chị gái', '/ˈsɪstər/', '👭', 'This is my sister.', 'Đây là em gái tôi.', ['This is', 'my sister.'], ['Đây là', 'em gái tôi.']),
    W('brother', 'anh trai, em trai', '/ˈbrʌðər/', '👬', 'This is my brother.', 'Đây là anh trai tôi.', ['This is', 'my brother.'], ['Đây là', 'anh trai tôi.']),
    W('baby', 'em bé', '/ˈbeɪbi/', '👶', 'That is my baby.', 'Kia là em bé của tôi.', ['That is', 'my baby.'], ['Kia là', 'em bé của tôi.']),
    W('family', 'gia đình', '/ˈfæməli/', '👪', 'This is my family.', 'Đây là gia đình tôi.', ['This is', 'my family.'], ['Đây là', 'gia đình tôi.']),
    W('son', 'con trai', '/sʌn/', '🧒', 'This is my son.', 'Đây là con trai tôi.', ['This is', 'my son.'], ['Đây là', 'con trai tôi.']),
    W('daughter', 'con gái', '/ˈdɔːtər/', '👧', 'This is my daughter.', 'Đây là con gái tôi.', ['This is', 'my daughter.'], ['Đây là', 'con gái tôi.']),
    W('grandmother', 'bà', '/ˈɡrænˌmʌðər/', '👵', 'That is my grandmother.', 'Kia là bà tôi.', ['That is', 'my grandmother.'], ['Kia là', 'bà tôi.']),
    W('grandfather', 'ông', '/ˈɡrænˌfɑːðər/', '👴', 'That is my grandfather.', 'Kia là ông tôi.', ['That is', 'my grandfather.'], ['Kia là', 'ông tôi.']),
  ], {
    dialog: [['A', 'This is my family.', 'Đây là gia đình tôi.'], ['B', 'Is that your mother?', 'Kia có phải mẹ bạn không?'], ['A', 'Yes, that is my mother.', 'Vâng, kia là mẹ tôi.'], ['B', 'Hello! Good morning.', 'Xin chào! Chào buổi sáng.']],
    ask: { q: 'Is this your family?', vi: 'Đây có phải gia đình bạn không?', sample: 'Yes, this is my family. This is my mother. That is my father.' },
  });

  L(3, 'Số đếm', '🔢', 'g03', [
    W('one', 'một', '/wʌn/', '1️⃣', 'One, two, three.', 'Một, hai, ba.', ['One,', 'two,', 'three.'], ['Một,', 'hai,', 'ba.']),
    W('two', 'hai', '/tuː/', '2️⃣', 'Two, four, six.', 'Hai, bốn, sáu.', ['Two,', 'four,', 'six.'], ['Hai,', 'bốn,', 'sáu.']),
    W('three', 'ba', '/θriː/', '3️⃣', 'I am three years old.', 'Tôi ba tuổi.', ['I am', 'three', 'years old.'], ['Tôi', 'ba', 'tuổi.']),
    W('four', 'bốn', '/fɔːr/', '4️⃣', 'Four, eight, ten.', 'Bốn, tám, mười.', ['Four,', 'eight,', 'ten.'], ['Bốn,', 'tám,', 'mười.']),
    W('five', 'năm', '/faɪv/', '5️⃣', 'I am five years old.', 'Tôi năm tuổi.', ['I am', 'five', 'years old.'], ['Tôi', 'năm', 'tuổi.']),
    W('six', 'sáu', '/sɪks/', '6️⃣', 'Six, seven, eight.', 'Sáu, bảy, tám.', ['Six,', 'seven,', 'eight.'], ['Sáu,', 'bảy,', 'tám.']),
    W('seven', 'bảy', '/ˈsevn/', '7️⃣', 'Seven days a week.', 'Bảy ngày một tuần.', ['Seven days', 'a week.'], ['Bảy ngày', 'một tuần.']),
    W('eight', 'tám', '/eɪt/', '8️⃣', 'Nine, eight, seven.', 'Chín, tám, bảy.', ['Nine,', 'eight,', 'seven.'], ['Chín,', 'tám,', 'bảy.']),
    W('nine', 'chín', '/naɪn/', '9️⃣', 'I am nine years old.', 'Tôi chín tuổi.', ['I am', 'nine', 'years old.'], ['Tôi', 'chín', 'tuổi.']),
    W('ten', 'mười', '/ten/', '🔟', 'I am ten years old.', 'Tôi mười tuổi.', ['I am', 'ten', 'years old.'], ['Tôi', 'mười', 'tuổi.']),
  ], {
    extra: ['day', 'year', 'old', 'week'],
    dialog: [['A', 'I am ten years old.', 'Tôi mười tuổi.'], ['B', 'I am nine years old.', 'Tôi chín tuổi.'], ['A', 'My sister is five.', 'Em gái tôi năm tuổi.'], ['B', 'One, two, three, four, five!', 'Một, hai, ba, bốn, năm!']],
    ask: { q: 'Are you ten years old?', vi: 'Bạn mười tuổi phải không?', sample: 'No, I am nine years old. My sister is five. My brother is seven.' },
  });

  L(4, 'Màu sắc', '🎨', 'g04', [
    W('red', 'đỏ', '/red/', '🔴', 'It is red.', 'Nó màu đỏ.', ['It is', 'red.'], ['Nó', 'màu đỏ.']),
    W('blue', 'xanh dương', '/bluː/', '🔵', 'It is blue.', 'Nó màu xanh dương.', ['It is', 'blue.'], ['Nó', 'màu xanh dương.']),
    W('green', 'xanh lá', '/ɡriːn/', '🟢', 'It is green.', 'Nó màu xanh lá.', ['It is', 'green.'], ['Nó', 'màu xanh lá.']),
    W('yellow', 'vàng', '/ˈjeloʊ/', '🟡', 'It is yellow.', 'Nó màu vàng.', ['It is', 'yellow.'], ['Nó', 'màu vàng.']),
    W('black', 'đen', '/blæk/', '⚫', 'It is black.', 'Nó màu đen.', ['It is', 'black.'], ['Nó', 'màu đen.']),
    W('white', 'trắng', '/waɪt/', '⚪', 'It is white.', 'Nó màu trắng.', ['It is', 'white.'], ['Nó', 'màu trắng.']),
    W('orange', 'cam', '/ˈɒrɪndʒ/', '🟠', 'It is orange.', 'Nó màu cam.', ['It is', 'orange.'], ['Nó', 'màu cam.']),
    W('pink', 'hồng', '/pɪŋk/', '🌸', 'It is pink.', 'Nó màu hồng.', ['It is', 'pink.'], ['Nó', 'màu hồng.']),
    W('brown', 'nâu', '/braʊn/', '🟤', 'It is brown.', 'Nó màu nâu.', ['It is', 'brown.'], ['Nó', 'màu nâu.']),
    W('purple', 'tím', '/ˈpɜːrpl/', '🟣', 'It is purple.', 'Nó màu tím.', ['It is', 'purple.'], ['Nó', 'màu tím.']),
  ], {
    extra: ['or'],
    dialog: [['A', 'Is it red?', 'Nó màu đỏ phải không?'], ['B', 'No, it is blue.', 'Không, nó màu xanh dương.'], ['A', 'Is it green or yellow?', 'Nó màu xanh lá hay vàng?'], ['B', 'It is yellow.', 'Nó màu vàng.']],
    ask: { q: 'Is it black or white?', vi: 'Nó màu đen hay trắng?', sample: 'It is white. Yes, it is white. Thank you.' },
  });

  L(5, 'Đồ ăn và đồ uống', '🍽️', 'g05', [
    W('water', 'nước', '/ˈwɔːtər/', '💧', 'Water, milk, juice.', 'Nước, sữa, nước ép.', ['Water,', 'milk,', 'juice.'], ['Nước,', 'sữa,', 'nước ép.']),
    W('milk', 'sữa', '/mɪlk/', '🥛', 'This is milk.', 'Đây là sữa.', ['This is', 'milk.'], ['Đây là', 'sữa.']),
    W('bread', 'bánh mì', '/bred/', '🍞', 'This is bread.', 'Đây là bánh mì.', ['This is', 'bread.'], ['Đây là', 'bánh mì.']),
    W('rice', 'cơm', '/raɪs/', '🍚', 'This is rice.', 'Đây là cơm.', ['This is', 'rice.'], ['Đây là', 'cơm.']),
    W('egg', 'trứng', '/eɡ/', '🥚', 'This is an egg.', 'Đây là một quả trứng.', ['This is', 'an egg.'], ['Đây là', 'một quả trứng.']),
    W('apple', 'táo', '/ˈæpl/', '🍎', 'This is an apple.', 'Đây là một quả táo.', ['This is', 'an apple.'], ['Đây là', 'một quả táo.']),
    W('tea', 'trà', '/tiː/', '🍵', 'This is tea.', 'Đây là trà.', ['This is', 'tea.'], ['Đây là', 'trà.']),
    W('coffee', 'cà phê', '/ˈkɒfi/', '☕', 'This is coffee.', 'Đây là cà phê.', ['This is', 'coffee.'], ['Đây là', 'cà phê.']),
    W('juice', 'nước ép', '/dʒuːs/', '🧃', 'This is juice.', 'Đây là nước ép.', ['This is', 'juice.'], ['Đây là', 'nước ép.']),
    W('beer', 'bia', '/bɪr/', '🍺', 'Two beers, please.', 'Hai chai bia, làm ơn.', ['Two beers,', 'please.'], ['Hai chai bia,', 'làm ơn.']),
  ], {
    dialog: [['A', 'Good morning! Water, please.', 'Chào buổi sáng! Làm ơn cho nước.'], ['B', 'Yes. Tea or coffee?', 'Vâng. Trà hay cà phê?'], ['A', 'Coffee, please. Thank you.', 'Cà phê, làm ơn. Cảm ơn.'], ['B', 'Two eggs, please?', 'Hai quả trứng nhé?']],
    ask: { q: 'Is this milk or juice?', vi: 'Đây là sữa hay nước ép?', sample: 'This is milk. It is white. Thank you.' },
  });

  L(6, 'Đồ vật trong nhà', '🏠', 'g06', [
    W('table', 'cái bàn', '/ˈteɪbl/', '🪑', 'The book is on the table.', 'Quyển sách ở trên cái bàn.', ['The book', 'is', 'on the table.'], ['Quyển sách', 'ở', 'trên cái bàn.']),
    W('chair', 'cái ghế', '/tʃeər/', '💺', 'The phone is on the chair.', 'Điện thoại ở trên cái ghế.', ['The phone', 'is', 'on the chair.'], ['Điện thoại', 'ở', 'trên cái ghế.']),
    W('bed', 'cái giường', '/bed/', '🛏️', 'I am on the bed.', 'Tôi ở trên cái giường.', ['I am', 'on the bed.'], ['Tôi', 'ở trên cái giường.']),
    W('couch', 'đi văng', '/kaʊtʃ/', '🛋️', 'The lamp is on the couch.', 'Cái đèn ở trên đi văng.', ['The lamp', 'is', 'on the couch.'], ['Cái đèn', 'ở', 'trên đi văng.']),
    W('door', 'cửa', '/dɔːr/', '🚪', 'The phone is at the door.', 'Điện thoại ở cửa.', ['The phone', 'is at', 'the door.'], ['Điện thoại', 'ở', 'cửa.']),
    W('window', 'cửa sổ', '/ˈwɪndoʊ/', '🪟', 'The book is at the window.', 'Quyển sách ở cửa sổ.', ['The book', 'is at', 'the window.'], ['Quyển sách', 'ở', 'cửa sổ.']),
    W('fridge', 'tủ lạnh', '/frɪdʒ/', '🧊', 'The beer is in the fridge.', 'Bia ở trong tủ lạnh.', ['The beer', 'is in', 'the fridge.'], ['Bia', 'ở trong', 'tủ lạnh.']),
    W('lamp', 'đèn', '/læmp/', '💡', 'The lamp is on the bed.', 'Cái đèn ở trên giường.', ['The lamp', 'is', 'on the bed.'], ['Cái đèn', 'ở', 'trên giường.']),
    W('phone', 'điện thoại', '/foʊn/', '📱', 'The phone is on the table.', 'Điện thoại ở trên cái bàn.', ['The phone', 'is', 'on the table.'], ['Điện thoại', 'ở', 'trên cái bàn.']),
    W('book', 'quyển sách', '/bʊk/', '📖', 'The book is on the chair.', 'Quyển sách ở trên cái ghế.', ['The book', 'is', 'on the chair.'], ['Quyển sách', 'ở', 'trên cái ghế.']),
  ], {
    dialog: [['A', 'Is the phone on the table?', 'Điện thoại có ở trên bàn không?'], ['B', 'No, the phone is on the chair.', 'Không, điện thoại ở trên ghế.'], ['A', 'Is the book in the fridge?', 'Quyển sách có ở trong tủ lạnh không?'], ['B', 'No! The book is on the bed.', 'Không! Quyển sách ở trên giường.']],
    ask: { q: 'Is your phone on the table?', vi: 'Điện thoại của bạn có ở trên bàn không?', sample: 'No, my phone is on the bed. The book is on the table. The lamp is on the chair.' },
  });

  L(7, 'Hành động', '🏃', 'g07', [
    W('sit', 'ngồi', '/sɪt/', '🧘', 'I sit on the chair.', 'Tôi ngồi trên cái ghế.', ['I sit', 'on the chair.'], ['Tôi ngồi', 'trên cái ghế.']),
    W('stand', 'đứng', '/stænd/', '🧍', 'We stand at the door.', 'Chúng tôi đứng ở cửa.', ['We stand', 'at the door.'], ['Chúng tôi đứng', 'ở cửa.']),
    W('run', 'chạy', '/rʌn/', '🏃', 'You run and I jump.', 'Bạn chạy và tôi nhảy.', ['You run', 'and', 'I jump.'], ['Bạn chạy', 'và', 'tôi nhảy.']),
    W('jump', 'nhảy', '/dʒʌmp/', '🦘', 'I jump on the bed.', 'Tôi nhảy trên giường.', ['I jump', 'on the bed.'], ['Tôi nhảy', 'trên giường.']),
    W('walk', 'đi bộ', '/wɔːk/', '🚶', 'We walk to the door.', 'Chúng tôi đi bộ đến cửa.', ['We walk', 'to the door.'], ['Chúng tôi đi bộ', 'đến cửa.']),
    W('eat', 'ăn', '/iːt/', '😋', 'I eat rice.', 'Tôi ăn cơm.', ['I eat', 'rice.'], ['Tôi ăn', 'cơm.']),
    W('drink', 'uống', '/drɪŋk/', '🥤', 'You drink water.', 'Bạn uống nước.', ['You drink', 'water.'], ['Bạn uống', 'nước.']),
    W('sleep', 'ngủ', '/sliːp/', '😴', 'They sleep on the bed.', 'Họ ngủ trên giường.', ['They sleep', 'on the bed.'], ['Họ ngủ', 'trên giường.']),
    W('read', 'đọc', '/riːd/', '📚', 'I read a book.', 'Tôi đọc một quyển sách.', ['I read', 'a book.'], ['Tôi đọc', 'một quyển sách.']),
    W('write', 'viết', '/raɪt/', '✍️', 'You write, I read.', 'Bạn viết, tôi đọc.', ['You write,', 'I read.'], ['Bạn viết,', 'tôi đọc.']),
  ], {
    dialog: [['A', 'I eat rice. You drink water.', 'Tôi ăn cơm. Bạn uống nước.'], ['B', 'Yes, and I read a book.', 'Vâng, và tôi đọc sách.'], ['A', 'We walk to the door.', 'Chúng ta đi bộ đến cửa.'], ['B', 'They sleep on the bed.', 'Họ ngủ trên giường.']],
    ask: { q: 'I eat rice. And you?', vi: 'Tôi ăn cơm. Còn bạn?', sample: 'I eat bread. I drink milk. I read a book.' },
  });

  L(8, 'Động vật', '🐾', 'g08', [
    W('dog', 'con chó', '/dɔːɡ/', '🐶', 'The dog sleeps.', 'Con chó ngủ.', ['The dog', 'sleeps.'], ['Con chó', 'ngủ.']),
    W('cat', 'con mèo', '/kæt/', '🐱', 'The cat sits on the bed.', 'Con mèo ngồi trên giường.', ['The cat', 'sits on the bed.'], ['Con mèo', 'ngồi trên giường.']),
    W('bird', 'con chim', '/bɜːrd/', '🐦', 'The bird eats rice.', 'Con chim ăn cơm.', ['The bird', 'eats rice.'], ['Con chim', 'ăn cơm.']),
    W('fish', 'con cá', '/fɪʃ/', '🐟', 'The fish drinks water.', 'Con cá uống nước.', ['The fish', 'drinks water.'], ['Con cá', 'uống nước.']),
    W('horse', 'con ngựa', '/hɔːrs/', '🐴', 'The horse runs.', 'Con ngựa chạy.', ['The horse', 'runs.'], ['Con ngựa', 'chạy.']),
    W('cow', 'con bò', '/kaʊ/', '🐮', 'The cow drinks milk.', 'Con bò uống sữa.', ['The cow', 'drinks milk.'], ['Con bò', 'uống sữa.']),
    W('pig', 'con heo', '/pɪɡ/', '🐷', 'The pig reads a book.', 'Con heo đọc một quyển sách.', ['The pig', 'reads a book.'], ['Con heo', 'đọc một quyển sách.']),
    W('duck', 'con vịt', '/dʌk/', '🦆', 'The duck jumps.', 'Con vịt nhảy.', ['The duck', 'jumps.'], ['Con vịt', 'nhảy.']),
    W('rabbit', 'con thỏ', '/ˈræbɪt/', '🐰', 'The rabbit sleeps on the couch.', 'Con thỏ ngủ trên đi văng.', ['The rabbit', 'sleeps on the couch.'], ['Con thỏ', 'ngủ trên đi văng.']),
    W('snake', 'con rắn', '/sneɪk/', '🐍', 'The snake walks to the door.', 'Con rắn đi đến cửa.', ['The snake', 'walks to the door.'], ['Con rắn', 'đi đến cửa.']),
  ], {
    dialog: [['A', 'The dog runs to the door.', 'Con chó chạy ra cửa.'], ['B', 'The cat sleeps on the bed.', 'Con mèo ngủ trên giường.'], ['A', 'The bird eats rice.', 'Con chim ăn cơm.'], ['B', 'And the fish drinks water.', 'Còn con cá uống nước.']],
    ask: { q: 'The cat sits on the bed. And the dog?', vi: 'Con mèo ngồi trên giường. Còn con chó?', sample: 'The dog sleeps. The dog runs to the door. The dog eats rice.' },
  });

  L(9, 'Thời tiết', '☀️', 'g09', [
    W('sun', 'mặt trời', '/sʌn/', '☀️', 'There is one sun.', 'Có một mặt trời.', ['There is', 'one sun.'], ['Có', 'một mặt trời.']),
    W('rain', 'mưa', '/reɪn/', '🌧️', 'There is rain in summer.', 'Vào mùa hè có mưa.', ['There is', 'rain', 'in summer.'], ['Vào mùa hè', 'có mưa.']),
    W('cloud', 'đám mây', '/klaʊd/', '☁️', 'There is a cloud.', 'Có một đám mây.', ['There is', 'a cloud.'], ['Có', 'một đám mây.']),
    W('wind', 'gió', '/wɪnd/', '💨', 'There is wind.', 'Có gió.', ['There is', 'wind.'], ['Có', 'gió.']),
    W('snow', 'tuyết', '/snoʊ/', '❄️', 'There is snow in winter.', 'Vào mùa đông có tuyết.', ['There is', 'snow', 'in winter.'], ['Vào mùa đông', 'có tuyết.']),
    W('hot', 'nóng', '/hɒt/', '🥵', 'It is hot.', 'Trời nóng.', ['It is', 'hot.'], ['Trời', 'nóng.']),
    W('cold', 'lạnh', '/koʊld/', '🥶', 'It is cold.', 'Trời lạnh.', ['It is', 'cold.'], ['Trời', 'lạnh.']),
    W('warm', 'ấm', '/wɔːrm/', '🌤️', 'It is warm in summer.', 'Trời ấm vào mùa hè.', ['It is', 'warm', 'in summer.'], ['Trời', 'ấm', 'vào mùa hè.']),
    W('summer', 'mùa hè', '/ˈsʌmər/', '🏖️', 'It is hot in summer.', 'Mùa hè trời nóng.', ['It is', 'hot', 'in summer.'], ['Mùa hè', 'trời nóng.']),
    W('winter', 'mùa đông', '/ˈwɪntər/', '⛄', 'It is cold in winter.', 'Mùa đông trời lạnh.', ['It is', 'cold', 'in winter.'], ['Mùa đông', 'trời lạnh.']),
  ], {
    dialog: [['A', 'It is hot.', 'Trời nóng quá.'], ['B', 'Yes, it is summer.', 'Ừ, đang là mùa hè mà.'], ['A', 'It is cold in winter.', 'Mùa đông thì trời lạnh.'], ['B', 'There is snow in winter.', 'Mùa đông có tuyết.']],
    ask: { q: 'Is it hot or cold?', vi: 'Trời nóng hay lạnh?', sample: 'It is hot. It is summer. There is one sun.' },
  });

  L(10, 'Cơ thể', '🧍', 'g10', [
    W('head', 'đầu', '/hed/', '🧠', 'My head is hot.', 'Đầu tôi nóng.', ['My head', 'is hot.'], ['Đầu tôi', 'nóng.']),
    W('hand', 'bàn tay', '/hænd/', '✋', 'I can write with my hand.', 'Tôi có thể viết bằng tay.', ['I can write', 'with my hand.'], ['Tôi có thể viết', 'bằng tay.']),
    W('eye', 'mắt', '/aɪ/', '👁️', 'My eye is red.', 'Mắt tôi đỏ.', ['My eye', 'is red.'], ['Mắt tôi', 'đỏ.']),
    W('ear', 'tai', '/ɪr/', '👂', 'My ear is on my head.', 'Tai tôi ở trên đầu.', ['My ear', 'is on', 'my head.'], ['Tai tôi', 'ở trên', 'đầu.']),
    W('nose', 'mũi', '/noʊz/', '👃', 'My nose is pink.', 'Mũi tôi màu hồng.', ['My nose', 'is pink.'], ['Mũi tôi', 'màu hồng.']),
    W('mouth', 'miệng', '/maʊθ/', '👄', 'I eat with my mouth.', 'Tôi ăn bằng miệng.', ['I eat', 'with my mouth.'], ['Tôi ăn', 'bằng miệng.']),
    W('leg', 'chân', '/leɡ/', '🦵', 'My leg is on the bed.', 'Chân tôi ở trên giường.', ['My leg', 'is on the bed.'], ['Chân tôi', 'ở trên giường.']),
    W('foot', 'bàn chân', '/fʊt/', '🦶', 'My foot is cold.', 'Bàn chân tôi lạnh.', ['My foot', 'is cold.'], ['Bàn chân tôi', 'lạnh.']),
    W('arm', 'cánh tay', '/ɑːrm/', '💪', 'My arm is hot.', 'Cánh tay tôi nóng.', ['My arm', 'is hot.'], ['Cánh tay tôi', 'nóng.']),
    W('hair', 'tóc', '/her/', '💇', 'My hair is black.', 'Tóc tôi màu đen.', ['My hair', 'is black.'], ['Tóc tôi', 'màu đen.']),
  ], {
    dialog: [['A', 'I can run.', 'Tôi có thể chạy.'], ['B', 'I can jump.', 'Tôi có thể nhảy.'], ['A', 'My foot is cold.', 'Bàn chân tôi lạnh.'], ['B', "Sorry! I can't run.", 'Xin lỗi! Tôi không thể chạy.']],
    ask: { q: 'Can you run?', vi: 'Bạn có thể chạy không?', sample: 'Yes, I can run. I can walk. I can write with my hand.' },
  });

  // Ngữ pháp A0. allow = từ chức năng được phép dùng từ bài này trở đi
  D.grammar.push(
    { id: 'g01', lessonNo: 1, title: 'I am / You are', pattern: 'I am · You are · He / She / It is',
      explain: 'Đứng trước I dùng am. Đứng trước you, we, they dùng are. Đứng trước he, she, it dùng is. Nghĩa là "là".',
      tip: 'I → am\nyou / we / they → are\nhe / she / it → is',
      examples: [{ en: 'I am Lan.', vi: 'Tôi là Lan.' }, { en: 'You are my friend.', vi: 'Bạn là bạn tôi.' }, { en: 'He is my friend.', vi: 'Anh ấy là bạn tôi.' }],
      allow: ['i', 'am', 'you', 'are', 'he', 'is', 'she', 'it', 'we', 'they'] },
    { id: 'g02', lessonNo: 2, title: 'This is / That is', pattern: 'This is … · That is …',
      explain: 'This (này) dùng cho người, vật ở gần. That (kia) dùng cho người, vật ở xa hơn.',
      tip: 'this → đây\nthat → kia',
      examples: [{ en: 'This is my family.', vi: 'Đây là gia đình tôi.' }, { en: 'That is my grandmother.', vi: 'Kia là bà tôi.' }],
      allow: ['this', 'that'] },
    { id: 'g03', lessonNo: 3, title: 'a / an (một)', pattern: 'a + danh từ · an + danh từ',
      explain: 'Trước danh từ bắt đầu bằng phụ âm dùng a (a week). Trước danh từ bắt đầu bằng a, e, i, o, u dùng an (an apple).',
      tip: 'a → một (trước chữ phụ âm)\nan → một (trước a, e, i, o, u)',
      examples: [{ en: 'a week', vi: 'một tuần' }, { en: 'a friend', vi: 'một người bạn' }, { en: 'an apple', vi: 'một quả táo' }],
      allow: ['a', 'an'] },
    { id: 'g04', lessonNo: 4, title: 'It is + màu / tính từ', pattern: 'It is + red, blue…',
      explain: 'It (nó) + is + tính từ để nói màu sắc hoặc đặc điểm của đồ vật.',
      tip: 'it → nó\nIt is red → Nó màu đỏ',
      examples: [{ en: 'It is red.', vi: 'Nó màu đỏ.' }, { en: 'It is black.', vi: 'Nó màu đen.' }],
      allow: [] },
    { id: 'g05', lessonNo: 5, title: 'Danh từ số nhiều (thêm -s)', pattern: 'two apples · three eggs',
      explain: 'Từ 2 cái trở lên thì thêm -s vào danh từ: apple → apples, egg → eggs.',
      tip: '1 cái → không thêm\n2 cái trở lên → thêm -s',
      examples: [{ en: 'two apples', vi: 'hai quả táo' }, { en: 'three eggs', vi: 'ba quả trứng' }, { en: 'two beers', vi: 'hai chai bia' }],
      allow: [] },
    { id: 'g06', lessonNo: 6, title: 'in / on / at', pattern: 'in … · on … · at …',
      explain: 'in = trong (bên trong). on = trên (trên mặt). at = ở (tại một chỗ).',
      tip: 'in → trong\non → trên\nat → ở, tại',
      examples: [{ en: 'The beer is in the fridge.', vi: 'Bia ở trong tủ lạnh.' }, { en: 'The book is on the table.', vi: 'Quyển sách ở trên bàn.' }, { en: 'The phone is at the door.', vi: 'Điện thoại ở cửa.' }],
      allow: ['the', 'in', 'on', 'at'] },
    { id: 'g07', lessonNo: 7, title: 'I / You / We / They + động từ', pattern: 'I eat · You drink · They sleep',
      explain: 'Với I, you, we, they: giữ nguyên động từ, không thêm -s.',
      tip: 'I / you / we / they + động từ\n(không thêm -s)',
      examples: [{ en: 'I eat rice.', vi: 'Tôi ăn cơm.' }, { en: 'They sleep on the bed.', vi: 'Họ ngủ trên giường.' }],
      allow: ['and', 'to'] },
    { id: 'g08', lessonNo: 8, title: 'He / She / It + động từ thêm -s', pattern: 'He runs · She sits · It eats',
      explain: 'Với he, she, it (hoặc một người, một con vật): thêm -s vào động từ. eat → eats, run → runs.',
      tip: 'he / she / it + động từ-s\neat → eats, sit → sits',
      examples: [{ en: 'She sits on the bed.', vi: 'Cô ấy ngồi trên giường.' }, { en: 'The dog runs.', vi: 'Con chó chạy.' }],
      allow: [] },
    { id: 'g09', lessonNo: 9, title: 'There is / There are (có)', pattern: 'There is + 1 cái · There are + nhiều cái',
      explain: 'There is dùng với 1 vật. There are dùng với nhiều vật. Nghĩa là "có".',
      tip: 'There is → có (1 cái)\nThere are → có (nhiều cái)',
      examples: [{ en: 'There is a cloud.', vi: 'Có một đám mây.' }, { en: 'There are two apples.', vi: 'Có hai quả táo.' }],
      allow: ['there'] },
    { id: 'g10', lessonNo: 10, title: "can / can't + động từ", pattern: "I can + động từ · I can't + động từ",
      explain: "can = có thể. can't = không thể. Động từ sau can giữ nguyên.",
      tip: "I can run → tôi có thể chạy\nI can't run → tôi không thể chạy",
      examples: [{ en: 'I can read.', vi: 'Tôi có thể đọc.' }, { en: "I can't sleep.", vi: 'Tôi không thể ngủ.' }],
      allow: ['can', "can't", 'with'] },
  );
})();
