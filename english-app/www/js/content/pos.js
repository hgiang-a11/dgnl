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
  add('n', 'card, lantern, parade, costume, trip, passport, suitcase, tourist, tent, postcard, souvenir, vacation, reservation, relationship, couple, husband, wife, cousin, uncle, aunt');
  add('n', 'nephew, niece, relative, birth, childhood, teenager, youth, marriage, divorce, retirement, generation, funeral, death, office, desk, meeting, boss, colleague, document, file');
  add('n', 'schedule, deadline, photocopier, resume, interview, salary, experience, skill, employee, employer, promotion, email, message, envelope, stamp, address, signature, internet, network, application');
  add('n', 'video, link, charger, notification, account, credit card, coin, bill, loan, savings, customer, cashier, shopping cart, receipt, discount, refund, sale, brand, quality, barcode');
  add('n', 'recipe, ingredient, flour, pan, menu, chef, dessert, tip, napkin, flight, boarding pass, gate, luggage, customs, runway, departure, arrival, delay, seat belt, reception');
  add('n', 'lobby, elevator, suite, housekeeper, blanket, pillow, view, broom, vacuum cleaner, washing machine, laundry, iron, trash, shelf, drawer, curtain, carpet, cabinet, armchair, wardrobe');
  add('n', 'ceiling, fan, light bulb, hammer, nail, screwdriver, saw, ladder, rope, scissors, glue, needle, tape, ambulance, emergency, surgeon, operation, wheelchair, injection, bandage');
  add('n', 'prescription, pharmacy, pill, accident, injury, blood, wound, bruise, crutch, gym, yoga, coach, muscle, weight, diet, energy, environment, pollution, nature, planet');
  add('n', 'plastic, waste, smoke, disaster, earthquake, flood, tornado, drought, volcano, landslide, tsunami, desert, valley, waterfall, cave, cliff, jungle, field, hill, coast');
  add('n', 'ocean, farm, barn, sheep, goat, tractor, crop, harvest, seed, soil, fence, building, apartment, skyscraper, tower, construction, crane, brick, cement, wood');
  add('n', 'stone, newspaper, magazine, article, headline, journalist, reporter, channel, audience, advertisement, actor, actress, director, scene, comedy, novel, author, character, hero, poem');
  add('n', 'law, crime, thief, police station, prison, judge, witness, victim, university, campus, dormitory, professor, lecture, semester, assignment, degree, scholarship, circle, square, triangle');
  add('n', 'rectangle, length, height, distance, speed, amount, half, company, client, contract, budget, profit, loss, investment, shareholder, agenda, conference, presentation, participant, proposal');
  add('n', 'chart, campaign, consumer, slogan, logo, billboard, leaflet, survey, trend, target, machinery, equipment, assembly line, raw material, warehouse, packaging, defect, shipment, container, courier');
  add('n', 'parcel, freight, forklift, invoice, label, candidate, qualification, intern, supervisor, workload, overtime, bonus, pension, software, hardware, database, server, device, satellite, robot');
  add('n', 'sensor, artificial intelligence, hacker, virus, firewall, backup, fingerprint, privacy, threat, access, laboratory, scientist, experiment, microscope, telescope, chemical, substance, theory, discovery, universe');
  add('n', 'galaxy, solar system, astronaut, spacecraft, rocket, orbit, gravity, comet, crater, electricity, solar panel, wind turbine, power plant, generator, coal, petroleum, fuel, climate, greenhouse, glacier');
  add('n', 'emission, carbon dioxide, deforestation, wildlife, conservation, brain, lung, liver, kidney, bone, spine, skull, skeleton, vein, nerve, disease, symptom, infection, allergy, epidemic');
  add('n', 'vaccine, treatment, therapy, nutrition, protein, vitamin, calorie, fiber, appetite, obesity, vegetarian, emotion, personality, habit, memory, stress, anxiety, depression, confidence, motivation');
  add('n', 'kindergarten, principal, tutor, curriculum, tuition, diploma, literacy, discipline, research, gallery, exhibition, sculpture, statue, portrait, masterpiece, canvas, pottery, architect, orchestra, conductor');
  add('n', 'choir, stage, microphone, applause, rehearsal, lyrics, melody, rhythm, king, queen, castle, empire, civilization, revolution, monument, tomb, treasure, government, president, minister');
  add('n', 'parliament, election, citizen, policy, democracy, flag, court, trial, lawsuit, jury, evidence, suspect, penalty, army, navy, weapon, tank, shield, battle, enemy');
  add('n', 'victory, vehicle, engine, brake, steering wheel, tire, windshield, license, lane, pedestrian, traffic jam, population, resident, suburb, slum, infrastructure, sidewalk, highway, tunnel, fountain');
  add('n', 'public transport, landlord, tenant, rent, lease, mortgage, property, furniture, plumber, electrician, fashion, designer, tailor, fabric, leather, pattern, jewelry, cosmetics, perfume, leftover');
  add('n', 'adventure, explorer, backpacker, compass, trail, summit, wilderness, paddle, parachute, scuba diving, asset, liability, revenue, currency, inflation, recession, stock market, dividend, bankruptcy, audit');
  add('n', 'leadership, strategy, objective, initiative, vision, consensus, entrepreneur, startup, venture, prototype, patent, innovation, breakthrough, competitor, niche, franchise, debate, argument, controversy, assumption');
  add('n', 'perspective, criticism, compromise, journalism, coverage, editorial, tabloid, press conference, censorship, propaganda, misinformation, bias, inequality, discrimination, poverty, charity, refugee, immigrant, minority, welfare');
  add('n', 'volunteer, legislation, prosecutor, verdict, testimony, custody, bail, fraud, corruption, diplomat, ambassador, embassy, treaty, alliance, sanction, border, territory, sovereignty, ceasefire, cell');
  add('n', 'organism, species, bacteria, gene, chromosome, mutation, evolution, habitat, predator, atom, molecule, particle, liquid, solid, acid, magnet, radiation, friction, velocity, stethoscope');
  add('n', 'tumor, stroke, paralysis, transplant, anesthesia, rehabilitation, empathy, resilience, perception, intuition, temperament, impulse, obsession, phobia, trauma, subconscious, automation, algorithm, drone, hologram');
  add('n', 'virtual reality, simulation, circuit, semiconductor, biotechnology, nanotechnology, blueprint, skyline, facade, column, dome, arch, courtyard, chandelier, mosaic, scaffolding, genre, plot, narrator, protagonist');
  add('n', 'biography, fable, tragedy, manuscript, metaphor, irony, archaeologist, excavation, artifact, fossil, ruins, relic, mummy, hieroglyph, inscription, dynasty, temple, monk, ritual, pilgrimage');
  add('n', 'heritage, myth, folklore, superstition, harbor, lighthouse, anchor, submarine, shipwreck, coral reef, seaweed, whale, tide, current, eruption, lava, mineral, crystal, sediment, erosion');
  add('n', 'canyon, plateau, peninsula, livestock, dairy, orchard, irrigation, fertilizer, pesticide, famine, plow, glimpse, crisis, explosion, siren, alarm, shelter, wreckage, casualty, hostage');
  add('adj', 'big, small, new, heavy, light, full, empty, dirty, dry, wet, healthy, honest, lazy, shy, brave, polite, rude, patient, friendly, selfish');
  add('adj', 'generous, excited, worried, nervous, proud, surprised, disappointed, jealous, lonely, embarrassed, confused, spicy, sour, sweet, delicious, broken, swollen, fragile, suspicious, nuclear');
  add('adj', 'renewable, endangered, extinct, organic, academic, ancient, guilty, innocent, raw, ripe, bitter, rotten, accountable, credible, homeless, immune, chronic, contagious, sacred, tectonic');
  add('adj', 'fertile, ambitious, arrogant, stubborn, modest, optimistic, cynical, charismatic, cautious, impulsive, meticulous, enormous, tiny, transparent, shiny, rough, smooth, sharp, hollow, steep');
  add('adj', 'narrow');
  add('v', 'cough, rest, turn, come, leave, arrive, drive, ride, fly, climb, follow, carry, stop, take, give, put, push, pull, throw, catch');
  add('v', 'hold, cut, touch, say, tell, talk, shout, laugh, cry, smile, whisper, invite, agree, camp, hire, apply, send, receive, reply, attach');
  add('v', 'search, download, upload, borrow, lend, withdraw, exchange, boil, fry, bake, mix, slice, stir, order, sweep, mop, fold, repair, burn, bleed');
  add('v', 'jog, stretch, sweat, litter, recycle, protect, rescue, survive, broadcast, steal, arrest, graduate, negotiate, launch, discuss, summarize, approve, postpone, sponsor, supply');
  add('v', 'manufacture, inspect, deliver, recruit, resign, install, encrypt, analyze, diagnose, recover, digest, overcome, design, vote, confess, attack, defend, renovate, sew, grill');
  add('v', 'roast, steam, chop, peel, frown, yawn, sneeze, blink, nod, shrug, wave, bow, kneel, whistle, delegate, collaborate, restructure, persuade, contradict, refute');
  add('v', 'bribe, smuggle, worship, cultivate, stumble, crawl, leap, stroll, sprint, limp, wander, glide, tiptoe, gallop, glance, stare, gaze, mumble, stutter, scream');
  add('v', 'giggle, gossip, scold, evacuate, collapse');
  add('adv', 'straight');
  add('prep', 'near');
  add('pv', 'check in, check out');
  // ===== HẾT PHẦN TẠO TỰ ĐỘNG =====
  D.pos = P;
  D.posNames = { n: 'danh từ', v: 'động từ', adj: 'tính từ', adv: 'trạng từ', num: 'số từ', int: 'thán từ', phr: 'cụm từ', pv: 'cụm động từ', q: 'từ để hỏi',
    pron: 'đại từ', prep: 'giới từ', conj: 'liên từ', det: 'từ hạn định', mod: 'động từ khuyết thiếu' };
})();
