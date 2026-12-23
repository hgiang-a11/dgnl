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
})();
