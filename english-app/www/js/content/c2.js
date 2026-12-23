/*
 * CẤP C2 – THÀNH THẠO (bài 141–165). Tạo tự động bởi scripts/build-content.mjs từ data/excel.json và data/noi-dung/ — không sửa tay.
 */
(function () {
  const D = (window.COURSE_DATA = window.COURSE_DATA || { lessons: [], grammar: [] });
  const W = (en, vi, ipa, emoji, exEn, exVi, enCh, viCh) => ({ en, vi, ipa, emoji, ex: { en: exEn, vi: exVi, enChunks: enCh, viChunks: viCh } });
  const L = (no, title, icon, grammarId, words, more) => D.lessons.push({
    id: 'C2-' + String(no).padStart(2, '0'), no, phase: 'C2', title, icon, grammarId, words,
    extra: more.extra || [], dialog: more.dialog, ask: more.ask, review: !!more.review,
  });
  const G = (g) => D.grammar.push(g);

  L(141, 'Nghiên cứu học thuật', '📑', 'g91', [
    W('thesis', 'luận văn; luận điểm', '/ˈθiːsəs/', '📘', 'She wrote her thesis on the history of umbrellas.', 'Cô ấy đã viết luận văn về lịch sử của những chiếc ô.', ['She wrote', 'her thesis', 'on the history of umbrellas.'], ['Cô ấy đã viết', 'luận văn', 'về lịch sử của những chiếc ô.']),
    W('hypothesis', 'giả thuyết', '/haɪˈpɑːθəsəs/', '💡', 'My hypothesis is that cats understand everything.', 'Giả thuyết của tôi là loài mèo hiểu hết mọi thứ.', ['My hypothesis', 'is that cats', 'understand everything.'], ['Giả thuyết của tôi', 'là loài mèo', 'hiểu hết mọi thứ.']),
    W('methodology', 'phương pháp luận', '/ˌmeθəˈdɑːlədʒi/', '🧭', "The professor didn't like my methodology.", 'Giáo sư không thích phương pháp luận của tôi.', ['The professor', "didn't like", 'my methodology.'], ['Giáo sư', 'không thích', 'phương pháp luận của tôi.']),
    W('correlation', 'sự tương quan', '/ˌkɔːrəˈleɪʃn/', '📈', 'There is a correlation between sleep and memory.', 'Có sự tương quan giữa giấc ngủ và trí nhớ.', ['There is a correlation', 'between sleep', 'and memory.'], ['Có sự tương quan', 'giữa giấc ngủ', 'và trí nhớ.']),
    W('paradigm', 'mô hình tư duy', '/ˈperədaɪm/', '🔄', 'Her theory has changed the paradigm.', 'Lý thuyết của bà đã thay đổi cả mô hình tư duy.', ['Her theory', 'has changed', 'the paradigm.'], ['Lý thuyết của bà', 'đã thay đổi', 'cả mô hình tư duy.']),
    W('discourse', 'diễn ngôn, sự trao đổi học thuật', '/ˈdɪskɔːrs/', '🗣️', 'Academic discourse needs evidence, not shouting.', 'Trao đổi học thuật cần bằng chứng, không cần la hét.', ['Academic discourse', 'needs evidence,', 'not shouting.'], ['Trao đổi học thuật', 'cần bằng chứng,', 'không cần la hét.']),
    W('citation', 'trích dẫn', '/saɪˈteɪʃn/', '🔖', 'Her thesis has more citations than pages.', 'Luận văn của cô ấy có nhiều trích dẫn hơn cả số trang.', ['Her thesis', 'has more citations', 'than pages.'], ['Luận văn của cô ấy', 'có nhiều trích dẫn', 'hơn cả số trang.']),
    W('synthesis', 'sự tổng hợp', '/ˈsɪnθəsəs/', '🧩', 'This book is a synthesis of ten studies.', 'Quyển sách này là sự tổng hợp của mười nghiên cứu.', ['This book', 'is a synthesis', 'of ten studies.'], ['Quyển sách này', 'là sự tổng hợp', 'của mười nghiên cứu.']),
    W('scrutinize', 'xem xét kỹ lưỡng', '/ˈskruːtənaɪz/', '🔍', 'The jury scrutinized every document.', 'Bồi thẩm đoàn đã xem xét kỹ lưỡng từng tài liệu.', ['The jury', 'scrutinized', 'every document.'], ['Bồi thẩm đoàn', 'đã xem xét kỹ lưỡng', 'từng tài liệu.']),
    W('empirical', 'dựa trên thực nghiệm', '/emˈpɪrɪkl/', '🧪', 'We need empirical evidence, not just a theory.', 'Chúng ta cần bằng chứng thực nghiệm, không chỉ là một lý thuyết.', ['We need', 'empirical evidence,', 'not just a theory.'], ['Chúng ta cần', 'bằng chứng thực nghiệm,', 'không chỉ là một lý thuyết.']),
  ], {
    dialog: [['A', 'How is your thesis?', 'Luận văn của bạn thế nào rồi?'], ['B', 'I have a hypothesis: there is a correlation between coffee and pages.', 'Mình có một giả thuyết: có sự tương quan giữa cà phê và số trang.'], ['A', 'Do you have any empirical evidence?', 'Bạn có bằng chứng thực nghiệm nào không?'], ['B', 'Yes. Ten cups, no pages. I need a better hypothesis!', 'Có. Mười cốc, không trang nào. Mình cần một giả thuyết hay hơn!']],
    ask: { q: 'What would you like to research?', vi: 'Bạn muốn nghiên cứu về điều gì?', sample: 'I would like to research the correlation between music and memory. My hypothesis is that students who listen to quiet music remember more. I would need empirical evidence from many schools.' },
    review: true,
  });

  L(142, 'Triết học', '🤔', 'g92', [
    W('ethics', 'đạo đức học', '/ˈeθɪks/', '⚖️', 'Doctors study ethics at university.', 'Bác sĩ học đạo đức học ở trường đại học.', ['Doctors', 'study ethics', 'at university.'], ['Bác sĩ', 'học đạo đức học', 'ở trường đại học.']),
    W('morality', 'đạo đức', '/məˈræləti/', '😇', 'This fable teaches children morality.', 'Truyện ngụ ngôn này dạy trẻ em về đạo đức.', ['This fable', 'teaches children', 'morality.'], ['Truyện ngụ ngôn này', 'dạy trẻ em', 'về đạo đức.']),
    W('logic', 'lý luận, lô-gic', '/ˈlɑːdʒɪk/', '🧠', "By my daughter's logic, ice cream is a fruit.", 'Theo lô-gic của con gái tôi, kem là một loại trái cây.', ["By my daughter's logic,", 'ice cream', 'is a fruit.'], ['Theo lô-gic của con gái tôi,', 'kem', 'là một loại trái cây.']),
    W('virtue', 'đức hạnh', '/ˈvɜːrtʃuː/', '🌼', 'Being patient is a virtue.', 'Kiên nhẫn là một đức hạnh.', ['Being patient', 'is', 'a virtue.'], ['Kiên nhẫn', 'là', 'một đức hạnh.']),
    W('dilemma', 'tình thế tiến thoái lưỡng nan', '/dɪˈlemə/', '🔀', 'I have a dilemma: cake or ice cream?', 'Tôi đang tiến thoái lưỡng nan: bánh ngọt hay kem?', ['I have a dilemma:', 'cake', 'or ice cream?'], ['Tôi đang tiến thoái lưỡng nan:', 'bánh ngọt', 'hay kem?']),
    W('paradox', 'nghịch lý', '/ˈperədɑːks/', '🔁', 'It is a paradox: the more I learn, the less I know.', 'Đó là một nghịch lý: càng học nhiều, tôi càng thấy mình biết ít.', ['It is a paradox:', 'the more I learn,', 'the less I know.'], ['Đó là một nghịch lý:', 'càng học nhiều,', 'tôi càng thấy mình biết ít.']),
    W('dogma', 'giáo điều', '/ˈdɑːɡmə/', '🪧', 'The young scientist refuted the old dogma.', 'Nhà khoa học trẻ đã bác bỏ giáo điều cũ.', ['The young scientist', 'refuted', 'the old dogma.'], ['Nhà khoa học trẻ', 'đã bác bỏ', 'giáo điều cũ.']),
    W('skepticism', 'chủ nghĩa hoài nghi', '/ˈskeptɪsɪzəm/', '🤨', 'Her father listened to the plan with skepticism.', 'Bố cô ấy nghe kế hoạch đó với sự hoài nghi.', ['Her father', 'listened to the plan', 'with skepticism.'], ['Bố cô ấy', 'nghe kế hoạch đó', 'với sự hoài nghi.']),
    W('enlightenment', 'sự khai sáng', '/enˈlaɪtənmənt/', '💡', 'The monk walked for years to find enlightenment.', 'Nhà sư đã đi bộ nhiều năm để tìm sự khai sáng.', ['The monk', 'walked for years', 'to find enlightenment.'], ['Nhà sư', 'đã đi bộ nhiều năm', 'để tìm sự khai sáng.']),
    W('existential', '(thuộc) hiện sinh', '/eɡzɪˈstenʃəl/', '🌌', 'At midnight my son asks me existential questions.', 'Lúc nửa đêm, con trai tôi hỏi tôi những câu hỏi hiện sinh.', ['At midnight', 'my son asks me', 'existential questions.'], ['Lúc nửa đêm,', 'con trai tôi hỏi tôi', 'những câu hỏi hiện sinh.']),
  ], {
    dialog: [['A', 'What have you been doing all night?', 'Suốt đêm qua bạn làm gì thế?'], ['B', 'I have been reading a book on logic.', 'Mình đọc một quyển sách về lô-gic.'], ['A', 'And what have you learned?', 'Thế bạn học được gì?'], ['B', 'That people who read all night are late for school!', 'Rằng ai đọc sách cả đêm thì sẽ đi học muộn!']],
    ask: { q: 'What have you been learning this year?', vi: 'Năm nay bạn đang học những gì?', sample: 'I have been learning to play the guitar since my birthday. My fingers hurt, but my teacher says that being patient is a virtue. I have also been reading a book on ethics.' },
    review: true,
  });

  L(143, 'Kinh tế vĩ mô', '🏦', 'g93', [
    W('monopoly', 'sự độc quyền', '/məˈnɑːpəli/', '🎩', 'One company has a monopoly on trains.', 'Một công ty giữ sự độc quyền về tàu hỏa.', ['One company', 'has a monopoly', 'on trains.'], ['Một công ty', 'giữ sự độc quyền', 'về tàu hỏa.']),
    W('conglomerate', 'tập đoàn đa ngành', '/kənˈɡlɑːmərət/', '🏙️', 'The conglomerate makes everything from soap to planes.', 'Tập đoàn đa ngành đó sản xuất mọi thứ từ xà phòng đến máy bay.', ['The conglomerate', 'makes everything', 'from soap to planes.'], ['Tập đoàn đa ngành đó', 'sản xuất mọi thứ', 'từ xà phòng đến máy bay.']),
    W('subsidy', 'trợ cấp', '/ˈsʌbsɪdi/', '🌾', "Without the subsidy, many farmers can't buy fertilizer.", 'Nếu không có trợ cấp, nhiều nông dân không mua nổi phân bón.', ['Without the subsidy,', 'many farmers', "can't buy fertilizer."], ['Nếu không có trợ cấp,', 'nhiều nông dân', 'không mua nổi phân bón.']),
    W('tariff', 'thuế quan', '/ˈterəf/', '🛃', 'Because of the new tariff, cheese is very expensive.', 'Vì mức thuế quan mới, phô mai rất đắt.', ['Because of the new tariff,', 'cheese', 'is very expensive.'], ['Vì mức thuế quan mới,', 'phô mai', 'rất đắt.']),
    W('austerity', 'chính sách thắt lưng buộc bụng', '/ɔːˈsterɪti/', '✂️', 'During the austerity, the government closed ten museums.', 'Trong thời kỳ thắt lưng buộc bụng, chính phủ đã đóng cửa mười bảo tàng.', ['During the austerity,', 'the government', 'closed ten museums.'], ['Trong thời kỳ thắt lưng buộc bụng,', 'chính phủ', 'đã đóng cửa mười bảo tàng.']),
    W('commodity', 'hàng hóa (giao dịch)', '/kəˈmɑːdəti/', '☕', 'Coffee is an important commodity.', 'Cà phê là một hàng hóa quan trọng.', ['Coffee', 'is', 'an important commodity.'], ['Cà phê', 'là', 'một hàng hóa quan trọng.']),
    W('collateral', 'tài sản thế chấp', '/kəˈlætərəl/', '🏠', 'He used his apartment as collateral for the loan.', 'Ông ấy dùng căn hộ làm tài sản thế chấp cho khoản vay.', ['He used his apartment', 'as collateral', 'for the loan.'], ['Ông ấy dùng căn hộ', 'làm tài sản thế chấp', 'cho khoản vay.']),
    W('surplus', 'thặng dư', '/ˈsɜːrpləs/', '📦', 'The city had a budget surplus for the first time.', 'Thành phố có thặng dư ngân sách lần đầu tiên.', ['The city', 'had a budget surplus', 'for the first time.'], ['Thành phố', 'có thặng dư ngân sách', 'lần đầu tiên.']),
    W('deficit', 'thâm hụt', '/ˈdefəsət/', '🕳️', 'This year the deficit is bigger than last year.', 'Năm nay mức thâm hụt lớn hơn năm ngoái.', ['This year', 'the deficit', 'is bigger than last year.'], ['Năm nay', 'mức thâm hụt', 'lớn hơn năm ngoái.']),
    W('insolvent', 'mất khả năng thanh toán', '/ɪnˈsɑːlvənt/', '💸', 'The bank was insolvent, so the government closed it.', 'Ngân hàng mất khả năng thanh toán, nên chính phủ đã đóng cửa nó.', ['The bank', 'was insolvent,', 'so the government closed it.'], ['Ngân hàng', 'mất khả năng thanh toán,', 'nên chính phủ đã đóng cửa nó.']),
  ], {
    dialog: [['A', 'Can you lend me some money?', 'Bạn cho mình mượn ít tiền được không?'], ['B', 'Not unless you have collateral.', 'Không, trừ khi bạn có tài sản thế chấp.'], ['A', "You can keep my guitar, as long as you don't play it.", 'Bạn có thể giữ cây đàn của mình, miễn là bạn đừng chơi nó.'], ['B', 'Fine. I will take your brother too, in case you forget!', 'Được. Mình giữ luôn cả em trai bạn, phòng khi bạn quên!']],
    ask: { q: 'Would you lend money to a friend?', vi: 'Bạn có cho bạn bè mượn tiền không?', sample: "I would lend money to a friend as long as it wasn't a very big amount. Unless my friend was insolvent, I wouldn't ask for any collateral." },
    review: true,
  });

  L(144, 'Chính trị', '🏛️', 'g94', [
    W('bureaucracy', 'bộ máy quan liêu', '/bjʊˈrɑːkrəsi/', '🗄️', 'Because of the bureaucracy, I waited nine weeks for one stamp.', 'Vì bộ máy quan liêu, tôi đã chờ chín tuần để được một con dấu.', ['Because of the bureaucracy,', 'I waited nine weeks', 'for one stamp.'], ['Vì bộ máy quan liêu,', 'tôi đã chờ chín tuần', 'để được một con dấu.']),
    W('coalition', 'liên minh (chính trị)', '/koʊəˈlɪʃn/', '🤝', 'The coalition lost the election.', 'Liên minh đã thua cuộc bầu cử.', ['The coalition', 'lost', 'the election.'], ['Liên minh', 'đã thua', 'cuộc bầu cử.']),
    W('autocracy', 'chế độ chuyên quyền', '/ɔːˈtɑːkrəsi/', '👑', 'In an autocracy, one man writes every law.', 'Trong chế độ chuyên quyền, một người viết ra mọi luật lệ.', ['In an autocracy,', 'one man', 'writes every law.'], ['Trong chế độ chuyên quyền,', 'một người', 'viết ra mọi luật lệ.']),
    W('referendum', 'cuộc trưng cầu dân ý', '/ˌrefəˈrendəm/', '🗳️', 'The referendum will be on Sunday.', 'Cuộc trưng cầu dân ý sẽ diễn ra vào Chủ nhật.', ['The referendum', 'will be', 'on Sunday.'], ['Cuộc trưng cầu dân ý', 'sẽ diễn ra', 'vào Chủ nhật.']),
    W('constituency', 'khu vực bầu cử', '/kənˈstɪtʃuːənsi/', '🏘️', 'She knows every street in her constituency.', 'Bà ấy biết mọi con phố trong khu vực bầu cử của mình.', ['She knows', 'every street', 'in her constituency.'], ['Bà ấy biết', 'mọi con phố', 'trong khu vực bầu cử của mình.']),
    W('lobbyist', 'người vận động hành lang', '/ˈlɑːbiəst/', '💼', 'The lobbyist invited the minister to an expensive dinner.', 'Người vận động hành lang đã mời bộ trưởng một bữa tối đắt tiền.', ['The lobbyist', 'invited the minister', 'to an expensive dinner.'], ['Người vận động hành lang', 'đã mời bộ trưởng', 'một bữa tối đắt tiền.']),
    W('ideology', 'hệ tư tưởng', '/ˌaɪdiˈɑːlədʒi/', '🧠', 'The two presidents have different ideologies.', 'Hai vị tổng thống có hệ tư tưởng khác nhau.', ['The two presidents', 'have', 'different ideologies.'], ['Hai vị tổng thống', 'có', 'hệ tư tưởng khác nhau.']),
    W('rhetoric', 'thuật hùng biện', '/ˈretərɪk/', '🎤', 'His rhetoric is strong, but his plan is weak.', 'Thuật hùng biện của ông ấy rất mạnh, nhưng kế hoạch thì yếu.', ['His rhetoric', 'is strong,', 'but his plan is weak.'], ['Thuật hùng biện của ông ấy', 'rất mạnh,', 'nhưng kế hoạch thì yếu.']),
    W('coup', 'cuộc đảo chính', '/kuː/', '🪖', 'The army started the coup at midnight.', 'Quân đội bắt đầu cuộc đảo chính lúc nửa đêm.', ['The army', 'started the coup', 'at midnight.'], ['Quân đội', 'bắt đầu cuộc đảo chính', 'lúc nửa đêm.']),
    W('impeach', 'luận tội', '/ɪmˈpiːtʃ/', '⚖️', 'They wanted to impeach the president because of corruption.', 'Họ muốn luận tội tổng thống vì tham nhũng.', ['They wanted', 'to impeach the president', 'because of corruption.'], ['Họ muốn', 'luận tội tổng thống', 'vì tham nhũng.']),
  ], {
    dialog: [['A', 'If you were the president, what would you do?', 'Nếu bạn là tổng thống, bạn sẽ làm gì?'], ['B', 'I would have a referendum on homework.', 'Mình sẽ mở cuộc trưng cầu dân ý về bài tập về nhà.'], ['A', 'And if people voted for more homework?', 'Thế nếu mọi người bỏ phiếu cho thêm bài tập?'], ['B', 'I would start an autocracy!', 'Mình sẽ lập chế độ chuyên quyền!']],
    ask: { q: 'If you were the president, which law would you write first?', vi: 'Nếu là tổng thống, bạn sẽ viết luật nào đầu tiên?', sample: 'If I were the president, I would first write a law to protect the forests. There would be less bureaucracy, and every school would have a big library.' },
    review: true,
  });

  L(145, 'Tố tụng', '📜', 'g95', [
    W('plaintiff', 'nguyên đơn', '/ˈpleɪntɪf/', '🙋', 'The plaintiff brought his dog to court.', 'Nguyên đơn đã mang chó của mình đến tòa.', ['The plaintiff', 'brought his dog', 'to court.'], ['Nguyên đơn', 'đã mang chó của mình', 'đến tòa.']),
    W('defendant', 'bị cáo, bị đơn', '/dɪˈfendənt/', '🧑‍⚖️', 'The defendant wore a very expensive suit.', 'Bị cáo mặc một bộ vest rất đắt tiền.', ['The defendant', 'wore', 'a very expensive suit.'], ['Bị cáo', 'mặc', 'một bộ vest rất đắt tiền.']),
    W('jurisdiction', 'quyền tài phán', '/ˌdʒʊrəsˈdɪkʃn/', '🗺️', "This island isn't in our jurisdiction.", 'Hòn đảo này không thuộc quyền tài phán của chúng tôi.', ['This island', "isn't", 'in our jurisdiction.'], ['Hòn đảo này', 'không thuộc', 'quyền tài phán của chúng tôi.']),
    W('statute', 'đạo luật', '/ˈstætʃuːt/', '📖', "An ancient statute says that you can't bring a cow to the library.", 'Một đạo luật cổ ghi rằng bạn không được mang bò vào thư viện.', ['An ancient statute says', "that you can't bring", 'a cow to the library.'], ['Một đạo luật cổ ghi rằng', 'bạn không được mang', 'bò vào thư viện.']),
    W('subpoena', 'trát hầu tòa', '/səˈpiːnə/', '📩', 'The actor received a subpoena on his birthday.', 'Nam diễn viên nhận trát hầu tòa đúng ngày sinh nhật.', ['The actor', 'received a subpoena', 'on his birthday.'], ['Nam diễn viên', 'nhận trát hầu tòa', 'đúng ngày sinh nhật.']),
    W('perjury', 'tội khai man', '/ˈpɜːrdʒəri/', '🤥', 'The witness went to prison for perjury.', 'Nhân chứng phải vào tù vì tội khai man.', ['The witness', 'went to prison', 'for perjury.'], ['Nhân chứng', 'phải vào tù', 'vì tội khai man.']),
    W('infringement', 'sự vi phạm', '/ɪnˈfrɪndʒmənt/', '🚫', 'Selling this movie is an infringement.', 'Bán bộ phim này là một sự vi phạm.', ['Selling this movie', 'is', 'an infringement.'], ['Bán bộ phim này', 'là', 'một sự vi phạm.']),
    W('clemency', 'sự khoan hồng', '/ˈklemənsi/', '🕊️', 'The queen gave clemency to the young thief.', 'Nữ hoàng đã ban sự khoan hồng cho tên trộm trẻ tuổi.', ['The queen', 'gave clemency', 'to the young thief.'], ['Nữ hoàng', 'đã ban sự khoan hồng', 'cho tên trộm trẻ tuổi.']),
    W('indict', 'truy tố', '/ɪnˈdaɪt/', '🔨', 'The prosecutor will indict the two businessmen.', 'Công tố viên sẽ truy tố hai doanh nhân đó.', ['The prosecutor', 'will indict', 'the two businessmen.'], ['Công tố viên', 'sẽ truy tố', 'hai doanh nhân đó.']),
    W('acquit', 'tuyên trắng án', '/əˈkwɪt/', '🆓', 'The jury acquitted him within ten minutes.', 'Bồi thẩm đoàn tuyên ông ấy trắng án trong vòng mười phút.', ['The jury', 'acquitted him', 'within ten minutes.'], ['Bồi thẩm đoàn', 'tuyên ông ấy trắng án', 'trong vòng mười phút.']),
  ], {
    dialog: [['A', 'This time tomorrow, I will be sitting in court.', 'Giờ này ngày mai mình sẽ đang ngồi ở tòa.'], ['B', 'Are you the defendant?', 'Bạn là bị cáo à?'], ['A', 'No, I am on the jury.', 'Không, mình ở trong bồi thẩm đoàn.'], ['B', 'So you will be sleeping!', 'Vậy là bạn sẽ đang ngủ rồi!']],
    ask: { q: 'What will you be doing this time tomorrow?', vi: 'Giờ này ngày mai bạn sẽ đang làm gì?', sample: 'This time tomorrow, I will be taking a test at school. In the evening I will be having dinner with my uncle, who is a lawyer. He will be working on a new trial, so he may be late.' },
    review: true,
  });

  L(146, 'Phẩm chất con người', '🪞', 'g96', [
    W('eloquent', 'có tài hùng biện', '/ˈeləkwənt/', '🎤', 'The eloquent lawyer persuaded every judge.', 'Vị luật sư có tài hùng biện đã thuyết phục mọi thẩm phán.', ['The eloquent lawyer', 'persuaded', 'every judge.'], ['Vị luật sư có tài hùng biện', 'đã thuyết phục', 'mọi thẩm phán.']),
    W('shrewd', 'khôn ngoan, sắc sảo', '/ʃruːd/', '🦊', 'The shrewd customer got two discounts.', 'Vị khách khôn ngoan được hai lần giảm giá.', ['The shrewd customer', 'got', 'two discounts.'], ['Vị khách khôn ngoan', 'được', 'hai lần giảm giá.']),
    W('gullible', 'cả tin', '/ˈɡʌləbl/', '🪤', 'He is so gullible that he bought a ticket to the sun.', 'Anh ấy cả tin đến mức đã mua một tấm vé lên mặt trời.', ['He is so gullible', 'that he bought', 'a ticket to the sun.'], ['Anh ấy cả tin đến mức', 'đã mua', 'một tấm vé lên mặt trời.']),
    W('benevolent', 'nhân từ', '/bəˈnevələnt/', '😇', 'The benevolent queen opened a hospital for homeless people.', 'Nữ hoàng nhân từ đã mở một bệnh viện cho người vô gia cư.', ['The benevolent queen', 'opened a hospital', 'for homeless people.'], ['Nữ hoàng nhân từ', 'đã mở một bệnh viện', 'cho người vô gia cư.']),
    W('ruthless', 'tàn nhẫn', '/ˈruːθləs/', '🦈', 'The ruthless king destroyed ten villages.', 'Nhà vua tàn nhẫn đã phá hủy mười ngôi làng.', ['The ruthless king', 'destroyed', 'ten villages.'], ['Nhà vua tàn nhẫn', 'đã phá hủy', 'mười ngôi làng.']),
    W('pompous', 'khoa trương, vênh váo', '/ˈpɑːmpəs/', '🦚', 'The pompous actor has a statue of himself.', 'Nam diễn viên vênh váo có một bức tượng của chính mình.', ['The pompous actor', 'has a statue', 'of himself.'], ['Nam diễn viên vênh váo', 'có một bức tượng', 'của chính mình.']),
    W('frugal', 'tằn tiện', '/ˈfruːɡl/', '🫙', 'My frugal uncle uses every tea bag three times.', 'Ông chú tằn tiện của tôi dùng mỗi túi trà ba lần.', ['My frugal uncle', 'uses', 'every tea bag three times.'], ['Ông chú tằn tiện của tôi', 'dùng', 'mỗi túi trà ba lần.']),
    W('diligent', 'siêng năng', '/ˈdɪlɪdʒənt/', '📚', 'The diligent student does her homework before dinner.', 'Cô học sinh siêng năng làm bài tập trước bữa tối.', ['The diligent student', 'does her homework', 'before dinner.'], ['Cô học sinh siêng năng', 'làm bài tập', 'trước bữa tối.']),
    W('eccentric', 'lập dị', '/ɪkˈsentrɪk/', '🎩', 'Our eccentric neighbor walks his turtle every morning.', 'Người hàng xóm lập dị của chúng tôi dắt rùa đi dạo mỗi sáng.', ['Our eccentric neighbor', 'walks his turtle', 'every morning.'], ['Người hàng xóm lập dị của chúng tôi', 'dắt rùa đi dạo', 'mỗi sáng.']),
    W('stoic', 'kiên cường chịu đựng', '/ˈstoʊɪk/', '🗿', "The stoic soldier didn't cry during the operation.", 'Người lính kiên cường không khóc trong ca mổ.', ['The stoic soldier', "didn't cry", 'during the operation.'], ['Người lính kiên cường', 'không khóc', 'trong ca mổ.']),
  ], {
    dialog: [['A', 'Thanks to me, this bridge is ours!', 'Nhờ mình mà cây cầu này là của chúng ta!'], ['B', 'Did you buy a bridge?', 'Bạn mua một cây cầu á?'], ['A', 'Yes, from a very eloquent man at the station.', 'Ừ, từ một người đàn ông rất hùng biện ở nhà ga.'], ['B', "You aren't shrewd. You are gullible!", 'Bạn đâu có khôn ngoan. Bạn cả tin thì có!']],
    ask: { q: 'Who is the most diligent in your family?', vi: 'Ai siêng năng nhất trong gia đình bạn?', sample: 'My mother is the most diligent in my family. Thanks to her, we always have a healthy breakfast, and because she is also frugal, we have enough money for our trips.' },
    review: true,
  });

  L(147, 'Cảm xúc tinh tế', '🥀', 'g97', [
    W('euphoria', 'sự phấn khích tột độ', '/juːˈfɔːriə/', '🎉', 'There was euphoria in the stadium after the goal.', 'Có sự phấn khích tột độ trong sân vận động sau bàn thắng.', ['There was euphoria', 'in the stadium', 'after the goal.'], ['Có sự phấn khích tột độ', 'trong sân vận động', 'sau bàn thắng.']),
    W('melancholy', 'nỗi u sầu', '/ˈmelənkɑːli/', '🍂', 'This song is full of melancholy.', 'Bài hát này đầy nỗi u sầu.', ['This song', 'is full', 'of melancholy.'], ['Bài hát này', 'đầy', 'nỗi u sầu.']),
    W('nostalgia', 'nỗi hoài niệm', '/nɔːˈstældʒə/', '📻', 'The old photo gave her a little nostalgia.', 'Tấm ảnh cũ mang lại cho cô ấy chút hoài niệm.', ['The old photo', 'gave her', 'a little nostalgia.'], ['Tấm ảnh cũ', 'mang lại cho cô ấy', 'chút hoài niệm.']),
    W('remorse', 'sự hối hận', '/rɪˈmɔːrs/', '😔', 'The thief sent the ring back because of remorse.', 'Tên trộm đã gửi trả chiếc nhẫn vì hối hận.', ['The thief', 'sent the ring back', 'because of remorse.'], ['Tên trộm', 'đã gửi trả chiếc nhẫn', 'vì hối hận.']),
    W('despair', 'sự tuyệt vọng', '/dɪˈsper/', '🕳️', 'After ten lost games, the coach was in despair.', 'Sau mười trận thua, huấn luyện viên rơi vào tuyệt vọng.', ['After ten lost games,', 'the coach', 'was in despair.'], ['Sau mười trận thua,', 'huấn luyện viên', 'rơi vào tuyệt vọng.']),
    W('contempt', 'sự khinh miệt', '/kənˈtempt/', '😒', 'The cat looked at my cooking with contempt.', 'Con mèo nhìn món tôi nấu với vẻ khinh miệt.', ['The cat', 'looked at my cooking', 'with contempt.'], ['Con mèo', 'nhìn món tôi nấu', 'với vẻ khinh miệt.']),
    W('resentment', 'sự oán giận', '/rɪˈzentmənt/', '😤', 'There is still resentment between the two brothers.', 'Vẫn còn sự oán giận giữa hai anh em.', ['There is still', 'resentment', 'between the two brothers.'], ['Vẫn còn', 'sự oán giận', 'giữa hai anh em.']),
    W('anguish', 'nỗi đau đớn, thống khổ', '/ˈæŋɡwɪʃ/', '💔', 'The mother screamed in anguish.', 'Người mẹ la hét trong nỗi đau đớn.', ['The mother', 'screamed', 'in anguish.'], ['Người mẹ', 'la hét', 'trong nỗi đau đớn.']),
    W('awe', 'sự kinh ngạc, thán phục', '/ɑː/', '😲', 'We looked at the waterfall in awe.', 'Chúng tôi nhìn thác nước với sự thán phục.', ['We looked', 'at the waterfall', 'in awe.'], ['Chúng tôi nhìn', 'thác nước', 'với sự thán phục.']),
    W('serenity', 'sự thanh thản', '/səˈrenəti/', '🧘', 'The monk found serenity in his garden.', 'Nhà sư tìm thấy sự thanh thản trong khu vườn của mình.', ['The monk', 'found serenity', 'in his garden.'], ['Nhà sư', 'tìm thấy sự thanh thản', 'trong khu vườn của mình.']),
  ], {
    dialog: [['A', 'The more I listen to this song, the sadder I get.', 'Càng nghe bài hát này, mình càng buồn.'], ['B', 'Is it melancholy?', 'Là nỗi u sầu à?'], ['A', 'No, it is despair. You play the guitar very badly!', 'Không, là tuyệt vọng. Bạn chơi đàn ghi-ta dở quá!'], ['B', 'The more I play, the better I will be!', 'Càng chơi nhiều, mình sẽ càng giỏi!']],
    ask: { q: 'Which song gives you nostalgia?', vi: 'Bài hát nào làm bạn hoài niệm?', sample: 'An old song that my grandmother loved gives me nostalgia. The more I listen to it, the more I remember her kitchen and her warm soup. It is a sad song, but it also gives me serenity.' },
    review: true,
  });

  L(148, 'Âm thanh', '🔊', 'g98', [
    W('rustle', 'xào xạc', '/ˈrʌsl/', '🍃', 'The trees rustled in the wind.', 'Cây cối xào xạc trong gió.', ['The trees', 'rustled', 'in the wind.'], ['Cây cối', 'xào xạc', 'trong gió.']),
    W('murmur', 'rì rầm, thì thầm', '/ˈmɜːrmər/', '🤫', 'The audience murmured when the light went out.', 'Khán giả rì rầm khi đèn tắt.', ['The audience', 'murmured', 'when the light went out.'], ['Khán giả', 'rì rầm', 'khi đèn tắt.']),
    W('roar', 'gầm, rống', '/rɔːr/', '🦁', 'The lion roared, and everyone climbed a tree.', 'Con sư tử gầm lên, và mọi người trèo hết lên cây.', ['The lion', 'roared,', 'and everyone climbed a tree.'], ['Con sư tử', 'gầm lên,', 'và mọi người trèo hết lên cây.']),
    W('sizzle', 'kêu xèo xèo', '/ˈsɪzl/', '🥓', 'The meat is sizzling in the pan.', 'Thịt đang kêu xèo xèo trong chảo.', ['The meat', 'is sizzling', 'in the pan.'], ['Thịt', 'đang kêu xèo xèo', 'trong chảo.']),
    W('clatter', 'kêu loảng xoảng', '/ˈklætər/', '🍽️', 'The plates clattered in the kitchen.', 'Bát đĩa kêu loảng xoảng trong bếp.', ['The plates', 'clattered', 'in the kitchen.'], ['Bát đĩa', 'kêu loảng xoảng', 'trong bếp.']),
    W('creak', 'kêu cót két', '/kriːk/', '🚪', 'The old stairs creak when you walk on them.', 'Cầu thang cũ kêu cót két khi bạn bước lên.', ['The old stairs', 'creak', 'when you walk on them.'], ['Cầu thang cũ', 'kêu cót két', 'khi bạn bước lên.']),
    W('chirp', 'hót líu lo', '/tʃɜːrp/', '🐦', 'The birds chirp outside my window every morning.', 'Đàn chim hót líu lo ngoài cửa sổ phòng tôi mỗi sáng.', ['The birds', 'chirp', 'outside my window every morning.'], ['Đàn chim', 'hót líu lo', 'ngoài cửa sổ phòng tôi mỗi sáng.']),
    W('hum', 'ngân nga; kêu vo ve', '/hʌm/', '🎶', 'My father hums when he cooks.', 'Bố tôi ngân nga khi nấu ăn.', ['My father', 'hums', 'when he cooks.'], ['Bố tôi', 'ngân nga', 'khi nấu ăn.']),
    W('shriek', 'thét lên', '/ʃriːk/', '😱', 'The guest shrieked when a mouse ran across the table.', 'Vị khách thét lên khi một con chuột chạy ngang bàn.', ['The guest', 'shrieked', 'when a mouse ran across the table.'], ['Vị khách', 'thét lên', 'khi một con chuột chạy ngang bàn.']),
    W('thud', 'tiếng rơi uỵch', '/θʌd/', '🪨', 'There was a thud, and the cake was on the floor.', 'Có tiếng rơi uỵch, và chiếc bánh đã nằm trên sàn.', ['There was a thud,', 'and the cake', 'was on the floor.'], ['Có tiếng rơi uỵch,', 'và chiếc bánh', 'đã nằm trên sàn.']),
  ], {
    dialog: [['A', 'Did the stairs creak?', 'Cầu thang vừa kêu cót két à?'], ['B', 'Yes, and there was another noise: a thud!', 'Ừ, và còn một tiếng động khác: một tiếng uỵch!'], ['A', 'Is it a thief?', 'Là trộm à?'], ['B', 'No, it is my other brother. He always comes home late!', 'Không, là ông anh kia của mình. Anh ấy lúc nào cũng về nhà muộn!']],
    ask: { q: 'What noise do you like in the morning?', vi: 'Buổi sáng bạn thích nghe âm thanh nào?', sample: 'I like it when the birds chirp outside my window. Another noise I love is eggs that are sizzling in the pan. The other noises in the morning, like my alarm, make me angry.' },
    review: true,
  });

  L(149, 'Ánh sáng', '✨', 'g99', [
    W('glow', 'phát sáng dịu', '/ɡloʊ/', '🏮', 'The lanterns glow in the garden at night.', 'Những chiếc đèn lồng phát sáng dịu trong vườn vào ban đêm.', ['The lanterns', 'glow', 'in the garden at night.'], ['Những chiếc đèn lồng', 'phát sáng dịu', 'trong vườn vào ban đêm.']),
    W('glimmer', 'le lói', '/ˈɡlɪmər/', '🌟', 'A small light glimmered across the lake.', 'Một đốm sáng nhỏ le lói bên kia hồ.', ['A small light', 'glimmered', 'across the lake.'], ['Một đốm sáng nhỏ', 'le lói', 'bên kia hồ.']),
    W('flicker', 'nhấp nháy, bập bùng', '/ˈflɪkər/', '🕯️', 'The candle flickered and went out.', 'Ngọn nến bập bùng rồi tắt.', ['The candle', 'flickered', 'and went out.'], ['Ngọn nến', 'bập bùng', 'rồi tắt.']),
    W('shimmer', 'lung linh', '/ˈʃɪmər/', '🌊', 'The sea shimmers under the moon.', 'Mặt biển lung linh dưới ánh trăng.', ['The sea', 'shimmers', 'under the moon.'], ['Mặt biển', 'lung linh', 'dưới ánh trăng.']),
    W('dazzle', 'làm chói mắt, làm kinh ngạc', '/ˈdæzl/', '🔆', 'The sun dazzled the driver.', 'Mặt trời làm chói mắt người tài xế.', ['The sun', 'dazzled', 'the driver.'], ['Mặt trời', 'làm chói mắt', 'người tài xế.']),
    W('dim', 'mờ, tối', '/dɪm/', '🔅', 'The light in this room is too dim to read.', 'Ánh sáng trong phòng này quá mờ để đọc sách.', ['The light in this room', 'is too dim', 'to read.'], ['Ánh sáng trong phòng này', 'quá mờ', 'để đọc sách.']),
    W('radiant', 'rạng rỡ', '/ˈreɪdiənt/', '😁', 'My grandmother has a radiant smile.', 'Bà tôi có một nụ cười rạng rỡ.', ['My grandmother', 'has', 'a radiant smile.'], ['Bà tôi', 'có', 'một nụ cười rạng rỡ.']),
    W('luminous', 'sáng, dạ quang', '/ˈluːmənəs/', '⭐', 'These luminous stars are made of plastic.', 'Những ngôi sao dạ quang này được làm bằng nhựa.', ['These luminous stars', 'are made', 'of plastic.'], ['Những ngôi sao dạ quang này', 'được làm', 'bằng nhựa.']),
    W('silhouette', 'bóng đen in hình', '/ˌsɪləˈwet/', '👤', 'There was a silhouette behind the curtain.', 'Có một bóng đen in hình phía sau tấm rèm.', ['There was a silhouette', 'behind', 'the curtain.'], ['Có một bóng đen in hình', 'phía sau', 'tấm rèm.']),
    W('eclipse', 'nhật thực, nguyệt thực', '/ɪˈklɪps/', '🌑', "The eclipse will start at two o'clock.", 'Nhật thực sẽ bắt đầu lúc hai giờ.', ['The eclipse', 'will start', "at two o'clock."], ['Nhật thực', 'sẽ bắt đầu', 'lúc hai giờ.']),
  ], {
    dialog: [['A', 'Did you watch the eclipse?', 'Bạn có xem nhật thực không?'], ['B', 'No. When I woke up, it had already finished.', 'Không. Khi mình thức dậy thì nó đã kết thúc rồi.'], ['A', "But it was at two o'clock in the afternoon!", 'Nhưng nó diễn ra lúc hai giờ chiều mà!'], ['B', "I hadn't slept the night before!", 'Đêm hôm trước mình có ngủ đâu!']],
    ask: { q: 'What had you done before you went to bed last night?', vi: 'Tối qua trước khi đi ngủ, bạn đã làm những gì?', sample: 'Before I went to bed last night, I had done my homework and washed the plates. I had also turned off the lamp in the living room because its light was flickering.' },
    review: true,
  });

  L(150, 'Cảnh sắc', '🌄', 'g100', [
    W('meadow', 'đồng cỏ', '/ˈmedoʊ/', '🌼', 'Five rabbits were playing in the meadow.', 'Năm con thỏ đang chơi trên đồng cỏ.', ['Five rabbits', 'were playing', 'in the meadow.'], ['Năm con thỏ', 'đang chơi', 'trên đồng cỏ.']),
    W('brook', 'con suối nhỏ', '/brʊk/', '🏞️', 'The brook is so narrow that a cat can cross it.', 'Con suối nhỏ hẹp đến mức mèo cũng qua được.', ['The brook', 'is so narrow', 'that a cat can cross it.'], ['Con suối nhỏ', 'hẹp đến mức', 'mèo cũng qua được.']),
    W('thicket', 'bụi cây rậm', '/ˈθɪkɪt/', '🐻', 'The bear slept in a thicket.', 'Con gấu ngủ trong một bụi cây rậm.', ['The bear', 'slept', 'in a thicket.'], ['Con gấu', 'ngủ', 'trong một bụi cây rậm.']),
    W('foliage', 'tán lá', '/ˈfoʊlɪdʒ/', '🍁', 'The foliage in this forest is yellow and red now.', 'Tán lá trong khu rừng này giờ đã vàng và đỏ.', ['The foliage', 'in this forest', 'is yellow and red now.'], ['Tán lá', 'trong khu rừng này', 'giờ đã vàng và đỏ.']),
    W('breeze', 'làn gió nhẹ', '/briːz/', '🍃', 'A warm breeze came through the window.', 'Một làn gió nhẹ ấm áp thổi qua cửa sổ.', ['A warm breeze', 'came', 'through the window.'], ['Một làn gió nhẹ ấm áp', 'thổi', 'qua cửa sổ.']),
    W('blizzard', 'bão tuyết', '/ˈblɪzərd/', '🌨️', 'Because of the blizzard, we slept at the airport.', 'Vì trận bão tuyết, chúng tôi phải ngủ ở sân bay.', ['Because of the blizzard,', 'we slept', 'at the airport.'], ['Vì trận bão tuyết,', 'chúng tôi phải ngủ', 'ở sân bay.']),
    W('dawn', 'bình minh', '/dɔːn/', '🌅', 'The farmers start work at dawn.', 'Những người nông dân bắt đầu làm việc lúc bình minh.', ['The farmers', 'start work', 'at dawn.'], ['Những người nông dân', 'bắt đầu làm việc', 'lúc bình minh.']),
    W('dusk', 'chạng vạng', '/dʌsk/', '🌆', 'At dusk, the streets are full of bikes.', 'Lúc chạng vạng, đường phố đầy xe đạp.', ['At dusk,', 'the streets', 'are full of bikes.'], ['Lúc chạng vạng,', 'đường phố', 'đầy xe đạp.']),
    W('twilight', 'hoàng hôn, ánh sáng nhá nhem', '/ˈtwaɪlaɪt/', '🌇', 'In the twilight, the tree looked like an old man.', 'Trong ánh sáng nhá nhem, cái cây trông như một ông cụ.', ['In the twilight,', 'the tree', 'looked like an old man.'], ['Trong ánh sáng nhá nhem,', 'cái cây', 'trông như một ông cụ.']),
    W('horizon', 'đường chân trời', '/həˈraɪzn/', '🌄', 'A ship glimmered on the horizon.', 'Một con tàu le lói ở đường chân trời.', ['A ship', 'glimmered', 'on the horizon.'], ['Một con tàu', 'le lói', 'ở đường chân trời.']),
  ], {
    dialog: [['A', 'Did all of you get up at dawn?', 'Tất cả các bạn đều dậy lúc bình minh à?'], ['B', 'Most of us did, but none of us could find Nam.', 'Hầu hết là vậy, nhưng không ai trong bọn mình tìm thấy Nam.'], ['A', 'Where was he?', 'Cậu ấy ở đâu?'], ['B', 'In a thicket. He had slept there because of the breeze!', 'Trong một bụi cây rậm. Cậu ấy ngủ ở đó vì có gió mát!']],
    ask: { q: 'Do you prefer dawn or dusk?', vi: 'Bạn thích bình minh hay chạng vạng hơn?', sample: 'I prefer dusk to dawn. At dusk, most of my friends have finished their homework, and we ride our bikes across the meadow. None of us likes getting up at dawn!' },
    review: true,
  });

  L(151, 'Thời trung cổ', '⚔️', 'g101', [
    W('knight', 'hiệp sĩ', '/naɪt/', '🏇', 'The knight was afraid of his horse.', 'Chàng hiệp sĩ sợ con ngựa của mình.', ['The knight', 'was afraid', 'of his horse.'], ['Chàng hiệp sĩ', 'sợ', 'con ngựa của mình.']),
    W('peasant', 'nông dân (thời xưa)', '/ˈpezənt/', '🧑‍🌾', 'The peasants gave the king half of their crops.', 'Những người nông dân nộp cho nhà vua một nửa mùa màng.', ['The peasants', 'gave the king', 'half of their crops.'], ['Những người nông dân', 'nộp cho nhà vua', 'một nửa mùa màng.']),
    W('armor', 'áo giáp', '/ˈɑːrmər/', '🛡️', "His armor was so heavy that he couldn't stand up.", 'Bộ áo giáp của anh ấy nặng đến mức anh ấy không đứng dậy nổi.', ['His armor', 'was so heavy', "that he couldn't stand up."], ['Bộ áo giáp của anh ấy', 'nặng đến mức', 'anh ấy không đứng dậy nổi.']),
    W('sword', 'thanh kiếm', '/sɔːrd/', '🗡️', 'They found an ancient sword in the lake.', 'Họ đã tìm thấy một thanh kiếm cổ dưới hồ.', ['They found', 'an ancient sword', 'in the lake.'], ['Họ đã tìm thấy', 'một thanh kiếm cổ', 'dưới hồ.']),
    W('crown', 'vương miện', '/kraʊn/', '👑', 'The crown was too big for the young queen.', 'Chiếc vương miện quá to đối với nữ hoàng trẻ.', ['The crown', 'was too big', 'for the young queen.'], ['Chiếc vương miện', 'quá to', 'đối với nữ hoàng trẻ.']),
    W('throne', 'ngai vàng', '/θroʊn/', '🪑', 'The cat slept on the throne.', 'Con mèo ngủ trên ngai vàng.', ['The cat', 'slept', 'on the throne.'], ['Con mèo', 'ngủ', 'trên ngai vàng.']),
    W('dungeon', 'ngục tối', '/ˈdʌndʒn/', '⛓️', 'The thief was kept in the dungeon.', 'Tên trộm bị giam trong ngục tối.', ['The thief', 'was kept', 'in the dungeon.'], ['Tên trộm', 'bị giam', 'trong ngục tối.']),
    W('moat', 'hào nước quanh lâu đài', '/moʊt/', '🏰', 'There are crocodiles in the moat of this castle.', 'Có cá sấu trong hào nước của lâu đài này.', ['There are crocodiles', 'in the moat', 'of this castle.'], ['Có cá sấu', 'trong hào nước', 'của lâu đài này.']),
    W('catapult', 'máy bắn đá', '/ˈkætəpʌlt/', '🪨', 'The catapult threw a cow into the castle.', 'Máy bắn đá đã ném một con bò vào lâu đài.', ['The catapult', 'threw a cow', 'into the castle.'], ['Máy bắn đá', 'đã ném một con bò', 'vào lâu đài.']),
    W('chariot', 'cỗ xe ngựa', '/ˈtʃeriət/', '🐎', 'The chariot was pulled by four white horses.', 'Cỗ xe ngựa được kéo bởi bốn con ngựa trắng.', ['The chariot', 'was pulled', 'by four white horses.'], ['Cỗ xe ngựa', 'được kéo', 'bởi bốn con ngựa trắng.']),
  ], {
    dialog: [['A', 'Are you used to wearing this armor?', 'Bạn đã quen mặc bộ áo giáp này chưa?'], ['B', 'Yes, I am used to the weight.', 'Rồi, mình quen với sức nặng của nó rồi.'], ['A', 'So why are you still sitting on the floor?', 'Thế sao bạn vẫn ngồi dưới sàn?'], ['B', 'I am not used to standing up in it!', 'Mình chưa quen mặc nó mà đứng dậy!']],
    ask: { q: 'What are you used to doing every morning?', vi: 'Bạn quen làm gì mỗi sáng?', sample: 'I am used to getting up early and drinking a glass of warm water. When I started at my new school, I also had to get used to riding my bike in heavy traffic.' },
    review: true,
  });

  L(152, 'Ẩm thực tinh tế', '🍷', 'g102', [
    W('cuisine', 'ẩm thực', '/kwɪˈziːn/', '🍜', 'This restaurant is famous for its seafood cuisine.', 'Nhà hàng này nổi tiếng về ẩm thực hải sản.', ['This restaurant', 'is famous', 'for its seafood cuisine.'], ['Nhà hàng này', 'nổi tiếng', 'về ẩm thực hải sản.']),
    W('gourmet', 'người sành ăn', '/ˈɡʊrmeɪ/', '🧐', 'My father is a gourmet: he never eats soup without lemon.', 'Bố tôi là một người sành ăn: không có chanh thì không bao giờ ăn súp.', ['My father', 'is a gourmet:', 'he never eats soup without lemon.'], ['Bố tôi', 'là một người sành ăn:', 'không có chanh thì không bao giờ ăn súp.']),
    W('connoisseur', 'người sành sỏi', '/ˌkɑːnəˈsɜːr/', '🍵', 'She is a connoisseur of tea.', 'Bà ấy là người sành sỏi về trà.', ['She is', 'a connoisseur', 'of tea.'], ['Bà ấy', 'là người sành sỏi', 'về trà.']),
    W('delicacy', 'món đặc sản', '/ˈdeləkəsi/', '🐌', 'In this village, snails are a delicacy.', 'Ở ngôi làng này, ốc là món đặc sản.', ['In this village,', 'snails', 'are a delicacy.'], ['Ở ngôi làng này,', 'ốc', 'là món đặc sản.']),
    W('vineyard', 'vườn nho', '/ˈvɪnjərd/', '🍇', 'My uncle has a small vineyard in the valley.', 'Chú tôi có một vườn nho nhỏ trong thung lũng.', ['My uncle', 'has a small vineyard', 'in the valley.'], ['Chú tôi', 'có một vườn nho nhỏ', 'trong thung lũng.']),
    W('garnish', 'đồ trang trí món ăn', '/ˈɡɑːrnɪʃ/', '🌿', "This flower is just a garnish. Don't eat it!", 'Bông hoa này chỉ là đồ trang trí món ăn. Đừng ăn!', ['This flower', 'is just a garnish.', "Don't eat it!"], ['Bông hoa này', 'chỉ là đồ trang trí món ăn.', 'Đừng ăn!']),
    W('marinate', 'ướp', '/ˈmerəneɪt/', '🍗', 'Marinate the chicken for two hours.', 'Hãy ướp thịt gà trong hai tiếng.', ['Marinate', 'the chicken', 'for two hours.'], ['Hãy ướp', 'thịt gà', 'trong hai tiếng.']),
    W('ferment', 'lên men', '/fərˈment/', '🫙', 'We ferment the vegetables for three days.', 'Chúng tôi ủ lên men rau củ trong ba ngày.', ['We ferment', 'the vegetables', 'for three days.'], ['Chúng tôi ủ lên men', 'rau củ', 'trong ba ngày.']),
    W('savory', 'đậm đà, có vị mặn', '/ˈseɪvəri/', '🥧', 'I prefer a savory breakfast to a sweet one.', 'Tôi thích bữa sáng có vị mặn hơn bữa sáng ngọt.', ['I prefer', 'a savory breakfast', 'to a sweet one.'], ['Tôi thích', 'bữa sáng có vị mặn', 'hơn bữa sáng ngọt.']),
    W('crunchy', 'giòn', '/ˈkrʌntʃi/', '🥕', 'The rabbit likes crunchy carrots.', 'Con thỏ thích cà rốt giòn.', ['The rabbit', 'likes', 'crunchy carrots.'], ['Con thỏ', 'thích', 'cà rốt giòn.']),
  ], {
    dialog: [['A', 'What did the chef make you do?', 'Bếp trưởng bắt bạn làm gì?'], ['B', 'He made me chop onions for three hours.', 'Ông ấy bắt mình thái hành suốt ba tiếng.'], ['A', 'Did he let you cook?', 'Ông ấy có cho bạn nấu không?'], ['B', 'Yes, he let me put the garnish on the soup!', 'Có, ông ấy cho mình đặt đồ trang trí lên bát súp!']],
    ask: { q: 'What does your mother let you do in the kitchen?', vi: 'Mẹ cho bạn làm gì trong bếp?', sample: 'My mother lets me marinate the chicken and put the garnish on the plates. She never makes me wash the pans, but I always help her clean the kitchen.' },
    review: true,
  });

  L(153, 'Y khoa chuyên sâu', '🧫', 'g103', [
    W('pathogen', 'mầm bệnh', '/ˈpæθədʒn/', '🦠', 'The vaccine protects us from the pathogen.', 'Vắc-xin bảo vệ chúng ta khỏi mầm bệnh.', ['The vaccine', 'protects us', 'from the pathogen.'], ['Vắc-xin', 'bảo vệ chúng ta', 'khỏi mầm bệnh.']),
    W('inflammation', 'chứng viêm', '/ˌɪnfləˈmeɪʃn/', '🌶️', 'Ice can help stop the inflammation.', 'Nước đá có thể giúp ngăn chứng viêm.', ['Ice can help', 'stop', 'the inflammation.'], ['Nước đá có thể giúp', 'ngăn', 'chứng viêm.']),
    W('hemorrhage', 'sự xuất huyết', '/ˈhemərɪdʒ/', '🩸', 'The surgeon stopped the hemorrhage within two minutes.', 'Bác sĩ phẫu thuật đã cầm được sự xuất huyết trong vòng hai phút.', ['The surgeon', 'stopped the hemorrhage', 'within two minutes.'], ['Bác sĩ phẫu thuật', 'đã cầm được sự xuất huyết', 'trong vòng hai phút.']),
    W('prognosis', 'tiên lượng bệnh', '/prɑːɡˈnoʊsəs/', '📋', 'The prognosis was better than we had hoped.', 'Tiên lượng bệnh tốt hơn chúng tôi mong đợi.', ['The prognosis', 'was better', 'than we had hoped.'], ['Tiên lượng bệnh', 'tốt hơn', 'chúng tôi mong đợi.']),
    W('remission', 'sự thuyên giảm', '/riˈmɪʃn/', '🌤️', 'Her disease has been in remission for three years.', 'Bệnh của cô ấy đã thuyên giảm được ba năm.', ['Her disease', 'has been in remission', 'for three years.'], ['Bệnh của cô ấy', 'đã thuyên giảm', 'được ba năm.']),
    W('placebo', 'giả dược', '/pləˈsiːboʊ/', '💊', 'The pill was just a placebo, but his headache stopped.', 'Viên thuốc chỉ là giả dược, nhưng anh ấy đã hết đau đầu.', ['The pill', 'was just a placebo,', 'but his headache stopped.'], ['Viên thuốc', 'chỉ là giả dược,', 'nhưng anh ấy đã hết đau đầu.']),
    W('scalpel', 'dao mổ', '/ˈskælpl/', '🔪', 'The nurse gave the surgeon a clean scalpel.', 'Y tá đưa cho bác sĩ phẫu thuật một con dao mổ sạch.', ['The nurse', 'gave the surgeon', 'a clean scalpel.'], ['Y tá', 'đưa cho bác sĩ phẫu thuật', 'một con dao mổ sạch.']),
    W('prosthetic', 'bộ phận giả', '/prɑːsˈθetɪk/', '🦿', 'With the prosthetic on his leg, he can run faster than me.', 'Với bộ phận giả ở chân, anh ấy có thể chạy nhanh hơn tôi.', ['With the prosthetic', 'on his leg,', 'he can run faster than me.'], ['Với bộ phận giả', 'ở chân,', 'anh ấy có thể chạy nhanh hơn tôi.']),
    W('autopsy', 'khám nghiệm tử thi', '/ˈɔːtɑːpsi/', '🔬', 'The autopsy answered all their questions.', 'Cuộc khám nghiệm tử thi đã trả lời mọi câu hỏi của họ.', ['The autopsy', 'answered', 'all their questions.'], ['Cuộc khám nghiệm tử thi', 'đã trả lời', 'mọi câu hỏi của họ.']),
    W('cardiovascular', '(thuộc) tim mạch', '/ˌkɑːrdioʊˈvæskjələr/', '🫀', 'Jogging is good for your cardiovascular system.', 'Chạy bộ tốt cho hệ tim mạch của bạn.', ['Jogging', 'is good', 'for your cardiovascular system.'], ['Chạy bộ', 'tốt', 'cho hệ tim mạch của bạn.']),
  ], {
    dialog: [['A', 'Is it an infection or an allergy?', 'Đây là nhiễm trùng hay dị ứng ạ?'], ['B', 'Neither. It is just a small inflammation.', 'Không phải cả hai. Chỉ là một chứng viêm nhẹ thôi.'], ['A', 'Can I play both football and tennis?', 'Cháu chơi cả bóng đá lẫn quần vợt được không ạ?'], ['B', 'You can play neither, but you can read both of these books!', 'Cháu không được chơi môn nào cả, nhưng cháu có thể đọc cả hai quyển sách này!']],
    ask: { q: 'What do you do to keep your heart healthy?', vi: 'Bạn làm gì để giữ trái tim khỏe mạnh?', sample: 'To keep my heart healthy, I both jog and swim every week. I eat not only vegetables but also fish, and I drink neither beer nor coffee.' },
    review: true,
  });

  L(154, 'Thiên văn', '🌌', 'g104', [
    W('constellation', 'chòm sao', '/ˌkɑːnstəˈleɪʃn/', '✨', 'This constellation looks like a bear.', 'Chòm sao này trông giống một con gấu.', ['This constellation', 'looks', 'like a bear.'], ['Chòm sao này', 'trông', 'giống một con gấu.']),
    W('nebula', 'tinh vân', '/ˈnebjələ/', '🌫️', 'The telescope took a photo of a purple nebula.', 'Kính thiên văn đã chụp ảnh một tinh vân màu tím.', ['The telescope', 'took a photo', 'of a purple nebula.'], ['Kính thiên văn', 'đã chụp ảnh', 'một tinh vân màu tím.']),
    W('supernova', 'siêu tân tinh', '/ˌsuːpərˈnoʊvə/', '💥', 'The supernova glowed for three weeks.', 'Siêu tân tinh phát sáng suốt ba tuần.', ['The supernova', 'glowed', 'for three weeks.'], ['Siêu tân tinh', 'phát sáng', 'suốt ba tuần.']),
    W('black hole', 'hố đen', '/blæk hoʊl/', '🕳️', "Light can't leave a black hole.", 'Ánh sáng không thể thoát khỏi hố đen.', ['Light', "can't leave", 'a black hole.'], ['Ánh sáng', 'không thể thoát khỏi', 'hố đen.']),
    W('asteroid', 'tiểu hành tinh', '/ˈæstərɔɪd/', '☄️', 'An asteroid as big as a bus flew past our planet.', 'Một tiểu hành tinh to bằng chiếc xe buýt đã bay ngang qua hành tinh của chúng ta.', ['An asteroid', 'as big as a bus', 'flew past our planet.'], ['Một tiểu hành tinh', 'to bằng chiếc xe buýt', 'đã bay ngang qua hành tinh của chúng ta.']),
    W('meteorite', 'thiên thạch', '/ˈmiːtiɔːraɪt/', '🪨', 'The meteorite made a hole in my roof.', 'Thiên thạch đã làm thủng một lỗ trên mái nhà tôi.', ['The meteorite', 'made a hole', 'in my roof.'], ['Thiên thạch', 'đã làm thủng một lỗ', 'trên mái nhà tôi.']),
    W('observatory', 'đài thiên văn', '/əbˈzɜːrvətɔːri/', '🔭', 'The observatory is on a mountain in the desert.', 'Đài thiên văn nằm trên một ngọn núi ở sa mạc.', ['The observatory', 'is on a mountain', 'in the desert.'], ['Đài thiên văn', 'nằm trên một ngọn núi', 'ở sa mạc.']),
    W('celestial', '(thuộc) bầu trời, thiên thể', '/səˈlestʃəl/', '🌟', 'Ancient ships used celestial maps to find the north.', 'Tàu thuyền thời cổ đại dùng bản đồ bầu trời để tìm hướng bắc.', ['Ancient ships', 'used celestial maps', 'to find the north.'], ['Tàu thuyền thời cổ đại', 'dùng bản đồ bầu trời', 'để tìm hướng bắc.']),
    W('cosmic', '(thuộc) vũ trụ', '/ˈkɑːzmɪk/', '🌌', 'The spacecraft has a shield from cosmic radiation.', 'Tàu vũ trụ có tấm chắn bức xạ vũ trụ.', ['The spacecraft', 'has a shield', 'from cosmic radiation.'], ['Tàu vũ trụ', 'có tấm chắn', 'bức xạ vũ trụ.']),
    W('lunar', '(thuộc) mặt trăng', '/ˈluːnər/', '🌙', 'The lunar eclipse starts at midnight.', 'Nguyệt thực bắt đầu lúc nửa đêm.', ['The lunar eclipse', 'starts', 'at midnight.'], ['Nguyệt thực', 'bắt đầu', 'lúc nửa đêm.']),
  ], {
    dialog: [['A', 'Did you remember to bring the telescope?', 'Bạn có nhớ mang kính thiên văn không?'], ['B', 'Yes, but I forgot to close the tent.', 'Có, nhưng mình quên đóng lều.'], ['A', 'Why? Is it raining?', 'Sao thế? Trời mưa à?'], ['B', "No, there is a bear in it. And it isn't the constellation!", 'Không, có con gấu trong đó. Mà không phải chòm sao đâu!']],
    ask: { q: 'What should you remember to do before a trip?', vi: 'Trước một chuyến đi, bạn nên nhớ làm gì?', sample: 'Before a trip, I should remember to put my passport in my bag and to turn off the lights. I still remember forgetting my shoes last summer, so I always check my suitcase before I leave.' },
    review: true,
  });

  L(155, 'Nghệ thuật', '🖼️', 'g105', [
    W('curator', 'người quản lý bảo tàng', '/kjʊˈreɪtər/', '🧑‍🏫', 'The curator forgot the key to the museum.', 'Người quản lý bảo tàng đã quên chìa khóa của bảo tàng.', ['The curator', 'forgot', 'the key to the museum.'], ['Người quản lý bảo tàng', 'đã quên', 'chìa khóa của bảo tàng.']),
    W('palette', 'bảng pha màu', '/ˈpælət/', '🎨', 'The artist has just three colors on her palette.', 'Nữ họa sĩ chỉ có ba màu trên bảng pha màu.', ['The artist', 'has just three colors', 'on her palette.'], ['Nữ họa sĩ', 'chỉ có ba màu', 'trên bảng pha màu.']),
    W('fresco', 'tranh tường', '/ˈfreskoʊ/', '🖼️', 'The fresco on the ceiling took nine years.', 'Bức tranh tường trên trần nhà mất chín năm mới xong.', ['The fresco', 'on the ceiling', 'took nine years.'], ['Bức tranh tường', 'trên trần nhà', 'mất chín năm mới xong.']),
    W('engraving', 'bản khắc', '/ɪnˈɡreɪvɪŋ/', '🪙', 'There is an engraving of a ship on this ring.', 'Có một bản khắc hình con tàu trên chiếc nhẫn này.', ['There is', 'an engraving of a ship', 'on this ring.'], ['Có', 'một bản khắc hình con tàu', 'trên chiếc nhẫn này.']),
    W('tapestry', 'thảm thêu treo tường', '/ˈtæpəstri/', '🧵', "The tapestry in the queen's room is as big as a bus.", 'Tấm thảm thêu trong phòng của nữ hoàng to bằng một chiếc xe buýt.', ['The tapestry', "in the queen's room", 'is as big as a bus.'], ['Tấm thảm thêu', 'trong phòng của nữ hoàng', 'to bằng một chiếc xe buýt.']),
    W('calligraphy', 'thư pháp', '/kəˈlɪɡrəfi/', '✒️', 'My grandfather teaches calligraphy at home.', 'Ông tôi dạy thư pháp ở nhà.', ['My grandfather', 'teaches calligraphy', 'at home.'], ['Ông tôi', 'dạy thư pháp', 'ở nhà.']),
    W('symmetry', 'sự đối xứng', '/ˈsɪmətri/', '🦋', 'The symmetry of a butterfly is beautiful.', 'Sự đối xứng của con bướm thật đẹp.', ['The symmetry', 'of a butterfly', 'is beautiful.'], ['Sự đối xứng', 'của con bướm', 'thật đẹp.']),
    W('aesthetic', '(thuộc) thẩm mỹ', '/esˈθetɪk/', '🌸', "The chair isn't comfortable, but its aesthetic design is famous.", 'Chiếc ghế không thoải mái, nhưng thiết kế thẩm mỹ của nó rất nổi tiếng.', ["The chair isn't comfortable,", 'but its aesthetic design', 'is famous.'], ['Chiếc ghế không thoải mái,', 'nhưng thiết kế thẩm mỹ của nó', 'rất nổi tiếng.']),
    W('abstract', 'trừu tượng', '/æbˈstrækt/', '🟥', 'I love abstract art, but my father prefers photos.', 'Tôi mê nghệ thuật trừu tượng, nhưng bố tôi thích ảnh chụp hơn.', ['I love abstract art,', 'but my father', 'prefers photos.'], ['Tôi mê nghệ thuật trừu tượng,', 'nhưng bố tôi', 'thích ảnh chụp hơn.']),
    W('avant-garde', 'tiên phong (nghệ thuật)', '/ˌævɑːnˈɡɑːrd/', '🎭', 'In this avant-garde theater, the audience sits on the stage.', 'Ở nhà hát tiên phong này, khán giả ngồi trên sân khấu.', ['In this avant-garde theater,', 'the audience', 'sits on the stage.'], ['Ở nhà hát tiên phong này,', 'khán giả', 'ngồi trên sân khấu.']),
  ], {
    dialog: [['A', 'Who is the woman standing next to the fresco?', 'Người phụ nữ đứng cạnh bức tranh tường là ai?'], ['B', 'She is the curator.', 'Cô ấy là người quản lý bảo tàng.'], ['A', 'And that abstract sculpture made of old shoes?', 'Thế còn tác phẩm điêu khắc trừu tượng làm từ giày cũ kia?'], ['B', "Those are the guests' shoes. Take off yours!", 'Đó là giày của khách mà. Cởi giày của bạn ra đi!']],
    ask: { q: 'Which work of art do you love?', vi: 'Bạn mê tác phẩm nghệ thuật nào?', sample: 'I love a big fresco in our city museum. The colors used by the artist are warm, and the children playing in it always make me smile.' },
    review: true,
  });

  L(156, 'Âm nhạc cổ điển', '🎻', 'g106', [
    W('symphony', 'bản giao hưởng', '/ˈsɪmfəni/', '🎼', 'My father slept during the symphony.', 'Bố tôi đã ngủ trong suốt bản giao hưởng.', ['My father', 'slept', 'during the symphony.'], ['Bố tôi', 'đã ngủ', 'trong suốt bản giao hưởng.']),
    W('overture', 'khúc dạo đầu', '/ˈoʊvərtʃər/', '🎺', "We arrived late and didn't listen to the overture.", 'Chúng tôi đến muộn và không được nghe khúc dạo đầu.', ['We arrived late', "and didn't listen", 'to the overture.'], ['Chúng tôi đến muộn', 'và không được nghe', 'khúc dạo đầu.']),
    W('quartet', 'nhóm tứ tấu', '/kwɔːrˈtet/', '🎻', 'The four sisters started a quartet.', 'Bốn chị em gái đã lập một nhóm tứ tấu.', ['The four sisters', 'started', 'a quartet.'], ['Bốn chị em gái', 'đã lập', 'một nhóm tứ tấu.']),
    W('soprano', 'giọng nữ cao', '/səˈprɑːnoʊ/', '👩‍🎤', 'The soprano drinks warm tea before every concert.', 'Cô ca sĩ giọng nữ cao uống trà ấm trước mỗi buổi hòa nhạc.', ['The soprano', 'drinks warm tea', 'before every concert.'], ['Cô ca sĩ giọng nữ cao', 'uống trà ấm', 'trước mỗi buổi hòa nhạc.']),
    W('virtuoso', 'nghệ sĩ bậc thầy', '/vərtʃuːˈoʊsoʊ/', '🎹', 'The young virtuoso has played the piano since she was three.', 'Nghệ sĩ bậc thầy trẻ tuổi đã chơi dương cầm từ khi lên ba.', ['The young virtuoso', 'has played the piano', 'since she was three.'], ['Nghệ sĩ bậc thầy trẻ tuổi', 'đã chơi dương cầm', 'từ khi lên ba.']),
    W('tempo', 'nhịp độ', '/ˈtempoʊ/', '⏱️', 'The tempo is too fast for my fingers.', 'Nhịp độ quá nhanh đối với những ngón tay của tôi.', ['The tempo', 'is too fast', 'for my fingers.'], ['Nhịp độ', 'quá nhanh', 'đối với những ngón tay của tôi.']),
    W('harmony', 'hòa âm; sự hòa hợp', '/ˈhɑːrməni/', '🎶', 'The harmony between the violin and the piano is beautiful.', 'Hòa âm giữa vĩ cầm và dương cầm thật đẹp.', ['The harmony', 'between the violin and the piano', 'is beautiful.'], ['Hòa âm', 'giữa vĩ cầm và dương cầm', 'thật đẹp.']),
    W('encore', 'tiết mục diễn thêm', '/ˈɑːnkɔːr/', '👏', 'After three encores, the singer was extremely tired.', 'Sau ba tiết mục diễn thêm, ca sĩ mệt lử.', ['After three encores,', 'the singer', 'was extremely tired.'], ['Sau ba tiết mục diễn thêm,', 'ca sĩ', 'mệt lử.']),
    W('improvise', 'ứng biến', '/ˈɪmprəvaɪz/', '🎷', 'He forgot the lyrics, so he improvised.', 'Anh ấy quên lời bài hát nên anh ấy đã ứng biến.', ['He forgot the lyrics,', 'so he', 'improvised.'], ['Anh ấy quên lời bài hát', 'nên anh ấy', 'đã ứng biến.']),
    W('acoustic', '(thuộc) âm thanh; mộc (nhạc cụ)', '/əˈkuːstɪk/', '🎸', 'She plays an acoustic guitar in the park.', 'Cô ấy chơi đàn ghi-ta mộc trong công viên.', ['She plays', 'an acoustic guitar', 'in the park.'], ['Cô ấy chơi', 'đàn ghi-ta mộc', 'trong công viên.']),
  ], {
    dialog: [['A', 'The soprano is sick. Therefore, we need another singer.', 'Cô ca sĩ giọng nữ cao bị ốm. Vì vậy, chúng ta cần một ca sĩ khác.'], ['B', 'My dog loves music. Moreover, he knows the overture!', 'Con chó của mình mê âm nhạc. Hơn nữa, nó thuộc khúc dạo đầu!'], ['A', 'However, he is a dog!', 'Tuy nhiên, nó là chó mà!'], ['B', "The audience always sleeps. They won't know!", 'Khán giả lúc nào cũng ngủ. Họ không biết đâu!']],
    ask: { q: 'Do you prefer a symphony or an acoustic guitar?', vi: 'Bạn thích bản giao hưởng hay đàn ghi-ta mộc hơn?', sample: 'I love the harmony of a symphony. However, a concert ticket is very expensive. Therefore, I usually listen to my brother, who plays an acoustic guitar in his bedroom.' },
    review: true,
  });

  L(157, 'Phá hủy', '💥', 'g107', [
    W('demolish', 'phá dỡ', '/dɪˈmɑːlɪʃ/', '🏗️', 'They will demolish the old stadium on Monday.', 'Họ sẽ phá dỡ sân vận động cũ vào thứ Hai.', ['They will demolish', 'the old stadium', 'on Monday.'], ['Họ sẽ phá dỡ', 'sân vận động cũ', 'vào thứ Hai.']),
    W('shatter', 'vỡ tan', '/ˈʃætər/', '🪟', 'The window shattered when the ball came in.', 'Cửa sổ vỡ tan khi quả bóng bay vào.', ['The window', 'shattered', 'when the ball came in.'], ['Cửa sổ', 'vỡ tan', 'khi quả bóng bay vào.']),
    W('crumble', 'vỡ vụn, sụp dần', '/ˈkrʌmbl/', '🧀', 'The ancient wall is crumbling in the rain.', 'Bức tường cổ đang sụp dần dưới mưa.', ['The ancient wall', 'is crumbling', 'in the rain.'], ['Bức tường cổ', 'đang sụp dần', 'dưới mưa.']),
    W('crush', 'nghiền nát', '/krʌʃ/', '🐘', 'The elephant crushed my hat.', 'Con voi đã nghiền nát chiếc mũ của tôi.', ['The elephant', 'crushed', 'my hat.'], ['Con voi', 'đã nghiền nát', 'chiếc mũ của tôi.']),
    W('corrode', 'ăn mòn', '/kəˈroʊd/', '⚙️', "Salt corroded the ship's anchor.", 'Muối đã ăn mòn mỏ neo của con tàu.', ['Salt', 'corroded', "the ship's anchor."], ['Muối', 'đã ăn mòn', 'mỏ neo của con tàu.']),
    W('dismantle', 'tháo dỡ', '/dɪˈsmæntl/', '🔧', 'My son dismantled the vacuum cleaner.', 'Con trai tôi đã tháo dỡ cái máy hút bụi.', ['My son', 'dismantled', 'the vacuum cleaner.'], ['Con trai tôi', 'đã tháo dỡ', 'cái máy hút bụi.']),
    W('disintegrate', 'tan rã', '/dɪˈsɪntəɡreɪt/', '👟', 'My old shoes disintegrated in the rain.', 'Đôi giày cũ của tôi tan rã dưới mưa.', ['My old shoes', 'disintegrated', 'in the rain.'], ['Đôi giày cũ của tôi', 'tan rã', 'dưới mưa.']),
    W('obliterate', 'xóa sạch', '/əˈblɪtəreɪt/', '🌋', 'The eruption obliterated two villages.', 'Vụ phun trào đã xóa sạch hai ngôi làng.', ['The eruption', 'obliterated', 'two villages.'], ['Vụ phun trào', 'đã xóa sạch', 'hai ngôi làng.']),
    W('rupture', 'làm rạn nứt, vỡ', '/ˈrʌptʃər/', '⛽', 'The fuel tank ruptured during the race.', 'Thùng nhiên liệu bị vỡ trong cuộc đua.', ['The fuel tank', 'ruptured', 'during the race.'], ['Thùng nhiên liệu', 'bị vỡ', 'trong cuộc đua.']),
    W('smash', 'đập vỡ', '/smæʃ/', '🔨', 'She smashed the coconut with a hammer.', 'Cô ấy đập vỡ quả dừa bằng một cái búa.', ['She smashed', 'the coconut', 'with a hammer.'], ['Cô ấy đập vỡ', 'quả dừa', 'bằng một cái búa.']),
  ], {
    dialog: [['A', 'The window has shattered! It must be a thief!', 'Cửa sổ vỡ tan rồi! Chắc chắn là trộm!'], ['B', "It can't be a thief. Look at that ball!", 'Không thể là trộm được. Nhìn quả bóng kia kìa!'], ['A', "So it must have been our neighbor's son.", 'Vậy chắc hẳn là con trai nhà hàng xóm rồi.'], ['B', 'Sorry. That must be my ball!', 'Xin lỗi nhé. Đó chắc là bóng của mình!']],
    ask: { q: 'Your window is broken, and there is a ball on your bed. What must have happened?', vi: 'Cửa sổ nhà bạn bị vỡ và có một quả bóng trên giường. Chắc hẳn chuyện gì đã xảy ra?', sample: "Someone must have been playing football in the street, and the ball must have smashed my window. It can't have been my brother because he was at school." },
    review: true,
  });

  L(158, 'Suy ngẫm', '🧩', 'g108', [
    W('ponder', 'ngẫm nghĩ', '/ˈpɑːndər/', '🤔', 'She pondered the question all night.', 'Cô ấy ngẫm nghĩ câu hỏi đó suốt đêm.', ['She pondered', 'the question', 'all night.'], ['Cô ấy ngẫm nghĩ', 'câu hỏi đó', 'suốt đêm.']),
    W('contemplate', 'suy ngẫm; dự tính', '/ˈkɑːntəmpleɪt/', '🌅', 'The monk contemplates life in his garden.', 'Nhà sư suy ngẫm về cuộc đời trong khu vườn của mình.', ['The monk', 'contemplates life', 'in his garden.'], ['Nhà sư', 'suy ngẫm về cuộc đời', 'trong khu vườn của mình.']),
    W('grasp', 'nắm bắt, hiểu rõ', '/ɡræsp/', '✊', "The children couldn't grasp the theory.", 'Bọn trẻ không nắm bắt được lý thuyết đó.', ['The children', "couldn't grasp", 'the theory.'], ['Bọn trẻ', 'không nắm bắt được', 'lý thuyết đó.']),
    W('discern', 'nhận ra, phân biệt', '/dɪˈsɜːrn/', '🌫️', 'I could discern a silhouette in the fog.', 'Tôi nhận ra được một bóng đen trong sương mù.', ['I could discern', 'a silhouette', 'in the fog.'], ['Tôi nhận ra được', 'một bóng đen', 'trong sương mù.']),
    W('infer', 'suy ra', '/ɪnˈfɜːr/', '🔎', 'From his dirty shoes, the police inferred that he had crossed the garden.', 'Từ đôi giày bẩn, cảnh sát suy ra rằng ông ta đã băng qua khu vườn.', ['From his dirty shoes,', 'the police inferred', 'that he had crossed the garden.'], ['Từ đôi giày bẩn,', 'cảnh sát suy ra', 'rằng ông ta đã băng qua khu vườn.']),
    W('speculate', 'suy đoán; đầu cơ', '/ˈspekjəleɪt/', '🔮', 'The newspapers are speculating on the election.', 'Báo chí đang suy đoán về cuộc bầu cử.', ['The newspapers', 'are speculating', 'on the election.'], ['Báo chí', 'đang suy đoán', 'về cuộc bầu cử.']),
    W('envisage', 'hình dung', '/enˈvɪzɪdʒ/', '💭', "I can't envisage a summer without ice cream.", 'Tôi không hình dung nổi một mùa hè không có kem.', ["I can't envisage", 'a summer', 'without ice cream.'], ['Tôi không hình dung nổi', 'một mùa hè', 'không có kem.']),
    W('fathom', 'thấu hiểu', '/ˈfæðəm/', '🤿', "I can't fathom why my cat hates Monday.", 'Tôi không thấu hiểu nổi vì sao con mèo của tôi ghét thứ Hai.', ["I can't fathom", 'why my cat', 'hates Monday.'], ['Tôi không thấu hiểu nổi', 'vì sao con mèo của tôi', 'ghét thứ Hai.']),
    W('decipher', 'giải mã', '/dɪˈsaɪfər/', '🗝️', 'The archaeologist deciphered the ancient engraving.', 'Nhà khảo cổ đã giải mã bản khắc cổ.', ['The archaeologist', 'deciphered', 'the ancient engraving.'], ['Nhà khảo cổ', 'đã giải mã', 'bản khắc cổ.']),
    W('rationalize', 'hợp lý hóa', '/ˈræʃənəlaɪz/', '🧮', 'He rationalized the expensive guitar: it was cheaper than a car.', 'Anh ấy hợp lý hóa cây đàn đắt tiền: nó rẻ hơn xe hơi mà.', ['He rationalized', 'the expensive guitar:', 'it was cheaper than a car.'], ['Anh ấy hợp lý hóa', 'cây đàn đắt tiền:', 'nó rẻ hơn xe hơi mà.']),
  ], {
    dialog: [['A', "Why didn't you come to dinner last night?", 'Sao tối qua bạn không đến ăn tối?'], ['B', "I couldn't decipher your message!", 'Mình không giải mã nổi tin nhắn của bạn!'], ['A', 'It was a photo of a plate and the moon!', 'Nó là ảnh cái đĩa và mặt trăng mà!'], ['B', 'If you had written the time, I would have been there!', 'Nếu bạn ghi giờ ra thì mình đã có mặt rồi!']],
    ask: { q: 'If you had had more money last summer, what would you have done?', vi: 'Nếu hè năm ngoái có nhiều tiền hơn, bạn đã làm gì?', sample: 'If I had had more money last summer, I would have visited an island with my sister. I had envisaged a beautiful trip, but the tickets were too expensive. If they had been cheaper, we would have gone.' },
    review: true,
  });

  L(159, 'Lời ăn tiếng nói', '📢', 'g109', [
    W('boast', 'khoe khoang', '/boʊst/', '😤', 'My uncle boasts that he has caught a whale.', 'Chú tôi khoe khoang rằng chú đã bắt được cá voi.', ['My uncle', 'boasts that', 'he has caught a whale.'], ['Chú tôi', 'khoe khoang rằng', 'chú đã bắt được cá voi.']),
    W('flatter', 'tâng bốc, nịnh', '/ˈflætər/', '💐', 'He flatters the chef to get more cake.', 'Anh ấy tâng bốc đầu bếp để được thêm bánh.', ['He flatters', 'the chef', 'to get more cake.'], ['Anh ấy tâng bốc', 'đầu bếp', 'để được thêm bánh.']),
    W('mock', 'chế nhạo', '/mɑːk/', '😝', 'The other children mocked his green shoes.', 'Những đứa trẻ khác chế nhạo đôi giày xanh lá của cậu ấy.', ['The other children', 'mocked', 'his green shoes.'], ['Những đứa trẻ khác', 'chế nhạo', 'đôi giày xanh lá của cậu ấy.']),
    W('ridicule', 'giễu cợt', '/ˈrɪdəkjuːl/', '🤣', 'The newspapers ridiculed the pompous minister.', 'Báo chí giễu cợt vị bộ trưởng vênh váo.', ['The newspapers', 'ridiculed', 'the pompous minister.'], ['Báo chí', 'giễu cợt', 'vị bộ trưởng vênh váo.']),
    W('rant', 'nói năng giận dữ', '/rænt/', '🤬', 'My neighbor rants when a dog looks at his car.', 'Hàng xóm của tôi nói năng giận dữ khi có con chó nhìn xe ông ấy.', ['My neighbor', 'rants', 'when a dog looks at his car.'], ['Hàng xóm của tôi', 'nói năng giận dữ', 'khi có con chó nhìn xe ông ấy.']),
    W('ramble', 'nói lan man', '/ˈræmbl/', '🥱', 'The professor rambled for two hours, and the students slept.', 'Giáo sư nói lan man suốt hai tiếng, còn sinh viên thì ngủ.', ['The professor', 'rambled for two hours,', 'and the students slept.'], ['Giáo sư', 'nói lan man suốt hai tiếng,', 'còn sinh viên thì ngủ.']),
    W('plead', 'van xin; biện hộ', '/pliːd/', '🙏', 'The defendant pleaded for clemency.', 'Bị cáo van xin sự khoan hồng.', ['The defendant', 'pleaded', 'for clemency.'], ['Bị cáo', 'van xin', 'sự khoan hồng.']),
    W('coax', 'dỗ dành, dụ', '/koʊks/', '🐈', 'She coaxed the cat out of the tree.', 'Cô ấy dỗ dành con mèo xuống khỏi cây.', ['She coaxed', 'the cat', 'out of the tree.'], ['Cô ấy dỗ dành', 'con mèo', 'xuống khỏi cây.']),
    W('reprimand', 'khiển trách', '/ˈreprəmænd/', '☝️', 'The coach reprimanded the players because they were late.', 'Huấn luyện viên khiển trách các cầu thủ vì họ đến muộn.', ['The coach', 'reprimanded the players', 'because they were late.'], ['Huấn luyện viên', 'khiển trách các cầu thủ', 'vì họ đến muộn.']),
    W('slander', 'vu khống', '/ˈslændər/', '🐍', 'They slandered the young teacher on the internet.', 'Họ vu khống cô giáo trẻ trên mạng.', ['They slandered', 'the young teacher', 'on the internet.'], ['Họ vu khống', 'cô giáo trẻ', 'trên mạng.']),
  ], {
    dialog: [['A', "I had my hair cut yesterday. Don't mock me!", 'Hôm qua mình đi cắt tóc. Đừng có chế nhạo mình nhé!'], ['B', 'I am not mocking you. It is a beautiful hat!', 'Mình có chế nhạo đâu. Cái mũ đẹp đấy!'], ['A', "It isn't a hat!", 'Đâu phải cái mũ!'], ['B', 'Sorry. Can you have it repaired?', 'Xin lỗi. Bạn đem nó đi sửa được không?']],
    ask: { q: 'Have you had your bike repaired this year?', vi: 'Năm nay bạn có đem xe đạp đi sửa không?', sample: 'Yes, I had my bike repaired last month because the brakes were broken. I also had the wheels cleaned. My father boasts that he can repair everything, but I usually go to the shop.' },
    review: true,
  });

  L(160, 'Giàu và nghèo', '💎', 'g110', [
    W('fortune', 'vận may; gia tài', '/ˈfɔːrtʃn/', '💰', 'He made a fortune from old umbrellas.', 'Ông ấy kiếm được cả một gia tài từ những chiếc ô cũ.', ['He made', 'a fortune', 'from old umbrellas.'], ['Ông ấy kiếm được', 'cả một gia tài', 'từ những chiếc ô cũ.']),
    W('mansion', 'dinh thự', '/ˈmænʃn/', '🏛️', 'The mansion has ten bedrooms and two elevators.', 'Dinh thự đó có mười phòng ngủ và hai thang máy.', ['The mansion', 'has ten bedrooms', 'and two elevators.'], ['Dinh thự đó', 'có mười phòng ngủ', 'và hai thang máy.']),
    W('heirloom', 'vật gia truyền', '/ˈerluːm/', '⌚', 'This watch is a family heirloom from my grandfather.', 'Chiếc đồng hồ này là vật gia truyền do ông tôi để lại.', ['This watch', 'is a family heirloom', 'from my grandfather.'], ['Chiếc đồng hồ này', 'là vật gia truyền', 'do ông tôi để lại.']),
    W('beggar', 'người ăn xin', '/ˈbeɡər/', '🥣', "The king wore a beggar's coat and walked through the market.", 'Nhà vua mặc áo khoác của người ăn xin và đi dạo qua khu chợ.', ['The king', "wore a beggar's coat", 'and walked through the market.'], ['Nhà vua', 'mặc áo khoác của người ăn xin', 'và đi dạo qua khu chợ.']),
    W('affluent', 'giàu có', '/ˈæfluːənt/', '🛥️', 'In this affluent suburb, every dog has a chef.', 'Ở vùng ngoại ô giàu có này, con chó nào cũng có đầu bếp riêng.', ['In this affluent suburb,', 'every dog', 'has a chef.'], ['Ở vùng ngoại ô giàu có này,', 'con chó nào', 'cũng có đầu bếp riêng.']),
    W('opulent', 'sang trọng, giàu sang', '/ˈɑːpjələnt/', '🏨', 'The opulent hotel has a piano in every room.', 'Khách sạn sang trọng đó có đàn dương cầm trong mỗi phòng.', ['The opulent hotel', 'has', 'a piano in every room.'], ['Khách sạn sang trọng đó', 'có', 'đàn dương cầm trong mỗi phòng.']),
    W('lavish', 'xa hoa, hậu hĩnh', '/ˈlævɪʃ/', '🥂', 'They had a lavish wedding on a ship.', 'Họ đã tổ chức một đám cưới xa hoa trên tàu.', ['They had', 'a lavish wedding', 'on a ship.'], ['Họ đã tổ chức', 'một đám cưới xa hoa', 'trên tàu.']),
    W('extravagant', 'phung phí', '/ekˈstrævəɡənt/', '💸', 'My extravagant aunt bought a necklace for her dog.', 'Bà cô phung phí của tôi đã mua một sợi dây chuyền cho chó cưng.', ['My extravagant aunt', 'bought a necklace', 'for her dog.'], ['Bà cô phung phí của tôi', 'đã mua một sợi dây chuyền', 'cho chó cưng.']),
    W('destitute', 'cơ cực, túng thiếu', '/ˈdestətuːt/', '🥀', 'After the earthquake, many families were destitute.', 'Sau trận động đất, nhiều gia đình lâm vào cảnh cơ cực.', ['After the earthquake,', 'many families', 'were destitute.'], ['Sau trận động đất,', 'nhiều gia đình', 'lâm vào cảnh cơ cực.']),
    W('thrifty', 'tiết kiệm', '/ˈθrɪfti/', '🐖', 'My thrifty grandmother repairs every old sock.', 'Người bà tiết kiệm của tôi vá lại từng chiếc tất cũ.', ['My thrifty grandmother', 'repairs', 'every old sock.'], ['Người bà tiết kiệm của tôi', 'vá lại', 'từng chiếc tất cũ.']),
  ], {
    dialog: [['A', 'Does your uncle have a mansion?', 'Chú của bạn có dinh thự à?'], ['B', 'Yes, but despite his fortune, he is very thrifty.', 'Ừ, nhưng dù có cả gia tài, chú vẫn rất tiết kiệm.'], ['A', 'How thrifty is he?', 'Chú tiết kiệm cỡ nào?'], ['B', 'Although there are ten bedrooms, we all sleep in one. He only turns on one lamp!', 'Mặc dù có mười phòng ngủ, cả nhà phải ngủ chung một phòng. Chú chỉ bật đúng một bóng đèn!']],
    ask: { q: 'If you had a fortune, would you still be thrifty?', vi: 'Nếu có cả gia tài, bạn có còn tiết kiệm không?', sample: 'Yes, I would still be thrifty. Despite my fortune, I would ride my old bike to school. Although a mansion is beautiful, I would rather have a small apartment near my friends.' },
    review: true,
  });

  L(161, 'Mưu mô', '🎭', 'g111', [
    W('conspiracy', 'âm mưu', '/kənˈspɪrəsi/', '🕯️', "There is a conspiracy to steal the queen's cake.", 'Có một âm mưu đánh cắp chiếc bánh của nữ hoàng.', ['There is a conspiracy', 'to steal', "the queen's cake."], ['Có một âm mưu', 'đánh cắp', 'chiếc bánh của nữ hoàng.']),
    W('espionage', 'hoạt động gián điệp', '/ˈespiənɑːdʒ/', '🕵️', 'The ambassador was arrested for espionage.', 'Vị đại sứ bị bắt vì hoạt động gián điệp.', ['The ambassador', 'was arrested', 'for espionage.'], ['Vị đại sứ', 'bị bắt', 'vì hoạt động gián điệp.']),
    W('forgery', 'sự giả mạo', '/ˈfɔːrdʒəri/', '🖊️', 'This signature is a forgery.', 'Chữ ký này là sự giả mạo.', ['This signature', 'is', 'a forgery.'], ['Chữ ký này', 'là', 'sự giả mạo.']),
    W('impostor', 'kẻ mạo danh', '/ɪmˈpɔːstər/', '🥸', 'The doctor was an impostor: he was a chef.', 'Vị bác sĩ đó là kẻ mạo danh: ông ta là đầu bếp.', ['The doctor', 'was an impostor:', 'he was a chef.'], ['Vị bác sĩ đó', 'là kẻ mạo danh:', 'ông ta là đầu bếp.']),
    W('decoy', 'mồi nhử', '/dəˈkɔɪ/', '🦆', 'We used a chocolate cake as a decoy.', 'Chúng tôi dùng một chiếc bánh sô-cô-la làm mồi nhử.', ['We used', 'a chocolate cake', 'as a decoy.'], ['Chúng tôi dùng', 'một chiếc bánh sô-cô-la', 'làm mồi nhử.']),
    W('disguise', 'sự cải trang', '/dɪsˈɡaɪz/', '🎭', "The king's disguise was an old hat and dirty shoes.", 'Đồ cải trang của nhà vua là một chiếc mũ cũ và đôi giày bẩn.', ["The king's disguise", 'was an old hat', 'and dirty shoes.'], ['Đồ cải trang của nhà vua', 'là một chiếc mũ cũ', 'và đôi giày bẩn.']),
    W('deceive', 'lừa dối', '/dɪˈsiːv/', '🦊', 'The shrewd thief deceived the gullible soldier.', 'Tên trộm khôn ngoan đã lừa dối người lính cả tin.', ['The shrewd thief', 'deceived', 'the gullible soldier.'], ['Tên trộm khôn ngoan', 'đã lừa dối', 'người lính cả tin.']),
    W('betray', 'phản bội', '/bɪˈtreɪ/', '💔', 'His brother betrayed him for the throne.', 'Em trai đã phản bội ông để giành ngai vàng.', ['His brother', 'betrayed him', 'for the throne.'], ['Em trai', 'đã phản bội ông', 'để giành ngai vàng.']),
    W('blackmail', 'tống tiền', '/ˈblækmeɪl/', '📸', 'The thief blackmailed the affluent actor.', 'Tên trộm đã tống tiền nam diễn viên giàu có.', ['The thief', 'blackmailed', 'the affluent actor.'], ['Tên trộm', 'đã tống tiền', 'nam diễn viên giàu có.']),
    W('sabotage', 'phá hoại ngầm', '/ˈsæbətɑːʒ/', '🔧', 'Someone sabotaged my alarm!', 'Ai đó đã phá hoại ngầm chuông báo thức của tôi!', ['Someone', 'sabotaged', 'my alarm!'], ['Ai đó', 'đã phá hoại ngầm', 'chuông báo thức của tôi!']),
  ], {
    dialog: [['A', 'Someone is sabotaging my diet!', 'Ai đó đang phá hoại ngầm chế độ ăn của mình!'], ['B', 'Who would do that?', 'Ai lại làm thế?'], ['A', 'There is a delicious cake on my desk every morning. It is a conspiracy!', 'Sáng nào trên bàn mình cũng có một chiếc bánh ngon lành. Đúng là âm mưu!'], ['B', 'It is from your grandmother.', 'Bà bạn gửi đấy.']],
    ask: { q: 'Would you be good at espionage?', vi: 'Bạn có giỏi hoạt động gián điệp không?', sample: "No, I wouldn't be good at espionage because I can't deceive anyone. My face is always red when I say something that isn't true. However, I would love to wear a beautiful disguise!" },
    review: true,
  });

  L(162, 'Thời gian', '⏳', 'g112', [
    W('millennium', 'thiên niên kỷ', '/məˈleniəm/', '🌲', 'This tree is older than a millennium.', 'Cái cây này già hơn một thiên niên kỷ.', ['This tree', 'is older', 'than a millennium.'], ['Cái cây này', 'già hơn', 'một thiên niên kỷ.']),
    W('hourglass', 'đồng hồ cát', '/ˈaʊərɡlæs/', '⏳', 'My grandmother uses an hourglass when she boils eggs.', 'Bà tôi dùng đồng hồ cát khi luộc trứng.', ['My grandmother', 'uses an hourglass', 'when she boils eggs.'], ['Bà tôi', 'dùng đồng hồ cát', 'khi luộc trứng.']),
    W('precede', 'đi trước, xảy ra trước', '/prɪˈsiːd/', '⏮️', 'A small earthquake preceded the eruption.', 'Một trận động đất nhỏ xảy ra trước vụ phun trào.', ['A small earthquake', 'preceded', 'the eruption.'], ['Một trận động đất nhỏ', 'xảy ra trước', 'vụ phun trào.']),
    W('eternal', 'vĩnh cửu', '/ɪˈtɜːrnəl/', '♾️', 'He promised her eternal love, but he forgot her name.', 'Anh ta hứa với cô ấy tình yêu vĩnh cửu, nhưng lại quên tên cô ấy.', ['He promised her', 'eternal love,', 'but he forgot her name.'], ['Anh ta hứa với cô ấy', 'tình yêu vĩnh cửu,', 'nhưng lại quên tên cô ấy.']),
    W('perpetual', 'liên tục, mãi mãi', '/pərˈpetʃuːəl/', '🔁', 'There is a perpetual traffic jam on this bridge.', 'Có nạn kẹt xe liên tục trên cây cầu này.', ['There is', 'a perpetual traffic jam', 'on this bridge.'], ['Có', 'nạn kẹt xe liên tục', 'trên cây cầu này.']),
    W('ephemeral', 'phù du, chóng tàn', '/ɪˈfemərəl/', '🌸', 'Snow is beautiful but ephemeral in this city.', 'Tuyết rất đẹp nhưng chóng tàn ở thành phố này.', ['Snow is beautiful', 'but ephemeral', 'in this city.'], ['Tuyết rất đẹp', 'nhưng chóng tàn', 'ở thành phố này.']),
    W('imminent', 'sắp xảy ra', '/ˈɪmənənt/', '⛈️', 'The storm is imminent. Close the windows!', 'Cơn bão sắp xảy ra rồi. Đóng cửa sổ lại!', ['The storm', 'is imminent.', 'Close the windows!'], ['Cơn bão', 'sắp xảy ra rồi.', 'Đóng cửa sổ lại!']),
    W('simultaneous', 'đồng thời', '/ˌsaɪməlˈteɪniəs/', '🌋', 'There were two simultaneous eruptions on the island.', 'Đã có hai vụ phun trào đồng thời trên đảo.', ['There were', 'two simultaneous eruptions', 'on the island.'], ['Đã có', 'hai vụ phun trào đồng thời', 'trên đảo.']),
    W('sporadic', 'lác đác, không thường xuyên', '/spəˈrædɪk/', '🌦️', 'There will be sporadic rain this afternoon.', 'Sẽ có mưa lác đác chiều nay.', ['There will be', 'sporadic rain', 'this afternoon.'], ['Sẽ có', 'mưa lác đác', 'chiều nay.']),
    W('obsolete', 'lỗi thời', '/ˌɑːbsəˈliːt/', '📟', 'My obsolete phone can only call my mother.', 'Chiếc điện thoại lỗi thời của tôi chỉ có thể gọi cho mẹ tôi.', ['My obsolete phone', 'can only', 'call my mother.'], ['Chiếc điện thoại lỗi thời của tôi', 'chỉ có thể', 'gọi cho mẹ tôi.']),
  ], {
    dialog: [['A', 'Would you rather have a phone or an hourglass?', 'Bạn thích có điện thoại hay đồng hồ cát hơn?'], ['B', 'I would rather have an hourglass. It never needs a battery.', 'Mình thích đồng hồ cát hơn. Nó chẳng bao giờ cần pin.'], ['A', 'But it is obsolete!', 'Nhưng nó lỗi thời rồi!'], ['B', 'You had better look at your phone. It is off again!', 'Bạn nên xem lại điện thoại của mình đi. Nó lại tắt rồi kìa!']],
    ask: { q: 'Would you rather visit the past or the next millennium?', vi: 'Bạn thích đến thăm quá khứ hay thiên niên kỷ tới hơn?', sample: 'I would rather visit the past because I prefer castles to robots. I would like to meet my grandfather when he was a young student. However, I had better bring a warm coat and my phone!' },
    review: true,
  });

  L(163, 'Chất liệu quý', '🪙', 'g113', [
    W('marble', 'cẩm thạch; viên bi', '/ˈmɑːrbl/', '🗿', 'The statue is made of white marble.', 'Bức tượng được làm bằng cẩm thạch trắng.', ['The statue', 'is made', 'of white marble.'], ['Bức tượng', 'được làm', 'bằng cẩm thạch trắng.']),
    W('granite', 'đá hoa cương', '/ˈɡrænət/', '🪨', 'The ancient temple was built of granite.', 'Ngôi đền cổ được xây bằng đá hoa cương.', ['The ancient temple', 'was built', 'of granite.'], ['Ngôi đền cổ', 'được xây', 'bằng đá hoa cương.']),
    W('ivory', 'ngà voi', '/ˈaɪvəri/', '🐘', 'Buying ivory is a crime because elephants are endangered.', 'Mua ngà voi là phạm tội vì voi đang có nguy cơ tuyệt chủng.', ['Buying ivory', 'is a crime', 'because elephants are endangered.'], ['Mua ngà voi', 'là phạm tội', 'vì voi đang có nguy cơ tuyệt chủng.']),
    W('porcelain', 'đồ sứ', '/ˈpɔːrsələn/', '🏺', 'The cat sat in the porcelain bowl.', 'Con mèo ngồi trong chiếc bát sứ.', ['The cat', 'sat', 'in the porcelain bowl.'], ['Con mèo', 'ngồi', 'trong chiếc bát sứ.']),
    W('velvet', 'nhung', '/ˈvelvət/', '🧥', 'The pompous singer wore a purple velvet coat.', 'Chàng ca sĩ vênh váo mặc một chiếc áo khoác nhung màu tím.', ['The pompous singer', 'wore', 'a purple velvet coat.'], ['Chàng ca sĩ vênh váo', 'mặc', 'một chiếc áo khoác nhung màu tím.']),
    W('amber', 'hổ phách', '/ˈæmbər/', '🦟', 'There is an ancient mosquito in this amber.', 'Có một con muỗi cổ đại trong miếng hổ phách này.', ['There is', 'an ancient mosquito', 'in this amber.'], ['Có', 'một con muỗi cổ đại', 'trong miếng hổ phách này.']),
    W('gem', 'đá quý', '/dʒem/', '💎', 'She kept the gem in a bowl of rice.', 'Cô ấy cất viên đá quý trong một bát cơm.', ['She kept', 'the gem', 'in a bowl of rice.'], ['Cô ấy cất', 'viên đá quý', 'trong một bát cơm.']),
    W('alloy', 'hợp kim', '/ˈælɔɪ/', '🔩', 'This strong alloy is used in planes.', 'Hợp kim bền chắc này được dùng trong máy bay.', ['This strong alloy', 'is used', 'in planes.'], ['Hợp kim bền chắc này', 'được dùng', 'trong máy bay.']),
    W('parchment', 'giấy da', '/ˈpɑːrtʃmənt/', '📜', 'The ancient law was written on parchment.', 'Đạo luật cổ được viết trên giấy da.', ['The ancient law', 'was written', 'on parchment.'], ['Đạo luật cổ', 'được viết', 'trên giấy da.']),
    W('rust', 'gỉ sét', '/rʌst/', '🚲', 'There is a lot of rust on my old bike.', 'Có rất nhiều gỉ sét trên chiếc xe đạp cũ của tôi.', ['There is', 'a lot of rust', 'on my old bike.'], ['Có', 'rất nhiều gỉ sét', 'trên chiếc xe đạp cũ của tôi.']),
  ], {
    dialog: [['A', "You shouldn't have washed the velvet coat!", 'Đáng lẽ bạn không nên giặt chiếc áo khoác nhung!'], ['B', 'It was dirty.', 'Nó bẩn mà.'], ['A', 'You could have asked me first.', 'Bạn đã có thể hỏi mình trước chứ.'], ['B', 'Sorry. It is a beautiful coat for your cat now!', 'Xin lỗi nhé. Giờ nó thành chiếc áo khoác rất đẹp cho con mèo của bạn!']],
    ask: { q: 'What should you have done last week?', vi: 'Tuần trước đáng lẽ bạn nên làm gì?', sample: "Last week I should have cleaned the rust off my bike. I could have repaired the brakes too, but I watched football with my friends. I shouldn't have waited because now the wheels don't turn!" },
    review: true,
  });

  L(164, 'Ứng xử', '🧭', 'g114', [
    W('procrastinate', 'trì hoãn, chần chừ', '/prəˈkræstəneɪt/', '🛋️', 'I will stop procrastinating tomorrow.', 'Tôi sẽ ngừng trì hoãn từ ngày mai.', ['I will stop', 'procrastinating', 'tomorrow.'], ['Tôi sẽ ngừng', 'trì hoãn', 'từ ngày mai.']),
    W('hesitate', 'do dự', '/ˈhezəteɪt/', '🚪', 'The cat hesitated at the open door.', 'Con mèo do dự trước cánh cửa mở.', ['The cat', 'hesitated', 'at the open door.'], ['Con mèo', 'do dự', 'trước cánh cửa mở.']),
    W('persevere', 'kiên trì', '/pərsəˈvɪr/', '🧗', 'The scientist persevered for ten years and found the vaccine.', 'Nhà khoa học đã kiên trì suốt mười năm và tìm ra vắc-xin.', ['The scientist persevered', 'for ten years', 'and found the vaccine.'], ['Nhà khoa học đã kiên trì', 'suốt mười năm', 'và tìm ra vắc-xin.']),
    W('endure', 'chịu đựng', '/ɪnˈdʊr/', '🥶', 'We endured nine hours on a cold bus.', 'Chúng tôi đã chịu đựng chín tiếng trên chiếc xe buýt lạnh cóng.', ['We endured', 'nine hours', 'on a cold bus.'], ['Chúng tôi đã chịu đựng', 'chín tiếng', 'trên chiếc xe buýt lạnh cóng.']),
    W('comply', 'tuân thủ', '/kəmˈplaɪ/', '👮', 'Every passenger must comply with the law.', 'Mọi hành khách phải tuân thủ luật pháp.', ['Every passenger', 'must comply', 'with the law.'], ['Mọi hành khách', 'phải tuân thủ', 'luật pháp.']),
    W('defy', 'thách thức, chống lại', '/dɪˈfaɪ/', '😼', 'The cat defied me and slept on my pillow.', 'Con mèo chống lại tôi và ngủ trên gối của tôi.', ['The cat', 'defied me', 'and slept on my pillow.'], ['Con mèo', 'chống lại tôi', 'và ngủ trên gối của tôi.']),
    W('retaliate', 'trả đũa', '/rɪˈtælieɪt/', '🥊', 'I stole his sandwich, so he retaliated and ate my cake.', 'Tôi lấy trộm bánh mì của cậu ấy, nên cậu ấy trả đũa và ăn bánh ngọt của tôi.', ['I stole his sandwich,', 'so he retaliated', 'and ate my cake.'], ['Tôi lấy trộm bánh mì của cậu ấy,', 'nên cậu ấy trả đũa', 'và ăn bánh ngọt của tôi.']),
    W('meddle', 'can thiệp, xen vào', '/ˈmedl/', '👃', 'My neighbor meddles in everything.', 'Hàng xóm của tôi xen vào mọi chuyện.', ['My neighbor', 'meddles', 'in everything.'], ['Hàng xóm của tôi', 'xen vào', 'mọi chuyện.']),
    W('squander', 'phung phí', '/ˈskwɑːndər/', '🎩', 'He squandered his fortune on hats.', 'Ông ấy phung phí cả gia tài vào những chiếc mũ.', ['He squandered', 'his fortune', 'on hats.'], ['Ông ấy phung phí', 'cả gia tài', 'vào những chiếc mũ.']),
    W('relinquish', 'từ bỏ, nhường lại', '/rɪˈlɪŋkwɪʃ/', '👑', 'The king relinquished the throne to his daughter.', 'Nhà vua nhường lại ngai vàng cho con gái.', ['The king', 'relinquished the throne', 'to his daughter.'], ['Nhà vua', 'nhường lại ngai vàng', 'cho con gái.']),
  ], {
    dialog: [['A', "I wish I hadn't procrastinated!", 'Ước gì mình đã không trì hoãn!'], ['B', 'When is your test?', 'Khi nào bạn kiểm tra?'], ['A', 'In ten minutes. I wish I had one more day!', 'Mười phút nữa. Ước gì mình có thêm một ngày!'], ['B', 'You would just squander it too!', 'Có thêm thì bạn cũng phung phí nốt thôi!']],
    ask: { q: 'What do you wish you had learned last year?', vi: 'Bạn ước mình đã học được gì vào năm ngoái?', sample: "I wish I had learned to swim last year. I hesitated because the water was cold, and I procrastinated all summer. This year I will persevere, and I won't squander my time." },
    review: true,
  });

  L(165, 'Biến đổi', '🦋', 'g115', [
    W('metamorphosis', 'sự biến thái, lột xác', '/ˌmetəˈmɔːrfəsəs/', '🦋', 'The metamorphosis of a butterfly takes two weeks.', 'Sự lột xác của con bướm mất hai tuần.', ['The metamorphosis', 'of a butterfly', 'takes two weeks.'], ['Sự lột xác', 'của con bướm', 'mất hai tuần.']),
    W('transition', 'sự chuyển tiếp', '/trænˈzɪʃn/', '🌗', 'The transition from school to work takes time.', 'Sự chuyển tiếp từ trường học sang công việc cần có thời gian.', ['The transition', 'from school to work', 'takes time.'], ['Sự chuyển tiếp', 'từ trường học sang công việc', 'cần có thời gian.']),
    W('transform', 'biến đổi', '/trænsˈfɔːrm/', '✨', 'The new library has transformed our village.', 'Thư viện mới đã biến đổi ngôi làng của chúng tôi.', ['The new library', 'has transformed', 'our village.'], ['Thư viện mới', 'đã biến đổi', 'ngôi làng của chúng tôi.']),
    W('accelerate', 'tăng tốc', '/ækˈseləreɪt/', '🏎️', 'The car accelerated, and my hat flew off.', 'Chiếc xe tăng tốc, và mũ của tôi bay mất.', ['The car accelerated,', 'and my hat', 'flew off.'], ['Chiếc xe tăng tốc,', 'và mũ của tôi', 'bay mất.']),
    W('escalate', 'leo thang', '/ˈeskəleɪt/', '🎂', 'The argument escalated when he threw the cake.', 'Cuộc cãi vã leo thang khi anh ấy ném cái bánh.', ['The argument', 'escalated', 'when he threw the cake.'], ['Cuộc cãi vã', 'leo thang', 'khi anh ấy ném cái bánh.']),
    W('surge', 'tăng vọt', '/sɜːrdʒ/', '📈', 'The price of ice cream surges in summer.', 'Giá kem tăng vọt vào mùa hè.', ['The price', 'of ice cream', 'surges in summer.'], ['Giá', 'kem', 'tăng vọt vào mùa hè.']),
    W('fluctuate', 'dao động', '/ˈflʌktʃəweɪt/', '⚖️', 'My weight fluctuates after every holiday.', 'Cân nặng của tôi dao động sau mỗi kỳ nghỉ lễ.', ['My weight', 'fluctuates', 'after every holiday.'], ['Cân nặng của tôi', 'dao động', 'sau mỗi kỳ nghỉ lễ.']),
    W('dwindle', 'giảm dần', '/ˈdwɪndl/', '🍫', 'The chocolate in the fridge is dwindling.', 'Sô-cô-la trong tủ lạnh đang giảm dần.', ['The chocolate', 'in the fridge', 'is dwindling.'], ['Sô-cô-la', 'trong tủ lạnh', 'đang giảm dần.']),
    W('plummet', 'lao dốc', '/ˈplʌmət/', '📉', 'The temperature plummeted at midnight.', 'Nhiệt độ lao dốc lúc nửa đêm.', ['The temperature', 'plummeted', 'at midnight.'], ['Nhiệt độ', 'lao dốc', 'lúc nửa đêm.']),
    W('stagnant', 'trì trệ, tù đọng', '/ˈstæɡnənt/', '🦟', 'Mosquitoes love stagnant water.', 'Muỗi rất thích nước tù đọng.', ['Mosquitoes', 'love', 'stagnant water.'], ['Muỗi', 'rất thích', 'nước tù đọng.']),
  ], {
    dialog: [['A', 'By Friday, I will have finished this book!', 'Đến thứ Sáu, mình sẽ đọc xong quyển sách này!'], ['B', 'And your English will have transformed.', 'Và tiếng Anh của bạn sẽ khác hẳn.'], ['A', 'What will you have done by Friday?', 'Thế đến thứ Sáu bạn sẽ làm xong việc gì?'], ['B', 'I will have eaten all the chocolate in the fridge. It is dwindling!', 'Mình sẽ ăn hết sô-cô-la trong tủ lạnh. Nó đang giảm dần đấy!']],
    ask: { q: 'What will you have done by this time next year?', vi: 'Đến giờ này năm sau, bạn sẽ hoàn thành được những gì?', sample: "By this time next year, I will have learned to swim, and I will have read ten books in English. My English will have transformed, and I won't have stopped learning!" },
    review: true,
  });

})();
