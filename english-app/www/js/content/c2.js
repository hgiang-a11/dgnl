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

})();
