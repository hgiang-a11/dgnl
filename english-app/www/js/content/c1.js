/*
 * CẤP C1 – CAO CẤP (bài 116–140). Tạo tự động bởi scripts/build-content.mjs từ data/excel.json và data/noi-dung/ — không sửa tay.
 */
(function () {
  const D = (window.COURSE_DATA = window.COURSE_DATA || { lessons: [], grammar: [] });
  const W = (en, vi, ipa, emoji, exEn, exVi, enCh, viCh) => ({ en, vi, ipa, emoji, ex: { en: exEn, vi: exVi, enChunks: enCh, viChunks: viCh } });
  const L = (no, title, icon, grammarId, words, more) => D.lessons.push({
    id: 'C1-' + String(no).padStart(2, '0'), no, phase: 'C1', title, icon, grammarId, words,
    extra: more.extra || [], dialog: more.dialog, ask: more.ask, review: !!more.review,
  });
  const G = (g) => D.grammar.push(g);

  L(116, 'Tài chính', '💹', 'g66', [
    W('asset', 'tài sản', '/ˈæset/', '🏦', "This building is the company's biggest asset.", 'Tòa nhà này là tài sản lớn nhất của công ty.', ['This building', 'is', "the company's biggest asset."], ['Tòa nhà này', 'là', 'tài sản lớn nhất của công ty.']),
    W('liability', 'khoản nợ; trách nhiệm pháp lý', '/laɪəˈbɪlɪti/', '⛓️', 'A loan is a liability because you have to pay it back.', 'Khoản vay là một khoản nợ vì bạn phải trả lại nó.', ['A loan', 'is a liability', 'because you have to pay it back.'], ['Khoản vay', 'là một khoản nợ', 'vì bạn phải trả lại nó.']),
    W('revenue', 'doanh thu', '/ˈrevənuː/', '💵', 'Half of the revenue is used to pay salaries.', 'Một nửa doanh thu được dùng để trả lương.', ['Half of the revenue', 'is used', 'to pay salaries.'], ['Một nửa doanh thu', 'được dùng', 'để trả lương.']),
    W('currency', 'tiền tệ', '/ˈkɜːrənsi/', '💱', 'You can exchange your currency at the airport.', 'Bạn có thể đổi tiền tệ của mình ở sân bay.', ['You can exchange', 'your currency', 'at the airport.'], ['Bạn có thể đổi', 'tiền tệ của mình', 'ở sân bay.']),
    W('inflation', 'lạm phát', '/ɪnˈfleɪʃn/', '🎈', 'Because of inflation, everything is more expensive this year.', 'Vì lạm phát, mọi thứ năm nay đều đắt hơn.', ['Because of inflation,', 'everything', 'is more expensive this year.'], ['Vì lạm phát,', 'mọi thứ', 'năm nay đều đắt hơn.']),
    W('recession', 'suy thoái kinh tế', '/rɪˈseʃn/', '📉', 'During the recession, many shops were closed.', 'Trong thời kỳ suy thoái, nhiều cửa hàng đã phải đóng cửa.', ['During the recession,', 'many shops', 'were closed.'], ['Trong thời kỳ suy thoái,', 'nhiều cửa hàng', 'đã phải đóng cửa.']),
    W('stock market', 'thị trường chứng khoán', '/stɑːk ˈmɑːrkət/', '💹', 'He lost all his savings in the stock market.', 'Ông ấy đã mất toàn bộ tiền tiết kiệm vào thị trường chứng khoán.', ['He lost', 'all his savings', 'in the stock market.'], ['Ông ấy đã mất', 'toàn bộ tiền tiết kiệm', 'vào thị trường chứng khoán.']),
    W('dividend', 'cổ tức', '/ˈdɪvɪdend/', '💰', 'The shareholders received their first dividend.', 'Các cổ đông đã nhận được khoản cổ tức đầu tiên.', ['The shareholders', 'received', 'their first dividend.'], ['Các cổ đông', 'đã nhận được', 'khoản cổ tức đầu tiên.']),
    W('bankruptcy', 'sự phá sản', '/ˈbæŋkrəpsi/', '🏚️', 'After the recession, many companies were near bankruptcy.', 'Sau đợt suy thoái, nhiều công ty đứng bên bờ phá sản.', ['After the recession,', 'many companies', 'were near bankruptcy.'], ['Sau đợt suy thoái,', 'nhiều công ty', 'đứng bên bờ phá sản.']),
    W('audit', 'cuộc kiểm toán', '/ˈɔːdɪt/', '🔍', 'The audit must be finished by Friday.', 'Cuộc kiểm toán phải hoàn tất chậm nhất vào thứ Sáu.', ['The audit', 'must be finished', 'by Friday.'], ['Cuộc kiểm toán', 'phải hoàn tất', 'chậm nhất vào thứ Sáu.']),
  ], {
    dialog: [['A', 'Why is the stock market closed today?', 'Sao hôm nay thị trường chứng khoán đóng cửa?'], ['B', 'It is Sunday. It is always closed on Sundays.', 'Hôm nay Chủ nhật. Chủ nhật lúc nào chẳng đóng cửa.'], ['A', 'Good! My money is safe for one day!', 'Tốt! Tiền của mình được an toàn một ngày!'], ['B', 'If you had bought ice cream, you would have been happier!', 'Giá mà bạn mua kem thì bạn đã vui hơn rồi!']],
    ask: { q: 'What would you do if someone gave you a lot of money?', vi: 'Nếu có người cho bạn thật nhiều tiền, bạn sẽ làm gì?', sample: "I would keep half of it in the bank, and I would use the other half to help my family. I wouldn't put it in the stock market because I am too careful." },
    review: true,
  });

  L(117, 'Lãnh đạo', '🧑‍💼', 'g67', [
    W('leadership', 'khả năng lãnh đạo', '/ˈliːdərʃɪp/', '👑', 'Good leadership helps people enjoy their work.', 'Lãnh đạo tốt giúp mọi người yêu thích công việc.', ['Good leadership', 'helps people', 'enjoy their work.'], ['Lãnh đạo tốt', 'giúp mọi người', 'yêu thích công việc.']),
    W('strategy', 'chiến lược', '/ˈstrætədʒi/', '♟️', 'The coach changed the strategy during the game.', 'Huấn luyện viên đã thay đổi chiến lược ngay trong trận đấu.', ['The coach', 'changed the strategy', 'during the game.'], ['Huấn luyện viên', 'đã thay đổi chiến lược', 'ngay trong trận đấu.']),
    W('objective', 'mục tiêu', '/əbˈdʒektɪv/', '🎯', 'Our objective is to finish the work before the deadline.', 'Mục tiêu của chúng ta là làm xong việc trước hạn chót.', ['Our objective', 'is to finish the work', 'before the deadline.'], ['Mục tiêu của chúng ta', 'là làm xong việc', 'trước hạn chót.']),
    W('initiative', 'sáng kiến; tính chủ động', '/ɪˈnɪʃətɪv/', '🙋', 'She took the initiative and called the client herself.', 'Cô ấy chủ động và tự gọi cho khách hàng.', ['She took the initiative', 'and called', 'the client herself.'], ['Cô ấy chủ động', 'và tự gọi', 'cho khách hàng.']),
    W('vision', 'tầm nhìn; thị lực', '/ˈvɪʒn/', '🔭', "The director's vision is a city without cars.", 'Tầm nhìn của giám đốc là một thành phố không có ô tô.', ["The director's vision", 'is a city', 'without cars.'], ['Tầm nhìn của giám đốc', 'là một thành phố', 'không có ô tô.']),
    W('consensus', 'sự đồng thuận', '/kənˈsensəs/', '🤝', 'After two hours, we reached a consensus.', 'Sau hai tiếng, chúng tôi đã đạt được sự đồng thuận.', ['After two hours,', 'we reached', 'a consensus.'], ['Sau hai tiếng,', 'chúng tôi đã đạt được', 'sự đồng thuận.']),
    W('delegate', 'giao việc, ủy quyền', '/ˈdeləɡeɪt/', '📤', 'A good boss delegates work to the team.', 'Một người sếp giỏi giao việc cho cả nhóm.', ['A good boss', 'delegates work', 'to the team.'], ['Một người sếp giỏi', 'giao việc', 'cho cả nhóm.']),
    W('collaborate', 'hợp tác', '/kəˈlæbəreɪt/', '🧑‍🤝‍🧑', 'The two schools are collaborating on a new program.', 'Hai trường đang hợp tác trong một chương trình mới.', ['The two schools', 'are collaborating', 'on a new program.'], ['Hai trường', 'đang hợp tác', 'trong một chương trình mới.']),
    W('restructure', 'tái cơ cấu', '/riˈstrʌktʃər/', '🏗️', 'The company was restructured after the recession.', 'Công ty đã được tái cơ cấu sau đợt suy thoái.', ['The company', 'was restructured', 'after the recession.'], ['Công ty', 'đã được tái cơ cấu', 'sau đợt suy thoái.']),
    W('accountable', 'chịu trách nhiệm', '/əˈkaʊntəbl/', '✍️', 'The director is accountable to the shareholders.', 'Giám đốc phải chịu trách nhiệm trước các cổ đông.', ['The director', 'is accountable', 'to the shareholders.'], ['Giám đốc', 'phải chịu trách nhiệm', 'trước các cổ đông.']),
  ], {
    dialog: [['A', 'Do you enjoy being the boss?', 'Bạn có thích làm sếp không?'], ['B', 'Yes, but I avoid working too much. I delegate everything.', 'Có, nhưng mình tránh làm quá nhiều. Việc gì mình cũng giao cho người khác.'], ['A', 'So who is accountable for the mistakes?', 'Thế ai chịu trách nhiệm khi có lỗi?'], ['B', 'I delegated that too!', 'Việc đó mình cũng giao luôn rồi!']],
    ask: { q: 'Do you prefer working by yourself or collaborating with a team?', vi: 'Bạn thích làm việc một mình hay hợp tác với cả nhóm?', sample: "I enjoy collaborating with a team because everyone is good at something different. But I don't mind working by myself when the deadline is near." },
    review: true,
  });

  L(118, 'Khởi nghiệp', '💡', 'g68', [
    W('entrepreneur', 'người khởi nghiệp, doanh nhân', '/ˌɑːntrəprəˈnɜːr/', '🧑‍💼', 'The young entrepreneur slept in his office for a year.', 'Nhà khởi nghiệp trẻ đã ngủ ở văn phòng suốt một năm.', ['The young entrepreneur', 'slept in his office', 'for a year.'], ['Nhà khởi nghiệp trẻ', 'đã ngủ ở văn phòng', 'suốt một năm.']),
    W('startup', 'công ty khởi nghiệp', '/ˈstɑːrtʌp/', '🚀', 'Their startup has three employees and just one desk.', 'Công ty khởi nghiệp của họ có ba nhân viên và chỉ một cái bàn.', ['Their startup', 'has three employees', 'and just one desk.'], ['Công ty khởi nghiệp của họ', 'có ba nhân viên', 'và chỉ một cái bàn.']),
    W('venture', 'dự án kinh doanh mạo hiểm', '/ˈventʃər/', '🎲', 'My uncle lost a lot of money in his first venture.', 'Chú tôi đã mất rất nhiều tiền trong dự án kinh doanh đầu tiên.', ['My uncle', 'lost a lot of money', 'in his first venture.'], ['Chú tôi', 'đã mất rất nhiều tiền', 'trong dự án kinh doanh đầu tiên.']),
    W('prototype', 'nguyên mẫu', '/ˈproʊtətaɪp/', '🛠️', 'The prototype is made of wood and tape.', 'Nguyên mẫu được làm bằng gỗ và băng dính.', ['The prototype', 'is made', 'of wood and tape.'], ['Nguyên mẫu', 'được làm', 'bằng gỗ và băng dính.']),
    W('patent', 'bằng sáng chế', '/ˈpætənt/', '📜', 'She has nine patents but no degree.', 'Bà ấy có chín bằng sáng chế nhưng không có bằng đại học.', ['She has', 'nine patents', 'but no degree.'], ['Bà ấy có', 'chín bằng sáng chế', 'nhưng không có bằng đại học.']),
    W('innovation', 'sự đổi mới', '/ˌɪnəˈveɪʃn/', '💡', 'This innovation helps doctors find diseases early.', 'Sự đổi mới này giúp bác sĩ phát hiện bệnh sớm.', ['This innovation', 'helps doctors', 'find diseases early.'], ['Sự đổi mới này', 'giúp bác sĩ', 'phát hiện bệnh sớm.']),
    W('breakthrough', 'bước đột phá', '/ˈbreɪkθruː/', '🧨', 'After ten years of research, they had a breakthrough.', 'Sau mười năm nghiên cứu, họ đã có một bước đột phá.', ['After ten years of research,', 'they had', 'a breakthrough.'], ['Sau mười năm nghiên cứu,', 'họ đã có', 'một bước đột phá.']),
    W('competitor', 'đối thủ cạnh tranh', '/kəmˈpetətər/', '🥊', 'Our biggest competitor is also our neighbor.', 'Đối thủ lớn nhất của chúng tôi cũng chính là hàng xóm của chúng tôi.', ['Our biggest competitor', 'is also', 'our neighbor.'], ['Đối thủ lớn nhất của chúng tôi', 'cũng chính là', 'hàng xóm của chúng tôi.']),
    W('niche', 'thị trường ngách', '/nɪtʃ/', '🐕', 'They found a niche: umbrellas for dogs.', 'Họ đã tìm ra một thị trường ngách: ô cho chó.', ['They found', 'a niche:', 'umbrellas for dogs.'], ['Họ đã tìm ra', 'một thị trường ngách:', 'ô cho chó.']),
    W('franchise', 'nhượng quyền thương mại', '/ˈfræntʃaɪz/', '🏪', 'He has just bought a franchise of a famous coffee shop.', 'Anh ấy vừa mua nhượng quyền thương mại của một quán cà phê nổi tiếng.', ['He has just bought', 'a franchise', 'of a famous coffee shop.'], ['Anh ấy vừa mua', 'nhượng quyền thương mại', 'của một quán cà phê nổi tiếng.']),
  ], {
    dialog: [['A', 'When my startup is famous, I will buy you a car!', 'Khi công ty của mình nổi tiếng, mình sẽ mua cho bạn một chiếc ô tô!'], ['B', 'What does your startup sell?', 'Công ty của bạn bán gì?'], ['A', 'I will tell you as soon as I know!', 'Mình sẽ nói cho bạn ngay khi mình biết!'], ['B', "I won't say thank you until I have the key!", 'Mình sẽ chưa cảm ơn cho đến khi cầm được chìa khóa!']],
    ask: { q: 'If you had a startup, what would it sell?', vi: 'Nếu có một công ty khởi nghiệp, bạn sẽ bán gì?', sample: "My startup would sell backpacks that never get wet. I would design a prototype first, and I wouldn't launch it until all my friends had tested it." },
    review: true,
  });

  L(119, 'Tranh luận', '🗣️', 'g69', [
    W('debate', 'cuộc tranh luận', '/dəˈbeɪt/', '🎙️', 'The debate between the two candidates took three hours.', 'Cuộc tranh luận giữa hai ứng viên kéo dài ba tiếng.', ['The debate', 'between the two candidates', 'took three hours.'], ['Cuộc tranh luận', 'giữa hai ứng viên', 'kéo dài ba tiếng.']),
    W('argument', 'lý lẽ; cuộc cãi vã', '/ˈɑːrɡjəmənt/', '😤', 'My brother and I had an argument because of a sandwich.', 'Anh trai và tôi đã cãi nhau vì một cái bánh mì.', ['My brother and I', 'had an argument', 'because of a sandwich.'], ['Anh trai và tôi', 'đã cãi nhau', 'vì một cái bánh mì.']),
    W('controversy', 'sự tranh cãi', '/ˈkɑːntrəvɜːrsi/', '🌪️', "The controversy didn't stop until the director resigned.", 'Sự tranh cãi không dừng lại cho đến khi giám đốc từ chức.', ['The controversy', "didn't stop", 'until the director resigned.'], ['Sự tranh cãi', 'không dừng lại', 'cho đến khi giám đốc từ chức.']),
    W('assumption', 'giả định', '/əˈsʌmpʃn/', '🤔', 'Do you have evidence, or is it just an assumption?', 'Bạn có bằng chứng không, hay đó chỉ là một giả định?', ['Do you have evidence,', 'or is it', 'just an assumption?'], ['Bạn có bằng chứng không,', 'hay đó', 'chỉ là một giả định?']),
    W('perspective', 'góc nhìn', '/pərˈspektɪv/', '👓', "From the cat's perspective, we are its employees.", 'Từ góc nhìn của con mèo, chúng ta là nhân viên của nó.', ["From the cat's perspective,", 'we are', 'its employees.'], ['Từ góc nhìn của con mèo,', 'chúng ta là', 'nhân viên của nó.']),
    W('criticism', 'sự chỉ trích, phê bình', '/ˈkrɪtɪsɪzəm/', '📝', 'He smiled and said thank you for the criticism.', 'Anh ấy mỉm cười và nói cảm ơn vì lời phê bình.', ['He smiled', 'and said thank you', 'for the criticism.'], ['Anh ấy mỉm cười', 'và nói cảm ơn', 'vì lời phê bình.']),
    W('compromise', 'sự thỏa hiệp', '/ˈkɑːmprəmaɪz/', '🤝', 'The compromise was this: he cooks, and she washes the plates.', 'Thỏa hiệp là thế này: anh ấy nấu ăn, còn cô ấy rửa bát.', ['The compromise was this:', 'he cooks,', 'and she washes the plates.'], ['Thỏa hiệp là thế này:', 'anh ấy nấu ăn,', 'còn cô ấy rửa bát.']),
    W('persuade', 'thuyết phục', '/pərˈsweɪd/', '🗣️', 'She persuaded her father to buy a rabbit.', 'Cô ấy đã thuyết phục bố mua một con thỏ.', ['She persuaded', 'her father', 'to buy a rabbit.'], ['Cô ấy đã thuyết phục', 'bố', 'mua một con thỏ.']),
    W('contradict', 'mâu thuẫn, nói trái lại', '/ˌkɑːntrəˈdɪkt/', '🔄', 'The witness contradicted himself during the trial.', 'Nhân chứng đã tự mâu thuẫn trong phiên tòa.', ['The witness', 'contradicted himself', 'during the trial.'], ['Nhân chứng', 'đã tự mâu thuẫn', 'trong phiên tòa.']),
    W('refute', 'bác bỏ', '/rɪˈfjuːt/', '❌', 'The scientist refuted that old theory.', 'Nhà khoa học đã bác bỏ lý thuyết cũ đó.', ['The scientist', 'refuted', 'that old theory.'], ['Nhà khoa học', 'đã bác bỏ', 'lý thuyết cũ đó.']),
  ], {
    dialog: [['A', 'Could you tell me why you are angry?', 'Bạn cho mình biết vì sao bạn giận được không?'], ['B', 'I am not angry! You always contradict me!', 'Mình có giận đâu! Bạn lúc nào cũng nói trái ý mình!'], ['A', "No, I don't!", 'Làm gì có!'], ['B', 'Do you know what you have just done?', 'Bạn có biết bạn vừa làm gì không?']],
    ask: { q: 'What do you do when you have an argument with a friend?', vi: 'Bạn làm gì khi cãi nhau với một người bạn?', sample: "I listen to my friend's perspective first. I can't always persuade everyone, so we usually find a compromise before we go home." },
    review: true,
  });

  L(120, 'Truyền thông', '📺', 'g70', [
    W('journalism', 'nghề báo', '/ˈdʒɜːrnəlɪzəm/', '🗞️', 'She studied journalism because she loves asking questions.', 'Cô ấy học nghề báo vì cô ấy thích đặt câu hỏi.', ['She studied journalism', 'because she loves', 'asking questions.'], ['Cô ấy học nghề báo', 'vì cô ấy thích', 'đặt câu hỏi.']),
    W('coverage', 'việc đưa tin; phạm vi', '/ˈkʌvərədʒ/', '🎥', 'The coverage of the flood was on every channel.', 'Việc đưa tin về trận lũ có trên mọi kênh.', ['The coverage', 'of the flood', 'was on every channel.'], ['Việc đưa tin', 'về trận lũ', 'có trên mọi kênh.']),
    W('editorial', 'bài xã luận', '/ˌedəˈtɔːriəl/', '✍️', "The editorial refuted the minister's policy.", 'Bài xã luận đã bác bỏ chính sách của bộ trưởng.', ['The editorial', 'refuted', "the minister's policy."], ['Bài xã luận', 'đã bác bỏ', 'chính sách của bộ trưởng.']),
    W('tabloid', 'báo lá cải', '/ˈtæblɔɪd/', '📰', 'The tabloid said that the singer had ten dogs.', 'Tờ báo lá cải nói rằng ca sĩ đó có mười con chó.', ['The tabloid', 'said that', 'the singer had ten dogs.'], ['Tờ báo lá cải', 'nói rằng', 'ca sĩ đó có mười con chó.']),
    W('press conference', 'cuộc họp báo', '/pres ˈkɑːnfərəns/', '🎤', 'The coach yawned during the press conference.', 'Huấn luyện viên đã ngáp trong buổi họp báo.', ['The coach', 'yawned', 'during the press conference.'], ['Huấn luyện viên', 'đã ngáp', 'trong buổi họp báo.']),
    W('censorship', 'sự kiểm duyệt', '/ˈsensərʃɪp/', '✂️', 'Because of censorship, the last scene was cut.', 'Vì kiểm duyệt, cảnh cuối đã bị cắt.', ['Because of censorship,', 'the last scene', 'was cut.'], ['Vì kiểm duyệt,', 'cảnh cuối', 'đã bị cắt.']),
    W('propaganda', 'sự tuyên truyền', '/ˌprɑːpəˈɡændə/', '📢', "That isn't news. It is just propaganda.", 'Đó không phải là tin tức. Đó chỉ là sự tuyên truyền.', ["That isn't news.", 'It is', 'just propaganda.'], ['Đó không phải là tin tức.', 'Đó', 'chỉ là sự tuyên truyền.']),
    W('misinformation', 'thông tin sai lệch', '/ˌmɪsɪnfərˈmeɪʃn/', '🦠', 'Misinformation spreads faster than a virus.', 'Thông tin sai lệch lan nhanh hơn cả vi-rút.', ['Misinformation', 'spreads faster', 'than a virus.'], ['Thông tin sai lệch', 'lan nhanh hơn', 'cả vi-rút.']),
    W('bias', 'sự thiên vị', '/ˈbaɪəs/', '⚖️', 'A good journalist writes without bias.', 'Một nhà báo giỏi viết không thiên vị.', ['A good journalist', 'writes', 'without bias.'], ['Một nhà báo giỏi', 'viết', 'không thiên vị.']),
    W('credible', 'đáng tin', '/ˈkredəbl/', '✅', "The witness wasn't credible because he kept laughing.", 'Nhân chứng không đáng tin vì ông ấy cứ cười mãi.', ['The witness', "wasn't credible", 'because he kept laughing.'], ['Nhân chứng', 'không đáng tin', 'vì ông ấy cứ cười mãi.']),
  ], {
    dialog: [['A', 'What were you doing during the press conference?', 'Trong buổi họp báo bạn làm gì vậy?'], ['B', 'I was listening very carefully.', 'Mình lắng nghe rất kỹ.'], ['A', 'But we saw you on channel six. You were sleeping!', 'Nhưng bọn mình thấy bạn trên kênh sáu. Bạn đang ngủ mà!'], ['B', 'That is misinformation!', 'Đó là thông tin sai lệch!']],
    ask: { q: "What were you doing at eight o'clock last night?", vi: 'Tám giờ tối qua bạn đang làm gì?', sample: "At eight o'clock last night, I was watching the coverage of a football game with my father. My mother was reading an editorial, and she wasn't listening to us." },
    review: true,
  });

  L(121, 'Vấn đề xã hội', '🤝', 'g71', [
    W('inequality', 'sự bất bình đẳng', '/ˌɪnɪˈkwɑːləti/', '⚖️', 'The new law protects workers from inequality.', 'Luật mới bảo vệ người lao động khỏi sự bất bình đẳng.', ['The new law', 'protects workers', 'from inequality.'], ['Luật mới', 'bảo vệ người lao động', 'khỏi sự bất bình đẳng.']),
    W('discrimination', 'sự phân biệt đối xử', '/dɪˌskrɪməˈneɪʃn/', '🚫', 'She lost her job because of discrimination.', 'Cô ấy mất việc vì sự phân biệt đối xử.', ['She lost her job', 'because of', 'discrimination.'], ['Cô ấy mất việc', 'vì', 'sự phân biệt đối xử.']),
    W('poverty', 'sự nghèo đói', '/ˈpɑːvərti/', '🥣', 'He was born in poverty, but now he helps others.', 'Ông ấy sinh ra trong nghèo đói, nhưng giờ ông giúp đỡ người khác.', ['He was born in poverty,', 'but now', 'he helps others.'], ['Ông ấy sinh ra trong nghèo đói,', 'nhưng giờ', 'ông giúp đỡ người khác.']),
    W('charity', 'tổ chức từ thiện', '/ˈtʃerɪti/', '🎁', 'We gave our old clothes to a charity.', 'Chúng tôi đã tặng quần áo cũ cho một tổ chức từ thiện.', ['We gave', 'our old clothes', 'to a charity.'], ['Chúng tôi đã tặng', 'quần áo cũ', 'cho một tổ chức từ thiện.']),
    W('refugee', 'người tị nạn', '/ˈrefjuːdʒi/', '⛺', 'The refugees walked for nine days.', 'Những người tị nạn đã đi bộ suốt chín ngày.', ['The refugees', 'walked', 'for nine days.'], ['Những người tị nạn', 'đã đi bộ', 'suốt chín ngày.']),
    W('immigrant', 'người nhập cư', '/ˈɪməɡrənt/', '🧳', 'This restaurant was opened by two immigrants.', 'Nhà hàng này được mở bởi hai người nhập cư.', ['This restaurant', 'was opened', 'by two immigrants.'], ['Nhà hàng này', 'được mở', 'bởi hai người nhập cư.']),
    W('minority', 'thiểu số', '/maɪˈnɔːrəti/', '👥', 'Just a minority of the students walk to school.', 'Chỉ một thiểu số học sinh đi bộ đến trường.', ['Just a minority', 'of the students', 'walk to school.'], ['Chỉ một thiểu số', 'học sinh', 'đi bộ đến trường.']),
    W('welfare', 'phúc lợi', '/ˈwelfer/', '🏥', "The new policy is good for children's welfare.", 'Chính sách mới có lợi cho phúc lợi của trẻ em.', ['The new policy', 'is good', "for children's welfare."], ['Chính sách mới', 'có lợi', 'cho phúc lợi của trẻ em.']),
    W('volunteer', 'tình nguyện viên', '/ˌvɑːlənˈtɪr/', '🙋', 'The volunteers cooked dinner for homeless people.', 'Các tình nguyện viên đã nấu bữa tối cho người vô gia cư.', ['The volunteers', 'cooked dinner', 'for homeless people.'], ['Các tình nguyện viên', 'đã nấu bữa tối', 'cho người vô gia cư.']),
    W('homeless', 'vô gia cư', '/ˈhoʊmləs/', '🧥', 'A homeless man found my wallet and gave it back.', 'Một người đàn ông vô gia cư tìm thấy ví của tôi và trả lại.', ['A homeless man', 'found my wallet', 'and gave it back.'], ['Một người đàn ông vô gia cư', 'tìm thấy ví của tôi', 'và trả lại.']),
  ], {
    dialog: [['A', 'How long does it take to cook for all these people?', 'Nấu ăn cho từng này người mất bao lâu?'], ['B', 'It takes three hours to cook and ten minutes to eat!', 'Mất ba tiếng để nấu và mười phút để ăn!'], ['A', 'I am a new volunteer. What should I do?', 'Mình là tình nguyện viên mới. Mình nên làm gì?'], ['B', 'You can wash the plates. It just takes four hours!', 'Bạn rửa bát nhé. Chỉ mất bốn tiếng thôi!']],
    ask: { q: 'How would you help homeless people in your city?', vi: 'Bạn sẽ giúp người vô gia cư ở thành phố mình thế nào?', sample: 'I would be a volunteer for a charity and cook hot soup every Sunday. It takes just one hour to cook the soup, but it can make many people happy.' },
    review: true,
  });

  L(122, 'Tội phạm và pháp luật', '🕵️', 'g72', [
    W('legislation', 'luật, việc lập pháp', '/ˌledʒəˈsleɪʃn/', '📜', 'The new legislation protects workers in small factories.', 'Luật mới bảo vệ công nhân ở các nhà máy nhỏ.', ['The new legislation', 'protects workers', 'in small factories.'], ['Luật mới', 'bảo vệ công nhân', 'ở các nhà máy nhỏ.']),
    W('prosecutor', 'công tố viên', '/ˈprɑːsɪkjuːtər/', '👨‍⚖️', 'The prosecutor had no evidence.', 'Công tố viên không có bằng chứng nào.', ['The prosecutor', 'had', 'no evidence.'], ['Công tố viên', 'không có', 'bằng chứng nào.']),
    W('verdict', 'phán quyết', '/ˈvɜːrdɪkt/', '🔨', 'Everyone was quiet when the judge read the verdict.', 'Mọi người im lặng khi thẩm phán đọc phán quyết.', ['Everyone was quiet', 'when the judge', 'read the verdict.'], ['Mọi người im lặng', 'khi thẩm phán', 'đọc phán quyết.']),
    W('testimony', 'lời khai', '/ˈtestəmoʊni/', '🗣️', "Her testimony contradicted the thief's.", 'Lời khai của cô ấy mâu thuẫn với lời khai của tên trộm.', ['Her testimony', 'contradicted', "the thief's."], ['Lời khai của cô ấy', 'mâu thuẫn', 'với lời khai của tên trộm.']),
    W('custody', 'sự tạm giam; quyền nuôi con', '/ˈkʌstədi/', '🔐', 'The suspect will be in custody until the trial.', 'Nghi phạm sẽ bị tạm giam cho đến phiên tòa.', ['The suspect', 'will be in custody', 'until the trial.'], ['Nghi phạm', 'sẽ bị tạm giam', 'cho đến phiên tòa.']),
    W('bail', 'tiền bảo lãnh', '/beɪl/', '💵', 'His family paid the bail in cash.', 'Gia đình anh ta đã trả tiền bảo lãnh bằng tiền mặt.', ['His family', 'paid the bail', 'in cash.'], ['Gia đình anh ta', 'đã trả tiền bảo lãnh', 'bằng tiền mặt.']),
    W('fraud', 'sự gian lận, lừa đảo', '/frɔːd/', '🃏', 'The bank lost a lot of money because of fraud.', 'Ngân hàng mất rất nhiều tiền vì bị lừa đảo.', ['The bank', 'lost a lot of money', 'because of fraud.'], ['Ngân hàng', 'mất rất nhiều tiền', 'vì bị lừa đảo.']),
    W('corruption', 'tham nhũng', '/kəˈrʌpʃn/', '🕳️', 'The reporter wrote an article on corruption.', 'Phóng viên đã viết một bài báo về tham nhũng.', ['The reporter', 'wrote an article', 'on corruption.'], ['Phóng viên', 'đã viết một bài báo', 'về tham nhũng.']),
    W('bribe', 'hối lộ', '/braɪb/', '🦴', 'The thief bribed the dog with a big bone.', 'Tên trộm đã hối lộ con chó bằng một khúc xương to.', ['The thief', 'bribed the dog', 'with a big bone.'], ['Tên trộm', 'đã hối lộ con chó', 'bằng một khúc xương to.']),
    W('smuggle', 'buôn lậu', '/ˈsmʌɡl/', '🧳', 'They smuggled ten birds in a suitcase.', 'Chúng đã buôn lậu mười con chim trong một chiếc va li.', ['They smuggled', 'ten birds', 'in a suitcase.'], ['Chúng đã buôn lậu', 'mười con chim', 'trong một chiếc va li.']),
  ], {
    dialog: [['A', 'Did you eat all the cake by yourself?', 'Con tự mình ăn hết cái bánh à?'], ['B', "I won't say anything without my lawyer.", 'Con sẽ không nói gì khi chưa có luật sư.'], ['A', 'And who is your lawyer?', 'Thế luật sư của con là ai?'], ['B', 'My grandmother. She ate half of it herself!', 'Bà nội ạ. Chính bà ăn một nửa mà!']],
    ask: { q: 'Have you ever made something by yourself?', vi: 'Bạn đã bao giờ tự tay làm thứ gì chưa?', sample: 'Yes, I made a small table by myself last summer. I cut myself with the saw, but when the table was finished, I was very proud of myself.' },
    review: true,
  });

  L(123, 'Ngoại giao', '🌐', 'g73', [
    W('diplomat', 'nhà ngoại giao', '/ˈdɪpləmæt/', '🤵', 'The diplomat smiled politely and said nothing.', 'Nhà ngoại giao mỉm cười lịch sự và không nói gì.', ['The diplomat', 'smiled politely', 'and said nothing.'], ['Nhà ngoại giao', 'mỉm cười lịch sự', 'và không nói gì.']),
    W('ambassador', 'đại sứ', '/æmˈbæsədər/', '🎩', 'The ambassador invited us to dinner at the embassy.', 'Đại sứ đã mời chúng tôi ăn tối ở đại sứ quán.', ['The ambassador', 'invited us', 'to dinner at the embassy.'], ['Đại sứ', 'đã mời chúng tôi', 'ăn tối ở đại sứ quán.']),
    W('embassy', 'đại sứ quán', '/ˈembəsi/', '🏛️', 'If you lose your passport, go to the embassy.', 'Nếu bị mất hộ chiếu, hãy đến đại sứ quán.', ['If you lose your passport,', 'go to', 'the embassy.'], ['Nếu bị mất hộ chiếu,', 'hãy đến', 'đại sứ quán.']),
    W('treaty', 'hiệp ước', '/ˈtriːti/', '📜', 'The treaty has protected this river for many years.', 'Hiệp ước đã bảo vệ con sông này trong nhiều năm.', ['The treaty', 'has protected this river', 'for many years.'], ['Hiệp ước', 'đã bảo vệ con sông này', 'trong nhiều năm.']),
    W('alliance', 'liên minh', '/əˈlaɪəns/', '🤝', 'The alliance between the cat and the dog was a surprise.', 'Liên minh giữa con mèo và con chó là một điều bất ngờ.', ['The alliance', 'between the cat and the dog', 'was a surprise.'], ['Liên minh', 'giữa con mèo và con chó', 'là một điều bất ngờ.']),
    W('sanction', 'lệnh trừng phạt', '/ˈsæŋkʃn/', '🚫', 'Because of the sanctions, fuel is more expensive.', 'Vì các lệnh trừng phạt, nhiên liệu đắt hơn.', ['Because of the sanctions,', 'fuel', 'is more expensive.'], ['Vì các lệnh trừng phạt,', 'nhiên liệu', 'đắt hơn.']),
    W('border', 'biên giới', '/ˈbɔːrdər/', '🚧', 'They crossed the border at midnight.', 'Họ đã vượt qua biên giới lúc nửa đêm.', ['They crossed', 'the border', 'at midnight.'], ['Họ đã vượt qua', 'biên giới', 'lúc nửa đêm.']),
    W('territory', 'lãnh thổ', '/ˈterɪtɔːri/', '🐅', 'A tiger always defends its territory.', 'Con hổ luôn bảo vệ lãnh thổ của nó.', ['A tiger', 'always defends', 'its territory.'], ['Con hổ', 'luôn bảo vệ', 'lãnh thổ của nó.']),
    W('sovereignty', 'chủ quyền', '/ˈsɑːvrənti/', '🏴', 'The soldiers defended the sovereignty of their island.', 'Những người lính đã bảo vệ chủ quyền hòn đảo của họ.', ['The soldiers', 'defended the sovereignty', 'of their island.'], ['Những người lính', 'đã bảo vệ chủ quyền', 'hòn đảo của họ.']),
    W('ceasefire', 'lệnh ngừng bắn', '/ˈsiːsfaɪər/', '🕊️', 'The ceasefire will start at noon.', 'Lệnh ngừng bắn sẽ bắt đầu lúc trưa.', ['The ceasefire', 'will start', 'at noon.'], ['Lệnh ngừng bắn', 'sẽ bắt đầu', 'lúc trưa.']),
  ], {
    dialog: [['A', 'My sister told me not to cross the border.', 'Chị mình bảo mình không được vượt biên giới.'], ['B', 'Which border?', 'Biên giới nào?'], ['A', 'The border in our bedroom. She put tape on the floor!', 'Biên giới trong phòng ngủ. Chị ấy dán băng dính trên sàn!'], ['B', 'You should ask your mother to be the ambassador!', 'Bạn nên nhờ mẹ làm đại sứ đi!']],
    ask: { q: 'What does your mother always tell you to do?', vi: 'Mẹ luôn bảo bạn làm gì?', sample: 'My mother always tells me to clean my room and not to leave my socks on the floor. Yesterday she asked me to help her in the garden too.' },
    review: true,
  });

  L(124, 'Sinh học', '🧬', 'g74', [
    W('cell', 'tế bào', '/sel/', '🔬', 'We looked at a skin cell through the microscope.', 'Chúng tôi đã xem một tế bào da qua kính hiển vi.', ['We looked at', 'a skin cell', 'through the microscope.'], ['Chúng tôi đã xem', 'một tế bào da', 'qua kính hiển vi.']),
    W('organism', 'sinh vật', '/ˈɔːrɡənɪzəm/', '🪱', 'Every organism needs water.', 'Mọi sinh vật đều cần nước.', ['Every organism', 'needs', 'water.'], ['Mọi sinh vật', 'đều cần', 'nước.']),
    W('species', 'loài', '/ˈspiːʃiz/', '🦋', 'There are many species of butterflies in this jungle.', 'Có nhiều loài bướm trong khu rừng này.', ['There are', 'many species of butterflies', 'in this jungle.'], ['Có', 'nhiều loài bướm', 'trong khu rừng này.']),
    W('bacteria', 'vi khuẩn', '/bækˈtɪriə/', '🦠', 'Some bacteria help us digest milk.', 'Một số vi khuẩn giúp chúng ta tiêu hóa sữa.', ['Some bacteria', 'help us', 'digest milk.'], ['Một số vi khuẩn', 'giúp chúng ta', 'tiêu hóa sữa.']),
    W('gene', 'gen', '/dʒiːn/', '🧬', 'Half of your genes come from your mother.', 'Một nửa số gen của bạn đến từ mẹ.', ['Half of your genes', 'come', 'from your mother.'], ['Một nửa số gen của bạn', 'đến', 'từ mẹ.']),
    W('chromosome', 'nhiễm sắc thể', '/ˈkroʊməsoʊm/', '➰', 'Genes are found on chromosomes.', 'Gen nằm trên nhiễm sắc thể.', ['Genes', 'are found', 'on chromosomes.'], ['Gen', 'nằm', 'trên nhiễm sắc thể.']),
    W('mutation', 'đột biến', '/mjuːˈteɪʃn/', '🐸', 'Because of a mutation, this frog has five legs.', 'Vì một đột biến, con ếch này có năm chân.', ['Because of a mutation,', 'this frog', 'has five legs.'], ['Vì một đột biến,', 'con ếch này', 'có năm chân.']),
    W('evolution', 'sự tiến hóa', '/ˌevəˈluːʃn/', '🐒', 'The museum has an exhibition on evolution.', 'Bảo tàng có một cuộc triển lãm về sự tiến hóa.', ['The museum has', 'an exhibition', 'on evolution.'], ['Bảo tàng có', 'một cuộc triển lãm', 'về sự tiến hóa.']),
    W('habitat', 'môi trường sống', '/ˈhæbətæt/', '🏞️', "Deforestation destroyed the tiger's habitat.", 'Nạn phá rừng đã phá hủy môi trường sống của loài hổ.', ['Deforestation', 'destroyed', "the tiger's habitat."], ['Nạn phá rừng', 'đã phá hủy', 'môi trường sống của loài hổ.']),
    W('predator', 'động vật săn mồi', '/ˈpredətər/', '🦅', 'The predator was sleeping when the zebras arrived.', 'Con thú săn mồi đang ngủ khi đàn ngựa vằn đến.', ['The predator', 'was sleeping', 'when the zebras arrived.'], ['Con thú săn mồi', 'đang ngủ', 'khi đàn ngựa vằn đến.']),
  ], {
    dialog: [['A', 'What were you doing when I called?', 'Lúc mình gọi bạn đang làm gì vậy?'], ['B', 'I was looking at bacteria through a microscope.', 'Mình đang xem vi khuẩn qua kính hiển vi.'], ['A', 'Where did you find them?', 'Bạn tìm thấy chúng ở đâu?'], ['B', "On my brother's sandwich. He was eating it while I was looking!", 'Trên bánh mì của anh mình. Anh ấy vẫn ăn trong lúc mình xem!']],
    ask: { q: 'What were you doing when it started raining?', vi: 'Lúc trời bắt đầu mưa bạn đang làm gì?', sample: 'I was riding my bike in the park when it started raining. While I was waiting under a big tree, I saw three different species of birds.' },
    review: true,
  });

  L(125, 'Vật lý và hóa học', '⚛️', 'g75', [
    W('atom', 'nguyên tử', '/ˈætəm/', '⚛️', 'Everything is made of atoms.', 'Mọi thứ đều được tạo nên từ nguyên tử.', ['Everything', 'is made', 'of atoms.'], ['Mọi thứ', 'đều được tạo nên', 'từ nguyên tử.']),
    W('molecule', 'phân tử', '/ˈmɑːləkjuːl/', '💧', 'A water molecule has three atoms.', 'Một phân tử nước có ba nguyên tử.', ['A water molecule', 'has', 'three atoms.'], ['Một phân tử nước', 'có', 'ba nguyên tử.']),
    W('particle', 'hạt', '/ˈpɑːrtəkl/', '✨', 'They built a tunnel to study these particles.', 'Họ đã xây một đường hầm để nghiên cứu những hạt này.', ['They built a tunnel', 'to study', 'these particles.'], ['Họ đã xây một đường hầm', 'để nghiên cứu', 'những hạt này.']),
    W('liquid', 'chất lỏng', '/ˈlɪkwəd/', '🧪', "Don't drink that liquid. It isn't juice!", 'Đừng uống chất lỏng đó. Nó không phải là nước ép đâu!', ["Don't drink that liquid.", "It isn't", 'juice!'], ['Đừng uống chất lỏng đó.', 'Nó không phải là', 'nước ép đâu!']),
    W('solid', 'chất rắn', '/ˈsɑːləd/', '🧊', 'Ice is a solid, but it melts in the sun.', 'Nước đá là chất rắn, nhưng nó tan ra dưới nắng.', ['Ice is a solid,', 'but it melts', 'in the sun.'], ['Nước đá là chất rắn,', 'nhưng nó tan ra', 'dưới nắng.']),
    W('acid', 'axit', '/ˈæsəd/', '🍋', 'There is a weak acid in lemons.', 'Có một loại axit yếu trong quả chanh.', ['There is', 'a weak acid', 'in lemons.'], ['Có', 'một loại axit yếu', 'trong quả chanh.']),
    W('magnet', 'nam châm', '/ˈmæɡnət/', '🧲', 'She keeps the photo on the fridge with a magnet.', 'Cô ấy gắn tấm ảnh lên tủ lạnh bằng nam châm.', ['She keeps', 'the photo on the fridge', 'with a magnet.'], ['Cô ấy gắn', 'tấm ảnh lên tủ lạnh', 'bằng nam châm.']),
    W('radiation', 'bức xạ', '/ˌreɪdiˈeɪʃn/', '☢️', 'The doctor went outside to avoid the radiation.', 'Bác sĩ đã ra ngoài để tránh bức xạ.', ['The doctor', 'went outside', 'to avoid the radiation.'], ['Bác sĩ', 'đã ra ngoài', 'để tránh bức xạ.']),
    W('friction', 'ma sát', '/ˈfrɪkʃn/', '🔥', 'Friction makes your hands warm in winter.', 'Ma sát làm tay bạn ấm lên vào mùa đông.', ['Friction makes', 'your hands warm', 'in winter.'], ['Ma sát làm', 'tay bạn ấm lên', 'vào mùa đông.']),
    W('velocity', 'vận tốc', '/vəˈlɑːsəti/', '🚀', 'They changed the velocity of the spacecraft.', 'Họ đã thay đổi vận tốc của tàu vũ trụ.', ['They changed', 'the velocity', 'of the spacecraft.'], ['Họ đã thay đổi', 'vận tốc', 'của tàu vũ trụ.']),
  ], {
    dialog: [['A', 'Why are you putting a magnet in your pocket?', 'Sao bạn bỏ nam châm vào túi thế?'], ['B', 'To find my keys faster.', 'Để tìm chìa khóa nhanh hơn.'], ['A', 'Does it work?', 'Có hiệu quả không?'], ['B', "Yes, but now I can't leave the fridge!", 'Có, nhưng giờ mình không rời khỏi cái tủ lạnh được!']],
    ask: { q: 'Why do you study science?', vi: 'Vì sao bạn học khoa học?', sample: 'I study science to understand nature. I also want to get a good job, so I do experiments at home every weekend in order to learn faster.' },
    review: true,
  });

  L(126, 'Y học', '🩺', 'g76', [
    W('stethoscope', 'ống nghe (y tế)', '/ˈsteθəskoʊp/', '🩺', 'The doctor put the cold stethoscope on my back.', 'Bác sĩ đặt cái ống nghe lạnh lên lưng tôi.', ['The doctor put', 'the cold stethoscope', 'on my back.'], ['Bác sĩ đặt', 'cái ống nghe lạnh', 'lên lưng tôi.']),
    W('tumor', 'khối u', '/ˈtuːmər/', '🎗️', 'The surgeon took out the tumor.', 'Bác sĩ phẫu thuật đã lấy ra khối u.', ['The surgeon', 'took out', 'the tumor.'], ['Bác sĩ phẫu thuật', 'đã lấy ra', 'khối u.']),
    W('stroke', 'cơn đột quỵ', '/stroʊk/', '🧠', "After the stroke, my grandfather couldn't speak.", 'Sau cơn đột quỵ, ông tôi không nói được.', ['After the stroke,', 'my grandfather', "couldn't speak."], ['Sau cơn đột quỵ,', 'ông tôi', 'không nói được.']),
    W('paralysis', 'chứng liệt', '/pəˈræləsəs/', '🧑‍🦼', 'Therapy can help people with paralysis.', 'Trị liệu có thể giúp người bị liệt.', ['Therapy', 'can help', 'people with paralysis.'], ['Trị liệu', 'có thể giúp', 'người bị liệt.']),
    W('transplant', 'ca cấy ghép', '/trænˈsplænt/', '🫀', 'The kidney transplant took six hours.', 'Ca cấy ghép thận kéo dài sáu tiếng.', ['The kidney transplant', 'took', 'six hours.'], ['Ca cấy ghép thận', 'kéo dài', 'sáu tiếng.']),
    W('anesthesia', 'sự gây mê', '/ˌænɪsˈθiːʒə/', '💤', "Because of the anesthesia, I didn't have any pain.", 'Nhờ được gây mê, tôi không thấy đau chút nào.', ['Because of the anesthesia,', "I didn't have", 'any pain.'], ['Nhờ được gây mê,', 'tôi không thấy', 'đau chút nào.']),
    W('rehabilitation', 'sự phục hồi chức năng', '/ˌriːhəˌbɪləˈteɪʃn/', '🦿', 'After the accident, she needed six months of rehabilitation.', 'Sau tai nạn, cô ấy cần sáu tháng phục hồi chức năng.', ['After the accident,', 'she needed', 'six months of rehabilitation.'], ['Sau tai nạn,', 'cô ấy cần', 'sáu tháng phục hồi chức năng.']),
    W('immune', 'miễn dịch', '/ɪˈmjuːn/', '🛡️', 'This vaccine makes you immune to the disease.', 'Vắc-xin này giúp bạn miễn dịch với căn bệnh.', ['This vaccine', 'makes you immune', 'to the disease.'], ['Vắc-xin này', 'giúp bạn miễn dịch', 'với căn bệnh.']),
    W('chronic', 'mãn tính', '/ˈkrɑːnɪk/', '⏳', 'My uncle has chronic pain in his back.', 'Chú tôi bị đau mãn tính ở lưng.', ['My uncle', 'has chronic pain', 'in his back.'], ['Chú tôi', 'bị đau mãn tính', 'ở lưng.']),
    W('contagious', 'dễ lây lan', '/kənˈteɪdʒəs/', '🤧', 'Yawning is more contagious than a cold.', 'Ngáp còn dễ lây hơn cả cảm lạnh.', ['Yawning', 'is more contagious', 'than a cold.'], ['Ngáp', 'còn dễ lây hơn', 'cả cảm lạnh.']),
  ], {
    dialog: [['A', 'Doctor, is my cough contagious?', 'Bác sĩ ơi, bệnh ho của cháu có lây không ạ?'], ['B', 'Yes. If you go to school, everyone will be sick.', 'Có. Nếu cháu đi học, mọi người sẽ ốm hết.'], ['A', "So I can't take my exam tomorrow? I am so sad!", 'Vậy mai cháu không thi được ạ? Cháu buồn quá!'], ['B', 'If you are so sad, why are you smiling?', 'Buồn thế sao cháu lại cười?']],
    ask: { q: 'What will you do if you have a fever tomorrow?', vi: 'Nếu ngày mai bị sốt, bạn sẽ làm gì?', sample: "If I have a fever, I will drink a lot of water and rest in bed. If it isn't better in two days, I will call the doctor because the disease may be contagious." },
    review: true,
  });

  L(127, 'Tâm lý học', '💭', 'g77', [
    W('empathy', 'sự đồng cảm', '/ˈempəθi/', '🫂', 'A good nurse has a lot of empathy.', 'Một y tá giỏi có rất nhiều sự đồng cảm.', ['A good nurse', 'has', 'a lot of empathy.'], ['Một y tá giỏi', 'có', 'rất nhiều sự đồng cảm.']),
    W('resilience', 'khả năng vượt khó', '/rɪˈzɪliəns/', '🌱', "The children's resilience surprised their doctors.", 'Khả năng vượt khó của bọn trẻ đã làm ngạc nhiên các bác sĩ.', ["The children's resilience", 'surprised', 'their doctors.'], ['Khả năng vượt khó của bọn trẻ', 'đã làm ngạc nhiên', 'các bác sĩ.']),
    W('perception', 'nhận thức, cảm nhận', '/pərˈsepʃn/', '👁️', 'Our perception of time is different when we are bored.', 'Cảm nhận của chúng ta về thời gian sẽ khác khi ta buồn chán.', ['Our perception of time', 'is different', 'when we are bored.'], ['Cảm nhận của chúng ta về thời gian', 'sẽ khác', 'khi ta buồn chán.']),
    W('intuition', 'trực giác', '/ˌɪntuːˈɪʃn/', '🔮', "My grandmother's intuition is better than the weather channel.", 'Trực giác của bà tôi còn chuẩn hơn cả kênh thời tiết.', ["My grandmother's intuition", 'is better', 'than the weather channel.'], ['Trực giác của bà tôi', 'còn chuẩn hơn', 'cả kênh thời tiết.']),
    W('temperament', 'khí chất, tính khí', '/ˈtemprəmənt/', '🌶️', 'The two brothers have very different temperaments.', 'Hai anh em có tính khí rất khác nhau.', ['The two brothers', 'have', 'very different temperaments.'], ['Hai anh em', 'có', 'tính khí rất khác nhau.']),
    W('impulse', 'sự bốc đồng, thôi thúc', '/ˈɪmpəls/', '🛍️', 'She bought ten hats on impulse.', 'Cô ấy đã mua mười cái mũ vì phút bốc đồng.', ['She bought', 'ten hats', 'on impulse.'], ['Cô ấy đã mua', 'mười cái mũ', 'vì phút bốc đồng.']),
    W('obsession', 'nỗi ám ảnh', '/əbˈseʃn/', '🧦', 'His obsession with socks started in childhood.', 'Nỗi ám ảnh về tất của anh ấy bắt đầu từ thời thơ ấu.', ['His obsession with socks', 'started', 'in childhood.'], ['Nỗi ám ảnh về tất của anh ấy', 'bắt đầu', 'từ thời thơ ấu.']),
    W('phobia', 'chứng sợ hãi', '/ˈfoʊbiə/', '🕷️', 'Because of her phobia, she takes the stairs, not the elevator.', 'Vì chứng sợ hãi, cô ấy đi cầu thang bộ, không đi thang máy.', ['Because of her phobia,', 'she takes the stairs,', 'not the elevator.'], ['Vì chứng sợ hãi,', 'cô ấy đi cầu thang bộ,', 'không đi thang máy.']),
    W('trauma', 'sang chấn', '/ˈtrɔːmə/', '🩹', 'Therapy helped the soldiers overcome their trauma.', 'Trị liệu đã giúp những người lính vượt qua sang chấn.', ['Therapy', 'helped the soldiers', 'overcome their trauma.'], ['Trị liệu', 'đã giúp những người lính', 'vượt qua sang chấn.']),
    W('subconscious', 'tiềm thức', '/səbˈkɑːnʃəs/', '🌙', 'Your subconscious works while you are sleeping.', 'Tiềm thức của bạn vẫn làm việc trong lúc bạn ngủ.', ['Your subconscious', 'works', 'while you are sleeping.'], ['Tiềm thức của bạn', 'vẫn làm việc', 'trong lúc bạn ngủ.']),
  ], {
    dialog: [['A', 'Why was your phone found in the fridge?', 'Sao điện thoại của bạn lại được tìm thấy trong tủ lạnh?'], ['B', 'My subconscious must have put it there!', 'Chắc là tiềm thức của mình để nó ở đó!'], ['A', 'And where is the milk?', 'Thế sữa đâu rồi?'], ['B', 'In my backpack. It was taken to school!', 'Trong ba lô của mình. Nó được mang đến trường rồi!']],
    ask: { q: 'What were you afraid of when you were a child?', vi: 'Hồi nhỏ bạn sợ gì?', sample: 'When I was a child, I was afraid of dogs because I was attacked by one. I was helped by my uncle, whose dog was very small and friendly.' },
    review: true,
  });

  L(128, 'Công nghệ tương lai', '🛸', 'g78', [
    W('automation', 'sự tự động hóa', '/ɔːtəˈmeɪʃn/', '🦾', 'Automation has changed this factory.', 'Sự tự động hóa đã thay đổi nhà máy này.', ['Automation', 'has changed', 'this factory.'], ['Sự tự động hóa', 'đã thay đổi', 'nhà máy này.']),
    W('algorithm', 'thuật toán', '/ˈælɡərɪðəm/', '🧮', 'The algorithm suggests songs that I love.', 'Thuật toán gợi ý những bài hát mà tôi thích.', ['The algorithm', 'suggests songs', 'that I love.'], ['Thuật toán', 'gợi ý những bài hát', 'mà tôi thích.']),
    W('drone', 'máy bay không người lái', '/droʊn/', '🛸', 'A drone delivered the pizza to our window.', 'Một chiếc máy bay không người lái đã giao pizza đến tận cửa sổ nhà tôi.', ['A drone', 'delivered the pizza', 'to our window.'], ['Một chiếc máy bay không người lái', 'đã giao pizza', 'đến tận cửa sổ nhà tôi.']),
    W('hologram', 'ảnh nổi ba chiều', '/ˈhɑːləɡræm/', '👻', 'The singer on the stage was a hologram.', 'Ca sĩ trên sân khấu là một ảnh nổi ba chiều.', ['The singer', 'on the stage', 'was a hologram.'], ['Ca sĩ', 'trên sân khấu', 'là một ảnh nổi ba chiều.']),
    W('virtual reality', 'thực tế ảo', '/ˈvɜːrtʃuːəl riːˈælətiː/', '🥽', 'In virtual reality, my grandmother climbed a volcano.', 'Trong thực tế ảo, bà tôi đã leo lên một ngọn núi lửa.', ['In virtual reality,', 'my grandmother', 'climbed a volcano.'], ['Trong thực tế ảo,', 'bà tôi', 'đã leo lên một ngọn núi lửa.']),
    W('simulation', 'sự mô phỏng', '/ˌsɪmjəˈleɪʃn/', '🕹️', 'Pilots use simulations before they fly a plane.', 'Phi công dùng mô phỏng trước khi lái máy bay.', ['Pilots', 'use simulations', 'before they fly a plane.'], ['Phi công', 'dùng mô phỏng', 'trước khi lái máy bay.']),
    W('circuit', 'mạch điện', '/ˈsɜːrkət/', '🔌', "There is a broken circuit in the robot's arm.", 'Có một mạch điện bị hỏng trong cánh tay rô-bốt.', ['There is', 'a broken circuit', "in the robot's arm."], ['Có', 'một mạch điện bị hỏng', 'trong cánh tay rô-bốt.']),
    W('semiconductor', 'chất bán dẫn', '/ˌsemikənˈdʌktər/', '💾', 'Every phone needs semiconductors.', 'Mọi chiếc điện thoại đều cần chất bán dẫn.', ['Every phone', 'needs', 'semiconductors.'], ['Mọi chiếc điện thoại', 'đều cần', 'chất bán dẫn.']),
    W('biotechnology', 'công nghệ sinh học', '/baɪoʊtekˈnɑːlədʒi/', '🧫', 'Biotechnology helps farmers protect their crops.', 'Công nghệ sinh học giúp nông dân bảo vệ mùa màng.', ['Biotechnology', 'helps farmers', 'protect their crops.'], ['Công nghệ sinh học', 'giúp nông dân', 'bảo vệ mùa màng.']),
    W('nanotechnology', 'công nghệ nano', '/nænoʊtekˈnɑːlədʒiː/', '🔬', 'This shirt never gets dirty because of nanotechnology.', 'Chiếc áo này không bao giờ bẩn nhờ công nghệ nano.', ['This shirt never gets dirty', 'because of', 'nanotechnology.'], ['Chiếc áo này không bao giờ bẩn', 'nhờ', 'công nghệ nano.']),
  ], {
    dialog: [['A', 'Is this the room where you play virtual reality games?', 'Đây là phòng bạn chơi trò chơi thực tế ảo à?'], ['B', 'Yes. Yesterday I was a king whose castle was attacked by robots.', 'Ừ. Hôm qua mình là một vị vua có lâu đài bị rô-bốt tấn công.'], ['A', 'Is your castle safe now?', 'Giờ lâu đài của bạn an toàn chưa?'], ['B', "Yes, but I broke my mother's favorite lamp!", 'Rồi, nhưng mình đã làm vỡ cái đèn yêu thích của mẹ!']],
    ask: { q: 'Which city would you visit in virtual reality?', vi: 'Bạn muốn thăm thành phố nào trong thực tế ảo?', sample: 'I would visit an ancient city where there were no cars. I would also meet a king whose castle was built on a cliff.' },
    review: true,
  });

  L(129, 'Kiến trúc', '🏛️', 'g79', [
    W('blueprint', 'bản thiết kế', '/ˈbluːprɪnt/', '📐', 'The architect forgot the stairs in the blueprint.', 'Kiến trúc sư đã quên cầu thang trong bản thiết kế.', ['The architect', 'forgot the stairs', 'in the blueprint.'], ['Kiến trúc sư', 'đã quên cầu thang', 'trong bản thiết kế.']),
    W('skyline', 'đường chân trời thành phố', '/ˈskaɪlaɪn/', '🌆', "We can watch the city's skyline from the bridge.", 'Chúng ta có thể ngắm đường chân trời của thành phố từ trên cầu.', ['We can watch', "the city's skyline", 'from the bridge.'], ['Chúng ta có thể ngắm', 'đường chân trời của thành phố', 'từ trên cầu.']),
    W('facade', 'mặt tiền', '/fəˈsɑːd/', '🏛️', 'The facade of the theater is made of glass.', 'Mặt tiền của nhà hát được làm bằng kính.', ['The facade', 'of the theater', 'is made of glass.'], ['Mặt tiền', 'của nhà hát', 'được làm bằng kính.']),
    W('column', 'cột trụ; chuyên mục', '/ˈkɑːləm/', '🗼', 'Ten stone columns hold the roof.', 'Mười cột đá đỡ mái nhà.', ['Ten stone columns', 'hold', 'the roof.'], ['Mười cột đá', 'đỡ', 'mái nhà.']),
    W('dome', 'mái vòm', '/doʊm/', '🕌', 'The museum has a big glass dome.', 'Bảo tàng có một mái vòm lớn bằng kính.', ['The museum', 'has', 'a big glass dome.'], ['Bảo tàng', 'có', 'một mái vòm lớn bằng kính.']),
    W('arch', 'cổng vòm', '/ɑːrtʃ/', '⛩️', 'The couple took a photo under the arch.', 'Cặp đôi đã chụp ảnh dưới cổng vòm.', ['The couple', 'took a photo', 'under the arch.'], ['Cặp đôi', 'đã chụp ảnh', 'dưới cổng vòm.']),
    W('courtyard', 'sân trong', '/ˈkɔːrtjɑːrd/', '🌳', 'The children play in the courtyard after lunch.', 'Bọn trẻ chơi ở sân trong sau bữa trưa.', ['The children play', 'in the courtyard', 'after lunch.'], ['Bọn trẻ chơi', 'ở sân trong', 'sau bữa trưa.']),
    W('chandelier', 'đèn chùm', '/ʃændəˈlɪr/', '💎', 'The chandelier in the lobby is heavier than a car.', 'Đèn chùm trong sảnh còn nặng hơn cả ô tô.', ['The chandelier', 'in the lobby', 'is heavier than a car.'], ['Đèn chùm', 'trong sảnh', 'còn nặng hơn cả ô tô.']),
    W('mosaic', 'tranh khảm', '/moʊˈzeɪɪk/', '🧩', 'This ancient mosaic is made of small stones.', 'Bức tranh khảm cổ này được ghép từ những viên đá nhỏ.', ['This ancient mosaic', 'is made', 'of small stones.'], ['Bức tranh khảm cổ này', 'được ghép', 'từ những viên đá nhỏ.']),
    W('scaffolding', 'giàn giáo', '/ˈskæfəldɪŋ/', '🪜', 'There is scaffolding in front of the church.', 'Có giàn giáo ở phía trước nhà thờ.', ['There is scaffolding', 'in front of', 'the church.'], ['Có giàn giáo', 'ở phía trước', 'nhà thờ.']),
  ], {
    dialog: [['A', 'Although this hotel is expensive, the lobby is beautiful.', 'Mặc dù khách sạn này đắt, sảnh lại rất đẹp.'], ['B', 'Yes, look at that chandelier!', 'Ừ, nhìn cái đèn chùm kìa!'], ['A', 'It is beautiful, but is it safe?', 'Đẹp đấy, nhưng có an toàn không?'], ['B', 'No! That is why I am wearing a helmet!', 'Không! Vì thế mình mới đội mũ bảo hiểm!']],
    ask: { q: 'Which building in your city do you like the most?', vi: 'Bạn thích tòa nhà nào nhất ở thành phố của mình?', sample: 'I like the old library the most. Although it is small, it has a beautiful courtyard and a mosaic on the floor.' },
    review: true,
  });

  L(130, 'Văn học', '📚', 'g80', [
    W('genre', 'thể loại', '/ˈʒɑːnrə/', '🎭', 'Comedy is my favorite genre.', 'Hài là thể loại yêu thích của tôi.', ['Comedy', 'is', 'my favorite genre.'], ['Hài', 'là', 'thể loại yêu thích của tôi.']),
    W('plot', 'cốt truyện; âm mưu', '/plɑːt/', '🕸️', 'The plot was so confusing that I stopped reading.', 'Cốt truyện khó hiểu đến mức tôi bỏ đọc luôn.', ['The plot', 'was so confusing', 'that I stopped reading.'], ['Cốt truyện', 'khó hiểu đến mức', 'tôi bỏ đọc luôn.']),
    W('narrator', 'người kể chuyện', '/ˈnereɪtər/', '🗣️', 'The narrator of this novel is a cat.', 'Người kể chuyện trong quyển tiểu thuyết này là một con mèo.', ['The narrator', 'of this novel', 'is a cat.'], ['Người kể chuyện', 'trong quyển tiểu thuyết này', 'là một con mèo.']),
    W('protagonist', 'nhân vật chính', '/proʊˈtæɡənəst/', '🦸', 'The protagonist loses her memory on page ten.', 'Nhân vật chính mất trí nhớ ở trang mười.', ['The protagonist', 'loses her memory', 'on page ten.'], ['Nhân vật chính', 'mất trí nhớ', 'ở trang mười.']),
    W('biography', 'tiểu sử', '/baɪˈɑːɡrəfi/', '📖', 'I have just finished a biography of a famous scientist.', 'Tôi vừa đọc xong một cuốn tiểu sử của một nhà khoa học nổi tiếng.', ['I have just finished', 'a biography', 'of a famous scientist.'], ['Tôi vừa đọc xong', 'một cuốn tiểu sử', 'của một nhà khoa học nổi tiếng.']),
    W('fable', 'truyện ngụ ngôn', '/ˈfeɪbl/', '🐢', 'In this fable, the turtle won the race.', 'Trong truyện ngụ ngôn này, chú rùa đã thắng cuộc đua.', ['In this fable,', 'the turtle', 'won the race.'], ['Trong truyện ngụ ngôn này,', 'chú rùa', 'đã thắng cuộc đua.']),
    W('tragedy', 'bi kịch', '/ˈtrædʒədi/', '😢', 'The audience cried during the tragedy.', 'Khán giả đã khóc trong lúc xem vở bi kịch.', ['The audience', 'cried', 'during the tragedy.'], ['Khán giả', 'đã khóc', 'trong lúc xem vở bi kịch.']),
    W('manuscript', 'bản thảo', '/ˈmænjəskrɪpt/', '📜', 'The author left her manuscript on the train.', 'Tác giả đã để quên bản thảo trên tàu.', ['The author', 'left her manuscript', 'on the train.'], ['Tác giả', 'đã để quên bản thảo', 'trên tàu.']),
    W('metaphor', 'phép ẩn dụ', '/ˈmetəfɔːr/', '🌊', 'In this poem, the river is a metaphor for life.', 'Trong bài thơ này, dòng sông là phép ẩn dụ cho cuộc đời.', ['In this poem,', 'the river', 'is a metaphor for life.'], ['Trong bài thơ này,', 'dòng sông', 'là phép ẩn dụ cho cuộc đời.']),
    W('irony', 'sự mỉa mai, trớ trêu', '/ˈaɪrəni/', '🙃', "The irony is that the swimming teacher can't swim.", 'Điều trớ trêu là giáo viên dạy bơi lại không biết bơi.', ['The irony is', 'that the swimming teacher', "can't swim."], ['Điều trớ trêu là', 'giáo viên dạy bơi', 'lại không biết bơi.']),
  ], {
    dialog: [['A', 'Have you finished your novel yet?', 'Bạn viết xong quyển tiểu thuyết chưa?'], ['B', 'I finished it last night. It is a tragedy.', 'Mình viết xong tối qua. Nó là một bi kịch.'], ['A', 'What happened? Did the protagonist lose everything?', 'Chuyện gì xảy ra? Nhân vật chính mất hết mọi thứ à?'], ['B', 'No, I did! I forgot the password for my laptop!', 'Không, mình mới là người mất hết! Mình quên mật khẩu máy tính rồi!']],
    ask: { q: 'What is the best book you have ever read?', vi: 'Quyển sách hay nhất bạn từng đọc là gì?', sample: 'The best book I have ever read is a biography of a famous pilot. I read it last summer, and I have already lent it to three friends.' },
    review: true,
  });

  L(131, 'Khảo cổ', '🏺', 'g81', [
    W('archaeologist', 'nhà khảo cổ học', '/ˌɑːrkiˈɑːlədʒɪst/', '🤠', 'The archaeologist cleaned the statue with a toothbrush.', 'Nhà khảo cổ học đã làm sạch bức tượng bằng bàn chải đánh răng.', ['The archaeologist', 'cleaned the statue', 'with a toothbrush.'], ['Nhà khảo cổ học', 'đã làm sạch bức tượng', 'bằng bàn chải đánh răng.']),
    W('excavation', 'cuộc khai quật', '/ˌekskəˈveɪʃn/', '⛏️', 'The excavation started under a parking lot.', 'Cuộc khai quật bắt đầu dưới một bãi đỗ xe.', ['The excavation', 'started', 'under a parking lot.'], ['Cuộc khai quật', 'bắt đầu', 'dưới một bãi đỗ xe.']),
    W('artifact', 'cổ vật', '/ˈɑːrtəfækt/', '🏺', 'The artifacts are kept behind glass.', 'Các cổ vật được giữ sau tấm kính.', ['The artifacts', 'are kept', 'behind glass.'], ['Các cổ vật', 'được giữ', 'sau tấm kính.']),
    W('fossil', 'hóa thạch', '/ˈfɑːsl/', '🦴', 'My son found a fossil on the beach.', 'Con trai tôi đã tìm thấy một hóa thạch trên bãi biển.', ['My son', 'found a fossil', 'on the beach.'], ['Con trai tôi', 'đã tìm thấy một hóa thạch', 'trên bãi biển.']),
    W('ruins', 'tàn tích', '/ˈruːənz/', '🏚️', 'The goats walk through the ruins every evening.', 'Đàn dê đi qua khu tàn tích mỗi buổi tối.', ['The goats', 'walk through the ruins', 'every evening.'], ['Đàn dê', 'đi qua khu tàn tích', 'mỗi buổi tối.']),
    W('relic', 'di vật', '/ˈrelɪk/', '🗝️', 'This old key is a relic of the revolution.', 'Chiếc chìa khóa cũ này là một di vật của cuộc cách mạng.', ['This old key', 'is a relic', 'of the revolution.'], ['Chiếc chìa khóa cũ này', 'là một di vật', 'của cuộc cách mạng.']),
    W('mummy', 'xác ướp', '/ˈmʌmi/', '🧟', 'The mummy wore a beautiful necklace.', 'Xác ướp đeo một chiếc vòng cổ đẹp.', ['The mummy', 'wore', 'a beautiful necklace.'], ['Xác ướp', 'đeo', 'một chiếc vòng cổ đẹp.']),
    W('hieroglyph', 'chữ tượng hình', '/ˌhaɪroʊˈɡlɪf/', '🔣', 'Just a few people can read hieroglyphs.', 'Chỉ một ít người đọc được chữ tượng hình.', ['Just a few people', 'can read', 'hieroglyphs.'], ['Chỉ một ít người', 'đọc được', 'chữ tượng hình.']),
    W('inscription', 'dòng chữ khắc', '/ɪnˈskrɪpʃn/', '🪨', 'The inscription on the tomb was written by a queen.', 'Dòng chữ khắc trên ngôi mộ do một nữ hoàng viết.', ['The inscription', 'on the tomb', 'was written by a queen.'], ['Dòng chữ khắc', 'trên ngôi mộ', 'do một nữ hoàng viết.']),
    W('dynasty', 'triều đại', '/ˈdaɪnəsti/', '👑', 'That dynasty had nine kings.', 'Triều đại đó có chín vị vua.', ['That dynasty', 'had', 'nine kings.'], ['Triều đại đó', 'có', 'chín vị vua.']),
  ], {
    dialog: [['A', 'The archaeologist said that he had found a mummy in our garden!', 'Nhà khảo cổ nói ông ấy đã tìm thấy một xác ướp trong vườn nhà mình!'], ['B', 'A mummy? What did you tell him?', 'Xác ướp á? Thế bạn nói gì với ông ấy?'], ['A', 'I told him that it was my grandfather. He was sleeping in his blanket!', 'Mình bảo đó là ông nội mình. Ông đang quấn chăn ngủ mà!'], ['B', "I hope he didn't take him to the museum!", 'Mong là ông ấy không đưa ông bạn vào bảo tàng!']],
    ask: { q: 'What did your best friend tell you yesterday?', vi: 'Hôm qua bạn thân của bạn nói gì với bạn?', sample: 'My best friend told me that she had visited the ruins of an old castle. She said that she would take me there next month.' },
    review: true,
  });

  L(132, 'Tín ngưỡng và văn hóa', '🛕', 'g82', [
    W('temple', 'ngôi đền', '/ˈtempl/', '🛕', 'Take off your shoes in the temple.', 'Hãy cởi giày khi vào ngôi đền.', ['Take off', 'your shoes', 'in the temple.'], ['Hãy cởi', 'giày', 'khi vào ngôi đền.']),
    W('monk', 'nhà sư', '/mʌŋk/', '🧘', 'The monk gets up at four every morning.', 'Nhà sư thức dậy lúc bốn giờ mỗi sáng.', ['The monk', 'gets up', 'at four every morning.'], ['Nhà sư', 'thức dậy', 'lúc bốn giờ mỗi sáng.']),
    W('ritual', 'nghi lễ', '/ˈrɪtʃuːəl/', '🕯️', 'My morning coffee is a small ritual.', 'Tách cà phê buổi sáng của tôi là một nghi lễ nhỏ.', ['My morning coffee', 'is', 'a small ritual.'], ['Tách cà phê buổi sáng của tôi', 'là', 'một nghi lễ nhỏ.']),
    W('pilgrimage', 'cuộc hành hương', '/ˈpɪlɡrəmədʒ/', '🥾', 'Their pilgrimage took ten weeks.', 'Cuộc hành hương của họ kéo dài mười tuần.', ['Their pilgrimage', 'took', 'ten weeks.'], ['Cuộc hành hương của họ', 'kéo dài', 'mười tuần.']),
    W('heritage', 'di sản', '/ˈherətədʒ/', '🏮', 'This ancient city is our heritage.', 'Thành phố cổ này là di sản của chúng ta.', ['This ancient city', 'is', 'our heritage.'], ['Thành phố cổ này', 'là', 'di sản của chúng ta.']),
    W('myth', 'thần thoại', '/mɪθ/', '🐉', 'In this myth, the sun is a king.', 'Trong thần thoại này, mặt trời là một vị vua.', ['In this myth,', 'the sun', 'is a king.'], ['Trong thần thoại này,', 'mặt trời', 'là một vị vua.']),
    W('folklore', 'văn hóa dân gian', '/ˈfoʊklɔːr/', '🧚', 'In our folklore, the turtle is very smart.', 'Trong văn hóa dân gian của chúng tôi, con rùa rất thông minh.', ['In our folklore,', 'the turtle', 'is very smart.'], ['Trong văn hóa dân gian của chúng tôi,', 'con rùa', 'rất thông minh.']),
    W('superstition', 'sự mê tín', '/ˌsuːpərˈstɪʃn/', '🐈‍⬛', 'Because of superstition, he never opens an umbrella at home.', 'Vì mê tín, anh ấy không bao giờ mở ô ở trong nhà.', ['Because of superstition,', 'he never opens an umbrella', 'at home.'], ['Vì mê tín,', 'anh ấy không bao giờ mở ô', 'ở trong nhà.']),
    W('worship', 'thờ cúng', '/ˈwɜːrʃəp/', '🙏', 'The ancient people worshiped the sun.', 'Người cổ đại thờ cúng mặt trời.', ['The ancient people', 'worshiped', 'the sun.'], ['Người cổ đại', 'thờ cúng', 'mặt trời.']),
    W('sacred', 'thiêng liêng', '/ˈseɪkrəd/', '🌳', "You can't cut this tree because it is sacred.", 'Bạn không được chặt cái cây này vì nó thiêng liêng.', ["You can't cut", 'this tree', 'because it is sacred.'], ['Bạn không được chặt', 'cái cây này', 'vì nó thiêng liêng.']),
  ], {
    dialog: [['A', "You aren't afraid of black cats, are you?", 'Bạn không sợ mèo đen đấy chứ?'], ['B', "No! That is just a superstition, isn't it?", 'Không! Chỉ là mê tín thôi, phải không?'], ['A', 'Good, because one is sitting behind you.', 'Tốt, vì có một con đang ngồi sau lưng bạn đấy.'], ['B', "It isn't looking at me, is it?", 'Nó không nhìn mình đấy chứ?']],
    ask: { q: 'Is there a temple near your home?', vi: 'Gần nhà bạn có ngôi đền nào không?', sample: 'Yes, there is an old temple on the hill near my home. People go there to worship, to meet their friends and to enjoy the quiet garden.' },
    review: true,
  });

  L(133, 'Biển cả', '🌊', 'g83', [
    W('harbor', 'bến cảng', '/ˈhɑːrbər/', '🛥️', 'The boats leave the harbor at four in the morning.', 'Những chiếc thuyền rời bến cảng lúc bốn giờ sáng.', ['The boats', 'leave the harbor', 'at four in the morning.'], ['Những chiếc thuyền', 'rời bến cảng', 'lúc bốn giờ sáng.']),
    W('lighthouse', 'ngọn hải đăng', '/ˈlaɪthaʊs/', '🔦', 'The lighthouse helps ships at night.', 'Ngọn hải đăng giúp đỡ tàu thuyền vào ban đêm.', ['The lighthouse', 'helps ships', 'at night.'], ['Ngọn hải đăng', 'giúp đỡ tàu thuyền', 'vào ban đêm.']),
    W('anchor', 'mỏ neo', '/ˈæŋkər/', '⚓', "The anchor is so heavy that ten men can't carry it.", 'Mỏ neo nặng đến mức mười người đàn ông không khiêng nổi.', ['The anchor', 'is so heavy', "that ten men can't carry it."], ['Mỏ neo', 'nặng đến mức', 'mười người đàn ông không khiêng nổi.']),
    W('submarine', 'tàu ngầm', '/ˌsʌbməˈriːn/', '🤿', 'The submarine has been under the ice for a month.', 'Chiếc tàu ngầm đã ở dưới lớp băng một tháng rồi.', ['The submarine', 'has been under the ice', 'for a month.'], ['Chiếc tàu ngầm', 'đã ở dưới lớp băng', 'một tháng rồi.']),
    W('shipwreck', 'xác tàu đắm', '/ˈʃɪprek/', '🏴‍☠️', 'The explorers found ten bottles of perfume in the shipwreck.', 'Các nhà thám hiểm tìm thấy mười lọ nước hoa trong xác tàu đắm.', ['The explorers', 'found ten bottles of perfume', 'in the shipwreck.'], ['Các nhà thám hiểm', 'tìm thấy mười lọ nước hoa', 'trong xác tàu đắm.']),
    W('coral reef', 'rạn san hô', '/ˈkɔːrəl riːf/', '🪸', "Don't touch the coral reef when you swim.", 'Đừng chạm vào rạn san hô khi bạn bơi.', ["Don't touch", 'the coral reef', 'when you swim.'], ['Đừng chạm vào', 'rạn san hô', 'khi bạn bơi.']),
    W('seaweed', 'rong biển', '/ˈsiːwiːd/', '🌿', 'There is seaweed in this soup.', 'Có rong biển trong món súp này.', ['There is', 'seaweed', 'in this soup.'], ['Có', 'rong biển', 'trong món súp này.']),
    W('whale', 'cá voi', '/weɪl/', '🐋', "A whale's heart is as big as a small car.", 'Trái tim của cá voi to bằng một chiếc ô tô nhỏ.', ["A whale's heart", 'is as big', 'as a small car.'], ['Trái tim của cá voi', 'to', 'bằng một chiếc ô tô nhỏ.']),
    W('tide', 'thủy triều', '/taɪd/', '🏖️', 'The tide took our shoes.', 'Thủy triều đã cuốn mất đôi giày của chúng tôi.', ['The tide', 'took', 'our shoes.'], ['Thủy triều', 'đã cuốn mất', 'đôi giày của chúng tôi.']),
    W('current', 'dòng chảy; dòng điện', '/ˈkɜːrənt/', '🌀', "The current is very strong, so don't swim today.", 'Dòng chảy rất mạnh, nên đừng bơi hôm nay.', ['The current is very strong,', "so don't", 'swim today.'], ['Dòng chảy rất mạnh,', 'nên đừng', 'bơi hôm nay.']),
  ], {
    dialog: [['A', 'Is that a whale?', 'Kia có phải là cá voi không?'], ['B', 'It might be a whale, or it could be a submarine.', 'Có thể là cá voi, mà cũng có thể là tàu ngầm.'], ['A', 'It is waving at us!', 'Nó đang vẫy tay với chúng ta kìa!'], ['B', 'So it may be my father. He went swimming an hour ago!', 'Vậy thì có thể là bố mình. Bố đi bơi từ một tiếng trước!']],
    ask: { q: 'What might you do at the beach this summer?', vi: 'Hè này bạn có thể sẽ làm gì ở bãi biển?', sample: 'I might go scuba diving with my cousins and look at the coral reef. If the current is too strong, we may just sit on the beach and eat seafood.' },
    review: true,
  });

  L(134, 'Địa chất', '🌋', 'g84', [
    W('eruption', 'sự phun trào', '/iːˈrʌpʃn/', '🌋', 'The village was destroyed by the eruption.', 'Ngôi làng đã bị phá hủy bởi vụ phun trào.', ['The village', 'was destroyed', 'by the eruption.'], ['Ngôi làng', 'đã bị phá hủy', 'bởi vụ phun trào.']),
    W('lava', 'dung nham', '/ˈlɑːvə/', '🔥', 'The lava was coming into the village.', 'Dung nham đang tràn vào ngôi làng.', ['The lava', 'was coming', 'into the village.'], ['Dung nham', 'đang tràn', 'vào ngôi làng.']),
    W('mineral', 'khoáng chất', '/ˈmɪnərəl/', '🪨', 'This water has a lot of minerals.', 'Nước này có nhiều khoáng chất.', ['This water', 'has', 'a lot of minerals.'], ['Nước này', 'có', 'nhiều khoáng chất.']),
    W('crystal', 'tinh thể, pha lê', '/ˈkrɪstl/', '🔮', 'They found a cave full of crystals.', 'Họ đã tìm thấy một hang động đầy tinh thể.', ['They found', 'a cave', 'full of crystals.'], ['Họ đã tìm thấy', 'một hang động', 'đầy tinh thể.']),
    W('sediment', 'trầm tích', '/ˈsedəmənt/', '🏜️', 'The river carries sediment to the sea.', 'Con sông mang trầm tích ra biển.', ['The river', 'carries sediment', 'to the sea.'], ['Con sông', 'mang trầm tích', 'ra biển.']),
    W('erosion', 'sự xói mòn', '/ɪˈroʊʒn/', '🏖️', 'Because of erosion, the beach is smaller every year.', 'Vì sự xói mòn, bãi biển mỗi năm một nhỏ lại.', ['Because of erosion,', 'the beach', 'is smaller every year.'], ['Vì sự xói mòn,', 'bãi biển', 'mỗi năm một nhỏ lại.']),
    W('canyon', 'hẻm núi', '/ˈkænjən/', '🏞️', 'It took the river a very long time to make this canyon.', 'Dòng sông đã mất một thời gian rất dài để tạo nên hẻm núi này.', ['It took the river', 'a very long time', 'to make this canyon.'], ['Dòng sông đã mất', 'một thời gian rất dài', 'để tạo nên hẻm núi này.']),
    W('plateau', 'cao nguyên', '/plæˈtoʊ/', '🐎', 'The best coffee comes from this plateau.', 'Cà phê ngon nhất đến từ cao nguyên này.', ['The best coffee', 'comes', 'from this plateau.'], ['Cà phê ngon nhất', 'đến', 'từ cao nguyên này.']),
    W('peninsula', 'bán đảo', '/pəˈnɪnsələ/', '🗺️', 'We drove along the peninsula in two days.', 'Chúng tôi lái xe dọc bán đảo trong hai ngày.', ['We drove', 'along the peninsula', 'in two days.'], ['Chúng tôi lái xe', 'dọc bán đảo', 'trong hai ngày.']),
    W('tectonic', '(thuộc) kiến tạo địa chất', '/tekˈtɑːnɪk/', '🧩', 'Tectonic plates carry the oceans and the mountains.', 'Các mảng kiến tạo địa chất mang theo đại dương và núi non.', ['Tectonic plates', 'carry', 'the oceans and the mountains.'], ['Các mảng kiến tạo địa chất', 'mang theo', 'đại dương và núi non.']),
  ], {
    dialog: [['A', 'Are you afraid of volcanoes?', 'Bạn có sợ núi lửa không?'], ['B', 'No, I am interested in them.', 'Không, mình thích tìm hiểu chúng.'], ['A', 'Good. This one is famous for its eruptions.', 'Tốt. Ngọn này nổi tiếng vì hay phun trào.'], ['B', 'Why are my shoes getting hot?', 'Sao giày mình cứ nóng lên thế này?']],
    ask: { q: 'What is your city famous for?', vi: 'Thành phố của bạn nổi tiếng về cái gì?', sample: 'My city is famous for its beaches and its seafood. I am very proud of it because it is different from all the other cities I have visited.' },
    review: true,
  });

  L(135, 'Nông nghiệp', '🌾', 'g85', [
    W('livestock', 'gia súc', '/ˈlaɪvstɑːk/', '🐄', 'Three dogs protect the livestock at night.', 'Ba con chó bảo vệ đàn gia súc vào ban đêm.', ['Three dogs', 'protect the livestock', 'at night.'], ['Ba con chó', 'bảo vệ đàn gia súc', 'vào ban đêm.']),
    W('dairy', 'sản phẩm từ sữa', '/ˈderi/', '🧀', "I can't eat dairy because of my allergy.", 'Tôi không ăn được sản phẩm từ sữa vì bị dị ứng.', ["I can't eat", 'dairy', 'because of my allergy.'], ['Tôi không ăn được', 'sản phẩm từ sữa', 'vì bị dị ứng.']),
    W('orchard', 'vườn cây ăn quả', '/ˈɔːrtʃərd/', '🍎', 'My grandfather has an orchard with ten apple trees.', 'Ông tôi có một vườn cây ăn quả với mười cây táo.', ['My grandfather', 'has an orchard', 'with ten apple trees.'], ['Ông tôi', 'có một vườn cây ăn quả', 'với mười cây táo.']),
    W('irrigation', 'sự tưới tiêu', '/ˌɪrəˈɡeɪʃn/', '💦', 'Without irrigation, this field is a desert.', 'Nếu không có sự tưới tiêu, cánh đồng này chỉ là sa mạc.', ['Without irrigation,', 'this field', 'is a desert.'], ['Nếu không có sự tưới tiêu,', 'cánh đồng này', 'chỉ là sa mạc.']),
    W('fertilizer', 'phân bón', '/ˈfɜːrtəlaɪzər/', '🪣', 'This fertilizer is made of fish bones.', 'Loại phân bón này được làm từ xương cá.', ['This fertilizer', 'is made', 'of fish bones.'], ['Loại phân bón này', 'được làm', 'từ xương cá.']),
    W('pesticide', 'thuốc trừ sâu', '/ˈpestəsaɪd/', '🐞', "Organic farmers don't use pesticides.", 'Nông dân trồng hữu cơ không dùng thuốc trừ sâu.', ['Organic farmers', "don't use", 'pesticides.'], ['Nông dân trồng hữu cơ', 'không dùng', 'thuốc trừ sâu.']),
    W('famine', 'nạn đói', '/ˈfæmən/', '🥣', 'The drought was followed by a famine.', 'Đợt hạn hán kéo theo một nạn đói.', ['The drought', 'was followed', 'by a famine.'], ['Đợt hạn hán', 'kéo theo', 'một nạn đói.']),
    W('plow', 'cái cày', '/plaʊ/', '🐂', 'The old plow is now in a museum.', 'Cái cày cũ giờ nằm trong bảo tàng.', ['The old plow', 'is now', 'in a museum.'], ['Cái cày cũ', 'giờ nằm', 'trong bảo tàng.']),
    W('cultivate', 'trồng trọt; trau dồi', '/ˈkʌltəveɪt/', '🌱', 'They cultivate rice on the hills.', 'Họ trồng lúa trên những ngọn đồi.', ['They cultivate', 'rice', 'on the hills.'], ['Họ trồng', 'lúa', 'trên những ngọn đồi.']),
    W('fertile', 'màu mỡ', '/ˈfɜːrtl/', '🌾', 'The soil near the river is very fertile.', 'Đất gần con sông rất màu mỡ.', ['The soil', 'near the river', 'is very fertile.'], ['Đất', 'gần con sông', 'rất màu mỡ.']),
  ], {
    dialog: [['A', 'What do you do if your chickens are sad?', 'Bạn làm gì nếu đàn gà của bạn buồn?'], ['B', 'If they are sad, I play the guitar for them.', 'Nếu chúng buồn, mình chơi đàn ghi-ta cho chúng nghe.'], ['A', 'Does it help?', 'Có hiệu quả không?'], ['B', 'Yes. If I stop, they give me an egg!', 'Có. Nếu mình ngừng chơi, chúng tặng mình một quả trứng!']],
    ask: { q: 'What do you do if you are hungry at night?', vi: 'Bạn làm gì nếu đói bụng vào ban đêm?', sample: "If I am hungry at night, I drink a glass of warm milk. If there isn't any milk in the fridge, I eat an apple from my uncle's orchard." },
    review: true,
  });

  L(136, 'Tính cách con người', '🎭', 'g86', [
    W('ambitious', 'tham vọng', '/æmˈbɪʃəs/', '🚀', 'My little sister is ambitious: she wants to be a queen.', 'Em gái tôi rất tham vọng: nó muốn làm nữ hoàng.', ['My little sister', 'is ambitious:', 'she wants to be a queen.'], ['Em gái tôi', 'rất tham vọng:', 'nó muốn làm nữ hoàng.']),
    W('arrogant', 'kiêu ngạo', '/ˈerəɡənt/', '😤', 'The arrogant actor never says thank you.', 'Nam diễn viên kiêu ngạo đó không bao giờ nói cảm ơn.', ['The arrogant actor', 'never says', 'thank you.'], ['Nam diễn viên kiêu ngạo đó', 'không bao giờ nói', 'cảm ơn.']),
    W('stubborn', 'bướng bỉnh', '/ˈstʌbərn/', '🫏', 'My grandfather is too stubborn to use a map.', 'Ông tôi quá bướng bỉnh nên không chịu dùng bản đồ.', ['My grandfather', 'is too stubborn', 'to use a map.'], ['Ông tôi', 'quá bướng bỉnh', 'nên không chịu dùng bản đồ.']),
    W('modest', 'khiêm tốn', '/ˈmɑːdəst/', '😊', 'She won the race, but she is very modest.', 'Cô ấy đã thắng cuộc đua, nhưng cô ấy rất khiêm tốn.', ['She won the race,', 'but she is', 'very modest.'], ['Cô ấy đã thắng cuộc đua,', 'nhưng cô ấy', 'rất khiêm tốn.']),
    W('optimistic', 'lạc quan', '/ˌɑːptəˈmɪstɪk/', '🌞', 'He is so optimistic that he never carries an umbrella.', 'Anh ấy lạc quan đến mức không bao giờ mang ô.', ['He is so optimistic', 'that he never carries', 'an umbrella.'], ['Anh ấy lạc quan đến mức', 'không bao giờ mang', 'ô.']),
    W('cynical', 'hoài nghi, bi quan về người khác', '/ˈsɪnɪkl/', '🙄', 'The cynical reporter never agrees with the government.', 'Phóng viên hoài nghi đó không bao giờ đồng ý với chính phủ.', ['The cynical reporter', 'never agrees', 'with the government.'], ['Phóng viên hoài nghi đó', 'không bao giờ đồng ý', 'với chính phủ.']),
    W('charismatic', 'có sức hút', '/kerɪzˈmætɪk/', '🌟', 'When the charismatic professor speaks, everyone listens.', 'Khi vị giáo sư đầy sức hút ấy nói, mọi người đều lắng nghe.', ['When the charismatic professor speaks,', 'everyone', 'listens.'], ['Khi vị giáo sư đầy sức hút ấy nói,', 'mọi người', 'đều lắng nghe.']),
    W('cautious', 'thận trọng', '/ˈkɔːʃəs/', '🐢', 'A cautious driver always looks in the mirror.', 'Một tài xế thận trọng luôn nhìn vào gương.', ['A cautious driver', 'always looks', 'in the mirror.'], ['Một tài xế thận trọng', 'luôn nhìn', 'vào gương.']),
    W('impulsive', 'bốc đồng', '/ɪmˈpʌlsɪv/', '⚡', 'He is impulsive: yesterday he bought a horse.', 'Anh ấy rất bốc đồng: hôm qua anh ấy mua một con ngựa.', ['He is impulsive:', 'yesterday he bought', 'a horse.'], ['Anh ấy rất bốc đồng:', 'hôm qua anh ấy mua', 'một con ngựa.']),
    W('meticulous', 'tỉ mỉ', '/məˈtɪkjələs/', '🔍', 'The meticulous secretary checks every page three times.', 'Cô thư ký tỉ mỉ kiểm tra từng trang ba lần.', ['The meticulous secretary', 'checks', 'every page three times.'], ['Cô thư ký tỉ mỉ', 'kiểm tra', 'từng trang ba lần.']),
  ], {
    dialog: [['A', 'One of my brothers is very ambitious.', 'Một trong hai anh trai của mình rất tham vọng.'], ['B', 'And the other one?', 'Thế còn người kia?'], ['A', "The other one is stubborn. He hasn't left his bed since Friday.", 'Người kia thì bướng bỉnh. Anh ấy chưa rời khỏi giường từ hôm thứ Sáu.'], ['B', "He isn't stubborn. He is lazy!", 'Anh ấy đâu có bướng. Anh ấy lười!']],
    ask: { q: "What is your best friend's personality?", vi: 'Tính cách của bạn thân bạn thế nào?', sample: 'My best friend is optimistic and a little impulsive. Each of her plans is exciting, but most of them are dangerous. I am more cautious, so we are a good team.' },
    review: true,
  });

  L(137, 'Cách di chuyển', '👣', 'g87', [
    W('stumble', 'vấp ngã', '/ˈstʌmbl/', '🤕', 'He stumbled on the stairs with ten plates in his hands.', 'Anh ấy vấp ngã trên cầu thang khi đang bê mười cái đĩa.', ['He stumbled', 'on the stairs', 'with ten plates in his hands.'], ['Anh ấy vấp ngã', 'trên cầu thang', 'khi đang bê mười cái đĩa.']),
    W('crawl', 'bò', '/krɔːl/', '👶', 'The baby crawled under the table.', 'Em bé bò xuống gầm bàn.', ['The baby', 'crawled', 'under the table.'], ['Em bé', 'bò', 'xuống gầm bàn.']),
    W('leap', 'nhảy vọt', '/liːp/', '🦘', 'The frog leaped into my soup.', 'Con ếch nhảy vọt vào bát súp của tôi.', ['The frog', 'leaped', 'into my soup.'], ['Con ếch', 'nhảy vọt', 'vào bát súp của tôi.']),
    W('stroll', 'đi dạo', '/stroʊl/', '🚶', 'They strolled along the beach after dinner.', 'Họ đi dạo dọc bãi biển sau bữa tối.', ['They strolled', 'along the beach', 'after dinner.'], ['Họ đi dạo', 'dọc bãi biển', 'sau bữa tối.']),
    W('sprint', 'chạy nước rút', '/sprɪnt/', '🏃', 'I sprinted to the station, but the train had left.', 'Tôi chạy nước rút đến ga, nhưng tàu đã rời đi rồi.', ['I sprinted', 'to the station,', 'but the train had left.'], ['Tôi chạy nước rút', 'đến ga,', 'nhưng tàu đã rời đi rồi.']),
    W('limp', 'đi khập khiễng', '/lɪmp/', '🩼', 'The player limped off the field.', 'Cầu thủ đi khập khiễng rời khỏi sân.', ['The player', 'limped', 'off the field.'], ['Cầu thủ', 'đi khập khiễng', 'rời khỏi sân.']),
    W('wander', 'đi lang thang', '/ˈwɑːndər/', '🗺️', 'We wandered through the old streets for hours.', 'Chúng tôi đi lang thang qua những con phố cũ suốt nhiều giờ.', ['We wandered', 'through the old streets', 'for hours.'], ['Chúng tôi đi lang thang', 'qua những con phố cũ', 'suốt nhiều giờ.']),
    W('glide', 'lướt đi', '/ɡlaɪd/', '⛸️', 'The ship glided past the lighthouse.', 'Con tàu lướt đi qua ngọn hải đăng.', ['The ship', 'glided', 'past the lighthouse.'], ['Con tàu', 'lướt đi', 'qua ngọn hải đăng.']),
    W('tiptoe', 'đi nhón chân', '/ˈtɪptoʊ/', '🤫', 'She tiptoed past the sleeping dog.', 'Cô ấy nhón chân đi qua con chó đang ngủ.', ['She tiptoed', 'past', 'the sleeping dog.'], ['Cô ấy nhón chân', 'đi qua', 'con chó đang ngủ.']),
    W('gallop', 'phi nước đại', '/ˈɡæləp/', '🐎', 'The horse galloped across the desert.', 'Con ngựa phi nước đại qua sa mạc.', ['The horse', 'galloped', 'across the desert.'], ['Con ngựa', 'phi nước đại', 'qua sa mạc.']),
  ], {
    dialog: [['A', 'Why are you limping?', 'Sao bạn đi khập khiễng thế?'], ['B', 'My coach suggested that I sprint up the stairs.', 'Huấn luyện viên đề nghị mình chạy nước rút lên cầu thang.'], ['A', 'And you stumbled?', 'Và bạn bị vấp à?'], ['B', 'Yes. I recommend that you take the elevator!', 'Ừ. Mình khuyên bạn nên đi thang máy!']],
    ask: { q: 'What do you suggest that a tourist do in your city?', vi: 'Bạn gợi ý du khách nên làm gì ở thành phố của bạn?', sample: 'I suggest that a tourist stroll along the river in the evening and wander through the old market. I also recommend that everyone eat the noodles near the bridge.' },
    review: true,
  });

  L(138, 'Cách nhìn và nói', '👀', 'g88', [
    W('glance', 'liếc nhìn', '/ɡlæns/', '👀', 'He glanced at the last page and yawned.', 'Anh ấy liếc nhìn trang cuối cùng rồi ngáp.', ['He glanced', 'at the last page', 'and yawned.'], ['Anh ấy liếc nhìn', 'trang cuối cùng', 'rồi ngáp.']),
    W('stare', 'nhìn chằm chằm', '/ster/', '😳', 'Why is that goat staring at me?', 'Sao con dê kia cứ nhìn chằm chằm tôi thế?', ['Why is', 'that goat', 'staring at me?'], ['Sao', 'con dê kia', 'cứ nhìn chằm chằm tôi thế?']),
    W('gaze', 'ngắm nhìn', '/ɡeɪz/', '🌌', 'We gazed at the stars for an hour.', 'Chúng tôi ngắm nhìn những vì sao suốt một tiếng.', ['We gazed', 'at the stars', 'for an hour.'], ['Chúng tôi ngắm nhìn', 'những vì sao', 'suốt một tiếng.']),
    W('glimpse', 'cái nhìn thoáng qua', '/ɡlɪmps/', '🪟', 'I had just a glimpse of the queen through the window.', 'Tôi chỉ có một cái nhìn thoáng qua về nữ hoàng qua cửa sổ.', ['I had just a glimpse', 'of the queen', 'through the window.'], ['Tôi chỉ có một cái nhìn thoáng qua', 'về nữ hoàng', 'qua cửa sổ.']),
    W('mumble', 'nói lầm bầm', '/ˈmʌmbl/', '😶', 'He mumbled something in his sleep.', 'Anh ấy nói lầm bầm điều gì đó trong lúc ngủ.', ['He mumbled', 'something', 'in his sleep.'], ['Anh ấy nói lầm bầm', 'điều gì đó', 'trong lúc ngủ.']),
    W('stutter', 'nói lắp', '/ˈstʌtər/', '🗣️', 'When I am nervous, I sometimes stutter.', 'Khi hồi hộp, đôi khi tôi nói lắp.', ['When I am nervous,', 'I sometimes', 'stutter.'], ['Khi hồi hộp,', 'đôi khi', 'tôi nói lắp.']),
    W('scream', 'la hét', '/skriːm/', '😱', 'She screamed when a frog leaped on her bed.', 'Cô ấy la hét khi một con ếch nhảy vọt lên giường.', ['She screamed', 'when a frog', 'leaped on her bed.'], ['Cô ấy la hét', 'khi một con ếch', 'nhảy vọt lên giường.']),
    W('giggle', 'cười khúc khích', '/ˈɡɪɡl/', '🤭', 'The girls giggled during the exam.', 'Mấy cô bé cười khúc khích trong giờ thi.', ['The girls', 'giggled', 'during the exam.'], ['Mấy cô bé', 'cười khúc khích', 'trong giờ thi.']),
    W('gossip', 'buôn chuyện', '/ˈɡɑːsəp/', '🗨️', 'My neighbors gossip in front of the elevator.', 'Hàng xóm của tôi buôn chuyện trước thang máy.', ['My neighbors', 'gossip', 'in front of the elevator.'], ['Hàng xóm của tôi', 'buôn chuyện', 'trước thang máy.']),
    W('scold', 'la mắng', '/skoʊld/', '😠', 'My mother scolded me because of my dirty shoes.', 'Mẹ la mắng tôi vì đôi giày bẩn.', ['My mother', 'scolded me', 'because of my dirty shoes.'], ['Mẹ', 'la mắng tôi', 'vì đôi giày bẩn.']),
  ], {
    dialog: [['A', 'Why is everyone staring at me?', 'Sao mọi người cứ nhìn chằm chằm mình thế?'], ['B', 'You gave a good presentation. They liked it!', 'Bài thuyết trình của bạn hay mà. Mọi người thích lắm!'], ['A', 'But why are they giggling?', 'Nhưng sao họ lại cười khúc khích?'], ['B', 'Glance in the mirror. You have a sock on your back!', 'Liếc vào gương đi. Trên lưng bạn có một chiếc tất kìa!']],
    ask: { q: 'When did you give your last presentation?', vi: 'Lần gần nhất bạn thuyết trình là khi nào?', sample: 'I gave a presentation on pollution last week. I stuttered a little, and some students giggled, but after a few minutes I had more confidence.' },
    review: true,
  });

  L(139, 'Miêu tả đồ vật', '🔍', 'g89', [
    W('enormous', 'khổng lồ', '/ɪˈnɔːrməs/', '🐘', 'An enormous whale was sleeping near our boat.', 'Một con cá voi khổng lồ đang ngủ gần thuyền của chúng tôi.', ['An enormous whale', 'was sleeping', 'near our boat.'], ['Một con cá voi khổng lồ', 'đang ngủ', 'gần thuyền của chúng tôi.']),
    W('tiny', 'bé xíu', '/ˈtaɪni/', '🐜', 'A tiny ant is carrying a big strawberry.', 'Một con kiến bé xíu đang tha một quả dâu tây to.', ['A tiny ant', 'is carrying', 'a big strawberry.'], ['Một con kiến bé xíu', 'đang tha', 'một quả dâu tây to.']),
    W('transparent', 'trong suốt; minh bạch', '/trænˈsperənt/', '🪟', 'The skin of this frog is transparent.', 'Da của con ếch này trong suốt.', ['The skin', 'of this frog', 'is transparent.'], ['Da', 'của con ếch này', 'trong suốt.']),
    W('shiny', 'sáng bóng', '/ˈʃaɪni/', '✨', 'His shoes are so shiny that I can use them as a mirror.', 'Đôi giày của anh ấy sáng bóng đến mức tôi có thể dùng làm gương.', ['His shoes', 'are so shiny', 'that I can use them as a mirror.'], ['Đôi giày của anh ấy', 'sáng bóng đến mức', 'tôi có thể dùng làm gương.']),
    W('rough', 'thô ráp', '/rʌf/', '🐊', 'A crocodile has rough skin.', 'Cá sấu có làn da thô ráp.', ['A crocodile', 'has', 'rough skin.'], ['Cá sấu', 'có', 'làn da thô ráp.']),
    W('smooth', 'mịn, trơn tru', '/smuːð/', '🥚', 'The sea made these stones smooth.', 'Biển đã làm những viên đá này mịn nhẵn.', ['The sea', 'made these stones', 'smooth.'], ['Biển', 'đã làm những viên đá này', 'mịn nhẵn.']),
    W('sharp', 'sắc, nhọn', '/ʃɑːrp/', '🔪', 'Be careful! The knife is very sharp.', 'Cẩn thận! Con dao rất sắc.', ['Be careful!', 'The knife', 'is very sharp.'], ['Cẩn thận!', 'Con dao', 'rất sắc.']),
    W('hollow', 'rỗng', '/ˈhɑːloʊ/', '🪵', 'Some bees made their home in the hollow tree.', 'Đàn ong đã làm tổ trong cái cây rỗng.', ['Some bees', 'made their home', 'in the hollow tree.'], ['Đàn ong', 'đã làm tổ', 'trong cái cây rỗng.']),
    W('steep', 'dốc', '/stiːp/', '⛰️', 'The stairs in the lighthouse are very steep.', 'Cầu thang trong ngọn hải đăng rất dốc.', ['The stairs', 'in the lighthouse', 'are very steep.'], ['Cầu thang', 'trong ngọn hải đăng', 'rất dốc.']),
    W('narrow', 'hẹp', '/ˈnæroʊ/', '🚪', 'The street is too narrow for a truck.', 'Con phố quá hẹp đối với xe tải.', ['The street', 'is too narrow', 'for a truck.'], ['Con phố', 'quá hẹp', 'đối với xe tải.']),
  ], {
    dialog: [['A', 'This enormous couch must be carried up the stairs.', 'Cái ghế sofa khổng lồ này phải được khiêng lên cầu thang.'], ['B', 'But the stairs are steep and narrow!', 'Nhưng cầu thang vừa dốc vừa hẹp!'], ['A', 'Everything can be done with a good plan.', 'Có kế hoạch tốt thì việc gì cũng làm được.'], ['B', 'Good. You plan, and I will sit on the couch!', 'Tốt. Bạn lên kế hoạch, còn mình sẽ ngồi trên ghế!']],
    ask: { q: 'What should be done to make your street more beautiful?', vi: 'Cần làm gì để con phố của bạn đẹp hơn?', sample: 'The trash should be picked up every day, and more flowers should be planted. The sidewalk is rough and narrow, so it must be repaired soon.' },
    review: true,
  });

  L(140, 'Khủng hoảng', '🚨', 'g90', [
    W('crisis', 'cuộc khủng hoảng', '/ˈkraɪsəs/', '📉', 'The company survived the crisis.', 'Công ty đã sống sót qua cuộc khủng hoảng.', ['The company', 'survived', 'the crisis.'], ['Công ty', 'đã sống sót', 'qua cuộc khủng hoảng.']),
    W('explosion', 'vụ nổ', '/ɪkˈsploʊʒn/', '💥', 'The explosion broke every window in the street.', 'Vụ nổ đã làm vỡ mọi cửa sổ trên phố.', ['The explosion', 'broke', 'every window in the street.'], ['Vụ nổ', 'đã làm vỡ', 'mọi cửa sổ trên phố.']),
    W('siren', 'còi báo động', '/ˈsaɪrən/', '🚨', 'When the siren starts, go to the shelter.', 'Khi còi báo động vang lên, hãy đến nơi trú ẩn.', ['When the siren starts,', 'go', 'to the shelter.'], ['Khi còi báo động vang lên,', 'hãy đến', 'nơi trú ẩn.']),
    W('alarm', 'chuông báo động; đồng hồ báo thức', '/əˈlɑːrm/', '⏰', "My alarm didn't work, so I was late.", 'Đồng hồ báo thức của tôi không kêu, nên tôi đến muộn.', ['My alarm', "didn't work,", 'so I was late.'], ['Đồng hồ báo thức của tôi', 'không kêu,', 'nên tôi đến muộn.']),
    W('shelter', 'nơi trú ẩn', '/ˈʃeltər/', '⛺', 'The school was used as a shelter.', 'Ngôi trường đã được dùng làm nơi trú ẩn.', ['The school', 'was used', 'as a shelter.'], ['Ngôi trường', 'đã được dùng', 'làm nơi trú ẩn.']),
    W('wreckage', 'đống đổ nát', '/ˈrekədʒ/', '🧱', 'The dog found a child in the wreckage.', 'Chú chó đã tìm thấy một đứa trẻ trong đống đổ nát.', ['The dog', 'found a child', 'in the wreckage.'], ['Chú chó', 'đã tìm thấy một đứa trẻ', 'trong đống đổ nát.']),
    W('casualty', 'người thương vong', '/ˈkæʒəwəlti/', '🚑', "There weren't any casualties in the accident.", 'Không có người thương vong nào trong vụ tai nạn.', ["There weren't", 'any casualties', 'in the accident.'], ['Không có', 'người thương vong nào', 'trong vụ tai nạn.']),
    W('hostage', 'con tin', '/ˈhɑːstɪdʒ/', '🤐', 'The police officer talked with the thief until the hostage was safe.', 'Viên cảnh sát nói chuyện với tên trộm cho đến khi con tin an toàn.', ['The police officer', 'talked with the thief', 'until the hostage was safe.'], ['Viên cảnh sát', 'nói chuyện với tên trộm', 'cho đến khi con tin an toàn.']),
    W('evacuate', 'sơ tán', '/ɪˈvækjəeɪt/', '🏃', 'They evacuated the hotel within ten minutes.', 'Họ đã sơ tán cả khách sạn trong vòng mười phút.', ['They evacuated', 'the hotel', 'within ten minutes.'], ['Họ đã sơ tán', 'cả khách sạn', 'trong vòng mười phút.']),
    W('collapse', 'sụp đổ', '/kəˈlæps/', '🏚️', 'The old bridge collapsed during the storm.', 'Cây cầu cũ đã sụp đổ trong cơn bão.', ['The old bridge', 'collapsed', 'during the storm.'], ['Cây cầu cũ', 'đã sụp đổ', 'trong cơn bão.']),
  ], {
    dialog: [['A', 'The alarm! Everyone must evacuate within three minutes!', 'Chuông báo động! Mọi người phải sơ tán trong vòng ba phút!'], ['B', 'Can I finish my noodles?', 'Mình ăn nốt bát mì được không?'], ['A', 'No! This is an emergency!', 'Không! Đây là tình huống khẩn cấp!'], ['B', "It isn't an emergency. That is the alarm for my eggs!", 'Có khẩn cấp gì đâu. Đó là chuông hẹn giờ luộc trứng của mình!']],
    ask: { q: 'What should people do during an earthquake?', vi: 'Mọi người nên làm gì khi có động đất?', sample: 'During an earthquake, people should get under a strong table and wait until it stops. After that, they should leave the building and go to a shelter within a few minutes.' },
    review: true,
  });

})();
