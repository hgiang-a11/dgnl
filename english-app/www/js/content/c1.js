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

})();
