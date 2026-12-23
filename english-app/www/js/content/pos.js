/*
 * LOẠI TỪ của từng từ (hiện ở khung học từ mới). Mã: n danh từ · v động từ · adj tính từ · adv trạng từ ·
 * num số từ · int thán từ · phr cụm từ · pv cụm động từ · q từ để hỏi · pron đại từ · prep giới từ · conj liên từ · det từ hạn định ·
 * mod động từ khuyết thiếu. Kiểm tra: npm run check
 */
(function () {
  const D = (window.COURSE_DATA = window.COURSE_DATA || { lessons: [], grammar: [] });
  const P = {};
  const add = (code, list) => list.split(',').forEach((w) => { P[w.trim().toLowerCase()] = code; });
  add('int', 'hello, goodbye, yes, no');
  add('phr', 'thank you, good morning, how much');
  add('adv', 'please, today, tomorrow, yesterday, early, late, o\'clock, ago');
  add('adj', 'sorry, red, blue, green, yellow, black, white, orange, pink, brown, purple, hot, cold, warm, cheap, expensive, last, busy');
  add('adj', 'happy, sad, angry, tired, hungry, thirsty, bored, scared, sick, fine, tall, short, young, beautiful, kind, funny, strong, long, smart, thin');
  add('num', 'one, two, three, four, five, six, seven, eight, nine, ten');
  add('pv', 'get up');
  add('q', 'where, when, who, why, which');
  add('v', 'sit, stand, run, jump, walk, eat, drink, sleep, read, write, wear, like, dance, swim, play, travel, buy, sell, pay, want');
  add('v', 'ask, know, understand, learn, teach, watch, listen, speak, clean, wash, open, close, help, wait, call');
  add('n', 'name, friend, mother, father, sister, brother, baby, family, son, daughter, grandmother, grandfather');
  add('n', 'water, milk, bread, rice, egg, apple, tea, coffee, juice, beer, table, chair, bed, couch, door, window, fridge, lamp, phone, book');
  add('n', 'dog, cat, bird, fish, horse, cow, pig, duck, rabbit, snake, sun, rain, cloud, wind, snow, summer, winter');
  add('n', 'head, hand, eye, ear, nose, mouth, leg, foot, arm, hair, monday, tuesday, wednesday, thursday, friday, saturday, sunday');
  add('n', 'breakfast, lunch, dinner, afternoon, evening, night, teacher, doctor, student, nurse, farmer, driver, cook, singer, worker, job');
  add('n', 'school, hospital, market, park, shop, bank, restaurant, street, home, city, shirt, dress, shoe, hat, coat, sock, jeans, bag, clothes');
  add('n', 'music, sport, football, game, movie, song, car, bus, bike, train, plane, boat, taxi, motorbike, ticket, money, price, cash');
  add('n', 'question, answer, pen, pencil, notebook, classroom, homework, lesson, test, english, chicken, meat, vegetable, fruit, banana');
  add('n', 'cake, soup, salt, sugar, sandwich, hour, minute, month, birthday, party, holiday, weekend');
  // ===== TỪ BÀI 26: tạo tự động bởi scripts/build-content.mjs, không sửa tay =====
  add('n', 'man, woman, boy, girl, child, adult, people, neighbor, guest, stranger, kitchen, knife, fork, spoon, plate, bowl, cup, glass, bottle, oven');
  add('n', 'bedroom, bathroom, living room, garden, wall, floor, roof, stairs, key, mirror, shower, soap, towel, toothbrush, toothpaste, toilet, comb, shampoo, bathtub, tissue');
  add('n', 'potato, tomato, carrot, onion, corn, mushroom, cucumber, garlic, pepper, bean, grape, lemon, mango, strawberry, pineapple, watermelon, peach, coconut, pear, cherry');
  add('n', 'cheese, butter, noodles, pizza, beef, pork, seafood, salad, chocolate, ice cream, face, neck, shoulder, finger, knee, back, tooth, stomach, skin, heart');
  add('n', 'medicine, fever, headache, toothache, pain, dentist, appointment, lion, tiger, elephant, monkey, bear, wolf, giraffe, kangaroo, crocodile, zebra, bee, ant, butterfly');
  add('n', 'spider, mosquito, frog, mouse, turtle, worm, snail, mountain, river, sea, beach, forest, lake, island, tree, flower, grass, weather, sky, star');
  add('n', 'moon, storm, fog, lightning, thunder, temperature, umbrella, bridge, church, museum, library, airport, station, factory, hotel, post office, corner, road, traffic, traffic light');
  add('n', 'helmet, truck, ship, subway, passenger, parking lot, gas station, left, right, north, south, east, west, map, dictionary, ruler, eraser, calculator, backpack, blackboard');
  add('n', 'page, exercise, mistake, exam, subject, math, science, history, geography, art, literature, chemistry, physics, biology, computer, laptop, keyboard, screen, camera, battery');
  add('n', 'printer, headphones, website, password, police officer, firefighter, engineer, pilot, soldier, waiter, lawyer, artist, businessman, secretary, basketball, tennis, volleyball, badminton, player, team');
  add('n', 'goal, race, winner, stadium, guitar, piano, drum, violin, band, concert, theater, photo, painting, cartoon, glasses, ring, necklace, earring, gloves, belt');
  add('n', 'scarf, wallet, jacket, boots, skirt, sweater, uniform, tie, suit, t-shirt, shorts, pajamas, swimsuit, pocket, gift, candle, balloon, fireworks, wedding, christmas');
  add('n', 'card, lantern, parade, costume, trip, passport, suitcase, tourist, tent, postcard, souvenir, vacation, reservation');
  add('adj', 'big, small, new, heavy, light, full, empty, dirty, dry, wet, healthy');
  add('v', 'cough, rest, turn, come, leave, arrive, drive, ride, fly, climb, follow, carry, stop, take, give, put, push, pull, throw, catch');
  add('v', 'hold, cut, touch, say, tell, talk, shout, laugh, cry, smile, whisper, invite, agree, camp');
  add('adv', 'straight');
  add('prep', 'near');
  // ===== HẾT PHẦN TẠO TỰ ĐỘNG =====
  D.pos = P;
  D.posNames = { n: 'danh từ', v: 'động từ', adj: 'tính từ', adv: 'trạng từ', num: 'số từ', int: 'thán từ', phr: 'cụm từ', pv: 'cụm động từ', q: 'từ để hỏi',
    pron: 'đại từ', prep: 'giới từ', conj: 'liên từ', det: 'từ hạn định', mod: 'động từ khuyết thiếu' };
})();
