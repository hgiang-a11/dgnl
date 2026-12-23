/*
 * CẤP A2 – TIỀN TRUNG CẤP (bài 26–55). Tạo tự động bởi scripts/build-content.mjs từ data/excel.json và data/noi-dung/ — không sửa tay.
 */
(function () {
  const D = (window.COURSE_DATA = window.COURSE_DATA || { lessons: [], grammar: [] });
  const W = (en, vi, ipa, emoji, exEn, exVi, enCh, viCh) => ({ en, vi, ipa, emoji, ex: { en: exEn, vi: exVi, enChunks: enCh, viChunks: viCh } });
  const L = (no, title, icon, grammarId, words, more) => D.lessons.push({
    id: 'A2-' + String(no).padStart(2, '0'), no, phase: 'A2', title, icon, grammarId, words,
    extra: more.extra || [], dialog: more.dialog, ask: more.ask, review: !!more.review,
  });
  const G = (g) => D.grammar.push(g);

  L(26, 'Con người', '🧑', 'g26', [
    W('man', 'đàn ông', '/mæn/', '👨', 'That man is my teacher.', 'Người đàn ông đó là thầy giáo của tôi.', ['That man', 'is', 'my teacher.'], ['Người đàn ông đó', 'là', 'thầy giáo của tôi.']),
    W('woman', 'phụ nữ', '/ˈwʊmən/', '👩', 'The woman in the red coat is a nurse.', 'Người phụ nữ mặc áo khoác đỏ là y tá.', ['The woman', 'in the red coat', 'is a nurse.'], ['Người phụ nữ', 'mặc áo khoác đỏ', 'là y tá.']),
    W('boy', 'con trai, cậu bé', '/bɔɪ/', '👦', 'The boy is playing with his dog.', 'Cậu bé đang chơi với con chó của mình.', ['The boy', 'is playing', 'with his dog.'], ['Cậu bé', 'đang chơi', 'với con chó của mình.']),
    W('girl', 'con gái, cô bé', '/ɡɜːrl/', '👧', 'That girl is reading a book.', 'Cô bé đó đang đọc một quyển sách.', ['That girl', 'is reading', 'a book.'], ['Cô bé đó', 'đang đọc', 'một quyển sách.']),
    W('child', 'trẻ em, đứa trẻ', '/tʃaɪld/', '🧒', 'The child wants some milk.', 'Đứa trẻ muốn uống một ít sữa.', ['The child', 'wants', 'some milk.'], ['Đứa trẻ', 'muốn uống', 'một ít sữa.']),
    W('adult', 'người lớn', '/ˈædəlt/', '🧑', 'Adults drink coffee, and children drink milk.', 'Người lớn uống cà phê, còn trẻ em uống sữa.', ['Adults drink', 'coffee,', 'and children drink milk.'], ['Người lớn uống', 'cà phê,', 'còn trẻ em uống sữa.']),
    W('people', 'mọi người, người ta', '/ˈpiːpl/', '👥', 'There are five people in my family.', 'Có năm người trong gia đình tôi.', ['There are', 'five people', 'in my family.'], ['Có', 'năm người', 'trong gia đình tôi.']),
    W('neighbor', 'hàng xóm', '/ˈneɪbər/', '🏘️', 'Our neighbor has two cats.', 'Hàng xóm của chúng tôi có hai con mèo.', ['Our neighbor', 'has', 'two cats.'], ['Hàng xóm của chúng tôi', 'có', 'hai con mèo.']),
    W('guest', 'khách mời, khách', '/ɡest/', '🎁', 'We have a guest for dinner.', 'Nhà tôi có khách đến ăn tối.', ['We have', 'a guest', 'for dinner.'], ['Nhà tôi', 'có khách', 'đến ăn tối.']),
    W('stranger', 'người lạ', '/ˈstreɪndʒər/', '🕵️', 'There is a stranger at the door.', 'Có một người lạ ở cửa.', ['There is', 'a stranger', 'at the door.'], ['Có', 'một người lạ', 'ở cửa.']),
  ], {
    extra: ["'s"],
    dialog: [['A', 'Who is that man?', 'Người đàn ông kia là ai vậy?'], ['B', "He is Lan's father.", 'Đó là bố của Lan.'], ['A', 'And the boy with the dog?', 'Còn cậu bé dắt chó kia?'], ['B', "He is my neighbor's son.", 'Cậu ấy là con trai hàng xóm nhà mình.']],
    ask: { q: 'Who is your neighbor?', vi: 'Hàng xóm của bạn là ai?', sample: "My neighbor is a teacher. My neighbor's name is Mai. She is kind." },
  });

  L(27, 'Tính chất đồ vật', '📦', 'g27', [
    W('big', 'to, lớn', '/bɪɡ/', '🐘', 'This couch is bigger than my bed.', 'Cái ghế sofa này to hơn giường của tôi.', ['This couch', 'is bigger than', 'my bed.'], ['Cái ghế sofa này', 'to hơn', 'giường của tôi.']),
    W('small', 'nhỏ, bé', '/smɔːl/', '🐜', "The baby's hands are small.", 'Bàn tay em bé nhỏ xíu.', ["The baby's hands", 'are small.'], ['Bàn tay em bé', 'nhỏ xíu.']),
    W('new', 'mới', '/nuː/', '🆕', 'I have a new phone.', 'Tôi có một chiếc điện thoại mới.', ['I have', 'a new phone.'], ['Tôi có', 'một chiếc điện thoại mới.']),
    W('heavy', 'nặng', '/ˈhevi/', '🏋️', 'Today my school bag is heavy.', 'Hôm nay cặp sách của tôi nặng lắm.', ['Today', 'my school bag', 'is heavy.'], ['Hôm nay', 'cặp sách của tôi', 'nặng lắm.']),
    W('light', 'nhẹ; sáng', '/laɪt/', '🪶', 'The book is thin and light.', 'Quyển sách mỏng và nhẹ.', ['The book', 'is thin', 'and light.'], ['Quyển sách', 'mỏng', 'và nhẹ.']),
    W('full', 'đầy; no', '/fʊl/', '🚌', 'The bus is full today.', 'Hôm nay xe buýt đầy khách.', ['The bus', 'is full', 'today.'], ['Hôm nay', 'xe buýt', 'đầy khách.']),
    W('empty', 'trống rỗng', '/ˈempti/', '🫙', 'The fridge is empty.', 'Tủ lạnh trống rỗng.', ['The fridge', 'is empty.'], ['Tủ lạnh', 'trống rỗng.']),
    W('dirty', 'bẩn', '/ˈdɜːrti/', '🧦', 'Your socks are dirty.', 'Tất của bạn bẩn rồi.', ['Your socks', 'are dirty.'], ['Tất của bạn', 'bẩn rồi.']),
    W('dry', 'khô', '/draɪ/', '🌵', 'My clothes are dry now.', 'Quần áo của tôi giờ đã khô.', ['My clothes', 'are dry', 'now.'], ['Quần áo của tôi', 'giờ', 'đã khô.']),
    W('wet', 'ướt', '/wet/', '💧', 'It is raining, and my hair is wet.', 'Trời đang mưa, tóc tôi bị ướt.', ['It is raining,', 'and my hair', 'is wet.'], ['Trời đang mưa,', 'tóc tôi', 'bị ướt.']),
  ], {
    extra: ['than', 'more', 'better', 'worse'],
    dialog: [['A', 'Is this your new bag?', 'Đây là túi mới của bạn à?'], ['B', 'Yes. It is bigger than my old bag.', 'Ừ. Nó to hơn cái túi cũ của mình.'], ['A', 'Is it heavy?', 'Nó có nặng không?'], ['B', 'No, it is light. It is empty now!', 'Không, nhẹ lắm. Giờ nó đang trống không mà!']],
    ask: { q: 'Is your phone new or old?', vi: 'Điện thoại của bạn mới hay cũ?', sample: "My phone is new. It is bigger than my mother's phone." },
  });

  L(28, 'Trong bếp', '🍴', 'g28', [
    W('kitchen', 'nhà bếp', '/ˈkɪtʃn/', '🍳', 'My mother is cooking in the kitchen.', 'Mẹ tôi đang nấu ăn trong bếp.', ['My mother', 'is cooking', 'in the kitchen.'], ['Mẹ tôi', 'đang nấu ăn', 'trong bếp.']),
    W('knife', 'con dao', '/naɪf/', '🔪', "Don't play with the knife!", 'Đừng nghịch con dao!', ["Don't play", 'with the knife!'], ['Đừng nghịch', 'con dao!']),
    W('fork', 'cái nĩa', '/fɔːrk/', '🍴', 'I eat cake with a fork.', 'Tôi ăn bánh ngọt bằng nĩa.', ['I eat cake', 'with a fork.'], ['Tôi ăn bánh ngọt', 'bằng nĩa.']),
    W('spoon', 'cái thìa, muỗng', '/spuːn/', '🥄', 'The baby is playing with a spoon.', 'Em bé đang chơi với cái thìa.', ['The baby', 'is playing', 'with a spoon.'], ['Em bé', 'đang chơi', 'với cái thìa.']),
    W('plate', 'cái đĩa', '/pleɪt/', '🍽️', 'There is some cake on the plate.', 'Có ít bánh ngọt trên đĩa.', ['There is', 'some cake', 'on the plate.'], ['Có', 'ít bánh ngọt', 'trên đĩa.']),
    W('bowl', 'cái bát, tô', '/boʊl/', '🥣', 'I want a big bowl of soup.', 'Tôi muốn một bát to đầy súp.', ['I want', 'a big bowl', 'of soup.'], ['Tôi muốn', 'một bát to', 'đầy súp.']),
    W('cup', 'cái tách, cốc', '/kʌp/', '☕', 'He is drinking a cup of tea.', 'Anh ấy đang uống một tách trà.', ['He is drinking', 'a cup', 'of tea.'], ['Anh ấy đang uống', 'một tách', 'trà.']),
    W('glass', 'cái ly; thủy tinh', '/ɡlæs/', '🥛', 'A glass of water, please.', 'Cho tôi một ly nước.', ['A glass', 'of water,', 'please.'], ['Cho tôi', 'một ly', 'nước.']),
    W('bottle', 'cái chai', '/ˈbɑːtl/', '🍾', 'The water bottle is empty.', 'Chai nước cạn rồi.', ['The water bottle', 'is empty.'], ['Chai nước', 'cạn rồi.']),
    W('oven', 'lò nướng', '/ˈʌvn/', '🔥', 'The chicken is in the oven.', 'Gà đang ở trong lò nướng.', ['The chicken', 'is in the oven.'], ['Gà', 'đang ở trong lò nướng.']),
  ], {
    extra: ["let's", "don't"],
    dialog: [['A', "I am hungry. Let's cook dinner!", 'Mình đói rồi. Mình nấu bữa tối đi!'], ['B', 'Yes! Wash the vegetables, please.', 'Ừ! Bạn rửa rau giúp mình nhé.'], ['A', 'Where is the big knife?', 'Con dao to ở đâu?'], ['B', "It is in the kitchen. Don't run with it!", 'Ở trong bếp ấy. Đừng cầm dao chạy nhé!']],
    ask: { q: 'What is in your kitchen?', vi: 'Trong bếp nhà bạn có gì?', sample: 'There is a fridge and an oven. There are plates, cups and glasses.' },
  });

  L(29, 'Các phần của ngôi nhà', '🏡', 'g29', [
    W('bedroom', 'phòng ngủ', '/ˈbedruːm/', '🛏️', 'My bedroom is small but warm.', 'Phòng ngủ của tôi nhỏ nhưng ấm.', ['My bedroom', 'is small', 'but warm.'], ['Phòng ngủ của tôi', 'nhỏ', 'nhưng ấm.']),
    W('bathroom', 'phòng tắm', '/ˈbæθruːm/', '🛁', 'The bathroom is next to the kitchen.', 'Phòng tắm ở cạnh nhà bếp.', ['The bathroom', 'is next to', 'the kitchen.'], ['Phòng tắm', 'ở cạnh', 'nhà bếp.']),
    W('living room', 'phòng khách', '/ˈlɪvɪŋ ruːm/', '🛋️', 'We watch movies in the living room.', 'Chúng tôi xem phim trong phòng khách.', ['We watch movies', 'in the living room.'], ['Chúng tôi xem phim', 'trong phòng khách.']),
    W('garden', 'khu vườn', '/ˈɡɑːrdn/', '🌷', 'My grandfather is sitting in the garden.', 'Ông tôi đang ngồi trong vườn.', ['My grandfather', 'is sitting', 'in the garden.'], ['Ông tôi', 'đang ngồi', 'trong vườn.']),
    W('wall', 'bức tường', '/wɔːl/', '🧱', 'The wall behind the bed is blue.', 'Bức tường phía sau giường màu xanh.', ['The wall', 'behind the bed', 'is blue.'], ['Bức tường', 'phía sau giường', 'màu xanh.']),
    W('floor', 'sàn nhà; tầng', '/flɔːr/', '🪵', 'The cat is sleeping on the floor.', 'Con mèo đang ngủ trên sàn nhà.', ['The cat', 'is sleeping', 'on the floor.'], ['Con mèo', 'đang ngủ', 'trên sàn nhà.']),
    W('roof', 'mái nhà', '/ruːf/', '🏠', 'There is a bird on the roof.', 'Có một con chim trên mái nhà.', ['There is', 'a bird', 'on the roof.'], ['Có', 'một con chim', 'trên mái nhà.']),
    W('stairs', 'cầu thang', '/sterz/', '🪜', "Don't run on the stairs.", 'Đừng chạy trên cầu thang.', ["Don't run", 'on the stairs.'], ['Đừng chạy', 'trên cầu thang.']),
    W('key', 'chìa khóa', '/kiː/', '🔑', 'The key is under the book.', 'Chìa khóa ở dưới quyển sách.', ['The key', 'is under', 'the book.'], ['Chìa khóa', 'ở dưới', 'quyển sách.']),
    W('mirror', 'cái gương', '/ˈmɪrər/', '🪞', 'She is looking at her hair in the mirror.', 'Cô ấy đang ngắm tóc mình trong gương.', ['She is looking at', 'her hair', 'in the mirror.'], ['Cô ấy đang ngắm', 'tóc mình', 'trong gương.']),
  ], {
    extra: ['next to', 'between', 'behind', 'in front of', 'under', 'above'],
    dialog: [['A', 'Where is the bathroom?', 'Phòng tắm ở đâu vậy?'], ['B', 'It is next to my bedroom, behind the stairs.', 'Ở cạnh phòng ngủ của mình, phía sau cầu thang.'], ['A', 'Is there a mirror in the bathroom?', 'Trong phòng tắm có gương không?'], ['B', 'Yes, it is on the wall, next to the window.', 'Có, ở trên tường, cạnh cửa sổ.']],
    ask: { q: 'Where is your bedroom?', vi: 'Phòng ngủ của bạn ở đâu?', sample: 'My bedroom is between the living room and the bathroom.' },
  });

  L(30, 'Vệ sinh cá nhân', '🧼', 'g30', [
    W('shower', 'vòi sen; việc tắm vòi sen', '/ˈʃaʊər/', '🚿', 'I have a shower in the morning.', 'Tôi tắm vòi sen vào buổi sáng.', ['I have a shower', 'in the morning.'], ['Tôi tắm vòi sen', 'vào buổi sáng.']),
    W('soap', 'xà phòng', '/soʊp/', '🧼', 'Wash your hands with soap.', 'Hãy rửa tay bằng xà phòng.', ['Wash your hands', 'with soap.'], ['Hãy rửa tay', 'bằng xà phòng.']),
    W('towel', 'khăn tắm', '/ˈtaʊəl/', '🧖', 'The towel behind the door is dry.', 'Khăn tắm phía sau cửa khô rồi.', ['The towel', 'behind the door', 'is dry.'], ['Khăn tắm', 'phía sau cửa', 'khô rồi.']),
    W('toothbrush', 'bàn chải đánh răng', '/ˈtuːθbrəʃ/', '🪥', 'My toothbrush is blue.', 'Bàn chải đánh răng của tôi màu xanh.', ['My toothbrush', 'is blue.'], ['Bàn chải đánh răng của tôi', 'màu xanh.']),
    W('toothpaste', 'kem đánh răng', '/ˈtuːθpeɪst/', '🦷', "There isn't any toothpaste.", 'Không còn chút kem đánh răng nào.', ["There isn't", 'any toothpaste.'], ['Không còn', 'chút kem đánh răng nào.']),
    W('toilet', 'nhà vệ sinh, bồn cầu', '/ˈtɔɪlət/', '🚽', 'The toilet is next to the stairs.', 'Nhà vệ sinh ở cạnh cầu thang.', ['The toilet', 'is next to', 'the stairs.'], ['Nhà vệ sinh', 'ở cạnh', 'cầu thang.']),
    W('comb', 'cái lược', '/koʊm/', '💇', 'There is a comb in my bag.', 'Có một cái lược trong túi của tôi.', ['There is', 'a comb', 'in my bag.'], ['Có', 'một cái lược', 'trong túi của tôi.']),
    W('shampoo', 'dầu gội đầu', '/ʃæmˈpuː/', '🧴', 'This shampoo is good for dry hair.', 'Dầu gội này tốt cho tóc khô.', ['This shampoo', 'is good', 'for dry hair.'], ['Dầu gội này', 'tốt', 'cho tóc khô.']),
    W('bathtub', 'bồn tắm', '/ˈbæθtəb/', '🛁', 'The dog is sitting in the bathtub.', 'Con chó đang ngồi trong bồn tắm.', ['The dog', 'is sitting', 'in the bathtub.'], ['Con chó', 'đang ngồi', 'trong bồn tắm.']),
    W('tissue', 'khăn giấy', '/ˈtɪʃuː/', '🤧', 'Do you have a tissue?', 'Bạn có khăn giấy không?', ['Do you have', 'a tissue?'], ['Bạn có', 'khăn giấy không?']),
  ], {
    extra: ['always', 'usually', 'often', 'sometimes', 'never'],
    dialog: [['A', 'When do you usually have a shower?', 'Bạn thường tắm lúc nào?'], ['B', 'I always have a shower in the morning. And you?', 'Mình luôn tắm vào buổi sáng. Còn bạn?'], ['A', 'I usually have a shower in the evening.', 'Mình thường tắm vào buổi tối.'], ['B', 'Do you often wash your hair?', 'Bạn có hay gội đầu không?'], ['A', "Yes, but sometimes there isn't any shampoo!", 'Có, nhưng đôi khi lại hết dầu gội!']],
    ask: { q: 'When do you usually have a shower?', vi: 'Bạn thường tắm vào lúc nào?', sample: 'I usually have a shower in the evening. I never have a cold shower.' },
  });

  L(31, 'Rau củ', '🥕', 'g31', [
    W('potato', 'khoai tây', '/pəˈteɪtoʊ/', '🥔', 'My brother likes hot potatoes.', 'Em trai tôi thích khoai tây nóng.', ['My brother', 'likes', 'hot potatoes.'], ['Em trai tôi', 'thích', 'khoai tây nóng.']),
    W('tomato', 'cà chua', '/təˈmeɪtoʊ/', '🍅', 'How many tomatoes do you want?', 'Bạn muốn bao nhiêu quả cà chua?', ['How many tomatoes', 'do you want?'], ['Bạn muốn', 'bao nhiêu quả cà chua?']),
    W('carrot', 'cà rốt', '/ˈkærət/', '🥕', 'The rabbit is eating a carrot.', 'Con thỏ đang ăn cà rốt.', ['The rabbit', 'is eating', 'a carrot.'], ['Con thỏ', 'đang ăn', 'cà rốt.']),
    W('onion', 'hành tây', '/ˈʌnjən/', '🧅', "I don't like onions in my soup.", 'Tôi không thích có hành tây trong món súp.', ["I don't like", 'onions', 'in my soup.'], ['Tôi không thích', 'có hành tây', 'trong món súp.']),
    W('corn', 'ngô, bắp', '/kɔːrn/', '🌽', 'There is some corn on the plate.', 'Có ít ngô trên đĩa.', ['There is', 'some corn', 'on the plate.'], ['Có', 'ít ngô', 'trên đĩa.']),
    W('mushroom', 'nấm', '/ˈmʌʃruːm/', '🍄', 'This soup has many mushrooms.', 'Món súp này có nhiều nấm.', ['This soup', 'has', 'many mushrooms.'], ['Món súp này', 'có', 'nhiều nấm.']),
    W('cucumber', 'dưa chuột, dưa leo', '/ˈkjuːkəmbər/', '🥒', 'We eat cucumbers in summer.', 'Chúng tôi ăn dưa chuột vào mùa hè.', ['We eat', 'cucumbers', 'in summer.'], ['Chúng tôi ăn', 'dưa chuột', 'vào mùa hè.']),
    W('garlic', 'tỏi', '/ˈɡɑːrlɪk/', '🧄', "There isn't much garlic in the kitchen.", 'Không còn nhiều tỏi trong bếp.', ["There isn't", 'much garlic', 'in the kitchen.'], ['Không còn', 'nhiều tỏi', 'trong bếp.']),
    W('pepper', 'hạt tiêu; ớt chuông', '/ˈpepər/', '🌶️', 'Do you want some pepper on your egg?', 'Bạn có muốn rắc chút tiêu lên trứng không?', ['Do you want', 'some pepper', 'on your egg?'], ['Bạn có muốn', 'rắc chút tiêu', 'lên trứng không?']),
    W('bean', 'hạt đậu', '/biːn/', '🫘', 'My mother is washing the beans.', 'Mẹ tôi đang rửa đậu.', ['My mother', 'is washing', 'the beans.'], ['Mẹ tôi', 'đang rửa', 'đậu.']),
  ], {
    extra: ['much', 'many'],
    dialog: [['A', "Let's cook vegetable soup! How many carrots do we have?", 'Mình nấu súp rau đi! Nhà mình có mấy củ cà rốt?'], ['B', "Three carrots, but there aren't many potatoes.", 'Ba củ, nhưng không còn nhiều khoai tây.'], ['A', 'How much garlic do you want?', 'Bạn muốn bao nhiêu tỏi?'], ['B', 'Not much, please!', 'Ít thôi nhé!']],
    ask: { q: 'Do you eat many vegetables?', vi: 'Bạn có ăn nhiều rau không?', sample: "Yes, I do. I like carrots and corn, but I don't eat much garlic." },
  });

  L(32, 'Trái cây', '🍇', 'g32', [
    W('grape', 'quả nho', '/ɡreɪp/', '🍇', 'There are a few grapes in the bowl.', 'Có vài quả nho trong bát.', ['There are', 'a few grapes', 'in the bowl.'], ['Có', 'vài quả nho', 'trong bát.']),
    W('lemon', 'quả chanh vàng', '/ˈlemən/', '🍋', 'I want a little lemon in my tea.', 'Tôi muốn thêm chút chanh vào trà.', ['I want', 'a little lemon', 'in my tea.'], ['Tôi muốn', 'thêm chút chanh', 'vào trà.']),
    W('mango', 'quả xoài', '/ˈmæŋɡoʊ/', '🥭', 'There are a lot of mangoes at the market.', 'Có rất nhiều xoài ở chợ.', ['There are', 'a lot of mangoes', 'at the market.'], ['Có', 'rất nhiều xoài', 'ở chợ.']),
    W('strawberry', 'quả dâu tây', '/ˈstrɔːberi/', '🍓', 'She likes strawberry cake.', 'Cô ấy thích bánh dâu tây.', ['She likes', 'strawberry cake.'], ['Cô ấy thích', 'bánh dâu tây.']),
    W('pineapple', 'quả dứa, thơm', '/ˈpaɪnæpl/', '🍍', 'This pineapple is bigger than my head!', 'Quả dứa này to hơn cả đầu tôi!', ['This pineapple', 'is bigger than', 'my head!'], ['Quả dứa này', 'to hơn', 'cả đầu tôi!']),
    W('watermelon', 'quả dưa hấu', '/ˈwɔːtərmelən/', '🍉', 'We eat a lot of watermelon in summer.', 'Chúng tôi ăn rất nhiều dưa hấu vào mùa hè.', ['We eat', 'a lot of watermelon', 'in summer.'], ['Chúng tôi ăn', 'rất nhiều dưa hấu', 'vào mùa hè.']),
    W('peach', 'quả đào', '/piːtʃ/', '🍑', 'These peaches are cheaper today.', 'Mấy quả đào này hôm nay rẻ hơn.', ['These peaches', 'are cheaper', 'today.'], ['Mấy quả đào này', 'hôm nay', 'rẻ hơn.']),
    W('coconut', 'quả dừa', '/ˈkoʊkənʌt/', '🥥', 'He is drinking coconut water.', 'Anh ấy đang uống nước dừa.', ['He is drinking', 'coconut water.'], ['Anh ấy đang uống', 'nước dừa.']),
    W('pear', 'quả lê', '/per/', '🍐', 'There is a pear on the table.', 'Có một quả lê trên bàn.', ['There is', 'a pear', 'on the table.'], ['Có', 'một quả lê', 'trên bàn.']),
    W('cherry', 'quả anh đào', '/ˈtʃeri/', '🍒', 'The cherry on the cake is red.', 'Quả anh đào trên bánh màu đỏ.', ['The cherry', 'on the cake', 'is red.'], ['Quả anh đào', 'trên bánh', 'màu đỏ.']),
  ], {
    extra: ['a lot of', 'a few', 'a little'],
    dialog: [['A', 'I have a lot of strawberries! Do you want some?', 'Mình có rất nhiều dâu tây! Bạn ăn không?'], ['B', 'Yes, a few, please.', 'Có, cho mình vài quả nhé.'], ['A', 'Do you want some juice too?', 'Bạn uống nước ép nữa không?'], ['B', 'A little, please. Thank you!', 'Một chút thôi. Cảm ơn bạn!']],
    ask: { q: 'What fruit do you like?', vi: 'Bạn thích trái cây nào?', sample: 'I like mangoes and grapes. I eat a lot of watermelon in summer.' },
  });

  L(33, 'Món ăn quen thuộc', '🍜', 'g33', [
    W('cheese', 'phô mai', '/tʃiːz/', '🧀', 'I would like some bread and cheese.', 'Tôi muốn một ít bánh mì và phô mai.', ['I would like', 'some bread', 'and cheese.'], ['Tôi muốn', 'một ít bánh mì', 'và phô mai.']),
    W('butter', 'bơ', '/ˈbʌtər/', '🧈', 'There is a little butter in the fridge.', 'Còn một chút bơ trong tủ lạnh.', ['There is', 'a little butter', 'in the fridge.'], ['Còn', 'một chút bơ', 'trong tủ lạnh.']),
    W('noodles', 'mì, bún, phở', '/ˈnuːdlz/', '🍜', 'We usually eat noodles for breakfast.', 'Chúng tôi thường ăn phở vào bữa sáng.', ['We usually eat', 'noodles', 'for breakfast.'], ['Chúng tôi thường ăn', 'phở', 'vào bữa sáng.']),
    W('pizza', 'bánh pizza', '/ˈpiːtsə/', '🍕', "Let's order a big pizza!", 'Mình gọi một cái pizza to đi!', ["Let's order", 'a big pizza!'], ['Mình gọi', 'một cái pizza to đi!']),
    W('beef', 'thịt bò', '/biːf/', '🥩', 'This restaurant has good beef.', 'Nhà hàng này có thịt bò ngon.', ['This restaurant', 'has', 'good beef.'], ['Nhà hàng này', 'có', 'thịt bò ngon.']),
    W('pork', 'thịt heo', '/pɔːrk/', '🥓', 'Pork is cheaper than beef.', 'Thịt heo rẻ hơn thịt bò.', ['Pork', 'is cheaper', 'than beef.'], ['Thịt heo', 'rẻ hơn', 'thịt bò.']),
    W('seafood', 'hải sản', '/ˈsiːfuːd/', '🦐', "My father doesn't eat seafood.", 'Bố tôi không ăn hải sản.', ['My father', "doesn't eat", 'seafood.'], ['Bố tôi', 'không ăn', 'hải sản.']),
    W('salad', 'món rau trộn', '/ˈsæləd/', '🥗', 'Would you like some salad?', 'Bạn có muốn ăn chút rau trộn không?', ['Would you like', 'some salad?'], ['Bạn có muốn', 'ăn chút rau trộn không?']),
    W('chocolate', 'sô-cô-la', '/ˈtʃɔːklət/', '🍫', 'My sister eats a lot of chocolate.', 'Em gái tôi ăn rất nhiều sô-cô-la.', ['My sister', 'eats a lot of', 'chocolate.'], ['Em gái tôi', 'ăn rất nhiều', 'sô-cô-la.']),
    W('ice cream', 'kem', '/aɪs kriːm/', '🍦', 'The children are eating ice cream.', 'Bọn trẻ đang ăn kem.', ['The children', 'are eating', 'ice cream.'], ['Bọn trẻ', 'đang ăn', 'kem.']),
  ], {
    extra: ['would', "i'd", 'order'],
    dialog: [['A', 'Good evening. Would you like to order?', 'Chào buổi tối. Anh chị muốn gọi món chưa ạ?'], ['B', 'Yes, please. I would like beef noodles.', 'Vâng. Cho tôi một phần phở bò.'], ['A', 'Would you like some tea?', 'Anh có muốn uống trà không ạ?'], ['B', 'No, thank you. I would like some water.', 'Không, cảm ơn. Cho tôi xin chút nước.']],
    ask: { q: 'What would you like to eat?', vi: 'Bạn muốn ăn gì?', sample: 'I would like a pizza with cheese and tomatoes. I would like some ice cream too.' },
  });

  L(34, 'Cơ thể người', '🧍', 'g34', [
    W('face', 'khuôn mặt', '/feɪs/', '😀', 'Wash your face with cold water.', 'Hãy rửa mặt bằng nước lạnh.', ['Wash your face', 'with cold water.'], ['Hãy rửa mặt', 'bằng nước lạnh.']),
    W('neck', 'cổ', '/nek/', '🧣', 'The cat has a white neck.', 'Con mèo có cái cổ trắng.', ['The cat', 'has', 'a white neck.'], ['Con mèo', 'có', 'cái cổ trắng.']),
    W('shoulder', 'vai', '/ˈʃoʊldər/', '💪', 'The bird is sitting on his shoulder.', 'Con chim đang đậu trên vai anh ấy.', ['The bird', 'is sitting', 'on his shoulder.'], ['Con chim', 'đang đậu', 'trên vai anh ấy.']),
    W('finger', 'ngón tay', '/ˈfɪŋɡər/', '☝️', 'The baby has ten small fingers.', 'Em bé có mười ngón tay nhỏ xíu.', ['The baby has', 'ten small fingers.'], ['Em bé có', 'mười ngón tay nhỏ xíu.']),
    W('knee', 'đầu gối', '/niː/', '🦵', "The boy's knee is dirty.", 'Đầu gối cậu bé bị bẩn.', ["The boy's knee", 'is dirty.'], ['Đầu gối cậu bé', 'bị bẩn.']),
    W('back', 'lưng; phía sau', '/bæk/', '🎒', 'The bag on his back is heavy.', 'Cái ba lô trên lưng anh ấy nặng lắm.', ['The bag', 'on his back', 'is heavy.'], ['Cái ba lô', 'trên lưng anh ấy', 'nặng lắm.']),
    W('tooth', 'răng', '/tuːθ/', '🦷', 'The baby has one tooth.', 'Em bé có một cái răng.', ['The baby', 'has', 'one tooth.'], ['Em bé', 'có', 'một cái răng.']),
    W('stomach', 'dạ dày, bụng', '/ˈstʌmək/', '🍽️', 'My stomach is empty, so I am hungry.', 'Bụng tôi trống rỗng nên tôi đói.', ['My stomach', 'is empty,', 'so I am hungry.'], ['Bụng tôi', 'trống rỗng', 'nên tôi đói.']),
    W('skin', 'da', '/skɪn/', '🧴', 'My skin is dry in winter.', 'Da tôi bị khô vào mùa đông.', ['My skin', 'is dry', 'in winter.'], ['Da tôi', 'bị khô', 'vào mùa đông.']),
    W('heart', 'trái tim', '/hɑːrt/', '❤️', 'She has a kind heart.', 'Cô ấy có một trái tim nhân hậu.', ['She has', 'a kind heart.'], ['Cô ấy có', 'một trái tim nhân hậu.']),
  ], {
    extra: ['and', 'but', 'so', 'because'],
    dialog: [['A', "Why are you sitting? Let's play!", 'Sao bạn lại ngồi thế? Mình chơi đi!'], ['B', 'I want to play, but my back is tired.', 'Mình cũng muốn chơi, nhưng lưng mình mỏi quá.'], ['A', 'Is it because your bag is heavy?', 'Có phải vì cặp bạn nặng không?'], ['B', 'Yes, so I am sitting and drinking juice.', 'Ừ, nên mình ngồi uống nước ép đây.']],
    ask: { q: 'Why do you wash your face in the morning?', vi: 'Vì sao bạn rửa mặt vào buổi sáng?', sample: 'I wash my face because I am tired, and the water is cold.' },
  });

  L(35, 'Đau ốm', '🤒', 'g35', [
    W('medicine', 'thuốc', '/ˈmedəsn/', '💊', 'The medicine is on the table.', 'Thuốc ở trên bàn.', ['The medicine', 'is on the table.'], ['Thuốc', 'ở trên bàn.']),
    W('fever', 'cơn sốt', '/ˈfiːvər/', '🤒', 'The child has a fever.', 'Đứa trẻ bị sốt.', ['The child', 'has', 'a fever.'], ['Đứa trẻ', 'bị', 'sốt.']),
    W('cough', 'ho', '/kɑːf/', '😷', 'My father coughs a lot at night.', 'Bố tôi ho nhiều vào ban đêm.', ['My father', 'coughs a lot', 'at night.'], ['Bố tôi', 'ho nhiều', 'vào ban đêm.']),
    W('headache', 'cơn đau đầu', '/ˈhedeɪk/', '🤕', "I have a headache, so I can't read.", 'Tôi bị đau đầu nên không đọc được.', ['I have', 'a headache,', "so I can't read."], ['Tôi bị', 'đau đầu', 'nên không đọc được.']),
    W('toothache', 'cơn đau răng', '/ˈtuːθeɪk/', '😖', "He has a toothache, so he can't eat.", 'Cậu ấy bị đau răng nên không ăn được.', ['He has', 'a toothache,', "so he can't eat."], ['Cậu ấy bị', 'đau răng', 'nên không ăn được.']),
    W('pain', 'cơn đau', '/peɪn/', '😣', 'I have a pain in my knee.', 'Tôi bị một cơn đau ở đầu gối.', ['I have', 'a pain', 'in my knee.'], ['Tôi bị', 'một cơn đau', 'ở đầu gối.']),
    W('rest', 'nghỉ ngơi', '/rest/', '🛌', 'You should rest at home today.', 'Hôm nay bạn nên nghỉ ngơi ở nhà.', ['You should rest', 'at home', 'today.'], ['Hôm nay', 'bạn nên nghỉ ngơi', 'ở nhà.']),
    W('healthy', 'khỏe mạnh', '/ˈhelθi/', '🥦', 'My grandfather is old but healthy.', 'Ông tôi già nhưng khỏe mạnh.', ['My grandfather', 'is old', 'but healthy.'], ['Ông tôi', 'già', 'nhưng khỏe mạnh.']),
    W('dentist', 'nha sĩ', '/ˈdentəst/', '🧑‍⚕️', 'The dentist is looking at my teeth.', 'Nha sĩ đang khám răng của tôi.', ['The dentist', 'is looking at', 'my teeth.'], ['Nha sĩ', 'đang khám', 'răng của tôi.']),
    W('appointment', 'cuộc hẹn (khám, gặp)', '/əˈpɔɪntmənt/', '📅', 'I have an appointment with the doctor.', 'Tôi có một cuộc hẹn với bác sĩ.', ['I have', 'an appointment', 'with the doctor.'], ['Tôi có', 'một cuộc hẹn', 'với bác sĩ.']),
  ], {
    extra: ['should', "shouldn't"],
    dialog: [['A', 'Are you sick, Nam?', 'Bạn ốm à, Nam?'], ['B', 'Yes, I have a fever and a headache.', 'Ừ, mình bị sốt và đau đầu.'], ['A', "You should call a doctor. You shouldn't go to school.", 'Bạn nên gọi bác sĩ. Bạn không nên đi học đâu.'], ['B', 'But we have an English test today!', 'Nhưng hôm nay mình có bài kiểm tra tiếng Anh!']],
    ask: { q: 'You have a headache. What should you do?', vi: 'Bạn bị đau đầu. Bạn nên làm gì?', sample: "I should rest and drink a lot of water. I shouldn't watch movies." },
  });

  L(36, 'Động vật hoang dã', '🦁', 'g36', [
    W('lion', 'sư tử', '/ˈlaɪən/', '🦁', 'The lion is the strongest animal in the zoo.', 'Sư tử là con vật khỏe nhất trong sở thú.', ['The lion', 'is the strongest animal', 'in the zoo.'], ['Sư tử', 'là con vật khỏe nhất', 'trong sở thú.']),
    W('tiger', 'con hổ', '/ˈtaɪɡər/', '🐯', 'That tiger has beautiful eyes.', 'Con hổ đó có đôi mắt đẹp.', ['That tiger', 'has', 'beautiful eyes.'], ['Con hổ đó', 'có', 'đôi mắt đẹp.']),
    W('elephant', 'con voi', '/ˈeləfənt/', '🐘', 'Elephants have big ears.', 'Voi có đôi tai to.', ['Elephants', 'have', 'big ears.'], ['Voi', 'có', 'đôi tai to.']),
    W('monkey', 'con khỉ', '/ˈmʌŋki/', '🐒', 'The monkey is eating a banana.', 'Con khỉ đang ăn chuối.', ['The monkey', 'is eating', 'a banana.'], ['Con khỉ', 'đang ăn', 'chuối.']),
    W('bear', 'con gấu', '/ber/', '🐻', 'Bears sleep a lot in winter.', 'Gấu ngủ rất nhiều vào mùa đông.', ['Bears', 'sleep a lot', 'in winter.'], ['Gấu', 'ngủ rất nhiều', 'vào mùa đông.']),
    W('wolf', 'chó sói', '/wʊlf/', '🐺', 'The wolf looks like a big dog.', 'Chó sói trông giống một con chó to.', ['The wolf', 'looks like', 'a big dog.'], ['Chó sói', 'trông giống', 'một con chó to.']),
    W('giraffe', 'hươu cao cổ', '/dʒəˈræf/', '🦒', 'The giraffe has the longest neck.', 'Hươu cao cổ có cái cổ dài nhất.', ['The giraffe', 'has', 'the longest neck.'], ['Hươu cao cổ', 'có', 'cái cổ dài nhất.']),
    W('kangaroo', 'chuột túi', '/ˌkæŋɡəˈruː/', '🦘', 'The kangaroo is jumping with its baby.', 'Chuột túi đang nhảy cùng con của nó.', ['The kangaroo', 'is jumping', 'with its baby.'], ['Chuột túi', 'đang nhảy', 'cùng con của nó.']),
    W('crocodile', 'cá sấu', '/ˈkrɑːkədaɪl/', '🐊', 'The crocodile is sleeping in the water.', 'Cá sấu đang ngủ dưới nước.', ['The crocodile', 'is sleeping', 'in the water.'], ['Cá sấu', 'đang ngủ', 'dưới nước.']),
    W('zebra', 'ngựa vằn', '/ˈziːbrə/', '🦓', 'Zebras are black and white.', 'Ngựa vằn có màu đen và trắng.', ['Zebras', 'are black', 'and white.'], ['Ngựa vằn', 'có màu đen', 'và trắng.']),
  ], {
    extra: ['the most', 'best', 'worst', 'zoo'],
    dialog: [['A', 'Look at that lion! It is sleeping.', 'Nhìn con sư tử kìa! Nó đang ngủ.'], ['B', 'It is the most beautiful animal in the zoo.', 'Nó là con vật đẹp nhất sở thú.'], ['A', 'I like the monkeys. They are the funniest.', 'Mình thích mấy con khỉ. Chúng vui nhộn nhất.'], ['B', "Don't open your bag! They want your banana!", 'Đừng mở túi! Chúng muốn lấy chuối của bạn đấy!']],
    ask: { q: 'What is the biggest animal in the zoo?', vi: 'Con vật nào to nhất trong sở thú?', sample: 'The elephant is the biggest animal. The giraffe is the tallest animal.' },
  });

  L(37, 'Côn trùng và động vật nhỏ', '🐝', 'g37', [
    W('bee', 'con ong', '/biː/', '🐝', 'The bee is as busy as my mother.', 'Con ong bận rộn như mẹ tôi.', ['The bee', 'is as busy as', 'my mother.'], ['Con ong', 'bận rộn như', 'mẹ tôi.']),
    W('ant', 'con kiến', '/ænt/', '🐜', 'There are a lot of ants on the cake!', 'Có rất nhiều kiến trên cái bánh!', ['There are', 'a lot of ants', 'on the cake!'], ['Có', 'rất nhiều kiến', 'trên cái bánh!']),
    W('butterfly', 'con bướm', '/ˈbʌtərflaɪ/', '🦋', 'The butterfly is as light as a tissue.', 'Con bướm nhẹ như một tờ khăn giấy.', ['The butterfly', 'is as light as', 'a tissue.'], ['Con bướm', 'nhẹ như', 'một tờ khăn giấy.']),
    W('spider', 'con nhện', '/ˈspaɪdər/', '🕷️', 'The spider is as big as my hand.', 'Con nhện to bằng bàn tay tôi.', ['The spider', 'is as big as', 'my hand.'], ['Con nhện', 'to bằng', 'bàn tay tôi.']),
    W('mosquito', 'con muỗi', '/məˈskiːtoʊ/', '🦟', 'There is a mosquito on your arm.', 'Có một con muỗi trên tay bạn.', ['There is', 'a mosquito', 'on your arm.'], ['Có', 'một con muỗi', 'trên tay bạn.']),
    W('frog', 'con ếch', '/frɑːɡ/', '🐸', 'The green frog is sitting in the rain.', 'Con ếch xanh đang ngồi dưới mưa.', ['The green frog', 'is sitting', 'in the rain.'], ['Con ếch xanh', 'đang ngồi', 'dưới mưa.']),
    W('mouse', 'con chuột', '/maʊs/', '🐭', 'The cat is watching the mouse.', 'Con mèo đang rình con chuột.', ['The cat', 'is watching', 'the mouse.'], ['Con mèo', 'đang rình', 'con chuột.']),
    W('turtle', 'con rùa', '/ˈtɜːrtl/', '🐢', 'The turtle is as old as my grandfather.', 'Con rùa già bằng ông tôi.', ['The turtle', 'is as old as', 'my grandfather.'], ['Con rùa', 'già bằng', 'ông tôi.']),
    W('worm', 'con giun, sâu', '/wɜːrm/', '🪱', 'The bird is eating a worm.', 'Con chim đang ăn một con giun.', ['The bird', 'is eating', 'a worm.'], ['Con chim', 'đang ăn', 'một con giun.']),
    W('snail', 'ốc sên', '/sneɪl/', '🐌', 'The snail is as small as my finger.', 'Con ốc sên nhỏ bằng ngón tay tôi.', ['The snail', 'is as small as', 'my finger.'], ['Con ốc sên', 'nhỏ bằng', 'ngón tay tôi.']),
  ], {
    extra: ['as'],
    dialog: [['A', 'Look! There is a spider on the wall!', 'Nhìn kìa! Có con nhện trên tường!'], ['B', "It isn't as big as the spider in my bathroom.", 'Nó không to bằng con nhện trong phòng tắm nhà mình.'], ['A', 'Are you scared of spiders?', 'Bạn có sợ nhện không?'], ['B', "No, I am not. But I don't like mosquitoes!", 'Không. Nhưng mình không thích muỗi!']],
    ask: { q: 'Are you scared of spiders?', vi: 'Bạn có sợ nhện không?', sample: "No, I am not. A spider is as small as a bean. But I don't like mosquitoes." },
  });

  L(38, 'Thiên nhiên', '🏞️', 'g38', [
    W('mountain', 'ngọn núi', '/ˈmaʊntn/', '⛰️', 'There is a small home on the mountain.', 'Có một ngôi nhà nhỏ trên núi.', ['There is', 'a small home', 'on the mountain.'], ['Có', 'một ngôi nhà nhỏ', 'trên núi.']),
    W('river', 'dòng sông', '/ˈrɪvər/', '🏞️', 'The river is near our school.', 'Dòng sông ở gần trường chúng tôi.', ['The river', 'is near', 'our school.'], ['Dòng sông', 'ở gần', 'trường chúng tôi.']),
    W('sea', 'biển', '/siː/', '🌊', 'The sea is very beautiful today.', 'Hôm nay biển rất đẹp.', ['The sea', 'is very beautiful', 'today.'], ['Hôm nay', 'biển', 'rất đẹp.']),
    W('beach', 'bãi biển', '/biːtʃ/', '🏖️', 'The children are playing on the beach.', 'Bọn trẻ đang chơi trên bãi biển.', ['The children', 'are playing', 'on the beach.'], ['Bọn trẻ', 'đang chơi', 'trên bãi biển.']),
    W('forest', 'khu rừng', '/ˈfɔːrəst/', '🌲', 'There are bears and wolves in the forest.', 'Có gấu và chó sói trong rừng.', ['There are', 'bears and wolves', 'in the forest.'], ['Có', 'gấu và chó sói', 'trong rừng.']),
    W('lake', 'hồ nước', '/leɪk/', '🦢', 'We can swim in this lake.', 'Chúng ta có thể bơi ở hồ này.', ['We can swim', 'in this lake.'], ['Chúng ta có thể bơi', 'ở hồ này.']),
    W('island', 'hòn đảo', '/ˈaɪlənd/', '🏝️', 'It is a very small island.', 'Đó là một hòn đảo rất nhỏ.', ['It is', 'a very small island.'], ['Đó là', 'một hòn đảo rất nhỏ.']),
    W('tree', 'cái cây', '/triː/', '🌳', 'The cat is sitting in the tree.', 'Con mèo đang ngồi trên cây.', ['The cat', 'is sitting', 'in the tree.'], ['Con mèo', 'đang ngồi', 'trên cây.']),
    W('flower', 'bông hoa', '/ˈflaʊər/', '🌼', 'My mother likes red flowers.', 'Mẹ tôi thích hoa màu đỏ.', ['My mother', 'likes', 'red flowers.'], ['Mẹ tôi', 'thích', 'hoa màu đỏ.']),
    W('grass', 'cỏ', '/ɡræs/', '🌱', 'The cows are eating the grass.', 'Đàn bò đang ăn cỏ.', ['The cows', 'are eating', 'the grass.'], ['Đàn bò', 'đang ăn', 'cỏ.']),
  ], {
    extra: ['near', 'very'],
    dialog: [['A', 'Do you like the sea or the mountains?', 'Bạn thích biển hay núi?'], ['B', 'I like the sea. It is near my home.', 'Mình thích biển. Biển ở gần nhà mình.'], ['A', 'Is there a beach there?', 'Ở đó có bãi tắm không?'], ['B', 'Yes, there is a beach. The beach is very long.', 'Có, có một bãi biển. Bãi biển ấy rất dài.']],
    ask: { q: 'Do you like the sea or the mountains?', vi: 'Bạn thích biển hay núi?', sample: 'I like the mountains. There are trees, flowers and a river. The river is very cold.' },
  });

  L(39, 'Bầu trời và thời tiết', '⛈️', 'g39', [
    W('weather', 'thời tiết', '/ˈweðər/', '🌤️', 'The weather will be hot tomorrow.', 'Ngày mai thời tiết sẽ nóng.', ['The weather', 'will be hot', 'tomorrow.'], ['Ngày mai', 'thời tiết', 'sẽ nóng.']),
    W('sky', 'bầu trời', '/skaɪ/', '🌌', "There isn't a cloud in the sky.", 'Không có một gợn mây trên trời.', ["There isn't", 'a cloud', 'in the sky.'], ['Không có', 'một gợn mây', 'trên trời.']),
    W('star', 'ngôi sao', '/stɑːr/', '⭐', 'There are a lot of stars in the sky.', 'Có rất nhiều ngôi sao trên bầu trời.', ['There are', 'a lot of stars', 'in the sky.'], ['Có', 'rất nhiều ngôi sao', 'trên bầu trời.']),
    W('moon', 'mặt trăng', '/muːn/', '🌙', 'Look! The moon is very big.', 'Nhìn kìa! Mặt trăng to quá.', ['Look!', 'The moon', 'is very big.'], ['Nhìn kìa!', 'Mặt trăng', 'to quá.']),
    W('storm', 'cơn bão', '/stɔːrm/', '🌪️', 'There will be a storm in the evening.', 'Buổi tối sẽ có một cơn bão.', ['There will be', 'a storm', 'in the evening.'], ['Buổi tối', 'sẽ có', 'một cơn bão.']),
    W('fog', 'sương mù', '/fɑːɡ/', '🌫️', 'There is a lot of fog in the morning.', 'Buổi sáng có rất nhiều sương mù.', ['There is', 'a lot of fog', 'in the morning.'], ['Buổi sáng', 'có', 'rất nhiều sương mù.']),
    W('lightning', 'tia chớp, sét', '/ˈlaɪtnɪŋ/', '⚡', 'My dog is scared of lightning.', 'Con chó của tôi sợ tia chớp.', ['My dog', 'is scared of', 'lightning.'], ['Con chó của tôi', 'sợ', 'tia chớp.']),
    W('thunder', 'tiếng sấm', '/ˈθʌndər/', '⛈️', 'Listen! That is thunder. It will rain.', 'Nghe kìa! Tiếng sấm đấy. Trời sẽ mưa.', ['Listen!', 'That is thunder.', 'It will rain.'], ['Nghe kìa!', 'Tiếng sấm đấy.', 'Trời sẽ mưa.']),
    W('temperature', 'nhiệt độ', '/ˈtemprətʃər/', '🌡️', 'What is the temperature today?', 'Hôm nay nhiệt độ là bao nhiêu?', ['What is', 'the temperature', 'today?'], ['Hôm nay', 'nhiệt độ', 'là bao nhiêu?']),
    W('umbrella', 'cái ô, dù', '/ʌmˈbrelə/', '☂️', "It is raining, but I don't have an umbrella.", 'Trời đang mưa mà tôi không có cái ô nào.', ['It is raining,', "but I don't have", 'an umbrella.'], ['Trời đang mưa', 'mà tôi không có', 'cái ô nào.']),
  ], {
    extra: ['will', "won't", 'be'],
    dialog: [['A', 'Look at the sky! There will be a storm.', 'Nhìn trời kìa! Sẽ có bão đấy.'], ['B', 'But my umbrella is at home!', 'Nhưng ô của mình để ở nhà rồi!'], ['A', 'I have a big umbrella. We will walk home with it.', 'Mình có cái ô to đây. Mình sẽ cùng đi về bằng nó.'], ['B', "Thank you! Now I won't be wet.", 'Cảm ơn bạn! Thế là mình không bị ướt rồi.']],
    ask: { q: 'Will it rain tomorrow?', vi: 'Ngày mai trời có mưa không?', sample: "No, it won't rain tomorrow. The weather will be hot and dry." },
  });

  L(40, 'Địa điểm trong thành phố', '🏙️', 'g40', [
    W('bridge', 'cây cầu', '/brɪdʒ/', '🌉', 'The bridge is above the river.', 'Cây cầu ở phía trên dòng sông.', ['The bridge', 'is above', 'the river.'], ['Cây cầu', 'ở phía trên', 'dòng sông.']),
    W('church', 'nhà thờ', '/tʃɜːrtʃ/', '⛪', 'There was an old church near the park.', 'Ngày trước có một nhà thờ cổ gần công viên.', ['There was', 'an old church', 'near the park.'], ['Ngày trước có', 'một nhà thờ cổ', 'gần công viên.']),
    W('museum', 'bảo tàng', '/mjuˈziːəm/', '🏛️', "The museum opens at nine o'clock.", 'Bảo tàng mở cửa lúc chín giờ.', ['The museum', 'opens', "at nine o'clock."], ['Bảo tàng', 'mở cửa', 'lúc chín giờ.']),
    W('library', 'thư viện', '/ˈlaɪbreriː/', '📚', 'We read a lot of books in the library.', 'Chúng tôi đọc rất nhiều sách ở thư viện.', ['We read', 'a lot of books', 'in the library.'], ['Chúng tôi đọc', 'rất nhiều sách', 'ở thư viện.']),
    W('airport', 'sân bay', '/ˈerpɔːrt/', '🛫', 'There were a lot of people at the airport.', 'Hôm đó có rất nhiều người ở sân bay.', ['There were', 'a lot of people', 'at the airport.'], ['Hôm đó có', 'rất nhiều người', 'ở sân bay.']),
    W('station', 'nhà ga, trạm', '/ˈsteɪʃn/', '🚉', 'The bus station is next to the market.', 'Trạm xe buýt ở cạnh chợ.', ['The bus station', 'is next to', 'the market.'], ['Trạm xe buýt', 'ở cạnh', 'chợ.']),
    W('factory', 'nhà máy', '/ˈfæktəri/', '🏭', "My father's factory is very big.", 'Nhà máy của bố tôi rất lớn.', ["My father's factory", 'is very big.'], ['Nhà máy của bố tôi', 'rất lớn.']),
    W('hotel', 'khách sạn', '/hoʊˈtel/', '🏨', 'There is a beautiful hotel near the beach.', 'Có một khách sạn đẹp gần bãi biển.', ['There is', 'a beautiful hotel', 'near the beach.'], ['Có', 'một khách sạn đẹp', 'gần bãi biển.']),
    W('post office', 'bưu điện', '/poʊst ˈɔːfɪs/', '🏤', 'The post office is between the bank and the school.', 'Bưu điện ở giữa ngân hàng và trường học.', ['The post office', 'is between', 'the bank and the school.'], ['Bưu điện', 'ở giữa', 'ngân hàng và trường học.']),
    W('corner', 'góc (đường, phòng)', '/ˈkɔːrnər/', '🛑', 'There is a small shop on the corner.', 'Có một cửa hàng nhỏ ở góc phố.', ['There is', 'a small shop', 'on the corner.'], ['Có', 'một cửa hàng nhỏ', 'ở góc phố.']),
  ], {
    extra: ['there', 'was', 'were'],
    dialog: [['A', 'Grandfather, was there a bridge on this river?', 'Ông ơi, ngày xưa sông này có cầu không ạ?'], ['B', "No, there wasn't. There was a boat.", 'Không có. Chỉ có một chiếc thuyền thôi.'], ['A', 'Were there any hotels in the city?', 'Trong thành phố có khách sạn nào không ạ?'], ['B', 'There was one hotel, next to the station.', 'Có một khách sạn, ở cạnh nhà ga.']],
    ask: { q: 'What was there in your city ten years ago?', vi: 'Mười năm trước thành phố của bạn có gì?', sample: "There was an old market and a small post office. There weren't any hotels." },
  });

  L(41, 'Giao thông', '🚦', 'g41', [
    W('road', 'con đường', '/roʊd/', '🛣️', 'There is a long road between the two cities.', 'Có một con đường dài giữa hai thành phố.', ['There is', 'a long road', 'between the two cities.'], ['Có', 'một con đường dài', 'giữa hai thành phố.']),
    W('traffic', 'giao thông', '/ˈtræfɪk/', '🚗', 'There is a lot of traffic in the morning.', 'Buổi sáng giao thông rất đông đúc.', ['There is', 'a lot of traffic', 'in the morning.'], ['Buổi sáng', 'giao thông', 'rất đông đúc.']),
    W('traffic light', 'đèn giao thông', '/ˈtræfɪk laɪt/', '🚦', 'The traffic light is red, so we must wait.', 'Đèn giao thông đang đỏ nên chúng ta phải đợi.', ['The traffic light', 'is red,', 'so we must wait.'], ['Đèn giao thông', 'đang đỏ', 'nên chúng ta phải đợi.']),
    W('helmet', 'mũ bảo hiểm', '/ˈhelmət/', '⛑️', 'You must wear a helmet on a motorbike.', 'Bạn phải đội mũ bảo hiểm khi đi xe máy.', ['You must wear', 'a helmet', 'on a motorbike.'], ['Bạn phải đội', 'mũ bảo hiểm', 'khi đi xe máy.']),
    W('truck', 'xe tải', '/trʌk/', '🚚', 'The truck is bigger than our car.', 'Xe tải to hơn ô tô nhà mình.', ['The truck', 'is bigger than', 'our car.'], ['Xe tải', 'to hơn', 'ô tô nhà mình.']),
    W('ship', 'con tàu (thủy)', '/ʃɪp/', '🚢', 'There were many people on the ship.', 'Hôm đó có rất nhiều người trên tàu.', ['There were', 'many people', 'on the ship.'], ['Hôm đó có', 'rất nhiều người', 'trên tàu.']),
    W('subway', 'tàu điện ngầm', '/ˈsʌbweɪ/', '🚇', 'I go to school by subway.', 'Tôi đi học bằng tàu điện ngầm.', ['I go to school', 'by subway.'], ['Tôi đi học', 'bằng tàu điện ngầm.']),
    W('passenger', 'hành khách', '/ˈpæsəndʒər/', '💺', 'The passengers are waiting for the train.', 'Hành khách đang chờ tàu.', ['The passengers', 'are waiting for', 'the train.'], ['Hành khách', 'đang chờ', 'tàu.']),
    W('parking lot', 'bãi đỗ xe', '/ˈpɑːrkɪŋ lɑːt/', '🅿️', 'The parking lot is full, so we have to wait.', 'Bãi đỗ xe đầy rồi nên chúng tôi phải chờ.', ['The parking lot', 'is full,', 'so we have to wait.'], ['Bãi đỗ xe', 'đầy rồi', 'nên chúng tôi phải chờ.']),
    W('gas station', 'trạm xăng', '/ɡæs ˈsteɪʃn/', '⛽', 'We have to find a gas station.', 'Chúng ta phải tìm một trạm xăng.', ['We have to find', 'a gas station.'], ['Chúng ta phải tìm', 'một trạm xăng.']),
  ], {
    extra: ['must', 'have to', 'has to', 'find'],
    dialog: [['A', 'We are late! There is a lot of traffic.', 'Mình muộn rồi! Đường đông quá.'], ['B', 'We have to find a parking lot too.', 'Mình còn phải tìm bãi đỗ xe nữa.'], ['A', 'There is a parking lot behind the gas station.', 'Có một bãi đỗ xe phía sau trạm xăng.'], ['B', 'Good! But we must wait at the traffic light.', 'Tốt quá! Nhưng mình phải chờ đèn giao thông đã.']],
    ask: { q: 'What must you wear on a motorbike?', vi: 'Khi đi xe máy bạn phải đội gì?', sample: 'I must wear a helmet. My mother has to wear a helmet too.' },
  });

  L(42, 'Chỉ đường', '🧭', 'g42', [
    W('left', 'bên trái', '/left/', '⬅️', 'The bank is on the left.', 'Ngân hàng ở bên trái.', ['The bank', 'is on the left.'], ['Ngân hàng', 'ở bên trái.']),
    W('right', 'bên phải', '/raɪt/', '➡️', 'Turn right at the traffic light.', 'Rẽ phải ở chỗ đèn giao thông.', ['Turn right', 'at the traffic light.'], ['Rẽ phải', 'ở chỗ đèn giao thông.']),
    W('straight', 'thẳng', '/streɪt/', '⬆️', 'Go straight along this road.', 'Đi thẳng dọc theo con đường này.', ['Go straight', 'along this road.'], ['Đi thẳng', 'dọc theo con đường này.']),
    W('north', 'phía bắc', '/nɔːrθ/', '🧭', 'In winter, the north is very cold.', 'Vào mùa đông, miền bắc rất lạnh.', ['In winter,', 'the north', 'is very cold.'], ['Vào mùa đông,', 'miền bắc', 'rất lạnh.']),
    W('south', 'phía nam', '/saʊθ/', '🌴', 'The birds are going to the south.', 'Đàn chim đang bay về phía nam.', ['The birds', 'are going', 'to the south.'], ['Đàn chim', 'đang bay', 'về phía nam.']),
    W('east', 'phía đông', '/iːst/', '🌅', 'The airport is in the east of the city.', 'Sân bay ở phía đông thành phố.', ['The airport', 'is in the east', 'of the city.'], ['Sân bay', 'ở phía đông', 'thành phố.']),
    W('west', 'phía tây', '/west/', '🌇', 'Our school is in the west of the city.', 'Trường chúng tôi ở phía tây thành phố.', ['Our school', 'is in the west', 'of the city.'], ['Trường chúng tôi', 'ở phía tây', 'thành phố.']),
    W('map', 'bản đồ', '/mæp/', '🗺️', 'Look at the map, please.', 'Làm ơn nhìn vào bản đồ.', ['Look at', 'the map,', 'please.'], ['Làm ơn', 'nhìn vào', 'bản đồ.']),
    W('turn', 'rẽ, quay', '/tɜːrn/', '↩️', 'Turn left and walk past the church.', 'Rẽ trái rồi đi bộ qua nhà thờ.', ['Turn left', 'and walk', 'past the church.'], ['Rẽ trái', 'rồi đi bộ', 'qua nhà thờ.']),
    W('near', 'gần', '/nɪr/', '📍', 'Is there a hotel near the beach?', 'Có khách sạn nào gần bãi biển không?', ['Is there', 'a hotel', 'near the beach?'], ['Có', 'khách sạn nào', 'gần bãi biển không?']),
  ], {
    extra: ['across', 'along', 'into', 'past', 'through'],
    dialog: [['A', 'Hello! Where is the museum, please?', 'Chào bạn! Cho mình hỏi bảo tàng ở đâu?'], ['B', 'Go straight along this road and turn right.', 'Bạn đi thẳng đường này rồi rẽ phải.'], ['A', 'Is it near the river?', 'Nó có gần sông không?'], ['B', 'Yes. Walk across the bridge. It is on the left.', 'Có. Bạn đi bộ qua cầu. Nó ở bên trái.']],
    ask: { q: 'Where is your school?', vi: 'Trường của bạn ở đâu?', sample: 'Go straight and turn left at the park. My school is on the right, near the market.' },
  });

  L(43, 'Đi lại', '🏃', 'g43', [
    W('come', 'đến, tới', '/kʌm/', '🚶', 'Come to my home tomorrow!', 'Ngày mai đến nhà tôi nhé!', ['Come', 'to my home', 'tomorrow!'], ['Ngày mai', 'đến nhà tôi', 'nhé!']),
    W('leave', 'rời đi; để lại', '/liːv/', '👋', "The train leaves at five o'clock.", 'Tàu rời ga lúc năm giờ.', ['The train', 'leaves', "at five o'clock."], ['Tàu', 'rời ga', 'lúc năm giờ.']),
    W('arrive', 'đến nơi', '/əˈraɪv/', '🛬', 'We arrived at the hotel late.', 'Chúng tôi đến khách sạn muộn.', ['We arrived', 'at the hotel', 'late.'], ['Chúng tôi đến', 'khách sạn', 'muộn.']),
    W('drive', 'lái xe', '/draɪv/', '🚗', 'My father drives a big truck.', 'Bố tôi lái một chiếc xe tải lớn.', ['My father', 'drives', 'a big truck.'], ['Bố tôi', 'lái', 'một chiếc xe tải lớn.']),
    W('ride', 'cưỡi, đi (xe đạp, xe máy)', '/raɪd/', '🚴', 'She rides a bike to school.', 'Cô ấy đạp xe đến trường.', ['She rides', 'a bike', 'to school.'], ['Cô ấy đạp', 'xe', 'đến trường.']),
    W('fly', 'bay', '/flaɪ/', '🕊️', "Birds can fly, but dogs can't.", 'Chim biết bay, còn chó thì không.', ['Birds can fly,', "but dogs can't."], ['Chim biết bay,', 'còn chó thì không.']),
    W('climb', 'leo, trèo', '/klaɪm/', '🧗', 'The cat climbed the tree.', 'Con mèo đã trèo lên cây.', ['The cat', 'climbed', 'the tree.'], ['Con mèo', 'đã trèo', 'lên cây.']),
    W('follow', 'đi theo; làm theo', '/ˈfɑːloʊ/', '👣', 'The dog followed the boy home.', 'Con chó đi theo cậu bé về nhà.', ['The dog', 'followed', 'the boy home.'], ['Con chó', 'đi theo', 'cậu bé về nhà.']),
    W('carry', 'mang, vác', '/ˈkæri/', '📦', 'He carried the heavy bags to the car.', 'Anh ấy mang mấy cái túi nặng ra xe.', ['He carried', 'the heavy bags', 'to the car.'], ['Anh ấy mang', 'mấy cái túi nặng', 'ra xe.']),
    W('stop', 'dừng lại', '/stɑːp/', '🛑', 'The bus stopped in front of the school.', 'Xe buýt dừng lại trước trường học.', ['The bus', 'stopped', 'in front of the school.'], ['Xe buýt', 'dừng lại', 'trước trường học.']),
  ], {
    extra: ['arrived', 'carried', 'climbed', 'stopped', 'followed'],
    dialog: [['A', 'Why are you late?', 'Sao bạn đến muộn vậy?'], ['B', 'The bus stopped on the bridge, so I walked.', 'Xe buýt dừng trên cầu nên mình đi bộ.'], ['A', 'Is that your dog?', 'Con chó kia là của bạn à?'], ['B', 'No! It followed my bag. There is meat in it.', 'Không! Nó đi theo cái túi của mình. Trong túi có thịt mà.']],
    ask: { q: 'Where were you last Sunday?', vi: 'Chủ nhật trước bạn ở đâu?', sample: 'Last Sunday I was at home. I cleaned my room and watched a movie.' },
  });

  L(44, 'Động tác tay', '✋', 'g44', [
    W('take', 'lấy, cầm, mang đi', '/teɪk/', '🤲', 'She took my umbrella yesterday.', 'Hôm qua cô ấy đã lấy ô của tôi.', ['She took', 'my umbrella', 'yesterday.'], ['Hôm qua', 'cô ấy đã lấy', 'ô của tôi.']),
    W('give', 'đưa, cho', '/ɡɪv/', '🎁', 'My father gave me a new bike.', 'Bố tôi đã cho tôi một chiếc xe đạp mới.', ['My father', 'gave me', 'a new bike.'], ['Bố tôi', 'đã cho tôi', 'một chiếc xe đạp mới.']),
    W('put', 'đặt, để', '/pʊt/', '📥', 'Put the milk in the fridge, please.', 'Làm ơn cất sữa vào tủ lạnh.', ['Put', 'the milk', 'in the fridge, please.'], ['Làm ơn cất', 'sữa', 'vào tủ lạnh.']),
    W('push', 'đẩy', '/pʊʃ/', '🛒', "Don't push the door. Pull it!", 'Đừng đẩy cửa. Kéo nó ra!', ["Don't push", 'the door.', 'Pull it!'], ['Đừng đẩy', 'cửa.', 'Kéo nó ra!']),
    W('pull', 'kéo', '/pʊl/', '🪢', 'Two horses pulled the old car.', 'Hai con ngựa đã kéo chiếc xe cũ.', ['Two horses', 'pulled', 'the old car.'], ['Hai con ngựa', 'đã kéo', 'chiếc xe cũ.']),
    W('throw', 'ném', '/θroʊ/', '🤾', "Don't throw the ball in the living room!", 'Đừng ném bóng trong phòng khách!', ["Don't throw", 'the ball', 'in the living room!'], ['Đừng ném', 'bóng', 'trong phòng khách!']),
    W('catch', 'bắt, chụp lấy', '/kætʃ/', '🥎', 'The cat caught a mouse last night.', 'Tối qua con mèo đã bắt được một con chuột.', ['The cat', 'caught a mouse', 'last night.'], ['Tối qua', 'con mèo', 'đã bắt được một con chuột.']),
    W('hold', 'cầm, giữ', '/hoʊld/', '🤝', 'Hold my hand, please.', 'Hãy nắm tay tôi nhé.', ['Hold', 'my hand,', 'please.'], ['Hãy nắm', 'tay tôi', 'nhé.']),
    W('cut', 'cắt', '/kʌt/', '✂️', 'She cut the cake with a big knife.', 'Cô ấy đã cắt bánh bằng một con dao to.', ['She cut', 'the cake', 'with a big knife.'], ['Cô ấy đã cắt', 'bánh', 'bằng một con dao to.']),
    W('touch', 'chạm, sờ', '/tʌtʃ/', '👆', "Don't touch the oven! It is hot.", 'Đừng chạm vào lò nướng! Nó nóng đấy.', ["Don't touch", 'the oven!', 'It is hot.'], ['Đừng chạm vào', 'lò nướng!', 'Nó nóng đấy.']),
  ], {
    extra: ['took', 'gave', 'held', 'threw', 'caught', 'went', 'ate', 'saw', 'bought', 'had', 'me', 'ball'],
    dialog: [['A', 'Where is my chocolate?', 'Sô-cô-la của mình đâu rồi?'], ['B', 'I put it in the fridge.', 'Mình để nó trong tủ lạnh mà.'], ['A', 'But the fridge is empty!', 'Nhưng tủ lạnh trống không!'], ['B', "Look at Nam's face. He took it and ate it!", 'Nhìn mặt Nam kìa. Cậu ấy lấy rồi ăn mất rồi!']],
    ask: { q: 'Who gave you your phone?', vi: 'Ai cho bạn chiếc điện thoại?', sample: 'My mother gave me my phone. We bought it last summer.' },
  });

  L(45, 'Trò chuyện', '💬', 'g45', [
    W('say', 'nói (điều gì)', '/seɪ/', '💬', 'Say hello to your grandmother.', 'Hãy nói lời chào với bà đi.', ['Say hello', 'to your grandmother.'], ['Hãy nói lời chào', 'với bà đi.']),
    W('tell', 'kể, bảo', '/tel/', '📖', 'Tell me your name, please.', 'Làm ơn cho tôi biết tên của bạn.', ['Tell me', 'your name,', 'please.'], ['Làm ơn cho tôi biết', 'tên', 'của bạn.']),
    W('talk', 'nói chuyện', '/tɔːk/', '🗨️', 'They are talking in the kitchen.', 'Họ đang nói chuyện trong bếp.', ['They are talking', 'in the kitchen.'], ['Họ đang nói chuyện', 'trong bếp.']),
    W('shout', 'la, hét', '/ʃaʊt/', '📢', "Don't shout! The baby is sleeping.", 'Đừng la! Em bé đang ngủ.', ["Don't shout!", 'The baby', 'is sleeping.'], ['Đừng la!', 'Em bé', 'đang ngủ.']),
    W('laugh', 'cười (thành tiếng)', '/læf/', '😆', 'The children laughed a lot.', 'Bọn trẻ đã cười rất nhiều.', ['The children', 'laughed', 'a lot.'], ['Bọn trẻ', 'đã cười', 'rất nhiều.']),
    W('cry', 'khóc', '/kraɪ/', '😭', 'The girl cried because her cat was sick.', 'Cô bé khóc vì con mèo của cô bị ốm.', ['The girl cried', 'because', 'her cat was sick.'], ['Cô bé khóc', 'vì', 'con mèo của cô bị ốm.']),
    W('smile', 'mỉm cười', '/smaɪl/', '😊', 'She always smiles in the morning.', 'Buổi sáng cô ấy luôn mỉm cười.', ['She always', 'smiles', 'in the morning.'], ['Buổi sáng', 'cô ấy luôn', 'mỉm cười.']),
    W('whisper', 'thì thầm', '/ˈwɪspər/', '🤫', 'They whispered in the library.', 'Họ thì thầm trong thư viện.', ['They whispered', 'in the library.'], ['Họ thì thầm', 'trong thư viện.']),
    W('invite', 'mời', '/ɪnˈvaɪt/', '💌', 'I invited ten friends to my party.', 'Tôi đã mời mười người bạn đến bữa tiệc của tôi.', ['I invited', 'ten friends', 'to my party.'], ['Tôi đã mời', 'mười người bạn', 'đến bữa tiệc của tôi.']),
    W('agree', 'đồng ý', '/əˈɡriː/', '👍', "My mother didn't agree with my father.", 'Mẹ tôi không đồng ý với bố tôi.', ['My mother', "didn't agree", 'with my father.'], ['Mẹ tôi', 'không đồng ý', 'với bố tôi.']),
  ], {
    extra: ["didn't", 'me'],
    dialog: [['A', 'Why are you sad?', 'Sao bạn buồn vậy?'], ['B', "Mai didn't invite me to her party.", 'Mai không mời mình đến tiệc của bạn ấy.'], ['A', "She didn't tell you? The party is at your home!", 'Bạn ấy không nói với bạn à? Tiệc ở nhà bạn mà!'], ['B', 'At my home? Today? But my room is dirty!', 'Ở nhà mình á? Hôm nay á? Nhưng phòng mình bẩn lắm!']],
    ask: { q: 'Were you at home last night?', vi: 'Tối qua bạn có ở nhà không?', sample: "Yes, I was. I didn't go to the park. I talked with my mother." },
  });

  L(46, 'Đồ dùng học tập', '🎒', 'g46', [
    W('dictionary', 'từ điển', '/ˈdɪkʃəneri/', '📕', 'I bought a small dictionary yesterday.', 'Hôm qua tôi đã mua một quyển từ điển nhỏ.', ['I bought', 'a small dictionary', 'yesterday.'], ['Hôm qua', 'tôi đã mua', 'một quyển từ điển nhỏ.']),
    W('ruler', 'thước kẻ', '/ˈruːlər/', '📏', 'This ruler is as long as my arm.', 'Cây thước này dài bằng cánh tay tôi.', ['This ruler', 'is as long as', 'my arm.'], ['Cây thước này', 'dài bằng', 'cánh tay tôi.']),
    W('eraser', 'cục tẩy, gôm', '/ɪˈreɪsər/', '🧽', 'Did you take my eraser?', 'Bạn đã lấy cục tẩy của tôi à?', ['Did you take', 'my eraser?'], ['Bạn đã lấy', 'cục tẩy của tôi à?']),
    W('calculator', 'máy tính cầm tay', '/ˈkælkjəleɪtər/', '🧮', "We can't have a calculator in the test.", 'Chúng tôi không được mang máy tính cầm tay vào giờ kiểm tra.', ["We can't have", 'a calculator', 'in the test.'], ['Chúng tôi không được mang', 'máy tính cầm tay', 'vào giờ kiểm tra.']),
    W('backpack', 'ba lô', '/ˈbækpæk/', '🎒', 'My backpack is heavier than my brother!', 'Ba lô của tôi nặng hơn cả em trai tôi!', ['My backpack', 'is heavier than', 'my brother!'], ['Ba lô của tôi', 'nặng hơn', 'cả em trai tôi!']),
    W('blackboard', 'bảng đen', '/ˈblækbɔːrd/', '👩‍🏫', 'The teacher wrote her name on the blackboard.', 'Cô giáo đã viết tên mình lên bảng đen.', ['The teacher wrote', 'her name', 'on the blackboard.'], ['Cô giáo đã viết', 'tên mình', 'lên bảng đen.']),
    W('page', 'trang (sách)', '/peɪdʒ/', '📄', 'Open your book at page ten.', 'Hãy mở sách ở trang mười.', ['Open your book', 'at page ten.'], ['Hãy mở sách', 'ở trang mười.']),
    W('exercise', 'bài tập; việc tập thể dục', '/ˈeksərsaɪz/', '📝', 'Did you do exercise four?', 'Bạn đã làm bài tập bốn chưa?', ['Did you do', 'exercise four?'], ['Bạn đã làm', 'bài tập bốn chưa?']),
    W('mistake', 'lỗi sai', '/mɪˈsteɪk/', '❌', 'There are two mistakes on this page.', 'Có hai lỗi sai trên trang này.', ['There are', 'two mistakes', 'on this page.'], ['Có', 'hai lỗi sai', 'trên trang này.']),
    W('exam', 'kỳ thi', '/ɪɡˈzæm/', '📋', 'The English exam was very long.', 'Kỳ thi tiếng Anh rất dài.', ['The English exam', 'was very long.'], ['Kỳ thi tiếng Anh', 'rất dài.']),
  ], {
    extra: ['did', "didn't"],
    dialog: [['A', 'Did you do your homework?', 'Bạn làm bài tập về nhà chưa?'], ['B', 'Yes, I did. But there were a lot of mistakes.', 'Rồi. Nhưng có nhiều lỗi sai lắm.'], ['A', 'Did you read page nine?', 'Bạn đã đọc trang chín chưa?'], ['B', "No, I didn't. Was it in the exam?", 'Chưa. Nó có trong bài thi à?']],
    ask: { q: 'What did you do yesterday?', vi: 'Hôm qua bạn đã làm gì?', sample: 'I went to school and did an English exercise. I read two pages of my book.' },
  });

  L(47, 'Môn học', '📐', 'g47', [
    W('subject', 'môn học; chủ đề', '/ˈsʌbdʒɪkt/', '📚', 'English is my favorite subject.', 'Tiếng Anh là môn học tôi thích nhất.', ['English', 'is', 'my favorite subject.'], ['Tiếng Anh', 'là', 'môn học tôi thích nhất.']),
    W('math', 'môn toán', '/mæθ/', '➗', 'The math homework is too long.', 'Bài tập toán quá dài.', ['The math homework', 'is too long.'], ['Bài tập toán', 'quá dài.']),
    W('science', 'khoa học', '/ˈsaɪəns/', '🔬', 'We have a science test tomorrow.', 'Ngày mai chúng tôi có bài kiểm tra khoa học.', ['We have', 'a science test', 'tomorrow.'], ['Ngày mai', 'chúng tôi có', 'bài kiểm tra khoa học.']),
    W('history', 'lịch sử', '/ˈhɪstəri/', '🏺', 'My father likes to read history books.', 'Bố tôi thích đọc sách lịch sử.', ['My father', 'likes to read', 'history books.'], ['Bố tôi', 'thích đọc', 'sách lịch sử.']),
    W('geography', 'địa lý', '/dʒiˈɑːɡrəfi/', '🌍', 'We look at maps in geography lessons.', 'Chúng tôi xem bản đồ trong giờ địa lý.', ['We look at maps', 'in geography lessons.'], ['Chúng tôi xem bản đồ', 'trong giờ địa lý.']),
    W('art', 'mỹ thuật, nghệ thuật', '/ɑːrt/', '🎨', 'There are a lot of art books in the library.', 'Có rất nhiều sách mỹ thuật trong thư viện.', ['There are', 'a lot of art books', 'in the library.'], ['Có', 'rất nhiều sách mỹ thuật', 'trong thư viện.']),
    W('literature', 'văn học', '/ˈlɪtərətʃər/', '🪶', 'Lan wants to study literature.', 'Lan muốn học văn học.', ['Lan wants', 'to study', 'literature.'], ['Lan muốn', 'học', 'văn học.']),
    W('chemistry', 'hóa học', '/ˈkeməstri/', '🧪', 'The chemistry teacher is very funny.', 'Thầy giáo dạy hóa rất vui tính.', ['The chemistry teacher', 'is very funny.'], ['Thầy giáo dạy hóa', 'rất vui tính.']),
    W('physics', 'vật lý', '/ˈfɪzɪks/', '🧲', 'He is smart enough to teach physics.', 'Anh ấy đủ thông minh để dạy vật lý.', ['He is smart enough', 'to teach physics.'], ['Anh ấy đủ thông minh', 'để dạy vật lý.']),
    W('biology', 'sinh học', '/baɪˈɑːlədʒi/', '🧬', 'We watched a movie in the biology lesson.', 'Chúng tôi đã xem một bộ phim trong giờ sinh học.', ['We watched', 'a movie', 'in the biology lesson.'], ['Chúng tôi đã xem', 'một bộ phim', 'trong giờ sinh học.']),
  ], {
    extra: ['too', 'enough', 'study'],
    dialog: [['A', 'Did you do the math homework?', 'Bạn làm bài tập toán chưa?'], ['B', "No, I didn't. It was too long, and I was too tired.", 'Chưa. Nó dài quá, mà mình thì mệt quá.'], ['A', "We have enough time now. Let's do it!", 'Giờ mình có đủ thời gian. Làm luôn đi!'], ['B', 'You are too kind! But I am too hungry.', 'Bạn tốt quá! Nhưng mình đói quá rồi.']],
    ask: { q: 'What is your favorite subject?', vi: 'Môn học bạn thích nhất là gì?', sample: "My favorite subject is history. I don't like math because the lessons are too long." },
  });

  L(48, 'Đồ công nghệ', '💻', 'g48', [
    W('computer', 'máy tính', '/kəmˈpjuːtər/', '🖥️', 'May I use your computer, please?', 'Tôi có thể dùng máy tính của bạn được không?', ['May I use', 'your computer,', 'please?'], ['Tôi có thể dùng', 'máy tính của bạn', 'được không?']),
    W('laptop', 'máy tính xách tay', '/ˈlæptɑːp/', '💻', 'My laptop is lighter than your book.', 'Máy tính xách tay của tôi nhẹ hơn quyển sách của bạn.', ['My laptop', 'is lighter than', 'your book.'], ['Máy tính xách tay của tôi', 'nhẹ hơn', 'quyển sách của bạn.']),
    W('keyboard', 'bàn phím', '/ˈkiːbɔːrd/', '⌨️', 'The cat is sleeping on my keyboard!', 'Con mèo đang ngủ trên bàn phím của tôi!', ['The cat', 'is sleeping', 'on my keyboard!'], ['Con mèo', 'đang ngủ', 'trên bàn phím của tôi!']),
    W('screen', 'màn hình', '/skriːn/', '📺', "Don't touch the screen with wet hands.", 'Đừng chạm vào màn hình bằng tay ướt.', ["Don't touch", 'the screen', 'with wet hands.'], ['Đừng chạm vào', 'màn hình', 'bằng tay ướt.']),
    W('camera', 'máy ảnh', '/ˈkæmərə/', '📷', 'I took my camera to the beach.', 'Tôi mang máy ảnh ra bãi biển.', ['I took my camera', 'to the beach.'], ['Tôi mang máy ảnh', 'ra bãi biển.']),
    W('battery', 'pin', '/ˈbætəri/', '🔋', "The battery is empty, so I can't call.", 'Pin hết rồi nên tôi không gọi được.', ['The battery', 'is empty,', "so I can't call."], ['Pin', 'hết rồi', 'nên tôi không gọi được.']),
    W('printer', 'máy in', '/ˈprɪntər/', '🖨️', 'Could you open the printer, please?', 'Bạn làm ơn mở máy in giúp tôi được không?', ['Could you open', 'the printer,', 'please?'], ['Bạn làm ơn mở', 'máy in', 'giúp tôi được không?']),
    W('headphones', 'tai nghe', '/ˈhedfoʊnz/', '🎧', 'She listens to music with her headphones.', 'Cô ấy nghe nhạc bằng tai nghe.', ['She listens', 'to music', 'with her headphones.'], ['Cô ấy nghe', 'nhạc', 'bằng tai nghe.']),
    W('website', 'trang web', '/ˈwebsaɪt/', '🌐', 'There are a lot of games on this website.', 'Có rất nhiều trò chơi trên trang web này.', ['There are', 'a lot of games', 'on this website.'], ['Có', 'rất nhiều trò chơi', 'trên trang web này.']),
    W('password', 'mật khẩu', '/ˈpæswɜːrd/', '🔐', "Don't tell your password to strangers.", 'Đừng nói mật khẩu của bạn cho người lạ.', ["Don't tell", 'your password', 'to strangers.'], ['Đừng nói', 'mật khẩu của bạn', 'cho người lạ.']),
  ], {
    extra: ['may', 'could', 'use', 'take'],
    dialog: [['A', 'Can I use your laptop, please?', 'Mình dùng máy tính xách tay của bạn được không?'], ['B', 'Yes, but the battery is not full.', 'Được, nhưng pin không đầy đâu.'], ['A', 'Could you tell me the password?', 'Bạn cho mình biết mật khẩu được không?'], ['B', "It is my dog's name. Lucky!", 'Là tên con chó của mình. Lucky!']],
    ask: { q: 'Can I use your phone?', vi: 'Mình dùng điện thoại của bạn được không?', sample: 'Yes, you can. The password is Lucky. But the battery is not full.' },
  });

  L(49, 'Nghề nghiệp', '👮', 'g49', [
    W('police officer', 'cảnh sát', '/pəˈliːs ˈɔːfəsər/', '👮', 'The police officer stopped the truck.', 'Viên cảnh sát đã chặn chiếc xe tải.', ['The police officer', 'stopped', 'the truck.'], ['Viên cảnh sát', 'đã chặn', 'chiếc xe tải.']),
    W('firefighter', 'lính cứu hỏa', '/ˈfaɪrfaɪtər/', '🧑‍🚒', 'The firefighter climbed to the roof.', 'Người lính cứu hỏa đã leo lên mái nhà.', ['The firefighter', 'climbed', 'to the roof.'], ['Người lính cứu hỏa', 'đã leo', 'lên mái nhà.']),
    W('engineer', 'kỹ sư', '/ˈendʒənɪr/', '👷', 'The engineer works in a big factory.', 'Người kỹ sư làm việc trong một nhà máy lớn.', ['The engineer', 'works', 'in a big factory.'], ['Người kỹ sư', 'làm việc', 'trong một nhà máy lớn.']),
    W('pilot', 'phi công', '/ˈpaɪlət/', '🧑‍✈️', 'The pilot is going to fly to the north.', 'Phi công sắp bay ra phía bắc.', ['The pilot', 'is going to', 'fly to the north.'], ['Phi công', 'sắp', 'bay ra phía bắc.']),
    W('soldier', 'người lính', '/ˈsoʊldʒər/', '🪖', 'The soldiers are running across the bridge.', 'Những người lính đang chạy qua cầu.', ['The soldiers', 'are running', 'across the bridge.'], ['Những người lính', 'đang chạy', 'qua cầu.']),
    W('waiter', 'bồi bàn nam', '/ˈweɪtər/', '🤵', 'The waiter put the soup on the table.', 'Người bồi bàn đặt món súp lên bàn.', ['The waiter', 'put the soup', 'on the table.'], ['Người bồi bàn', 'đặt món súp', 'lên bàn.']),
    W('lawyer', 'luật sư', '/ˈlɔːjər/', '⚖️', 'My father is going to meet a lawyer.', 'Bố tôi sắp gặp một luật sư.', ['My father', 'is going to meet', 'a lawyer.'], ['Bố tôi', 'sắp gặp', 'một luật sư.']),
    W('artist', 'họa sĩ, nghệ sĩ', '/ˈɑːrtəst/', '🧑‍🎨', 'The artist is very old but very busy.', 'Người họa sĩ đã rất già nhưng rất bận rộn.', ['The artist', 'is very old', 'but very busy.'], ['Người họa sĩ', 'đã rất già', 'nhưng rất bận rộn.']),
    W('businessman', 'doanh nhân', '/ˈbɪznəsmæn/', '💼', 'The businessman has three phones.', 'Vị doanh nhân có ba chiếc điện thoại.', ['The businessman', 'has', 'three phones.'], ['Vị doanh nhân', 'có', 'ba chiếc điện thoại.']),
    W('secretary', 'thư ký', '/ˈsekrəteri/', '🗂️', 'Her secretary called me this morning.', 'Sáng nay thư ký của cô ấy đã gọi cho tôi.', ['Her secretary', 'called me', 'this morning.'], ['Sáng nay', 'thư ký của cô ấy', 'đã gọi cho tôi.']),
  ], {
    extra: ['going to', 'be', 'meet', 'work'],
    dialog: [['A', 'What are you going to be, Minh?', 'Sau này bạn định làm nghề gì, Minh?'], ['B', 'I am going to be a pilot.', 'Mình định làm phi công.'], ['A', 'But you are scared of planes!', 'Nhưng bạn sợ máy bay mà!'], ['B', 'I am going to be a firefighter!', 'Thế thì mình sẽ làm lính cứu hỏa!']],
    ask: { q: 'What are you going to be?', vi: 'Sau này bạn định làm nghề gì?', sample: 'I am going to be an engineer. I am going to study math and physics.' },
  });

  L(50, 'Thể thao', '🏀', 'g50', [
    W('basketball', 'bóng rổ', '/ˈbæskətbɔːl/', '🏀', 'Tall people can play basketball well.', 'Người cao có thể chơi bóng rổ giỏi.', ['Tall people', 'can play', 'basketball well.'], ['Người cao', 'có thể chơi', 'bóng rổ giỏi.']),
    W('tennis', 'quần vợt', '/ˈtenəs/', '🎾', 'She plays tennis with her father on Sunday.', 'Chủ nhật cô ấy chơi quần vợt với bố.', ['She plays tennis', 'with her father', 'on Sunday.'], ['Chủ nhật', 'cô ấy chơi quần vợt', 'với bố.']),
    W('volleyball', 'bóng chuyền', '/ˈvɑːlibɔːl/', '🏐', 'We played volleyball on the beach.', 'Chúng tôi đã chơi bóng chuyền trên bãi biển.', ['We played volleyball', 'on the beach.'], ['Chúng tôi đã chơi bóng chuyền', 'trên bãi biển.']),
    W('badminton', 'cầu lông', '/ˈbædmɪntn/', '🏸', 'My grandmother plays badminton very well.', 'Bà tôi chơi cầu lông rất giỏi.', ['My grandmother', 'plays badminton', 'very well.'], ['Bà tôi', 'chơi cầu lông', 'rất giỏi.']),
    W('player', 'người chơi, cầu thủ', '/ˈpleɪər/', '⛹️', 'The player ran quickly to the ball.', 'Cầu thủ chạy nhanh tới quả bóng.', ['The player', 'ran quickly', 'to the ball.'], ['Cầu thủ', 'chạy nhanh', 'tới quả bóng.']),
    W('team', 'đội, nhóm', '/tiːm/', '🤝', 'There are five players on our team.', 'Có năm cầu thủ trong đội chúng tôi.', ['There are', 'five players', 'on our team.'], ['Có', 'năm cầu thủ', 'trong đội chúng tôi.']),
    W('goal', 'bàn thắng; mục tiêu', '/ɡoʊl/', '🥅', 'That was a beautiful goal!', 'Đó là một bàn thắng đẹp!', ['That was', 'a beautiful goal!'], ['Đó là', 'một bàn thắng đẹp!']),
    W('race', 'cuộc đua', '/reɪs/', '🏁', 'The turtle walked slowly in the race.', 'Con rùa đi chậm chạp trong cuộc đua.', ['The turtle', 'walked slowly', 'in the race.'], ['Con rùa', 'đi chậm chạp', 'trong cuộc đua.']),
    W('winner', 'người thắng cuộc', '/ˈwɪnər/', '🏆', 'The winner smiled happily.', 'Người thắng cuộc mỉm cười hạnh phúc.', ['The winner', 'smiled', 'happily.'], ['Người thắng cuộc', 'mỉm cười', 'hạnh phúc.']),
    W('stadium', 'sân vận động', '/ˈsteɪdiəm/', '🏟️', 'The stadium was full last night.', 'Tối qua sân vận động chật kín người.', ['The stadium', 'was full', 'last night.'], ['Tối qua', 'sân vận động', 'chật kín người.']),
  ], {
    extra: ['well', 'quickly', 'slowly', 'badly', 'hard', 'fast'],
    dialog: [['A', 'Did our team play well last night?', 'Tối qua đội mình chơi có tốt không?'], ['B', "No, they played badly. There weren't any goals.", 'Không, họ chơi dở lắm. Chẳng có bàn thắng nào.'], ['A', 'But they ran very fast!', 'Nhưng họ chạy rất nhanh mà!'], ['B', 'Yes, they ran fast to the bus!', 'Ừ, chạy nhanh ra xe buýt ấy!']],
    ask: { q: 'What sport do you play well?', vi: 'Bạn chơi giỏi môn thể thao nào?', sample: "I play badminton well, but I play basketball badly. I can't run fast." },
  });

  L(51, 'Âm nhạc và giải trí', '🎸', 'g51', [
    W('guitar', 'đàn ghi-ta', '/ɡɪˈtɑːr/', '🎸', 'He plays the guitar every evening.', 'Tối nào anh ấy cũng chơi ghi-ta.', ['He plays', 'the guitar', 'every evening.'], ['Tối nào', 'anh ấy cũng chơi', 'ghi-ta.']),
    W('piano', 'đàn dương cầm', '/piˈænoʊ/', '🎹', 'My sister is playing the piano now.', 'Bây giờ chị tôi đang chơi dương cầm.', ['My sister', 'is playing the piano', 'now.'], ['Bây giờ', 'chị tôi', 'đang chơi dương cầm.']),
    W('drum', 'cái trống', '/drʌm/', '🥁', 'The baby is playing with my drum.', 'Em bé đang chơi với cái trống của tôi.', ['The baby', 'is playing', 'with my drum.'], ['Em bé', 'đang chơi', 'với cái trống của tôi.']),
    W('violin', 'đàn vĩ cầm', '/vaɪəˈlɪn/', '🎻', 'She carries her violin to school every day.', 'Ngày nào cô ấy cũng mang đàn vĩ cầm đến trường.', ['She carries', 'her violin', 'to school every day.'], ['Ngày nào', 'cô ấy cũng mang', 'đàn vĩ cầm đến trường.']),
    W('band', 'ban nhạc', '/bænd/', '🎤', 'There are four people in the band.', 'Có bốn người trong ban nhạc.', ['There are', 'four people', 'in the band.'], ['Có', 'bốn người', 'trong ban nhạc.']),
    W('concert', 'buổi hòa nhạc', '/ˈkɑːnsərt/', '🎶', 'The concert was too long, but I liked it.', 'Buổi hòa nhạc quá dài nhưng tôi thích.', ['The concert', 'was too long,', 'but I liked it.'], ['Buổi hòa nhạc', 'quá dài', 'nhưng tôi thích.']),
    W('theater', 'nhà hát, rạp', '/ˈθiːətər/', '🎭', 'They are waiting in front of the theater.', 'Họ đang chờ ở phía trước nhà hát.', ['They are waiting', 'in front of', 'the theater.'], ['Họ đang chờ', 'ở phía trước', 'nhà hát.']),
    W('photo', 'bức ảnh', '/ˈfoʊtoʊ/', '🖼️', 'He took a photo of the lion.', 'Anh ấy đã chụp một bức ảnh sư tử.', ['He took', 'a photo', 'of the lion.'], ['Anh ấy đã chụp', 'một bức ảnh', 'sư tử.']),
    W('painting', 'bức tranh vẽ', '/ˈpeɪntɪŋ/', '🎨', 'There is a big painting on the wall.', 'Có một bức tranh to trên tường.', ['There is', 'a big painting', 'on the wall.'], ['Có', 'một bức tranh to', 'trên tường.']),
    W('cartoon', 'phim hoạt hình', '/kɑːrˈtuːn/', '🐭', 'The children are watching a cartoon.', 'Bọn trẻ đang xem phim hoạt hình.', ['The children', 'are watching', 'a cartoon.'], ['Bọn trẻ', 'đang xem', 'phim hoạt hình.']),
  ], {
    extra: ['every', 'now'],
    dialog: [['A', 'Listen! Is that a violin?', 'Nghe kìa! Có phải tiếng vĩ cầm không?'], ['B', 'Yes, my sister is playing it now.', 'Ừ, chị mình đang chơi đấy.'], ['A', 'Does she play every day?', 'Ngày nào chị ấy cũng chơi à?'], ['B', 'Yes, and every day our cat runs to the garden!', 'Ừ, và ngày nào con mèo nhà mình cũng chạy ra vườn!']],
    ask: { q: 'Do you play music?', vi: 'Bạn có chơi nhạc không?', sample: 'Yes, I play the guitar every day. My brother is playing the drums now.' },
  });

  L(52, 'Phụ kiện', '💍', 'g52', [
    W('glasses', 'mắt kính', '/ˈɡlæsəz/', '👓', 'My father has to wear glasses.', 'Bố tôi phải đeo kính.', ['My father', 'has to wear', 'glasses.'], ['Bố tôi', 'phải đeo', 'kính.']),
    W('ring', 'chiếc nhẫn', '/rɪŋ/', '💍', 'This ring is mine, and that ring is yours.', 'Chiếc nhẫn này là của tôi, còn chiếc kia là của bạn.', ['This ring', 'is mine,', 'and that ring is yours.'], ['Chiếc nhẫn này', 'là của tôi,', 'còn chiếc kia là của bạn.']),
    W('necklace', 'dây chuyền', '/ˈnekləs/', '📿', 'The necklace is more expensive than the ring.', 'Sợi dây chuyền đắt hơn chiếc nhẫn.', ['The necklace', 'is more expensive than', 'the ring.'], ['Sợi dây chuyền', 'đắt hơn', 'chiếc nhẫn.']),
    W('earring', 'bông tai', '/ˈɪrɪŋ/', '✨', 'She is wearing beautiful earrings today.', 'Hôm nay cô ấy đeo đôi bông tai rất đẹp.', ['She is wearing', 'beautiful earrings', 'today.'], ['Hôm nay', 'cô ấy đeo', 'đôi bông tai rất đẹp.']),
    W('gloves', 'găng tay', '/ɡlʌvz/', '🧤', 'It is cold, so I want warm gloves.', 'Trời lạnh nên tôi muốn một đôi găng tay ấm.', ['It is cold,', 'so I want', 'warm gloves.'], ['Trời lạnh', 'nên tôi muốn', 'một đôi găng tay ấm.']),
    W('belt', 'thắt lưng', '/belt/', '🥋', 'Your belt is longer than mine.', 'Thắt lưng của bạn dài hơn của tôi.', ['Your belt', 'is longer than', 'mine.'], ['Thắt lưng của bạn', 'dài hơn', 'của tôi.']),
    W('scarf', 'khăn quàng cổ', '/skɑːrf/', '🧣', 'The red scarf on the chair is hers.', 'Cái khăn đỏ trên ghế là của cô ấy.', ['The red scarf', 'on the chair', 'is hers.'], ['Cái khăn đỏ', 'trên ghế', 'là của cô ấy.']),
    W('wallet', 'cái ví', '/ˈwɔːlət/', '👛', "There isn't any money in my wallet.", 'Không có đồng nào trong ví của tôi.', ["There isn't", 'any money', 'in my wallet.'], ['Không có', 'đồng nào', 'trong ví của tôi.']),
    W('jacket', 'áo khoác ngắn', '/ˈdʒækət/', '🧥', 'Is this jacket his or yours?', 'Cái áo khoác này của anh ấy hay của bạn?', ['Is this jacket', 'his or yours?'], ['Cái áo khoác này', 'của anh ấy hay của bạn?']),
    W('boots', 'giày ống, ủng', '/buːts/', '🥾', "The farmer's boots are very dirty.", 'Đôi ủng của bác nông dân rất bẩn.', ["The farmer's boots", 'are very dirty.'], ['Đôi ủng của bác nông dân', 'rất bẩn.']),
  ], {
    extra: ['mine', 'yours', 'hers', 'ours', 'theirs'],
    dialog: [['A', 'Is this wallet yours?', 'Cái ví này của bạn à?'], ['B', 'No, mine is black. Ask Nam.', 'Không, ví của mình màu đen. Hỏi Nam xem.'], ['A', 'Nam, is it yours? It is empty!', 'Nam, của bạn à? Nó trống không!'], ['B', 'Yes, it is mine. My wallet is always empty!', 'Ừ, của mình đấy. Ví mình lúc nào chẳng trống!']],
    ask: { q: 'Is this jacket yours?', vi: 'Áo khoác này của bạn à?', sample: "No, it isn't mine. Mine is blue. It is my brother's jacket." },
  });

  L(53, 'Trang phục', '👗', 'g53', [
    W('skirt', 'chân váy', '/skɜːrt/', '👗', 'My sister gave me this skirt.', 'Chị tôi đã cho tôi chiếc chân váy này.', ['My sister', 'gave me', 'this skirt.'], ['Chị tôi', 'đã cho tôi', 'chiếc chân váy này.']),
    W('sweater', 'áo len', '/ˈswetər/', '🧶', 'My grandmother bought him a warm sweater.', 'Bà tôi đã mua cho cậu ấy một chiếc áo len ấm.', ['My grandmother', 'bought him', 'a warm sweater.'], ['Bà tôi', 'đã mua cho cậu ấy', 'một chiếc áo len ấm.']),
    W('uniform', 'đồng phục', '/ˈjuːnəfɔːrm/', '🎽', 'We have to wear a uniform at school.', 'Chúng tôi phải mặc đồng phục ở trường.', ['We have to wear', 'a uniform', 'at school.'], ['Chúng tôi phải mặc', 'đồng phục', 'ở trường.']),
    W('tie', 'cà vạt', '/taɪ/', '👔', 'My father has ten ties.', 'Bố tôi có mười cái cà vạt.', ['My father', 'has', 'ten ties.'], ['Bố tôi', 'có', 'mười cái cà vạt.']),
    W('suit', 'bộ vest, com-lê', '/suːt/', '🕴️', 'He looks tall in his black suit.', 'Anh ấy trông cao trong bộ vest đen.', ['He looks tall', 'in his black suit.'], ['Anh ấy trông cao', 'trong bộ vest đen.']),
    W('T-shirt', 'áo thun', '/tiː ʃɜːrt/', '👕', 'This T-shirt is too small for me.', 'Cái áo thun này quá nhỏ so với tôi.', ['This T-shirt', 'is too small', 'for me.'], ['Cái áo thun này', 'quá nhỏ', 'so với tôi.']),
    W('shorts', 'quần đùi', '/ʃɔːrts/', '🩳', 'The boys are wearing shorts today.', 'Hôm nay mấy cậu bé mặc quần đùi.', ['The boys', 'are wearing shorts', 'today.'], ['Hôm nay', 'mấy cậu bé', 'mặc quần đùi.']),
    W('pajamas', 'đồ ngủ', '/pəˈdʒɑːməz/', '🛌', 'The baby is sleeping in blue pajamas.', 'Em bé đang ngủ trong bộ đồ ngủ màu xanh.', ['The baby', 'is sleeping', 'in blue pajamas.'], ['Em bé', 'đang ngủ', 'trong bộ đồ ngủ màu xanh.']),
    W('swimsuit', 'đồ bơi', '/ˈswɪmsuːt/', '🩱', 'I put my swimsuit in the bag.', 'Tôi đã cho đồ bơi vào túi.', ['I put my swimsuit', 'in the bag.'], ['Tôi đã cho đồ bơi', 'vào túi.']),
    W('pocket', 'túi (quần, áo)', '/ˈpɑːkət/', '👖', 'There is a key in your pocket.', 'Có một chiếc chìa khóa trong túi áo của bạn.', ['There is', 'a key', 'in your pocket.'], ['Có', 'một chiếc chìa khóa', 'trong túi áo của bạn.']),
  ], {
    extra: ['me', 'him', 'us', 'them', 'it'],
    dialog: [['A', 'Look at this sweater! Do you like it?', 'Nhìn cái áo len này! Bạn có thích nó không?'], ['B', 'Yes, I like it, but it is too big for me.', 'Có, mình thích, nhưng nó quá rộng với mình.'], ['A', 'Your father is tall. You can buy it for him.', 'Bố bạn cao mà. Bạn mua cho bố đi.'], ['B', 'Good! And these ties? I will buy them too.', 'Hay đấy! Còn mấy cái cà vạt này? Mình mua luôn.']],
    ask: { q: 'Do you like your school uniform?', vi: 'Bạn có thích đồng phục của trường mình không?', sample: 'Yes, I like it. It is a white shirt and a blue skirt. My mother washes it for me.' },
  });

  L(54, 'Lễ hội', '🎆', 'g54', [
    W('gift', 'món quà', '/ɡɪft/', '🎁', 'Everyone gave her a gift.', 'Mọi người đều tặng cô ấy một món quà.', ['Everyone', 'gave her', 'a gift.'], ['Mọi người', 'đều tặng cô ấy', 'một món quà.']),
    W('candle', 'cây nến', '/ˈkændl/', '🕯️', 'There are six candles on the cake.', 'Có sáu cây nến trên bánh.', ['There are', 'six candles', 'on the cake.'], ['Có', 'sáu cây nến', 'trên bánh.']),
    W('balloon', 'bóng bay', '/bəˈluːn/', '🎈', 'The balloon is flying above the trees.', 'Quả bóng bay đang bay phía trên hàng cây.', ['The balloon', 'is flying', 'above the trees.'], ['Quả bóng bay', 'đang bay', 'phía trên hàng cây.']),
    W('fireworks', 'pháo hoa', '/ˈfaɪrwɜːrks/', '🎆', 'Everyone is watching the fireworks.', 'Mọi người đang xem pháo hoa.', ['Everyone', 'is watching', 'the fireworks.'], ['Mọi người', 'đang xem', 'pháo hoa.']),
    W('wedding', 'đám cưới', '/ˈwedɪŋ/', '💒', "My sister's wedding is on Saturday.", 'Đám cưới của chị tôi vào thứ Bảy.', ["My sister's wedding", 'is on Saturday.'], ['Đám cưới của chị tôi', 'vào thứ Bảy.']),
    W('Christmas', 'lễ Giáng sinh', '/ˈkrɪsməs/', '🎄', 'At Christmas, we give cards to our friends.', 'Vào lễ Giáng sinh, chúng tôi tặng thiệp cho bạn bè.', ['At Christmas,', 'we give cards', 'to our friends.'], ['Vào lễ Giáng sinh,', 'chúng tôi tặng thiệp', 'cho bạn bè.']),
    W('card', 'tấm thiệp; thẻ', '/kɑːrd/', '💌', 'I wrote something funny in the card.', 'Tôi đã viết một điều vui vui vào tấm thiệp.', ['I wrote', 'something funny', 'in the card.'], ['Tôi đã viết', 'một điều vui vui', 'vào tấm thiệp.']),
    W('lantern', 'đèn lồng', '/ˈlæntərn/', '🏮', 'The children are carrying red lanterns.', 'Bọn trẻ đang rước đèn lồng đỏ.', ['The children', 'are carrying', 'red lanterns.'], ['Bọn trẻ', 'đang rước', 'đèn lồng đỏ.']),
    W('parade', 'cuộc diễu hành', '/pəˈreɪd/', '🎊', 'There were a lot of people at the parade.', 'Đã có rất nhiều người ở cuộc diễu hành.', ['There were', 'a lot of people', 'at the parade.'], ['Đã có', 'rất nhiều người', 'ở cuộc diễu hành.']),
    W('costume', 'trang phục hóa trang', '/ˈkɑːstuːm/', '🎃', 'His costume is funnier than mine.', 'Bộ đồ hóa trang của cậu ấy vui hơn của tôi.', ['His costume', 'is funnier than', 'mine.'], ['Bộ đồ hóa trang của cậu ấy', 'vui hơn', 'của tôi.']),
  ], {
    extra: ['someone', 'something', 'anyone', 'anything', 'everyone', 'nothing'],
    dialog: [['A', 'Did anyone give you a gift?', 'Có ai tặng quà cho bạn không?'], ['B', 'Yes! Someone put something in my bag.', 'Có! Ai đó đã để thứ gì đó vào túi mình.'], ['A', 'What is it? A card? A candle?', 'Gì thế? Thiệp à? Nến à?'], ['B', 'No, it is a frog! It is not funny!', 'Không, là một con ếch! Chẳng vui chút nào!']],
    ask: { q: 'What do you do at Christmas?', vi: 'Bạn làm gì vào lễ Giáng sinh?', sample: 'I give everyone a card. We eat something good and listen to music.' },
  });

  L(55, 'Du lịch', '🧳', 'g55', [
    W('trip', 'chuyến đi', '/trɪp/', '🗺️', 'We had a trip to the mountains.', 'Chúng tôi đã có một chuyến đi lên núi.', ['We had', 'a trip', 'to the mountains.'], ['Chúng tôi đã có', 'một chuyến đi', 'lên núi.']),
    W('passport', 'hộ chiếu', '/ˈpæspɔːrt/', '🛂', 'My passport is in the blue bag.', 'Hộ chiếu của tôi ở trong cái túi xanh.', ['My passport', 'is in the blue bag.'], ['Hộ chiếu của tôi', 'ở trong cái túi xanh.']),
    W('suitcase', 'va li', '/ˈsuːtkeɪs/', '🧳', 'The suitcase is too heavy to carry.', 'Cái va li quá nặng để mang đi.', ['The suitcase', 'is too heavy', 'to carry.'], ['Cái va li', 'quá nặng', 'để mang đi.']),
    W('tourist', 'khách du lịch', '/ˈtʊrəst/', '📸', 'The tourists are taking photos of the church.', 'Khách du lịch đang chụp ảnh nhà thờ.', ['The tourists', 'are taking photos', 'of the church.'], ['Khách du lịch', 'đang chụp ảnh', 'nhà thờ.']),
    W('tent', 'cái lều', '/tent/', '⛺', 'We slept in a tent near the lake.', 'Chúng tôi đã ngủ trong lều gần hồ.', ['We slept', 'in a tent', 'near the lake.'], ['Chúng tôi đã ngủ', 'trong lều', 'gần hồ.']),
    W('postcard', 'bưu thiếp', '/ˈpoʊstkɑːrd/', '🏞️', 'I wrote a postcard to my grandmother.', 'Tôi đã viết một tấm bưu thiếp cho bà.', ['I wrote', 'a postcard', 'to my grandmother.'], ['Tôi đã viết', 'một tấm bưu thiếp', 'cho bà.']),
    W('souvenir', 'quà lưu niệm', '/ˌsuːvəˈnɪr/', '🗿', 'She bought souvenirs for everyone.', 'Cô ấy đã mua quà lưu niệm cho mọi người.', ['She bought', 'souvenirs', 'for everyone.'], ['Cô ấy đã mua', 'quà lưu niệm', 'cho mọi người.']),
    W('camp', 'cắm trại', '/kæmp/', '🏕️', "You mustn't camp on this beach.", 'Bạn không được cắm trại ở bãi biển này.', ["You mustn't", 'camp', 'on this beach.'], ['Bạn không được', 'cắm trại', 'ở bãi biển này.']),
    W('vacation', 'kỳ nghỉ', '/veɪˈkeɪʃn/', '🏝️', 'Every summer we go to the sea for our vacation.', 'Mùa hè nào chúng tôi cũng đi biển vào kỳ nghỉ.', ['Every summer', 'we go to the sea', 'for our vacation.'], ['Mùa hè nào', 'chúng tôi cũng đi biển', 'vào kỳ nghỉ.']),
    W('reservation', 'việc đặt chỗ trước', '/ˌrezərˈveɪʃn/', '📝', 'We have a reservation at this hotel.', 'Chúng tôi có đặt phòng trước ở khách sạn này.', ['We have', 'a reservation', 'at this hotel.'], ['Chúng tôi có', 'đặt phòng trước', 'ở khách sạn này.']),
  ], {
    extra: ["mustn't", "don't have to", "doesn't have to", 'lose'],
    dialog: [['A', 'Do we have to buy a tent?', 'Mình có phải mua lều không?'], ['B', "No, we don't. My brother has a big one.", 'Không cần. Anh mình có một cái to rồi.'], ['A', 'Good! And the passports?', 'Tốt quá! Còn hộ chiếu?'], ['B', "They are in my suitcase. We mustn't lose them!", 'Ở trong va li của mình. Mình không được làm mất đâu đấy!']],
    ask: { q: 'Where do you want to go on your vacation?', vi: 'Bạn muốn đi đâu vào kỳ nghỉ?', sample: "I want to go to the sea. I don't have to get up early, and I can swim every day." },
  });

  G({ id: 'g26', lessonNo: 26, title: "Sở hữu cách 's", pattern: "người + 's + vật: the boy's book · số nhiều: the girls' room",
    explain: "Muốn nói \"của ai\", thêm 's sau tên người hoặc danh từ chỉ người. Danh từ số nhiều đã có -s thì chỉ thêm dấu phẩy trên.",
    tip: "the boy's bike = xe đạp của cậu bé\nmy neighbors' car = xe của những người hàng xóm\nthe children's books (số nhiều không có -s thì vẫn thêm 's)",
    examples: [{ en: "The boy's bike is new.", vi: 'Xe đạp của cậu bé còn mới.' }, { en: "This is my neighbor's house.", vi: 'Đây là nhà của hàng xóm tôi.' }, { en: "The children's mother is a doctor.", vi: 'Mẹ của bọn trẻ là bác sĩ.' }], allow: ["'s"] });
  G({ id: 'g27', lessonNo: 27, title: 'So sánh hơn', pattern: 'tính từ ngắn + -er + than · more + tính từ dài + than',
    explain: 'So sánh hai người hoặc hai vật. Tính từ ngắn thêm -er, tính từ dài thêm more ở trước, sau đó là than (hơn).',
    tip: 'small → smaller than\nheavy → heavier than · big → bigger than\nexpensive → more expensive than\ngood → better · bad → worse',
    examples: [{ en: 'This bag is heavier than my bag.', vi: 'Cái túi này nặng hơn túi của tôi.' }, { en: 'The new phone is more expensive than the old phone.', vi: 'Điện thoại mới đắt hơn điện thoại cũ.' }, { en: 'My room is smaller than your room.', vi: 'Phòng tôi nhỏ hơn phòng bạn.' }], allow: ['than', 'more', 'better', 'worse'] });
  G({ id: 'g28', lessonNo: 28, title: "Câu mệnh lệnh và Let's", pattern: "Động từ …! · Don't + động từ …! · Let's + động từ",
    explain: "Muốn bảo ai làm gì, bắt đầu câu bằng động từ nguyên mẫu. Bảo đừng làm thì thêm Don't. Rủ cùng làm thì dùng Let's.",
    tip: "Open the bottle, please\nDon't touch the knife!\nLet's cook dinner",
    examples: [{ en: 'Wash the plate, please.', vi: 'Làm ơn rửa cái đĩa.' }, { en: "Don't touch the oven!", vi: 'Đừng chạm vào lò nướng!' }, { en: "Let's clean the kitchen.", vi: 'Chúng ta hãy dọn bếp nào.' }], allow: ["let's", "don't"] });
  G({ id: 'g29', lessonNo: 29, title: 'Giới từ chỉ vị trí', pattern: 'next to · between · behind · in front of · under · above',
    explain: 'Nói một vật ở đâu so với vật khác. between dùng cho vị trí ở giữa hai vật.',
    tip: 'next to = bên cạnh\nin front of = phía trước · behind = phía sau\nunder = bên dưới · above = bên trên\nbetween A and B = giữa A và B',
    examples: [{ en: 'The bathroom is next to the bedroom.', vi: 'Phòng tắm ở cạnh phòng ngủ.' }, { en: 'The key is under the lamp.', vi: 'Chìa khóa ở dưới cái đèn.' }, { en: 'There is a garden in front of the house.', vi: 'Có một khu vườn ở trước nhà.' }], allow: ['next to', 'between', 'behind', 'in front of', 'under', 'above'] });
  G({ id: 'g30', lessonNo: 30, title: 'Trạng từ chỉ mức độ thường xuyên', pattern: 'always · usually · often · sometimes · never + động từ',
    explain: 'Các từ này đứng trước động từ thường, nhưng đứng sau am, is, are.',
    tip: 'always (luôn luôn) > usually (thường) > often (hay)\nsometimes (thỉnh thoảng) > never (không bao giờ)\nI always wash … · She is never late',
    examples: [{ en: 'I always wash my hands with soap.', vi: 'Tôi luôn rửa tay bằng xà phòng.' }, { en: 'He usually takes a shower in the evening.', vi: 'Anh ấy thường tắm vào buổi tối.' }, { en: 'She is never late for school.', vi: 'Cô ấy không bao giờ đi học muộn.' }], allow: ['always', 'usually', 'often', 'sometimes', 'never'] });
  G({ id: 'g31', lessonNo: 31, title: 'much và many', pattern: 'many + danh từ đếm được · much + danh từ không đếm được',
    explain: 'Đồ vật đếm được từng cái (tomatoes, eggs) dùng many. Thứ không đếm được (milk, garlic, rice) dùng much. Hay gặp nhất trong câu hỏi và câu phủ định.',
    tip: 'How many potatoes …?\nHow much rice …?\nnot many · not much',
    examples: [{ en: 'How many carrots do you want?', vi: 'Bạn muốn bao nhiêu củ cà rốt?' }, { en: 'How much corn do we have?', vi: 'Chúng ta có bao nhiêu ngô?' }, { en: "There isn't much garlic in the soup.", vi: 'Không có nhiều tỏi trong món súp.' }], allow: ['much', 'many'] });
  G({ id: 'g32', lessonNo: 32, title: 'a lot of, a few, a little', pattern: 'a lot of + mọi danh từ · a few + đếm được · a little + không đếm được',
    explain: 'a lot of (nhiều) dùng được cho mọi danh từ. a few (một vài) đi với danh từ đếm được số nhiều, a little (một chút) đi với danh từ không đếm được.',
    tip: 'a lot of mangoes · a lot of juice\na few grapes = vài quả nho\na little sugar = một chút đường',
    examples: [{ en: 'She buys a lot of strawberries.', vi: 'Cô ấy mua rất nhiều dâu tây.' }, { en: 'There are a few pears on the table.', vi: 'Có vài quả lê trên bàn.' }, { en: 'I want a little lemon juice.', vi: 'Tôi muốn một chút nước chanh.' }], allow: ['a lot of', 'a few', 'a little'] });
  G({ id: 'g33', lessonNo: 33, title: 'would like và want', pattern: 'I would like + danh từ · would like to + động từ',
    explain: "would like (muốn) lịch sự hơn want, hay dùng khi gọi món. Viết gọn: I'd like. Mời ai đó: Would you like …?",
    tip: "I'd like a pizza\nI'd like to eat noodles\nWould you like some salad?",
    examples: [{ en: 'I would like some seafood, please.', vi: 'Cho tôi một ít hải sản.' }, { en: 'Would you like an ice cream?', vi: 'Bạn có muốn ăn kem không?' }, { en: 'We would like to order beef noodles.', vi: 'Chúng tôi muốn gọi phở bò.' }], allow: ['would', "i'd", 'order'] });
  G({ id: 'g34', lessonNo: 34, title: 'Nối câu với and, but, so, because', pattern: 'câu 1 + and / but / so / because + câu 2',
    explain: 'and = và, but = nhưng, so = nên (chỉ kết quả), because = vì (chỉ lý do). Không dùng because và so trong cùng một câu.',
    tip: 'My back hurts, so I sit down\nI sit down because my back hurts\nSai: Because …, so …',
    examples: [{ en: "My tooth hurts, so I don't eat candy.", vi: 'Răng tôi đau nên tôi không ăn kẹo.' }, { en: 'She is happy because her baby has a tooth.', vi: 'Cô ấy vui vì con cô ấy đã có răng.' }, { en: 'He has strong shoulders, but his knee is bad.', vi: 'Anh ấy có đôi vai khỏe, nhưng đầu gối thì kém.' }], allow: ['and', 'but', 'so', 'because'] });
  G({ id: 'g35', lessonNo: 35, title: "should và shouldn't", pattern: "should + động từ nguyên mẫu · shouldn't + động từ nguyên mẫu",
    explain: "should = nên, shouldn't = không nên. Dùng để khuyên. Động từ phía sau giữ nguyên, không thêm -s, không có to.",
    tip: "You should rest\nHe should see a doctor (không phải shoulds)\nYou shouldn't drink cold water",
    examples: [{ en: 'You should take your medicine after dinner.', vi: 'Bạn nên uống thuốc sau bữa tối.' }, { en: 'She should see the dentist.', vi: 'Cô ấy nên đi khám nha sĩ.' }, { en: "You shouldn't run when you have a fever.", vi: 'Bạn không nên chạy khi đang sốt.' }], allow: ['should', "shouldn't"] });
  G({ id: 'g36', lessonNo: 36, title: 'So sánh nhất', pattern: 'the + tính từ ngắn + -est · the most + tính từ dài',
    explain: 'Nói một người hoặc vật nhất trong cả nhóm. Luôn có the ở trước.',
    tip: 'tall → the tallest\nbig → the biggest\nbeautiful → the most beautiful\ngood → the best · bad → the worst',
    examples: [{ en: 'The giraffe is the tallest animal in the zoo.', vi: 'Hươu cao cổ là con vật cao nhất trong sở thú.' }, { en: 'The elephant is the biggest animal here.', vi: 'Voi là con vật to nhất ở đây.' }, { en: 'This is the most beautiful tiger.', vi: 'Đây là con hổ đẹp nhất.' }], allow: ['the most', 'best', 'worst', 'zoo'] });
  G({ id: 'g37', lessonNo: 37, title: 'as … as (bằng, như)', pattern: 'as + tính từ + as · not as + tính từ + as',
    explain: 'as … as nói hai bên bằng nhau. not as … as nghĩa là không bằng.',
    tip: 'as small as an ant = nhỏ như con kiến\nnot as fast as = không nhanh bằng\nTính từ ở giữa giữ nguyên, không thêm -er',
    examples: [{ en: 'This spider is as big as my hand.', vi: 'Con nhện này to bằng bàn tay tôi.' }, { en: 'A turtle is not as fast as a mouse.', vi: 'Con rùa không nhanh bằng con chuột.' }, { en: 'The butterfly is as beautiful as a flower.', vi: 'Con bướm đẹp như một bông hoa.' }], allow: ['as'] });
  G({ id: 'g38', lessonNo: 38, title: 'Dùng a, an, the hay không dùng', pattern: 'a / an: nhắc lần đầu · the: đã biết, chỉ có một · không dùng: nói chung',
    explain: 'Nhắc tới một vật lần đầu thì dùng a hoặc an. Nhắc lại, hoặc vật chỉ có một (the sea, the sky), thì dùng the. Nói chung cả loài, cả nhóm thì không dùng gì.',
    tip: 'I see a lake. The lake is big\nthe sea · the river · the sun\nFlowers are beautiful (nói chung)',
    examples: [{ en: 'There is a tree near my house. The tree is very old.', vi: 'Có một cái cây gần nhà tôi. Cái cây ấy rất già.' }, { en: 'We swim in the sea.', vi: 'Chúng tôi bơi ở biển.' }, { en: 'I like flowers.', vi: 'Tôi thích hoa.' }], allow: ['near', 'very'] });
  G({ id: 'g39', lessonNo: 39, title: 'will (sẽ)', pattern: "will + động từ nguyên mẫu · won't + động từ nguyên mẫu",
    explain: "Dùng will để đoán việc sắp tới, hứa, hoặc quyết định ngay lúc nói. Viết gọn: I'll, she'll. Phủ định: won't.",
    tip: "It will rain tomorrow\nI'll help you\nThe storm won't come today",
    examples: [{ en: 'The weather will be cold tomorrow.', vi: 'Ngày mai thời tiết sẽ lạnh.' }, { en: 'I will take an umbrella.', vi: 'Tôi sẽ mang theo ô.' }, { en: "The fog won't stay all day.", vi: 'Sương mù sẽ không kéo dài cả ngày.' }], allow: ['will', "won't", 'be'] });
  G({ id: 'g40', lessonNo: 40, title: 'There was / There were (đã có)', pattern: 'There was + số ít · There were + số nhiều',
    explain: 'Đây là dạng quá khứ của There is và There are, dùng để kể ngày trước ở đâu đó có gì.',
    tip: "There is → There was\nThere are → There were\nThere wasn't · There weren't · Was there …?",
    examples: [{ en: 'There was a church on this corner.', vi: 'Ngày trước có một nhà thờ ở góc này.' }, { en: 'There were two factories in the city.', vi: 'Ngày trước có hai nhà máy trong thành phố.' }, { en: 'Was there a library here?', vi: 'Trước đây ở đây có thư viện không?' }], allow: ['there', 'was', 'were'] });
  G({ id: 'g41', lessonNo: 41, title: 'must và have to (phải)', pattern: 'must + động từ · have to / has to + động từ',
    explain: 'Cả hai đều có nghĩa là phải. must thường là luật lệ hoặc ý người nói, have to là do hoàn cảnh bắt buộc. He, she, it dùng has to.',
    tip: 'You must wear a helmet\nI have to wait for the subway\nHe has to drive a truck',
    examples: [{ en: 'You must stop at the traffic light.', vi: 'Bạn phải dừng ở đèn giao thông.' }, { en: 'I have to wear a helmet.', vi: 'Tôi phải đội mũ bảo hiểm.' }, { en: 'She has to find a parking lot.', vi: 'Cô ấy phải tìm bãi đỗ xe.' }], allow: ['must', 'have to', 'has to', 'find'] });
  G({ id: 'g42', lessonNo: 42, title: 'Giới từ chỉ hướng di chuyển', pattern: 'across · along · into · out of · past · through · up · down',
    explain: 'Đi cùng động từ chỉ di chuyển như go, walk, drive, turn để chỉ đường.',
    tip: 'go along the street = đi dọc theo phố\nwalk across the road = đi băng qua đường\ngo past the bank = đi qua ngân hàng\nturn left into … = rẽ trái vào …',
    examples: [{ en: 'Go straight and turn left at the bank.', vi: 'Đi thẳng rồi rẽ trái ở chỗ ngân hàng.' }, { en: 'Walk past the market and turn right.', vi: 'Đi qua chợ rồi rẽ phải.' }, { en: 'The bus goes along the river to the north.', vi: 'Xe buýt chạy dọc theo sông về phía bắc.' }], allow: ['across', 'along', 'into', 'past', 'through'] });
  G({ id: 'g43', lessonNo: 43, title: 'Quá khứ đơn: động từ thêm -ed', pattern: 'động từ + -ed: worked · stopped · carried',
    explain: 'Kể việc đã xong trong quá khứ. Mọi ngôi đều dùng chung một dạng. Động từ kết thúc bằng -e chỉ thêm -d, phụ âm + y đổi thành -ied.',
    tip: 'walk → walked · arrive → arrived\nstop → stopped (gấp đôi chữ cuối)\ncarry → carried',
    examples: [{ en: 'We arrived at the airport yesterday.', vi: 'Hôm qua chúng tôi đã đến sân bay.' }, { en: 'He carried my bag to the car.', vi: 'Anh ấy đã mang túi của tôi ra xe.' }, { en: 'They climbed the mountain last weekend.', vi: 'Cuối tuần trước họ đã leo núi.' }], allow: ['arrived', 'carried', 'climbed', 'stopped', 'followed'] });
  G({ id: 'g44', lessonNo: 44, title: 'Quá khứ đơn: động từ bất quy tắc', pattern: 'take → took · give → gave · put → put',
    explain: 'Nhiều động từ hay dùng có dạng quá khứ riêng, phải học thuộc. Cả he, she, it cũng không thêm -s.',
    tip: 'take → took · give → gave · hold → held\nthrow → threw · catch → caught\nput → put · cut → cut\ngo → went · eat → ate · see → saw · buy → bought · have → had',
    examples: [{ en: 'He threw the ball and I caught it.', vi: 'Cậu ấy ném quả bóng và tôi bắt được.' }, { en: 'My mother gave me a book.', vi: 'Mẹ đã cho tôi một quyển sách.' }, { en: 'She put the cup on the table.', vi: 'Cô ấy đã đặt cái tách lên bàn.' }], allow: ['took', 'gave', 'held', 'threw', 'caught', 'went', 'ate', 'saw', 'bought', 'had', 'me', 'ball'] });
  G({ id: 'g45', lessonNo: 45, title: "didn't + động từ nguyên mẫu", pattern: "did not / didn't + động từ nguyên mẫu",
    explain: "Phủ định ở quá khứ dùng didn't cho mọi ngôi. Động từ phía sau trở về nguyên mẫu, không thêm -ed.",
    tip: "She said … → She didn't say …\nThey talked → They didn't talk\nSai: didn't talked",
    examples: [{ en: "He didn't tell me his name.", vi: 'Anh ấy đã không nói tên cho tôi biết.' }, { en: "The baby didn't cry last night.", vi: 'Đêm qua em bé không khóc.' }, { en: "I didn't invite my neighbor to the party.", vi: 'Tôi đã không mời hàng xóm đến bữa tiệc.' }], allow: ["didn't", 'me'] });
  G({ id: 'g46', lessonNo: 46, title: 'Câu hỏi quá khứ với did', pattern: 'Did + ai + động từ nguyên mẫu …? · Where did you …?',
    explain: "Hỏi về quá khứ thì đưa did lên đầu câu hoặc sau từ để hỏi. Động từ trở về nguyên mẫu. Trả lời ngắn: Yes, I did. / No, I didn't.",
    tip: "Did you buy a ruler?\nWhat did you write?\nYes, I did · No, I didn't",
    examples: [{ en: 'Did you do the exercise on page ten?', vi: 'Bạn đã làm bài tập ở trang mười chưa?' }, { en: 'Where did you buy your backpack?', vi: 'Bạn mua ba lô ở đâu vậy?' }, { en: 'Did she have an exam yesterday?', vi: 'Hôm qua cô ấy có thi không?' }], allow: ['did', "didn't"] });
  G({ id: 'g47', lessonNo: 47, title: 'too và enough', pattern: 'too + tính từ (quá) · tính từ + enough (đủ) · enough + danh từ',
    explain: 'too đứng trước tính từ, mang nghĩa quá mức, không tốt. enough đứng sau tính từ nhưng đứng trước danh từ.',
    tip: 'too difficult = quá khó\neasy enough = đủ dễ\nenough time = đủ thời gian',
    examples: [{ en: 'This math lesson is too long.', vi: 'Tiết học toán này quá dài.' }, { en: 'He is smart enough to study physics.', vi: 'Cậu ấy đủ thông minh để học vật lý.' }, { en: "We don't have enough time for the science test.", vi: 'Chúng tôi không có đủ thời gian cho bài kiểm tra khoa học.' }], allow: ['too', 'enough', 'study'] });
  G({ id: 'g48', lessonNo: 48, title: 'Xin phép và nhờ vả', pattern: 'Can I …? · May I …? · Can you …? · Could you …?',
    explain: 'Xin phép dùng Can I hoặc May I (lịch sự hơn). Nhờ người khác dùng Can you hoặc Could you (lịch sự hơn).',
    tip: 'May I use your computer? = xin phép\nCould you help me? = nhờ vả\nSure · Of course · Sorry, …',
    examples: [{ en: 'Can I use your laptop?', vi: 'Tôi dùng máy tính xách tay của bạn được không?' }, { en: 'Could you open this website, please?', vi: 'Bạn mở giúp tôi trang web này được không?' }, { en: 'May I take a photo with your camera?', vi: 'Tôi có thể chụp ảnh bằng máy của bạn không?' }], allow: ['may', 'could', 'use', 'take'] });
  G({ id: 'g49', lessonNo: 49, title: 'be going to (dự định)', pattern: 'am / is / are + going to + động từ nguyên mẫu',
    explain: 'Nói một kế hoạch đã định từ trước, hoặc việc chắc chắn sắp xảy ra vì có dấu hiệu. Khác với will: will là quyết định ngay lúc nói.',
    tip: 'I am going to be a pilot\nShe is going to meet the lawyer\nLook at the clouds! It is going to rain',
    examples: [{ en: 'I am going to be an engineer.', vi: 'Tôi định sẽ làm kỹ sư.' }, { en: 'My sister is going to meet a lawyer tomorrow.', vi: 'Ngày mai chị tôi sẽ gặp một luật sư.' }, { en: 'Are you going to work with an artist?', vi: 'Bạn định làm việc với một họa sĩ à?' }], allow: ['going to', 'be', 'meet', 'work'] });
  G({ id: 'g50', lessonNo: 50, title: 'Trạng từ chỉ cách thức (-ly)', pattern: 'tính từ + -ly: slow → slowly · quick → quickly',
    explain: 'Tính từ tả người, vật. Trạng từ tả cách làm một việc, thường đứng sau động từ. Vài từ đặc biệt: good → well, fast → fast, hard → hard.',
    tip: 'a slow player → He plays slowly\nhappy → happily\ngood → well · fast → fast · hard → hard',
    examples: [{ en: 'Our team played well last night.', vi: 'Tối qua đội chúng tôi chơi tốt.' }, { en: 'She runs quickly in the race.', vi: 'Cô ấy chạy nhanh trong cuộc đua.' }, { en: 'He plays tennis badly.', vi: 'Anh ấy chơi quần vợt dở.' }], allow: ['well', 'quickly', 'slowly', 'badly', 'hard', 'fast'] });
  G({ id: 'g51', lessonNo: 51, title: 'Hiện tại đơn và hiện tại tiếp diễn', pattern: 'I play … (thói quen) · I am playing … (đang làm)',
    explain: 'Thói quen, sự thật thì dùng hiện tại đơn. Việc đang xảy ra lúc nói thì dùng am/is/are + V-ing. Các từ like, want, know, understand không dùng dạng -ing.',
    tip: 'every day, usually, always → hiện tại đơn\nnow, right now, Look! → hiện tại tiếp diễn\nSai: I am knowing',
    examples: [{ en: 'He plays the guitar every day.', vi: 'Ngày nào anh ấy cũng chơi ghi-ta.' }, { en: 'Listen! She is playing the piano.', vi: 'Nghe kìa! Cô ấy đang chơi dương cầm.' }, { en: 'We usually go to a concert on Saturday.', vi: 'Chúng tôi thường đi xem hòa nhạc vào thứ Bảy.' }], allow: ['every', 'now'] });
  G({ id: 'g52', lessonNo: 52, title: 'mine, yours, his, hers', pattern: 'mine · yours · his · hers · ours · theirs',
    explain: 'Dùng thay cho cả cụm "của ai + đồ vật" để khỏi lặp lại danh từ. Sau các từ này không có danh từ nữa.',
    tip: 'my scarf → mine\nyour ring → yours\nher belt → hers · our → ours · their → theirs',
    examples: [{ en: 'This scarf is mine.', vi: 'Cái khăn này là của tôi.' }, { en: 'Is this wallet yours?', vi: 'Cái ví này của bạn à?' }, { en: 'The black boots are hers.', vi: 'Đôi giày ống màu đen là của cô ấy.' }], allow: ['mine', 'yours', 'hers', 'ours', 'theirs'] });
  G({ id: 'g53', lessonNo: 53, title: 'Đại từ đứng sau động từ', pattern: 'me · you · him · her · it · us · them',
    explain: 'Đứng sau động từ hoặc giới từ thì dùng nhóm từ này, không dùng I, he, she, we, they.',
    tip: 'I → me · he → him · she → her\nwe → us · they → them\nit và you giữ nguyên',
    examples: [{ en: 'I like this sweater. I want to buy it.', vi: 'Tôi thích cái áo len này. Tôi muốn mua nó.' }, { en: 'These shorts are cheap. Do you want them?', vi: 'Mấy cái quần đùi này rẻ. Bạn có muốn mua không?' }, { en: 'My father has a new suit. It is for him.', vi: 'Bố tôi có bộ vest mới. Nó dành cho ông ấy.' }], allow: ['me', 'him', 'us', 'them', 'it'] });
  G({ id: 'g54', lessonNo: 54, title: 'someone, anything, everyone, nothing', pattern: 'some- (câu khẳng định) · any- (câu hỏi, phủ định) · every- · no-',
    explain: 'Ghép some, any, every, no với -one (người), -thing (vật), -where (nơi). Các từ này luôn đi với động từ số ít.',
    tip: 'someone = ai đó · something = cái gì đó\nanyone, anything: câu hỏi và phủ định\neveryone = mọi người · nothing = không có gì',
    examples: [{ en: 'Someone has a gift for you.', vi: 'Ai đó có một món quà cho bạn.' }, { en: 'Everyone likes the fireworks.', vi: 'Mọi người đều thích pháo hoa.' }, { en: 'Is there anything in the lantern?', vi: 'Có gì trong cái đèn lồng không?' }], allow: ['someone', 'something', 'anyone', 'anything', 'everyone', 'nothing'] });
  G({ id: 'g55', lessonNo: 55, title: "mustn't và don't have to", pattern: "mustn't + động từ (cấm) · don't have to + động từ (không cần)",
    explain: "Hai cách nói này khác hẳn nhau. mustn't là không được phép. don't have to là không bắt buộc, làm cũng được, không làm cũng được.",
    tip: "You mustn't camp here = cấm cắm trại\nYou don't have to pay = không cần trả tiền\nHe doesn't have to …",
    examples: [{ en: "You mustn't lose your passport.", vi: 'Bạn không được làm mất hộ chiếu.' }, { en: "We don't have to buy a tent.", vi: 'Chúng ta không cần mua lều.' }, { en: "Tourists mustn't swim here.", vi: 'Khách du lịch không được bơi ở đây.' }], allow: ["mustn't", "don't have to", "doesn't have to", 'lose'] });
})();
