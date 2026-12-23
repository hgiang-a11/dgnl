/*
 * CẤP B2 – TRUNG CAO CẤP (bài 86–115). Tạo tự động bởi scripts/build-content.mjs từ data/excel.json và data/noi-dung/ — không sửa tay.
 */
(function () {
  const D = (window.COURSE_DATA = window.COURSE_DATA || { lessons: [], grammar: [] });
  const W = (en, vi, ipa, emoji, exEn, exVi, enCh, viCh) => ({ en, vi, ipa, emoji, ex: { en: exEn, vi: exVi, enChunks: enCh, viChunks: viCh } });
  const L = (no, title, icon, grammarId, words, more) => D.lessons.push({
    id: 'B2-' + String(no).padStart(2, '0'), no, phase: 'B2', title, icon, grammarId, words,
    extra: more.extra || [], dialog: more.dialog, ask: more.ask, review: !!more.review,
  });
  const G = (g) => D.grammar.push(g);

  L(86, 'Kinh doanh', '💼', 'g86', [
    W('company', 'công ty', '/ˈkʌmpəniː/', '🏢', 'The company has offices in nine cities.', 'Công ty có văn phòng ở chín thành phố.', ['The company', 'has offices', 'in nine cities.'], ['Công ty', 'có văn phòng', 'ở chín thành phố.']),
    W('client', 'khách hàng (dịch vụ)', '/ˈklaɪənt/', '🤵', 'Each client has a different question.', 'Mỗi khách hàng có một câu hỏi khác nhau.', ['Each client', 'has', 'a different question.'], ['Mỗi khách hàng', 'có', 'một câu hỏi khác nhau.']),
    W('contract', 'hợp đồng', '/ˈkɑːntrækt/', '📑', 'Read every page of the contract before you say yes.', 'Hãy đọc từng trang của bản hợp đồng trước khi bạn đồng ý.', ['Read every page', 'of the contract', 'before you say yes.'], ['Hãy đọc từng trang', 'của bản hợp đồng', 'trước khi bạn đồng ý.']),
    W('budget', 'ngân sách', '/ˈbʌdʒɪt/', '💰', "The budget for this year is smaller than last year's.", 'Ngân sách cho năm nay ít hơn năm ngoái.', ['The budget', 'for this year', "is smaller than last year's."], ['Ngân sách', 'cho năm nay', 'ít hơn năm ngoái.']),
    W('profit', 'lợi nhuận', '/ˈprɑːfət/', '📈', 'The profit of the three shops is surprising.', 'Lợi nhuận của ba cửa hàng thật đáng ngạc nhiên.', ['The profit', 'of the three shops', 'is surprising.'], ['Lợi nhuận', 'của ba cửa hàng', 'thật đáng ngạc nhiên.']),
    W('loss', 'sự thua lỗ, mất mát', '/lɔːs/', '📉', 'After a big loss, the company had to sell its building.', 'Sau một khoản lỗ lớn, công ty đã phải bán tòa nhà của mình.', ['After a big loss,', 'the company', 'had to sell its building.'], ['Sau một khoản lỗ lớn,', 'công ty', 'đã phải bán tòa nhà của mình.']),
    W('investment', 'khoản đầu tư', '/ɪnˈvestmənt/', '🌱', 'His first investment was a small coffee shop.', 'Khoản đầu tư đầu tiên của ông ấy là một quán cà phê nhỏ.', ['His first investment', 'was', 'a small coffee shop.'], ['Khoản đầu tư đầu tiên của ông ấy', 'là', 'một quán cà phê nhỏ.']),
    W('shareholder', 'cổ đông', '/ˈʃerhoʊldər/', '🧑‍💼', 'A number of shareholders want a new director.', 'Một số cổ đông muốn có giám đốc mới.', ['A number of shareholders', 'want', 'a new director.'], ['Một số cổ đông', 'muốn có', 'giám đốc mới.']),
    W('negotiate', 'đàm phán, thương lượng', '/nəˈɡoʊʃieɪt/', '🤝', 'She is good at negotiating with clients.', 'Cô ấy giỏi thương lượng với khách hàng.', ['She is good at', 'negotiating', 'with clients.'], ['Cô ấy giỏi', 'thương lượng', 'với khách hàng.']),
    W('launch', 'ra mắt, phóng', '/lɔːntʃ/', '🚀', 'They are going to launch a new phone next month.', 'Họ sắp ra mắt một chiếc điện thoại mới vào tháng tới.', ['They are going to launch', 'a new phone', 'next month.'], ['Họ sắp ra mắt', 'một chiếc điện thoại mới', 'vào tháng tới.']),
  ], {
    extra: ['number', 'each', 'every', 'different'],
    dialog: [['A', 'The number of clients is getting smaller and smaller.', 'Số lượng khách hàng đang ngày một ít đi.'], ['B', 'Every client wants a cheaper price.', 'Khách hàng nào cũng muốn giá rẻ hơn.'], ['A', 'So what should the company do?', 'Vậy công ty nên làm gì đây?'], ['B', "Let's sell cakes. Everyone loves cakes!", 'Mình chuyển sang bán bánh đi. Ai mà chẳng thích bánh!']],
    ask: { q: 'Would you like to work for a big company or a small company?', vi: 'Bạn muốn làm cho công ty lớn hay công ty nhỏ?', sample: 'I would like to work for a small company. Everyone there has an important job, and the boss knows your name.' },
  });

  L(87, 'Cuộc họp', '📊', 'g87', [
    W('agenda', 'chương trình họp', '/əˈdʒendə/', '📋', 'There are five questions on the agenda.', 'Có năm câu hỏi trong chương trình họp.', ['There are', 'five questions', 'on the agenda.'], ['Có', 'năm câu hỏi', 'trong chương trình họp.']),
    W('conference', 'hội nghị', '/ˈkɑːnfərəns/', '🎤', 'The conference will be in a hotel near the beach.', 'Hội nghị sẽ diễn ra ở một khách sạn gần biển.', ['The conference', 'will be', 'in a hotel near the beach.'], ['Hội nghị', 'sẽ diễn ra', 'ở một khách sạn gần biển.']),
    W('presentation', 'bài thuyết trình', '/ˌprezənˈteɪʃn/', '📽️', 'I suggest that he finish his presentation first.', 'Tôi đề nghị anh ấy hoàn thành bài thuyết trình trước.', ['I suggest', 'that he finish', 'his presentation first.'], ['Tôi đề nghị', 'anh ấy hoàn thành', 'bài thuyết trình trước.']),
    W('participant', 'người tham gia', '/pɑːrˈtɪsəpənt/', '🙋', 'Every participant will receive a small gift.', 'Mỗi người tham gia sẽ nhận được một món quà nhỏ.', ['Every participant', 'will receive', 'a small gift.'], ['Mỗi người tham gia', 'sẽ nhận được', 'một món quà nhỏ.']),
    W('proposal', 'bản đề xuất', '/prəˈpoʊzl/', '📄', "The director didn't like our first proposal.", 'Giám đốc không thích bản đề xuất đầu tiên của chúng tôi.', ['The director', "didn't like", 'our first proposal.'], ['Giám đốc', 'không thích', 'bản đề xuất đầu tiên của chúng tôi.']),
    W('chart', 'biểu đồ', '/tʃɑːrt/', '📊', 'This chart tells us how much we sold last year.', 'Biểu đồ này cho chúng ta biết năm ngoái đã bán được bao nhiêu.', ['This chart', 'tells us', 'how much we sold last year.'], ['Biểu đồ này', 'cho chúng ta biết', 'năm ngoái đã bán được bao nhiêu.']),
    W('discuss', 'thảo luận', '/dɪˈskʌs/', '💬', 'We need to discuss the budget before Friday.', 'Chúng ta cần thảo luận về ngân sách trước thứ Sáu.', ['We need to discuss', 'the budget', 'before Friday.'], ['Chúng ta cần thảo luận', 'về ngân sách', 'trước thứ Sáu.']),
    W('summarize', 'tóm tắt', '/ˈsʌməraɪz/', '📝', 'Can you summarize the meeting in one page?', 'Bạn có thể tóm tắt cuộc họp trong một trang không?', ['Can you summarize', 'the meeting', 'in one page?'], ['Bạn có thể tóm tắt', 'cuộc họp', 'trong một trang không?']),
    W('approve', 'phê duyệt, tán thành', '/əˈpruːv/', '✅', "The boss hasn't approved the budget yet.", 'Sếp vẫn chưa phê duyệt ngân sách.', ['The boss', "hasn't approved", 'the budget yet.'], ['Sếp', 'vẫn chưa phê duyệt', 'ngân sách.']),
    W('postpone', 'hoãn lại', '/poʊstˈpoʊn/', '📅', 'They postponed the wedding until next month.', 'Họ đã hoãn đám cưới sang tháng sau.', ['They postponed', 'the wedding', 'until next month.'], ['Họ đã hoãn', 'đám cưới', 'sang tháng sau.']),
  ], {
    extra: ['suggest', 'recommend', 'insist', 'request', 'that', 'be', 'important'],
    dialog: [['A', 'I suggest that we postpone the meeting.', 'Tôi đề nghị mình hoãn cuộc họp.'], ['B', 'Why? The agenda is very important.', 'Sao vậy? Chương trình họp rất quan trọng mà.'], ['A', "My presentation isn't finished. My dog ate the charts!", 'Bài thuyết trình của tôi chưa xong. Con chó nhà tôi ăn mất mấy tờ biểu đồ rồi!'], ['B', 'So I recommend that your dog give the presentation!', 'Vậy tôi đề nghị để con chó của anh thuyết trình!']],
    ask: { q: 'Your friend is always late for school. What do you suggest?', vi: 'Bạn của bạn lúc nào cũng đi học muộn. Bạn khuyên gì?', sample: 'I suggest that he go to bed early. It is important that he be on time because his teacher is waiting.' },
  });

  L(88, 'Tiếp thị', '📣', 'g88', [
    W('campaign', 'chiến dịch', '/kæmˈpeɪn/', '📣', 'The campaign was a big success.', 'Chiến dịch là một thành công lớn.', ['The campaign', 'was', 'a big success.'], ['Chiến dịch', 'là', 'một thành công lớn.']),
    W('consumer', 'người tiêu dùng', '/kənˈsuːmər/', '🛍️', 'Young consumers buy more products on the internet.', 'Người tiêu dùng trẻ mua nhiều sản phẩm hơn trên mạng.', ['Young consumers', 'buy more products', 'on the internet.'], ['Người tiêu dùng trẻ', 'mua nhiều sản phẩm hơn', 'trên mạng.']),
    W('slogan', 'khẩu hiệu', '/ˈsloʊɡən/', '💬', 'Our slogan is short and funny.', 'Khẩu hiệu của chúng tôi ngắn gọn và vui nhộn.', ['Our slogan', 'is short', 'and funny.'], ['Khẩu hiệu của chúng tôi', 'ngắn gọn', 'và vui nhộn.']),
    W('logo', 'biểu tượng thương hiệu', '/ˈloʊɡoʊ/', '🔷', 'The logo of the company is a blue bird.', 'Biểu tượng của công ty là một con chim xanh.', ['The logo', 'of the company', 'is a blue bird.'], ['Biểu tượng', 'của công ty', 'là một con chim xanh.']),
    W('billboard', 'bảng quảng cáo lớn', '/ˈbɪlbɔːrd/', '🪧', 'There is a big billboard above the station.', 'Có một bảng quảng cáo lớn phía trên nhà ga.', ['There is', 'a big billboard', 'above the station.'], ['Có', 'một bảng quảng cáo lớn', 'phía trên nhà ga.']),
    W('leaflet', 'tờ rơi', '/ˈliːflət/', '📄', 'He gave leaflets to people on the street.', 'Anh ấy phát tờ rơi cho mọi người trên phố.', ['He gave', 'leaflets', 'to people on the street.'], ['Anh ấy phát', 'tờ rơi', 'cho mọi người trên phố.']),
    W('survey', 'cuộc khảo sát', '/ˈsɜːrveɪ/', '📋', 'We asked two questions in the survey.', 'Chúng tôi đã hỏi hai câu trong cuộc khảo sát.', ['We asked', 'two questions', 'in the survey.'], ['Chúng tôi đã hỏi', 'hai câu', 'trong cuộc khảo sát.']),
    W('trend', 'xu hướng', '/trend/', '📈', 'Big shoes are a trend this summer.', 'Giày to là xu hướng mùa hè này.', ['Big shoes', 'are a trend', 'this summer.'], ['Giày to', 'là xu hướng', 'mùa hè này.']),
    W('target', 'mục tiêu', '/ˈtɑːrɡət/', '🎯', 'Teenagers are the target of this advertisement.', 'Thiếu niên là mục tiêu của quảng cáo này.', ['Teenagers', 'are the target', 'of this advertisement.'], ['Thiếu niên', 'là mục tiêu', 'của quảng cáo này.']),
    W('sponsor', 'tài trợ', '/ˈspɑːnsər/', '🤝', 'A bank sponsored the concert.', 'Một ngân hàng đã tài trợ cho buổi hòa nhạc.', ['A bank', 'sponsored', 'the concert.'], ['Một ngân hàng', 'đã tài trợ', 'cho buổi hòa nhạc.']),
  ], {
    extra: ['success', 'surprise', 'information', 'product'],
    dialog: [['A', 'The slogan is "Eat slowly, be happy". Do you like it?', 'Khẩu hiệu là "Ăn chậm, sống vui". Bạn có thích không?'], ['B', 'Yes, but our product is a fast car!', 'Có, nhưng sản phẩm của mình là xe tốc độ cao mà!'], ['A', 'That is the surprise!', 'Thế mới bất ngờ!'], ['B', 'The consumers will be confused, not surprised!', 'Người tiêu dùng sẽ thấy rối chứ không bất ngờ đâu!']],
    ask: { q: 'Do you like the advertisements on your phone?', vi: 'Bạn có thích quảng cáo trên điện thoại không?', sample: "No, I don't. There are too many advertisements, and they are boring. But I like funny slogans and beautiful logos." },
  });

  L(89, 'Sản xuất', '🏭', 'g89', [
    W('machinery', 'máy móc', '/məˈʃiːnəri/', '⚙️', 'The machinery must be cleaned every evening.', 'Máy móc phải được lau sạch mỗi tối.', ['The machinery', 'must be cleaned', 'every evening.'], ['Máy móc', 'phải được lau sạch', 'mỗi tối.']),
    W('equipment', 'thiết bị', '/ɪˈkwɪpmənt/', '🧰', 'The new equipment has been put in the gym.', 'Thiết bị mới đã được đặt trong phòng tập.', ['The new equipment', 'has been put', 'in the gym.'], ['Thiết bị mới', 'đã được đặt', 'trong phòng tập.']),
    W('assembly line', 'dây chuyền lắp ráp', '/əˈsembli laɪn/', '🏭', 'The assembly line has been stopped for two hours.', 'Dây chuyền lắp ráp đã bị dừng hai tiếng rồi.', ['The assembly line', 'has been stopped', 'for two hours.'], ['Dây chuyền lắp ráp', 'đã bị dừng', 'hai tiếng rồi.']),
    W('raw material', 'nguyên liệu thô', '/rɑː məˈtɪriəl/', '🪵', 'Wood is the raw material for these chairs.', 'Gỗ là nguyên liệu thô để làm những chiếc ghế này.', ['Wood', 'is the raw material', 'for these chairs.'], ['Gỗ', 'là nguyên liệu thô', 'để làm những chiếc ghế này.']),
    W('warehouse', 'nhà kho', '/ˈwerhaʊs/', '🏬', 'The shoes are in the warehouse behind the factory.', 'Giày nằm trong nhà kho phía sau nhà máy.', ['The shoes', 'are in the warehouse', 'behind the factory.'], ['Giày', 'nằm trong nhà kho', 'phía sau nhà máy.']),
    W('packaging', 'bao bì', '/ˈpækɪdʒɪŋ/', '📦', 'The packaging is made of old newspapers.', 'Bao bì được làm từ báo cũ.', ['The packaging', 'is made', 'of old newspapers.'], ['Bao bì', 'được làm', 'từ báo cũ.']),
    W('defect', 'lỗi, khuyết điểm', '/ˈdiːfekt/', '🔍', 'This phone has a defect, so it must be repaired.', 'Chiếc điện thoại này có lỗi nên phải được sửa.', ['This phone', 'has a defect,', 'so it must be repaired.'], ['Chiếc điện thoại này', 'có lỗi', 'nên phải được sửa.']),
    W('supply', 'cung cấp', '/səˈplaɪ/', '🚛', 'Our farm supplies milk to ten schools.', 'Nông trại của chúng tôi cung cấp sữa cho mười trường học.', ['Our farm', 'supplies milk', 'to ten schools.'], ['Nông trại của chúng tôi', 'cung cấp sữa', 'cho mười trường học.']),
    W('manufacture', 'sản xuất', '/ˌmænjəˈfæktʃər/', '🚲', 'These bikes are being manufactured in the north.', 'Những chiếc xe đạp này đang được sản xuất ở miền bắc.', ['These bikes', 'are being manufactured', 'in the north.'], ['Những chiếc xe đạp này', 'đang được sản xuất', 'ở miền bắc.']),
    W('inspect', 'kiểm tra kỹ', '/ɪnˈspekt/', '🔎', 'Every plane is inspected before it flies.', 'Mỗi chiếc máy bay đều được kiểm tra kỹ trước khi bay.', ['Every plane', 'is inspected', 'before it flies.'], ['Mỗi chiếc máy bay', 'đều được kiểm tra kỹ', 'trước khi bay.']),
  ], {
    extra: ['be', 'been', 'being', 'must', 'should'],
    dialog: [['A', 'Has the new equipment been inspected?', 'Thiết bị mới được kiểm tra chưa?'], ['B', 'Yes, it has been inspected three times.', 'Rồi, nó được kiểm tra ba lần rồi.'], ['A', 'So why is it being repaired now?', 'Vậy sao giờ nó lại đang được sửa?'], ['B', 'Because someone sat on it after lunch!', 'Vì có người ngồi lên nó sau bữa trưa!']],
    ask: { q: 'What should be cleaned in your home every week?', vi: 'Trong nhà bạn, thứ gì nên được dọn mỗi tuần?', sample: 'The bathroom should be cleaned every week, and the trash must be taken out every day. My bike has just been washed.' },
  });

  L(90, 'Vận chuyển', '🚚', 'g90', [
    W('shipment', 'lô hàng', '/ˈʃɪpmənt/', '🚢', 'The shipment will arrive within a week.', 'Lô hàng sẽ đến trong vòng một tuần.', ['The shipment', 'will arrive', 'within a week.'], ['Lô hàng', 'sẽ đến', 'trong vòng một tuần.']),
    W('container', 'thùng chứa, công-te-nơ', '/kənˈteɪnər/', '🗳️', 'The container was opened by customs officers.', 'Thùng công-te-nơ đã được mở bởi nhân viên hải quan.', ['The container', 'was opened', 'by customs officers.'], ['Thùng công-te-nơ', 'đã được mở', 'bởi nhân viên hải quan.']),
    W('courier', 'người giao hàng, chuyển phát', '/ˈkɜːriər/', '🛵', 'The courier called me during dinner.', 'Người giao hàng đã gọi cho tôi trong bữa tối.', ['The courier', 'called me', 'during dinner.'], ['Người giao hàng', 'đã gọi cho tôi', 'trong bữa tối.']),
    W('parcel', 'bưu kiện', '/ˈpɑːrsl/', '📦', 'The parcel must be sent by Friday.', 'Bưu kiện phải được gửi chậm nhất vào thứ Sáu.', ['The parcel', 'must be sent', 'by Friday.'], ['Bưu kiện', 'phải được gửi', 'chậm nhất vào thứ Sáu.']),
    W('freight', 'hàng hóa vận chuyển', '/freɪt/', '🚂', 'This train carries freight, not passengers.', 'Đoàn tàu này chở hàng hóa chứ không chở khách.', ['This train', 'carries freight,', 'not passengers.'], ['Đoàn tàu này', 'chở hàng hóa', 'chứ không chở khách.']),
    W('forklift', 'xe nâng', '/ˈfɔːrklɪft/', '🚜', 'He drives a forklift in the warehouse.', 'Anh ấy lái xe nâng trong nhà kho.', ['He drives', 'a forklift', 'in the warehouse.'], ['Anh ấy lái', 'xe nâng', 'trong nhà kho.']),
    W('invoice', 'hóa đơn (thanh toán)', '/ˈɪnvɔɪs/', '🧾', 'Please pay the invoice within ten days.', 'Vui lòng thanh toán hóa đơn trong vòng mười ngày.', ['Please pay', 'the invoice', 'within ten days.'], ['Vui lòng thanh toán', 'hóa đơn', 'trong vòng mười ngày.']),
    W('label', 'nhãn dán', '/ˈleɪbl/', '🏷️', 'Write your address on the label.', 'Hãy viết địa chỉ của bạn lên nhãn.', ['Write your address', 'on the label.'], ['Hãy viết địa chỉ của bạn', 'lên nhãn.']),
    W('deliver', 'giao hàng', '/dɪˈlɪvər/', '🚚', "They deliver pizza until ten o'clock.", 'Họ giao bánh pizza đến mười giờ.', ['They deliver pizza', 'until', "ten o'clock."], ['Họ giao bánh pizza', 'đến', 'mười giờ.']),
    W('fragile', 'dễ vỡ', '/ˈfrædʒəl/', '🏺', 'Be careful! The glasses are fragile.', 'Cẩn thận! Mấy chiếc ly dễ vỡ lắm.', ['Be careful!', 'The glasses', 'are fragile.'], ['Cẩn thận!', 'Mấy chiếc ly', 'dễ vỡ lắm.']),
  ], {
    extra: ['by', 'until', 'within', 'during', 'while'],
    dialog: [['A', 'Can you deliver this parcel by Friday?', 'Anh giao bưu kiện này chậm nhất thứ Sáu được không?'], ['B', 'Yes, we always deliver within three days.', 'Được, chúng tôi luôn giao trong vòng ba ngày.'], ['A', 'Please be careful with it. It is very fragile.', 'Làm ơn cẩn thận nhé. Nó rất dễ vỡ.'], ['B', 'Sorry! It was fragile!', 'Xin lỗi chị! Nó… từng dễ vỡ ạ!']],
    ask: { q: 'What do you do during your summer vacation?', vi: 'Trong kỳ nghỉ hè bạn làm gì?', sample: "During my vacation I sleep until nine o'clock. I have to finish my homework by the last day, so I do it within a week." },
  });

  L(91, 'Nhân sự', '👥', 'g91', [
    W('candidate', 'ứng viên', '/ˈkændɪdət/', '🙋‍♂️', 'The candidate answered every question confidently.', 'Ứng viên đã trả lời mọi câu hỏi một cách tự tin.', ['The candidate', 'answered every question', 'confidently.'], ['Ứng viên', 'đã trả lời mọi câu hỏi', 'một cách tự tin.']),
    W('qualification', 'bằng cấp, trình độ', '/ˌkwɑːləfəˈkeɪʃn/', '📜', 'She has good qualifications but little experience.', 'Cô ấy có bằng cấp tốt nhưng ít kinh nghiệm.', ['She has', 'good qualifications', 'but little experience.'], ['Cô ấy có', 'bằng cấp tốt', 'nhưng ít kinh nghiệm.']),
    W('intern', 'thực tập sinh', '/ˈɪntərn/', '🧑‍💻', 'The intern carefully read every document.', 'Thực tập sinh đã cẩn thận đọc từng tài liệu.', ['The intern', 'carefully read', 'every document.'], ['Thực tập sinh', 'đã cẩn thận đọc', 'từng tài liệu.']),
    W('supervisor', 'người giám sát', '/ˈsuːpərvaɪzər/', '🕵️', 'Our supervisor is a careful and patient woman.', 'Người giám sát của chúng tôi là một phụ nữ cẩn thận và kiên nhẫn.', ['Our supervisor', 'is a careful', 'and patient woman.'], ['Người giám sát của chúng tôi', 'là một phụ nữ cẩn thận', 'và kiên nhẫn.']),
    W('workload', 'khối lượng công việc', '/ˈwɜːrkloʊd/', '🗂️', 'My workload is extremely heavy this month.', 'Khối lượng công việc của tôi cực kỳ nặng trong tháng này.', ['My workload', 'is extremely heavy', 'this month.'], ['Khối lượng công việc của tôi', 'cực kỳ nặng', 'trong tháng này.']),
    W('overtime', 'giờ làm thêm', '/ˈoʊvərtaɪm/', '🌙', 'He worked overtime every day last week.', 'Anh ấy đã làm thêm giờ mỗi ngày trong tuần trước.', ['He worked overtime', 'every day', 'last week.'], ['Anh ấy đã làm thêm giờ', 'mỗi ngày', 'trong tuần trước.']),
    W('bonus', 'tiền thưởng', '/ˈboʊnəs/', '🎁', 'Everyone will receive a bonus at Christmas.', 'Mọi người sẽ nhận được tiền thưởng vào dịp Giáng sinh.', ['Everyone', 'will receive a bonus', 'at Christmas.'], ['Mọi người', 'sẽ nhận được tiền thưởng', 'vào dịp Giáng sinh.']),
    W('pension', 'lương hưu', '/ˈpenʃn/', '👵', "My grandfather's pension isn't big, but he is happy.", 'Lương hưu của ông tôi không nhiều nhưng ông rất vui.', ["My grandfather's pension", "isn't big,", 'but he is happy.'], ['Lương hưu của ông tôi', 'không nhiều', 'nhưng ông rất vui.']),
    W('recruit', 'tuyển dụng', '/rəˈkruːt/', '📢', 'The hotel is recruiting ten new waiters.', 'Khách sạn đang tuyển mười nhân viên phục vụ mới.', ['The hotel', 'is recruiting', 'ten new waiters.'], ['Khách sạn', 'đang tuyển', 'mười nhân viên phục vụ mới.']),
    W('resign', 'từ chức', '/rɪˈzaɪn/', '👋', 'She resigned because the workload was too heavy.', 'Cô ấy đã từ chức vì khối lượng công việc quá nặng.', ['She resigned', 'because the workload', 'was too heavy.'], ['Cô ấy đã từ chức', 'vì khối lượng công việc', 'quá nặng.']),
  ], {
    extra: ['careful', 'carefully', 'extremely', 'confidently', 'need'],
    dialog: [['A', 'Do you work carefully?', 'Anh làm việc có cẩn thận không?'], ['B', 'Yes, I am an extremely careful worker.', 'Có, tôi là người làm việc cực kỳ cẩn thận.'], ['A', 'So why is there coffee on your resume?', 'Vậy sao sơ yếu lý lịch của anh lại dính cà phê?'], ['B', 'That is my signature!', 'Dạ, đó là chữ ký của tôi!']],
    ask: { q: 'Are you a careful student?', vi: 'Bạn có phải là học sinh cẩn thận không?', sample: 'Yes, I always read the questions carefully. But I write quickly, so there are a few mistakes in my homework.' },
  });

  L(92, 'Công nghệ', '🤖', 'g92', [
    W('software', 'phần mềm', '/ˈsɔːftwer/', '💿', 'This software can find mistakes in your homework.', 'Phần mềm này có thể tìm lỗi trong bài tập của bạn.', ['This software', 'can find mistakes', 'in your homework.'], ['Phần mềm này', 'có thể tìm lỗi', 'trong bài tập của bạn.']),
    W('hardware', 'phần cứng', '/ˈhɑːrdwer/', '🔧', 'The hardware is new, but the program is old.', 'Phần cứng thì mới nhưng chương trình lại cũ.', ['The hardware', 'is new,', 'but the program is old.'], ['Phần cứng', 'thì mới', 'nhưng chương trình lại cũ.']),
    W('database', 'cơ sở dữ liệu', '/ˈdeɪtəbeɪs/', '🗄️', 'The names of all our clients are in this database.', 'Tên của tất cả khách hàng nằm trong cơ sở dữ liệu này.', ['The names', 'of all our clients', 'are in this database.'], ['Tên', 'của tất cả khách hàng', 'nằm trong cơ sở dữ liệu này.']),
    W('server', 'máy chủ', '/ˈsɜːrvər/', '🖥️', 'The server has been working since last year.', 'Máy chủ đã hoạt động liên tục từ năm ngoái.', ['The server', 'has been working', 'since last year.'], ['Máy chủ', 'đã hoạt động liên tục', 'từ năm ngoái.']),
    W('device', 'thiết bị (nhỏ)', '/dɪˈvaɪs/', '📱', 'Please turn off your devices during the flight.', 'Vui lòng tắt các thiết bị của bạn trong chuyến bay.', ['Please turn off', 'your devices', 'during the flight.'], ['Vui lòng tắt', 'các thiết bị của bạn', 'trong chuyến bay.']),
    W('satellite', 'vệ tinh', '/ˈsætəlaɪt/', '🛰️', 'The satellite has been sending photos for nine years.', 'Vệ tinh đã liên tục gửi ảnh về suốt chín năm.', ['The satellite', 'has been sending photos', 'for nine years.'], ['Vệ tinh', 'đã liên tục gửi ảnh về', 'suốt chín năm.']),
    W('robot', 'người máy', '/ˈroʊbɑːt/', '🤖', 'A small robot has been cleaning our floor all morning.', 'Một con rô-bốt nhỏ đã lau sàn nhà chúng tôi suốt buổi sáng.', ['A small robot', 'has been cleaning', 'our floor all morning.'], ['Một con rô-bốt nhỏ', 'đã lau', 'sàn nhà chúng tôi suốt buổi sáng.']),
    W('sensor', 'cảm biến', '/ˈsensər/', '🚨', 'The lamp has a sensor, so it turns on at night.', 'Cái đèn có cảm biến nên tự bật vào ban đêm.', ['The lamp', 'has a sensor,', 'so it turns on at night.'], ['Cái đèn', 'có cảm biến', 'nên tự bật vào ban đêm.']),
    W('artificial intelligence', 'trí tuệ nhân tạo', '/ˌɑːrtəˈfɪʃəl ɪnˈtelədʒəns/', '🧠', 'Artificial intelligence is used in a lot of hospitals.', 'Trí tuệ nhân tạo được dùng ở rất nhiều bệnh viện.', ['Artificial intelligence', 'is used', 'in a lot of hospitals.'], ['Trí tuệ nhân tạo', 'được dùng', 'ở rất nhiều bệnh viện.']),
    W('install', 'cài đặt, lắp đặt', '/ɪnˈstɔːl/', '⚙️', 'I have been installing this software for two hours.', 'Tôi đã cài đặt phần mềm này suốt hai tiếng rồi.', ['I have been installing', 'this software', 'for two hours.'], ['Tôi đã cài đặt', 'phần mềm này', 'suốt hai tiếng rồi.']),
  ], {
    extra: ['been', 'since', 'for', 'program'],
    dialog: [['A', 'What have you been doing all day?', 'Cả ngày nay bạn làm gì vậy?'], ['B', 'I have been talking to my new robot.', 'Mình nói chuyện với con rô-bốt mới suốt.'], ['A', 'Is it smart?', 'Nó có thông minh không?'], ['B', "Yes, it is. It has been asking me to rest since ten o'clock!", 'Có. Từ mười giờ đến giờ nó cứ bảo mình đi nghỉ!']],
    ask: { q: 'How long have you been learning English?', vi: 'Bạn học tiếng Anh được bao lâu rồi?', sample: 'I have been learning English for two years. I have been using this application every day, and my English is getting better.' },
  });

  L(93, 'An ninh mạng', '🔐', 'g93', [
    W('hacker', 'tin tặc', '/ˈhækər/', '🧑‍💻', "A hacker stole the company's data.", 'Một tin tặc đã đánh cắp dữ liệu của công ty.', ['A hacker', 'stole', "the company's data."], ['Một tin tặc', 'đã đánh cắp', 'dữ liệu của công ty.']),
    W('virus', 'vi-rút', '/ˈvaɪrəs/', '🦠', "Don't open that file. It might have a virus.", 'Đừng mở tập tin đó. Có thể nó có vi-rút.', ["Don't open that file.", 'It might have', 'a virus.'], ['Đừng mở tập tin đó.', 'Có thể nó có', 'vi-rút.']),
    W('firewall', 'tường lửa', '/ˈfaɪrwɑːl/', '🧱', 'The firewall protects our network.', 'Tường lửa bảo vệ mạng của chúng tôi.', ['The firewall', 'protects', 'our network.'], ['Tường lửa', 'bảo vệ', 'mạng của chúng tôi.']),
    W('backup', 'bản sao lưu', '/ˈbækʌp/', '💾', 'You should have a backup in case you lose your phone.', 'Bạn nên có bản sao lưu phòng khi bạn mất điện thoại.', ['You should have a backup', 'in case', 'you lose your phone.'], ['Bạn nên có bản sao lưu', 'phòng khi', 'bạn mất điện thoại.']),
    W('fingerprint', 'dấu vân tay', '/ˈfɪŋɡərprɪnt/', '👆', 'I use my fingerprint to open my phone.', 'Tôi dùng dấu vân tay để mở điện thoại.', ['I use', 'my fingerprint', 'to open my phone.'], ['Tôi dùng', 'dấu vân tay', 'để mở điện thoại.']),
    W('privacy', 'sự riêng tư', '/ˈpraɪvəsi/', '🙈', 'Close the door, please. I need some privacy.', 'Làm ơn đóng cửa lại. Tôi cần chút riêng tư.', ['Close the door, please.', 'I need', 'some privacy.'], ['Làm ơn đóng cửa lại.', 'Tôi cần', 'chút riêng tư.']),
    W('threat', 'mối đe dọa', '/θret/', '⚠️', 'Plastic is a big threat to the ocean.', 'Nhựa là mối đe dọa lớn với đại dương.', ['Plastic', 'is a big threat', 'to the ocean.'], ['Nhựa', 'là mối đe dọa lớn', 'với đại dương.']),
    W('access', 'quyền truy cập, lối vào', '/ˈækses/', '🚪', "You won't have access unless you have a password.", 'Bạn sẽ không vào được trừ khi bạn có mật khẩu.', ["You won't have access", 'unless', 'you have a password.'], ['Bạn sẽ không vào được', 'trừ khi', 'bạn có mật khẩu.']),
    W('encrypt', 'mã hóa', '/enˈkrɪpt/', '🔒', 'Your messages are encrypted, so they are safe.', 'Tin nhắn của bạn được mã hóa nên chúng an toàn.', ['Your messages', 'are encrypted,', 'so they are safe.'], ['Tin nhắn của bạn', 'được mã hóa', 'nên chúng an toàn.']),
    W('suspicious', 'đáng ngờ', '/səˈspɪʃəs/', '🤨', 'A suspicious man was standing outside the bank.', 'Một người đàn ông đáng ngờ đã đứng bên ngoài ngân hàng.', ['A suspicious man', 'was standing', 'outside the bank.'], ['Một người đàn ông đáng ngờ', 'đã đứng', 'bên ngoài ngân hàng.']),
  ], {
    extra: ['unless', 'as long as', 'in case', 'provided that', 'data', 'safe'],
    dialog: [['A', 'Can I use your computer?', 'Mình dùng máy tính của bạn được không?'], ['B', "Yes, as long as you don't open suspicious links.", 'Được, miễn là bạn không mở đường dẫn đáng ngờ.'], ['A', 'What is the password?', 'Mật khẩu là gì?'], ['B', "I won't tell you unless you buy me an ice cream!", 'Mình không nói đâu, trừ khi bạn mua kem cho mình!']],
    ask: { q: 'Do you take an umbrella when you go out?', vi: 'Khi ra ngoài bạn có mang ô không?', sample: "Yes, I always take an umbrella in case it rains. But I don't use it unless the rain is heavy." },
  });

  L(94, 'Phòng thí nghiệm', '🔬', 'g94', [
    W('laboratory', 'phòng thí nghiệm', '/ˈlæbrətɔːri/', '🥼', 'The laboratory is closed at night.', 'Phòng thí nghiệm đóng cửa vào ban đêm.', ['The laboratory', 'is closed', 'at night.'], ['Phòng thí nghiệm', 'đóng cửa', 'vào ban đêm.']),
    W('scientist', 'nhà khoa học', '/ˈsaɪəntɪst/', '👩‍🔬', 'The scientist has been studying insects for ten years.', 'Nhà khoa học đã nghiên cứu côn trùng suốt mười năm.', ['The scientist', 'has been studying', 'insects for ten years.'], ['Nhà khoa học', 'đã nghiên cứu', 'côn trùng suốt mười năm.']),
    W('experiment', 'thí nghiệm', '/ɪkˈsperəmənt/', '⚗️', 'If the experiment works, we will have a big party.', 'Nếu thí nghiệm thành công, chúng tôi sẽ mở một bữa tiệc lớn.', ['If the experiment works,', 'we will have', 'a big party.'], ['Nếu thí nghiệm thành công,', 'chúng tôi sẽ mở', 'một bữa tiệc lớn.']),
    W('microscope', 'kính hiển vi', '/ˈmaɪkrəskoʊp/', '🔬', 'Look at this insect under the microscope.', 'Hãy nhìn con côn trùng này dưới kính hiển vi.', ['Look at', 'this insect', 'under the microscope.'], ['Hãy nhìn', 'con côn trùng này', 'dưới kính hiển vi.']),
    W('telescope', 'kính thiên văn', '/ˈteləskoʊp/', '🔭', 'If I had a telescope, I would look at the moon every night.', 'Nếu có kính thiên văn, tôi sẽ ngắm trăng mỗi đêm.', ['If I had a telescope,', 'I would look at the moon', 'every night.'], ['Nếu có kính thiên văn,', 'tôi sẽ ngắm trăng', 'mỗi đêm.']),
    W('chemical', 'hóa chất', '/ˈkeməkl/', '🧪', "Don't touch those chemicals without gloves.", 'Đừng chạm vào những hóa chất đó mà không đeo găng tay.', ["Don't touch", 'those chemicals', 'without gloves.'], ['Đừng chạm vào', 'những hóa chất đó', 'mà không đeo găng tay.']),
    W('substance', 'chất, vật chất', '/ˈsʌbstəns/', '🫙', 'What is this green substance in the glass?', 'Cái gì đây, chất màu xanh trong ly này?', ['What is', 'this green substance', 'in the glass?'], ['Cái gì đây,', 'chất màu xanh', 'trong ly này?']),
    W('theory', 'lý thuyết', '/ˈθɪəri/', '💡', 'His theory is exciting, but is it true?', 'Lý thuyết của ông ấy nghe rất hay, nhưng có đúng không?', ['His theory', 'is exciting,', 'but is it true?'], ['Lý thuyết của ông ấy', 'nghe rất hay,', 'nhưng có đúng không?']),
    W('discovery', 'sự khám phá', '/dɪˈskʌvəri/', '🗺️', 'The discovery of this cave was a surprise.', 'Việc khám phá ra hang động này là một điều bất ngờ.', ['The discovery', 'of this cave', 'was a surprise.'], ['Việc khám phá ra', 'hang động này', 'là một điều bất ngờ.']),
    W('analyze', 'phân tích', '/ˈænəlaɪz/', '📊', 'They are analyzing the river water in the laboratory.', 'Họ đang phân tích nước sông trong phòng thí nghiệm.', ['They are analyzing', 'the river water', 'in the laboratory.'], ['Họ đang phân tích', 'nước sông', 'trong phòng thí nghiệm.']),
  ], {
    extra: ['would', 'were', 'again', 'insect'],
    dialog: [['A', 'If you were a scientist, what would you do?', 'Nếu là nhà khoa học, bạn sẽ làm gì?'], ['B', 'I would find a substance that cleans my bedroom.', 'Mình sẽ tìm ra một chất biết dọn phòng ngủ.'], ['A', 'We have that substance. It is called soap!', 'Có chất đó rồi. Nó tên là xà phòng!'], ['B', 'If I had time, I would use it!', 'Nếu có thời gian thì mình đã dùng nó rồi!']],
    ask: { q: 'What would you do if you had a lot of money?', vi: 'Nếu có thật nhiều tiền, bạn sẽ làm gì?', sample: "If I had a lot of money, I would buy a big home for my family. I would travel every summer, but I wouldn't stop studying." },
  });

  L(95, 'Không gian', '🚀', 'g95', [
    W('universe', 'vũ trụ', '/ˈjuːnəvɜːrs/', '🌌', 'There are so many stars in the universe!', 'Có biết bao nhiêu ngôi sao trong vũ trụ!', ['There are', 'so many stars', 'in the universe!'], ['Có', 'biết bao nhiêu ngôi sao', 'trong vũ trụ!']),
    W('galaxy', 'thiên hà', '/ˈɡæləksi/', '🌀', 'Our sun is just one star in this galaxy.', 'Mặt trời của chúng ta chỉ là một ngôi sao trong thiên hà này.', ['Our sun', 'is just one star', 'in this galaxy.'], ['Mặt trời của chúng ta', 'chỉ là một ngôi sao', 'trong thiên hà này.']),
    W('solar system', 'hệ mặt trời', '/ˈsoʊlər ˈsɪstəm/', '🪐', 'There are eight planets in the solar system.', 'Có tám hành tinh trong hệ mặt trời.', ['There are', 'eight planets', 'in the solar system.'], ['Có', 'tám hành tinh', 'trong hệ mặt trời.']),
    W('astronaut', 'phi hành gia', '/ˈæstrənɑːt/', '👨‍🚀', 'The astronauts will be sleeping at this time tomorrow.', 'Các phi hành gia sẽ đang ngủ vào giờ này ngày mai.', ['The astronauts', 'will be sleeping', 'at this time tomorrow.'], ['Các phi hành gia', 'sẽ đang ngủ', 'vào giờ này ngày mai.']),
    W('spacecraft', 'tàu vũ trụ', '/ˈspeɪskræft/', '🛸', 'The spacecraft will arrive at the moon tonight.', 'Tàu vũ trụ sẽ đến mặt trăng tối nay.', ['The spacecraft', 'will arrive', 'at the moon tonight.'], ['Tàu vũ trụ', 'sẽ đến', 'mặt trăng tối nay.']),
    W('rocket', 'tên lửa', '/ˈrɑːkət/', '🚀', 'The rocket was launched five minutes ago.', 'Tên lửa đã được phóng năm phút trước.', ['The rocket', 'was launched', 'five minutes ago.'], ['Tên lửa', 'đã được phóng', 'năm phút trước.']),
    W('orbit', 'quỹ đạo', '/ˈɔːrbət/', '🛰️', 'The satellite is in orbit above us.', 'Vệ tinh đang ở trên quỹ đạo phía trên chúng ta.', ['The satellite', 'is in orbit', 'above us.'], ['Vệ tinh', 'đang ở trên quỹ đạo', 'phía trên chúng ta.']),
    W('gravity', 'trọng lực', '/ˈɡrævəti/', '🍎', 'Without gravity, my coffee would fly!', 'Nếu không có trọng lực, cà phê của tôi sẽ bay mất!', ['Without gravity,', 'my coffee', 'would fly!'], ['Nếu không có trọng lực,', 'cà phê của tôi', 'sẽ bay mất!']),
    W('comet', 'sao chổi', '/ˈkɑːmət/', '☄️', 'We saw a comet last night.', 'Chúng tôi đã nhìn thấy một ngôi sao chổi tối qua.', ['We saw', 'a comet', 'last night.'], ['Chúng tôi đã nhìn thấy', 'một ngôi sao chổi', 'tối qua.']),
    W('crater', 'miệng núi lửa, hố va chạm', '/ˈkreɪtər/', '🌑', 'There are a lot of craters on the moon.', 'Có rất nhiều hố va chạm trên mặt trăng.', ['There are', 'a lot of craters', 'on the moon.'], ['Có', 'rất nhiều hố va chạm', 'trên mặt trăng.']),
  ], {
    extra: ['will', 'be', 'space', 'tonight', 'midnight'],
    dialog: [['A', 'At midnight I will be watching the comet. Will you come?', 'Nửa đêm nay mình sẽ ngắm sao chổi. Bạn đến nhé?'], ['B', 'At midnight I will be sleeping.', 'Nửa đêm thì mình đang ngủ rồi.'], ['A', 'But it is the last comet of the year!', 'Nhưng đây là ngôi sao chổi cuối cùng trong năm đấy!'], ['B', 'Take a photo. I will be looking at it at breakfast!', 'Chụp ảnh đi. Đến bữa sáng mình sẽ ngắm nó!']],
    ask: { q: "What will you be doing at nine o'clock tonight?", vi: 'Chín giờ tối nay bạn sẽ đang làm gì?', sample: "At nine o'clock tonight, I will be reading in bed. My sister will be doing her homework, and my father will be watching the news." },
  });

  L(96, 'Năng lượng', '⚡', 'g96', [
    W('electricity', 'điện', '/ɪlekˈtrɪsəti/', '💡', "We don't have any electricity because of the storm.", 'Chúng tôi không có điện vì cơn bão.', ["We don't have", 'any electricity', 'because of the storm.'], ['Chúng tôi', 'không có điện', 'vì cơn bão.']),
    W('solar panel', 'tấm pin mặt trời', '/ˈsoʊlər ˈpænəl/', '🔆', 'There are ten solar panels on our roof.', 'Có mười tấm pin mặt trời trên mái nhà chúng tôi.', ['There are', 'ten solar panels', 'on our roof.'], ['Có', 'mười tấm pin mặt trời', 'trên mái nhà chúng tôi.']),
    W('wind turbine', 'tua-bin gió', '/wɪnd ˈtɜːrbaɪn/', '🌬️', 'The wind turbines are taller than the trees.', 'Những tua-bin gió cao hơn những cái cây.', ['The wind turbines', 'are taller', 'than the trees.'], ['Những tua-bin gió', 'cao hơn', 'những cái cây.']),
    W('power plant', 'nhà máy điện', '/ˈpaʊər plænt/', '🏭', 'My uncle works at a power plant.', 'Chú tôi làm việc ở nhà máy điện.', ['My uncle', 'works', 'at a power plant.'], ['Chú tôi', 'làm việc', 'ở nhà máy điện.']),
    W('generator', 'máy phát điện', '/ˈdʒenəreɪtər/', '🔌', 'The hospital has a generator in case there is no electricity.', 'Bệnh viện có máy phát điện phòng khi mất điện.', ['The hospital', 'has a generator', 'in case there is no electricity.'], ['Bệnh viện', 'có máy phát điện', 'phòng khi mất điện.']),
    W('coal', 'than đá', '/koʊl/', '⛏️', 'My grandmother used to cook with coal.', 'Bà tôi từng nấu ăn bằng than.', ['My grandmother', 'used to cook', 'with coal.'], ['Bà tôi', 'từng nấu ăn', 'bằng than.']),
    W('petroleum', 'dầu mỏ', '/pəˈtroʊliəm/', '🛢️', 'This plastic is made from petroleum.', 'Loại nhựa này được làm từ dầu mỏ.', ['This plastic', 'is made', 'from petroleum.'], ['Loại nhựa này', 'được làm', 'từ dầu mỏ.']),
    W('fuel', 'nhiên liệu', '/ˈfjuːəl/', '⛽', 'This old car uses a lot of fuel.', 'Chiếc xe cũ này tốn rất nhiều nhiên liệu.', ['This old car', 'uses', 'a lot of fuel.'], ['Chiếc xe cũ này', 'tốn', 'rất nhiều nhiên liệu.']),
    W('nuclear', '(thuộc) hạt nhân', '/ˈnuːkliər/', '☢️', 'This ship uses nuclear energy.', 'Con tàu này dùng năng lượng hạt nhân.', ['This ship', 'uses', 'nuclear energy.'], ['Con tàu này', 'dùng', 'năng lượng hạt nhân.']),
    W('renewable', 'tái tạo được', '/riˈnuːəbl/', '♻️', 'Thanks to the wind, our village has renewable energy.', 'Nhờ có gió, làng chúng tôi có năng lượng tái tạo.', ['Thanks to the wind,', 'our village', 'has renewable energy.'], ['Nhờ có gió,', 'làng chúng tôi', 'có năng lượng tái tạo.']),
  ], {
    extra: ['because of', 'due to', 'thanks to', 'less'],
    dialog: [['A', 'Why are there so many candles? Is it your birthday?', 'Sao nhiều nến thế? Sinh nhật bạn à?'], ['B', 'No, we have no electricity because of the storm.', 'Không, nhà mình mất điện vì bão.'], ['A', "So you can't use your phone!", 'Vậy là bạn không dùng điện thoại được!'], ['B', 'True! Thanks to the storm, my family is talking!', 'Đúng thế! Nhờ cơn bão mà cả nhà mình đang trò chuyện với nhau!']],
    ask: { q: "What do you do when there isn't any electricity?", vi: 'Khi mất điện thì bạn làm gì?', sample: "I use candles, and I talk to my family. I can't watch videos because of that, but thanks to my funny brother, I don't get bored." },
  });

  L(97, 'Khí hậu và bảo tồn', '🌍', 'g97', [
    W('climate', 'khí hậu', '/ˈklaɪmət/', '🌡️', 'The climate in the north is colder.', 'Khí hậu ở miền bắc lạnh hơn.', ['The climate', 'in the north', 'is colder.'], ['Khí hậu', 'ở miền bắc', 'lạnh hơn.']),
    W('greenhouse', 'nhà kính', '/ˈɡriːnhaʊs/', '🍅', 'We have tomatoes all year thanks to our greenhouse.', 'Chúng tôi có cà chua quanh năm nhờ nhà kính.', ['We have tomatoes', 'all year', 'thanks to our greenhouse.'], ['Chúng tôi có cà chua', 'quanh năm', 'nhờ nhà kính.']),
    W('glacier', 'sông băng', '/ˈɡleɪʃər/', '🧊', 'The glacier is getting smaller every year.', 'Sông băng đang nhỏ dần mỗi năm.', ['The glacier', 'is getting smaller', 'every year.'], ['Sông băng', 'đang nhỏ dần', 'mỗi năm.']),
    W('emission', 'khí thải, sự phát thải', '/ɪˈmɪʃn/', '💨', 'Buses that use electricity have no emissions.', 'Xe buýt chạy điện không có khí thải.', ['Buses that use electricity', 'have', 'no emissions.'], ['Xe buýt chạy điện', 'không có', 'khí thải.']),
    W('carbon dioxide', 'khí CO2', '/ˈkɑːrbən daɪˈɑːksaɪd/', '🏭', 'Trees take carbon dioxide from the air.', 'Cây cối hút khí CO2 từ không khí.', ['Trees', 'take carbon dioxide', 'from the air.'], ['Cây cối', 'hút khí CO2', 'từ không khí.']),
    W('deforestation', 'nạn phá rừng', '/dɪˌfɔːrɪˈsteɪʃn/', '🪓', 'Deforestation is a threat to tigers.', 'Nạn phá rừng là mối đe dọa với loài hổ.', ['Deforestation', 'is a threat', 'to tigers.'], ['Nạn phá rừng', 'là mối đe dọa', 'với loài hổ.']),
    W('wildlife', 'động vật hoang dã', '/ˈwaɪldlaɪf/', '🦌', 'This park protects wildlife.', 'Công viên này bảo vệ động vật hoang dã.', ['This park', 'protects', 'wildlife.'], ['Công viên này', 'bảo vệ', 'động vật hoang dã.']),
    W('conservation', 'sự bảo tồn', '/ˌkɑːnsərˈveɪʃn/', '🌳', 'The conservation of forests is important for everyone.', 'Việc bảo tồn rừng quan trọng với tất cả mọi người.', ['The conservation', 'of forests', 'is important for everyone.'], ['Việc bảo tồn', 'rừng', 'quan trọng với tất cả mọi người.']),
    W('endangered', 'có nguy cơ tuyệt chủng', '/enˈdeɪndʒərd/', '🐼', 'This bear is an endangered animal.', 'Loài gấu này là động vật có nguy cơ tuyệt chủng.', ['This bear', 'is', 'an endangered animal.'], ['Loài gấu này', 'là', 'động vật có nguy cơ tuyệt chủng.']),
    W('extinct', 'đã tuyệt chủng', '/ɪkˈstɪŋkt/', '🦤', 'This bird has been extinct for a long time.', 'Loài chim này đã tuyệt chủng từ lâu rồi.', ['This bird', 'has been extinct', 'for a long time.'], ['Loài chim này', 'đã tuyệt chủng', 'từ lâu rồi.']),
  ], {
    extra: ['more', 'plant', 'air', 'melt'],
    dialog: [['A', 'The hotter it gets, the more ice cream I eat.', 'Trời càng nóng, mình ăn kem càng nhiều.'], ['B', 'And the more ice cream you eat, the colder you get!', 'Mà càng ăn nhiều kem thì bạn càng mát!'], ['A', 'So I am protecting the climate!', 'Vậy là mình đang bảo vệ khí hậu đấy!'], ['B', 'No, you are just protecting the ice cream shop!', 'Không, bạn chỉ đang bảo vệ tiệm kem thôi!']],
    ask: { q: 'What do you do to protect the environment?', vi: 'Bạn làm gì để bảo vệ môi trường?', sample: "I ride my bike to school, and I don't use plastic bags. The more trees we plant, the cleaner the air gets, so I plant one every year." },
  });

  L(98, 'Bên trong cơ thể', '🦴', 'g98', [
    W('brain', 'bộ não', '/breɪn/', '🧠', 'The brain works when we sleep.', 'Bộ não vẫn làm việc khi chúng ta ngủ.', ['The brain', 'works', 'when we sleep.'], ['Bộ não', 'vẫn làm việc', 'khi chúng ta ngủ.']),
    W('lung', 'phổi', '/lʌŋ/', '🫁', "Smoke isn't good for your lungs.", 'Khói không tốt cho phổi của bạn.', ['Smoke', "isn't good", 'for your lungs.'], ['Khói', 'không tốt', 'cho phổi của bạn.']),
    W('liver', 'gan', '/ˈlɪvər/', '🍻', 'Too much beer is a threat to your liver.', 'Uống quá nhiều bia là mối đe dọa cho gan của bạn.', ['Too much beer', 'is a threat', 'to your liver.'], ['Uống quá nhiều bia', 'là mối đe dọa', 'cho gan của bạn.']),
    W('kidney', 'thận', '/ˈkɪdni/', '🫘', 'We have two kidneys, but we can survive with one.', 'Chúng ta có hai quả thận, nhưng vẫn sống được với một quả.', ['We have two kidneys,', 'but we can survive', 'with one.'], ['Chúng ta có hai quả thận,', 'nhưng vẫn sống được', 'với một quả.']),
    W('bone', 'xương', '/boʊn/', '🦴', 'Lucky is looking for his bone in the garden.', 'Lucky đang tìm khúc xương của nó trong vườn.', ['Lucky', 'is looking for', 'his bone in the garden.'], ['Lucky', 'đang tìm', 'khúc xương của nó trong vườn.']),
    W('spine', 'cột sống', '/spaɪn/', '🧍', 'Sit straight! It is better for your spine.', 'Ngồi thẳng lên! Như thế tốt hơn cho cột sống của bạn.', ['Sit straight!', 'It is better', 'for your spine.'], ['Ngồi thẳng lên!', 'Như thế tốt hơn', 'cho cột sống của bạn.']),
    W('skull', 'hộp sọ', '/skʌl/', '💀', 'A helmet protects your skull.', 'Mũ bảo hiểm bảo vệ hộp sọ của bạn.', ['A helmet', 'protects', 'your skull.'], ['Mũ bảo hiểm', 'bảo vệ', 'hộp sọ của bạn.']),
    W('skeleton', 'bộ xương', '/ˈskelətn/', '🩻', 'There is a plastic skeleton in our biology classroom.', 'Có một bộ xương nhựa trong lớp sinh học của chúng tôi.', ['There is', 'a plastic skeleton', 'in our biology classroom.'], ['Có', 'một bộ xương nhựa', 'trong lớp sinh học của chúng tôi.']),
    W('vein', 'tĩnh mạch', '/veɪn/', '🩸', "The nurse couldn't find my vein.", 'Cô y tá không tìm thấy tĩnh mạch của tôi.', ['The nurse', "couldn't find", 'my vein.'], ['Cô y tá', 'không tìm thấy', 'tĩnh mạch của tôi.']),
    W('nerve', 'dây thần kinh', '/nɜːrv/', '⚡', 'The dentist touched a nerve, and I shouted.', 'Nha sĩ chạm vào dây thần kinh và tôi hét lên.', ['The dentist', 'touched a nerve,', 'and I shouted.'], ['Nha sĩ', 'chạm vào dây thần kinh', 'và tôi hét lên.']),
  ], {
    extra: ['another', 'other', 'others', 'weak'],
    dialog: [['A', 'I have two dogs. One is very smart.', 'Nhà mình có hai con chó. Một con rất thông minh.'], ['B', 'And the other?', 'Thế còn con kia?'], ['A', 'The other ran into the biology classroom and ate a bone!', 'Con kia chạy vào lớp sinh học và ăn mất một khúc xương!'], ['B', 'So our skeleton needs another leg!', 'Vậy bộ xương của lớp cần một cái chân khác rồi!']],
    ask: { q: 'Do you have any brothers or sisters?', vi: 'Bạn có anh chị em không?', sample: 'Yes, I have two brothers. One is a doctor, and the other is a student. I would like another brother, but my mother says no!' },
  });

  L(99, 'Y tế', '💉', 'g99', [
    W('disease', 'bệnh', '/dɪˈziːz/', '🤒', 'Doctors have found a medicine for this disease.', 'Các bác sĩ đã tìm ra thuốc chữa bệnh này.', ['Doctors', 'have found a medicine', 'for this disease.'], ['Các bác sĩ', 'đã tìm ra thuốc', 'chữa bệnh này.']),
    W('symptom', 'triệu chứng', '/ˈsɪmptəm/', '🤧', 'Fever is the first symptom of this disease.', 'Sốt là triệu chứng đầu tiên của bệnh này.', ['Fever', 'is the first symptom', 'of this disease.'], ['Sốt', 'là triệu chứng đầu tiên', 'của bệnh này.']),
    W('infection', 'sự nhiễm trùng', '/ɪnˈfekʃn/', '🦠', 'Wash the wound, or you will get an infection.', 'Hãy rửa vết thương, nếu không bạn sẽ bị nhiễm trùng.', ['Wash the wound,', 'or you will get', 'an infection.'], ['Hãy rửa vết thương,', 'nếu không bạn sẽ bị', 'nhiễm trùng.']),
    W('allergy', 'dị ứng', '/ˈælərdʒi/', '🥜', "He can't eat eggs because of his allergy.", 'Cậu ấy không ăn được trứng vì bị dị ứng.', ["He can't eat eggs", 'because of', 'his allergy.'], ['Cậu ấy không ăn được trứng', 'vì', 'bị dị ứng.']),
    W('epidemic', 'dịch bệnh', '/ˌepəˈdemɪk/', '😷', 'The school was closed during the epidemic.', 'Trường học đã đóng cửa trong suốt đợt dịch bệnh.', ['The school was closed', 'during', 'the epidemic.'], ['Trường học đã đóng cửa', 'trong suốt', 'đợt dịch bệnh.']),
    W('vaccine', 'vắc-xin', '/vækˈsiːn/', '💉', 'My little sister has already received the vaccine.', 'Em gái tôi đã được tiêm vắc-xin rồi.', ['My little sister', 'has already received', 'the vaccine.'], ['Em gái tôi', 'đã được tiêm', 'vắc-xin rồi.']),
    W('treatment', 'sự điều trị; cách đối xử', '/ˈtriːtmənt/', '🏥', 'The treatment takes three months.', 'Việc điều trị mất ba tháng.', ['The treatment', 'takes', 'three months.'], ['Việc điều trị', 'mất', 'ba tháng.']),
    W('therapy', 'liệu pháp', '/ˈθerəpi/', '🛋️', 'Music therapy helps my grandmother sleep better.', 'Liệu pháp âm nhạc giúp bà tôi ngủ ngon hơn.', ['Music therapy', 'helps my grandmother', 'sleep better.'], ['Liệu pháp âm nhạc', 'giúp bà tôi', 'ngủ ngon hơn.']),
    W('diagnose', 'chẩn đoán', '/daɪəɡˈnoʊs/', '🩺', 'The doctor diagnosed the disease in five minutes.', 'Bác sĩ đã chẩn đoán ra bệnh trong năm phút.', ['The doctor', 'diagnosed the disease', 'in five minutes.'], ['Bác sĩ', 'đã chẩn đoán ra bệnh', 'trong năm phút.']),
    W('recover', 'hồi phục', '/rɪˈkʌvər/', '💪', 'After the operation, he recovered very quickly.', 'Sau ca mổ, anh ấy hồi phục rất nhanh.', ['After the operation,', 'he recovered', 'very quickly.'], ['Sau ca mổ,', 'anh ấy hồi phục', 'rất nhanh.']),
  ], {
    extra: ['had', 'already', 'by the time', 'spread', 'visit'],
    dialog: [['A', "Why didn't you come to school yesterday?", 'Hôm qua sao bạn không đi học?'], ['B', 'I had a fever and a headache. I was very sick.', 'Mình bị sốt và đau đầu. Mình ốm nặng lắm.'], ['A', 'But I saw you at the park!', 'Nhưng mình thấy bạn ở công viên mà!'], ['B', 'By the time you saw me, the math test had finished, and I had recovered!', 'Lúc bạn nhìn thấy mình thì giờ kiểm tra toán đã xong, và mình cũng khỏi bệnh rồi!']],
    ask: { q: 'What had you done before you went to bed last night?', vi: 'Tối qua trước khi đi ngủ bạn đã làm những gì?', sample: 'Before I went to bed, I had finished my homework and washed the plates. I had already put my books in my backpack too.' },
  });

  L(100, 'Dinh dưỡng', '🥗', 'g100', [
    W('nutrition', 'dinh dưỡng', '/nuːˈtrɪʃn/', '🥗', 'We learn nutrition at school every Friday.', 'Chúng tôi học về dinh dưỡng ở trường vào mỗi thứ Sáu.', ['We learn nutrition', 'at school', 'every Friday.'], ['Chúng tôi học về dinh dưỡng', 'ở trường', 'vào mỗi thứ Sáu.']),
    W('protein', 'chất đạm', '/ˈproʊtiːn/', '🥚', 'Most beans have a lot of protein.', 'Hầu hết các loại đậu có nhiều chất đạm.', ['Most beans', 'have', 'a lot of protein.'], ['Hầu hết các loại đậu', 'có', 'nhiều chất đạm.']),
    W('vitamin', 'vitamin', '/ˈvaɪtəmən/', '🍊', 'This fruit is full of vitamins.', 'Loại quả này chứa đầy vitamin.', ['This fruit', 'is full of', 'vitamins.'], ['Loại quả này', 'chứa đầy', 'vitamin.']),
    W('calorie', 'ca-lo', '/ˈkæləri/', '🔥', 'There are too many calories in this cake.', 'Có quá nhiều ca-lo trong cái bánh này.', ['There are', 'too many calories', 'in this cake.'], ['Có', 'quá nhiều ca-lo', 'trong cái bánh này.']),
    W('fiber', 'chất xơ; sợi', '/ˈfaɪbər/', '🌾', 'You need more fiber in your diet.', 'Bạn cần nhiều chất xơ hơn trong chế độ ăn.', ['You need', 'more fiber', 'in your diet.'], ['Bạn cần', 'nhiều chất xơ hơn', 'trong chế độ ăn.']),
    W('appetite', 'sự thèm ăn', '/ˈæpətaɪt/', '😋', 'I have no appetite when I am sick.', 'Tôi không thèm ăn khi bị ốm.', ['I have', 'no appetite', 'when I am sick.'], ['Tôi', 'không thèm ăn', 'khi bị ốm.']),
    W('obesity', 'bệnh béo phì', '/oʊˈbiːsəti/', '⚖️', 'Obesity is a threat to your heart.', 'Bệnh béo phì là mối đe dọa cho tim của bạn.', ['Obesity', 'is a threat', 'to your heart.'], ['Bệnh béo phì', 'là mối đe dọa', 'cho tim của bạn.']),
    W('vegetarian', 'người ăn chay', '/ˌvedʒəˈteriːən/', '🥦', 'All of my cousins are vegetarians.', 'Tất cả anh em họ của tôi đều là người ăn chay.', ['All of my cousins', 'are', 'vegetarians.'], ['Tất cả anh em họ của tôi', 'đều là', 'người ăn chay.']),
    W('digest', 'tiêu hóa', '/daɪˈdʒest/', '🥩', 'The stomach needs a lot of time to digest meat.', 'Dạ dày cần nhiều thời gian để tiêu hóa thịt.', ['The stomach', 'needs a lot of time', 'to digest meat.'], ['Dạ dày', 'cần nhiều thời gian', 'để tiêu hóa thịt.']),
    W('organic', 'hữu cơ', '/ɔːrˈɡænɪk/', '🥕', 'None of these vegetables are organic.', 'Không loại rau nào ở đây là rau hữu cơ.', ['None of these vegetables', 'are', 'organic.'], ['Không loại rau nào ở đây', 'là', 'rau hữu cơ.']),
  ], {
    extra: ['all', 'most', 'none', 'each', 'every', 'need', 'enough'],
    dialog: [['A', 'Most of my friends are vegetarians now.', 'Hầu hết bạn bè mình giờ đều ăn chay.'], ['B', 'And you?', 'Còn bạn thì sao?'], ['A', 'I eat a lot of vegetables too. I had carrot cake for lunch!', 'Mình cũng ăn nhiều rau lắm. Trưa nay mình ăn bánh cà rốt đấy!'], ['B', "Carrot cake isn't a vegetable!", 'Bánh cà rốt đâu phải là rau!']],
    ask: { q: 'What do you eat to be healthy?', vi: 'Bạn ăn gì để khỏe mạnh?', sample: 'I eat a lot of vegetables because most of them are full of vitamins. I need enough protein too, so I eat eggs or fish every day.' },
  });

  L(101, 'Tâm lý', '🧘', 'g101', [
    W('emotion', 'cảm xúc', '/ɪˈmoʊʃn/', '🎭', 'It is hard to understand her emotions.', 'Thật khó để hiểu được cảm xúc của cô ấy.', ['It is hard', 'to understand', 'her emotions.'], ['Thật khó', 'để hiểu được', 'cảm xúc của cô ấy.']),
    W('personality', 'tính cách', '/ˌpɜːrsəˈnælɪti/', '😎', 'My two dogs have different personalities.', 'Hai con chó của tôi có tính cách khác nhau.', ['My two dogs', 'have', 'different personalities.'], ['Hai con chó của tôi', 'có', 'tính cách khác nhau.']),
    W('habit', 'thói quen', '/ˈhæbət/', '🪥', 'Reading before bed is a good habit.', 'Đọc sách trước khi ngủ là một thói quen tốt.', ['Reading before bed', 'is', 'a good habit.'], ['Đọc sách trước khi ngủ', 'là', 'một thói quen tốt.']),
    W('memory', 'trí nhớ, ký ức', '/ˈmeməri/', '🐘', 'My grandmother has a good memory for names.', 'Bà tôi có trí nhớ rất tốt về tên người.', ['My grandmother', 'has a good memory', 'for names.'], ['Bà tôi', 'có trí nhớ rất tốt', 'về tên người.']),
    W('stress', 'sự căng thẳng', '/stres/', '😫', 'Yoga helps me with my stress.', 'Yoga giúp tôi giảm căng thẳng.', ['Yoga', 'helps me', 'with my stress.'], ['Yoga', 'giúp tôi', 'giảm căng thẳng.']),
    W('anxiety', 'sự lo âu', '/æŋˈzaɪəti/', '😰', 'Before the exam, her anxiety got worse.', 'Trước kỳ thi, nỗi lo âu của cô ấy càng nặng hơn.', ['Before the exam,', 'her anxiety', 'got worse.'], ['Trước kỳ thi,', 'nỗi lo âu của cô ấy', 'càng nặng hơn.']),
    W('depression', 'sự trầm cảm; suy thoái', '/dɪˈpreʃn/', '🌧️', 'The doctor helped him overcome depression.', 'Bác sĩ đã giúp anh ấy vượt qua chứng trầm cảm.', ['The doctor', 'helped him', 'overcome depression.'], ['Bác sĩ', 'đã giúp anh ấy', 'vượt qua chứng trầm cảm.']),
    W('confidence', 'sự tự tin', '/ˈkɑːnfədəns/', '💪', 'Every small success gives me more confidence.', 'Mỗi thành công nhỏ đều cho tôi thêm tự tin.', ['Every small success', 'gives me', 'more confidence.'], ['Mỗi thành công nhỏ', 'đều cho tôi', 'thêm tự tin.']),
    W('motivation', 'động lực', '/ˌmoʊtəˈveɪʃn/', '🔥', 'A new goal gave the team more motivation.', 'Một mục tiêu mới đã cho cả đội thêm động lực.', ['A new goal', 'gave the team', 'more motivation.'], ['Một mục tiêu mới', 'đã cho cả đội', 'thêm động lực.']),
    W('overcome', 'vượt qua', '/ˈoʊvərkʌm/', '🧗', 'She overcame her anxiety and climbed the tower.', 'Cô ấy đã vượt qua nỗi lo âu và leo lên tòa tháp.', ['She overcame', 'her anxiety', 'and climbed the tower.'], ['Cô ấy đã vượt qua', 'nỗi lo âu', 'và leo lên tòa tháp.']),
  ], {
    extra: ['used to', 'getting', 'life', 'under'],
    dialog: [['A', 'How is your new life in the city?', 'Cuộc sống mới ở thành phố thế nào?'], ['B', 'It is very busy, but I am getting used to it.', 'Bận rộn lắm, nhưng mình đang quen dần.'], ['A', 'Are you used to the traffic at night?', 'Bạn quen với tiếng xe ban đêm chưa?'], ['B', "Yes! Now I can't sleep without it!", 'Rồi! Giờ không có nó là mình không ngủ được!']],
    ask: { q: 'What are you used to doing every morning?', vi: 'Buổi sáng bạn quen làm gì?', sample: 'I am used to getting up at six and jogging in the park. I am not used to eating a big breakfast, so I just drink some milk.' },
  });

  L(102, 'Giáo dục', '🏫', 'g102', [
    W('kindergarten', 'trường mẫu giáo', '/ˈkɪndərɡɑːrtn/', '🧸', 'My little sister goes to kindergarten by bus.', 'Em gái tôi đi học mẫu giáo bằng xe buýt.', ['My little sister', 'goes to kindergarten', 'by bus.'], ['Em gái tôi', 'đi học mẫu giáo', 'bằng xe buýt.']),
    W('principal', 'hiệu trưởng', '/ˈprɪnsəpl/', '👔', 'The principal let us leave early.', 'Hiệu trưởng cho chúng tôi về sớm.', ['The principal', 'let us', 'leave early.'], ['Hiệu trưởng', 'cho chúng tôi', 'về sớm.']),
    W('tutor', 'gia sư', '/ˈtuːtər/', '👩‍🏫', 'My tutor helps me understand physics.', 'Gia sư giúp tôi hiểu môn vật lý.', ['My tutor', 'helps me', 'understand physics.'], ['Gia sư', 'giúp tôi', 'hiểu môn vật lý.']),
    W('curriculum', 'chương trình học', '/kəˈrɪkjələm/', '📚', 'Art and music are in the curriculum.', 'Mỹ thuật và âm nhạc nằm trong chương trình học.', ['Art and music', 'are', 'in the curriculum.'], ['Mỹ thuật và âm nhạc', 'nằm', 'trong chương trình học.']),
    W('tuition', 'học phí', '/tjuːˈɪʃn/', '💵', 'His uncle helps him pay the tuition.', 'Chú cậu ấy giúp cậu ấy trả học phí.', ['His uncle', 'helps him', 'pay the tuition.'], ['Chú cậu ấy', 'giúp cậu ấy', 'trả học phí.']),
    W('diploma', 'bằng tốt nghiệp', '/dɪˈploʊmɑː/', '📜', 'She put her diploma on the wall.', 'Cô ấy treo tấm bằng tốt nghiệp lên tường.', ['She put', 'her diploma', 'on the wall.'], ['Cô ấy treo', 'tấm bằng tốt nghiệp', 'lên tường.']),
    W('literacy', 'khả năng đọc viết', '/ˈlɪtərəsi/', '🔤', 'Literacy helps people find better jobs.', 'Biết đọc biết viết giúp mọi người tìm được việc tốt hơn.', ['Literacy', 'helps people', 'find better jobs.'], ['Biết đọc biết viết', 'giúp mọi người', 'tìm được việc tốt hơn.']),
    W('discipline', 'kỷ luật; ngành học', '/ˈdɪsəplən/', '🥋', 'Sports teach children discipline.', 'Thể thao dạy trẻ em tính kỷ luật.', ['Sports', 'teach children', 'discipline.'], ['Thể thao', 'dạy trẻ em', 'tính kỷ luật.']),
    W('research', 'sự nghiên cứu', '/ˈriːsɜːrtʃ/', '🔍', 'The professor is doing research on volcanoes.', 'Vị giáo sư đang nghiên cứu về núi lửa.', ['The professor', 'is doing research', 'on volcanoes.'], ['Vị giáo sư', 'đang nghiên cứu', 'về núi lửa.']),
    W('academic', '(thuộc) học thuật', '/ˌækəˈdemɪk/', '🎓', 'This book is too academic for children.', 'Quyển sách này mang tính học thuật quá đối với trẻ em.', ['This book', 'is too academic', 'for children.'], ['Quyển sách này', 'mang tính học thuật quá', 'đối với trẻ em.']),
  ], {
    extra: ['make', 'made', 'let', 'have', 'help', 'get', 'find', 'again'],
    dialog: [['A', 'My mother makes me study every evening.', 'Tối nào mẹ cũng bắt mình học.'], ['B', 'Does she let you watch movies?', 'Mẹ có cho bạn xem phim không?'], ['A', 'Yes, but just academic movies!', 'Có, nhưng chỉ phim học thuật thôi!'], ['B', 'My tutor is better. Her lectures make me sleep!', 'Gia sư của mình còn hay hơn. Bài giảng của cô ấy làm mình ngủ luôn!']],
    ask: { q: 'What makes you laugh?', vi: 'Điều gì làm bạn cười?', sample: "My little brother makes me laugh because he dances in his pajamas. My father doesn't let him dance on the table." },
  });

  L(103, 'Mỹ thuật', '🎨', 'g103', [
    W('gallery', 'phòng trưng bày', '/ˈɡæləri/', '🖼️', 'The gallery is open on both Saturday and Sunday.', 'Phòng trưng bày mở cửa cả thứ Bảy lẫn Chủ nhật.', ['The gallery', 'is open', 'on both Saturday and Sunday.'], ['Phòng trưng bày', 'mở cửa', 'cả thứ Bảy lẫn Chủ nhật.']),
    W('exhibition', 'cuộc triển lãm', '/ˌeksəˈbɪʃn/', '🎟️', 'We bought three tickets to the exhibition.', 'Chúng tôi đã mua ba vé vào xem triển lãm.', ['We bought', 'three tickets', 'to the exhibition.'], ['Chúng tôi đã mua', 'ba vé', 'vào xem triển lãm.']),
    W('sculpture', 'tác phẩm điêu khắc', '/ˈskʌlptʃər/', '🗿', 'This sculpture is made of ice.', 'Tác phẩm điêu khắc này được làm bằng băng.', ['This sculpture', 'is made', 'of ice.'], ['Tác phẩm điêu khắc này', 'được làm', 'bằng băng.']),
    W('statue', 'bức tượng', '/ˈstætʃuː/', '🗽', "A bird is sitting on the statue's head.", 'Một con chim đang đậu trên đầu bức tượng.', ['A bird', 'is sitting', "on the statue's head."], ['Một con chim', 'đang đậu', 'trên đầu bức tượng.']),
    W('portrait', 'tranh chân dung', '/ˈpɔːrtrət/', '👩‍🎨', 'This portrait looks like my grandfather.', 'Bức chân dung này trông giống ông tôi.', ['This portrait', 'looks like', 'my grandfather.'], ['Bức chân dung này', 'trông giống', 'ông tôi.']),
    W('masterpiece', 'kiệt tác', '/ˈmæstərpiːs/', '🏆', 'The artist finished this masterpiece in nine years.', 'Họa sĩ đã hoàn thành kiệt tác này trong chín năm.', ['The artist', 'finished this masterpiece', 'in nine years.'], ['Họa sĩ', 'đã hoàn thành kiệt tác này', 'trong chín năm.']),
    W('canvas', 'vải vẽ', '/ˈkænvəs/', '🎨', 'She put the white canvas next to the window.', 'Cô ấy đặt tấm vải vẽ trắng cạnh cửa sổ.', ['She put', 'the white canvas', 'next to the window.'], ['Cô ấy đặt', 'tấm vải vẽ trắng', 'cạnh cửa sổ.']),
    W('pottery', 'đồ gốm', '/ˈpɑːtəri/', '🏺', 'My aunt sells pottery at the market.', 'Dì tôi bán đồ gốm ở chợ.', ['My aunt', 'sells pottery', 'at the market.'], ['Dì tôi', 'bán đồ gốm', 'ở chợ.']),
    W('architect', 'kiến trúc sư', '/ˈɑːrkətekt/', '📐', 'The architect is both smart and generous.', 'Kiến trúc sư này vừa thông minh vừa hào phóng.', ['The architect', 'is both smart', 'and generous.'], ['Kiến trúc sư này', 'vừa thông minh', 'vừa hào phóng.']),
    W('design', 'thiết kế', '/dɪˈzaɪn/', '✏️', 'She designs both clothes and shoes.', 'Cô ấy thiết kế cả quần áo lẫn giày.', ['She designs', 'both clothes', 'and shoes.'], ['Cô ấy thiết kế', 'cả quần áo', 'lẫn giày.']),
  ], {
    extra: ['both', 'either', 'neither', 'nor', 'not only', 'but also', 'famous'],
    dialog: [['A', 'Is this a chair or a sculpture?', 'Đây là cái ghế hay tác phẩm điêu khắc?'], ['B', 'It is both a chair and a sculpture.', 'Nó vừa là ghế vừa là tác phẩm điêu khắc.'], ['A', 'So can I sit on it?', 'Vậy mình ngồi lên được không?'], ['B', 'Yes, but you must either buy it or run very fast!', 'Được, nhưng bạn phải hoặc mua nó, hoặc chạy thật nhanh!']],
    ask: { q: 'Would you like to go to a gallery or a museum?', vi: 'Bạn muốn đi phòng trưng bày hay bảo tàng?', sample: 'I like both galleries and museums. Neither my brother nor my sister likes art, so I always go with my mother.' },
  });

  L(104, 'Sân khấu âm nhạc', '🎼', 'g104', [
    W('orchestra', 'dàn nhạc', '/ˈɔːrkəstrə/', '🎻', "The orchestra stopped playing at ten o'clock.", 'Dàn nhạc ngừng chơi lúc mười giờ.', ['The orchestra', 'stopped playing', "at ten o'clock."], ['Dàn nhạc', 'ngừng chơi', 'lúc mười giờ.']),
    W('conductor', 'nhạc trưởng', '/kənˈdʌktər/', '🎼', 'The conductor forgot to bring his glasses.', 'Nhạc trưởng quên mang theo kính của mình.', ['The conductor', 'forgot to bring', 'his glasses.'], ['Nhạc trưởng', 'quên mang theo', 'kính của mình.']),
    W('choir', 'dàn hợp xướng', '/ˈkwaɪər/', '🎶', 'There are nine girls in our choir.', 'Có chín bạn nữ trong dàn hợp xướng của chúng tôi.', ['There are', 'nine girls', 'in our choir.'], ['Có', 'chín bạn nữ', 'trong dàn hợp xướng của chúng tôi.']),
    W('stage', 'sân khấu; giai đoạn', '/steɪdʒ/', '🎭', 'A cat walked across the stage during the concert.', 'Một con mèo đi ngang qua sân khấu giữa buổi hòa nhạc.', ['A cat', 'walked across the stage', 'during the concert.'], ['Một con mèo', 'đi ngang qua sân khấu', 'giữa buổi hòa nhạc.']),
    W('microphone', 'micrô', '/ˈmaɪkrəfoʊn/', '🎤', "Don't shout into the microphone.", 'Đừng hét vào micrô.', ["Don't shout", 'into', 'the microphone.'], ['Đừng hét', 'vào', 'micrô.']),
    W('applause', 'tiếng vỗ tay', '/əˈplɔːz/', '👏', "The applause didn't stop for five minutes.", 'Tiếng vỗ tay không ngớt suốt năm phút.', ['The applause', "didn't stop", 'for five minutes.'], ['Tiếng vỗ tay', 'không ngớt', 'suốt năm phút.']),
    W('rehearsal', 'buổi diễn tập', '/rɪˈhɜːrsl/', '🎬', 'Remember to arrive early for the rehearsal.', 'Hãy nhớ đến sớm để diễn tập.', ['Remember', 'to arrive early', 'for the rehearsal.'], ['Hãy nhớ', 'đến sớm', 'để diễn tập.']),
    W('lyrics', 'lời bài hát', '/ˈlɪrɪks/', '📝', 'I always forget the lyrics of this song.', 'Tôi lúc nào cũng quên lời của bài hát này.', ['I always', 'forget the lyrics', 'of this song.'], ['Tôi lúc nào cũng', 'quên lời', 'của bài hát này.']),
    W('melody', 'giai điệu', '/ˈmelədi/', '🎵', 'This melody is short but beautiful.', 'Giai điệu này ngắn nhưng rất hay.', ['This melody', 'is short', 'but beautiful.'], ['Giai điệu này', 'ngắn', 'nhưng rất hay.']),
    W('rhythm', 'nhịp điệu', '/ˈrɪðəm/', '🥁', 'Everyone danced to the rhythm of the drum.', 'Mọi người nhảy múa theo nhịp trống.', ['Everyone', 'danced', 'to the rhythm of the drum.'], ['Mọi người', 'nhảy múa', 'theo nhịp trống.']),
  ], {
    extra: ['stop', 'remember', 'forget', 'bring', 'start'],
    dialog: [['A', 'Did you remember to bring the microphone?', 'Bạn có nhớ mang micrô không?'], ['B', 'Yes, I remember putting it in my bag.', 'Có, mình nhớ là đã cho nó vào túi rồi.'], ['A', 'Good! And where is your bag?', 'Tốt! Thế túi của bạn đâu?'], ['B', 'I forgot to bring my bag!', 'Mình quên mang túi rồi!']],
    ask: { q: 'What do you always remember to do before bed?', vi: 'Trước khi đi ngủ bạn luôn nhớ làm gì?', sample: 'I always remember to put my books in my backpack, but I sometimes forget to turn off the lamp. I stopped drinking coffee at night last year.' },
  });

  L(105, 'Lịch sử', '🏰', 'g105', [
    W('king', 'vua', '/kɪŋ/', '🤴', 'The king sitting on the white horse is very young.', 'Vị vua ngồi trên con ngựa trắng còn rất trẻ.', ['The king', 'sitting on the white horse', 'is very young.'], ['Vị vua', 'ngồi trên con ngựa trắng', 'còn rất trẻ.']),
    W('queen', 'nữ hoàng', '/kwiːn/', '👸', 'The queen invited everyone to the party.', 'Nữ hoàng đã mời mọi người đến dự tiệc.', ['The queen', 'invited everyone', 'to the party.'], ['Nữ hoàng', 'đã mời mọi người', 'đến dự tiệc.']),
    W('castle', 'lâu đài', '/ˈkæsl/', '🏰', 'The castle built on the hill is still beautiful.', 'Tòa lâu đài xây trên đồi vẫn còn rất đẹp.', ['The castle', 'built on the hill', 'is still beautiful.'], ['Tòa lâu đài', 'xây trên đồi', 'vẫn còn rất đẹp.']),
    W('empire', 'đế chế', '/ˈempaɪər/', '🗺️', 'The empire survived for many generations.', 'Đế chế này tồn tại qua nhiều thế hệ.', ['The empire', 'survived', 'for many generations.'], ['Đế chế này', 'tồn tại', 'qua nhiều thế hệ.']),
    W('civilization', 'nền văn minh', '/ˌsɪvəlɪˈzeɪʃn/', '🏛️', 'This river was important for the ancient civilization.', 'Con sông này từng rất quan trọng với nền văn minh cổ đại.', ['This river', 'was important', 'for the ancient civilization.'], ['Con sông này', 'từng rất quan trọng', 'với nền văn minh cổ đại.']),
    W('revolution', 'cuộc cách mạng', '/ˌrevəˈluːʃn/', '✊', 'The king lost his castle during the revolution.', 'Nhà vua mất lâu đài trong cuộc cách mạng.', ['The king', 'lost his castle', 'during the revolution.'], ['Nhà vua', 'mất lâu đài', 'trong cuộc cách mạng.']),
    W('monument', 'đài tưởng niệm', '/ˈmɑːnjuːmənt/', '🗼', 'The monument in the park was built last year.', 'Đài tưởng niệm trong công viên được xây năm ngoái.', ['The monument', 'in the park', 'was built last year.'], ['Đài tưởng niệm', 'trong công viên', 'được xây năm ngoái.']),
    W('tomb', 'lăng mộ', '/tuːm/', '⚰️', 'They found two rings in the tomb.', 'Họ đã tìm thấy hai chiếc nhẫn trong lăng mộ.', ['They found', 'two rings', 'in the tomb.'], ['Họ đã tìm thấy', 'hai chiếc nhẫn', 'trong lăng mộ.']),
    W('treasure', 'kho báu', '/ˈtreʒər/', '💰', "Everyone is looking for the king's treasure.", 'Mọi người đang tìm kho báu của nhà vua.', ['Everyone', 'is looking for', "the king's treasure."], ['Mọi người', 'đang tìm', 'kho báu của nhà vua.']),
    W('ancient', 'cổ đại', '/ˈeɪntʃənt/', '🏺', 'This ancient bridge is still used every day.', 'Cây cầu cổ này vẫn được dùng mỗi ngày.', ['This ancient bridge', 'is still used', 'every day.'], ['Cây cầu cổ này', 'vẫn được dùng', 'mỗi ngày.']),
  ], {
    extra: ['built', 'found', 'still'],
    dialog: [['A', 'This is the castle built by the king for his wife.', 'Đây là tòa lâu đài nhà vua xây cho vợ mình.'], ['B', 'And who is the man sitting on the wall?', 'Thế người đàn ông ngồi trên tường là ai?'], ['A', 'That is a tourist lost in the castle since yesterday.', 'Đó là một du khách bị lạc trong lâu đài từ hôm qua.'], ['B', "So he doesn't need history. He needs breakfast!", 'Vậy thì chú ấy không cần nghe lịch sử. Chú ấy cần bữa sáng!']],
    ask: { q: 'What is the most beautiful old building in your city?', vi: 'Công trình cổ đẹp nhất ở thành phố của bạn là gì?', sample: 'The most beautiful building is the old church standing next to the river. The bridge built by the king is beautiful too, and people still use it.' },
  });

  L(106, 'Nhà nước', '🗳️', 'g106', [
    W('government', 'chính phủ', '/ˈɡʌvərmənt/', '🏛️', 'The government is going to build two hospitals.', 'Chính phủ sắp xây hai bệnh viện.', ['The government', 'is going to build', 'two hospitals.'], ['Chính phủ', 'sắp xây', 'hai bệnh viện.']),
    W('president', 'tổng thống; chủ tịch', '/ˈprezɪdənt/', '🎙️', 'The president will visit our school on Monday.', 'Tổng thống sẽ đến thăm trường chúng tôi vào thứ Hai.', ['The president', 'will visit our school', 'on Monday.'], ['Tổng thống', 'sẽ đến thăm trường chúng tôi', 'vào thứ Hai.']),
    W('minister', 'bộ trưởng', '/ˈmɪnəstər/', '💼', 'The minister answered every question politely.', 'Bộ trưởng đã trả lời mọi câu hỏi một cách lịch sự.', ['The minister', 'answered every question', 'politely.'], ['Bộ trưởng', 'đã trả lời mọi câu hỏi', 'một cách lịch sự.']),
    W('parliament', 'quốc hội, nghị viện', '/ˈpɑːrləmənt/', '📜', 'The parliament approved the new law.', 'Quốc hội đã thông qua luật mới.', ['The parliament', 'approved', 'the new law.'], ['Quốc hội', 'đã thông qua', 'luật mới.']),
    W('election', 'cuộc bầu cử', '/ɪˈlekʃn/', '🗳️', 'The election will be on Sunday.', 'Cuộc bầu cử sẽ diễn ra vào Chủ nhật.', ['The election', 'will be', 'on Sunday.'], ['Cuộc bầu cử', 'sẽ diễn ra', 'vào Chủ nhật.']),
    W('citizen', 'công dân', '/ˈsɪtəzn/', '🧑‍🤝‍🧑', 'Every citizen has to follow the law.', 'Mọi công dân đều phải tuân theo luật pháp.', ['Every citizen', 'has to follow', 'the law.'], ['Mọi công dân', 'đều phải tuân theo', 'luật pháp.']),
    W('policy', 'chính sách', '/ˈpɑːləsi/', '📋', 'The new policy helps young farmers.', 'Chính sách mới giúp đỡ những nông dân trẻ.', ['The new policy', 'helps', 'young farmers.'], ['Chính sách mới', 'giúp đỡ', 'những nông dân trẻ.']),
    W('democracy', 'nền dân chủ', '/dɪˈmɑːkrəsi/', '🕊️', 'In a democracy, every vote is important.', 'Trong một nền dân chủ, mỗi lá phiếu đều quan trọng.', ['In a democracy,', 'every vote', 'is important.'], ['Trong một nền dân chủ,', 'mỗi lá phiếu', 'đều quan trọng.']),
    W('flag', 'lá cờ', '/flæɡ/', '🚩', 'There is a red flag on the roof.', 'Có một lá cờ đỏ trên mái nhà.', ['There is', 'a red flag', 'on the roof.'], ['Có', 'một lá cờ đỏ', 'trên mái nhà.']),
    W('vote', 'bỏ phiếu', '/voʊt/', '✋', 'Everyone in the team voted for Lan.', 'Mọi người trong đội đều bầu cho Lan.', ['Everyone', 'in the team', 'voted for Lan.'], ['Mọi người', 'trong đội', 'đều bầu cho Lan.']),
  ], {
    extra: ['however', 'therefore', 'moreover', 'in addition', 'otherwise', 'unpopular', 'register'],
    dialog: [['A', 'Vote for me! I will give everyone an ice cream.', 'Hãy bầu cho mình! Mình sẽ tặng mỗi người một cây kem.'], ['B', "I love your policy. However, we don't have a budget.", 'Mình mê chính sách của bạn. Tuy nhiên, chúng ta không có ngân sách.'], ['A', 'Therefore, you will have to buy the ice cream!', 'Vì vậy, bạn sẽ phải mua kem!'], ['B', "Therefore, I won't vote for you!", 'Vì vậy, mình sẽ không bầu cho bạn!']],
    ask: { q: 'If you were the president, what would you do first?', vi: 'Nếu là tổng thống, việc đầu tiên bạn làm là gì?', sample: "I would build a lot of parks. Moreover, I would give every child a bike. However, I would sleep until nine o'clock every day!" },
  });

  L(107, 'Tòa án', '⚖️', 'g107', [
    W('court', 'tòa án; sân (thể thao)', '/kɔːrt/', '🏛️', "The witness arrived at the court at nine o'clock.", 'Nhân chứng đã đến tòa án lúc chín giờ.', ['The witness', 'arrived at the court', "at nine o'clock."], ['Nhân chứng', 'đã đến tòa án', 'lúc chín giờ.']),
    W('trial', 'phiên tòa; sự thử nghiệm', '/ˈtraɪəl/', '⚖️', 'The trial took three weeks.', 'Phiên tòa kéo dài ba tuần.', ['The trial', 'took', 'three weeks.'], ['Phiên tòa', 'kéo dài', 'ba tuần.']),
    W('lawsuit', 'vụ kiện', '/ˈlɔːsuːt/', '📂', 'The company lost the lawsuit.', 'Công ty đã thua vụ kiện.', ['The company', 'lost', 'the lawsuit.'], ['Công ty', 'đã thua', 'vụ kiện.']),
    W('jury', 'bồi thẩm đoàn', '/ˈdʒʊri/', '👥', 'The jury must decide before Friday.', 'Bồi thẩm đoàn phải quyết định trước thứ Sáu.', ['The jury', 'must decide', 'before Friday.'], ['Bồi thẩm đoàn', 'phải quyết định', 'trước thứ Sáu.']),
    W('evidence', 'bằng chứng', '/ˈevədəns/', '🔪', 'This knife must be important evidence.', 'Con dao này chắc hẳn là bằng chứng quan trọng.', ['This knife', 'must be', 'important evidence.'], ['Con dao này', 'chắc hẳn là', 'bằng chứng quan trọng.']),
    W('suspect', 'nghi phạm', '/ˈsʌspekt/', '🕵️', 'The suspect was wearing a green hat.', 'Nghi phạm đã đội một chiếc mũ xanh lá.', ['The suspect', 'was wearing', 'a green hat.'], ['Nghi phạm', 'đã đội', 'một chiếc mũ xanh lá.']),
    W('penalty', 'hình phạt', '/ˈpenəlti/', '⛓️', 'The penalty for this crime is five years in prison.', 'Hình phạt cho tội này là năm năm tù.', ['The penalty', 'for this crime', 'is five years in prison.'], ['Hình phạt', 'cho tội này', 'là năm năm tù.']),
    W('confess', 'thú nhận', '/kənˈfes/', '😔', 'The boy confessed that he broke the window.', 'Cậu bé thú nhận rằng mình đã làm vỡ cửa sổ.', ['The boy', 'confessed that', 'he broke the window.'], ['Cậu bé', 'thú nhận rằng', 'mình đã làm vỡ cửa sổ.']),
    W('guilty', 'có tội', '/ˈɡɪlti/', '😬', 'He must be guilty because his hands are dirty.', 'Chắc hẳn cậu ấy có tội vì tay cậu ấy đang bẩn.', ['He must be guilty', 'because his hands', 'are dirty.'], ['Chắc hẳn cậu ấy có tội', 'vì tay cậu ấy', 'đang bẩn.']),
    W('innocent', 'vô tội', '/ˈɪnəsənt/', '😇', 'The jury said that she was innocent.', 'Bồi thẩm đoàn nói rằng cô ấy vô tội.', ['The jury', 'said that', 'she was innocent.'], ['Bồi thẩm đoàn', 'nói rằng', 'cô ấy vô tội.']),
  ], {
    extra: ['must', "can't", 'be', 'have', 'work'],
    dialog: [['A', "My chocolate isn't on the table. Someone must have eaten it!", 'Sô-cô-la của mình không còn trên bàn. Chắc hẳn có ai ăn mất rồi!'], ['B', "It can't be me. I don't like chocolate.", 'Không thể là mình được. Mình có thích sô-cô-la đâu.'], ['A', 'There is something brown on your mouth.', 'Miệng bạn dính cái gì màu nâu kìa.'], ['B', 'It must be coffee!', 'Chắc hẳn là cà phê đấy!']],
    ask: { q: "Your friend didn't come to school today. What must have happened?", vi: 'Hôm nay bạn của bạn không đến trường. Chắc hẳn đã có chuyện gì?', sample: "She must be sick because she had a cough yesterday. She can't be on vacation because we have an exam today." },
  });

  L(108, 'Quân đội', '🛡️', 'g108', [
    W('army', 'quân đội', '/ˈɑːrmi/', '🪖', 'His grandfather was in the army for ten years.', 'Ông của anh ấy từng ở trong quân đội mười năm.', ['His grandfather', 'was in the army', 'for ten years.'], ['Ông của anh ấy', 'từng ở trong quân đội', 'mười năm.']),
    W('navy', 'hải quân', '/ˈneɪvi/', '⚓', 'The navy has nine new ships.', 'Hải quân có chín con tàu mới.', ['The navy', 'has', 'nine new ships.'], ['Hải quân', 'có', 'chín con tàu mới.']),
    W('weapon', 'vũ khí', '/ˈwepən/', '🗡️', 'The soldiers put their weapons on the floor.', 'Những người lính đặt vũ khí xuống sàn.', ['The soldiers', 'put their weapons', 'on the floor.'], ['Những người lính', 'đặt vũ khí', 'xuống sàn.']),
    W('tank', 'xe tăng; bể chứa', '/tæŋk/', '🚜', 'The tank was so heavy that the bridge broke.', 'Chiếc xe tăng nặng đến nỗi cây cầu bị gãy.', ['The tank', 'was so heavy', 'that the bridge broke.'], ['Chiếc xe tăng', 'nặng đến nỗi', 'cây cầu bị gãy.']),
    W('shield', 'cái khiên', '/ʃiːld/', '🛡️', 'The shield protected him in the battle.', 'Cái khiên đã bảo vệ anh ấy trong trận chiến.', ['The shield', 'protected him', 'in the battle.'], ['Cái khiên', 'đã bảo vệ anh ấy', 'trong trận chiến.']),
    W('battle', 'trận chiến', '/ˈbætl/', '⚔️', 'If they had arrived early, they would have won the battle.', 'Nếu đến sớm, họ đã thắng trận chiến.', ['If they had arrived early,', 'they would have won', 'the battle.'], ['Nếu đến sớm,', 'họ đã thắng', 'trận chiến.']),
    W('enemy', 'kẻ thù', '/ˈenəmi/', '😠', "The cat is the mouse's enemy.", 'Con mèo là kẻ thù của con chuột.', ['The cat', 'is', "the mouse's enemy."], ['Con mèo', 'là', 'kẻ thù của con chuột.']),
    W('victory', 'chiến thắng', '/ˈvɪktəri/', '🏆', 'Everyone shouted happily after the victory.', 'Mọi người hò reo vui sướng sau chiến thắng.', ['Everyone', 'shouted happily', 'after the victory.'], ['Mọi người', 'hò reo vui sướng', 'sau chiến thắng.']),
    W('attack', 'tấn công', '/əˈtæk/', '🐝', 'The bees attacked him when he touched the tree.', 'Đàn ong tấn công anh ấy khi anh ấy chạm vào cái cây.', ['The bees', 'attacked him', 'when he touched the tree.'], ['Đàn ong', 'tấn công anh ấy', 'khi anh ấy chạm vào cái cây.']),
    W('defend', 'phòng thủ, bảo vệ', '/dɪˈfend/', '🏰', 'The soldiers defended the castle all night.', 'Những người lính bảo vệ tòa lâu đài suốt đêm.', ['The soldiers', 'defended the castle', 'all night.'], ['Những người lính', 'bảo vệ tòa lâu đài', 'suốt đêm.']),
  ], {
    extra: ['had', 'would have', 'won', 'lost', 'hurt'],
    dialog: [['A', 'If you had defended our goal, we would have won!', 'Nếu bạn chịu giữ khung thành thì đội mình đã thắng rồi!'], ['B', 'I was busy. I was eating a sandwich.', 'Lúc đó mình bận. Mình đang ăn bánh mì.'], ['A', 'You ate during the game?', 'Bạn ăn ngay trong trận đấu á?'], ['B', "If I hadn't eaten it, the enemy would have taken it!", 'Nếu mình không ăn thì kẻ địch đã lấy mất rồi!']],
    ask: { q: 'What would you have done yesterday if you had had more time?', vi: 'Hôm qua nếu có thêm thời gian, bạn đã làm gì?', sample: 'If I had had more time, I would have visited my grandmother. I would have read a book too, but I had too much homework.' },
  });

  L(109, 'Xe cộ', '🚙', 'g109', [
    W('vehicle', 'xe cộ, phương tiện', '/ˈviːhɪkl/', '🚐', "Heavy vehicles can't go across this bridge.", 'Xe nặng không được đi qua cây cầu này.', ['Heavy vehicles', "can't go across", 'this bridge.'], ['Xe nặng', 'không được đi qua', 'cây cầu này.']),
    W('engine', 'động cơ', '/ˈendʒn/', '🔧', 'The engine must be checked every year.', 'Động cơ phải được kiểm tra mỗi năm.', ['The engine', 'must be checked', 'every year.'], ['Động cơ', 'phải được kiểm tra', 'mỗi năm.']),
    W('brake', 'phanh', '/breɪk/', '🛑', "My old bike doesn't have any brakes!", 'Chiếc xe đạp cũ của tôi không có phanh!', ['My old bike', "doesn't have", 'any brakes!'], ['Chiếc xe đạp cũ của tôi', 'không có', 'phanh!']),
    W('steering wheel', 'vô lăng', '/ˈstɪrɪŋ wiːl/', '🛞', 'Hold the steering wheel with both hands.', 'Hãy giữ vô lăng bằng cả hai tay.', ['Hold', 'the steering wheel', 'with both hands.'], ['Hãy giữ', 'vô lăng', 'bằng cả hai tay.']),
    W('tire', 'lốp xe', '/ˈtaɪər/', '🚲', 'I had my tires checked before the trip.', 'Tôi đã nhờ người kiểm tra lốp xe trước chuyến đi.', ['I had', 'my tires checked', 'before the trip.'], ['Tôi đã nhờ người', 'kiểm tra lốp xe', 'trước chuyến đi.']),
    W('windshield', 'kính chắn gió', '/ˈwɪndʃiːld/', '🚗', 'A stone broke the windshield.', 'Một hòn đá đã làm vỡ kính chắn gió.', ['A stone', 'broke', 'the windshield.'], ['Một hòn đá', 'đã làm vỡ', 'kính chắn gió.']),
    W('license', 'giấy phép, bằng lái', '/ˈlaɪsəns/', '🪪', "You can't drive without a license.", 'Bạn không được lái xe nếu không có bằng lái.', ["You can't drive", 'without', 'a license.'], ['Bạn không được lái xe', 'nếu không có', 'bằng lái.']),
    W('lane', 'làn đường', '/leɪn/', '🛣️', 'This lane is just for buses.', 'Làn đường này chỉ dành cho xe buýt.', ['This lane', 'is just', 'for buses.'], ['Làn đường này', 'chỉ dành', 'cho xe buýt.']),
    W('pedestrian', 'người đi bộ', '/pəˈdestriən/', '🚶', 'The car stopped for the pedestrians.', 'Chiếc ô tô dừng lại cho người đi bộ.', ['The car', 'stopped', 'for the pedestrians.'], ['Chiếc ô tô', 'dừng lại', 'cho người đi bộ.']),
    W('traffic jam', 'kẹt xe', '/ˈtræfɪk dʒæm/', '🚦', 'We were late because of a traffic jam.', 'Chúng tôi đến muộn vì kẹt xe.', ['We were late', 'because of', 'a traffic jam.'], ['Chúng tôi đến muộn', 'vì', 'kẹt xe.']),
  ], {
    extra: ['have', 'had', 'get', 'getting', 'check'],
    dialog: [['A', 'Your car looks new!', 'Xe bạn trông như mới ấy!'], ['B', 'I had it washed, and I had the tires changed.', 'Mình đem đi rửa và thay lốp rồi đấy.'], ['A', 'Did you have the brakes checked too?', 'Bạn có nhờ kiểm tra cả phanh không?'], ['B', 'Not yet. Is that traffic light red?', 'Chưa. Ơ, đèn kia đỏ rồi à?']],
    ask: { q: 'Where do you have your hair cut?', vi: 'Bạn thường cắt tóc ở đâu?', sample: "I have my hair cut at a small shop near my school every month. My father doesn't have his hair cut because my mother cuts it at home." },
  });

  L(110, 'Đô thị', '🌆', 'g110', [
    W('population', 'dân số', '/ˌpɑːpjəˈleɪʃn/', '👨‍👩‍👧‍👦', 'The population of this city is getting bigger.', 'Dân số của thành phố này đang tăng lên.', ['The population', 'of this city', 'is getting bigger.'], ['Dân số', 'của thành phố này', 'đang tăng lên.']),
    W('resident', 'cư dân', '/ˈrezɪdənt/', '🏘️', 'Every resident has a key to the garden.', 'Mỗi cư dân đều có chìa khóa vào vườn.', ['Every resident', 'has a key', 'to the garden.'], ['Mỗi cư dân', 'đều có chìa khóa', 'vào vườn.']),
    W('suburb', 'vùng ngoại ô', '/ˈsʌbərb/', '🏡', 'My uncle has a home in a quiet suburb.', 'Chú tôi có nhà ở một vùng ngoại ô yên tĩnh.', ['My uncle', 'has a home', 'in a quiet suburb.'], ['Chú tôi', 'có nhà', 'ở một vùng ngoại ô yên tĩnh.']),
    W('slum', 'khu ổ chuột', '/slʌm/', '🏚️', 'The children from the slum go to this school.', 'Bọn trẻ từ khu ổ chuột học ở trường này.', ['The children', 'from the slum', 'go to this school.'], ['Bọn trẻ', 'từ khu ổ chuột', 'học ở trường này.']),
    W('infrastructure', 'cơ sở hạ tầng', '/ˌɪnfrəˈstrʌktʃər/', '🌉', 'The city needs better infrastructure, not more cars.', 'Thành phố cần cơ sở hạ tầng tốt hơn, chứ không cần thêm ô tô.', ['The city needs', 'better infrastructure,', 'not more cars.'], ['Thành phố cần', 'cơ sở hạ tầng tốt hơn,', 'chứ không cần thêm ô tô.']),
    W('sidewalk', 'vỉa hè', '/ˈsaɪdwɔːk/', '🛴', "Don't ride your motorbike on the sidewalk.", 'Đừng đi xe máy trên vỉa hè.', ["Don't ride", 'your motorbike', 'on the sidewalk.'], ['Đừng đi', 'xe máy', 'trên vỉa hè.']),
    W('highway', 'đường cao tốc', '/ˈhaɪweɪ/', '🛣️', 'Despite the rain, he drove fast on the highway.', 'Bất chấp trời mưa, anh ấy vẫn lái nhanh trên đường cao tốc.', ['Despite the rain,', 'he drove fast', 'on the highway.'], ['Bất chấp trời mưa,', 'anh ấy vẫn lái nhanh', 'trên đường cao tốc.']),
    W('tunnel', 'đường hầm', '/ˈtʌnəl/', '🚇', 'The train goes through a long tunnel.', 'Đoàn tàu đi qua một đường hầm dài.', ['The train', 'goes through', 'a long tunnel.'], ['Đoàn tàu', 'đi qua', 'một đường hầm dài.']),
    W('fountain', 'đài phun nước', '/ˈfaʊntn/', '⛲', 'The children are playing near the fountain.', 'Bọn trẻ đang chơi gần đài phun nước.', ['The children', 'are playing', 'near the fountain.'], ['Bọn trẻ', 'đang chơi', 'gần đài phun nước.']),
    W('public transport', 'phương tiện công cộng', '/ˈpʌblɪk trænˈspɔːrt/', '🚌', 'I go to work by public transport every day.', 'Tôi đi làm bằng phương tiện công cộng mỗi ngày.', ['I go to work', 'by public transport', 'every day.'], ['Tôi đi làm', 'bằng phương tiện công cộng', 'mỗi ngày.']),
  ], {
    extra: ['despite', 'in spite of', 'although', 'noise', 'quiet'],
    dialog: [['A', 'Despite the noise, I love this city.', 'Dù ồn ào, mình vẫn yêu thành phố này.'], ['B', 'But your apartment is next to the highway!', 'Nhưng căn hộ của bạn ở ngay cạnh đường cao tốc!'], ['A', 'I always sleep well in spite of the cars.', 'Mình lúc nào cũng ngủ ngon, bất chấp xe cộ.'], ['B', 'I know. You sleep well in the library too!', 'Mình biết. Ở thư viện bạn cũng ngủ ngon mà!']],
    ask: { q: 'Would you like a home in the city or in the suburbs?', vi: 'Bạn muốn có nhà ở thành phố hay ngoại ô?', sample: 'I would like a home in the suburbs because it is quiet. Despite the long trip to school, I could use public transport.' },
  });

  L(111, 'Thuê nhà', '🔑', 'g111', [
    W('landlord', 'chủ nhà cho thuê', '/ˈlændlɔːrd/', '🧔', 'Our landlord is generous and patient.', 'Chủ nhà của chúng tôi hào phóng và kiên nhẫn.', ['Our landlord', 'is generous', 'and patient.'], ['Chủ nhà của chúng tôi', 'hào phóng', 'và kiên nhẫn.']),
    W('tenant', 'người thuê nhà', '/ˈtenənt/', '🥁', 'The new tenant plays the drum every night!', 'Người thuê nhà mới chơi trống mỗi đêm!', ['The new tenant', 'plays the drum', 'every night!'], ['Người thuê nhà mới', 'chơi trống', 'mỗi đêm!']),
    W('rent', 'tiền thuê', '/rent/', '💵', 'The rent is affordable for students.', 'Tiền thuê vừa túi tiền của sinh viên.', ['The rent', 'is affordable', 'for students.'], ['Tiền thuê', 'vừa túi tiền', 'của sinh viên.']),
    W('lease', 'hợp đồng thuê', '/liːs/', '📄', 'Please read the lease carefully.', 'Vui lòng đọc hợp đồng thuê nhà thật cẩn thận.', ['Please', 'read the lease', 'carefully.'], ['Vui lòng', 'đọc hợp đồng thuê nhà', 'thật cẩn thận.']),
    W('mortgage', 'khoản vay mua nhà', '/ˈmɔːrɡədʒ/', '🏦', 'They have to pay the mortgage for nine more years.', 'Họ phải trả khoản vay mua nhà thêm chín năm nữa.', ['They have to pay', 'the mortgage', 'for nine more years.'], ['Họ phải trả', 'khoản vay mua nhà', 'thêm chín năm nữa.']),
    W('property', 'tài sản, bất động sản', '/ˈprɑːpərti/', '🏘️', "This building is my uncle's property.", 'Tòa nhà này là tài sản của chú tôi.', ['This building', 'is', "my uncle's property."], ['Tòa nhà này', 'là', 'tài sản của chú tôi.']),
    W('furniture', 'đồ nội thất', '/ˈfɜːrnɪtʃər/', '🛋️', 'The apartment has no furniture, so we sit on the floor.', 'Căn hộ không có đồ nội thất nên chúng tôi ngồi dưới sàn.', ['The apartment', 'has no furniture,', 'so we sit on the floor.'], ['Căn hộ', 'không có đồ nội thất', 'nên chúng tôi ngồi dưới sàn.']),
    W('plumber', 'thợ sửa ống nước', '/ˈplʌmər/', '🪠', 'The plumber repaired our toilet in five minutes.', 'Thợ sửa ống nước đã sửa bồn cầu nhà tôi trong năm phút.', ['The plumber', 'repaired our toilet', 'in five minutes.'], ['Thợ sửa ống nước', 'đã sửa bồn cầu nhà tôi', 'trong năm phút.']),
    W('electrician', 'thợ điện', '/ɪlekˈtrɪʃn/', '👷', 'Call an electrician. It is too dangerous for you.', 'Hãy gọi thợ điện. Việc này quá nguy hiểm với bạn.', ['Call an electrician.', 'It is too dangerous', 'for you.'], ['Hãy gọi thợ điện.', 'Việc này quá nguy hiểm', 'với bạn.']),
    W('renovate', 'cải tạo, tu sửa', '/ˈrenəveɪt/', '🔨', 'They are renovating the kitchen this week.', 'Họ đang cải tạo nhà bếp trong tuần này.', ['They are renovating', 'the kitchen', 'this week.'], ['Họ đang cải tạo', 'nhà bếp', 'trong tuần này.']),
  ], {
    extra: ['comfortable', 'affordable', 'careful', 'dangerous', 'useless', 'professional'],
    dialog: [['A', 'Is your new apartment comfortable?', 'Căn hộ mới của bạn có thoải mái không?'], ['B', 'Yes, and the rent is affordable.', 'Có, mà tiền thuê cũng vừa phải.'], ['A', 'Are the neighbors quiet?', 'Hàng xóm có yên tĩnh không?'], ['B', 'Extremely quiet! There is an old tomb behind the building.', 'Cực kỳ yên tĩnh! Sau tòa nhà là một ngôi mộ cổ.']],
    ask: { q: 'What is your bedroom like?', vi: 'Phòng ngủ của bạn thế nào?', sample: "My bedroom is small but comfortable. The desk is very old, but it isn't useless because I do my homework on it every day." },
  });

  L(112, 'Thời trang', '👠', 'g112', [
    W('fashion', 'thời trang', '/ˈfæʃn/', '👗', 'My sister always reads fashion magazines.', 'Chị tôi lúc nào cũng đọc tạp chí thời trang.', ['My sister', 'always reads', 'fashion magazines.'], ['Chị tôi', 'lúc nào cũng đọc', 'tạp chí thời trang.']),
    W('designer', 'nhà thiết kế', '/dɪˈzaɪnər/', '✂️', 'The designer works with just three colors.', 'Nhà thiết kế làm việc chỉ với ba màu.', ['The designer', 'works with', 'just three colors.'], ['Nhà thiết kế', 'làm việc', 'chỉ với ba màu.']),
    W('tailor', 'thợ may', '/ˈteɪlər/', '🧵', "The tailor made my father's suit.", 'Người thợ may đã may bộ vest của bố tôi.', ['The tailor', 'made', "my father's suit."], ['Người thợ may', 'đã may', 'bộ vest của bố tôi.']),
    W('fabric', 'vải', '/ˈfæbrɪk/', '🧶', 'This fabric is warm and cheap.', 'Loại vải này ấm và rẻ.', ['This fabric', 'is warm', 'and cheap.'], ['Loại vải này', 'ấm', 'và rẻ.']),
    W('leather', 'da thuộc', '/ˈleðər/', '👜', 'I prefer leather shoes to plastic shoes.', 'Tôi thích giày da hơn giày nhựa.', ['I prefer', 'leather shoes', 'to plastic shoes.'], ['Tôi thích', 'giày da', 'hơn giày nhựa.']),
    W('pattern', 'hoa văn; kiểu mẫu', '/ˈpætərn/', '🌼', 'The scarf has a flower pattern.', 'Chiếc khăn có hoa văn hình bông hoa.', ['The scarf', 'has', 'a flower pattern.'], ['Chiếc khăn', 'có', 'hoa văn hình bông hoa.']),
    W('jewelry', 'trang sức', '/ˈdʒuːəlri/', '💍', 'She keeps her jewelry in a small drawer.', 'Cô ấy cất trang sức trong một ngăn kéo nhỏ.', ['She keeps', 'her jewelry', 'in a small drawer.'], ['Cô ấy cất', 'trang sức', 'trong một ngăn kéo nhỏ.']),
    W('cosmetics', 'mỹ phẩm', '/kɑːzˈmetɪks/', '💄', "These cosmetics aren't good for your skin.", 'Những mỹ phẩm này không tốt cho da của bạn.', ['These cosmetics', "aren't good", 'for your skin.'], ['Những mỹ phẩm này', 'không tốt', 'cho da của bạn.']),
    W('perfume', 'nước hoa', '/pərˈfjuːm/', '🌸', 'Her perfume gives me a headache.', 'Nước hoa của cô ấy làm tôi đau đầu.', ['Her perfume', 'gives me', 'a headache.'], ['Nước hoa của cô ấy', 'làm tôi', 'đau đầu.']),
    W('sew', 'may, khâu', '/soʊ/', '🪡', 'My grandmother taught me to sew.', 'Bà tôi đã dạy tôi may vá.', ['My grandmother', 'taught me', 'to sew.'], ['Bà tôi', 'đã dạy tôi', 'may vá.']),
  ], {
    extra: ['would rather', 'prefer', 'had better', 'than'],
    dialog: [['A', 'Which hat do you prefer?', 'Bạn thích cái mũ nào hơn?'], ['B', 'I would rather have this one than that one.', 'Mình thích cái này hơn cái kia.'], ['A', 'Why? That one has a beautiful pattern.', 'Sao vậy? Cái kia có hoa văn đẹp mà.'], ['B', 'You had better look again. It is a sleeping cat!', 'Bạn nên nhìn lại đi. Đó là con mèo đang ngủ đấy!']],
    ask: { q: 'Would you rather be a designer or a tailor?', vi: 'Bạn thích làm nhà thiết kế hay thợ may hơn?', sample: 'I would rather be a designer than a tailor because I love colors and patterns. But I had better learn to sew first!' },
  });

  L(113, 'Chế biến thức ăn', '🔪', 'g113', [
    W('grill', 'nướng (vỉ)', '/ɡrɪl/', '🍖', 'We grilled six fish on the beach.', 'Chúng tôi đã nướng sáu con cá trên bãi biển.', ['We grilled', 'six fish', 'on the beach.'], ['Chúng tôi đã nướng', 'sáu con cá', 'trên bãi biển.']),
    W('roast', 'quay, rang', '/roʊst/', '🍗', 'Roast the chicken for one hour.', 'Hãy quay con gà trong một tiếng.', ['Roast', 'the chicken', 'for one hour.'], ['Hãy quay', 'con gà', 'trong một tiếng.']),
    W('steam', 'hấp', '/stiːm/', '🥟', 'My mother steams vegetables every evening.', 'Mẹ tôi hấp rau mỗi tối.', ['My mother', 'steams vegetables', 'every evening.'], ['Mẹ tôi', 'hấp rau', 'mỗi tối.']),
    W('chop', 'chặt, băm', '/tʃɑːp/', '🔪', 'Chop the onions and put them in the pan.', 'Hãy băm hành rồi cho vào chảo.', ['Chop the onions', 'and put them', 'in the pan.'], ['Hãy băm hành', 'rồi cho', 'vào chảo.']),
    W('peel', 'gọt vỏ, bóc vỏ', '/piːl/', '🥔', 'Can you peel the potatoes for me?', 'Bạn có thể gọt vỏ khoai tây giúp tôi không?', ['Can you', 'peel the potatoes', 'for me?'], ['Bạn có thể', 'gọt vỏ khoai tây', 'giúp tôi không?']),
    W('raw', 'sống, chưa nấu', '/rɑː/', '🥩', 'This meat is still raw.', 'Thịt này vẫn còn sống.', ['This meat', 'is still', 'raw.'], ['Thịt này', 'vẫn còn', 'sống.']),
    W('ripe', 'chín (trái cây)', '/raɪp/', '🥭', "The mangoes aren't ripe yet.", 'Mấy quả xoài vẫn chưa chín.', ['The mangoes', "aren't", 'ripe yet.'], ['Mấy quả xoài', 'vẫn chưa', 'chín.']),
    W('bitter', 'đắng', '/ˈbɪtər/', '☕', 'This coffee is too bitter for me.', 'Cà phê này quá đắng với tôi.', ['This coffee', 'is too bitter', 'for me.'], ['Cà phê này', 'quá đắng', 'với tôi.']),
    W('rotten', 'thối, hỏng', '/ˈrɑːtn/', '🍎', "Don't eat that apple. It is rotten.", 'Đừng ăn quả táo đó. Nó hỏng rồi.', ["Don't eat", 'that apple.', 'It is rotten.'], ['Đừng ăn', 'quả táo đó.', 'Nó hỏng rồi.']),
    W('leftover', 'đồ ăn thừa', '/ˈleftoʊvər/', '🍱', 'We had leftovers for lunch.', 'Chúng tôi ăn đồ ăn thừa cho bữa trưa.', ['We had', 'leftovers', 'for lunch.'], ['Chúng tôi ăn', 'đồ ăn thừa', 'cho bữa trưa.']),
  ], {
    extra: ['should have', 'could have', 'first', 'eaten'],
    dialog: [['A', 'This chicken is still raw!', 'Con gà này vẫn còn sống!'], ['B', 'Sorry, I should have roasted it for an hour.', 'Xin lỗi, đáng lẽ mình nên quay nó một tiếng.'], ['A', 'How long did you roast it?', 'Thế bạn quay bao lâu?'], ['B', 'One minute. I was too hungry!', 'Một phút. Mình đói quá mà!']],
    ask: { q: 'What should you have done yesterday?', vi: 'Hôm qua đáng lẽ bạn nên làm gì?', sample: "I should have done my homework, but I played games all evening. I shouldn't have eaten so much chocolate before bed." },
  });

  L(114, 'Cử chỉ', '🙋', 'g114', [
    W('frown', 'cau mày', '/fraʊn/', '😠', 'Why are you frowning?', 'Sao bạn lại cau mày thế?', ['Why', 'are you', 'frowning?'], ['Sao', 'bạn lại', 'cau mày thế?']),
    W('yawn', 'ngáp', '/jɔːn/', '🥱', 'The students yawned during the long lecture.', 'Sinh viên ngáp trong suốt bài giảng dài.', ['The students', 'yawned', 'during the long lecture.'], ['Sinh viên', 'ngáp', 'trong suốt bài giảng dài.']),
    W('sneeze', 'hắt hơi', '/sniːz/', '🤧', 'I always sneeze when there is pepper in my soup.', 'Tôi luôn hắt hơi khi có hạt tiêu trong súp.', ['I always sneeze', 'when there is pepper', 'in my soup.'], ['Tôi luôn hắt hơi', 'khi có hạt tiêu', 'trong súp.']),
    W('blink', 'chớp mắt', '/blɪŋk/', '👀', "Don't blink! I am taking a photo.", 'Đừng chớp mắt! Tôi đang chụp ảnh.', ["Don't blink!", 'I am taking', 'a photo.'], ['Đừng chớp mắt!', 'Tôi đang chụp', 'ảnh.']),
    W('nod', 'gật đầu', '/nɑːd/', '🙂', 'She nodded and smiled at me.', 'Cô ấy gật đầu và mỉm cười với tôi.', ['She nodded', 'and smiled', 'at me.'], ['Cô ấy gật đầu', 'và mỉm cười', 'với tôi.']),
    W('shrug', 'nhún vai', '/ʃrʌɡ/', '🤷', "He shrugged because he didn't know the answer.", 'Anh ấy nhún vai vì không biết câu trả lời.', ['He shrugged', "because he didn't know", 'the answer.'], ['Anh ấy nhún vai', 'vì không biết', 'câu trả lời.']),
    W('wave', 'vẫy tay', '/weɪv/', '👋', 'The baby is waving to you!', 'Em bé đang vẫy tay với bạn kìa!', ['The baby', 'is waving', 'to you!'], ['Em bé', 'đang vẫy tay', 'với bạn kìa!']),
    W('bow', 'cúi chào', '/baʊ/', '🙇', 'The actors bowed to the audience.', 'Các diễn viên cúi chào khán giả.', ['The actors', 'bowed', 'to the audience.'], ['Các diễn viên', 'cúi chào', 'khán giả.']),
    W('kneel', 'quỳ', '/niːl/', '🧎', 'The old man is kneeling in front of the tomb.', 'Ông cụ đang quỳ trước ngôi mộ.', ['The old man', 'is kneeling', 'in front of the tomb.'], ['Ông cụ', 'đang quỳ', 'trước ngôi mộ.']),
    W('whistle', 'huýt sáo', '/ˈwɪsl/', '😗', 'My uncle can whistle this melody.', 'Chú tôi biết huýt sáo giai điệu này.', ['My uncle', 'can whistle', 'this melody.'], ['Chú tôi', 'biết huýt sáo', 'giai điệu này.']),
  ], {
    extra: ['wish', 'could', 'had', 'if only'],
    dialog: [['A', 'I wish I could whistle.', 'Ước gì mình biết huýt sáo.'], ['B', "It isn't hard. Listen!", 'Có khó gì đâu. Nghe này!'], ['A', 'Stop! Now there are ten dogs behind us!', 'Dừng lại! Giờ có mười con chó sau lưng mình kìa!'], ['B', 'I wish I had learned to run faster!', 'Ước gì mình đã tập chạy nhanh hơn!']],
    ask: { q: 'What do you wish you could do?', vi: 'Bạn ước mình biết làm gì?', sample: 'I wish I could play the violin like my cousin. I wish I were taller too because all my friends play basketball.' },
  });

  L(115, 'Phiêu lưu', '🧗', 'g115', [
    W('adventure', 'cuộc phiêu lưu', '/ædˈventʃər/', '🗺️', 'Every trip with my uncle is an adventure.', 'Chuyến đi nào với chú tôi cũng là một cuộc phiêu lưu.', ['Every trip', 'with my uncle', 'is an adventure.'], ['Chuyến đi nào', 'với chú tôi', 'cũng là một cuộc phiêu lưu.']),
    W('explorer', 'nhà thám hiểm', '/ɪkˈsplɔːrər/', '🤠', 'The explorer found a cave behind the waterfall.', 'Nhà thám hiểm đã tìm thấy một hang động phía sau thác nước.', ['The explorer', 'found a cave', 'behind the waterfall.'], ['Nhà thám hiểm', 'đã tìm thấy một hang động', 'phía sau thác nước.']),
    W('backpacker', 'khách du lịch ba lô', '/ˈbækpækər/', '🎒', 'The backpackers slept at the station.', 'Những khách du lịch ba lô đã ngủ ở nhà ga.', ['The backpackers', 'slept', 'at the station.'], ['Những khách du lịch ba lô', 'đã ngủ', 'ở nhà ga.']),
    W('compass', 'la bàn', '/ˈkʌmpəs/', '🧭', 'A compass always finds north.', 'La bàn luôn tìm ra hướng bắc.', ['A compass', 'always finds', 'north.'], ['La bàn', 'luôn tìm ra', 'hướng bắc.']),
    W('trail', 'đường mòn', '/treɪl/', '🥾', 'Follow this trail to the lake.', 'Hãy đi theo đường mòn này ra hồ.', ['Follow', 'this trail', 'to the lake.'], ['Hãy đi theo', 'đường mòn này', 'ra hồ.']),
    W('summit', 'đỉnh núi; hội nghị thượng đỉnh', '/ˈsʌmət/', '🏔️', 'There is a small flag on the summit.', 'Có một lá cờ nhỏ trên đỉnh núi.', ['There is', 'a small flag', 'on the summit.'], ['Có', 'một lá cờ nhỏ', 'trên đỉnh núi.']),
    W('wilderness', 'vùng hoang dã', '/ˈwɪldərnəs/', '🌲', 'There are bears and wolves in the wilderness.', 'Có gấu và sói trong vùng hoang dã.', ['There are', 'bears and wolves', 'in the wilderness.'], ['Có', 'gấu và sói', 'trong vùng hoang dã.']),
    W('paddle', 'mái chèo', '/ˈpædl/', '🛶', 'I lost my paddle in the river.', 'Tôi đã làm mất mái chèo dưới sông.', ['I lost', 'my paddle', 'in the river.'], ['Tôi đã làm mất', 'mái chèo', 'dưới sông.']),
    W('parachute', 'cái dù (nhảy dù)', '/ˈperəʃuːt/', '🪂', "Don't jump without a parachute!", 'Đừng nhảy nếu không có dù!', ["Don't jump", 'without', 'a parachute!'], ['Đừng nhảy', 'nếu không có', 'dù!']),
    W('scuba diving', 'lặn có bình khí', '/ˈskuːbə ˈdaɪvɪŋ/', '🤿', 'My sister goes scuba diving every summer.', 'Chị tôi đi lặn biển mỗi mùa hè.', ['My sister', 'goes scuba diving', 'every summer.'], ['Chị tôi', 'đi lặn biển', 'mỗi mùa hè.']),
  ], {
    extra: ['will', 'have', 'by the time', 'reach', 'cross', 'noon', 'wake up'],
    dialog: [['A', 'By noon tomorrow, we will have reached the summit!', 'Đến trưa mai, chúng mình sẽ lên tới đỉnh núi rồi!'], ['B', "And by one o'clock, I will have eaten all our sandwiches.", 'Và đến một giờ thì mình đã ăn hết bánh mì của cả bọn rồi.'], ['A', 'Did you bring the compass?', 'Bạn có mang la bàn không?'], ['B', 'No, but I brought ten sandwiches!', 'Không, nhưng mình mang mười cái bánh mì!']],
    ask: { q: "What will you have done by ten o'clock tonight?", vi: 'Đến mười giờ tối nay bạn sẽ làm xong những gì?', sample: "By ten o'clock tonight, I will have finished my homework and washed the plates. I will have read ten pages of my new book too." },
  });

  G({ id: 'g86', lessonNo: 86, title: 'Động từ số ít hay số nhiều', pattern: 'chủ ngữ chính quyết định động từ, không phải danh từ đứng gần',
    explain: 'Tìm danh từ chính rồi mới chia động từ. Cụm có of, with, in ở giữa không ảnh hưởng. the number of đi với số ít, a number of đi với số nhiều.',
    tip: 'The price of the products is high (chính là price)\nEach / Every / Everyone + số ít\nThe number of clients is … · A number of clients are …',
    examples: [{ en: 'The profit of the three companies is high.', vi: 'Lợi nhuận của ba công ty đều cao.' }, { en: 'A number of shareholders want a new contract.', vi: 'Một số cổ đông muốn có hợp đồng mới.' }, { en: 'Each client has a different budget.', vi: 'Mỗi khách hàng có một ngân sách khác nhau.' }], allow: ['number', 'each', 'every', 'different'] });
  G({ id: 'g87', lessonNo: 87, title: 'suggest, recommend + that + động từ nguyên mẫu', pattern: 'suggest / recommend / insist / request + (that) + chủ ngữ + động từ nguyên mẫu',
    explain: 'Sau các động từ đề nghị, yêu cầu, động từ trong vế that giữ nguyên mẫu với mọi ngôi, không thêm -s. Rất hay gặp trong đề TOEIC.',
    tip: 'I suggest that he join us (không phải joins)\nIt is important that she be here\nsuggest + V-ing cũng đúng: I suggest waiting',
    examples: [{ en: 'I suggest that we postpone the conference.', vi: 'Tôi đề nghị chúng ta hoãn hội nghị.' }, { en: 'She recommended that he summarize the proposal.', vi: 'Cô ấy khuyên anh ấy tóm tắt bản đề xuất.' }, { en: 'It is important that every participant be on time.', vi: 'Điều quan trọng là mọi người tham gia phải đúng giờ.' }], allow: ['suggest', 'recommend', 'insist', 'request', 'that', 'be', 'important'] });
  G({ id: 'g88', lessonNo: 88, title: 'Đuôi tạo danh từ', pattern: '-tion · -ment · -ness · -ity · -er / -or · -ance / -ence',
    explain: 'Nhìn đuôi từ để biết đó là danh từ. Kỹ năng này giúp chọn đúng từ loại trong đề TOEIC phần điền từ.',
    tip: 'advertise → advertisement · promote → promotion\nhappy → happiness · able → ability\ndesign → designer · direct → director\nperform → performance',
    examples: [{ en: 'The promotion was good for the company.', vi: 'Đợt khuyến mãi có lợi cho công ty.' }, { en: 'The success of the campaign was a surprise.', vi: 'Sự thành công của chiến dịch là một bất ngờ.' }, { en: 'Consumers want more information about the product.', vi: 'Người tiêu dùng muốn có thêm thông tin về sản phẩm.' }], allow: ['success', 'surprise', 'information', 'product'] });
  G({ id: 'g89', lessonNo: 89, title: 'Bị động với động từ khuyết thiếu và các thì khác', pattern: 'can / must / should / will + be + V3 · has / have been + V3 · is being + V3',
    explain: 'Công thức chung: giữ nguyên thì của câu, thêm be rồi tới V3.',
    tip: 'must be checked = phải được kiểm tra\nhas been repaired = đã được sửa\nis being built = đang được xây',
    examples: [{ en: 'The machinery must be inspected every month.', vi: 'Máy móc phải được kiểm tra hằng tháng.' }, { en: 'The equipment has been repaired.', vi: 'Thiết bị đã được sửa xong.' }, { en: 'New packaging is being designed.', vi: 'Bao bì mới đang được thiết kế.' }], allow: ['be', 'been', 'being', 'must', 'should'] });
  G({ id: 'g90', lessonNo: 90, title: 'by, until, within, during', pattern: 'by + hạn chót · until + kéo dài tới · within + trong vòng · during + trong suốt',
    explain: 'by = chậm nhất là lúc đó. until = kéo dài liên tục đến lúc đó. within + khoảng thời gian. during + danh từ (during the meeting), khác với while + câu.',
    tip: 'Send it by Friday = gửi chậm nhất thứ Sáu\nWe are open until 9 = mở cửa đến 9 giờ\nwithin three days = trong vòng ba ngày\nduring the trip = trong chuyến đi',
    examples: [{ en: 'The parcel must arrive by Friday.', vi: 'Bưu kiện phải tới chậm nhất vào thứ Sáu.' }, { en: 'We deliver within three days.', vi: 'Chúng tôi giao hàng trong vòng ba ngày.' }, { en: 'The label came off during shipment.', vi: 'Cái nhãn bị bong ra trong lúc vận chuyển.' }], allow: ['by', 'until', 'within', 'during', 'while'] });
  G({ id: 'g91', lessonNo: 91, title: 'Chọn đúng từ loại trong câu', pattern: 'a / the + tính từ + danh từ · động từ + trạng từ · be + (trạng từ) + tính từ',
    explain: 'Xem vị trí chỗ trống để biết cần từ loại nào. Trước danh từ là tính từ, sau động từ thường là trạng từ, sau a/the/tính từ là danh từ.',
    tip: 'a careful worker (tính từ + danh từ)\nHe works carefully (động từ + trạng từ)\nShe is highly qualified (trạng từ + tính từ)',
    examples: [{ en: 'The candidate answered confidently.', vi: 'Ứng viên trả lời một cách tự tin.' }, { en: 'We need a careful supervisor.', vi: 'Chúng tôi cần một người giám sát cẩn thận.' }, { en: 'Her workload is extremely heavy.', vi: 'Khối lượng công việc của cô ấy cực kỳ nặng.' }], allow: ['careful', 'carefully', 'extremely', 'confidently', 'need'] });
  G({ id: 'g92', lessonNo: 92, title: 'Hiện tại hoàn thành tiếp diễn', pattern: 'have / has been + V-ing',
    explain: 'Nhấn mạnh việc kéo dài liên tục từ trước tới nay và thường vẫn đang tiếp tục. Hay đi với for, since, all day.',
    tip: 'I have been waiting for an hour = tôi đợi suốt một tiếng rồi\nIt has been raining all day\nNhấn mạnh kết quả thì dùng have + V3: I have fixed it',
    examples: [{ en: 'She has been testing the software since Monday.', vi: 'Cô ấy kiểm tra phần mềm suốt từ thứ Hai.' }, { en: 'I have been installing this program for an hour.', vi: 'Tôi cài chương trình này cả tiếng rồi.' }, { en: 'They have been working on a new robot.', vi: 'Họ đang nghiên cứu một con rô-bốt mới suốt thời gian qua.' }], allow: ['been', 'since', 'for', 'program'] });
  G({ id: 'g93', lessonNo: 93, title: 'unless, as long as, in case', pattern: 'unless = trừ khi · as long as / provided that = miễn là · in case = phòng khi',
    explain: 'Các từ này nối điều kiện giống if. Sau chúng dùng hiện tại đơn để nói tương lai. unless đã mang nghĩa phủ định nên không thêm not.',
    tip: 'unless you have a password = nếu bạn không có mật khẩu\nas long as it is safe = miễn là an toàn\nin case it breaks = phòng khi nó hỏng',
    examples: [{ en: "You can't get access unless you have a password.", vi: 'Bạn không vào được trừ khi có mật khẩu.' }, { en: 'Make a backup in case the computer breaks.', vi: 'Hãy tạo bản sao lưu phòng khi máy tính hỏng.' }, { en: 'Your data is safe as long as it is encrypted.', vi: 'Dữ liệu của bạn an toàn miễn là được mã hóa.' }], allow: ['unless', 'as long as', 'in case', 'provided that', 'data', 'safe'] });
  G({ id: 'g94', lessonNo: 94, title: 'Câu điều kiện loại 2', pattern: 'If + quá khứ đơn, … would + động từ',
    explain: 'Nói điều không có thật hoặc khó xảy ra ở hiện tại. Với động từ be, dùng were cho mọi ngôi.',
    tip: 'If I had a telescope, I would … (thật ra tôi không có)\nIf I were you, I would … = nếu tôi là bạn\nwould → could = có thể',
    examples: [{ en: 'If I had a microscope, I would look at this insect.', vi: 'Nếu có kính hiển vi, tôi sẽ xem con côn trùng này.' }, { en: 'If she were a scientist, she would work in a laboratory.', vi: 'Nếu là nhà khoa học, cô ấy sẽ làm việc trong phòng thí nghiệm.' }, { en: 'If I were you, I would do the experiment again.', vi: 'Nếu tôi là bạn, tôi sẽ làm lại thí nghiệm.' }], allow: ['would', 'were', 'again', 'insect'] });
  G({ id: 'g95', lessonNo: 95, title: 'Tương lai tiếp diễn', pattern: 'will be + V-ing',
    explain: 'Nói việc sẽ đang diễn ra tại một thời điểm trong tương lai, hoặc hỏi kế hoạch của người khác một cách lịch sự.',
    tip: 'This time tomorrow, I will be flying\nAt 9 a.m. we will be working\nWill you be using the car?',
    examples: [{ en: 'This time tomorrow, the astronauts will be flying in space.', vi: 'Giờ này ngày mai, các phi hành gia sẽ đang bay trong không gian.' }, { en: 'We will be watching the comet at midnight.', vi: 'Lúc nửa đêm chúng tôi sẽ đang ngắm sao chổi.' }, { en: 'Will you be using the telescope tonight?', vi: 'Tối nay bạn có dùng kính thiên văn không?' }], allow: ['will', 'be', 'space', 'tonight', 'midnight'] });
  G({ id: 'g96', lessonNo: 96, title: 'because of, due to, thanks to', pattern: 'because of / due to / thanks to + danh từ · because + câu',
    explain: 'Sau because là cả một câu có chủ ngữ và động từ. Sau because of, due to là danh từ. thanks to dùng cho nguyên nhân tốt.',
    tip: 'because it was hot = vì trời nóng\nbecause of the heat = vì cái nóng\nthanks to your help = nhờ bạn giúp',
    examples: [{ en: 'The factory closed because of the price of fuel.', vi: 'Nhà máy đóng cửa vì giá nhiên liệu.' }, { en: 'Thanks to solar panels, we pay less for electricity.', vi: 'Nhờ các tấm pin mặt trời, chúng tôi trả ít tiền điện hơn.' }, { en: 'The generator stopped because there was no fuel.', vi: 'Máy phát điện dừng vì hết nhiên liệu.' }], allow: ['because of', 'due to', 'thanks to', 'less'] });
  G({ id: 'g97', lessonNo: 97, title: 'the more … the more (càng … càng)', pattern: 'The + so sánh hơn + câu, the + so sánh hơn + câu',
    explain: 'Hai việc cùng thay đổi. Mỗi vế đều bắt đầu bằng the + dạng so sánh hơn.',
    tip: 'The more you practice, the better you get\nThe hotter it is, the faster the ice melts\nmore and more = ngày càng nhiều',
    examples: [{ en: 'The hotter the climate gets, the faster the glaciers melt.', vi: 'Khí hậu càng nóng, sông băng tan càng nhanh.' }, { en: 'The more trees we plant, the cleaner the air is.', vi: 'Trồng càng nhiều cây, không khí càng sạch.' }, { en: 'More and more animals are endangered.', vi: 'Ngày càng nhiều loài vật có nguy cơ tuyệt chủng.' }], allow: ['more', 'plant', 'air', 'melt'] });
  G({ id: 'g98', lessonNo: 98, title: 'another, other, the other', pattern: 'another + số ít · other + số nhiều · the other = cái còn lại · the others = những cái còn lại',
    explain: 'another = thêm một cái khác. other đi với danh từ số nhiều. Có the nghĩa là phần còn lại đã xác định.',
    tip: 'another bone = một cái xương khác\nother organs = những bộ phận khác\none …, the other … = một cái …, cái còn lại …',
    examples: [{ en: 'One lung is healthy, but the other is weak.', vi: 'Một lá phổi khỏe, nhưng lá còn lại thì yếu.' }, { en: 'The doctor found another broken bone.', vi: 'Bác sĩ phát hiện thêm một cái xương gãy.' }, { en: 'Some nerves are long, and others are short.', vi: 'Một số dây thần kinh dài, số khác thì ngắn.' }], allow: ['another', 'other', 'others', 'weak'] });
  G({ id: 'g99', lessonNo: 99, title: 'Quá khứ hoàn thành', pattern: 'had + V3',
    explain: 'Khi kể hai việc trong quá khứ, việc xảy ra trước dùng had + V3, việc sau dùng quá khứ đơn.',
    tip: 'When I arrived, he had left = khi tôi đến, anh ấy đã đi rồi\nbefore, after, already, by the time\nMọi ngôi đều dùng had',
    examples: [{ en: 'The infection had spread before he saw a doctor.', vi: 'Vết nhiễm trùng đã lan ra trước khi anh ấy đi khám.' }, { en: 'She had already recovered when I visited her.', vi: 'Khi tôi tới thăm thì cô ấy đã hồi phục rồi.' }, { en: 'They had tested the vaccine before they used it.', vi: 'Họ đã thử vắc-xin trước khi sử dụng.' }], allow: ['had', 'already', 'by the time', 'spread', 'visit'] });
  G({ id: 'g100', lessonNo: 100, title: 'all, most, each, none + of', pattern: 'all / most / some / none of + the / my / these + danh từ · each / every + danh từ số ít',
    explain: 'Có of thì sau đó phải có the, my, these… hoặc us, them. every không đi trực tiếp với of, phải nói every one of.',
    tip: 'most people = hầu hết mọi người\nmost of the people here = hầu hết những người ở đây\neach of us · none of them',
    examples: [{ en: 'Most of the vitamins are in the skin.', vi: 'Hầu hết vitamin nằm ở lớp vỏ.' }, { en: 'None of these foods have much fiber.', vi: 'Không món nào trong số này có nhiều chất xơ.' }, { en: 'Every vegetarian needs enough protein.', vi: 'Mọi người ăn chay đều cần đủ chất đạm.' }], allow: ['all', 'most', 'none', 'each', 'every', 'need', 'enough'] });
  G({ id: 'g101', lessonNo: 101, title: 'be used to và get used to + V-ing', pattern: 'be used to + danh từ / V-ing (đã quen) · get used to (dần quen)',
    explain: 'Rất dễ nhầm với used to + động từ (đã từng). Ở đây to là giới từ nên sau đó là danh từ hoặc V-ing.',
    tip: 'I am used to working late = tôi quen làm khuya\nI am getting used to it = tôi đang quen dần\nI used to work late = trước đây tôi hay làm khuya',
    examples: [{ en: 'I am used to working under stress.', vi: 'Tôi đã quen làm việc dưới áp lực.' }, { en: 'She is getting used to her new life.', vi: 'Cô ấy đang dần quen với cuộc sống mới.' }, { en: "He isn't used to talking about his emotions.", vi: 'Anh ấy không quen nói về cảm xúc của mình.' }], allow: ['used to', 'getting', 'life', 'under'] });
  G({ id: 'g102', lessonNo: 102, title: 'make, let, have, help + người + động từ', pattern: 'make / let / have + người + động từ nguyên mẫu · get + người + to V',
    explain: 'make = bắt, let = cho phép, have = nhờ hoặc giao, help = giúp. Sau người là động từ nguyên mẫu không to. Riêng get dùng to V.',
    tip: 'make me laugh = làm tôi cười\nlet her go = để cô ấy đi\nget him to help = nhờ anh ấy giúp',
    examples: [{ en: 'The principal let the students go home early.', vi: 'Hiệu trưởng cho học sinh về sớm.' }, { en: 'My tutor made me read the book again.', vi: 'Gia sư bắt tôi đọc lại quyển sách.' }, { en: 'A diploma can help you find a job.', vi: 'Tấm bằng có thể giúp bạn tìm việc.' }], allow: ['make', 'made', 'let', 'have', 'help', 'get', 'find', 'again'] });
  G({ id: 'g103', lessonNo: 103, title: 'both … and, either … or, neither … nor', pattern: 'both A and B · either A or B · neither A nor B · not only A but also B',
    explain: 'both … and = cả hai, động từ số nhiều. either … or = hoặc cái này hoặc cái kia. neither … nor = cả hai đều không. Với hai cặp sau, động từ chia theo từ đứng gần nó nhất.',
    tip: 'both the gallery and the museum are …\neither today or tomorrow\nneither he nor his friends are …',
    examples: [{ en: 'Both the statue and the portrait are famous.', vi: 'Cả bức tượng lẫn bức chân dung đều nổi tiếng.' }, { en: 'We can go either to the gallery or to the museum.', vi: 'Chúng ta có thể đến phòng trưng bày hoặc bảo tàng.' }, { en: 'Neither the architect nor his students were there.', vi: 'Cả kiến trúc sư lẫn sinh viên của ông đều không có mặt.' }], allow: ['both', 'either', 'neither', 'nor', 'not only', 'but also', 'famous'] });
  G({ id: 'g104', lessonNo: 104, title: 'stop, remember, forget + to V hay V-ing', pattern: 'stop V-ing (ngừng hẳn) · stop to V (dừng lại để) · remember to V (nhớ phải) · remember V-ing (nhớ đã)',
    explain: 'Cùng một động từ nhưng nghĩa đổi theo dạng phía sau. Thường to V là việc chưa làm, V-ing là việc đang làm hoặc đã làm.',
    tip: 'stop talking = ngừng nói\nstop to talk = dừng lại để nói chuyện\nremember to call = nhớ gọi nhé\nremember calling = nhớ là đã gọi',
    examples: [{ en: 'Please stop talking. The rehearsal is starting.', vi: 'Làm ơn ngừng nói chuyện. Buổi diễn tập đang bắt đầu.' }, { en: 'Remember to bring the microphone.', vi: 'Nhớ mang theo micrô nhé.' }, { en: 'I remember singing in the choir.', vi: 'Tôi nhớ hồi mình hát trong dàn hợp xướng.' }], allow: ['stop', 'remember', 'forget', 'bring', 'start'] });
  G({ id: 'g105', lessonNo: 105, title: 'Rút gọn mệnh đề quan hệ', pattern: 'danh từ + V-ing (chủ động) · danh từ + V3 (bị động)',
    explain: 'Bỏ who, which, that và động từ be để câu gọn hơn. Chủ động thì dùng V-ing, bị động thì dùng V3.',
    tip: 'the king who lived here → the king living here\nthe castle which was built in 1500 → the castle built in 1500',
    examples: [{ en: 'The castle built in 1500 is still beautiful.', vi: 'Tòa lâu đài xây năm 1500 vẫn còn đẹp.' }, { en: 'The people living near the tomb know its history.', vi: 'Những người sống gần lăng mộ biết lịch sử của nó.' }, { en: 'The treasure found in the river was very old.', vi: 'Kho báu được tìm thấy dưới sông rất cổ.' }], allow: ['built', 'found', 'still'] });
  G({ id: 'g106', lessonNo: 106, title: 'however, therefore, moreover', pattern: 'Câu 1. However / Therefore / Moreover, câu 2.',
    explain: 'Nối ý giữa hai câu, thường đứng đầu câu thứ hai và có dấu phẩy phía sau. Khác với but, so, and là các từ nối ngay trong một câu.',
    tip: 'However = tuy nhiên\nTherefore = vì vậy\nMoreover / In addition = hơn nữa\nOtherwise = nếu không thì',
    examples: [{ en: 'Many citizens wanted to vote. However, the election was postponed.', vi: 'Nhiều công dân muốn đi bầu. Tuy nhiên, cuộc bầu cử đã bị hoãn.' }, { en: 'The policy was unpopular. Therefore, the minister changed it.', vi: 'Chính sách không được ủng hộ. Vì vậy, bộ trưởng đã thay đổi.' }, { en: "You must register by May. Otherwise, you can't vote.", vi: 'Bạn phải đăng ký chậm nhất vào tháng Năm. Nếu không, bạn không được bỏ phiếu.' }], allow: ['however', 'therefore', 'moreover', 'in addition', 'otherwise', 'unpopular', 'register'] });
  G({ id: 'g107', lessonNo: 107, title: "must be, can't be (suy đoán)", pattern: "must be (chắc hẳn là) · can't be (không thể nào là) · must have + V3 (chắc hẳn đã)",
    explain: "Suy ra điều gì đó từ dấu hiệu. must be khi rất chắc, can't be khi chắc là không. Đoán việc đã qua thì dùng must have / can't have + V3.",
    tip: "He must be tired = chắc hẳn anh ấy mệt\nIt can't be true = không thể là thật\nShe must have left = chắc cô ấy đã đi rồi",
    examples: [{ en: 'He has no evidence. He must be nervous.', vi: 'Anh ta không có bằng chứng. Chắc hẳn anh ta đang lo.' }, { en: "She was at work, so she can't be the suspect.", vi: 'Cô ấy lúc đó đang đi làm nên không thể là nghi phạm.' }, { en: 'The jury must have made a mistake.', vi: 'Bồi thẩm đoàn chắc hẳn đã nhầm.' }], allow: ['must', "can't", 'be', 'have', 'work'] });
  G({ id: 'g108', lessonNo: 108, title: 'Câu điều kiện loại 3', pattern: 'If + had + V3, … would have + V3',
    explain: 'Nói điều trái với sự thật trong quá khứ, thường để tiếc nuối hoặc trách. Việc đã xong, không thay đổi được.',
    tip: 'If they had attacked, they would have won (thật ra họ không tấn công)\ncould have = đã có thể\nmight have = có lẽ đã',
    examples: [{ en: 'If the army had arrived early, they would have won the battle.', vi: 'Nếu quân đội đến sớm thì họ đã thắng trận.' }, { en: "If he had had a shield, he wouldn't have been hurt.", vi: 'Nếu có khiên thì anh ấy đã không bị thương.' }, { en: 'We would have lost if they had attacked at night.', vi: 'Chúng ta đã thua nếu họ tấn công ban đêm.' }], allow: ['had', 'would have', 'won', 'lost', 'hurt'] });
  G({ id: 'g109', lessonNo: 109, title: 'have something done (nhờ, thuê làm)', pattern: 'have / get + vật + V3',
    explain: 'Nói mình nhờ hoặc thuê người khác làm việc gì, không tự làm. Chia thì ở động từ have.',
    tip: 'I repaired the car = tôi tự sửa\nI had the car repaired = tôi đem xe đi sửa\nget my hair cut = đi cắt tóc',
    examples: [{ en: 'I had my tires changed yesterday.', vi: 'Hôm qua tôi đem xe đi thay lốp.' }, { en: 'You should have the brakes checked.', vi: 'Bạn nên đem xe đi kiểm tra phanh.' }, { en: 'She is getting her windshield repaired.', vi: 'Cô ấy đang nhờ người sửa kính chắn gió.' }], allow: ['have', 'had', 'get', 'getting', 'check'] });
  G({ id: 'g110', lessonNo: 110, title: 'despite, in spite of', pattern: 'despite / in spite of + danh từ / V-ing · although + câu',
    explain: 'Nghĩa giống although (mặc dù) nhưng sau đó là danh từ hoặc V-ing, không phải cả câu. Không viết despite of.',
    tip: 'although it rained = mặc dù trời mưa\ndespite the rain = bất chấp cơn mưa\nin spite of being tired = dù mệt',
    examples: [{ en: 'Despite the traffic, he arrived on time.', vi: 'Dù kẹt xe, anh ấy vẫn đến đúng giờ.' }, { en: 'In spite of the noise, many people live near the highway.', vi: 'Dù ồn, nhiều người vẫn sống gần đường cao tốc.' }, { en: 'Although the suburb is quiet, few residents like it.', vi: 'Mặc dù vùng ngoại ô yên tĩnh, ít cư dân thích nơi đó.' }], allow: ['despite', 'in spite of', 'although', 'noise', 'quiet'] });
  G({ id: 'g111', lessonNo: 111, title: 'Đuôi tạo tính từ', pattern: '-ful · -less · -able · -al · -ive · -ous · -y',
    explain: 'Nhìn đuôi từ để nhận ra tính từ. -ful là có, -less là không có, -able là có thể làm được.',
    tip: 'care → careful (cẩn thận) · careless (bất cẩn)\nafford → affordable · comfort → comfortable\nprofession → professional · expense → expensive\ndanger → dangerous · dirt → dirty',
    examples: [{ en: 'The tenant wants a comfortable and affordable room.', vi: 'Người thuê muốn một căn phòng thoải mái và giá vừa phải.' }, { en: 'The electrician was careful with the dangerous wires.', vi: 'Người thợ điện cẩn thận với những sợi dây nguy hiểm.' }, { en: 'The old furniture is useless.', vi: 'Đồ nội thất cũ đó vô dụng.' }], allow: ['comfortable', 'affordable', 'careful', 'dangerous', 'useless', 'professional'] });
  G({ id: 'g112', lessonNo: 112, title: 'would rather, prefer, had better', pattern: 'would rather + động từ (+ than) · prefer A to B · had better + động từ',
    explain: 'would rather và prefer nói thích hơn. had better = tốt hơn hết là nên, mang ý nhắc nhở. Phủ định: would rather not, had better not.',
    tip: "I'd rather walk than drive\nI prefer leather to plastic · I prefer to walk\nYou'd better go now = bạn nên đi ngay",
    examples: [{ en: 'I would rather buy fabric than leather.', vi: 'Tôi thích mua vải hơn mua da.' }, { en: 'She prefers this pattern to that one.', vi: 'Cô ấy thích hoa văn này hơn hoa văn kia.' }, { en: 'You had better ask a tailor.', vi: 'Tốt hơn hết bạn nên hỏi thợ may.' }], allow: ['would rather', 'prefer', 'had better', 'than'] });
  G({ id: 'g113', lessonNo: 113, title: 'should have, could have + V3', pattern: "should have + V3 (đáng lẽ nên) · shouldn't have + V3 · could have + V3 (đã có thể)",
    explain: 'Nói lại việc đã qua: tiếc vì không làm, trách vì đã làm, hoặc khả năng đã bỏ lỡ.',
    tip: "You should have told me = đáng lẽ bạn nên nói với tôi\nI shouldn't have eaten it = đáng lẽ tôi không nên ăn\nIt could have been worse = đã có thể tệ hơn",
    examples: [{ en: 'You should have peeled the potatoes first.', vi: 'Đáng lẽ bạn nên gọt vỏ khoai tây trước.' }, { en: "I shouldn't have eaten the rotten fruit.", vi: 'Đáng lẽ tôi không nên ăn trái cây thối.' }, { en: 'We could have grilled the fish.', vi: 'Đáng lẽ chúng ta đã có thể nướng cá.' }], allow: ['should have', 'could have', 'first', 'eaten'] });
  G({ id: 'g114', lessonNo: 114, title: 'wish (ước gì)', pattern: 'wish + quá khứ đơn (hiện tại) · wish + had + V3 (quá khứ)',
    explain: 'Ước điều trái với thực tế. Ước cho hiện tại thì lùi về quá khứ đơn, ước cho quá khứ thì dùng had + V3. If only mang ý mạnh hơn.',
    tip: 'I wish I could whistle (thật ra không biết)\nI wish I were taller\nI wish I had studied (thật ra đã không học)',
    examples: [{ en: 'I wish I could whistle.', vi: 'Ước gì tôi biết huýt sáo.' }, { en: "She wishes she didn't sneeze so much.", vi: 'Cô ấy ước mình đừng hắt hơi nhiều như vậy.' }, { en: 'I wish I had waved to him.', vi: 'Ước gì lúc đó tôi đã vẫy tay chào anh ấy.' }], allow: ['wish', 'could', 'had', 'if only'] });
  G({ id: 'g115', lessonNo: 115, title: 'Tương lai hoàn thành', pattern: 'will have + V3 · by + mốc tương lai',
    explain: 'Nói việc sẽ xong trước một thời điểm trong tương lai. Hầu như luôn có by hoặc by the time.',
    tip: "By noon, we will have finished = trước trưa chúng ta sẽ xong\nby the time you come (hiện tại đơn), I will have left\nwon't have + V3",
    examples: [{ en: 'By noon, we will have reached the summit.', vi: 'Đến trưa, chúng tôi sẽ lên tới đỉnh núi.' }, { en: 'The explorers will have crossed the wilderness by June.', vi: 'Đến tháng Sáu, các nhà thám hiểm sẽ vượt qua vùng hoang dã.' }, { en: 'By the time you wake up, he will have left the trail.', vi: 'Khi bạn thức dậy thì anh ấy đã rời đường mòn rồi.' }], allow: ['will', 'have', 'by the time', 'reach', 'cross', 'noon', 'wake up'] });
})();
