/*
 * CẤP A1 – SƠ CẤP (bài 11–25). Cùng định dạng và quy tắc với a0.js.
 */
(function () {
  const D = (window.COURSE_DATA = window.COURSE_DATA || { lessons: [], grammar: [], stories: [] });
  const W = (en, vi, ipa, emoji, exEn, exVi, enCh, viCh) => ({ en, vi, ipa, emoji, ex: { en: exEn, vi: exVi, enChunks: enCh, viChunks: viCh } });
  const L = (no, title, icon, grammarId, words, more) => D.lessons.push({
    id: 'A1-' + String(no).padStart(2, '0'), no, phase: 'A1', title, icon, grammarId, words,
    extra: more.extra || [], dialog: more.dialog, ask: more.ask,
  });
  const G = (g) => D.grammar.push(g);

  L(11, 'Ngày trong tuần', '📅', 'g11', [
    W('Monday', 'thứ Hai', '/ˈmʌndeɪ/', '🌙', 'Today is Monday.', 'Hôm nay là thứ Hai.', ['Today', 'is', 'Monday.'], ['Hôm nay', 'là', 'thứ Hai.']),
    W('Tuesday', 'thứ Ba', '/ˈtuːzdeɪ/', '🛡️', 'I read a book on Tuesday.', 'Tôi đọc sách vào thứ Ba.', ['I read', 'a book', 'on Tuesday.'], ['Tôi đọc', 'sách', 'vào thứ Ba.']),
    W('Wednesday', 'thứ Tư', '/ˈwenzdeɪ/', '🐫', 'We eat rice on Wednesday.', 'Chúng tôi ăn cơm vào thứ Tư.', ['We eat', 'rice', 'on Wednesday.'], ['Chúng tôi ăn', 'cơm', 'vào thứ Tư.']),
    W('Thursday', 'thứ Năm', '/ˈθɜːrzdeɪ/', '⚡', 'I write on Thursday.', 'Tôi viết vào thứ Năm.', ['I write', 'on Thursday.'], ['Tôi viết', 'vào thứ Năm.']),
    W('Friday', 'thứ Sáu', '/ˈfraɪdeɪ/', '🎉', 'I drink coffee on Friday.', 'Tôi uống cà phê vào thứ Sáu.', ['I drink', 'coffee', 'on Friday.'], ['Tôi uống', 'cà phê', 'vào thứ Sáu.']),
    W('Saturday', 'thứ Bảy', '/ˈsætərdeɪ/', '🪐', 'There is rain on Saturday.', 'Thứ Bảy có mưa.', ['There is', 'rain', 'on Saturday.'], ['Thứ Bảy', 'có', 'mưa.']),
    W('Sunday', 'Chủ nhật', '/ˈsʌndeɪ/', '🌞', 'I sleep on Sunday.', 'Tôi ngủ vào Chủ nhật.', ['I sleep', 'on Sunday.'], ['Tôi ngủ', 'vào Chủ nhật.']),
    W('today', 'hôm nay', '/təˈdeɪ/', '📍', 'It is hot today.', 'Hôm nay trời nóng.', ['It is', 'hot', 'today.'], ['Hôm nay', 'trời', 'nóng.']),
    W('tomorrow', 'ngày mai', '/təˈmɑːroʊ/', '➡️', 'Tomorrow is Sunday.', 'Ngày mai là Chủ nhật.', ['Tomorrow', 'is', 'Sunday.'], ['Ngày mai', 'là', 'Chủ nhật.']),
    W('yesterday', 'hôm qua', '/ˈjestərdeɪ/', '⬅️', 'Yesterday, today and tomorrow.', 'Hôm qua, hôm nay và ngày mai.', ['Yesterday,', 'today', 'and tomorrow.'], ['Hôm qua,', 'hôm nay', 'và ngày mai.']),
  ], {
    dialog: [['A', 'Today is Monday.', 'Hôm nay là thứ Hai.'], ['B', 'Tomorrow is Tuesday.', 'Ngày mai là thứ Ba.'], ['A', 'I read a book on Tuesday.', 'Tôi đọc sách vào thứ Ba.'], ['B', 'I sleep on Sunday!', 'Còn tôi ngủ vào Chủ nhật!']],
    ask: { q: 'What day is it today?', vi: 'Hôm nay là thứ mấy?', sample: 'Today is Monday. Tomorrow is Tuesday. I read a book on Monday.' },
  });

  L(12, 'Thói quen hằng ngày', '⏰', 'g12', [
    W('breakfast', 'bữa sáng', '/ˈbrekfəst/', '🥞', "I eat breakfast at seven o'clock.", 'Tôi ăn sáng lúc bảy giờ.', ['I eat breakfast', "at seven o'clock."], ['Tôi ăn sáng', 'lúc bảy giờ.']),
    W('lunch', 'bữa trưa', '/lʌntʃ/', '🍱', "We eat lunch at one o'clock.", 'Chúng tôi ăn trưa lúc một giờ.', ['We eat lunch', "at one o'clock."], ['Chúng tôi ăn trưa', 'lúc một giờ.']),
    W('dinner', 'bữa tối', '/ˈdɪnər/', '🍝', 'They eat dinner in the evening.', 'Họ ăn tối vào buổi tối.', ['They eat dinner', 'in the evening.'], ['Họ ăn tối', 'vào buổi tối.']),
    W('afternoon', 'buổi chiều', '/ˌæftərˈnuːn/', '🌇', 'I drink tea in the afternoon.', 'Tôi uống trà vào buổi chiều.', ['I drink tea', 'in the afternoon.'], ['Tôi uống trà', 'vào buổi chiều.']),
    W('evening', 'buổi tối', '/ˈiːvnɪŋ/', '🌆', 'My father reads in the evening.', 'Bố tôi đọc sách vào buổi tối.', ['My father reads', 'in the evening.'], ['Bố tôi đọc sách', 'vào buổi tối.']),
    W('night', 'ban đêm', '/naɪt/', '🌃', 'The cat sleeps at night.', 'Con mèo ngủ vào ban đêm.', ['The cat sleeps', 'at night.'], ['Con mèo ngủ', 'vào ban đêm.']),
    W('early', 'sớm', '/ˈɜːrli/', '🐓', 'I get up early.', 'Tôi thức dậy sớm.', ['I get up', 'early.'], ['Tôi thức dậy', 'sớm.']),
    W('late', 'muộn', '/leɪt/', '🐢', 'My brother gets up late.', 'Anh trai tôi thức dậy muộn.', ['My brother', 'gets up', 'late.'], ['Anh trai tôi', 'thức dậy', 'muộn.']),
    W('get up', 'thức dậy', '/ɡet ʌp/', '🛌', "I get up at six o'clock.", 'Tôi thức dậy lúc sáu giờ.', ['I get up', "at six o'clock."], ['Tôi thức dậy', 'lúc sáu giờ.']),
    W("o'clock", 'giờ (đúng)', '/əˈklɑːk/', '🕖', "It is ten o'clock.", 'Bây giờ là mười giờ.', ['It is', "ten o'clock."], ['Bây giờ là', 'mười giờ.']),
  ], {
    extra: ['time'],
    dialog: [['A', "I get up at six o'clock.", 'Tôi dậy lúc sáu giờ.'], ['B', 'I get up late!', 'Tôi thì dậy muộn!'], ['A', "I eat breakfast at seven o'clock.", 'Tôi ăn sáng lúc bảy giờ.'], ['B', "I eat lunch at one o'clock.", 'Tôi ăn trưa lúc một giờ.']],
    ask: { q: 'What time is it?', vi: 'Bây giờ là mấy giờ?', sample: "It is seven o'clock. I get up early. I eat breakfast at seven o'clock." },
  });

  L(13, 'Nghề nghiệp', '💼', 'g13', [
    W('teacher', 'giáo viên', '/ˈtiːtʃər/', '👩‍🏫', 'My mother is a teacher.', 'Mẹ tôi là giáo viên.', ['My mother', 'is', 'a teacher.'], ['Mẹ tôi', 'là', 'giáo viên.']),
    W('doctor', 'bác sĩ', '/ˈdɑːktər/', '👨‍⚕️', 'He is a doctor.', 'Anh ấy là bác sĩ.', ['He is', 'a doctor.'], ['Anh ấy là', 'bác sĩ.']),
    W('student', 'học sinh', '/ˈstuːdnt/', '🧑‍🎓', 'I am a student.', 'Tôi là học sinh.', ['I am', 'a student.'], ['Tôi là', 'học sinh.']),
    W('nurse', 'y tá', '/nɜːrs/', '👩‍⚕️', 'She is a nurse.', 'Cô ấy là y tá.', ['She is', 'a nurse.'], ['Cô ấy là', 'y tá.']),
    W('farmer', 'nông dân', '/ˈfɑːrmər/', '👨‍🌾', 'My grandfather is a farmer.', 'Ông tôi là nông dân.', ['My grandfather', 'is', 'a farmer.'], ['Ông tôi', 'là', 'nông dân.']),
    W('driver', 'tài xế', '/ˈdraɪvər/', '🚕', 'My father is a driver.', 'Bố tôi là tài xế.', ['My father', 'is', 'a driver.'], ['Bố tôi', 'là', 'tài xế.']),
    W('cook', 'đầu bếp, nấu ăn', '/kʊk/', '👨‍🍳', 'My brother is a cook.', 'Anh trai tôi là đầu bếp.', ['My brother', 'is', 'a cook.'], ['Anh trai tôi', 'là', 'đầu bếp.']),
    W('singer', 'ca sĩ', '/ˈsɪŋər/', '🎤', 'My sister is a singer.', 'Chị gái tôi là ca sĩ.', ['My sister', 'is', 'a singer.'], ['Chị gái tôi', 'là', 'ca sĩ.']),
    W('worker', 'công nhân', '/ˈwɜːrkər/', '👷', 'They are workers.', 'Họ là công nhân.', ['They are', 'workers.'], ['Họ là', 'công nhân.']),
    W('job', 'nghề nghiệp', '/dʒɑːb/', '💼', 'What is your job?', 'Bạn làm nghề gì?', ['What is', 'your job?'], ['Bạn làm', 'nghề gì?']),
  ], {
    dialog: [['A', 'What is your job?', 'Bạn làm nghề gì?'], ['B', 'I am a teacher.', 'Tôi là giáo viên.'], ['A', 'My mother is a doctor.', 'Mẹ tôi là bác sĩ.'], ['B', 'My father is a driver.', 'Bố tôi là tài xế.']],
    ask: { q: 'What is your job?', vi: 'Bạn làm nghề gì?', sample: 'I am a student. My mother is a teacher. My father is a driver.' },
  });

  L(14, 'Nơi chốn', '🏙️', 'g14', [
    W('school', 'trường học', '/skuːl/', '🏫', 'I go to school on Monday.', 'Tôi đi học vào thứ Hai.', ['I go', 'to school', 'on Monday.'], ['Tôi đi', 'học', 'vào thứ Hai.']),
    W('hospital', 'bệnh viện', '/ˈhɑːspɪtl/', '🏥', 'The doctor goes to the hospital.', 'Bác sĩ đến bệnh viện.', ['The doctor', 'goes to', 'the hospital.'], ['Bác sĩ', 'đến', 'bệnh viện.']),
    W('market', 'chợ', '/ˈmɑːrkɪt/', '🛒', 'My mother goes to the market.', 'Mẹ tôi đi chợ.', ['My mother', 'goes to', 'the market.'], ['Mẹ tôi', 'đi', 'chợ.']),
    W('park', 'công viên', '/pɑːrk/', '🌳', 'We walk in the park.', 'Chúng tôi đi bộ trong công viên.', ['We walk', 'in the park.'], ['Chúng tôi đi bộ', 'trong công viên.']),
    W('shop', 'cửa hàng', '/ʃɑːp/', '🏪', 'The shop is on the street.', 'Cửa hàng ở trên phố.', ['The shop', 'is', 'on the street.'], ['Cửa hàng', 'ở', 'trên phố.']),
    W('bank', 'ngân hàng', '/bæŋk/', '🏦', 'My father goes to the bank on Friday.', 'Bố tôi đến ngân hàng vào thứ Sáu.', ['My father', 'goes to the bank', 'on Friday.'], ['Bố tôi', 'đến ngân hàng', 'vào thứ Sáu.']),
    W('restaurant', 'nhà hàng', '/ˈrestərɑːnt/', '🍜', 'We eat dinner at a restaurant.', 'Chúng tôi ăn tối ở nhà hàng.', ['We eat dinner', 'at a restaurant.'], ['Chúng tôi ăn tối', 'ở nhà hàng.']),
    W('street', 'đường phố', '/striːt/', '🛣️', 'There is a dog on the street.', 'Có một con chó trên đường.', ['There is', 'a dog', 'on the street.'], ['Có', 'một con chó', 'trên đường.']),
    W('home', 'nhà', '/hoʊm/', '🏡', "I go home at five o'clock.", 'Tôi về nhà lúc năm giờ.', ['I go home', "at five o'clock."], ['Tôi về nhà', 'lúc năm giờ.']),
    W('city', 'thành phố', '/ˈsɪti/', '🌆', 'There is a park in the city.', 'Có một công viên trong thành phố.', ['There is', 'a park', 'in the city.'], ['Có', 'một công viên', 'trong thành phố.']),
  ], {
    dialog: [['A', 'I go to school on Monday.', 'Tôi đi học vào thứ Hai.'], ['B', 'My mother goes to the market.', 'Mẹ tôi đi chợ.'], ['A', 'We walk in the park on Sunday.', 'Chủ nhật chúng tôi đi dạo công viên.'], ['B', "I go home at five o'clock.", 'Tôi về nhà lúc năm giờ.']],
    ask: { q: 'What is in your city?', vi: 'Thành phố của bạn có gì?', sample: 'There is a park in my city. There is a school. There is a hospital.' },
  });

  L(15, 'Quần áo', '👕', 'g15', [
    W('shirt', 'áo sơ mi', '/ʃɜːrt/', '👔', 'This is my white shirt.', 'Đây là áo sơ mi trắng của tôi.', ['This is', 'my white shirt.'], ['Đây là', 'áo sơ mi trắng của tôi.']),
    W('dress', 'váy liền', '/dres/', '👗', 'Her dress is pink.', 'Váy của cô ấy màu hồng.', ['Her dress', 'is pink.'], ['Váy của cô ấy', 'màu hồng.']),
    W('shoe', 'chiếc giày', '/ʃuː/', '👟', 'These are my shoes.', 'Đây là đôi giày của tôi.', ['These are', 'my shoes.'], ['Đây là', 'đôi giày của tôi.']),
    W('hat', 'cái mũ', '/hæt/', '👒', 'His hat is black.', 'Mũ của anh ấy màu đen.', ['His hat', 'is black.'], ['Mũ của anh ấy', 'màu đen.']),
    W('coat', 'áo khoác', '/koʊt/', '🧥', 'I wear a coat in winter.', 'Tôi mặc áo khoác vào mùa đông.', ['I wear', 'a coat', 'in winter.'], ['Tôi mặc', 'áo khoác', 'vào mùa đông.']),
    W('sock', 'chiếc tất', '/sɑːk/', '🧦', 'Those are my socks.', 'Kia là đôi tất của tôi.', ['Those are', 'my socks.'], ['Kia là', 'đôi tất của tôi.']),
    W('jeans', 'quần bò', '/dʒiːnz/', '👖', 'My jeans are blue.', 'Quần bò của tôi màu xanh dương.', ['My jeans', 'are blue.'], ['Quần bò của tôi', 'màu xanh dương.']),
    W('bag', 'cái túi', '/bæɡ/', '👜', 'The bag is on the chair.', 'Cái túi ở trên ghế.', ['The bag', 'is', 'on the chair.'], ['Cái túi', 'ở', 'trên ghế.']),
    W('clothes', 'quần áo', '/kloʊz/', '👚', 'Her clothes are in the bag.', 'Quần áo của cô ấy ở trong túi.', ['Her clothes', 'are', 'in the bag.'], ['Quần áo của cô ấy', 'ở', 'trong túi.']),
    W('wear', 'mặc, đội', '/wer/', '🧣', 'We wear hats in summer.', 'Chúng tôi đội mũ vào mùa hè.', ['We wear', 'hats', 'in summer.'], ['Chúng tôi đội', 'mũ', 'vào mùa hè.']),
  ], {
    dialog: [['A', 'These are my shoes.', 'Đây là đôi giày của tôi.'], ['B', 'Those are my socks.', 'Kia là đôi tất của tôi.'], ['A', 'Her dress is pink.', 'Váy của cô ấy màu hồng.'], ['B', 'His hat is black.', 'Mũ của anh ấy màu đen.']],
    ask: { q: 'What is in your bag?', vi: 'Trong túi của bạn có gì?', sample: 'There is a book in my bag. There is a phone. There is a shirt.' },
  });

  L(16, 'Sở thích', '⚽', 'g16', [
    W('like', 'thích', '/laɪk/', '❤️', 'I like swimming.', 'Tôi thích bơi.', ['I like', 'swimming.'], ['Tôi thích', 'bơi.']),
    W('music', 'âm nhạc', '/ˈmjuːzɪk/', '🎵', 'I like music.', 'Tôi thích âm nhạc.', ['I like', 'music.'], ['Tôi thích', 'âm nhạc.']),
    W('sport', 'thể thao', '/spɔːrt/', '🏅', 'Football is my sport.', 'Bóng đá là môn thể thao của tôi.', ['Football is', 'my sport.'], ['Bóng đá là', 'môn thể thao của tôi.']),
    W('football', 'bóng đá', '/ˈfʊtbɔːl/', '⚽', 'They play football on Saturday.', 'Họ chơi bóng đá vào thứ Bảy.', ['They play', 'football', 'on Saturday.'], ['Họ chơi', 'bóng đá', 'vào thứ Bảy.']),
    W('game', 'trò chơi', '/ɡeɪm/', '🎮', 'My brother likes games.', 'Anh trai tôi thích trò chơi.', ['My brother', 'likes games.'], ['Anh trai tôi', 'thích trò chơi.']),
    W('movie', 'bộ phim', '/ˈmuːvi/', '🎬', 'We like movies.', 'Chúng tôi thích phim.', ['We like', 'movies.'], ['Chúng tôi thích', 'phim.']),
    W('song', 'bài hát', '/sɔːŋ/', '🎶', 'This song is good.', 'Bài hát này hay.', ['This song', 'is good.'], ['Bài hát này', 'hay.']),
    W('dance', 'nhảy múa', '/dæns/', '💃', 'She likes dancing.', 'Cô ấy thích nhảy múa.', ['She likes', 'dancing.'], ['Cô ấy thích', 'nhảy múa.']),
    W('swim', 'bơi', '/swɪm/', '🏊', 'I swim in summer.', 'Tôi bơi vào mùa hè.', ['I swim', 'in summer.'], ['Tôi bơi', 'vào mùa hè.']),
    W('play', 'chơi', '/pleɪ/', '🕹️', 'The cat likes playing.', 'Con mèo thích chơi đùa.', ['The cat', 'likes playing.'], ['Con mèo', 'thích chơi đùa.']),
  ], {
    dialog: [['A', 'I like music.', 'Tôi thích âm nhạc.'], ['B', 'I like swimming.', 'Tôi thích bơi.'], ['A', 'My brother likes games.', 'Anh trai tôi thích trò chơi.'], ['B', 'We play football on Saturday.', 'Chúng tôi chơi bóng đá vào thứ Bảy.']],
    ask: { q: 'Is football your sport?', vi: 'Bóng đá có phải môn thể thao của bạn không?', sample: 'Yes, football is my sport. I like football. I play football on Sunday.' },
  });

  L(17, 'Cảm xúc', '😊', 'g17', [
    W('happy', 'vui vẻ', '/ˈhæpi/', '😊', 'I am happy today.', 'Hôm nay tôi vui.', ['I am', 'happy', 'today.'], ['Hôm nay', 'tôi', 'vui.']),
    W('sad', 'buồn', '/sæd/', '😢', 'She is not sad.', 'Cô ấy không buồn.', ['She is', 'not', 'sad.'], ['Cô ấy', 'không', 'buồn.']),
    W('angry', 'tức giận', '/ˈæŋɡri/', '😠', 'My father is angry.', 'Bố tôi đang tức giận.', ['My father', 'is', 'angry.'], ['Bố tôi', 'đang', 'tức giận.']),
    W('tired', 'mệt', '/ˈtaɪərd/', '😫', 'We are tired at night.', 'Chúng tôi mệt vào ban đêm.', ['We are', 'tired', 'at night.'], ['Chúng tôi', 'mệt', 'vào ban đêm.']),
    W('hungry', 'đói', '/ˈhʌŋɡri/', '🍔', 'The dog is hungry.', 'Con chó đói.', ['The dog', 'is', 'hungry.'], ['Con chó', 'đói.']),
    W('thirsty', 'khát', '/ˈθɜːrsti/', '💦', 'I am thirsty. Water, please.', 'Tôi khát. Làm ơn cho nước.', ['I am thirsty.', 'Water, please.'], ['Tôi khát.', 'Làm ơn cho nước.']),
    W('bored', 'chán', '/bɔːrd/', '🥱', 'They are not bored.', 'Họ không chán.', ['They are', 'not', 'bored.'], ['Họ', 'không', 'chán.']),
    W('scared', 'sợ', '/skerd/', '😨', 'The cat is scared of the dog.', 'Con mèo sợ con chó.', ['The cat', 'is scared', 'of the dog.'], ['Con mèo', 'sợ', 'con chó.']),
    W('sick', 'ốm', '/sɪk/', '🤒', 'My sister is sick today.', 'Hôm nay chị tôi bị ốm.', ['My sister', 'is sick', 'today.'], ['Hôm nay', 'chị tôi', 'bị ốm.']),
    W('fine', 'khỏe', '/faɪn/', '👍', 'I am fine, thank you.', 'Tôi khỏe, cảm ơn bạn.', ['I am fine,', 'thank you.'], ['Tôi khỏe,', 'cảm ơn bạn.']),
  ], {
    extra: ['of', 'how'],
    dialog: [['A', 'Hello! How are you?', 'Xin chào! Bạn khỏe không?'], ['B', 'I am fine, thank you.', 'Tôi khỏe, cảm ơn bạn.'], ['A', "I'm not fine. I am tired.", 'Tôi không khỏe. Tôi mệt.'], ['B', 'I am sorry. Water, please?', 'Tôi tiếc quá. Uống chút nước nhé?']],
    ask: { q: 'How are you today?', vi: 'Hôm nay bạn thế nào?', sample: 'I am fine, thank you. I am happy today. I am not tired.' },
  });

  L(18, 'Phương tiện', '🚌', 'g18', [
    W('car', 'ô tô', '/kɑːr/', '🚗', 'My father goes to the bank by car.', 'Bố tôi đến ngân hàng bằng ô tô.', ['My father', 'goes to the bank', 'by car.'], ['Bố tôi', 'đến ngân hàng', 'bằng ô tô.']),
    W('bus', 'xe buýt', '/bʌs/', '🚌', 'I go to school by bus.', 'Tôi đi học bằng xe buýt.', ['I go', 'to school', 'by bus.'], ['Tôi đi', 'học', 'bằng xe buýt.']),
    W('bike', 'xe đạp', '/baɪk/', '🚲', 'She goes to the park by bike.', 'Cô ấy đến công viên bằng xe đạp.', ['She goes', 'to the park', 'by bike.'], ['Cô ấy đến', 'công viên', 'bằng xe đạp.']),
    W('train', 'tàu hỏa', '/treɪn/', '🚆', 'We travel by train.', 'Chúng tôi đi du lịch bằng tàu hỏa.', ['We travel', 'by train.'], ['Chúng tôi đi du lịch', 'bằng tàu hỏa.']),
    W('plane', 'máy bay', '/pleɪn/', '✈️', 'They go to the city by plane.', 'Họ đến thành phố bằng máy bay.', ['They go', 'to the city', 'by plane.'], ['Họ đến', 'thành phố', 'bằng máy bay.']),
    W('boat', 'thuyền', '/boʊt/', '⛵', 'There is a boat on the water.', 'Có một chiếc thuyền trên mặt nước.', ['There is', 'a boat', 'on the water.'], ['Có', 'một chiếc thuyền', 'trên mặt nước.']),
    W('taxi', 'xe taxi', '/ˈtæksi/', '🚖', 'The taxi is at the door.', 'Xe taxi ở trước cửa.', ['The taxi', 'is', 'at the door.'], ['Xe taxi', 'ở', 'trước cửa.']),
    W('motorbike', 'xe máy', '/ˈmoʊtərbaɪk/', '🏍️', 'My brother goes to the market by motorbike.', 'Anh trai tôi đi chợ bằng xe máy.', ['My brother', 'goes to the market', 'by motorbike.'], ['Anh trai tôi', 'đi chợ', 'bằng xe máy.']),
    W('ticket', 'vé', '/ˈtɪkɪt/', '🎫', 'Two tickets, please.', 'Làm ơn cho hai vé.', ['Two tickets,', 'please.'], ['Làm ơn cho', 'hai vé.']),
    W('travel', 'đi du lịch', '/ˈtrævl/', '🧳', 'We travel in summer.', 'Chúng tôi đi du lịch vào mùa hè.', ['We travel', 'in summer.'], ['Chúng tôi đi du lịch', 'vào mùa hè.']),
  ], {
    dialog: [['A', 'I go to school by bus.', 'Tôi đi học bằng xe buýt.'], ['B', 'I go to school by bike.', 'Tôi đi học bằng xe đạp.'], ['A', 'My father goes by car.', 'Bố tôi đi bằng ô tô.'], ['B', 'We travel by train in summer.', 'Mùa hè chúng tôi đi du lịch bằng tàu hỏa.']],
    ask: { q: 'You go to school by bus?', vi: 'Bạn đi học bằng xe buýt à?', sample: 'No, I go to school by bike. My sister goes by bus. My father goes by car.' },
  });

  L(19, 'Mua sắm', '🛍️', 'g19', [
    W('buy', 'mua', '/baɪ/', '🛍️', 'I buy bread at the market.', 'Tôi mua bánh mì ở chợ.', ['I buy', 'bread', 'at the market.'], ['Tôi mua', 'bánh mì', 'ở chợ.']),
    W('sell', 'bán', '/sel/', '🏷️', 'They sell shoes in the shop.', 'Họ bán giày trong cửa hàng.', ['They sell', 'shoes', 'in the shop.'], ['Họ bán', 'giày', 'trong cửa hàng.']),
    W('money', 'tiền', '/ˈmʌni/', '💵', 'My money is in the bag.', 'Tiền của tôi ở trong túi.', ['My money', 'is', 'in the bag.'], ['Tiền của tôi', 'ở', 'trong túi.']),
    W('price', 'giá', '/praɪs/', '💲', 'The price is good.', 'Giá này tốt.', ['The price', 'is good.'], ['Giá này', 'tốt.']),
    W('cheap', 'rẻ', '/tʃiːp/', '🪙', 'This hat is cheap.', 'Cái mũ này rẻ.', ['This hat', 'is cheap.'], ['Cái mũ này', 'rẻ.']),
    W('expensive', 'đắt', '/ɪkˈspensɪv/', '💎', 'That car is expensive.', 'Chiếc ô tô kia đắt.', ['That car', 'is expensive.'], ['Chiếc ô tô kia', 'đắt.']),
    W('pay', 'trả tiền', '/peɪ/', '💳', 'We pay at the shop.', 'Chúng tôi trả tiền ở cửa hàng.', ['We pay', 'at the shop.'], ['Chúng tôi trả tiền', 'ở cửa hàng.']),
    W('cash', 'tiền mặt', '/kæʃ/', '💴', 'My mother pays in cash.', 'Mẹ tôi trả bằng tiền mặt.', ['My mother', 'pays', 'in cash.'], ['Mẹ tôi', 'trả', 'bằng tiền mặt.']),
    W('how much', 'bao nhiêu (tiền)', '/haʊ mʌtʃ/', '❓', 'How much is this dress?', 'Cái váy này bao nhiêu tiền?', ['How much', 'is', 'this dress?'], ['Cái váy này', 'bao nhiêu', 'tiền?']),
    W('want', 'muốn', '/wɑːnt/', '🙋', 'I want two apples.', 'Tôi muốn hai quả táo.', ['I want', 'two apples.'], ['Tôi muốn', 'hai quả táo.']),
  ], {
    dialog: [['A', 'How much is this hat?', 'Cái mũ này bao nhiêu tiền?'], ['B', 'It is cheap.', 'Nó rẻ thôi.'], ['A', 'How much are these shoes?', 'Đôi giày này bao nhiêu tiền?'], ['B', 'They are expensive.', 'Chúng đắt đấy.']],
    ask: { q: 'Is your phone cheap or expensive?', vi: 'Điện thoại của bạn rẻ hay đắt?', sample: "My phone is cheap. My bag is cheap. My father's car is expensive." },
  });

  L(20, 'Câu hỏi', '🤔', 'g20', [
    W('where', 'ở đâu', '/wer/', '📍', 'Where is my phone?', 'Điện thoại của tôi ở đâu?', ['Where is', 'my phone?'], ['Điện thoại của tôi', 'ở đâu?']),
    W('when', 'khi nào', '/wen/', '🕒', 'When do you get up?', 'Bạn thức dậy khi nào?', ['When do you', 'get up?'], ['Bạn thức dậy', 'khi nào?']),
    W('who', 'ai', '/huː/', '👤', 'Who is your teacher?', 'Giáo viên của bạn là ai?', ['Who is', 'your teacher?'], ['Giáo viên của bạn', 'là ai?']),
    W('why', 'tại sao', '/waɪ/', '🤷', 'Why are you sad?', 'Tại sao bạn buồn?', ['Why are you', 'sad?'], ['Tại sao', 'bạn buồn?']),
    W('which', 'cái nào', '/wɪtʃ/', '👉', 'Which bag is your bag?', 'Cái túi nào là túi của bạn?', ['Which bag', 'is', 'your bag?'], ['Cái túi nào', 'là', 'túi của bạn?']),
    W('question', 'câu hỏi', '/ˈkwestʃən/', '⁉️', 'This is a good question.', 'Đây là một câu hỏi hay.', ['This is', 'a good question.'], ['Đây là', 'một câu hỏi hay.']),
    W('answer', 'câu trả lời', '/ˈænsər/', '💬', 'What is the answer?', 'Câu trả lời là gì?', ['What is', 'the answer?'], ['Câu trả lời', 'là gì?']),
    W('ask', 'hỏi', '/æsk/', '🙋‍♀️', 'The students ask the teacher.', 'Các học sinh hỏi giáo viên.', ['The students', 'ask', 'the teacher.'], ['Các học sinh', 'hỏi', 'giáo viên.']),
    W('know', 'biết', '/noʊ/', '💭', 'I know the answer.', 'Tôi biết câu trả lời.', ['I know', 'the answer.'], ['Tôi biết', 'câu trả lời.']),
    W('understand', 'hiểu', '/ˌʌndərˈstænd/', '💡', 'Do you understand?', 'Bạn có hiểu không?', ['Do you', 'understand?'], ['Bạn có', 'hiểu không?']),
  ], {
    dialog: [['A', 'Where is my phone?', 'Điện thoại của tôi đâu?'], ['B', 'It is on the table.', 'Nó ở trên bàn.'], ['A', 'Do you know the answer?', 'Bạn có biết câu trả lời không?'], ['B', 'Yes, I know the answer.', 'Có, tôi biết câu trả lời.']],
    ask: { q: 'Where do you go on Sunday?', vi: 'Chủ nhật bạn đi đâu?', sample: 'I go to the park on Sunday. I go to the market. I swim in summer.' },
  });

  L(21, 'Trường học', '🎒', 'g21', [
    W('pen', 'bút mực', '/pen/', '🖊️', 'I write with a pen.', 'Tôi viết bằng bút mực.', ['I write', 'with a pen.'], ['Tôi viết', 'bằng bút mực.']),
    W('pencil', 'bút chì', '/ˈpensl/', '✏️', 'My pencil is in the bag.', 'Bút chì của tôi ở trong cặp.', ['My pencil', 'is', 'in the bag.'], ['Bút chì của tôi', 'ở', 'trong cặp.']),
    W('notebook', 'quyển vở', '/ˈnoʊtbʊk/', '📓', 'This is my English notebook.', 'Đây là vở tiếng Anh của tôi.', ['This is', 'my English notebook.'], ['Đây là', 'vở tiếng Anh của tôi.']),
    W('classroom', 'lớp học', '/ˈklæsruːm/', '🪧', 'There are ten students in the classroom.', 'Có mười học sinh trong lớp học.', ['There are', 'ten students', 'in the classroom.'], ['Có', 'mười học sinh', 'trong lớp học.']),
    W('homework', 'bài tập về nhà', '/ˈhoʊmwɜːrk/', '📝', "I don't like homework.", 'Tôi không thích bài tập về nhà.', ["I don't like", 'homework.'], ['Tôi không thích', 'bài tập về nhà.']),
    W('lesson', 'bài học', '/ˈlesn/', '📒', "The lesson is at eight o'clock.", 'Bài học bắt đầu lúc tám giờ.', ['The lesson', "is at eight o'clock."], ['Bài học bắt đầu', 'lúc tám giờ.']),
    W('test', 'bài kiểm tra', '/test/', '💯', 'The test is on Friday.', 'Bài kiểm tra vào thứ Sáu.', ['The test', 'is', 'on Friday.'], ['Bài kiểm tra', 'vào', 'thứ Sáu.']),
    W('learn', 'học', '/lɜːrn/', '🎓', 'I learn English at school.', 'Tôi học tiếng Anh ở trường.', ['I learn', 'English', 'at school.'], ['Tôi học', 'tiếng Anh', 'ở trường.']),
    W('teach', 'dạy', '/tiːtʃ/', '👨‍🏫', 'My mother teaches English.', 'Mẹ tôi dạy tiếng Anh.', ['My mother', 'teaches', 'English.'], ['Mẹ tôi', 'dạy', 'tiếng Anh.']),
    W('English', 'tiếng Anh', '/ˈɪŋɡlɪʃ/', '🇬🇧', "He doesn't know English.", 'Anh ấy không biết tiếng Anh.', ["He doesn't know", 'English.'], ['Anh ấy không biết', 'tiếng Anh.']),
  ], {
    dialog: [['A', 'Do you like English?', 'Bạn có thích tiếng Anh không?'], ['B', 'Yes, I like English.', 'Có, tôi thích tiếng Anh.'], ['A', "I don't like homework.", 'Tôi không thích bài tập về nhà.'], ['B', 'The test is on Friday!', 'Thứ Sáu có bài kiểm tra đấy!']],
    ask: { q: 'Do you like homework?', vi: 'Bạn có thích bài tập về nhà không?', sample: "No, I don't like homework. I like English. I learn English at school." },
  });

  L(22, 'Đồ ăn hằng ngày', '🍗', 'g22', [
    W('chicken', 'thịt gà', '/ˈtʃɪkɪn/', '🍗', 'I want some chicken.', 'Tôi muốn một ít thịt gà.', ['I want', 'some chicken.'], ['Tôi muốn', 'một ít thịt gà.']),
    W('meat', 'thịt', '/miːt/', '🥩', "There isn't any meat in the fridge.", 'Trong tủ lạnh không có chút thịt nào.', ["There isn't", 'any meat', 'in the fridge.'], ['Trong tủ lạnh', 'không có', 'chút thịt nào.']),
    W('vegetable', 'rau', '/ˈvedʒtəbl/', '🥦', 'Vegetables are good.', 'Rau rất tốt.', ['Vegetables', 'are good.'], ['Rau', 'rất tốt.']),
    W('fruit', 'trái cây', '/fruːt/', '🍇', 'Do you want some fruit?', 'Bạn có muốn ăn chút trái cây không?', ['Do you want', 'some fruit?'], ['Bạn có muốn ăn', 'chút trái cây không?']),
    W('banana', 'chuối', '/bəˈnænə/', '🍌', 'The bananas are yellow.', 'Những quả chuối màu vàng.', ['The bananas', 'are yellow.'], ['Những quả chuối', 'màu vàng.']),
    W('cake', 'bánh ngọt', '/keɪk/', '🍰', 'There is some cake on the table.', 'Có một ít bánh ngọt trên bàn.', ['There is', 'some cake', 'on the table.'], ['Có', 'một ít bánh ngọt', 'trên bàn.']),
    W('soup', 'súp', '/suːp/', '🍲', 'My grandmother cooks soup.', 'Bà tôi nấu súp.', ['My grandmother', 'cooks soup.'], ['Bà tôi', 'nấu súp.']),
    W('salt', 'muối', '/sɔːlt/', '🧂', "There isn't any salt.", 'Không có chút muối nào.', ["There isn't", 'any salt.'], ['Không có', 'chút muối nào.']),
    W('sugar', 'đường', '/ˈʃʊɡər/', '🍬', 'Tea with sugar, please.', 'Làm ơn cho trà có đường.', ['Tea', 'with sugar,', 'please.'], ['Làm ơn cho', 'trà', 'có đường.']),
    W('sandwich', 'bánh mì kẹp', '/ˈsænwɪtʃ/', '🥪', 'I eat a chicken sandwich.', 'Tôi ăn bánh mì kẹp thịt gà.', ['I eat', 'a chicken sandwich.'], ['Tôi ăn', 'bánh mì kẹp thịt gà.']),
  ], {
    dialog: [['A', 'Is there any milk?', 'Có sữa không?'], ['B', "No, there isn't any milk.", 'Không, hết sữa rồi.'], ['A', 'I want some cake.', 'Tôi muốn một ít bánh ngọt.'], ['B', 'There is some cake on the table.', 'Có bánh ngọt trên bàn đấy.']],
    ask: { q: 'What do you eat in the evening?', vi: 'Buổi tối bạn ăn gì?', sample: 'I eat rice and chicken. I eat some vegetables. I drink water.' },
  });

  L(23, 'Ngoại hình và tính cách', '🧑', 'g23', [
    W('tall', 'cao', '/tɔːl/', '🦒', 'My father is tall.', 'Bố tôi cao.', ['My father', 'is tall.'], ['Bố tôi', 'cao.']),
    W('short', 'thấp, ngắn', '/ʃɔːrt/', '🐭', 'My sister has short hair.', 'Chị tôi có mái tóc ngắn.', ['My sister', 'has', 'short hair.'], ['Chị tôi', 'có', 'mái tóc ngắn.']),
    W('young', 'trẻ', '/jʌŋ/', '🌱', 'My mother is young.', 'Mẹ tôi còn trẻ.', ['My mother', 'is young.'], ['Mẹ tôi', 'còn trẻ.']),
    W('beautiful', 'đẹp', '/ˈbjuːtɪfl/', '✨', 'She has beautiful eyes.', 'Cô ấy có đôi mắt đẹp.', ['She has', 'beautiful eyes.'], ['Cô ấy có', 'đôi mắt đẹp.']),
    W('kind', 'tốt bụng', '/kaɪnd/', '🤗', 'My teacher is kind.', 'Thầy giáo của tôi tốt bụng.', ['My teacher', 'is kind.'], ['Thầy giáo của tôi', 'tốt bụng.']),
    W('funny', 'hài hước', '/ˈfʌni/', '😂', 'My brother is funny.', 'Anh trai tôi hài hước.', ['My brother', 'is funny.'], ['Anh trai tôi', 'hài hước.']),
    W('strong', 'khỏe mạnh', '/strɔːŋ/', '🏋️', 'The horse is strong.', 'Con ngựa khỏe mạnh.', ['The horse', 'is strong.'], ['Con ngựa', 'khỏe mạnh.']),
    W('long', 'dài', '/lɔːŋ/', '📏', 'I have long hair.', 'Tôi có mái tóc dài.', ['I have', 'long hair.'], ['Tôi có', 'mái tóc dài.']),
    W('smart', 'thông minh', '/smɑːrt/', '🤓', 'The student is smart.', 'Cậu học sinh thông minh.', ['The student', 'is smart.'], ['Cậu học sinh', 'thông minh.']),
    W('thin', 'gầy', '/θɪn/', '🥢', 'The cat is thin.', 'Con mèo gầy.', ['The cat', 'is thin.'], ['Con mèo', 'gầy.']),
  ], {
    dialog: [['A', 'My sister is tall.', 'Chị gái tôi cao.'], ['B', 'She has long hair.', 'Chị ấy có mái tóc dài.'], ['A', 'My brother is funny.', 'Anh trai tôi hài hước.'], ['B', 'He is kind and smart.', 'Anh ấy tốt bụng và thông minh.']],
    ask: { q: 'Who is your friend?', vi: 'Bạn thân của bạn là ai?', sample: 'My friend is Nam. He is tall and funny. He has short hair.' },
  });

  L(24, 'Đang làm gì?', '🎧', 'g24', [
    W('watch', 'xem', '/wɑːtʃ/', '📺', 'I am watching a movie.', 'Tôi đang xem phim.', ['I am', 'watching', 'a movie.'], ['Tôi đang', 'xem', 'phim.']),
    W('listen', 'nghe', '/ˈlɪsn/', '🎧', 'She is listening to music.', 'Cô ấy đang nghe nhạc.', ['She is', 'listening', 'to music.'], ['Cô ấy đang', 'nghe', 'nhạc.']),
    W('speak', 'nói', '/spiːk/', '🗣️', 'We are speaking English.', 'Chúng tôi đang nói tiếng Anh.', ['We are', 'speaking', 'English.'], ['Chúng tôi đang', 'nói', 'tiếng Anh.']),
    W('clean', 'lau dọn', '/kliːn/', '🧹', 'My mother is cleaning the table.', 'Mẹ tôi đang lau bàn.', ['My mother', 'is cleaning', 'the table.'], ['Mẹ tôi', 'đang lau', 'bàn.']),
    W('wash', 'rửa', '/wɑːʃ/', '🧼', 'He is washing his hands.', 'Anh ấy đang rửa tay.', ['He is', 'washing', 'his hands.'], ['Anh ấy đang', 'rửa', 'tay.']),
    W('open', 'mở', '/ˈoʊpən/', '📂', 'Please open the door.', 'Làm ơn mở cửa.', ['Please', 'open', 'the door.'], ['Làm ơn', 'mở', 'cửa.']),
    W('close', 'đóng', '/kloʊz/', '🔒', 'Close the window, please.', 'Làm ơn đóng cửa sổ.', ['Close', 'the window,', 'please.'], ['Làm ơn', 'đóng', 'cửa sổ.']),
    W('help', 'giúp đỡ', '/help/', '🤝', 'I am helping my grandmother.', 'Tôi đang giúp bà.', ['I am', 'helping', 'my grandmother.'], ['Tôi đang', 'giúp', 'bà.']),
    W('wait', 'chờ đợi', '/weɪt/', '⏳', 'They are waiting for the bus.', 'Họ đang chờ xe buýt.', ['They are', 'waiting', 'for the bus.'], ['Họ đang', 'chờ', 'xe buýt.']),
    W('call', 'gọi điện', '/kɔːl/', '📞', 'I am calling my mother.', 'Tôi đang gọi điện cho mẹ.', ['I am', 'calling', 'my mother.'], ['Tôi đang', 'gọi điện', 'cho mẹ.']),
  ], {
    dialog: [['A', 'What are you doing?', 'Bạn đang làm gì vậy?'], ['B', 'I am watching a movie.', 'Tôi đang xem phim.'], ['A', 'My sister is listening to music.', 'Em gái tôi đang nghe nhạc.'], ['B', 'We are waiting for the bus.', 'Chúng tôi đang chờ xe buýt.']],
    ask: { q: 'What are you doing now?', vi: 'Bây giờ bạn đang làm gì?', sample: 'I am speaking English. I am learning English. I am sitting on a chair.' },
  });

  L(25, 'Thời gian và quá khứ', '🎂', 'g25', [
    W('hour', 'giờ, tiếng', '/ˈaʊər/', '⏱️', 'I sleep eight hours at night.', 'Tôi ngủ tám tiếng vào ban đêm.', ['I sleep', 'eight hours', 'at night.'], ['Tôi ngủ', 'tám tiếng', 'vào ban đêm.']),
    W('minute', 'phút', '/ˈmɪnɪt/', '⌛', 'Wait a minute, please.', 'Làm ơn chờ một phút.', ['Wait', 'a minute,', 'please.'], ['Làm ơn', 'chờ', 'một phút.']),
    W('month', 'tháng', '/mʌnθ/', '📆', 'There are four weeks in a month.', 'Một tháng có bốn tuần.', ['There are', 'four weeks', 'in a month.'], ['Một tháng', 'có', 'bốn tuần.']),
    W('birthday', 'sinh nhật', '/ˈbɜːrθdeɪ/', '🎂', 'Yesterday was my birthday.', 'Hôm qua là sinh nhật của tôi.', ['Yesterday', 'was', 'my birthday.'], ['Hôm qua', 'là', 'sinh nhật của tôi.']),
    W('party', 'bữa tiệc', '/ˈpɑːrti/', '🥳', 'The party was on Saturday.', 'Bữa tiệc diễn ra vào thứ Bảy.', ['The party', 'was', 'on Saturday.'], ['Bữa tiệc', 'diễn ra', 'vào thứ Bảy.']),
    W('holiday', 'kỳ nghỉ', '/ˈhɑːlədeɪ/', '🌴', 'We were on holiday last week.', 'Tuần trước chúng tôi đi nghỉ.', ['We were', 'on holiday', 'last week.'], ['Tuần trước', 'chúng tôi', 'đi nghỉ.']),
    W('weekend', 'cuối tuần', '/ˈwiːkend/', '🎈', 'I was at home at the weekend.', 'Cuối tuần tôi ở nhà.', ['I was', 'at home', 'at the weekend.'], ['Cuối tuần', 'tôi', 'ở nhà.']),
    W('last', 'vừa qua, trước', '/læst/', '⏮️', 'It was cold last winter.', 'Mùa đông năm ngoái trời lạnh.', ['It was', 'cold', 'last winter.'], ['Mùa đông năm ngoái', 'trời', 'lạnh.']),
    W('ago', 'cách đây', '/əˈɡoʊ/', '🕰️', 'I was a student two years ago.', 'Hai năm trước tôi là học sinh.', ['I was', 'a student', 'two years ago.'], ['Hai năm trước', 'tôi', 'là học sinh.']),
    W('busy', 'bận', '/ˈbɪzi/', '🐝', 'My father was busy yesterday.', 'Hôm qua bố tôi bận.', ['My father', 'was busy', 'yesterday.'], ['Hôm qua', 'bố tôi', 'bận.']),
  ], {
    dialog: [['A', 'Where were you yesterday?', 'Hôm qua bạn ở đâu?'], ['B', 'I was at home.', 'Tôi ở nhà.'], ['A', 'Yesterday was my birthday!', 'Hôm qua là sinh nhật tôi đấy!'], ['B', 'Happy birthday!', 'Chúc mừng sinh nhật!']],
    ask: { q: 'Where were you last weekend?', vi: 'Cuối tuần trước bạn ở đâu?', sample: 'I was at home. I was with my family. We were happy.' },
  });

  G({ id: 'g11', lessonNo: 11, title: 'on + thứ trong tuần', pattern: 'on Monday · on Sunday',
    explain: 'Dùng on trước các thứ trong tuần (vào thứ…). Tên thứ luôn viết hoa chữ cái đầu.',
    tip: 'on Monday → vào thứ Hai\non Sunday → vào Chủ nhật\nTên thứ viết hoa',
    examples: [{ en: 'I read a book on Tuesday.', vi: 'Tôi đọc sách vào thứ Ba.' }, { en: 'I sleep on Sunday.', vi: 'Tôi ngủ vào Chủ nhật.' }], allow: [] });
  G({ id: 'g12', lessonNo: 12, title: 'at + giờ · in the morning', pattern: "at seven o'clock · in the evening · at night",
    explain: 'Giờ cụ thể dùng at (lúc). Buổi trong ngày dùng in the (in the morning, in the afternoon, in the evening). Riêng ban đêm dùng at night.',
    tip: "at + giờ → lúc …\nin the morning → vào buổi sáng\nat night → vào ban đêm",
    examples: [{ en: "I get up at six o'clock.", vi: 'Tôi thức dậy lúc sáu giờ.' }, { en: 'I drink tea in the afternoon.', vi: 'Tôi uống trà vào buổi chiều.' }], allow: [] });
  G({ id: 'g13', lessonNo: 13, title: 'a / an + nghề nghiệp', pattern: 'He is a doctor · They are workers',
    explain: 'Nói nghề của một người thì cần a hoặc an trước tên nghề. Nhiều người thì bỏ a/an và thêm -s.',
    tip: 'I am a student\nHe is a doctor\nThey are workers',
    examples: [{ en: 'He is a doctor.', vi: 'Anh ấy là bác sĩ.' }, { en: 'They are workers.', vi: 'Họ là công nhân.' }], allow: [] });
  G({ id: 'g14', lessonNo: 14, title: 'go to + nơi chốn', pattern: 'I go to school · She goes to the market',
    explain: 'go to = đi đến. Với he, she, it dùng goes. Riêng home không cần to: go home (về nhà).',
    tip: 'I go to school\nShe goes to the market\ngo home (không có to)',
    examples: [{ en: 'I go to school on Monday.', vi: 'Tôi đi học vào thứ Hai.' }, { en: 'My mother goes to the market.', vi: 'Mẹ tôi đi chợ.' }], allow: ['go'] });
  G({ id: 'g15', lessonNo: 15, title: 'These are / Those are', pattern: 'This is → These are · That is → Those are',
    explain: 'this, that dùng cho 1 vật. these (những … này) và those (những … kia) dùng cho nhiều vật. Thêm: her (của cô ấy), his (của anh ấy).',
    tip: 'This is my shoe → These are my shoes\nThat is my sock → Those are my socks',
    examples: [{ en: 'These are my shoes.', vi: 'Đây là đôi giày của tôi.' }, { en: 'Those are my socks.', vi: 'Kia là đôi tất của tôi.' }], allow: ['these', 'those', 'her', 'his', 'our', 'their'] });
  G({ id: 'g16', lessonNo: 16, title: 'like + V-ing', pattern: 'I like music · I like swimming · She likes dancing',
    explain: 'Sau like dùng danh từ (I like music) hoặc động từ thêm -ing (I like swimming). Với he, she, it dùng likes.',
    tip: 'like + danh từ\nlike + động từ-ing\nhe / she → likes',
    examples: [{ en: 'I like swimming.', vi: 'Tôi thích bơi.' }, { en: 'She likes dancing.', vi: 'Cô ấy thích nhảy múa.' }], allow: [] });
  G({ id: 'g17', lessonNo: 17, title: 'am / is / are + not', pattern: 'I am not tired · She is not sad',
    explain: "Thêm not sau am/is/are để nói \"không\". Viết gọn: is not = isn't, are not = aren't, I am = I'm.",
    tip: "I am not → I'm not\nis not → isn't\nare not → aren't",
    examples: [{ en: 'She is not sad.', vi: 'Cô ấy không buồn.' }, { en: 'They are not bored.', vi: 'Họ không chán.' }], allow: ['not', "isn't", "aren't", "i'm"] });
  G({ id: 'g18', lessonNo: 18, title: 'by + phương tiện', pattern: 'by bus · by car · on foot',
    explain: 'Đi bằng phương tiện gì thì dùng by + tên phương tiện, không có a hay the. Đi bộ nói là on foot.',
    tip: 'by bus → bằng xe buýt\nby car → bằng ô tô\non foot → đi bộ',
    examples: [{ en: 'I go to school by bus.', vi: 'Tôi đi học bằng xe buýt.' }, { en: 'We travel by train.', vi: 'Chúng tôi đi du lịch bằng tàu hỏa.' }], allow: ['by'] });
  G({ id: 'g19', lessonNo: 19, title: 'How much is / are …?', pattern: 'How much is this hat? · How much are these shoes?',
    explain: 'Hỏi giá một món: How much is + vật số ít? Hỏi giá nhiều món: How much are + vật số nhiều?',
    tip: 'How much is this hat?\nHow much are these shoes?',
    examples: [{ en: 'How much is this dress?', vi: 'Cái váy này bao nhiêu tiền?' }, { en: 'How much are these shoes?', vi: 'Đôi giày này bao nhiêu tiền?' }], allow: [] });
  G({ id: 'g20', lessonNo: 20, title: 'Câu hỏi với do / does', pattern: 'Do you …? · Where do you …? · Does she …?',
    explain: 'Hỏi với động từ thường: dùng do (I, you, we, they) hoặc does (he, she, it) ở đầu câu hoặc sau từ để hỏi. Sau does, động từ không thêm -s.',
    tip: 'Do you like music?\nWhere do you go?\nDoes she know?',
    examples: [{ en: 'Do you understand?', vi: 'Bạn có hiểu không?' }, { en: 'When do you get up?', vi: 'Bạn thức dậy khi nào?' }], allow: ['do', 'does'] });
  G({ id: 'g21', lessonNo: 21, title: "don't / doesn't + động từ", pattern: "I don't like … · He doesn't know …",
    explain: "Câu phủ định với động từ thường: I, you, we, they dùng don't; he, she, it dùng doesn't. Động từ sau đó giữ nguyên.",
    tip: "I don't like homework\nHe doesn't know English\ndon't = do not",
    examples: [{ en: "I don't like homework.", vi: 'Tôi không thích bài tập về nhà.' }, { en: "He doesn't know English.", vi: 'Anh ấy không biết tiếng Anh.' }], allow: ["don't", "doesn't"] });
  G({ id: 'g22', lessonNo: 22, title: 'some / any', pattern: 'some: câu khẳng định · any: câu phủ định, câu hỏi',
    explain: 'some (một ít) dùng trong câu khẳng định. any dùng trong câu phủ định và câu hỏi.',
    tip: "There is some cake\nThere isn't any salt\nIs there any milk?",
    examples: [{ en: 'There is some cake on the table.', vi: 'Có một ít bánh ngọt trên bàn.' }, { en: "There isn't any salt.", vi: 'Không có chút muối nào.' }], allow: ['some', 'any'] });
  G({ id: 'g23', lessonNo: 23, title: 'have / has (có)', pattern: 'I have … · She has …',
    explain: 'have = có. I, you, we, they dùng have. He, she, it dùng has.',
    tip: 'I have long hair\nShe has short hair',
    examples: [{ en: 'I have long hair.', vi: 'Tôi có mái tóc dài.' }, { en: 'She has beautiful eyes.', vi: 'Cô ấy có đôi mắt đẹp.' }], allow: ['have', 'has'] });
  G({ id: 'g24', lessonNo: 24, title: 'am / is / are + V-ing (đang …)', pattern: 'I am watching · She is listening',
    explain: 'Nói việc đang xảy ra lúc này: am/is/are + động từ thêm -ing. swim → swimming, dance → dancing.',
    tip: 'I am + động từ-ing\nhe / she / it is + động từ-ing\nyou / we / they are + động từ-ing',
    examples: [{ en: 'I am watching a movie.', vi: 'Tôi đang xem phim.' }, { en: 'They are waiting for the bus.', vi: 'Họ đang chờ xe buýt.' }], allow: ['for', 'now'] });
  G({ id: 'g25', lessonNo: 25, title: 'was / were (quá khứ)', pattern: 'I / he / she / it was · you / we / they were',
    explain: 'Nói về quá khứ: am, is → was; are → were. Hay đi với yesterday, last week, two years ago.',
    tip: 'I was busy yesterday\nThey were at home\nlast week · two years ago',
    examples: [{ en: 'I was busy yesterday.', vi: 'Hôm qua tôi bận.' }, { en: 'We were on holiday last week.', vi: 'Tuần trước chúng tôi đi nghỉ.' }], allow: ['was', 'were', "wasn't", "weren't"] });
})();
