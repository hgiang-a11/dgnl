/*
 * CẤP B1 – TRUNG CẤP (bài 56–85). Tạo tự động bởi scripts/build-content.mjs từ data/excel.json và data/noi-dung/ — không sửa tay.
 */
(function () {
  const D = (window.COURSE_DATA = window.COURSE_DATA || { lessons: [], grammar: [] });
  const W = (en, vi, ipa, emoji, exEn, exVi, enCh, viCh) => ({ en, vi, ipa, emoji, ex: { en: exEn, vi: exVi, enChunks: enCh, viChunks: viCh } });
  const L = (no, title, icon, grammarId, words, more) => D.lessons.push({
    id: 'B1-' + String(no).padStart(2, '0'), no, phase: 'B1', title, icon, grammarId, words,
    extra: more.extra || [], dialog: more.dialog, ask: more.ask, review: !!more.review,
  });
  const G = (g) => D.grammar.push(g);

  L(56, 'Tính cách', '🧠', 'g56', [
    W('honest', 'trung thực', '/ˈɑːnəst/', '😇', 'My father is an honest man.', 'Bố tôi là một người trung thực.', ['My father', 'is', 'an honest man.'], ['Bố tôi', 'là', 'một người trung thực.']),
    W('lazy', 'lười biếng', '/ˈleɪzi/', '🦥', 'The cat is too lazy to catch mice.', 'Con mèo quá lười để bắt chuột.', ['The cat', 'is too lazy', 'to catch mice.'], ['Con mèo', 'quá lười', 'để bắt chuột.']),
    W('shy', 'nhút nhát', '/ʃaɪ/', '🙈', "Lan is shy, so she doesn't talk a lot.", 'Lan nhút nhát nên cô bé không nói nhiều.', ['Lan is shy,', "so she doesn't", 'talk a lot.'], ['Lan nhút nhát', 'nên cô bé', 'không nói nhiều.']),
    W('brave', 'dũng cảm', '/breɪv/', '🦸', "The brave girl didn't cry at the dentist.", 'Cô bé dũng cảm không khóc ở chỗ nha sĩ.', ['The brave girl', "didn't cry", 'at the dentist.'], ['Cô bé dũng cảm', 'không khóc', 'ở chỗ nha sĩ.']),
    W('polite', 'lịch sự', '/pəˈlaɪt/', '🙇', 'It is polite to say "please".', 'Nói "làm ơn" là lịch sự.', ['It is polite', 'to say "please".'], ['Nói "làm ơn"', 'là lịch sự.']),
    W('rude', 'thô lỗ', '/ruːd/', '😤', 'It is rude to shout at a waiter.', 'Quát người phục vụ là thô lỗ.', ['It is rude', 'to shout', 'at a waiter.'], ['Quát', 'người phục vụ', 'là thô lỗ.']),
    W('patient', 'kiên nhẫn', '/ˈpeɪʃənt/', '⏳', 'Our teacher is always patient with us.', 'Cô giáo luôn kiên nhẫn với chúng tôi.', ['Our teacher', 'is always patient', 'with us.'], ['Cô giáo', 'luôn kiên nhẫn', 'với chúng tôi.']),
    W('friendly', 'thân thiện', '/ˈfrendli/', '👋', 'My neighbors are very friendly.', 'Hàng xóm của tôi rất thân thiện.', ['My neighbors', 'are very friendly.'], ['Hàng xóm của tôi', 'rất thân thiện.']),
    W('selfish', 'ích kỷ', '/ˈselfɪʃ/', '😒', "Don't be selfish! Give your brother some cake.", 'Đừng ích kỷ! Cho em con ít bánh đi.', ["Don't be selfish!", 'Give your brother', 'some cake.'], ['Đừng ích kỷ!', 'Cho em con', 'ít bánh đi.']),
    W('generous', 'hào phóng', '/ˈdʒenərəs/', '🤲', 'My grandfather is generous with his money.', 'Ông tôi rất hào phóng về tiền bạc.', ['My grandfather', 'is generous', 'with his money.'], ['Ông tôi', 'rất hào phóng', 'về tiền bạc.']),
  ], {
    extra: ['important', 'first'],
    dialog: [['A', "Why didn't you say hello to Mai?", 'Sao bạn không chào Mai?'], ['B', 'It is hard for me to talk first. I am too shy.', 'Mình khó mở lời trước lắm. Mình nhát quá.'], ['A', 'But it is important to be friendly!', 'Nhưng thân thiện là điều quan trọng mà!'], ['B', 'I know. Tomorrow I will be brave and say hello.', 'Mình biết. Mai mình sẽ dũng cảm chào bạn ấy.']],
    ask: { q: 'Is it important to be polite?', vi: 'Lịch sự có quan trọng không?', sample: 'Yes, it is important to be polite. It is good to say "thank you", and it is rude to shout.' },
  });

  L(57, 'Cảm xúc', '😲', 'g57', [
    W('excited', 'hào hứng, phấn khích', '/ɪkˈsaɪtəd/', '🤩', 'The children are excited because it is Christmas.', 'Bọn trẻ háo hức vì là lễ Giáng sinh.', ['The children', 'are excited', 'because it is Christmas.'], ['Bọn trẻ', 'háo hức', 'vì là lễ Giáng sinh.']),
    W('worried', 'lo lắng', '/ˈwɜːrid/', '😟', 'My mother is worried because I am late.', 'Mẹ tôi lo lắng vì tôi về muộn.', ['My mother', 'is worried', 'because I am late.'], ['Mẹ tôi', 'lo lắng', 'vì tôi về muộn.']),
    W('nervous', 'hồi hộp, căng thẳng', '/ˈnɜːrvəs/', '😬', 'I am always nervous in an exam.', 'Tôi luôn hồi hộp trong phòng thi.', ['I am always', 'nervous', 'in an exam.'], ['Tôi luôn', 'hồi hộp', 'trong phòng thi.']),
    W('proud', 'tự hào', '/praʊd/', '😌', 'My father is proud of me.', 'Bố tôi tự hào về tôi.', ['My father', 'is proud', 'of me.'], ['Bố tôi', 'tự hào', 'về tôi.']),
    W('surprised', 'ngạc nhiên', '/sərˈpraɪzd/', '😲', 'We were surprised by the news.', 'Chúng tôi đã ngạc nhiên vì tin đó.', ['We were', 'surprised', 'by the news.'], ['Chúng tôi đã', 'ngạc nhiên', 'vì tin đó.']),
    W('disappointed', 'thất vọng', '/ˌdɪsəˈpɔɪntɪd/', '😞', 'He is disappointed because our team played badly.', 'Anh ấy thất vọng vì đội chúng tôi chơi dở.', ['He is disappointed', 'because our team', 'played badly.'], ['Anh ấy thất vọng', 'vì đội chúng tôi', 'chơi dở.']),
    W('jealous', 'ghen tị', '/ˈdʒeləs/', '😾', 'My dog is jealous of the new cat.', 'Con chó của tôi ghen tị với con mèo mới.', ['My dog', 'is jealous', 'of the new cat.'], ['Con chó của tôi', 'ghen tị', 'với con mèo mới.']),
    W('lonely', 'cô đơn', '/ˈloʊnli/', '🧍', 'The old man is lonely, so he has a dog.', 'Ông cụ cô đơn nên ông nuôi một con chó.', ['The old man', 'is lonely,', 'so he has a dog.'], ['Ông cụ', 'cô đơn', 'nên ông nuôi một con chó.']),
    W('embarrassed', 'xấu hổ, ngượng', '/ɪmˈberəst/', '😳', "I was embarrassed because I didn't know her name.", 'Tôi ngượng vì tôi không biết tên cô ấy.', ['I was embarrassed', "because I didn't know", 'her name.'], ['Tôi ngượng', 'vì tôi không biết', 'tên cô ấy.']),
    W('confused', 'bối rối', '/kənˈfjuːzd/', '😕', 'The tourist is confused by the map.', 'Vị khách du lịch bối rối vì tấm bản đồ.', ['The tourist', 'is confused', 'by the map.'], ['Vị khách du lịch', 'bối rối', 'vì tấm bản đồ.']),
  ], {
    extra: ['boring', 'exciting', 'surprising', 'confusing', 'tiring', 'news', 'by'],
    dialog: [['A', 'You look worried. Is it the exam?', 'Trông bạn lo lắng thế. Vì kỳ thi à?'], ['B', 'Yes, I am very nervous. The last test was confusing.', 'Ừ, mình hồi hộp lắm. Bài kiểm tra lần trước rối quá.'], ['A', "I have some exciting news. There isn't an exam today!", 'Mình có tin vui đây. Hôm nay không thi!'], ['B', 'Now I am surprised, and I am very happy!', 'Bất ngờ quá, mà mình vui lắm!']],
    ask: { q: 'When are you nervous?', vi: 'Khi nào bạn thấy hồi hộp?', sample: 'I am nervous in an exam. I am excited at Christmas, and I am bored in long lessons.' },
  });

  L(58, 'Họ hàng', '👨‍👩‍👧‍👦', 'g58', [
    W('relationship', 'mối quan hệ', '/riˈleɪʃənʃɪp/', '🤝', 'She has a good relationship with her neighbors.', 'Cô ấy có mối quan hệ tốt với hàng xóm.', ['She has', 'a good relationship', 'with her neighbors.'], ['Cô ấy có', 'mối quan hệ tốt', 'với hàng xóm.']),
    W('couple', 'cặp đôi, vợ chồng', '/ˈkʌpl/', '👫', 'The old couple next to us has three dogs.', 'Cặp vợ chồng già cạnh nhà tôi nuôi ba con chó.', ['The old couple', 'next to us', 'has three dogs.'], ['Cặp vợ chồng già', 'cạnh nhà tôi', 'nuôi ba con chó.']),
    W('husband', 'chồng', '/ˈhʌzbənd/', '🤵', 'Her husband is a pilot who works at night.', 'Chồng cô ấy là phi công làm việc ban đêm.', ['Her husband', 'is a pilot', 'who works at night.'], ['Chồng cô ấy', 'là phi công', 'làm việc ban đêm.']),
    W('wife', 'vợ', '/waɪf/', '👰', 'His wife bought him a new suit.', 'Vợ anh ấy đã mua cho anh ấy một bộ vest mới.', ['His wife', 'bought him', 'a new suit.'], ['Vợ anh ấy', 'đã mua cho anh ấy', 'một bộ vest mới.']),
    W('cousin', 'anh chị em họ', '/ˈkʌzn/', '🧑', 'I have a cousin who plays the violin.', 'Tôi có một người anh họ biết chơi vĩ cầm.', ['I have a cousin', 'who plays', 'the violin.'], ['Tôi có một người anh họ', 'biết chơi', 'vĩ cầm.']),
    W('uncle', 'chú, bác, cậu', '/ˈʌŋkl/', '🧔', 'My uncle has a truck that is very old.', 'Chú tôi có một chiếc xe tải rất cũ.', ['My uncle', 'has a truck', 'that is very old.'], ['Chú tôi', 'có một chiếc xe tải', 'rất cũ.']),
    W('aunt', 'cô, dì, thím', '/ænt/', '👩', 'My aunt gave me a postcard.', 'Dì tôi đã tặng tôi một tấm bưu thiếp.', ['My aunt', 'gave me', 'a postcard.'], ['Dì tôi', 'đã tặng tôi', 'một tấm bưu thiếp.']),
    W('nephew', 'cháu trai (con của anh chị em)', '/ˈnefjuː/', '👦', 'Her nephew wants to be a police officer.', 'Cháu trai của cô ấy muốn làm cảnh sát.', ['Her nephew', 'wants to be', 'a police officer.'], ['Cháu trai của cô ấy', 'muốn làm', 'cảnh sát.']),
    W('niece', 'cháu gái (con của anh chị em)', '/niːs/', '👧', 'My niece is the girl in the yellow dress.', 'Cháu gái tôi là cô bé mặc váy vàng.', ['My niece', 'is the girl', 'in the yellow dress.'], ['Cháu gái tôi', 'là cô bé', 'mặc váy vàng.']),
    W('relative', 'họ hàng', '/ˈrelətɪv/', '👪', 'A lot of relatives came to the wedding.', 'Rất nhiều họ hàng đã đến đám cưới.', ['A lot of relatives', 'came', 'to the wedding.'], ['Rất nhiều họ hàng', 'đã đến', 'đám cưới.']),
  ], {
    extra: ['who', 'which', 'that'],
    dialog: [['A', 'Who is the woman that is talking to your mother?', 'Người phụ nữ đang nói chuyện với mẹ bạn là ai vậy?'], ['B', 'She is my aunt. The man who is eating cake is her husband.', 'Đó là dì mình. Người đàn ông đang ăn bánh là chồng dì.'], ['A', 'And the girl with the balloon?', 'Còn cô bé cầm bóng bay?'], ['B', 'She is my cousin. She took the balloon that I wanted!', 'Đó là em họ mình. Nó lấy mất quả bóng bay mình thích!']],
    ask: { q: 'Do you have a relative who is funny?', vi: 'Bạn có người họ hàng nào vui tính không?', sample: 'Yes, I have an uncle who is very funny. He has a hat that is bigger than his head!' },
  });

  L(59, 'Các giai đoạn cuộc đời', '👶', 'g59', [
    W('birth', 'sự ra đời', '/bɜːrθ/', '👶', "The baby's birth was a happy day for us.", 'Ngày em bé ra đời là một ngày vui với chúng tôi.', ["The baby's birth", 'was a happy day', 'for us.'], ['Ngày em bé ra đời', 'là một ngày vui', 'với chúng tôi.']),
    W('childhood', 'tuổi thơ', '/ˈtʃaɪldhʊd/', '🧸', 'In my childhood, I used to climb trees.', 'Hồi tuổi thơ, tôi thường trèo cây.', ['In my childhood,', 'I used to', 'climb trees.'], ['Hồi tuổi thơ,', 'tôi thường', 'trèo cây.']),
    W('teenager', 'thiếu niên', '/ˈtiːneɪdʒər/', '🧑‍🎤', 'Teenagers often talk on their phones.', 'Thiếu niên hay nói chuyện qua điện thoại.', ['Teenagers', 'often talk', 'on their phones.'], ['Thiếu niên', 'hay nói chuyện', 'qua điện thoại.']),
    W('youth', 'tuổi trẻ, thanh niên', '/juːθ/', '🏃', 'In his youth, my grandfather used to be a soldier.', 'Thời trẻ, ông tôi từng là lính.', ['In his youth,', 'my grandfather', 'used to be a soldier.'], ['Thời trẻ,', 'ông tôi', 'từng là lính.']),
    W('marriage', 'hôn nhân', '/ˈmerɪdʒ/', '💒', 'They have a long and happy marriage.', 'Họ có một cuộc hôn nhân dài lâu và hạnh phúc.', ['They have', 'a long and happy', 'marriage.'], ['Họ có', 'một cuộc hôn nhân', 'dài lâu và hạnh phúc.']),
    W('divorce', 'việc ly hôn', '/dɪˈvɔːrs/', '💔', 'Their divorce was very hard for the children.', 'Việc ly hôn của họ rất khó khăn với bọn trẻ.', ['Their divorce', 'was very hard', 'for the children.'], ['Việc ly hôn của họ', 'rất khó khăn', 'với bọn trẻ.']),
    W('retirement', 'việc nghỉ hưu', '/riˈtaɪərmənt/', '🪴', 'My father wants to travel in his retirement.', 'Bố tôi muốn đi du lịch khi nghỉ hưu.', ['My father', 'wants to travel', 'in his retirement.'], ['Bố tôi', 'muốn đi du lịch', 'khi nghỉ hưu.']),
    W('generation', 'thế hệ', '/ˌdʒenəˈreɪʃn/', '👨‍👩‍👧', 'There are three generations in our home.', 'Có ba thế hệ trong nhà chúng tôi.', ['There are', 'three generations', 'in our home.'], ['Có', 'ba thế hệ', 'trong nhà chúng tôi.']),
    W('funeral', 'đám tang', '/ˈfjuːnərəl/', '🕯️', 'Everyone wore black at the funeral.', 'Mọi người đều mặc đồ đen ở đám tang.', ['Everyone', 'wore black', 'at the funeral.'], ['Mọi người', 'đều mặc đồ đen', 'ở đám tang.']),
    W('death', 'cái chết', '/deθ/', '🕊️', "The dog's death was very sad for the family.", 'Cái chết của chú chó khiến cả nhà rất buồn.', ["The dog's death", 'was very sad', 'for the family.'], ['Cái chết của chú chó', 'khiến cả nhà', 'rất buồn.']),
  ], {
    extra: ['used to', 'use to'],
    dialog: [['A', 'Grandfather, did you use to have a phone?', 'Ông ơi, ngày xưa ông có điện thoại không ạ?'], ['B', "No, we used to walk to our friends' homes.", 'Không, ngày xưa các ông hay đi bộ đến nhà bạn.'], ['A', 'Was it boring?', 'Có chán không ạ?'], ['B', 'No! My generation used to talk and laugh a lot.', 'Không đâu! Thế hệ của ông hay trò chuyện và cười nhiều lắm.']],
    ask: { q: 'What did you use to do in your childhood?', vi: 'Hồi nhỏ bạn hay làm gì?', sample: 'I used to play with my cousins. We used to swim in the river every summer.' },
  });

  L(60, 'Văn phòng', '🗂️', 'g60', [
    W('office', 'văn phòng', '/ˈɔːfɪs/', '🏢', 'Everyone has left the office.', 'Mọi người đã rời văn phòng.', ['Everyone', 'has left', 'the office.'], ['Mọi người', 'đã rời', 'văn phòng.']),
    W('desk', 'bàn làm việc', '/desk/', '🪑', 'There are three cups of coffee on his desk.', 'Có ba tách cà phê trên bàn làm việc của anh ấy.', ['There are', 'three cups of coffee', 'on his desk.'], ['Có', 'ba tách cà phê', 'trên bàn làm việc của anh ấy.']),
    W('meeting', 'cuộc họp', '/ˈmiːtɪŋ/', '👥', 'The meeting was long and boring.', 'Cuộc họp vừa dài vừa chán.', ['The meeting', 'was long', 'and boring.'], ['Cuộc họp', 'vừa dài', 'vừa chán.']),
    W('boss', 'sếp, chủ', '/bɑːs/', '🧑‍💼', 'My boss has changed the schedule.', 'Sếp tôi đã đổi lịch trình.', ['My boss', 'has changed', 'the schedule.'], ['Sếp tôi', 'đã đổi', 'lịch trình.']),
    W('colleague', 'đồng nghiệp', '/ˈkɑːliɡ/', '🙋', 'My colleagues have bought me a cake.', 'Các đồng nghiệp đã mua cho tôi một cái bánh.', ['My colleagues', 'have bought me', 'a cake.'], ['Các đồng nghiệp', 'đã mua cho tôi', 'một cái bánh.']),
    W('document', 'tài liệu, giấy tờ', '/ˈdɑːkjəment/', '📃', "I have read the document, but I don't understand it.", 'Tôi đã đọc tài liệu nhưng tôi không hiểu nó.', ['I have read', 'the document,', "but I don't understand it."], ['Tôi đã đọc', 'tài liệu', 'nhưng tôi không hiểu nó.']),
    W('file', 'tập tin, hồ sơ', '/faɪl/', '📁', 'She has put the file on your desk.', 'Cô ấy đã đặt tập hồ sơ lên bàn của bạn.', ['She has put', 'the file', 'on your desk.'], ['Cô ấy đã đặt', 'tập hồ sơ', 'lên bàn của bạn.']),
    W('schedule', 'lịch trình', '/ˈskedʒʊl/', '🗓️', 'My schedule is full this week.', 'Tuần này lịch trình của tôi kín rồi.', ['My schedule', 'is full', 'this week.'], ['Tuần này', 'lịch trình của tôi', 'kín rồi.']),
    W('deadline', 'hạn chót', '/ˈdedlaɪn/', '⏰', 'The deadline is tomorrow, so we have to work hard.', 'Hạn chót là ngày mai nên chúng tôi phải làm việc chăm chỉ.', ['The deadline', 'is tomorrow,', 'so we have to work hard.'], ['Hạn chót', 'là ngày mai', 'nên chúng tôi phải làm việc chăm chỉ.']),
    W('photocopier', 'máy photocopy', '/ˈfoʊtoʊkɑːpiər/', '🖨️', 'Someone has put coffee on the photocopier!', 'Ai đó đã để cà phê lên máy photocopy!', ['Someone', 'has put coffee', 'on the photocopier!'], ['Ai đó', 'đã để cà phê', 'lên máy photocopy!']),
  ], {
    extra: ['finished', 'changed', 'found', 'sent'],
    dialog: [['A', 'Have you finished the document?', 'Bạn làm xong tài liệu chưa?'], ['B', "No, I haven't. The boss has changed the deadline.", 'Chưa. Sếp đổi hạn chót rồi.'], ['A', 'Good! When is it now?', 'Tốt quá! Giờ là khi nào?'], ['B', 'It is in ten minutes!', 'Mười phút nữa!']],
    ask: { q: 'Have you done your homework today?', vi: 'Hôm nay bạn đã làm bài tập về nhà chưa?', sample: 'Yes, I have. I have written two pages, and I have read an English book.' },
  });

  L(61, 'Xin việc', '📄', 'g61', [
    W('resume', 'sơ yếu lý lịch', '/ˈrezəmeɪ/', '📄', 'I have sent my resume to five offices.', 'Tôi đã gửi sơ yếu lý lịch đến năm văn phòng.', ['I have sent', 'my resume', 'to five offices.'], ['Tôi đã gửi', 'sơ yếu lý lịch', 'đến năm văn phòng.']),
    W('interview', 'cuộc phỏng vấn', '/ˈɪntərvjuː/', '🎙️', 'She has a job interview tomorrow morning.', 'Sáng mai cô ấy có cuộc phỏng vấn xin việc.', ['She has', 'a job interview', 'tomorrow morning.'], ['Sáng mai', 'cô ấy có', 'cuộc phỏng vấn xin việc.']),
    W('salary', 'tiền lương', '/ˈsæləri/', '💰', 'The salary is good, but the job is boring.', 'Tiền lương thì tốt nhưng công việc lại chán.', ['The salary is good,', 'but the job', 'is boring.'], ['Tiền lương thì tốt', 'nhưng công việc', 'lại chán.']),
    W('experience', 'kinh nghiệm, trải nghiệm', '/ɪkˈspɪriəns/', '🧗', 'He has ten years of experience.', 'Anh ấy có mười năm kinh nghiệm.', ['He has', 'ten years of', 'experience.'], ['Anh ấy có', 'mười năm', 'kinh nghiệm.']),
    W('skill', 'kỹ năng', '/skɪl/', '🛠️', 'Computer skills are important for this job.', 'Kỹ năng máy tính rất quan trọng với công việc này.', ['Computer skills', 'are important', 'for this job.'], ['Kỹ năng máy tính', 'rất quan trọng', 'với công việc này.']),
    W('employee', 'nhân viên', '/emˈplɔɪi/', '👷', 'The employees have been in the meeting for three hours.', 'Các nhân viên đã họp suốt ba tiếng.', ['The employees', 'have been in the meeting', 'for three hours.'], ['Các nhân viên', 'đã họp', 'suốt ba tiếng.']),
    W('employer', 'chủ lao động', '/emˈplɔɪər/', '🤵', 'Her employer is friendly but very busy.', 'Chủ của cô ấy thân thiện nhưng rất bận.', ['Her employer', 'is friendly', 'but very busy.'], ['Chủ của cô ấy', 'thân thiện', 'nhưng rất bận.']),
    W('hire', 'thuê, tuyển dụng', '/ˈhaɪər/', '🤝', 'The hotel is going to hire two cooks.', 'Khách sạn sắp tuyển hai đầu bếp.', ['The hotel', 'is going to hire', 'two cooks.'], ['Khách sạn', 'sắp tuyển', 'hai đầu bếp.']),
    W('apply', 'nộp đơn; áp dụng', '/əˈplaɪ/', '📨', 'I have applied for a job at the museum.', 'Tôi đã nộp đơn xin việc ở bảo tàng.', ['I have applied', 'for a job', 'at the museum.'], ['Tôi đã nộp đơn', 'xin việc', 'ở bảo tàng.']),
    W('promotion', 'sự thăng chức; khuyến mãi', '/prəˈmoʊʃn/', '📈', 'She is happy because she has had a promotion.', 'Cô ấy vui vì vừa được thăng chức.', ['She is happy', 'because she has had', 'a promotion.'], ['Cô ấy vui', 'vì vừa được', 'thăng chức.']),
  ], {
    extra: ['since', 'for', 'been', 'worked'],
    dialog: [['A', 'How long have you worked at the hotel?', 'Bạn làm ở khách sạn bao lâu rồi?'], ['B', 'I have worked there for two years.', 'Mình làm ở đó được hai năm rồi.'], ['A', 'Have you had a promotion?', 'Bạn được thăng chức chưa?'], ['B', "No, I haven't. So I have applied for a new job!", 'Chưa. Nên mình đã nộp đơn xin việc mới rồi!']],
    ask: { q: 'How long have you studied English?', vi: 'Bạn học tiếng Anh được bao lâu rồi?', sample: 'I have studied English for one year. I have been at my school since last summer.' },
  });

  L(62, 'Thư từ', '✉️', 'g62', [
    W('email', 'thư điện tử', '/ˈiːmeɪl/', '📧', 'I have just sent you an email.', 'Tôi vừa gửi cho bạn một thư điện tử.', ['I have just sent', 'you', 'an email.'], ['Tôi vừa gửi', 'cho bạn', 'một thư điện tử.']),
    W('message', 'tin nhắn, lời nhắn', '/ˈmesədʒ/', '💬', 'There are six new messages on my phone.', 'Có sáu tin nhắn mới trên điện thoại của tôi.', ['There are', 'six new messages', 'on my phone.'], ['Có', 'sáu tin nhắn mới', 'trên điện thoại của tôi.']),
    W('envelope', 'phong bì', '/ˈenvəloʊp/', '✉️', 'She put the photo in an envelope.', 'Cô ấy đã cho tấm ảnh vào phong bì.', ['She put', 'the photo', 'in an envelope.'], ['Cô ấy đã cho', 'tấm ảnh', 'vào phong bì.']),
    W('stamp', 'con tem; con dấu', '/stæmp/', '📮', 'My grandfather has a lot of old stamps.', 'Ông tôi có rất nhiều tem cũ.', ['My grandfather', 'has', 'a lot of old stamps.'], ['Ông tôi', 'có', 'rất nhiều tem cũ.']),
    W('address', 'địa chỉ', '/ˈædres/', '🏠', 'Write your address on the envelope.', 'Hãy viết địa chỉ của bạn lên phong bì.', ['Write', 'your address', 'on the envelope.'], ['Hãy viết', 'địa chỉ của bạn', 'lên phong bì.']),
    W('signature', 'chữ ký', '/ˈsɪɡnətʃər/', '✍️', "Your signature isn't on this page.", 'Chữ ký của bạn không có trên trang này.', ['Your signature', "isn't on", 'this page.'], ['Chữ ký của bạn', 'không có', 'trên trang này.']),
    W('send', 'gửi', '/send/', '📤', 'Can you send me the photos of the party?', 'Bạn gửi cho tôi mấy tấm ảnh bữa tiệc được không?', ['Can you send me', 'the photos', 'of the party?'], ['Bạn gửi cho tôi', 'mấy tấm ảnh', 'bữa tiệc được không?']),
    W('receive', 'nhận', '/rəˈsiːv/', '📥', 'Have you ever received a postcard?', 'Bạn đã bao giờ nhận được bưu thiếp chưa?', ['Have you ever', 'received', 'a postcard?'], ['Bạn đã bao giờ', 'nhận được', 'bưu thiếp chưa?']),
    W('reply', 'trả lời, hồi đáp', '/rɪˈplaɪ/', '🔁', "He hasn't replied to my message yet.", 'Anh ấy vẫn chưa trả lời tin nhắn của tôi.', ["He hasn't", 'replied to my message', 'yet.'], ['Anh ấy', 'vẫn chưa', 'trả lời tin nhắn của tôi.']),
    W('attach', 'đính kèm, gắn vào', '/əˈtætʃ/', '📎', 'I have attached my resume to this email.', 'Tôi đã đính kèm sơ yếu lý lịch vào thư này.', ['I have attached', 'my resume', 'to this email.'], ['Tôi đã đính kèm', 'sơ yếu lý lịch', 'vào thư này.']),
  ], {
    extra: ['just', 'already', 'yet', 'ever', 'never'],
    dialog: [['A', 'Have you received my email yet?', 'Bạn đã nhận được thư của mình chưa?'], ['B', "Yes, I have just read it, but there isn't a photo.", 'Rồi, mình vừa đọc xong, nhưng không có ảnh nào.'], ['A', 'But I have already attached it!', 'Nhưng mình đính kèm rồi mà!'], ['B', 'No, you attached your homework!', 'Không, bạn đính kèm bài tập về nhà mà!']],
    ask: { q: 'Have you ever written a postcard?', vi: 'Bạn đã bao giờ viết bưu thiếp chưa?', sample: "Yes, I have. I have just sent a postcard to my cousin, but he hasn't replied yet." },
  });

  L(63, 'Mạng và ứng dụng', '📶', 'g63', [
    W('internet', 'mạng internet', '/ˈɪntərnet/', '🌐', "There isn't any internet on this island.", 'Không có mạng internet trên hòn đảo này.', ["There isn't", 'any internet', 'on this island.'], ['Không có', 'mạng internet', 'trên hòn đảo này.']),
    W('network', 'mạng lưới', '/ˈnetwɜːrk/', '🕸️', 'Our school has a new computer network.', 'Trường chúng tôi có một mạng máy tính mới.', ['Our school', 'has', 'a new computer network.'], ['Trường chúng tôi', 'có', 'một mạng máy tính mới.']),
    W('application', 'ứng dụng; đơn xin', '/ˌæpləˈkeɪʃn/', '📲', 'This application can find a hotel quickly.', 'Ứng dụng này có thể tìm khách sạn rất nhanh.', ['This application', 'can find', 'a hotel quickly.'], ['Ứng dụng này', 'có thể tìm', 'khách sạn rất nhanh.']),
    W('video', 'đoạn phim, video', '/ˈvɪdioʊ/', '🎞️', 'We watched a funny video of a cat.', 'Chúng tôi đã xem một đoạn phim vui về một con mèo.', ['We watched', 'a funny video', 'of a cat.'], ['Chúng tôi đã xem', 'một đoạn phim vui', 'về một con mèo.']),
    W('link', 'đường dẫn, mối liên kết', '/lɪŋk/', '🔗', "Don't open this link! I don't know it.", 'Đừng mở đường dẫn này! Tôi không biết nó là gì.', ["Don't open", 'this link!', "I don't know it."], ['Đừng mở', 'đường dẫn này!', 'Tôi không biết nó là gì.']),
    W('charger', 'cục sạc', '/ˈtʃɑːrdʒər/', '🔌', 'My battery is empty, and I have lost my charger.', 'Pin của tôi hết rồi mà tôi lại làm mất cục sạc.', ['My battery is empty,', 'and I have lost', 'my charger.'], ['Pin của tôi hết rồi', 'mà tôi lại làm mất', 'cục sạc.']),
    W('notification', 'thông báo', '/ˌnoʊtəfəˈkeɪʃn/', '🔔', 'Please turn off the notifications on your phone.', 'Làm ơn tắt thông báo trên điện thoại của bạn.', ['Please turn off', 'the notifications', 'on your phone.'], ['Làm ơn tắt', 'thông báo', 'trên điện thoại của bạn.']),
    W('search', 'tìm kiếm', '/sɜːrtʃ/', '🔍', 'She searched for her glasses for an hour.', 'Cô ấy đã tìm kiếm cặp kính suốt một tiếng.', ['She searched', 'for her glasses', 'for an hour.'], ['Cô ấy đã tìm kiếm', 'cặp kính', 'suốt một tiếng.']),
    W('download', 'tải xuống', '/ˈdaʊnloʊd/', '⬇️', 'I have already downloaded the song.', 'Tôi đã tải xuống bài hát đó rồi.', ['I have already', 'downloaded', 'the song.'], ['Tôi đã', 'tải xuống', 'bài hát đó rồi.']),
    W('upload', 'tải lên', '/ˈʌploʊd/', '⬆️', 'He has just uploaded a video of his dog.', 'Cậu ấy vừa tải lên một đoạn phim về con chó của mình.', ['He has just uploaded', 'a video', 'of his dog.'], ['Cậu ấy vừa tải lên', 'một đoạn phim', 'về con chó của mình.']),
  ], {
    extra: ['turn on', 'turn off', 'log in', 'look up', 'find out', 'it'],
    dialog: [['A', "I can't log in. What is the password?", 'Mình không đăng nhập được. Mật khẩu là gì vậy?'], ['B', 'Look it up in my notebook.', 'Tra trong vở của mình ấy.'], ['A', "I can't find the network. Is it on?", 'Mình không tìm thấy mạng. Nó có bật không?'], ['B', 'Sorry! I turned it off last night.', 'Xin lỗi! Tối qua mình tắt nó rồi.']],
    ask: { q: 'Do you turn off your phone at night?', vi: 'Ban đêm bạn có tắt điện thoại không?', sample: "Yes, I turn it off at ten o'clock. I don't like notifications at night." },
  });

  L(64, 'Ngân hàng', '🏦', 'g64', [
    W('account', 'tài khoản', '/əˈkaʊnt/', '🏦', 'I want to open a bank account.', 'Tôi muốn mở một tài khoản ngân hàng.', ['I want to open', 'a bank account.'], ['Tôi muốn mở', 'một tài khoản ngân hàng.']),
    W('credit card', 'thẻ tín dụng', '/ˈkredət kɑːrd/', '💳', 'She paid with her credit card.', 'Cô ấy đã trả tiền bằng thẻ tín dụng.', ['She paid', 'with her credit card.'], ['Cô ấy đã trả tiền', 'bằng thẻ tín dụng.']),
    W('coin', 'đồng xu', '/kɔɪn/', '🪙', 'There is an old coin in my pocket.', 'Có một đồng xu cũ trong túi áo của tôi.', ['There is', 'an old coin', 'in my pocket.'], ['Có', 'một đồng xu cũ', 'trong túi áo của tôi.']),
    W('bill', 'hóa đơn; tờ tiền', '/bɪl/', '🧾', 'He promised to pay the phone bill today.', 'Anh ấy hứa sẽ trả hóa đơn điện thoại hôm nay.', ['He promised to pay', 'the phone bill', 'today.'], ['Anh ấy hứa sẽ trả', 'hóa đơn điện thoại', 'hôm nay.']),
    W('loan', 'khoản vay', '/loʊn/', '🏠', 'They need a loan to buy a new home.', 'Họ cần một khoản vay để mua nhà mới.', ['They need', 'a loan', 'to buy a new home.'], ['Họ cần', 'một khoản vay', 'để mua nhà mới.']),
    W('savings', 'tiền tiết kiệm', '/ˈseɪvɪŋz/', '🐷', 'She put her savings in the bank.', 'Cô ấy đã gửi tiền tiết kiệm vào ngân hàng.', ['She put', 'her savings', 'in the bank.'], ['Cô ấy đã gửi', 'tiền tiết kiệm', 'vào ngân hàng.']),
    W('borrow', 'mượn, vay', '/ˈbɑːroʊ/', '🤲', 'Can I borrow your umbrella, please?', 'Tôi mượn cái ô của bạn được không?', ['Can I borrow', 'your umbrella,', 'please?'], ['Tôi mượn', 'cái ô của bạn', 'được không?']),
    W('lend', 'cho mượn, cho vay', '/lend/', '🤝', 'My friend agreed to lend me some money.', 'Bạn tôi đã đồng ý cho tôi vay một ít tiền.', ['My friend', 'agreed to lend me', 'some money.'], ['Bạn tôi', 'đã đồng ý cho tôi vay', 'một ít tiền.']),
    W('withdraw', 'rút (tiền); rút lui', '/wɪðˈdrɔː/', '🏧', 'You can withdraw money at this bank on Sunday.', 'Bạn có thể rút tiền ở ngân hàng này vào Chủ nhật.', ['You can withdraw money', 'at this bank', 'on Sunday.'], ['Bạn có thể rút tiền', 'ở ngân hàng này', 'vào Chủ nhật.']),
    W('exchange', 'trao đổi, đổi', '/ɪksˈtʃeɪndʒ/', '💱', 'We need to exchange some money at the airport.', 'Chúng tôi cần đổi một ít tiền ở sân bay.', ['We need to exchange', 'some money', 'at the airport.'], ['Chúng tôi cần đổi', 'một ít tiền', 'ở sân bay.']),
  ], {
    extra: ['decide', 'plan', 'hope', 'promise', 'need'],
    dialog: [['A', 'Can I borrow some money? I want to buy a car.', 'Mình vay ít tiền được không? Mình muốn mua ô tô.'], ['B', 'A car? How much do you need?', 'Ô tô á? Bạn cần bao nhiêu?'], ['A', 'Five coins. It is a very small car for my baby brother.', 'Năm đồng xu. Chiếc xe bé xíu cho em trai mình thôi.'], ['B', 'I promise to lend you six!', 'Mình hứa cho bạn mượn hẳn sáu đồng!']],
    ask: { q: 'What do you plan to buy?', vi: 'Bạn dự định mua gì?', sample: "I plan to buy a new bike. I hope to find a cheap bike because I don't want to borrow money." },
  });

  L(65, 'Mua hàng', '🛒', 'g65', [
    W('customer', 'khách hàng', '/ˈkʌstəmər/', '🙋‍♀️', 'The customers are waiting in front of the shop.', 'Khách hàng đang chờ trước cửa hàng.', ['The customers', 'are waiting', 'in front of the shop.'], ['Khách hàng', 'đang chờ', 'trước cửa hàng.']),
    W('cashier', 'nhân viên thu ngân', '/kæˈʃɪr/', '💁', 'The cashier smiled and gave me a receipt.', 'Cô thu ngân mỉm cười rồi đưa tôi biên lai.', ['The cashier', 'smiled', 'and gave me a receipt.'], ['Cô thu ngân', 'mỉm cười', 'rồi đưa tôi biên lai.']),
    W('shopping cart', 'xe đẩy mua hàng', '/ˈʃɑːpɪŋ kɑːrt/', '🛒', "Her shopping cart is so full that she can't push it.", 'Xe đẩy của cô ấy đầy đến nỗi cô ấy không đẩy nổi.', ['Her shopping cart', 'is so full', "that she can't push it."], ['Xe đẩy của cô ấy', 'đầy đến nỗi', 'cô ấy không đẩy nổi.']),
    W('receipt', 'biên lai', '/rɪˈsiːt/', '🧾', "I can't find the receipt for this shirt.", 'Tôi không tìm thấy biên lai của chiếc áo này.', ["I can't find", 'the receipt', 'for this shirt.'], ['Tôi không tìm thấy', 'biên lai', 'của chiếc áo này.']),
    W('discount', 'sự giảm giá', '/ˈdɪskaʊnt/', '🏷️', 'Students can have a small discount.', 'Sinh viên được giảm giá một chút.', ['Students', 'can have', 'a small discount.'], ['Sinh viên', 'được', 'giảm giá một chút.']),
    W('refund', 'tiền hoàn lại', '/ˈriːfʌnd/', '💵', 'He took the shoes back to the shop for a refund.', 'Anh ấy mang đôi giày trở lại cửa hàng để lấy lại tiền.', ['He took the shoes', 'back to the shop', 'for a refund.'], ['Anh ấy mang đôi giày', 'trở lại cửa hàng', 'để lấy lại tiền.']),
    W('sale', 'đợt giảm giá; việc bán hàng', '/seɪl/', '🛍️', 'There is a big sale at the shoe shop.', 'Đang có đợt giảm giá lớn ở cửa hàng giày.', ['There is', 'a big sale', 'at the shoe shop.'], ['Đang có', 'đợt giảm giá lớn', 'ở cửa hàng giày.']),
    W('brand', 'thương hiệu', '/brænd/', '👟', 'My father always buys this brand of coffee.', 'Bố tôi luôn mua cà phê hiệu này.', ['My father', 'always buys', 'this brand of coffee.'], ['Bố tôi', 'luôn mua', 'cà phê hiệu này.']),
    W('quality', 'chất lượng', '/ˈkwɑːləti/', '💎', 'The shirt was such good quality that I bought two.', 'Chất lượng chiếc áo tốt đến nỗi tôi mua hai cái.', ['The shirt was', 'such good quality', 'that I bought two.'], ['Chất lượng chiếc áo', 'tốt đến nỗi', 'tôi mua hai cái.']),
    W('barcode', 'mã vạch', '/ˈbɑːrkoʊd/', '🔳', "The cashier can't find the barcode.", 'Cô thu ngân không tìm thấy mã vạch.', ['The cashier', "can't find", 'the barcode.'], ['Cô thu ngân', 'không tìm thấy', 'mã vạch.']),
  ], {
    extra: ['so', 'such', 'that'],
    dialog: [['A', 'The sale was so good that I bought ten shirts!', 'Đợt giảm giá hời đến nỗi mình mua mười cái áo!'], ['B', 'Ten? Do you need ten shirts?', 'Mười cái á? Bạn cần tới mười cái áo sao?'], ['A', 'No, but it was such a big discount!', 'Không, nhưng giảm giá nhiều quá mà!'], ['B', 'They are so small that your cat can wear them!', 'Chúng nhỏ đến nỗi con mèo nhà bạn mặc vừa!']],
    ask: { q: 'Do you like shopping at a sale?', vi: 'Bạn có thích mua sắm lúc giảm giá không?', sample: 'Yes, I do. Last month a jacket was so cheap that I bought two. But I always ask for the receipt.' },
  });

  L(66, 'Nấu ăn', '🍳', 'g66', [
    W('recipe', 'công thức nấu ăn', '/ˈresəpi/', '📖', "My grandmother's recipe is written in an old notebook.", 'Công thức của bà tôi được ghi trong một quyển vở cũ.', ["My grandmother's recipe", 'is written', 'in an old notebook.'], ['Công thức của bà tôi', 'được ghi', 'trong một quyển vở cũ.']),
    W('ingredient', 'nguyên liệu, thành phần', '/ɪnˈɡriːdiənt/', '🥕', 'The ingredients are cut and put in a bowl.', 'Nguyên liệu được cắt ra rồi cho vào bát.', ['The ingredients', 'are cut', 'and put in a bowl.'], ['Nguyên liệu', 'được cắt ra', 'rồi cho vào bát.']),
    W('flour', 'bột mì', '/ˈflaʊər/', '🌾', 'The flour is mixed with eggs and milk.', 'Bột mì được trộn với trứng và sữa.', ['The flour', 'is mixed', 'with eggs and milk.'], ['Bột mì', 'được trộn', 'với trứng và sữa.']),
    W('pan', 'cái chảo', '/pæn/', '🥘', 'Put some butter in the pan.', 'Hãy cho một ít bơ vào chảo.', ['Put some butter', 'in the pan.'], ['Hãy cho một ít bơ', 'vào chảo.']),
    W('boil', 'luộc, đun sôi', '/bɔɪl/', '♨️', 'The potatoes are boiled for ten minutes.', 'Khoai tây được luộc trong mười phút.', ['The potatoes', 'are boiled', 'for ten minutes.'], ['Khoai tây', 'được luộc', 'trong mười phút.']),
    W('fry', 'chiên, rán', '/fraɪ/', '🍤', 'He fried an egg for his daughter.', 'Anh ấy đã chiên một quả trứng cho con gái.', ['He fried', 'an egg', 'for his daughter.'], ['Anh ấy đã chiên', 'một quả trứng', 'cho con gái.']),
    W('bake', 'nướng (bánh)', '/beɪk/', '🥧', 'This bread is baked every morning.', 'Bánh mì này được nướng vào mỗi sáng.', ['This bread', 'is baked', 'every morning.'], ['Bánh mì này', 'được nướng', 'vào mỗi sáng.']),
    W('mix', 'trộn', '/mɪks/', '🥣', 'Mix the flour with some sugar.', 'Hãy trộn bột mì với một ít đường.', ['Mix the flour', 'with some sugar.'], ['Hãy trộn bột mì', 'với một ít đường.']),
    W('slice', 'cắt lát', '/slaɪs/', '🔪', 'Can you slice the carrots, please?', 'Bạn thái lát cà rốt giúp tôi được không?', ['Can you slice', 'the carrots,', 'please?'], ['Bạn thái lát', 'cà rốt', 'giúp tôi được không?']),
    W('stir', 'khuấy, đảo', '/stɜːr/', '🥄', 'Stir the soup with a big spoon.', 'Hãy khuấy món súp bằng một cái muỗng to.', ['Stir the soup', 'with a big spoon.'], ['Hãy khuấy món súp', 'bằng một cái muỗng to.']),
  ], {
    extra: ['made', 'by', 'fresh'],
    dialog: [['A', 'How is this cake made?', 'Cái bánh này được làm thế nào vậy?'], ['B', 'Flour is mixed with eggs, milk and sugar.', 'Bột mì được trộn với trứng, sữa và đường.'], ['A', 'And is it baked or fried?', 'Rồi nướng hay chiên?'], ['B', "I don't know. I bought it at the shop!", 'Mình không biết. Mình mua ở cửa hàng mà!']],
    ask: { q: 'What is cooked in your kitchen every day?', vi: 'Ngày nào nhà bạn cũng nấu món gì?', sample: 'Rice and soup are cooked every day. The vegetables are washed by me, and the meat is sliced by my father.' },
  });

  L(67, 'Nhà hàng', '🍽️', 'g67', [
    W('menu', 'thực đơn', '/ˈmenjuː/', '📋', 'Can I look at the menu, please?', 'Cho tôi xem thực đơn được không?', ['Can I look at', 'the menu,', 'please?'], ['Cho tôi xem', 'thực đơn', 'được không?']),
    W('order', 'gọi món, đặt hàng', '/ˈɔːrdər/', '📝', 'We ordered two pizzas and a salad.', 'Chúng tôi đã gọi hai cái bánh pizza và một đĩa rau trộn.', ['We ordered', 'two pizzas', 'and a salad.'], ['Chúng tôi đã gọi', 'hai cái bánh pizza', 'và một đĩa rau trộn.']),
    W('chef', 'đầu bếp', '/ʃef/', '👨‍🍳', 'The chef enjoys cooking for children.', 'Người đầu bếp thích nấu ăn cho trẻ em.', ['The chef', 'enjoys cooking', 'for children.'], ['Người đầu bếp', 'thích nấu ăn', 'cho trẻ em.']),
    W('dessert', 'món tráng miệng', '/dɪˈzɜːrt/', '🍮', 'I had ice cream for dessert.', 'Tôi đã ăn kem để tráng miệng.', ['I had', 'ice cream', 'for dessert.'], ['Tôi đã ăn', 'kem', 'để tráng miệng.']),
    W('tip', 'tiền boa; mẹo', '/tɪp/', '💵', 'They left a small tip for the waiter.', 'Họ để lại một ít tiền boa cho người phục vụ.', ['They left', 'a small tip', 'for the waiter.'], ['Họ để lại', 'một ít tiền boa', 'cho người phục vụ.']),
    W('napkin', 'khăn ăn', '/ˈnæpkɪn/', '🧻', 'Clean your mouth with a napkin.', 'Hãy lau miệng bằng khăn ăn.', ['Clean your mouth', 'with a napkin.'], ['Hãy lau miệng', 'bằng khăn ăn.']),
    W('spicy', 'cay', '/ˈspaɪsi/', '🌶️', 'This soup is too spicy for me.', 'Món súp này quá cay so với tôi.', ['This soup', 'is too spicy', 'for me.'], ['Món súp này', 'quá cay', 'so với tôi.']),
    W('sour', 'chua', '/ˈsaʊər/', '🍋', 'The lemon is so sour that the baby is crying.', 'Quả chanh chua đến nỗi em bé khóc.', ['The lemon', 'is so sour', 'that the baby is crying.'], ['Quả chanh', 'chua đến nỗi', 'em bé khóc.']),
    W('sweet', 'ngọt', '/swiːt/', '🍬', 'My grandfather avoids drinking sweet tea.', 'Ông tôi tránh uống trà ngọt.', ['My grandfather', 'avoids drinking', 'sweet tea.'], ['Ông tôi', 'tránh uống', 'trà ngọt.']),
    W('delicious', 'ngon', '/dɪˈlɪʃəs/', '😋', 'The noodles are delicious and cheap.', 'Món phở vừa ngon vừa rẻ.', ['The noodles', 'are delicious', 'and cheap.'], ['Món phở', 'vừa ngon', 'vừa rẻ.']),
  ], {
    extra: ['enjoy', 'finish', 'avoid', 'mind', 'keep', 'without'],
    dialog: [['A', 'Do you mind waiting for ten minutes?', 'Anh chờ mười phút được không ạ?'], ['B', "No, I don't. I enjoy reading the menu.", 'Được chứ. Tôi thích đọc thực đơn mà.'], ['A', 'Would you like to order now?', 'Bây giờ anh gọi món chưa ạ?'], ['B', "Not yet! It is so long that I haven't finished reading it!", 'Chưa! Nó dài đến nỗi tôi vẫn chưa đọc xong!']],
    ask: { q: 'What do you enjoy eating?', vi: 'Bạn thích ăn món gì?', sample: 'I enjoy eating spicy noodles and sweet fruit. I avoid eating sour soup.' },
  });

  L(68, 'Ở sân bay', '✈️', 'g68', [
    W('flight', 'chuyến bay', '/flaɪt/', '🛫', "Our flight leaves at nine o'clock.", 'Chuyến bay của chúng tôi khởi hành lúc chín giờ.', ['Our flight', 'leaves', "at nine o'clock."], ['Chuyến bay của chúng tôi', 'khởi hành', 'lúc chín giờ.']),
    W('boarding pass', 'thẻ lên máy bay', '/ˈbɔːrdɪŋ pæs/', '🎫', 'Hold your boarding pass in your hand.', 'Hãy cầm thẻ lên máy bay trên tay.', ['Hold your boarding pass', 'in your hand.'], ['Hãy cầm thẻ lên máy bay', 'trên tay.']),
    W('gate', 'cổng', '/ɡeɪt/', '🚪', 'Wait at gate five until I arrive.', 'Hãy chờ ở cổng số năm cho đến khi tôi tới.', ['Wait', 'at gate five', 'until I arrive.'], ['Hãy chờ', 'ở cổng số năm', 'cho đến khi tôi tới.']),
    W('luggage', 'hành lý', '/ˈlʌɡədʒ/', '🧳', 'Their luggage is too heavy.', 'Hành lý của họ quá nặng.', ['Their luggage', 'is too heavy.'], ['Hành lý của họ', 'quá nặng.']),
    W('customs', 'hải quan', '/ˈkʌstəmz/', '🛃', 'The customs officer looked into my bag.', 'Nhân viên hải quan đã nhìn vào túi của tôi.', ['The customs officer', 'looked into', 'my bag.'], ['Nhân viên hải quan', 'đã nhìn vào', 'túi của tôi.']),
    W('runway', 'đường băng', '/ˈrʌnweɪ/', '🛬', 'The plane is waiting on the runway.', 'Máy bay đang chờ trên đường băng.', ['The plane', 'is waiting', 'on the runway.'], ['Máy bay', 'đang chờ', 'trên đường băng.']),
    W('departure', 'sự khởi hành', '/dɪˈpɑːrtʃər/', '🕒', 'We have to arrive two hours before departure.', 'Chúng ta phải đến hai tiếng trước giờ khởi hành.', ['We have to arrive', 'two hours', 'before departure.'], ['Chúng ta phải đến', 'hai tiếng', 'trước giờ khởi hành.']),
    W('arrival', 'sự đến nơi', '/əˈraɪvl/', '🙌', 'After his arrival, he called his wife.', 'Sau khi đến nơi, anh ấy đã gọi cho vợ.', ['After his arrival,', 'he called', 'his wife.'], ['Sau khi đến nơi,', 'anh ấy đã gọi', 'cho vợ.']),
    W('delay', 'sự trì hoãn', '/dɪˈleɪ/', '⏱️', 'There is a three-hour delay, so we have to wait.', 'Chuyến bay trễ ba tiếng nên chúng tôi phải chờ.', ['There is', 'a three-hour delay,', 'so we have to wait.'], ['Chuyến bay', 'trễ ba tiếng', 'nên chúng tôi phải chờ.']),
    W('seat belt', 'dây an toàn', '/siːt belt/', '💺', 'Please wear your seat belt until the plane stops.', 'Vui lòng đeo dây an toàn cho đến khi máy bay dừng.', ['Please wear', 'your seat belt', 'until the plane stops.'], ['Vui lòng đeo', 'dây an toàn', 'cho đến khi máy bay dừng.']),
  ], {
    extra: ['when', 'before', 'after', 'until', 'as soon as'],
    dialog: [['A', 'I will call you when I arrive.', 'Đến nơi mình sẽ gọi cho bạn.'], ['B', 'Do you have your boarding pass and your passport?', 'Bạn có thẻ lên máy bay với hộ chiếu chưa?'], ['A', 'Yes, they are in my suitcase.', 'Có, trong va li của mình.'], ['B', 'But your suitcase is already on the plane!', 'Nhưng va li của bạn lên máy bay mất rồi!']],
    ask: { q: 'What will you do when you arrive home?', vi: 'Về đến nhà bạn sẽ làm gì?', sample: 'I will wash my hands when I arrive home. After I eat dinner, I will do my homework.' },
  });

  L(69, 'Ở khách sạn', '🛎️', 'g69', [
    W('reception', 'quầy lễ tân', '/rɪˈsepʃn/', '🛎️', "There isn't anyone at the reception desk.", 'Không có ai ở quầy lễ tân.', ["There isn't", 'anyone', 'at the reception desk.'], ['Không có', 'ai', 'ở quầy lễ tân.']),
    W('lobby', 'sảnh', '/ˈlɑːbi/', '🛋️', 'Do you know where the lobby is?', 'Bạn có biết sảnh ở đâu không?', ['Do you know', 'where the lobby is?'], ['Bạn có biết', 'sảnh ở đâu không?']),
    W('elevator', 'thang máy', '/ˈeləveɪtər/', '🛗', 'The elevator has stopped, so we took the stairs.', 'Thang máy đã ngừng chạy nên chúng tôi đi cầu thang bộ.', ['The elevator', 'has stopped,', 'so we took the stairs.'], ['Thang máy', 'đã ngừng chạy', 'nên chúng tôi đi cầu thang bộ.']),
    W('suite', 'phòng hạng sang', '/swiːt/', '👑', 'The suite has two bathrooms and a big living room.', 'Phòng hạng sang có hai phòng tắm và một phòng khách lớn.', ['The suite', 'has two bathrooms', 'and a big living room.'], ['Phòng hạng sang', 'có hai phòng tắm', 'và một phòng khách lớn.']),
    W('housekeeper', 'nhân viên dọn phòng', '/ˈhaʊskiːpər/', '🧹', 'The housekeeper cleans our room every morning.', 'Nhân viên dọn phòng dọn phòng chúng tôi mỗi sáng.', ['The housekeeper', 'cleans our room', 'every morning.'], ['Nhân viên dọn phòng', 'dọn phòng chúng tôi', 'mỗi sáng.']),
    W('blanket', 'cái chăn, mền', '/ˈblæŋkət/', '🛏️', 'It is cold. Could we have a blanket?', 'Trời lạnh quá. Cho chúng tôi xin một cái chăn được không?', ['It is cold.', 'Could we have', 'a blanket?'], ['Trời lạnh quá.', 'Cho chúng tôi xin', 'một cái chăn được không?']),
    W('pillow', 'cái gối', '/ˈpɪloʊ/', '💤', 'This pillow is as hard as a book.', 'Cái gối này cứng như quyển sách.', ['This pillow', 'is as hard as', 'a book.'], ['Cái gối này', 'cứng như', 'quyển sách.']),
    W('view', 'quang cảnh; quan điểm', '/vjuː/', '🌅', 'Our room has a beautiful view of the sea.', 'Phòng chúng tôi có quang cảnh đẹp nhìn ra biển.', ['Our room', 'has a beautiful view', 'of the sea.'], ['Phòng chúng tôi', 'có quang cảnh đẹp', 'nhìn ra biển.']),
    W('check in', 'làm thủ tục nhận phòng, lên máy bay', '/tʃek ɪn/', '🗝️', "We checked in at three o'clock.", 'Chúng tôi đã nhận phòng lúc ba giờ.', ['We checked in', "at three o'clock."], ['Chúng tôi đã nhận phòng', 'lúc ba giờ.']),
    W('check out', 'trả phòng', '/tʃek aʊt/', '👋', 'Could you tell me when we have to check out?', 'Cô cho tôi hỏi khi nào chúng tôi phải trả phòng?', ['Could you tell me', 'when we have to check out?'], ['Cô cho tôi hỏi', 'khi nào chúng tôi phải trả phòng?']),
  ], {
    extra: ['if', 'tell'],
    dialog: [['A', 'Could you tell me what time breakfast is?', 'Cô cho tôi hỏi bữa sáng lúc mấy giờ?'], ['B', "It is at seven o'clock, in the lobby.", 'Lúc bảy giờ, ở sảnh ạ.'], ['A', 'And do you know where my wife is?', 'Thế cô có biết vợ tôi ở đâu không?'], ['B', 'Yes, she checked out an hour ago!', 'Có ạ, chị ấy trả phòng cách đây một tiếng rồi!']],
    ask: { q: 'Could you tell me where the post office is?', vi: 'Bạn cho mình hỏi bưu điện ở đâu được không?', sample: 'Yes, it is next to the museum. Do you know where the museum is? I can go with you.' },
  });

  L(70, 'Việc nhà', '🧹', 'g70', [
    W('broom', 'cái chổi', '/bruːm/', '🧹', 'The broom is behind the kitchen door.', 'Cái chổi ở sau cửa bếp.', ['The broom', 'is behind', 'the kitchen door.'], ['Cái chổi', 'ở sau', 'cửa bếp.']),
    W('vacuum cleaner', 'máy hút bụi', '/ˈvækjuːm ˈkliːnər/', '🌀', 'Our cat is scared of the vacuum cleaner.', 'Con mèo nhà tôi sợ máy hút bụi.', ['Our cat', 'is scared of', 'the vacuum cleaner.'], ['Con mèo nhà tôi', 'sợ', 'máy hút bụi.']),
    W('washing machine', 'máy giặt', '/ˈwɑːʃɪŋ məˈʃiːn/', '🧺', 'The washing machine was working all night.', 'Máy giặt đã chạy suốt cả đêm.', ['The washing machine', 'was working', 'all night.'], ['Máy giặt', 'đã chạy', 'suốt cả đêm.']),
    W('laundry', 'đồ giặt, việc giặt đồ', '/ˈlɔːndri/', '👚', 'My mother was doing the laundry at that time.', 'Lúc đó mẹ tôi đang giặt đồ.', ['My mother', 'was doing', 'the laundry at that time.'], ['Lúc đó', 'mẹ tôi', 'đang giặt đồ.']),
    W('iron', 'bàn ủi; sắt', '/ˈaɪərn/', '🔥', "Don't touch the iron! It is very hot.", 'Đừng chạm vào bàn ủi! Nó nóng lắm.', ["Don't touch", 'the iron!', 'It is very hot.'], ['Đừng chạm vào', 'bàn ủi!', 'Nó nóng lắm.']),
    W('trash', 'rác', '/træʃ/', '🗑️', 'Please take out the trash.', 'Làm ơn mang rác đi đổ.', ['Please take out', 'the trash.'], ['Làm ơn mang', 'rác đi đổ.']),
    W('sweep', 'quét', '/swiːp/', '🍂', "He was sweeping the garden at seven o'clock.", 'Lúc bảy giờ anh ấy đang quét khu vườn.', ['He was sweeping', 'the garden', "at seven o'clock."], ['Lúc bảy giờ', 'anh ấy đang quét', 'khu vườn.']),
    W('mop', 'lau (sàn)', '/mɑːp/', '🪣', 'She mops the kitchen floor every day.', 'Ngày nào cô ấy cũng lau sàn bếp.', ['She mops', 'the kitchen floor', 'every day.'], ['Ngày nào', 'cô ấy cũng lau', 'sàn bếp.']),
    W('fold', 'gấp, xếp', '/foʊld/', '👕', 'Can you fold these shirts, please?', 'Bạn gấp mấy chiếc áo này giúp tôi nhé?', ['Can you fold', 'these shirts,', 'please?'], ['Bạn gấp', 'mấy chiếc áo này', 'giúp tôi nhé?']),
    W('repair', 'sửa chữa', '/rɪˈper/', '🔧', 'My father was repairing the roof yesterday afternoon.', 'Chiều hôm qua bố tôi sửa mái nhà.', ['My father', 'was repairing', 'the roof yesterday afternoon.'], ['Chiều hôm qua', 'bố tôi', 'sửa mái nhà.']),
  ], {
    extra: ['doing', 'all'],
    dialog: [['A', "What were you doing at eight o'clock last night?", 'Tám giờ tối qua bạn đang làm gì?'], ['B', 'I was sweeping the floor. And you?', 'Mình đang quét nhà. Còn bạn?'], ['A', 'I was watching a movie. My brother was doing the laundry.', 'Mình đang xem phim. Anh mình thì đang giặt đồ.'], ['B', 'You are so lazy that your brother does all the work!', 'Bạn lười đến nỗi anh bạn phải làm hết mọi việc!']],
    ask: { q: "What were you doing at seven o'clock last night?", vi: 'Bảy giờ tối qua bạn đang làm gì?', sample: 'I was having dinner with my family. My father was talking, and my sister was laughing.' },
  });

  L(71, 'Đồ nội thất', '🪑', 'g71', [
    W('shelf', 'cái kệ', '/ʃelf/', '📚', 'There are a lot of old books on the shelf.', 'Có rất nhiều sách cũ trên kệ.', ['There are', 'a lot of old books', 'on the shelf.'], ['Có', 'rất nhiều sách cũ', 'trên kệ.']),
    W('drawer', 'ngăn kéo', '/drɔːr/', '🗄️', 'My socks are in the first drawer.', 'Tất của tôi ở trong ngăn kéo đầu tiên.', ['My socks', 'are in', 'the first drawer.'], ['Tất của tôi', 'ở trong', 'ngăn kéo đầu tiên.']),
    W('curtain', 'rèm cửa', '/ˈkɜːrtn/', '🪟', 'Please close the curtains. The sun is too hot.', 'Làm ơn kéo rèm lại. Nắng nóng quá.', ['Please close', 'the curtains.', 'The sun is too hot.'], ['Làm ơn kéo', 'rèm lại.', 'Nắng nóng quá.']),
    W('carpet', 'tấm thảm', '/ˈkɑːrpət/', '🧶', 'It took us an hour to clean the carpet.', 'Chúng tôi mất một tiếng để giặt tấm thảm.', ['It took us', 'an hour', 'to clean the carpet.'], ['Chúng tôi mất', 'một tiếng', 'để giặt tấm thảm.']),
    W('cabinet', 'tủ (bếp, hồ sơ)', '/ˈkæbənət/', '🚪', 'The plates are in the kitchen cabinet.', 'Đĩa ở trong tủ bếp.', ['The plates', 'are in', 'the kitchen cabinet.'], ['Đĩa', 'ở trong', 'tủ bếp.']),
    W('armchair', 'ghế bành', '/ˈɑːrmtʃer/', '🛋️', 'My grandfather is sleeping in his armchair.', 'Ông tôi đang ngủ trên ghế bành.', ['My grandfather', 'is sleeping', 'in his armchair.'], ['Ông tôi', 'đang ngủ', 'trên ghế bành.']),
    W('wardrobe', 'tủ quần áo', '/ˈwɔːrdroʊb/', '👗', 'Her wardrobe is full of black dresses.', 'Tủ quần áo của cô ấy đầy váy đen.', ['Her wardrobe', 'is full of', 'black dresses.'], ['Tủ quần áo của cô ấy', 'đầy', 'váy đen.']),
    W('ceiling', 'trần nhà', '/ˈsiːlɪŋ/', '🏠', 'There is a spider on the ceiling!', 'Có một con nhện trên trần nhà!', ['There is', 'a spider', 'on the ceiling!'], ['Có', 'một con nhện', 'trên trần nhà!']),
    W('fan', 'cái quạt; người hâm mộ', '/fæn/', '🌬️', 'It is hot. Please turn on the fan.', 'Trời nóng quá. Làm ơn bật quạt lên.', ['It is hot.', 'Please turn on', 'the fan.'], ['Trời nóng quá.', 'Làm ơn bật', 'quạt lên.']),
    W('light bulb', 'bóng đèn', '/laɪt bʌlb/', '💡', 'It takes five minutes to put in a new light bulb.', 'Mất năm phút để lắp một cái bóng đèn mới.', ['It takes five minutes', 'to put in', 'a new light bulb.'], ['Mất năm phút', 'để lắp', 'một cái bóng đèn mới.']),
  ], {
    extra: ['take', 'takes', 'took'],
    dialog: [['A', 'How long does it take to clean your room?', 'Bạn dọn phòng mất bao lâu?'], ['B', 'It takes me five minutes.', 'Mình mất năm phút.'], ['A', 'Five minutes? But your room is so dirty!', 'Năm phút á? Phòng bạn bừa bộn thế cơ mà!'], ['B', 'I put it all into the wardrobe!', 'Mình nhét hết vào tủ quần áo!']],
    ask: { q: 'How long does it take you to clean your room?', vi: 'Bạn mất bao lâu để dọn phòng?', sample: 'It takes me one hour to clean my room. I clean the shelves and the carpet, and I fold my clothes.' },
  });

  L(72, 'Dụng cụ', '🔨', 'g72', [
    W('hammer', 'cái búa', '/ˈhæmər/', '🔨', 'This hammer is too heavy for a child.', 'Cái búa này quá nặng với trẻ con.', ['This hammer', 'is too heavy', 'for a child.'], ['Cái búa này', 'quá nặng', 'với trẻ con.']),
    W('nail', 'cây đinh; móng tay', '/neɪl/', '📌', 'Put the nail into the wall, please.', 'Hãy đóng cây đinh vào tường giúp tôi.', ['Put the nail', 'into the wall,', 'please.'], ['Hãy đóng cây đinh', 'vào tường', 'giúp tôi.']),
    W('screwdriver', 'tua vít', '/ˈskruːdraɪvər/', '🪛', 'I need a small screwdriver to repair my glasses.', 'Tôi cần một cái tua vít nhỏ để sửa kính.', ['I need', 'a small screwdriver', 'to repair my glasses.'], ['Tôi cần', 'một cái tua vít nhỏ', 'để sửa kính.']),
    W('saw', 'cái cưa', '/sɔː/', '🪚', 'Be careful with the saw!', 'Hãy cẩn thận với cái cưa!', ['Be careful', 'with the saw!'], ['Hãy cẩn thận', 'với cái cưa!']),
    W('ladder', 'cái thang', '/ˈlædər/', '🪜', 'He is standing on the ladder to clean the window.', 'Anh ấy đang đứng trên thang để lau cửa sổ.', ['He is standing', 'on the ladder', 'to clean the window.'], ['Anh ấy đang đứng', 'trên thang', 'để lau cửa sổ.']),
    W('rope', 'sợi dây thừng', '/roʊp/', '🪢', 'They pulled the car with a rope.', 'Họ đã kéo chiếc ô tô bằng một sợi dây thừng.', ['They pulled', 'the car', 'with a rope.'], ['Họ đã kéo', 'chiếc ô tô', 'bằng một sợi dây thừng.']),
    W('scissors', 'cái kéo', '/ˈsɪzərz/', '✂️', "Don't play with the scissors! You will cut yourself.", 'Đừng nghịch kéo! Con sẽ bị đứt tay đấy.', ["Don't play", 'with the scissors!', 'You will cut yourself.'], ['Đừng nghịch', 'kéo!', 'Con sẽ bị đứt tay đấy.']),
    W('glue', 'keo dán', '/ɡluː/', '🧴', 'There is glue on my fingers!', 'Có keo dán dính trên ngón tay tôi!', ['There is', 'glue', 'on my fingers!'], ['Có', 'keo dán', 'dính trên ngón tay tôi!']),
    W('needle', 'cây kim', '/ˈniːdl/', '🪡', "My grandmother can't find her needle.", 'Bà tôi không tìm thấy cây kim.', ['My grandmother', "can't find", 'her needle.'], ['Bà tôi', 'không tìm thấy', 'cây kim.']),
    W('tape', 'băng dính', '/teɪp/', '➰', 'I used tape to repair the old book.', 'Tôi đã dùng băng dính để sửa quyển sách cũ.', ['I used tape', 'to repair', 'the old book.'], ['Tôi đã dùng băng dính', 'để sửa', 'quyển sách cũ.']),
  ], {
    extra: ['myself', 'yourself', 'himself', 'herself', 'themselves', 'careful'],
    dialog: [['A', 'Did you repair this chair yourself?', 'Bạn tự sửa cái ghế này à?'], ['B', 'Yes, I repaired it by myself, with glue and nails.', 'Ừ, mình tự sửa một mình, bằng keo và đinh.'], ['A', 'Very good! Can I sit on it?', 'Giỏi quá! Mình ngồi lên được không?'], ['B', "No! Be careful! You can look at it, but don't touch it!", 'Đừng! Cẩn thận! Bạn ngắm thì được, đừng chạm vào!']],
    ask: { q: 'What can you do by yourself?', vi: 'Bạn có thể tự mình làm việc gì?', sample: 'I can cook rice and wash my clothes by myself. I can repair my bike myself, but I need a screwdriver.' },
  });

  L(73, 'Bệnh viện', '🚑', 'g73', [
    W('ambulance', 'xe cứu thương', '/ˈæmbjələns/', '🚑', 'The ambulance arrived in five minutes.', 'Xe cứu thương đã đến trong năm phút.', ['The ambulance', 'arrived', 'in five minutes.'], ['Xe cứu thương', 'đã đến', 'trong năm phút.']),
    W('emergency', 'tình huống khẩn cấp', '/ɪˈmɜːrdʒənsi/', '🆘', "In an emergency, don't use the elevator.", 'Khi có tình huống khẩn cấp, đừng dùng thang máy.', ['In an emergency,', "don't use", 'the elevator.'], ['Khi có tình huống khẩn cấp,', 'đừng dùng', 'thang máy.']),
    W('surgeon', 'bác sĩ phẫu thuật', '/ˈsɜːrdʒn/', '🧑‍⚕️', 'The surgeon told him to rest for a week.', 'Bác sĩ phẫu thuật bảo anh ấy nghỉ ngơi một tuần.', ['The surgeon', 'told him', 'to rest for a week.'], ['Bác sĩ phẫu thuật', 'bảo anh ấy', 'nghỉ ngơi một tuần.']),
    W('operation', 'ca phẫu thuật; sự vận hành', '/ˌɑːpəˈreɪʃn/', '🏥', 'The operation took four hours.', 'Ca phẫu thuật kéo dài bốn tiếng.', ['The operation', 'took', 'four hours.'], ['Ca phẫu thuật', 'kéo dài', 'bốn tiếng.']),
    W('wheelchair', 'xe lăn', '/ˈwiːltʃer/', '🧑‍🦽', "She pushed her grandfather's wheelchair into the garden.", 'Cô ấy đẩy xe lăn của ông ra vườn.', ['She pushed', "her grandfather's wheelchair", 'into the garden.'], ['Cô ấy đẩy', 'xe lăn của ông', 'ra vườn.']),
    W('injection', 'mũi tiêm', '/ɪnˈdʒekʃn/', '💉', 'My little brother is scared of injections.', 'Em trai tôi sợ tiêm.', ['My little brother', 'is scared of', 'injections.'], ['Em trai tôi', 'sợ', 'tiêm.']),
    W('bandage', 'băng vết thương', '/ˈbændɪdʒ/', '🩹', 'The nurse put a bandage on his arm.', 'Y tá đã quấn băng lên tay anh ấy.', ['The nurse put', 'a bandage', 'on his arm.'], ['Y tá đã quấn', 'băng', 'lên tay anh ấy.']),
    W('prescription', 'đơn thuốc', '/prəˈskrɪpʃn/', '📝', 'The doctor wrote me a prescription.', 'Bác sĩ đã viết cho tôi một đơn thuốc.', ['The doctor', 'wrote me', 'a prescription.'], ['Bác sĩ', 'đã viết cho tôi', 'một đơn thuốc.']),
    W('pharmacy', 'hiệu thuốc', '/ˈfɑːrməsi/', '🏪', 'The pharmacy is next to the hospital.', 'Hiệu thuốc ở cạnh bệnh viện.', ['The pharmacy', 'is next to', 'the hospital.'], ['Hiệu thuốc', 'ở cạnh', 'bệnh viện.']),
    W('pill', 'viên thuốc', '/pɪl/', '💊', 'He told me to take two pills before lunch.', 'Ông ấy bảo tôi uống hai viên thuốc trước bữa trưa.', ['He told me', 'to take two pills', 'before lunch.'], ['Ông ấy bảo tôi', 'uống hai viên thuốc', 'trước bữa trưa.']),
  ], {
    extra: ['told', 'asked', 'outside'],
    dialog: [['A', 'What did the doctor tell you to do?', 'Bác sĩ bảo bạn làm gì?'], ['B', 'She told me to take one pill and sleep a lot.', 'Cô ấy bảo mình uống một viên thuốc và ngủ nhiều.'], ['A', 'Why are you in the classroom now?', 'Thế sao giờ bạn lại ở trong lớp?'], ['B', 'I always sleep well in math lessons!', 'Trong giờ toán lúc nào mình chẳng ngủ ngon!']],
    ask: { q: 'What did your teacher ask you to do yesterday?', vi: 'Hôm qua thầy cô bảo bạn làm gì?', sample: 'My teacher asked us to read two pages. She told us not to talk in the library.' },
  });

  L(74, 'Tai nạn và chấn thương', '🩹', 'g74', [
    W('accident', 'tai nạn', '/ˈæksədənt/', '💥', 'The accident happened while he was driving home.', 'Vụ tai nạn xảy ra khi anh ấy đang lái xe về nhà.', ['The accident', 'happened', 'while he was driving home.'], ['Vụ tai nạn', 'xảy ra', 'khi anh ấy đang lái xe về nhà.']),
    W('injury', 'chấn thương', '/ˈɪndʒəri/', '🤕', "He has a knee injury, so he can't play.", 'Anh ấy bị chấn thương đầu gối nên không chơi được.', ['He has', 'a knee injury,', "so he can't play."], ['Anh ấy bị', 'chấn thương đầu gối', 'nên không chơi được.']),
    W('blood', 'máu', '/blʌd/', '🩸', 'There was some blood on his shirt.', 'Có một ít máu trên áo anh ấy.', ['There was', 'some blood', 'on his shirt.'], ['Có', 'một ít máu', 'trên áo anh ấy.']),
    W('wound', 'vết thương', '/wuːnd/', '🩹', 'The nurse is cleaning the wound.', 'Y tá đang rửa vết thương.', ['The nurse', 'is cleaning', 'the wound.'], ['Y tá', 'đang rửa', 'vết thương.']),
    W('bruise', 'vết bầm', '/bruːz/', '🟣', 'She has a big bruise on her arm.', 'Cô ấy có một vết bầm lớn trên cánh tay.', ['She has', 'a big bruise', 'on her arm.'], ['Cô ấy có', 'một vết bầm lớn', 'trên cánh tay.']),
    W('crutch', 'cái nạng', '/krʌtʃ/', '🩼', 'He walked with crutches for a month.', 'Anh ấy phải đi bằng nạng suốt một tháng.', ['He walked', 'with crutches', 'for a month.'], ['Anh ấy phải đi', 'bằng nạng', 'suốt một tháng.']),
    W('burn', 'cháy, làm bỏng', '/bɜːrn/', '🔥', 'I burned my finger while I was cooking.', 'Tôi bị bỏng ngón tay khi đang nấu ăn.', ['I burned', 'my finger', 'while I was cooking.'], ['Tôi bị bỏng', 'ngón tay', 'khi đang nấu ăn.']),
    W('bleed', 'chảy máu', '/bliːd/', '🤧', 'His nose was bleeding after the game.', 'Mũi cậu ấy bị chảy máu sau trận đấu.', ['His nose', 'was bleeding', 'after the game.'], ['Mũi cậu ấy', 'bị chảy máu', 'sau trận đấu.']),
    W('broken', 'bị gãy, vỡ, hỏng', '/ˈbroʊkən/', '💔', "Don't sit on that chair. It is broken.", 'Đừng ngồi lên cái ghế đó. Nó bị gãy rồi.', ["Don't sit", 'on that chair.', 'It is broken.'], ['Đừng ngồi', 'lên cái ghế đó.', 'Nó bị gãy rồi.']),
    W('swollen', 'bị sưng', '/ˈswoʊlən/', '🦶', "My foot is swollen, so I can't wear my shoe.", 'Bàn chân tôi bị sưng nên tôi không đi giày được.', ['My foot', 'is swollen,', "so I can't wear my shoe."], ['Bàn chân tôi', 'bị sưng', 'nên tôi không đi giày được.']),
  ], {
    extra: ['when', 'while', 'broke', 'happened'],
    dialog: [['A', 'What happened to your leg?', 'Chân bạn bị sao thế?'], ['B', 'I was riding my bike when I saw a beautiful girl.', 'Mình đang đạp xe thì thấy một cô gái xinh đẹp.'], ['A', 'And what happened?', 'Rồi chuyện gì xảy ra?'], ['B', 'I was looking at her when a tree stopped me!', 'Mình đang mải nhìn thì một cái cây chặn mình lại!']],
    ask: { q: 'Have you ever had an accident?', vi: 'Bạn đã bao giờ bị tai nạn chưa?', sample: 'Yes, I have. I was playing football when I broke my arm. I was very brave at the hospital.' },
  });

  L(75, 'Rèn luyện sức khỏe', '🏋️', 'g75', [
    W('gym', 'phòng tập thể dục', '/dʒɪm/', '🏋️', 'She goes to the gym after work.', 'Cô ấy đến phòng tập sau giờ làm.', ['She goes', 'to the gym', 'after work.'], ['Cô ấy đến', 'phòng tập', 'sau giờ làm.']),
    W('yoga', 'môn yoga', '/ˈjoʊɡə/', '🧘', 'My grandmother does yoga to sleep well.', 'Bà tôi tập yoga để ngủ ngon.', ['My grandmother', 'does yoga', 'to sleep well.'], ['Bà tôi', 'tập yoga', 'để ngủ ngon.']),
    W('coach', 'huấn luyện viên', '/koʊtʃ/', '📣', 'The coach told us to run for ten minutes.', 'Huấn luyện viên bảo chúng tôi chạy trong mười phút.', ['The coach told us', 'to run', 'for ten minutes.'], ['Huấn luyện viên bảo chúng tôi', 'chạy', 'trong mười phút.']),
    W('muscle', 'cơ bắp', '/ˈmʌsl/', '💪', 'He goes to the gym to build strong muscles.', 'Anh ấy đến phòng tập để rèn cơ bắp khỏe mạnh.', ['He goes to the gym', 'to build', 'strong muscles.'], ['Anh ấy đến phòng tập', 'để rèn', 'cơ bắp khỏe mạnh.']),
    W('weight', 'cân nặng, trọng lượng', '/weɪt/', '⚖️', 'She walks to work to lose weight.', 'Cô ấy đi bộ đi làm để giảm cân.', ['She walks to work', 'to lose', 'weight.'], ['Cô ấy đi bộ đi làm', 'để giảm', 'cân.']),
    W('diet', 'chế độ ăn', '/ˈdaɪət/', '🥗', 'There is a lot of fruit in his diet.', 'Có rất nhiều trái cây trong chế độ ăn của anh ấy.', ['There is', 'a lot of fruit', 'in his diet.'], ['Có', 'rất nhiều trái cây', 'trong chế độ ăn của anh ấy.']),
    W('energy', 'năng lượng', '/ˈenərdʒi/', '⚡', 'Eat breakfast so that you have enough energy.', 'Hãy ăn sáng để có đủ năng lượng.', ['Eat breakfast', 'so that you have', 'enough energy.'], ['Hãy ăn sáng', 'để có', 'đủ năng lượng.']),
    W('jog', 'chạy bộ chậm', '/dʒɑːɡ/', '🏃', 'They jog in the park every morning.', 'Họ chạy bộ trong công viên mỗi sáng.', ['They jog', 'in the park', 'every morning.'], ['Họ chạy bộ', 'trong công viên', 'mỗi sáng.']),
    W('stretch', 'duỗi, giãn cơ', '/stretʃ/', '🤸', 'Stretch your legs before you run.', 'Hãy giãn cơ chân trước khi chạy.', ['Stretch your legs', 'before you run.'], ['Hãy giãn cơ chân', 'trước khi chạy.']),
    W('sweat', 'đổ mồ hôi', '/swet/', '💦', 'We were sweating after the game.', 'Chúng tôi đổ mồ hôi sau trận đấu.', ['We were sweating', 'after the game.'], ['Chúng tôi đổ mồ hôi', 'sau trận đấu.']),
  ], {
    extra: ['in order to', 'so that', 'lose', 'build'],
    dialog: [['A', 'Why are you going to the gym?', 'Sao bạn lại đi phòng tập?'], ['B', 'To build muscle and lose weight.', 'Để tăng cơ và giảm cân.'], ['A', 'But why are you carrying a pizza?', 'Nhưng sao bạn lại mang theo bánh pizza?'], ['B', 'I need it so that I have enough energy!', 'Mình cần nó để có đủ năng lượng chứ!']],
    ask: { q: 'What do you do to be healthy?', vi: 'Bạn làm gì để khỏe mạnh?', sample: 'I jog every morning to be healthy. I eat a lot of vegetables so that I have more energy.' },
  });

  L(76, 'Môi trường', '♻️', 'g76', [
    W('environment', 'môi trường', '/ɪnˈvaɪrənmənt/', '🌍', 'We have to protect the environment for our children.', 'Chúng ta phải bảo vệ môi trường vì con cháu mình.', ['We have to protect', 'the environment', 'for our children.'], ['Chúng ta phải bảo vệ', 'môi trường', 'vì con cháu mình.']),
    W('pollution', 'sự ô nhiễm', '/pəˈluːʃn/', '🏭', 'There is too much pollution in this city.', 'Có quá nhiều ô nhiễm ở thành phố này.', ['There is', 'too much pollution', 'in this city.'], ['Có', 'quá nhiều ô nhiễm', 'ở thành phố này.']),
    W('nature', 'thiên nhiên; bản chất', '/ˈneɪtʃər/', '🌿', 'He enjoys walking in nature on weekends.', 'Anh ấy thích đi bộ giữa thiên nhiên vào cuối tuần.', ['He enjoys', 'walking in nature', 'on weekends.'], ['Anh ấy thích', 'đi bộ giữa thiên nhiên', 'vào cuối tuần.']),
    W('planet', 'hành tinh', '/ˈplænət/', '🪐', "If we don't help, the planet will be hotter.", 'Nếu chúng ta không chung tay, hành tinh sẽ nóng hơn.', ["If we don't help,", 'the planet', 'will be hotter.'], ['Nếu chúng ta không chung tay,', 'hành tinh', 'sẽ nóng hơn.']),
    W('plastic', 'nhựa', '/ˈplæstɪk/', '🥤', "Don't throw plastic bottles into the sea.", 'Đừng ném chai nhựa xuống biển.', ["Don't throw", 'plastic bottles', 'into the sea.'], ['Đừng ném', 'chai nhựa', 'xuống biển.']),
    W('waste', 'chất thải; sự lãng phí', '/weɪst/', '🚮', 'The factory puts its waste into the river.', 'Nhà máy đổ chất thải xuống sông.', ['The factory', 'puts its waste', 'into the river.'], ['Nhà máy', 'đổ chất thải', 'xuống sông.']),
    W('smoke', 'khói', '/smoʊk/', '💨', 'There is black smoke in the sky.', 'Có khói đen trên bầu trời.', ['There is', 'black smoke', 'in the sky.'], ['Có', 'khói đen', 'trên bầu trời.']),
    W('litter', 'xả rác bừa bãi', '/ˈlɪtər/', '🚯', 'If you litter, you will have to pay money.', 'Nếu bạn xả rác, bạn sẽ phải nộp tiền.', ['If you litter,', 'you will have to', 'pay money.'], ['Nếu bạn xả rác,', 'bạn sẽ phải', 'nộp tiền.']),
    W('recycle', 'tái chế', '/riˈsaɪkl/', '♻️', 'We recycle old bottles at school.', 'Chúng tôi tái chế chai cũ ở trường.', ['We recycle', 'old bottles', 'at school.'], ['Chúng tôi tái chế', 'chai cũ', 'ở trường.']),
    W('protect', 'bảo vệ', '/prəˈtekt/', '🛡️', 'Wear a helmet to protect your head.', 'Hãy đội mũ bảo hiểm để bảo vệ đầu của bạn.', ['Wear a helmet', 'to protect', 'your head.'], ['Hãy đội mũ bảo hiểm', 'để bảo vệ', 'đầu của bạn.']),
  ], {
    extra: ['if', 'less', 'pick up'],
    dialog: [['A', 'If you throw that bottle, I will be angry.', 'Bạn mà vứt cái chai đó là mình giận đấy.'], ['B', "If I don't throw it, what will I do with it?", 'Nếu không vứt thì mình làm gì với nó?'], ['A', 'We can recycle it and protect the planet.', 'Mình có thể tái chế nó và bảo vệ hành tinh.'], ['B', 'Good! If I find ten bottles, will you buy me an ice cream?', 'Hay đấy! Nếu mình tìm được mười cái chai, bạn mua kem cho mình nhé?']],
    ask: { q: 'What will you do if it rains tomorrow?', vi: 'Nếu mai trời mưa bạn sẽ làm gì?', sample: "If it rains tomorrow, I will read a book at home. If it doesn't rain, I will pick up plastic bottles with my friends." },
  });

  L(77, 'Thiên tai', '🌪️', 'g77', [
    W('disaster', 'thảm họa', '/dɪˈzæstər/', '🆘', 'After the disaster, everyone helped the village.', 'Sau thảm họa, mọi người đã cùng giúp ngôi làng.', ['After the disaster,', 'everyone helped', 'the village.'], ['Sau thảm họa,', 'mọi người đã cùng giúp', 'ngôi làng.']),
    W('earthquake', 'động đất', '/ˈɜːrθkweɪk/', '🏚️', 'The old church was destroyed by an earthquake.', 'Nhà thờ cổ đã bị phá hủy bởi một trận động đất.', ['The old church', 'was destroyed', 'by an earthquake.'], ['Nhà thờ cổ', 'đã bị phá hủy', 'bởi một trận động đất.']),
    W('flood', 'lũ lụt', '/flʌd/', '🌊', 'The road was closed after the flood.', 'Con đường đã bị chặn sau trận lũ.', ['The road', 'was closed', 'after the flood.'], ['Con đường', 'đã bị chặn', 'sau trận lũ.']),
    W('tornado', 'lốc xoáy', '/tɔːrˈneɪdoʊ/', '🌪️', 'The roof was taken by the tornado.', 'Mái nhà đã bị cuốn đi bởi cơn lốc xoáy.', ['The roof', 'was taken', 'by the tornado.'], ['Mái nhà', 'đã bị cuốn đi', 'bởi cơn lốc xoáy.']),
    W('drought', 'hạn hán', '/draʊt/', '🏜️', "There wasn't any rice after the drought.", 'Không còn chút gạo nào sau đợt hạn hán.', ["There wasn't", 'any rice', 'after the drought.'], ['Không còn', 'chút gạo nào', 'sau đợt hạn hán.']),
    W('volcano', 'núi lửa', '/vɑːlˈkeɪnoʊ/', '🌋', 'Smoke is coming out of the volcano.', 'Khói đang bốc ra từ núi lửa.', ['Smoke', 'is coming out', 'of the volcano.'], ['Khói', 'đang bốc ra', 'từ núi lửa.']),
    W('landslide', 'sạt lở đất', '/ˈlændslaɪd/', '⛰️', 'The school was closed because there was a landslide.', 'Trường học đã phải đóng cửa vì có sạt lở đất.', ['The school', 'was closed', 'because there was a landslide.'], ['Trường học', 'đã phải đóng cửa', 'vì có sạt lở đất.']),
    W('tsunami', 'sóng thần', '/suːˈnɑːmi/', '🏝️', 'People climbed the mountain before the tsunami came.', 'Mọi người đã leo lên núi trước khi sóng thần ập đến.', ['People climbed the mountain', 'before', 'the tsunami came.'], ['Mọi người đã leo lên núi', 'trước khi', 'sóng thần ập đến.']),
    W('rescue', 'giải cứu', '/ˈreskjuː/', '🛟', 'Ten people were rescued by the soldiers.', 'Mười người đã được cứu nhờ những người lính.', ['Ten people', 'were rescued', 'by the soldiers.'], ['Mười người', 'đã được cứu', 'nhờ những người lính.']),
    W('survive', 'sống sót', '/sərˈvaɪv/', '🌱', 'The dog survived the flood on a roof.', 'Chú chó đã sống sót qua trận lũ trên một mái nhà.', ['The dog', 'survived the flood', 'on a roof.'], ['Chú chó', 'đã sống sót qua trận lũ', 'trên một mái nhà.']),
  ], {
    extra: ['was', 'were', 'by', 'village', 'destroyed'],
    dialog: [['A', 'Was anyone rescued last night?', 'Tối qua có ai được cứu không?'], ['B', 'Yes, ten people were rescued by firefighters.', 'Có, mười người đã được lính cứu hỏa cứu.'], ['A', 'And the small dog?', 'Còn chú chó nhỏ?'], ['B', 'It was found on a roof. It is fine now!', 'Nó được tìm thấy trên mái nhà. Giờ nó ổn rồi!']],
    ask: { q: 'Was your home cleaned yesterday?', vi: 'Hôm qua nhà bạn có được dọn không?', sample: 'Yes, it was cleaned by my brother and me. The floor was mopped, and the windows were washed.' },
  });

  L(78, 'Địa hình', '🏜️', 'g78', [
    W('desert', 'sa mạc', '/ˈdezərt/', '🏜️', 'There is very little water in the desert.', 'Có rất ít nước ở sa mạc.', ['There is', 'very little water', 'in the desert.'], ['Có', 'rất ít nước', 'ở sa mạc.']),
    W('valley', 'thung lũng', '/ˈvæli/', '🏞️', 'This is the valley where my grandfather was born.', 'Đây là thung lũng nơi ông tôi sinh ra.', ['This is the valley', 'where my grandfather', 'was born.'], ['Đây là thung lũng', 'nơi ông tôi', 'sinh ra.']),
    W('waterfall', 'thác nước', '/ˈwɔːtərfɔːl/', '💦', 'They are taking photos in front of the waterfall.', 'Họ đang chụp ảnh trước thác nước.', ['They are taking photos', 'in front of', 'the waterfall.'], ['Họ đang chụp ảnh', 'trước', 'thác nước.']),
    W('cave', 'hang động', '/keɪv/', '🦇', 'We found a cave where a bear was sleeping.', 'Chúng tôi tìm thấy một cái hang nơi có một con gấu đang ngủ.', ['We found a cave', 'where a bear', 'was sleeping.'], ['Chúng tôi tìm thấy một cái hang', 'nơi có một con gấu', 'đang ngủ.']),
    W('cliff', 'vách đá', '/klɪf/', '🧗', "Don't stand too near the cliff!", 'Đừng đứng quá gần vách đá!', ["Don't stand", 'too near', 'the cliff!'], ['Đừng đứng', 'quá gần', 'vách đá!']),
    W('jungle', 'rừng rậm', '/ˈdʒʌŋɡl/', '🌴', 'The tiger is the strongest animal in the jungle.', 'Hổ là con vật khỏe nhất trong rừng rậm.', ['The tiger', 'is the strongest animal', 'in the jungle.'], ['Hổ', 'là con vật khỏe nhất', 'trong rừng rậm.']),
    W('field', 'cánh đồng; lĩnh vực', '/fiːld/', '🌾', 'The farmers are working in the rice fields.', 'Các bác nông dân đang làm việc trên cánh đồng lúa.', ['The farmers', 'are working', 'in the rice fields.'], ['Các bác nông dân', 'đang làm việc', 'trên cánh đồng lúa.']),
    W('hill', 'ngọn đồi', '/hɪl/', '⛰️', 'We climbed the hill to watch the fireworks.', 'Chúng tôi leo lên đồi để xem pháo hoa.', ['We climbed the hill', 'to watch', 'the fireworks.'], ['Chúng tôi leo lên đồi', 'để xem', 'pháo hoa.']),
    W('coast', 'bờ biển', '/koʊst/', '🏖️', 'We drove along the coast all day.', 'Chúng tôi lái xe dọc bờ biển suốt cả ngày.', ['We drove', 'along the coast', 'all day.'], ['Chúng tôi lái xe', 'dọc bờ biển', 'suốt cả ngày.']),
    W('ocean', 'đại dương', '/ˈoʊʃn/', '🌊', 'I remember the day when I first swam in the ocean.', 'Tôi nhớ ngày lần đầu tiên tôi bơi ở đại dương.', ['I remember the day', 'when I first swam', 'in the ocean.'], ['Tôi nhớ ngày', 'lần đầu tiên tôi bơi', 'ở đại dương.']),
  ], {
    extra: ['where', 'when', 'whose', 'born', 'remember'],
    dialog: [['A', 'Do you remember the day when we met?', 'Bạn có nhớ ngày mình gặp nhau không?'], ['B', 'Yes! We were at the waterfall where I lost my shoe.', 'Có! Ở cái thác nước nơi mình làm mất chiếc giày.'], ['A', 'I know a man whose dog found it.', 'Mình biết một người có con chó đã tìm thấy nó.'], ['B', 'Very good! Can he give it to me?', 'Hay quá! Ông ấy trả lại cho mình được không?'], ['A', 'No, his dog is sleeping in it!', 'Không, con chó đang ngủ trong đó rồi!']],
    ask: { q: 'Where were you born?', vi: 'Bạn sinh ra ở đâu?', sample: 'I was born in a small city near the coast. I remember the hill where I played with my friends.' },
  });

  L(79, 'Nông trại', '🚜', 'g79', [
    W('farm', 'nông trại', '/fɑːrm/', '🏡', "My uncle works on a farm although he doesn't like animals.", 'Chú tôi làm việc ở nông trại mặc dù chú không thích động vật.', ['My uncle', 'works on a farm', "although he doesn't like animals."], ['Chú tôi', 'làm việc ở nông trại', 'mặc dù chú không thích động vật.']),
    W('barn', 'nhà kho (ở trang trại)', '/bɑːrn/', '🏚️', 'The cows sleep in the barn.', 'Mấy con bò ngủ trong nhà kho.', ['The cows', 'sleep', 'in the barn.'], ['Mấy con bò', 'ngủ', 'trong nhà kho.']),
    W('sheep', 'con cừu', '/ʃiːp/', '🐑', 'There are ten sheep on the hill.', 'Có mười con cừu trên đồi.', ['There are', 'ten sheep', 'on the hill.'], ['Có', 'mười con cừu', 'trên đồi.']),
    W('goat', 'con dê', '/ɡoʊt/', '🐐', 'The goat ate my hat!', 'Con dê đã ăn cái mũ của tôi!', ['The goat', 'ate', 'my hat!'], ['Con dê', 'đã ăn', 'cái mũ của tôi!']),
    W('tractor', 'máy kéo', '/ˈtræktər/', '🚜', 'Although the tractor is old, it works well.', 'Mặc dù máy kéo đã cũ, nó vẫn chạy tốt.', ['Although the tractor is old,', 'it works well.'], ['Mặc dù máy kéo đã cũ,', 'nó vẫn chạy tốt.']),
    W('crop', 'vụ mùa, cây trồng', '/krɑːp/', '🌽', 'The rain was good for the crops.', 'Cơn mưa rất tốt cho cây trồng.', ['The rain', 'was good', 'for the crops.'], ['Cơn mưa', 'rất tốt', 'cho cây trồng.']),
    W('harvest', 'vụ thu hoạch', '/ˈhɑːrvəst/', '🌾', 'Everyone helps the farmers at harvest time.', 'Mọi người đều giúp nông dân vào vụ thu hoạch.', ['Everyone', 'helps the farmers', 'at harvest time.'], ['Mọi người', 'đều giúp nông dân', 'vào vụ thu hoạch.']),
    W('seed', 'hạt giống', '/siːd/', '🌱', 'Birds are eating the seeds in the garden.', 'Chim đang ăn hạt giống trong vườn.', ['Birds', 'are eating', 'the seeds in the garden.'], ['Chim', 'đang ăn', 'hạt giống trong vườn.']),
    W('soil', 'đất trồng', '/sɔɪl/', '🪴', 'The soil is too dry this summer.', 'Đất trồng quá khô vào mùa hè này.', ['The soil', 'is too dry', 'this summer.'], ['Đất trồng', 'quá khô', 'vào mùa hè này.']),
    W('fence', 'hàng rào', '/fens/', '🚧', 'He is repairing the fence next to the road.', 'Ông ấy đang sửa hàng rào cạnh con đường.', ['He is repairing', 'the fence', 'next to the road.'], ['Ông ấy đang sửa', 'hàng rào', 'cạnh con đường.']),
  ], {
    extra: ['although', 'though', 'but'],
    dialog: [['A', 'Although it is early, your grandfather is already working.', 'Dù còn sớm mà ông bạn đã làm việc rồi.'], ['B', 'Yes, he loves his farm although he is always tired.', 'Ừ, ông yêu nông trại lắm, dù lúc nào cũng mệt.'], ['A', 'And what do you do at harvest time?', 'Thế đến vụ thu hoạch bạn làm gì?'], ['B', 'I help too, although the goats always eat my sandwiches!', 'Mình cũng giúp, dù mấy con dê toàn ăn mất bánh mì của mình!']],
    ask: { q: 'Would you like to work on a farm?', vi: 'Bạn có muốn làm việc ở nông trại không?', sample: 'Yes, I would, although it is hard work. I like sheep and goats, but I am scared of cows.' },
  });

  L(80, 'Xây dựng', '🏗️', 'g80', [
    W('building', 'tòa nhà', '/ˈbɪldɪŋ/', '🏢', 'My office is in that white building.', 'Văn phòng của tôi ở trong tòa nhà màu trắng kia.', ['My office', 'is in that', 'white building.'], ['Văn phòng của tôi', 'ở trong', 'tòa nhà màu trắng kia.']),
    W('apartment', 'căn hộ', '/əˈpɑːrtmənt/', '🏬', 'They have just bought an apartment near the park.', 'Họ vừa mua một căn hộ gần công viên.', ['They have just bought', 'an apartment', 'near the park.'], ['Họ vừa mua', 'một căn hộ', 'gần công viên.']),
    W('skyscraper', 'tòa nhà chọc trời', '/ˈskaɪskreɪpər/', '🏙️', 'The company built this skyscraper ten years ago.', 'Công ty đã xây tòa nhà chọc trời này mười năm trước.', ['The company built', 'this skyscraper', 'ten years ago.'], ['Công ty đã xây', 'tòa nhà chọc trời này', 'mười năm trước.']),
    W('tower', 'tòa tháp', '/ˈtaʊər/', '🗼', 'We climbed the tower last summer.', 'Chúng tôi đã leo lên tòa tháp hè năm ngoái.', ['We climbed', 'the tower', 'last summer.'], ['Chúng tôi đã leo lên', 'tòa tháp', 'hè năm ngoái.']),
    W('construction', 'việc xây dựng', '/kənˈstrʌkʃn/', '🚧', 'The construction of the bridge took five years.', 'Việc xây dựng cây cầu mất năm năm.', ['The construction', 'of the bridge', 'took five years.'], ['Việc xây dựng', 'cây cầu', 'mất năm năm.']),
    W('crane', 'cần cẩu', '/kreɪn/', '🏗️', 'The crane is carrying a lot of bricks.', 'Cần cẩu đang chở rất nhiều gạch.', ['The crane', 'is carrying', 'a lot of bricks.'], ['Cần cẩu', 'đang chở', 'rất nhiều gạch.']),
    W('brick', 'viên gạch', '/brɪk/', '🧱', "My grandfather's home was built with red bricks.", 'Nhà của ông tôi được xây bằng gạch đỏ.', ["My grandfather's home", 'was built', 'with red bricks.'], ['Nhà của ông tôi', 'được xây', 'bằng gạch đỏ.']),
    W('cement', 'xi măng', '/səˈment/', '🪣', 'Mix the cement with water.', 'Hãy trộn xi măng với nước.', ['Mix the cement', 'with water.'], ['Hãy trộn xi măng', 'với nước.']),
    W('wood', 'gỗ', '/wʊd/', '🪵', 'This table is made of wood.', 'Cái bàn này được làm bằng gỗ.', ['This table', 'is made', 'of wood.'], ['Cái bàn này', 'được làm', 'bằng gỗ.']),
    W('stone', 'đá', '/stoʊn/', '🪨', 'The boy threw a stone into the lake.', 'Cậu bé đã ném một hòn đá xuống hồ.', ['The boy threw', 'a stone', 'into the lake.'], ['Cậu bé đã ném', 'một hòn đá', 'xuống hồ.']),
  ], {
    extra: ['built', 'have', 'company'],
    dialog: [['A', 'Have you ever climbed that tower?', 'Bạn đã bao giờ leo lên tòa tháp kia chưa?'], ['B', 'Yes, I climbed it last year.', 'Rồi, mình leo năm ngoái.'], ['A', 'How long did it take?', 'Mất bao lâu?'], ['B', 'One minute. I took the elevator!', 'Một phút. Mình đi thang máy mà!']],
    ask: { q: 'Have you ever been to a very tall building?', vi: 'Bạn đã bao giờ lên một tòa nhà rất cao chưa?', sample: 'Yes, I have. I went to a tower last summer. I have never been in a skyscraper, but I want to go.' },
  });

  L(81, 'Báo chí', '📰', 'g81', [
    W('newspaper', 'tờ báo', '/ˈnuːzpeɪpər/', '📰', 'My grandfather reads the newspaper every morning.', 'Ông tôi đọc báo mỗi sáng.', ['My grandfather', 'reads the newspaper', 'every morning.'], ['Ông tôi', 'đọc báo', 'mỗi sáng.']),
    W('magazine', 'tạp chí', '/ˈmæɡəziːn/', '📖', 'She said that she wanted a new magazine.', 'Cô ấy nói rằng cô ấy muốn mua một tờ tạp chí mới.', ['She said', 'that she wanted', 'a new magazine.'], ['Cô ấy nói', 'rằng cô ấy muốn mua', 'một tờ tạp chí mới.']),
    W('article', 'bài báo', '/ˈɑːrtəkl/', '📄', 'He told me that the article was too long.', 'Anh ấy nói với tôi rằng bài báo quá dài.', ['He told me', 'that the article', 'was too long.'], ['Anh ấy nói với tôi', 'rằng bài báo', 'quá dài.']),
    W('headline', 'tiêu đề bài báo', '/ˈhedlaɪn/', '🗞️', 'The headline was so funny that we laughed.', 'Tiêu đề bài báo buồn cười đến nỗi chúng tôi bật cười.', ['The headline', 'was so funny', 'that we laughed.'], ['Tiêu đề bài báo', 'buồn cười đến nỗi', 'chúng tôi bật cười.']),
    W('journalist', 'nhà báo', '/ˈdʒɜːrnələst/', '🖊️', 'The journalist asked the singer a hard question.', 'Nhà báo đã hỏi ca sĩ một câu hỏi khó.', ['The journalist', 'asked the singer', 'a hard question.'], ['Nhà báo', 'đã hỏi ca sĩ', 'một câu hỏi khó.']),
    W('reporter', 'phóng viên', '/rɪˈpɔːrtər/', '🎤', 'The reporter said that the road was closed.', 'Phóng viên nói rằng con đường đã bị chặn.', ['The reporter said', 'that the road was closed.'], ['Phóng viên nói', 'rằng con đường đã bị chặn.']),
    W('channel', 'kênh (truyền hình)', '/ˈtʃænəl/', '📺', 'This channel has a lot of good cartoons.', 'Kênh này có nhiều phim hoạt hình hay.', ['This channel', 'has a lot of', 'good cartoons.'], ['Kênh này', 'có nhiều', 'phim hoạt hình hay.']),
    W('audience', 'khán giả', '/ˈɑːdiəns/', '👏', 'The audience laughed and shouted for an hour.', 'Khán giả cười và hò reo suốt một tiếng.', ['The audience', 'laughed and shouted', 'for an hour.'], ['Khán giả', 'cười và hò reo', 'suốt một tiếng.']),
    W('advertisement', 'quảng cáo', '/ˌædvərˈtaɪzmənt/', '📢', "I don't like the advertisements on this channel.", 'Tôi không thích quảng cáo trên kênh này.', ["I don't like", 'the advertisements', 'on this channel.'], ['Tôi không thích', 'quảng cáo', 'trên kênh này.']),
    W('broadcast', 'phát sóng', '/ˈbrɔːdkæst/', '📡', 'The game was broadcast on three channels.', 'Trận đấu được phát sóng trên ba kênh.', ['The game', 'was broadcast', 'on three channels.'], ['Trận đấu', 'được phát sóng', 'trên ba kênh.']),
  ], {
    extra: ['said', 'told', 'that', 'would', 'could', 'true'],
    dialog: [['A', 'Nam said that he would be in the newspaper!', 'Nam nói rằng cậu ấy sẽ được lên báo đấy!'], ['B', 'Is that true?', 'Thật không?'], ['A', 'Yes. He told me that the article was on page six.', 'Thật. Cậu ấy bảo mình bài báo ở trang sáu.'], ['B', 'Look! It is an advertisement for his lost cat!', 'Nhìn này! Là mẩu quảng cáo tìm con mèo bị lạc của cậu ấy!']],
    ask: { q: 'What did your friend tell you yesterday?', vi: 'Hôm qua bạn của bạn kể gì với bạn?', sample: 'My friend told me that she was tired. She said that she would go to bed early.' },
  });

  L(82, 'Phim và sách', '🎬', 'g82', [
    W('actor', 'diễn viên nam', '/ˈæktər/', '🎭', "The actor is very funny, isn't he?", 'Nam diễn viên đó rất buồn cười, phải không?', ['The actor', 'is very funny,', "isn't he?"], ['Nam diễn viên đó', 'rất buồn cười,', 'phải không?']),
    W('actress', 'diễn viên nữ', '/ˈæktrəs/', '💃', 'The actress wore a long red dress at the party.', 'Nữ diễn viên mặc một chiếc váy đỏ dài ở bữa tiệc.', ['The actress', 'wore a long red dress', 'at the party.'], ['Nữ diễn viên', 'mặc một chiếc váy đỏ dài', 'ở bữa tiệc.']),
    W('director', 'đạo diễn; giám đốc', '/dəˈrektər/', '🎬', 'The director told the actors to cry.', 'Đạo diễn bảo các diễn viên khóc.', ['The director', 'told the actors', 'to cry.'], ['Đạo diễn', 'bảo các diễn viên', 'khóc.']),
    W('scene', 'cảnh (phim); hiện trường', '/siːn/', '🎞️', 'The last scene was so sad that I cried.', 'Cảnh cuối buồn đến nỗi tôi khóc.', ['The last scene', 'was so sad', 'that I cried.'], ['Cảnh cuối', 'buồn đến nỗi', 'tôi khóc.']),
    W('comedy', 'hài kịch, phim hài', '/ˈkɑːmədi/', '😂', "You like comedies, don't you?", 'Bạn thích phim hài, đúng không?', ['You like comedies,', "don't you?"], ['Bạn thích phim hài,', 'đúng không?']),
    W('novel', 'tiểu thuyết', '/ˈnɑːvl/', '📖', 'She has read this novel three times.', 'Cô ấy đã đọc quyển tiểu thuyết này ba lần.', ['She has read', 'this novel', 'three times.'], ['Cô ấy đã đọc', 'quyển tiểu thuyết này', 'ba lần.']),
    W('author', 'tác giả', '/ˈɔːθər/', '✍️', 'The author wrote his first book in a small room.', 'Tác giả đã viết cuốn sách đầu tiên trong một căn phòng nhỏ.', ['The author', 'wrote his first book', 'in a small room.'], ['Tác giả', 'đã viết cuốn sách đầu tiên', 'trong một căn phòng nhỏ.']),
    W('character', 'nhân vật; tính cách', '/ˈkerɪktər/', '🧙', 'My favorite character in the movie is the old teacher.', 'Nhân vật tôi thích nhất trong phim là ông thầy già.', ['My favorite character', 'in the movie', 'is the old teacher.'], ['Nhân vật tôi thích nhất', 'trong phim', 'là ông thầy già.']),
    W('hero', 'anh hùng', '/ˈhɪroʊ/', '🦸', "The hero rescued the village, didn't he?", 'Người anh hùng đã giải cứu ngôi làng, phải không?', ['The hero', 'rescued the village,', "didn't he?"], ['Người anh hùng', 'đã giải cứu ngôi làng,', 'phải không?']),
    W('poem', 'bài thơ', '/ˈpoʊəm/', '📜', 'He wrote a poem for his wife.', 'Ông ấy đã viết một bài thơ cho vợ.', ['He wrote', 'a poem', 'for his wife.'], ['Ông ấy đã viết', 'một bài thơ', 'cho vợ.']),
  ], {
    extra: ["isn't", "don't", 'did'],
    dialog: [['A', "This comedy is funny, isn't it?", 'Phim hài này buồn cười nhỉ?'], ['B', "Yes, it is. But you aren't laughing, are you?", 'Ừ. Nhưng bạn có cười đâu?'], ['A', "I can't laugh. I have a toothache!", 'Mình không cười nổi. Mình đang đau răng!'], ['B', "You didn't go to the dentist, did you?", 'Bạn vẫn chưa đi nha sĩ, đúng không?']],
    ask: { q: "You like movies, don't you?", vi: 'Bạn thích xem phim, đúng không?', sample: 'Yes, I do. I like comedies because they are funny. My favorite actor is very tall, and he is always the hero.' },
  });

  L(83, 'Tội phạm', '🚔', 'g83', [
    W('law', 'luật pháp', '/lɔː/', '📜', 'Everyone has to follow the law.', 'Mọi người phải tuân theo luật pháp.', ['Everyone', 'has to follow', 'the law.'], ['Mọi người', 'phải tuân theo', 'luật pháp.']),
    W('crime', 'tội ác, sự phạm tội', '/kraɪm/', '🔎', 'The police are looking for a witness to the crime.', 'Cảnh sát đang tìm nhân chứng của vụ phạm tội.', ['The police', 'are looking for', 'a witness to the crime.'], ['Cảnh sát', 'đang tìm', 'nhân chứng của vụ phạm tội.']),
    W('thief', 'tên trộm', '/θiːf/', '🦹', 'The thief might be in this building.', 'Tên trộm có thể đang ở trong tòa nhà này.', ['The thief', 'might be', 'in this building.'], ['Tên trộm', 'có thể đang ở', 'trong tòa nhà này.']),
    W('steal', 'ăn trộm', '/stiːl/', '🫳', 'Someone stole my bike last night.', 'Ai đó đã lấy trộm xe đạp của tôi tối qua.', ['Someone', 'stole my bike', 'last night.'], ['Ai đó', 'đã lấy trộm xe đạp của tôi', 'tối qua.']),
    W('arrest', 'bắt giữ', '/əˈrest/', '🚔', 'The man was arrested at the airport.', 'Người đàn ông đã bị bắt ở sân bay.', ['The man', 'was arrested', 'at the airport.'], ['Người đàn ông', 'đã bị bắt', 'ở sân bay.']),
    W('police station', 'đồn cảnh sát', '/pəˈliːs ˈsteɪʃn/', '🏢', 'The police station is next to the post office.', 'Đồn cảnh sát ở cạnh bưu điện.', ['The police station', 'is next to', 'the post office.'], ['Đồn cảnh sát', 'ở cạnh', 'bưu điện.']),
    W('prison', 'nhà tù', '/ˈprɪzn/', '⛓️', 'He was in prison for two years.', 'Ông ta đã ở trong tù hai năm.', ['He was', 'in prison', 'for two years.'], ['Ông ta đã ở', 'trong tù', 'hai năm.']),
    W('judge', 'thẩm phán', '/dʒʌdʒ/', '👩‍⚖️', 'The judge asked him to tell her everything.', 'Thẩm phán yêu cầu anh ta kể hết mọi chuyện.', ['The judge', 'asked him', 'to tell her everything.'], ['Thẩm phán', 'yêu cầu anh ta', 'kể hết mọi chuyện.']),
    W('witness', 'nhân chứng', '/ˈwɪtnəs/', '👁️', "The witness might remember the thief's face.", 'Nhân chứng có thể nhớ mặt tên trộm.', ['The witness', 'might remember', "the thief's face."], ['Nhân chứng', 'có thể nhớ', 'mặt tên trộm.']),
    W('victim', 'nạn nhân', '/ˈvɪktəm/', '😢', 'The victim was taken to the hospital.', 'Nạn nhân đã được đưa đến bệnh viện.', ['The victim', 'was taken', 'to the hospital.'], ['Nạn nhân', 'đã được đưa', 'đến bệnh viện.']),
  ], {
    extra: ['may', 'might', 'could', 'remember', 'everything'],
    dialog: [['A', 'Someone stole my sandwich!', 'Ai đó đã lấy trộm bánh mì của mình!'], ['B', 'It might be Tom. He is always hungry.', 'Có thể là Tom đấy. Cậu ấy lúc nào cũng đói.'], ['A', 'Or it could be Lucky. Look at his mouth!', 'Hoặc có thể là Lucky. Nhìn miệng nó kìa!'], ['B', 'Call the police! We have found the thief!', 'Gọi cảnh sát đi! Tìm ra tên trộm rồi!']],
    ask: { q: 'What might you do this weekend?', vi: 'Cuối tuần này có thể bạn sẽ làm gì?', sample: 'I might go to the beach with my family. It may rain, so we could watch a movie at home too.' },
  });

  L(84, 'Đại học', '🎓', 'g84', [
    W('university', 'trường đại học', '/ˌjuːnəˈvɜːrsəti/', '🎓', 'This university is famous for its library.', 'Trường đại học này nổi tiếng về thư viện.', ['This university', 'is famous for', 'its library.'], ['Trường đại học này', 'nổi tiếng về', 'thư viện.']),
    W('campus', 'khuôn viên trường', '/ˈkæmpəs/', '🏫', 'The campus is so big that students ride bikes.', 'Khuôn viên trường rộng đến nỗi sinh viên phải đi xe đạp.', ['The campus', 'is so big', 'that students ride bikes.'], ['Khuôn viên trường', 'rộng đến nỗi', 'sinh viên phải đi xe đạp.']),
    W('dormitory', 'ký túc xá', '/ˈdɔːrmətɔːri/', '🛏️', 'Four students sleep in one room in the dormitory.', 'Bốn sinh viên ngủ chung một phòng trong ký túc xá.', ['Four students', 'sleep in one room', 'in the dormitory.'], ['Bốn sinh viên', 'ngủ chung một phòng', 'trong ký túc xá.']),
    W('professor', 'giáo sư', '/prəˈfesər/', '👨‍🏫', 'The professor is good at teaching history.', 'Vị giáo sư rất giỏi dạy môn lịch sử.', ['The professor', 'is good at', 'teaching history.'], ['Vị giáo sư', 'rất giỏi', 'dạy môn lịch sử.']),
    W('lecture', 'bài giảng', '/ˈlektʃər/', '🗣️', 'He slept in the history lecture yesterday.', 'Cậu ấy đã ngủ trong bài giảng lịch sử hôm qua.', ['He slept', 'in the history lecture', 'yesterday.'], ['Cậu ấy đã ngủ', 'trong bài giảng lịch sử', 'hôm qua.']),
    W('semester', 'học kỳ', '/səˈmestər/', '🗓️', 'We have five subjects this semester.', 'Chúng tôi có năm môn học trong học kỳ này.', ['We have', 'five subjects', 'this semester.'], ['Chúng tôi có', 'năm môn học', 'trong học kỳ này.']),
    W('assignment', 'bài tập được giao, nhiệm vụ', '/əˈsaɪnmənt/', '📝', 'I have to finish two assignments before Friday.', 'Tôi phải làm xong hai bài tập trước thứ Sáu.', ['I have to finish', 'two assignments', 'before Friday.'], ['Tôi phải làm xong', 'hai bài tập', 'trước thứ Sáu.']),
    W('degree', 'bằng cấp; độ', '/dɪˈɡriː/', '📜', 'She has a degree in chemistry.', 'Cô ấy có bằng đại học ngành hóa học.', ['She has', 'a degree', 'in chemistry.'], ['Cô ấy có', 'bằng đại học', 'ngành hóa học.']),
    W('scholarship', 'học bổng', '/ˈskɑːlərʃɪp/', '🏅', 'He is proud of his scholarship.', 'Anh ấy tự hào về học bổng của mình.', ['He is proud of', 'his scholarship.'], ['Anh ấy tự hào về', 'học bổng của mình.']),
    W('graduate', 'tốt nghiệp', '/ˈɡrædʒəweɪt/', '👩‍🎓', 'My sister will graduate next summer.', 'Chị tôi sẽ tốt nghiệp vào mùa hè tới.', ['My sister', 'will graduate', 'next summer.'], ['Chị tôi', 'sẽ tốt nghiệp', 'vào mùa hè tới.']),
  ], {
    extra: ['good at', 'interested in', 'famous for', 'proud of', 'afraid of', 'different from'],
    dialog: [['A', 'Are you interested in history?', 'Bạn có hứng thú với lịch sử không?'], ['B', 'Yes, but I am not good at it.', 'Có, nhưng mình không giỏi môn đó.'], ['A', 'You can study with me. I am very good at history.', 'Bạn học cùng mình đi. Mình giỏi sử lắm.'], ['B', 'But you slept in the last lecture!', 'Nhưng buổi giảng trước bạn ngủ suốt mà!']],
    ask: { q: 'What are you good at?', vi: 'Bạn giỏi về cái gì?', sample: 'I am good at English, and I am interested in art. I am not good at math, but I am not afraid of it.' },
  });

  L(85, 'Hình dạng và đo lường', '📏', 'g85', [
    W('circle', 'hình tròn', '/ˈsɜːrkl/', '⭕', 'The children are sitting in a circle.', 'Bọn trẻ đang ngồi thành một vòng tròn.', ['The children', 'are sitting', 'in a circle.'], ['Bọn trẻ', 'đang ngồi', 'thành một vòng tròn.']),
    W('square', 'hình vuông; quảng trường', '/skwer/', '🟦', 'If you fold a square, you get a rectangle.', 'Nếu bạn gấp đôi hình vuông, bạn được một hình chữ nhật.', ['If you fold a square,', 'you get', 'a rectangle.'], ['Nếu bạn gấp đôi hình vuông,', 'bạn được', 'một hình chữ nhật.']),
    W('triangle', 'hình tam giác', '/ˈtraɪæŋɡl/', '🔺', 'The roof looks like a triangle.', 'Mái nhà trông giống hình tam giác.', ['The roof', 'looks like', 'a triangle.'], ['Mái nhà', 'trông giống', 'hình tam giác.']),
    W('rectangle', 'hình chữ nhật', '/ˈrektæŋɡl/', '📃', 'Our classroom is a big rectangle.', 'Lớp học của chúng tôi là một hình chữ nhật lớn.', ['Our classroom', 'is', 'a big rectangle.'], ['Lớp học của chúng tôi', 'là', 'một hình chữ nhật lớn.']),
    W('length', 'chiều dài', '/leŋkθ/', '📏', 'What is the length of this road?', 'Con đường này có chiều dài là bao nhiêu?', ['What is', 'the length', 'of this road?'], ['Con đường này', 'có chiều dài', 'là bao nhiêu?']),
    W('height', 'chiều cao', '/haɪt/', '🗼', 'The height of this tower is surprising.', 'Chiều cao của tòa tháp này thật đáng ngạc nhiên.', ['The height', 'of this tower', 'is surprising.'], ['Chiều cao', 'của tòa tháp này', 'thật đáng ngạc nhiên.']),
    W('distance', 'khoảng cách', '/ˈdɪstəns/', '🛣️', "The distance between the two cities isn't long.", 'Khoảng cách giữa hai thành phố không xa.', ['The distance', 'between the two cities', "isn't long."], ['Khoảng cách', 'giữa hai thành phố', 'không xa.']),
    W('speed', 'tốc độ', '/spiːd/', '🏎️', 'If you drive at this speed, you use a lot of gas.', 'Nếu bạn lái xe với tốc độ này, bạn sẽ tốn rất nhiều xăng.', ['If you drive', 'at this speed,', 'you use a lot of gas.'], ['Nếu bạn lái xe', 'với tốc độ này,', 'bạn sẽ tốn rất nhiều xăng.']),
    W('amount', 'số lượng, lượng', '/əˈmaʊnt/', '🧂', 'Put a small amount of salt in the soup.', 'Hãy cho một lượng muối nhỏ vào món súp.', ['Put', 'a small amount of salt', 'in the soup.'], ['Hãy cho', 'một lượng muối nhỏ', 'vào món súp.']),
    W('half', 'một nửa', '/hæf/', '🌗', 'She ate half of the cake by herself.', 'Cô ấy đã ăn một nửa cái bánh một mình.', ['She ate', 'half of the cake', 'by herself.'], ['Cô ấy đã ăn', 'một nửa cái bánh', 'một mình.']),
  ], {
    extra: ['if', 'get', 'heat', 'ice', 'melt'],
    dialog: [['A', 'What do you get if you heat ice?', 'Nếu đun nóng nước đá thì em được gì?'], ['B', 'If I heat ice, I get water.', 'Nếu đun nóng nước đá thì em được nước ạ.'], ['A', 'Very good! And if you cut a cake in half?', 'Giỏi lắm! Thế nếu cắt đôi cái bánh?'], ['B', 'If I cut a cake, my brother eats the bigger half!', 'Nếu em cắt bánh thì anh em ăn mất nửa to hơn ạ!']],
    ask: { q: "What do you do if you can't sleep?", vi: 'Nếu không ngủ được thì bạn làm gì?', sample: "If I can't sleep, I drink warm milk and read a book. If I read for ten minutes, I get very tired." },
  });

  G({ id: 'g56', lessonNo: 56, title: 'It is + tính từ + to V', pattern: 'It is + tính từ + (for someone) + to + động từ',
    explain: 'Nhận xét một việc là khó, dễ, tốt, quan trọng… Thêm for + người nếu muốn nói với ai.',
    tip: 'It is easy to learn\nIt is hard for me to wait\nIt is rude to shout',
    examples: [{ en: 'It is polite to say thank you.', vi: 'Nói cảm ơn là lịch sự.' }, { en: 'It is hard for a shy person to speak first.', vi: 'Người nhút nhát khó mà nói trước.' }, { en: 'It is important to be honest.', vi: 'Điều quan trọng là phải trung thực.' }], allow: ['important', 'first'] });
  G({ id: 'g57', lessonNo: 57, title: 'Tính từ đuôi -ed và -ing', pattern: '-ed: cảm thấy thế nào · -ing: gây ra cảm giác gì',
    explain: 'Đuôi -ed tả cảm xúc của người. Đuôi -ing tả tính chất của vật hoặc việc gây ra cảm xúc đó.',
    tip: 'I am bored (tôi thấy chán) · The film is boring (phim chán)\nexcited – exciting · surprised – surprising\nconfused – confusing · tired – tiring',
    examples: [{ en: 'We were surprised by the exciting news.', vi: 'Chúng tôi ngạc nhiên vì tin tức thú vị đó.' }, { en: 'The children are excited about the trip.', vi: 'Bọn trẻ hào hứng về chuyến đi.' }, { en: 'This map is confusing.', vi: 'Tấm bản đồ này gây khó hiểu.' }], allow: ['boring', 'exciting', 'surprising', 'confusing', 'tiring', 'news', 'by'] });
  G({ id: 'g58', lessonNo: 58, title: 'Mệnh đề quan hệ who, which, that', pattern: 'người + who / that … · vật + which / that …',
    explain: 'Dùng để nói rõ người nào, vật nào. who dùng cho người, which cho vật, that dùng được cho cả hai.',
    tip: 'the man who lives here = người đàn ông sống ở đây\nthe book which I bought = quyển sách tôi đã mua\nthat thay được cho who và which',
    examples: [{ en: 'The woman who is talking to my mother is my aunt.', vi: 'Người phụ nữ đang nói chuyện với mẹ tôi là cô tôi.' }, { en: 'I have a cousin that lives in Japan.', vi: 'Tôi có một người anh họ sống ở Nhật.' }, { en: 'This is the ring which my husband gave me.', vi: 'Đây là chiếc nhẫn chồng tôi tặng.' }], allow: ['who', 'which', 'that'] });
  G({ id: 'g59', lessonNo: 59, title: 'used to (đã từng)', pattern: "used to + động từ · didn't use to + động từ",
    explain: 'Nói về thói quen hoặc tình trạng trong quá khứ mà bây giờ không còn nữa.',
    tip: "I used to live here = trước đây tôi sống ở đây (giờ không)\ndidn't use to = trước đây không\nDid you use to …?",
    examples: [{ en: 'My grandfather used to be a teacher before retirement.', vi: 'Trước khi nghỉ hưu, ông tôi từng là giáo viên.' }, { en: 'I used to play football in my childhood.', vi: 'Hồi nhỏ tôi hay chơi bóng đá.' }, { en: "She didn't use to like coffee.", vi: 'Trước đây cô ấy không thích cà phê.' }], allow: ['used to', 'use to'] });
  G({ id: 'g60', lessonNo: 60, title: 'Hiện tại hoàn thành', pattern: 'have / has + quá khứ phân từ (V3)',
    explain: 'Nói việc đã làm xong và còn liên quan tới bây giờ, không nói rõ thời điểm. Động từ thường thêm -ed, động từ bất quy tắc dùng cột 3.',
    tip: 'I have finished = tôi đã làm xong\nShe has sent the file\ngo → gone · do → done · write → written · see → seen',
    examples: [{ en: 'I have finished the document.', vi: 'Tôi đã làm xong tài liệu.' }, { en: 'Our boss has changed the schedule.', vi: 'Sếp chúng tôi đã đổi lịch trình.' }, { en: "They haven't found the file.", vi: 'Họ chưa tìm thấy tập hồ sơ.' }], allow: ['finished', 'changed', 'found', 'sent'] });
  G({ id: 'g61', lessonNo: 61, title: 'for và since', pattern: 'for + khoảng thời gian · since + mốc thời gian',
    explain: 'Đi với hiện tại hoàn thành để nói việc kéo dài từ trước đến nay. for + bao lâu, since + từ khi nào.',
    tip: 'for three years = được ba năm\nsince 2020 · since Monday = từ năm 2020, từ thứ Hai\nHow long have you …?',
    examples: [{ en: 'She has worked here for five years.', vi: 'Cô ấy đã làm việc ở đây được năm năm.' }, { en: 'He has been an employee since 2022.', vi: 'Anh ấy là nhân viên từ năm 2022.' }, { en: 'How long have you had this job?', vi: 'Bạn làm công việc này được bao lâu rồi?' }], allow: ['since', 'for', 'been', 'worked'] });
  G({ id: 'g62', lessonNo: 62, title: 'just, already, yet, ever, never', pattern: "have just / already + V3 · haven't … yet · Have you ever …?",
    explain: 'Đi cùng hiện tại hoàn thành. just = vừa mới, already = đã … rồi, yet = chưa (cuối câu phủ định, câu hỏi), ever = đã từng, never = chưa bao giờ.',
    tip: "I have just sent it\nI have already replied\nI haven't replied yet\nHave you ever …? · I have never …",
    examples: [{ en: 'I have just received your message.', vi: 'Tôi vừa nhận được tin nhắn của bạn.' }, { en: "She hasn't replied to my email yet.", vi: 'Cô ấy vẫn chưa trả lời thư của tôi.' }, { en: 'Have you ever written a letter by hand?', vi: 'Bạn đã bao giờ viết thư tay chưa?' }], allow: ['just', 'already', 'yet', 'ever', 'never'] });
  G({ id: 'g63', lessonNo: 63, title: 'Cụm động từ hay gặp', pattern: 'động từ + on / off / up / down / in / out',
    explain: 'Một động từ ghép với một từ nhỏ tạo thành nghĩa mới, cần học cả cụm. Nếu tân ngữ là it hoặc them thì phải đặt ở giữa: turn it off.',
    tip: 'turn on / turn off = bật / tắt\nlog in / log out = đăng nhập / đăng xuất\nlook up = tra cứu · find out = tìm ra\nturn it off (không nói turn off it)',
    examples: [{ en: 'Turn off the notification, please.', vi: 'Làm ơn tắt thông báo.' }, { en: "I forgot my password, so I can't log in.", vi: 'Tôi quên mật khẩu nên không đăng nhập được.' }, { en: 'The video is too loud. Turn it down.', vi: 'Đoạn phim to quá. Vặn nhỏ đi.' }], allow: ['turn on', 'turn off', 'log in', 'look up', 'find out', 'it'] });
  G({ id: 'g64', lessonNo: 64, title: 'Động từ + to V', pattern: 'want / need / decide / plan / hope / agree + to + động từ',
    explain: 'Sau những động từ này là to + động từ nguyên mẫu. Thường là việc sẽ làm sau đó.',
    tip: 'decide to open an account\nhope to get a loan\npromise to pay · forget to sign\nPhủ định: decide not to buy',
    examples: [{ en: 'I decided to open a new account.', vi: 'Tôi đã quyết định mở một tài khoản mới.' }, { en: 'He promised to pay the bill.', vi: 'Anh ấy hứa sẽ trả hóa đơn.' }, { en: 'They want to borrow some money.', vi: 'Họ muốn vay một ít tiền.' }], allow: ['decide', 'plan', 'hope', 'promise', 'need'] });
  G({ id: 'g65', lessonNo: 65, title: 'so … that và such … that', pattern: 'so + tính từ + that · such + (a/an) + tính từ + danh từ + that',
    explain: 'Cả hai có nghĩa là quá … đến nỗi. so đi với tính từ một mình, such đi với cụm có danh từ.',
    tip: 'so cheap that … = rẻ đến nỗi …\nsuch a good price that …\nsuch good quality that … (không đếm được thì bỏ a)',
    examples: [{ en: 'The bag was so cheap that I bought two.', vi: 'Cái túi rẻ đến nỗi tôi mua hai cái.' }, { en: 'It was such a big sale that the shop was full.', vi: 'Đợt giảm giá lớn đến nỗi cửa hàng chật kín.' }, { en: 'The customer was so angry that he asked for a refund.', vi: 'Khách hàng tức giận đến nỗi đòi hoàn tiền.' }], allow: ['so', 'such', 'that'] });
  G({ id: 'g66', lessonNo: 66, title: 'Câu bị động ở hiện tại', pattern: 'am / is / are + V3 (+ by …)',
    explain: 'Dùng khi muốn nói vật được làm gì, không cần biết ai làm. Người làm, nếu cần, đặt sau by.',
    tip: 'People bake bread here → Bread is baked here\nThe eggs are boiled for ten minutes\nby the chef = bởi đầu bếp',
    examples: [{ en: 'The flour is mixed with milk.', vi: 'Bột được trộn với sữa.' }, { en: 'The eggs are boiled for ten minutes.', vi: 'Trứng được luộc trong mười phút.' }, { en: 'This soup is made with fresh vegetables.', vi: 'Món súp này được nấu từ rau tươi.' }], allow: ['made', 'by', 'fresh'] });
  G({ id: 'g67', lessonNo: 67, title: 'Động từ + V-ing', pattern: 'enjoy / finish / avoid / mind / keep / suggest + V-ing',
    explain: 'Sau những động từ này là động từ thêm -ing. Sau giới từ (of, at, without…) cũng dùng V-ing.',
    tip: 'enjoy cooking · finish eating\nDo you mind waiting? = bạn đợi được không?\nwithout paying = mà không trả tiền',
    examples: [{ en: 'We enjoy eating spicy food.', vi: 'Chúng tôi thích ăn đồ cay.' }, { en: 'Do you mind waiting for a table?', vi: 'Bạn chờ bàn một lát được không?' }, { en: 'He left without giving a tip.', vi: 'Anh ấy đi mà không để lại tiền boa.' }], allow: ['enjoy', 'finish', 'avoid', 'mind', 'keep', 'without'] });
  G({ id: 'g68', lessonNo: 68, title: 'when, before, after, until nói về tương lai', pattern: 'will … when / before / after / until + hiện tại đơn',
    explain: 'Nói việc tương lai, nhưng sau when, before, after, until, as soon as dùng hiện tại đơn, không dùng will.',
    tip: 'I will call you when I arrive (không phải will arrive)\nbefore the gate closes\nas soon as = ngay khi',
    examples: [{ en: 'I will call you when the flight arrives.', vi: 'Tôi sẽ gọi cho bạn khi chuyến bay đến.' }, { en: 'Show your boarding pass before you go to the gate.', vi: 'Hãy đưa thẻ lên máy bay trước khi bạn ra cổng.' }, { en: 'We will wait until the luggage comes.', vi: 'Chúng ta sẽ chờ cho đến khi hành lý ra.' }], allow: ['when', 'before', 'after', 'until', 'as soon as'] });
  G({ id: 'g69', lessonNo: 69, title: 'Câu hỏi gián tiếp', pattern: 'Do you know / Could you tell me + từ để hỏi + chủ ngữ + động từ',
    explain: 'Hỏi lịch sự hơn. Phần sau từ để hỏi trở về thứ tự câu kể, không đảo và không dùng do, does, did.',
    tip: 'Where is the lobby? → Do you know where the lobby is?\nWhat time does it open? → Could you tell me what time it opens?\nCâu hỏi "có hay không" thì dùng if',
    examples: [{ en: 'Could you tell me where the elevator is?', vi: 'Bạn cho tôi hỏi thang máy ở đâu được không?' }, { en: 'Do you know what time breakfast starts?', vi: 'Bạn có biết mấy giờ bắt đầu bữa sáng không?' }, { en: 'I want to know if the suite has a sea view.', vi: 'Tôi muốn biết phòng hạng sang có nhìn ra biển không.' }], allow: ['if', 'tell'] });
  G({ id: 'g70', lessonNo: 70, title: 'Quá khứ tiếp diễn', pattern: 'was / were + V-ing',
    explain: 'Nói việc đang diễn ra tại một thời điểm trong quá khứ.',
    tip: 'I / he / she / it was sweeping\nyou / we / they were cleaning\nat 8 last night · at that time',
    examples: [{ en: "I was folding the laundry at eight o'clock last night.", vi: 'Tám giờ tối qua tôi đang gấp quần áo.' }, { en: 'They were cleaning the kitchen all morning.', vi: 'Họ dọn bếp suốt cả buổi sáng.' }, { en: 'What were you doing at that time?', vi: 'Lúc đó bạn đang làm gì?' }], allow: ['doing', 'all'] });
  G({ id: 'g71', lessonNo: 71, title: 'It takes + thời gian + to V', pattern: 'It takes (someone) + thời gian + to + động từ · How long does it take …?',
    explain: 'Nói một việc mất bao lâu. Quá khứ là It took.',
    tip: 'How long does it take to …? = mất bao lâu để …?\nIt takes me an hour\nIt took two days',
    examples: [{ en: 'It takes an hour to clean the carpet.', vi: 'Mất một tiếng để giặt tấm thảm.' }, { en: 'How long does it take to make a cabinet?', vi: 'Mất bao lâu để làm một cái tủ?' }, { en: 'It took him ten minutes to change the light bulb.', vi: 'Anh ấy mất mười phút để thay bóng đèn.' }], allow: ['take', 'takes', 'took'] });
  G({ id: 'g72', lessonNo: 72, title: 'myself, yourself, himself…', pattern: 'myself · yourself · himself · herself · itself · ourselves · yourselves · themselves',
    explain: 'Dùng khi người làm và người nhận là một, hoặc để nhấn mạnh tự mình làm. by myself = một mình, tự làm.',
    tip: 'I cut myself = tôi tự làm mình đứt tay\nHe made it himself = chính anh ấy làm\nby myself = một mình',
    examples: [{ en: 'He repaired the ladder himself.', vi: 'Anh ấy tự mình sửa cái thang.' }, { en: "Be careful with the saw. Don't cut yourself.", vi: 'Cẩn thận với cái cưa. Đừng để đứt tay.' }, { en: 'I made this table by myself.', vi: 'Tôi tự làm cái bàn này một mình.' }], allow: ['myself', 'yourself', 'himself', 'herself', 'themselves', 'careful'] });
  G({ id: 'g73', lessonNo: 73, title: 'Thuật lại lời yêu cầu, lời khuyên', pattern: 'told / asked + người + (not) to + động từ',
    explain: 'Kể lại rằng ai đó bảo hoặc nhờ người khác làm gì. Bảo đừng làm thì thêm not trước to.',
    tip: "\"Rest!\" → The doctor told me to rest\n\"Please wait.\" → She asked me to wait\n\"Don't move!\" → He told me not to move",
    examples: [{ en: 'The doctor told him to take two pills a day.', vi: 'Bác sĩ bảo anh ấy uống hai viên thuốc mỗi ngày.' }, { en: 'The nurse asked us to wait outside.', vi: 'Y tá nhờ chúng tôi chờ bên ngoài.' }, { en: 'The surgeon told her not to eat before the operation.', vi: 'Bác sĩ phẫu thuật dặn cô ấy không ăn trước ca mổ.' }], allow: ['told', 'asked', 'outside'] });
  G({ id: 'g74', lessonNo: 74, title: 'when và while trong quá khứ', pattern: 'was / were V-ing + when + quá khứ đơn · while + was / were V-ing',
    explain: 'Việc dài đang xảy ra dùng quá khứ tiếp diễn, việc ngắn chen ngang dùng quá khứ đơn. Sau while là việc dài, sau when thường là việc ngắn.',
    tip: 'I was driving when the accident happened\nWhile I was cooking, I burned my hand\nHai việc cùng lúc: while … was V-ing, … was V-ing',
    examples: [{ en: 'He was riding his bike when he had an accident.', vi: 'Anh ấy đang đi xe đạp thì gặp tai nạn.' }, { en: 'I burned my hand while I was cooking.', vi: 'Tôi bị bỏng tay khi đang nấu ăn.' }, { en: 'While she was running, she broke her leg.', vi: 'Cô ấy bị gãy chân khi đang chạy.' }], allow: ['when', 'while', 'broke', 'happened'] });
  G({ id: 'g75', lessonNo: 75, title: 'to V và so that (để làm gì)', pattern: 'to + động từ · in order to + động từ · so that + chủ ngữ + can / will',
    explain: 'Nói mục đích. to V là cách ngắn nhất. in order to trang trọng hơn. so that đi với cả một câu.',
    tip: 'I jog to lose weight\nin order to stay healthy\nso that I can sleep well',
    examples: [{ en: 'I go to the gym to build muscle.', vi: 'Tôi đến phòng tập để tăng cơ.' }, { en: 'She changed her diet in order to lose weight.', vi: 'Cô ấy thay đổi chế độ ăn để giảm cân.' }, { en: 'He jogs every morning so that he has more energy.', vi: 'Anh ấy chạy bộ mỗi sáng để có nhiều năng lượng hơn.' }], allow: ['in order to', 'so that', 'lose', 'build'] });
  G({ id: 'g76', lessonNo: 76, title: 'Câu điều kiện loại 1', pattern: 'If + hiện tại đơn, … will + động từ',
    explain: 'Nói điều có thể xảy ra ở hiện tại hoặc tương lai. Sau if không dùng will. Có thể thay will bằng can, may, should.',
    tip: 'If we recycle, we will save money\nĐảo được: We will … if we …\nSai: If we will recycle',
    examples: [{ en: 'If we recycle plastic, there will be less waste.', vi: 'Nếu chúng ta tái chế nhựa thì sẽ có ít rác hơn.' }, { en: "The planet will be hotter if we don't protect it.", vi: 'Trái đất sẽ nóng hơn nếu chúng ta không bảo vệ nó.' }, { en: 'If you see litter, you should pick it up.', vi: 'Nếu thấy rác, bạn nên nhặt lên.' }], allow: ['if', 'less', 'pick up'] });
  G({ id: 'g77', lessonNo: 77, title: 'Câu bị động ở quá khứ', pattern: 'was / were + V3 (+ by …)',
    explain: 'Giống câu bị động hiện tại, chỉ đổi am/is/are thành was/were.',
    tip: 'destroy → was destroyed = đã bị phá hủy\nbuild → were built = đã được xây\nby the flood = bởi trận lũ',
    examples: [{ en: 'The village was destroyed by the flood.', vi: 'Ngôi làng đã bị trận lũ phá hủy.' }, { en: 'Ten people were rescued last night.', vi: 'Tối qua mười người đã được cứu.' }, { en: 'The road was closed after the landslide.', vi: 'Con đường đã bị chặn sau vụ sạt lở.' }], allow: ['was', 'were', 'by', 'village', 'destroyed'] });
  G({ id: 'g78', lessonNo: 78, title: 'Mệnh đề quan hệ where, when, whose', pattern: 'nơi chốn + where · thời gian + when · người + whose + danh từ',
    explain: 'where thay cho nơi chốn, when thay cho thời gian, whose nghĩa là "của người đó" và luôn đi với danh từ.',
    tip: 'the cave where he slept = cái hang nơi anh ấy ngủ\nthe day when we met = ngày chúng ta gặp nhau\nthe man whose dog … = người đàn ông có con chó …',
    examples: [{ en: 'This is the valley where I was born.', vi: 'Đây là thung lũng nơi tôi sinh ra.' }, { en: 'I remember the day when we saw the ocean.', vi: 'Tôi nhớ ngày chúng tôi nhìn thấy đại dương.' }, { en: 'I met a man whose house is on a cliff.', vi: 'Tôi đã gặp một người có ngôi nhà trên vách đá.' }], allow: ['where', 'when', 'whose', 'born', 'remember'] });
  G({ id: 'g79', lessonNo: 79, title: 'although (mặc dù)', pattern: 'Although + câu 1, câu 2 · câu 1, but câu 2',
    explain: 'although nối hai ý trái ngược. Đã dùng although thì không dùng but trong cùng câu. though và even though có nghĩa tương tự.',
    tip: 'Although it rained, they worked\nIt rained, but they worked\nSai: Although …, but …',
    examples: [{ en: 'Although the soil is dry, the crop is good.', vi: 'Mặc dù đất khô, vụ mùa vẫn tốt.' }, { en: 'He works on a farm although he is seventy.', vi: 'Ông ấy vẫn làm ở nông trại dù đã bảy mươi tuổi.' }, { en: 'The goat was small, but it was strong.', vi: 'Con dê nhỏ nhưng khỏe.' }], allow: ['although', 'though', 'but'] });
  G({ id: 'g80', lessonNo: 80, title: 'Quá khứ đơn hay hiện tại hoàn thành', pattern: 'quá khứ đơn: có thời điểm rõ · hiện tại hoàn thành: không nói thời điểm',
    explain: 'Có yesterday, last year, in 2010, … ago thì dùng quá khứ đơn. Không nói rõ khi nào, hoặc còn kéo dài tới nay, thì dùng hiện tại hoàn thành.',
    tip: 'They built the tower in 2010\nThey have built three towers\nSai: have built … in 2010',
    examples: [{ en: 'They built this tower in 2010.', vi: 'Họ xây tòa tháp này vào năm 2010.' }, { en: 'The company has built ten apartments.', vi: 'Công ty đã xây mười căn hộ.' }, { en: 'I have never seen a skyscraper.', vi: 'Tôi chưa bao giờ nhìn thấy tòa nhà chọc trời.' }], allow: ['built', 'have', 'company'] });
  G({ id: 'g81', lessonNo: 81, title: 'Câu tường thuật', pattern: 'said (that) … · told + người + (that) …',
    explain: 'Thuật lại lời người khác thì thường lùi thì về quá khứ một bậc và đổi I, you cho phù hợp. told phải có người nghe đi sau, said thì không.',
    tip: '"I am busy" → He said (that) he was busy\nam, is → was · will → would · can → could\ntoday → that day · tomorrow → the next day',
    examples: [{ en: 'The reporter said that the news was true.', vi: 'Phóng viên nói rằng tin đó là thật.' }, { en: 'The journalist told us that she would write an article.', vi: 'Nhà báo nói với chúng tôi rằng cô ấy sẽ viết một bài báo.' }, { en: 'He said he read the magazine every week.', vi: 'Anh ấy nói tuần nào anh ấy cũng đọc tạp chí đó.' }], allow: ['said', 'told', 'that', 'would', 'could', 'true'] });
  G({ id: 'g82', lessonNo: 82, title: 'Câu hỏi đuôi', pattern: "câu khẳng định, + isn't it? · câu phủ định, + is it?",
    explain: 'Thêm vào cuối câu để hỏi lại cho chắc, giống "phải không?". Vế trước khẳng định thì đuôi phủ định và ngược lại.',
    tip: "It is good, isn't it?\nYou like it, don't you?\nShe didn't come, did she?\nLet's go, shall we?",
    examples: [{ en: "This novel is good, isn't it?", vi: 'Quyển tiểu thuyết này hay, phải không?' }, { en: "You like comedies, don't you?", vi: 'Bạn thích phim hài, đúng không?' }, { en: "The actor didn't come, did he?", vi: 'Nam diễn viên đó không đến, phải không?' }], allow: ["isn't", "don't", 'did'] });
  G({ id: 'g83', lessonNo: 83, title: 'may, might, could (có thể là)', pattern: 'may / might / could + động từ nguyên mẫu',
    explain: 'Nói điều có thể đúng nhưng không chắc. might và could kém chắc hơn may một chút. Phủ định: may not, might not.',
    tip: 'He may be the thief = có thể anh ta là tên trộm\nShe might know = có thể cô ấy biết\nmight not = có thể không',
    examples: [{ en: 'The witness may know the thief.', vi: 'Nhân chứng có thể biết tên trộm.' }, { en: 'He might go to prison.', vi: 'Anh ta có thể phải vào tù.' }, { en: 'The victim might not remember everything.', vi: 'Nạn nhân có thể không nhớ hết mọi thứ.' }], allow: ['may', 'might', 'could', 'remember', 'everything'] });
  G({ id: 'g84', lessonNo: 84, title: 'Tính từ + giới từ', pattern: 'good at · interested in · afraid of · famous for · different from',
    explain: 'Mỗi tính từ đi với một giới từ cố định, nên học cả cụm. Sau giới từ là danh từ hoặc V-ing.',
    tip: 'good at / bad at\ninterested in · proud of · afraid of\nfamous for · responsible for · ready for\ndifferent from · similar to',
    examples: [{ en: 'This university is famous for its campus.', vi: 'Trường đại học này nổi tiếng về khuôn viên.' }, { en: 'She is interested in learning English.', vi: 'Cô ấy hứng thú với việc học tiếng Anh.' }, { en: 'He is good at giving lectures.', vi: 'Ông ấy giảng bài giỏi.' }], allow: ['good at', 'interested in', 'famous for', 'proud of', 'afraid of', 'different from'] });
  G({ id: 'g85', lessonNo: 85, title: 'Câu điều kiện loại 0', pattern: 'If + hiện tại đơn, hiện tại đơn',
    explain: 'Nói sự thật hoặc quy luật lúc nào cũng đúng. Có thể thay if bằng when.',
    tip: 'If you heat ice, it melts\nIf you mix red and white, you get pink\nKhác loại 1: ở đây không có will',
    examples: [{ en: 'If you cut a square in half, you get two rectangles.', vi: 'Nếu cắt đôi hình vuông, bạn được hai hình chữ nhật.' }, { en: 'If the speed goes up, the time goes down.', vi: 'Nếu tốc độ tăng thì thời gian giảm.' }, { en: 'Ice melts if you heat it.', vi: 'Nước đá tan nếu bạn đun nóng nó.' }], allow: ['if', 'get', 'heat', 'ice', 'melt'] });
})();
