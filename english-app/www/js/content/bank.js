/*
 * KHO TỪ: 3600 từ thêm của rương thưởng mỗi ngày và phần nạp từ. Tạo tự động bởi scripts/build-content.mjs từ data/excel.json và data/noi-dung/ — không sửa tay.
 * Mỗi dòng: từ | nghĩa | phiên âm | mã loại từ. Mã từ là K + số thứ tự 4 chữ số, đếm liền từ dòng đầu tiên (K0001).
 */
(function () {
  const D = (window.COURSE_DATA = window.COURSE_DATA || { lessons: [], grammar: [] });
  D.bank = {};
  // A1: K0001–K0310
  D.bank.A1 = `about|về, khoảng|/əˈbaʊt/|prep
above|phía trên|/əˈbʌv/|prep
action|hành động|/ˈækʃn/|n
add|thêm vào; cộng|/æd/|v
after|sau, sau khi|/ˈæftər/|prep
again|lại, lần nữa|/əˈɡen/|adv
age|tuổi|/eɪdʒ/|n
air|không khí|/er/|n
album|tập ảnh, tập nhạc|/ˈælbəm/|n
all|tất cả|/ɔːl/|det
almost|gần như, hầu như|/ˈɔːlmoʊst/|adv
alone|một mình|/əˈloʊn/|adv
along|dọc theo|/əˈlɔːŋ/|prep
already|đã, rồi|/ɔːlˈredi/|adv
also|cũng|/ˈɔːlsoʊ/|adv
always|luôn luôn|/ˈɔːlweɪz/|adv
American|(thuộc) Mỹ|/əˈmerəkən/|adj
another|một cái khác, thêm một|/əˈnʌðər/|det
anyone|bất kỳ ai|/ˈeniwʌn/|pron
anything|bất cứ điều gì|/ˈeniθɪŋ/|pron
April|tháng Tư|/ˈeɪprəl/|n
area|khu vực, diện tích|/ˈeriə/|n
around|xung quanh|/əˈraʊnd/|prep
August|tháng Tám|/ˈɑːɡəst/|n
autumn|mùa thu|/ˈɔːtəm/|n
away|đi xa, cách xa|/əˈweɪ/|adv
bad|xấu, tệ|/bæd/|adj
ball|quả bóng|/bɔːl/|n
because|bởi vì|/bɪˈkɔːz/|conj
become|trở thành|/bɪˈkʌm/|v
before|trước, trước khi|/bɪˈfɔːr/|prep
begin|bắt đầu|/bɪˈɡɪn/|v
behind|phía sau|/bɪˈhaɪnd/|prep
believe|tin, tin tưởng|/bɪˈliːv/|v
below|bên dưới|/bɪˈloʊ/|prep
best|tốt nhất|/best/|adj
better|tốt hơn|/ˈbetər/|adj
between|ở giữa (hai vật)|/bɪˈtwiːn/|prep
billion|một tỷ|/ˈbɪljən/|num
bit|một chút, mẩu nhỏ|/bɪt/|n
body|cơ thể|/ˈbɑːdi/|n
both|cả hai|/boʊθ/|det
box|cái hộp|/bɑːks/|n
break|làm vỡ, làm gãy; nghỉ giải lao|/breɪk/|v
bring|mang đến|/brɪŋ/|v
British|(thuộc) Anh|/ˈbrɪtɪʃ/|adj
build|xây dựng|/bɪld/|v
business|việc kinh doanh|/ˈbɪznəs/|n
care|quan tâm, chăm sóc|/ker/|v
case|trường hợp; vụ án|/keɪs/|n
change|thay đổi|/tʃeɪndʒ/|v
check|kiểm tra|/tʃek/|v
Chinese|(thuộc) Trung Quốc|/tʃaɪˈniːz/|adj
circus|rạp xiếc|/ˈsɜːrkəs/|n
class|lớp học|/klæs/|n
club|câu lạc bộ|/klʌb/|n
code|mã|/koʊd/|n
collection|bộ sưu tập|/kəˈlekʃn/|n
college|trường cao đẳng, đại học|/ˈkɑːlɪdʒ/|n
cookie|bánh quy|/ˈkʊki/|n
cool|mát mẻ; hay, tuyệt|/kuːl/|adj
country|đất nước; miền quê|/ˈkʌntri/|n
course|khóa học|/kɔːrs/|n
cover|che phủ; bìa|/ˈkʌvər/|v
culture|văn hóa|/ˈkʌltʃər/|n
dad|bố, ba|/dæd/|n
dark|tối|/dɑːrk/|adj
December|tháng Mười Hai|/dɪˈsembər/|n
difference|sự khác biệt|/ˈdɪfərəns/|n
different|khác nhau|/ˈdɪfərənt/|adj
difficult|khó|/ˈdɪfəkəlt/|adj
down|xuống|/daʊn/|adv
each|mỗi|/iːtʃ/|det
easy|dễ|/ˈiːzi/|adj
education|giáo dục|/ˌedʒəˈkeɪʃn/|n
eighteen|mười tám|/eɪˈtiːn/|num
eighty|tám mươi|/ˈeɪti/|num
eleven|mười một|/ɪˈlevn/|num
else|khác, nữa|/els/|adv
end|kết thúc, phần cuối|/end/|n
enjoy|thích, tận hưởng|/enˈdʒɔɪ/|v
enough|đủ|/ɪˈnʌf/|det
event|sự kiện|/ɪˈvent/|n
ever|đã từng, bao giờ|/ˈevər/|adv
every|mỗi, mọi|/ˈevəri/|det
everyone|mọi người|/ˈevriwʌn/|pron
everything|mọi thứ|/ˈevriθɪŋ/|pron
example|ví dụ|/ɪɡˈzæmpl/|n
fact|sự thật|/fækt/|n
fall|rơi, ngã; mùa thu|/fɔːl/|v
fast|nhanh|/fæst/|adj
February|tháng Hai|/ˈfebjəweri/|n
feel|cảm thấy|/fiːl/|v
fifteen|mười lăm|/fɪfˈtiːn/|num
fifth|thứ năm|/fɪfθ/|num
fifty|năm mươi|/ˈfɪfti/|num
find|tìm thấy|/faɪnd/|v
finish|hoàn thành, kết thúc|/ˈfɪnɪʃ/|v
first|thứ nhất, đầu tiên|/fɜːrst/|num
food|thức ăn|/fuːd/|n
foreign|(thuộc) nước ngoài|/ˈfɔːrən/|adj
foreigner|người nước ngoài|/ˈfɔːrənər/|n
forget|quên|/fərˈɡet/|v
form|mẫu đơn; hình thức|/fɔːrm/|n
forty|bốn mươi|/ˈfɔːrti/|num
fourteen|mười bốn|/ˌfɔːrˈtiːn/|num
fourth|thứ tư|/fɔːrθ/|num
free|miễn phí; rảnh; tự do|/friː/|adj
French|(thuộc) Pháp|/frentʃ/|adj
front|phía trước|/frʌnt/|n
fun|niềm vui|/fʌn/|n
future|tương lai|/ˈfjuːtʃər/|n
gold|vàng|/ɡoʊld/|n
great|tuyệt vời, vĩ đại|/ɡreɪt/|adj
ground|mặt đất|/ɡraʊnd/|n
group|nhóm|/ɡruːp/|n
grow|lớn lên; trồng|/ɡroʊ/|v
guy|anh chàng|/ɡaɪ/|n
happen|xảy ra|/ˈhæpən/|v
hard|khó; cứng; chăm chỉ|/hɑːrd/|adj
health|sức khỏe|/helθ/|n
hear|nghe thấy|/hɪr/|v
here|ở đây|/hɪr/|adv
herself|chính cô ấy|/hərˈself/|pron
high|cao|/haɪ/|adj
him|anh ấy (làm tân ngữ)|/hɪm/|pron
himself|chính anh ấy|/hɪmˈself/|pron
hope|hy vọng|/hoʊp/|v
house|ngôi nhà|/haʊs/|n
however|tuy nhiên|/haʊˈevər/|adv
hundred|một trăm|/ˈhʌndrəd/|num
ice|nước đá|/aɪs/|n
idea|ý tưởng|/aɪˈdiːə/|n
if|nếu|/ɪf/|conj
imagine|tưởng tượng|/ɪˈmædʒn/|v
important|quan trọng|/ɪmˈpɔːrtənt/|adj
information|thông tin|/ˌɪnfərˈmeɪʃn/|n
international|quốc tế|/ˌɪntərˈnæʃənəl/|adj
into|vào trong|/ˈɪntuː/|prep
itself|chính nó|/ɪtˈself/|pron
January|tháng Một|/ˈdʒænjuːeri/|n
Japanese|(thuộc) Nhật Bản|/ˌdʒæpəˈniːz/|adj
join|tham gia|/dʒɔɪn/|v
July|tháng Bảy|/dʒuːˈlaɪ/|n
June|tháng Sáu|/dʒuːn/|n
just|vừa mới; chỉ|/dʒʌst/|adv
keep|giữ|/kiːp/|v
Korean|(thuộc) Hàn Quốc|/kɔːˈriːən/|adj
land|đất, đất liền|/lænd/|n
language|ngôn ngữ|/ˈlæŋɡwədʒ/|n
large|rộng, lớn|/lɑːrdʒ/|adj
leader|người lãnh đạo|/ˈliːdər/|n
less|ít hơn|/les/|det
let|để, cho phép|/let/|v
letter|lá thư; chữ cái|/ˈletər/|n
life|cuộc sống|/laɪf/|n
little|nhỏ; ít|/ˈlɪtl/|adj
live|sống|/lɪv/|v
local|(thuộc) địa phương|/ˈloʊkl/|adj
lot|nhiều (a lot of)|/lɑːt/|n
low|thấp|/loʊ/|adj
make|làm, tạo ra|/meɪk/|v
many|nhiều (đếm được)|/ˈmeni/|det
March|tháng Ba|/mɑːrtʃ/|n
matter|vấn đề, chuyện|/ˈmætər/|n
May|tháng Năm|/meɪ/|n
maybe|có lẽ|/ˈmeɪbi/|adv
me|tôi (làm tân ngữ)|/miː/|pron
mean|có nghĩa là|/miːn/|v
middle|ở giữa|/ˈmɪdl/|n
million|một triệu|/ˈmɪljən/|num
mind|tâm trí|/maɪnd/|n
mine|của tôi (cái của tôi)|/maɪn/|pron
miss|nhớ; bỏ lỡ|/mɪs/|v
mom|mẹ|/mɑːm/|n
moment|khoảnh khắc, lúc|/ˈmoʊmənt/|n
more|nhiều hơn|/mɔːr/|det
most|hầu hết, nhiều nhất|/moʊst/|det
move|di chuyển|/muːv/|v
much|nhiều (không đếm được)|/mʌtʃ/|det
must|phải|/mʌst/|mod
myself|chính tôi|/maɪˈself/|pron
national|(thuộc) quốc gia|/ˈnæʃənəl/|adj
need|cần|/niːd/|v
never|không bao giờ|/ˈnevər/|adv
news|tin tức|/nuːz/|n
next|tiếp theo, kế tiếp|/nekst/|adj
nineteen|mười chín|/ˈnaɪntiːn/|num
ninety|chín mươi|/ˈnaɪnti/|num
note|ghi chú|/noʊt/|n
nothing|không có gì|/ˈnʌθɪŋ/|pron
November|tháng Mười Một|/noʊˈvembər/|n
number|con số, số|/ˈnʌmbər/|n
October|tháng Mười|/ɑːkˈtoʊbər/|n
off|tắt; rời khỏi|/ɔːf/|adv
officer|sĩ quan, viên chức|/ˈɔːfəsər/|n
often|thường xuyên|/ˈɔːfn/|adv
only|chỉ|/ˈoʊnli/|adv
other|khác|/ˈʌðər/|det
ours|của chúng tôi (cái của chúng tôi)|/ˈaʊərz/|pron
ourselves|chính chúng tôi|/aʊərˈselvz/|pron
out|ra ngoài|/aʊt/|adv
over|phía trên; hơn|/ˈoʊvər/|prep
own|của riêng mình|/oʊn/|adj
paper|giấy|/ˈpeɪpər/|n
past|quá khứ|/pæst/|n
period|giai đoạn, thời kỳ|/ˈpɪriəd/|n
person|người|/ˈpɜːrsn/|n
personal|(thuộc) cá nhân|/ˈpɜːrsɪnəl/|adj
piece|mẩu, miếng|/piːs/|n
place|nơi chốn, địa điểm|/pleɪs/|n
plan|kế hoạch|/plæn/|n
point|điểm|/pɔɪnt/|n
police|cảnh sát|/pəˈliːs/|n
poor|nghèo; tội nghiệp|/puːr/|adj
possible|có thể|/ˈpɑːsəbl/|adj
power|sức mạnh; điện; quyền lực|/ˈpaʊər/|n
practice|sự luyện tập|/ˈpræktəs/|n
pretty|xinh xắn; khá|/ˈprɪti/|adj
probably|có lẽ, có khả năng|/ˈprɑːbəbli/|adv
problem|vấn đề|/ˈprɑːbləm/|n
quickly|một cách nhanh chóng|/ˈkwɪkli/|adv
quite|khá|/kwaɪt/|adv
radio|ra-đi-ô|/ˈreɪdioʊ/|n
ready|sẵn sàng|/ˈredi/|adj
real|thật|/riːl/|adj
really|thật sự|/ˈrɪli/|adv
reason|lý do|/ˈriːzn/|n
remember|nhớ, ghi nhớ|/rɪˈmembər/|v
return|trở lại; trả lại|/rɪˈtɜːrn/|v
rich|giàu|/rɪtʃ/|adj
rule|quy tắc|/ruːl/|n
same|giống nhau|/seɪm/|adj
save|tiết kiệm; cứu; lưu|/seɪv/|v
second|thứ hai; giây|/ˈsekənd/|num
section|phần, mục|/ˈsekʃn/|n
see|nhìn thấy; gặp|/siː/|v
September|tháng Chín|/sepˈtembər/|n
set|bộ|/set/|n
seventeen|mười bảy|/ˈsevəntiːn/|num
seventy|bảy mươi|/ˈsevənti/|num
several|một vài|/ˈsevrəl/|det
share|chia sẻ|/ʃer/|v
show|cho xem, chỉ ra|/ʃoʊ/|v
side|phía, bên|/saɪd/|n
site|địa điểm, công trường; trang mạng|/saɪt/|n
sixteen|mười sáu|/sɪkˈstiːn/|num
sixty|sáu mươi|/ˈsɪksti/|num
social|(thuộc) xã hội|/ˈsoʊʃəl/|adj
someone|ai đó|/ˈsʌmwʌn/|pron
something|điều gì đó|/ˈsʌmθɪŋ/|pron
soon|sớm, sắp|/suːn/|adv
special|đặc biệt|/ˈspeʃəl/|adj
spend|tiêu (tiền); dành (thời gian)|/spend/|v
spring|mùa xuân; suối|/sprɪŋ/|n
start|bắt đầu|/stɑːrt/|v
stay|ở lại|/steɪ/|v
step|bước|/step/|n
still|vẫn|/stɪl/|adv
story|câu chuyện|/ˈstɔːri/|n
study|học, nghiên cứu|/ˈstʌdi/|v
such|như vậy, như thế|/sʌtʃ/|det
sure|chắc chắn|/ʃʊr/|adj
system|hệ thống|/ˈsɪstəm/|n
technology|công nghệ|/tekˈnɑːlədʒi/|n
than|hơn (so sánh)|/ðæn/|conj
theirs|của họ (cái của họ)|/ðerz/|pron
them|họ, chúng (làm tân ngữ)|/ðem/|pron
themselves|chính họ|/ðemˈselvz/|pron
thing|đồ vật, điều|/θɪŋ/|n
think|nghĩ|/θɪŋk/|v
third|thứ ba|/θɜːrd/|num
thirteen|mười ba|/ˈθɜːrtiːn/|num
thirty|ba mươi|/ˈθɜːrti/|num
thousand|một nghìn|/ˈθaʊzənd/|num
through|xuyên qua|/θruː/|prep
together|cùng nhau|/təˈɡeðər/|adv
top|đỉnh, trên cùng|/tɑːp/|n
town|thị trấn|/taʊn/|n
true|đúng, thật|/truː/|adj
try|cố gắng, thử|/traɪ/|v
twelve|mười hai|/twelv/|num
twenty|hai mươi|/ˈtwenti/|num
under|dưới|/ˈʌndər/|prep
until|cho đến khi|/ʌnˈtɪl/|prep
up|lên|/ʌp/|adv
us|chúng tôi, chúng ta (làm tân ngữ)|/ʌs/|pron
use|sử dụng|/juːz/|v
usually|thường thường|/ˈjuːʒəwəli/|adv
very|rất|/ˈveri/|adv
Vietnam|Việt Nam|/vietˈnɑːm/|n
Vietnamese|(thuộc) Việt Nam|/viˌetnɑːˈmiːs/|adj
visit|thăm|/ˈvɪzɪt/|v
war|chiến tranh|/wɔːr/|n
way|con đường; cách|/weɪ/|n
well|tốt, giỏi|/wel/|adv
whose|của ai|/huːz/|q
will|sẽ|/wɪl/|mod
wish|ước, chúc|/wɪʃ/|v
within|trong vòng|/wɪˈðɪn/|prep
without|không có|/wɪˈθaʊt/|prep
word|từ|/wɜːrd/|n
work|làm việc|/wɜːrk/|v
world|thế giới|/wɜːrld/|n
wrong|sai|/rɔːŋ/|adj
yet|chưa, còn|/jet/|adv
yours|của bạn (cái của bạn)|/jʊrz/|pron
yourself|chính bạn|/jʊrˈself/|pron
zero|số không|/ˈzɪroʊ/|num
zone|khu vực, vùng|/zoʊn/|n`;
  // A2: K0311–K1078
  D.bank.A2 = `ability|khả năng|/əˈbɪlətiː/|n
able|có thể, có khả năng|/ˈeɪbl/|adj
absolutely|hoàn toàn, tuyệt đối|/ˌæbsəˈluːtli/|adv
accept|chấp nhận|/ækˈsept/|v
achieve|đạt được|/əˈtʃiːv/|v
across|ngang qua|/əˈkrɔːs/|prep
act|hành động; diễn xuất|/ækt/|v
active|năng động|/ˈæktɪv/|adj
activity|hoạt động|/ækˈtɪvəti/|n
addition|sự thêm vào; phép cộng|/əˈdɪʃn/|n
additional|thêm, bổ sung|/əˈdɪʃənəl/|adj
administration|sự quản lý, hành chính|/ædˌmɪnɪˈstreɪʃn/|n
admit|thừa nhận; nhận vào|/ədˈmɪt/|v
advantage|lợi thế|/ædˈvæntɪdʒ/|n
advice|lời khuyên|/ædˈvaɪs/|n
afraid|sợ|/əˈfreɪd/|adj
against|chống lại; dựa vào|/əˈɡenst/|prep
agency|đại lý, cơ quan|/ˈeɪdʒənsi/|n
agent|người đại diện, đại lý|/ˈeɪdʒənt/|n
ahead|phía trước|/əˈhed/|adv
alive|còn sống|/əˈlaɪv/|adj
allow|cho phép|/əˈlaʊ/|v
although|mặc dù|/ɔːlˈðoʊ/|conj
analysis|sự phân tích|/əˈnæləsəs/|n
anniversary|ngày kỷ niệm|/ˌænəˈvɜːrsəri/|n
annual|hằng năm|/ˈænjuːəl/|adj
anybody|bất kỳ ai|/ˈenibɑːdi/|pron
anymore|nữa (không còn)|/ˌeniˈmɔːr/|adv
anyway|dù sao đi nữa|/ˈeniweɪ/|adv
anywhere|bất cứ đâu|/ˈeniwer/|adv
apart|tách ra, cách nhau|/əˈpɑːrt/|adv
apologize|xin lỗi|/əˈpɑːlədʒaɪz/|v
apparently|dường như|/əˈperəntli/|adv
appear|xuất hiện|/əˈpɪr/|v
appearance|vẻ ngoài; sự xuất hiện|/əˈpɪrəns/|n
appreciate|trân trọng, cảm kích|/əˈpriːʃieɪt/|v
appropriate|phù hợp|/əˈproʊpriət/|adj
argue|tranh cãi|/ˈɑːrɡjuː/|v
asleep|đang ngủ|/əˈsliːp/|adj
assistant|trợ lý|/əˈsɪstənt/|n
association|hiệp hội|/əˌsoʊsiˈeɪʃn/|n
attempt|nỗ lực, sự cố gắng|/əˈtempt/|n
attention|sự chú ý|/əˈtenʃn/|n
attitude|thái độ|/ˈætətuːd/|n
attractive|thu hút, hấp dẫn|/əˈtræktɪv/|adj
audio|âm thanh|/ˈɑːdioʊ/|n
automatically|một cách tự động|/ˌɔːtəˈmætɪkli/|adv
available|có sẵn, rảnh|/əˈveɪləbl/|adj
average|trung bình|/ˈævərɪdʒ/|adj
avoid|tránh|/əˈvɔɪd/|v
awake|tỉnh giấc, thức|/əˈweɪk/|adj
award|giải thưởng|/əˈwɔːrd/|n
awesome|tuyệt vời|/ˈɔːsəm/|adj
awful|kinh khủng, tệ hại|/ˈɑːfl/|adj
background|nền; lý lịch|/ˈbækɡraʊnd/|n
bar|quán rượu; thanh|/bɑːr/|n
base|nền tảng, căn cứ|/beɪs/|n
baseball|bóng chày|/ˈbeɪsbɔːl/|n
basic|cơ bản|/ˈbeɪsɪk/|adj
basically|về cơ bản|/ˈbeɪsɪkli/|adv
basket|cái giỏ, rổ|/ˈbæskət/|n
bath|sự tắm|/bæθ/|n
beauty|vẻ đẹp|/ˈbjuːti/|n
behavior|hành vi|/bɪˈheɪvjər/|n
beside|bên cạnh|/bɪˈsaɪd/|prep
beyond|vượt ra ngoài|/bɪˈɑːnd/|prep
blank|trống (giấy, chỗ)|/blæŋk/|adj
blind|mù|/blaɪnd/|adj
block|khối; dãy nhà|/blɑːk/|n
blow|thổi|/bloʊ/|v
board|bảng; ban (điều hành)|/bɔːrd/|n
boring|nhàm chán|/ˈbɔːrɪŋ/|adj
boyfriend|bạn trai|/ˈbɔɪfrend/|n
breathe|thở|/briːð/|v
bright|sáng; thông minh|/braɪt/|adj
brilliant|xuất sắc, rực rỡ|/ˈbrɪljənt/|adj
brush|chải; bàn chải|/brʌʃ/|v
bucket|cái xô|/ˈbʌkət/|n
bush|bụi cây|/bʊʃ/|n
button|cái nút; cúc áo|/ˈbʌtn/|n
cafeteria|nhà ăn tự phục vụ|/ˌkæfəˈtɪriə/|n
cage|cái lồng|/keɪdʒ/|n
calendar|lịch|/ˈkæləndər/|n
calm|bình tĩnh|/kɑːm/|adj
cancer|bệnh ung thư|/ˈkænsər/|n
candy|kẹo|/ˈkændi/|n
cap|mũ lưỡi trai; nắp|/kæp/|n
capital|thủ đô; vốn|/ˈkæpətl/|n
captain|thuyền trưởng; đội trưởng|/ˈkæptn/|n
career|sự nghiệp|/kəˈrɪr/|n
careful|cẩn thận|/ˈkerfl/|adj
carefully|một cách cẩn thận|/ˈkerfəli/|adv
cause|gây ra; nguyên nhân|/kɑːz/|v
celebrate|ăn mừng, tổ chức|/ˈseləbreɪt/|v
celebration|lễ kỷ niệm|/ˌseləˈbreɪʃn/|n
cent|đồng xu (1/100 đô la)|/sent/|n
center|trung tâm|/ˈsentər/|n
central|(thuộc) trung tâm|/ˈsentrəl/|adj
century|thế kỷ|/ˈsentʃəri/|n
certain|chắc chắn; nhất định|/ˈsɜːrtn/|adj
certainly|chắc chắn rồi|/ˈsɜːrtənli/|adv
chain|dây xích; chuỗi|/tʃeɪn/|n
champion|nhà vô địch|/ˈtʃæmpiən/|n
championship|giải vô địch|/ˈtʃæmpiənʃɪp/|n
chance|cơ hội; khả năng|/tʃæns/|n
chapter|chương (sách)|/ˈtʃæptər/|n
charge|tính phí; sạc|/tʃɑːrdʒ/|v
chest|ngực; rương|/tʃest/|n
choice|sự lựa chọn|/tʃɔɪs/|n
choose|chọn|/tʃuːz/|v
cinema|rạp chiếu phim|/ˈsɪnəmə/|n
civil|(thuộc) dân sự|/ˈsɪvl/|adj
claim|khẳng định; đòi|/kleɪm/|v
clean up|dọn dẹp|/kliːn ʌp/|pv
clear|rõ ràng; trong|/klɪr/|adj
clearly|một cách rõ ràng|/ˈklɪrli/|adv
clever|thông minh, khéo léo|/ˈklevər/|adj
click|nhấp chuột|/klɪk/|v
clock|đồng hồ (treo, để bàn)|/klɑːk/|n
cloth|miếng vải|/klɔːθ/|n
clothing|quần áo|/ˈkloʊðɪŋ/|n
cloudy|nhiều mây|/ˈklaʊdi/|adj
collect|sưu tầm, thu thập|/kəˈlekt/|v
come back|quay lại|/kʌm bæk/|pv
comfortable|thoải mái|/ˈkʌmfərtəbl/|adj
comic|truyện tranh|/ˈkɑːmɪk/|n
committee|ủy ban|/kəˈmɪti/|n
common|phổ biến, chung|/ˈkɑːmən/|adj
communication|sự giao tiếp|/kəˌmjuːnəˈkeɪʃn/|n
compare|so sánh|/kəmˈper/|v
competition|cuộc thi; sự cạnh tranh|/ˌkɑːmpəˈtɪʃn/|n
complete|hoàn thành|/kəmˈpliːt/|v
completely|hoàn toàn|/kəmˈpliːtli/|adv
condition|điều kiện; tình trạng|/kənˈdɪʃn/|n
connect|kết nối|/kəˈnekt/|v
consider|cân nhắc|/kənˈsɪdər/|v
contact|liên lạc|/ˈkɑːntækt/|v
contest|cuộc thi|/ˈkɑːntest/|n
context|bối cảnh, ngữ cảnh|/ˈkɑːntekst/|n
continue|tiếp tục|/kənˈtɪnjuː/|v
contrast|sự tương phản|/ˈkɑːntræst/|n
control|kiểm soát, điều khiển|/kənˈtroʊl/|v
conversation|cuộc trò chuyện|/ˌkɑːnvərˈseɪʃn/|n
copy|sao chép|/ˈkɑːpi/|v
correct|đúng, chính xác|/kəˈrekt/|adj
cost|chi phí; tốn|/kɑːst/|n
count|đếm|/kaʊnt/|v
crash|đâm, va chạm|/kræʃ/|v
crazy|điên rồ|/ˈkreɪzi/|adj
cream|kem (sữa, bôi)|/kriːm/|n
create|tạo ra|/kriˈeɪt/|v
creative|sáng tạo|/kriˈeɪtɪv/|adj
credit|tín dụng; sự ghi nhận|/ˈkredət/|n
cross|băng qua|/krɔːs/|v
crowd|đám đông|/kraʊd/|n
crowded|đông đúc|/ˈkraʊdəd/|adj
currently|hiện tại|/ˈkɜːrəntli/|adv
cute|dễ thương|/kjuːt/|adj
cycle|đạp xe; chu kỳ|/ˈsaɪkl/|v
daddy|bố, ba (thân mật)|/ˈdædi/|n
daily|hằng ngày|/ˈdeɪli/|adj
danger|sự nguy hiểm|/ˈdeɪndʒər/|n
dangerous|nguy hiểm|/ˈdeɪndʒərəs/|adj
date|ngày tháng; cuộc hẹn hò|/deɪt/|n
dead|chết|/ded/|adj
deaf|điếc|/def/|adj
deal|thỏa thuận, giao dịch|/diːl/|n
dear|thân mến, thân yêu|/dɪr/|adj
decide|quyết định|/dɪˈsaɪd/|v
decision|quyết định|/dɪˈsɪʒn/|n
deep|sâu|/diːp/|adj
defense|sự phòng thủ|/dɪˈfens/|n
definitely|chắc chắn, dứt khoát|/ˈdefənətli/|adv
department|phòng ban, khoa|/dɪˈpɑːrtmənt/|n
describe|miêu tả|/dɪˈskraɪb/|v
description|sự miêu tả|/dɪˈskrɪpʃn/|n
destroy|phá hủy|/dɪˈstrɔɪ/|v
detail|chi tiết|/ˈdiːteɪl/|n
develop|phát triển|/dɪˈveləp/|v
development|sự phát triển|/dɪˈveləpmənt/|n
dialogue|đoạn hội thoại|/ˈdaɪəlɔːɡ/|n
diary|nhật ký|/ˈdaɪəri/|n
die|chết|/daɪ/|v
direct|trực tiếp|/dəˈrekt/|adj
direction|phương hướng|/dəˈrekʃn/|n
disappear|biến mất|/ˌdɪsəˈpɪr/|v
discussion|cuộc thảo luận|/dɪˈskʌʃn/|n
dish|món ăn; cái đĩa|/dɪʃ/|n
dishwasher|máy rửa chén|/ˈdɪʃwɑːʃər/|n
district|quận, huyện|/ˈdɪstrɪkt/|n
doll|búp bê|/dɑːl/|n
dollar|đô la|/ˈdɑːlər/|n
double|gấp đôi|/ˈdʌbl/|adj
downstairs|tầng dưới|/ˈdaʊnsterz/|adv
drama|kịch, phim chính kịch|/ˈdrɑːmə/|n
draw|vẽ|/drɔː/|v
drawing|bức vẽ|/ˈdrɔːɪŋ/|n
dream|giấc mơ|/driːm/|n
drop|làm rơi|/drɑːp/|v
drug|thuốc; ma túy|/drʌɡ/|n
during|trong suốt|/ˈdʊrɪŋ/|prep
earn|kiếm (tiền)|/ɜːrn/|v
earth|trái đất|/ɜːrθ/|n
easily|một cách dễ dàng|/ˈiːzəli/|adv
economic|(thuộc) kinh tế|/ˌekəˈnɑːmɪk/|adj
editor|biên tập viên|/ˈedətər/|n
educational|(thuộc) giáo dục|/ˌedʒəˈkeɪʃənəl/|adj
effect|tác động, hiệu quả|/ɪˈfekt/|n
effort|nỗ lực|/ˈefərt/|n
either|cũng không; một trong hai|/ˈiːðər/|adv
electric|chạy bằng điện|/ɪˈlektrɪk/|adj
elementary|sơ cấp, tiểu học|/ˌeləˈmentri/|adj
elsewhere|ở nơi khác|/ˈelswer/|adv
encourage|khuyến khích|/enˈkɜːrɪdʒ/|v
engaged|đã đính hôn; bận|/enˈɡeɪdʒd/|adj
enter|đi vào; nhập|/ˈentər/|v
entertainment|sự giải trí|/ˌentərˈteɪnmənt/|n
entire|toàn bộ|/ɪnˈtaɪər/|adj
entrance|lối vào|/ˈentrəns/|n
episode|tập (phim)|/ˈepəsoʊd/|n
error|lỗi|/ˈerər/|n
especially|đặc biệt là|/əˈspeʃli/|adv
establish|thành lập|/ɪˈstæblɪʃ/|v
even|thậm chí|/ˈiːvɪn/|adv
everybody|mọi người|/ˈevribɑːdi/|pron
everyday|hằng ngày, thường ngày|/ˈevrideɪ/|adj
everywhere|khắp nơi|/ˈevriwer/|adv
exactly|chính xác|/ɪɡˈzæktli/|adv
excellent|xuất sắc|/ˈeksələnt/|adj
except|ngoại trừ|/ɪkˈsept/|prep
exciting|thú vị, sôi động|/ɪkˈsaɪtɪŋ/|adj
excuse|lý do, cớ; thứ lỗi|/ɪkˈskjuːs/|n
exist|tồn tại|/ɪɡˈzɪst/|v
exit|lối ra|/ˈeɡzɪt/|n
expect|mong đợi|/ɪkˈspekt/|v
explain|giải thích|/ɪkˈspleɪn/|v
express|bày tỏ|/ɪkˈspres/|v
expression|sự diễn đạt; biểu cảm|/ɪkˈspreʃn/|n
extra|thêm, phụ|/ˈekstrə/|adj
extremely|cực kỳ|/ekˈstriːmli/|adv
fail|thất bại; trượt|/feɪl/|v
fair|công bằng; hội chợ|/fer/|adj
fairly|khá; một cách công bằng|/ˈferli/|adv
familiar|quen thuộc|/fəˈmɪljər/|adj
famous|nổi tiếng|/ˈfeɪməs/|adj
fantastic|tuyệt vời|/fænˈtæstɪk/|adj
far|xa|/fɑːr/|adv
fat|béo; chất béo|/fæt/|adj
fault|lỗi, khuyết điểm|/fɔːlt/|n
favor|sự giúp đỡ, ân huệ|/ˈfeɪvər/|n
fear|nỗi sợ|/fɪr/|n
fee|phí|/fiː/|n
feed|cho ăn|/fiːd/|v
feeling|cảm giác|/ˈfiːlɪŋ/|n
female|(thuộc) giống cái, nữ|/ˈfiːmeɪl/|adj
festival|lễ hội|/ˈfestəvl/|n
few|ít, vài|/fjuː/|det
fight|đánh nhau, chiến đấu|/faɪt/|v
figure|con số; hình dáng|/ˈfɪɡjər/|n
fill|làm đầy, điền|/fɪl/|v
fill in|điền vào|/fɪl ɪn/|pv
film|phim|/fɪlm/|n
final|cuối cùng|/ˈfaɪnəl/|adj
finally|cuối cùng thì|/ˈfaɪnəli/|adv
financial|(thuộc) tài chính|/fəˈnænʃəl/|adj
fire|lửa, đám cháy|/ˈfaɪər/|n
fishing|việc câu cá|/ˈfɪʃɪŋ/|n
fit|vừa vặn|/fɪt/|v
fix|sửa|/fɪks/|v
flat|bằng phẳng; căn hộ|/flæt/|adj
focus|tập trung|/ˈfoʊkəs/|v
foggy|có sương mù|/ˈfɑːɡi/|adj
force|lực; ép buộc|/fɔːrs/|n
forever|mãi mãi|/fəˈrevər/|adv
former|trước đây, cũ|/ˈfɔːrmər/|adj
forum|diễn đàn|/ˈfɔːrəm/|n
forward|về phía trước|/ˈfɔːrwərd/|adv
fox|con cáo|/fɑːks/|n
freedom|sự tự do|/ˈfriːdəm/|n
freezer|tủ đông|/ˈfriːzər/|n
fresh|tươi|/freʃ/|adj
fully|đầy đủ, hoàn toàn|/ˈfʊli/|adv
function|chức năng|/ˈfʌŋkʃn/|n
fur|lông thú|/fɜːr/|n
further|thêm nữa, xa hơn|/ˈfɜːrðər/|adv
gain|đạt được, tăng thêm|/ɡeɪn/|v
garage|nhà để xe|/ɡəˈrɑːʒ/|n
garbage|rác|/ˈɡɑːrbɪdʒ/|n
gas|khí; xăng|/ɡæs/|n
gender|giới tính|/ˈdʒendər/|n
general|chung, tổng quát|/ˈdʒenərəl/|adj
generally|nhìn chung|/ˈdʒenərəli/|adv
gentleman|quý ông|/ˈdʒentəlmən/|n
get off|xuống (xe buýt, tàu)|/ɡet ɔːf/|pv
get on|lên (xe buýt, tàu)|/ɡet ɑːn/|pv
ghost|con ma|/ɡoʊst/|n
giant|khổng lồ; người khổng lồ|/ˈdʒaɪənt/|adj
girlfriend|bạn gái|/ˈɡɜːrlfrend/|n
give back|trả lại|/ɡɪv bæk/|pv
glad|vui mừng|/ɡlæd/|adj
global|toàn cầu|/ˈɡloʊbl/|adj
go out|đi ra ngoài|/ɡoʊ aʊt/|pv
golden|bằng vàng, màu vàng|/ˈɡoʊldn/|adj
golf|môn gôn|/ɡɑːlf/|n
grade|điểm số; lớp|/ɡreɪd/|n
grammar|ngữ pháp|/ˈɡræmər/|n
grandchild|cháu (của ông bà)|/ˈɡrændtʃaɪld/|n
grandma|bà|/ˈɡrændmɑː/|n
grandpa|ông|/ˈɡrændpɑː/|n
grandparent|ông hoặc bà|/ˈɡrændperənt/|n
gray|màu xám|/ɡreɪ/|adj
grow up|lớn lên|/ɡroʊ ʌp/|pv
growth|sự tăng trưởng|/ɡroʊθ/|n
guess|đoán|/ɡes/|v
guide|hướng dẫn viên; sách hướng dẫn|/ɡaɪd/|n
handle|xử lý; tay cầm|/ˈhændl/|v
handsome|đẹp trai|/ˈhænsəm/|adj
hang|treo|/hæŋ/|v
hardly|hầu như không|/ˈhɑːrdli/|adv
hate|ghét|/heɪt/|v
heat|nhiệt, sức nóng|/hiːt/|n
heavily|nặng nề; nhiều|/ˈhevəli/|adv
hers|của cô ấy (cái của cô ấy)|/hɜːrz/|pron
hide|trốn, giấu|/haɪd/|v
hiking|việc đi bộ đường dài|/ˈhaɪkɪŋ/|n
hit|đánh, đụng|/hɪt/|v
hobby|sở thích|/ˈhɑːbi/|n
hole|cái lỗ|/hoʊl/|n
host|chủ nhà; người dẫn chương trình|/hoʊst/|n
housewife|nội trợ|/ˈhaʊswaɪf/|n
huge|rất lớn|/hjuːdʒ/|adj
human|con người|/ˈhjuːmən/|n
hurry|vội vàng|/ˈhɜːri/|v
hurry up|nhanh lên|/ˈhɜːri ʌp/|pv
hurt|làm đau, bị đau|/hɜːrt/|v
ideal|lý tưởng|/aɪˈdiːl/|adj
ill|ốm, bệnh|/ɪl/|adj
illegal|bất hợp pháp|/ɪˈliːɡl/|adj
image|hình ảnh|/ˈɪmədʒ/|n
immediately|ngay lập tức|/ɪˈmiːdiːətli/|adv
impact|tác động|/ˈɪmpækt/|n
importance|tầm quan trọng|/ɪmˈpɔːrtəns/|n
impossible|không thể|/ɪmˈpɑːsəbl/|adj
improve|cải thiện|/ɪmˈpruːv/|v
include|bao gồm|/ɪnˈkluːd/|v
income|thu nhập|/ˈɪnkʌm/|n
increase|tăng|/ɪnˈkriːs/|v
indeed|quả thực|/ɪnˈdiːd/|adv
independence|sự độc lập|/ˌɪndɪˈpendəns/|n
independent|độc lập|/ˌɪndɪˈpendənt/|adj
industry|ngành công nghiệp|/ˈɪndəstri/|n
inner|bên trong|/ˈɪnər/|adj
insect|côn trùng|/ˈɪnsekt/|n
inside|bên trong|/ɪnˈsaɪd/|prep
instead|thay vào đó|/ɪnˈsted/|adv
instruction|lời chỉ dẫn|/ɪnˈstrʌkʃn/|n
instrument|nhạc cụ; dụng cụ|/ˈɪnstrəmənt/|n
insurance|bảo hiểm|/ɪnˈʃʊrəns/|n
intelligence|trí thông minh|/ɪnˈtelədʒəns/|n
intelligent|thông minh|/ɪnˈtelədʒənt/|adj
interest|sự quan tâm; lãi suất|/ˈɪntrəst/|n
interested|quan tâm, hứng thú|/ˈɪntrəstɪd/|adj
interesting|thú vị|/ˈɪntrəstɪŋ/|adj
introduce|giới thiệu|/ˌɪntrəˈduːs/|v
invitation|lời mời, thiệp mời|/ˌɪnvɪˈteɪʃn/|n
issue|vấn đề|/ˈɪʃuː/|n
item|món đồ, mục|/ˈaɪtəm/|n
jam|mứt|/dʒæm/|n
joke|câu nói đùa|/dʒoʊk/|n
journey|hành trình|/ˈdʒɜːrni/|n
joy|niềm vui|/dʒɔɪ/|n
junior|cấp dưới, trẻ hơn|/ˈdʒuːnjər/|adj
justice|công lý|/ˈdʒʌstəs/|n
kettle|ấm đun nước|/ˈketl/|n
kick|đá|/kɪk/|v
kid|đứa trẻ|/kɪd/|n
kill|giết|/kɪl/|v
kilogram|ki-lô-gam|/ˈkɪləɡræm/|n
kilometer|ki-lô-mét|/kɪˈlɑːmɪtər/|n
kiss|hôn|/kɪs/|v
kite|con diều|/kaɪt/|n
knock|gõ (cửa)|/nɑːk/|v
knowledge|kiến thức|/ˈnɑːlədʒ/|n
labor|lao động|/ˈleɪbər/|n
lack|sự thiếu|/læk/|n
lady|quý bà|/ˈleɪdi/|n
lamb|cừu non; thịt cừu|/læm/|n
later|sau đó|/ˈleɪtər/|adv
lead|dẫn dắt|/liːd/|v
leaf|lá cây|/liːf/|n
legal|hợp pháp, (thuộc) pháp luật|/ˈliːɡl/|adj
level|mức độ, cấp độ|/ˈlevl/|n
lie|nói dối; nằm|/laɪ/|v
likely|có khả năng|/ˈlaɪkli/|adj
line|hàng, đường kẻ|/laɪn/|n
lip|môi|/lɪp/|n
list|danh sách|/lɪst/|n
look after|chăm sóc|/lʊk ˈæftər/|pv
look for|tìm kiếm|/lʊk fɔːr/|pv
loose|lỏng, rộng|/luːs/|adj
lose|mất; thua|/luːz/|v
loud|to, ồn ào|/laʊd/|adj
lovely|đáng yêu|/ˈlʌvli/|adj
luck|may mắn|/lʌk/|n
lucky|may mắn|/ˈlʌki/|adj
mad|tức giận; điên|/mæd/|adj
magic|phép thuật|/ˈmædʒɪk/|n
mail|thư từ|/meɪl/|n
main|chính|/meɪn/|adj
mainly|chủ yếu|/ˈmeɪnli/|adv
major|lớn, chính yếu|/ˈmeɪdʒər/|adj
majority|đa số|/məˈdʒɔːrəti/|n
male|(thuộc) giống đực, nam|/meɪl/|adj
manage|quản lý; xoay xở được|/ˈmænədʒ/|v
management|sự quản lý|/ˈmænədʒmənt/|n
manager|người quản lý|/ˈmænədʒər/|n
mark|dấu; điểm số|/mɑːrk/|n
married|đã kết hôn|/ˈmerid/|adj
marry|kết hôn|/ˈmeri/|v
match|trận đấu; que diêm|/mætʃ/|n
material|vật liệu, tài liệu|/məˈtɪriəl/|n
meal|bữa ăn|/miːl/|n
medical|(thuộc) y tế|/ˈmedəkl/|adj
member|thành viên|/ˈmembər/|n
mention|đề cập|/ˈmenʃn/|v
metal|kim loại|/ˈmetl/|n
meter|mét|/ˈmiːtər/|n
method|phương pháp|/ˈmeθəd/|n
midnight|nửa đêm|/ˈmɪdnaɪt/|n
mile|dặm|/maɪl/|n
military|(thuộc) quân đội|/ˈmɪləteri/|adj
missing|bị mất, thiếu|/ˈmɪsɪŋ/|adj
mobile|di động|/ˈmoʊbl/|adj
model|người mẫu; mô hình|/ˈmɑːdl/|n
modern|hiện đại|/ˈmɑːdərn/|adj
mostly|phần lớn|/ˈmoʊstli/|adv
movement|sự chuyển động; phong trào|/ˈmuːvmənt/|n
musician|nhạc sĩ, nhạc công|/mjuːˈzɪʃn/|n
mystery|điều bí ẩn|/ˈmɪstəri/|n
nation|quốc gia|/ˈneɪʃn/|n
native|bản địa, bản xứ|/ˈneɪtɪv/|adj
natural|tự nhiên|/ˈnætʃərəl/|adj
nearby|gần đây|/ˈnɪrbaɪ/|adj
nearly|gần như|/ˈnɪrli/|adv
necessary|cần thiết|/ˈnesəseri/|adj
negative|tiêu cực|/ˈneɡətɪv/|adj
net|lưới|/net/|n
nobody|không ai|/ˈnoʊbədi/|pron
noise|tiếng ồn|/nɔɪz/|n
noisy|ồn ào|/ˈnɔɪzi/|adj
normal|bình thường|/ˈnɔːrməl/|adj
notice|để ý; thông báo|/ˈnoʊtəs/|v
object|đồ vật; mục đích|/ˈɑːbdʒekt/|n
occupation|nghề nghiệp|/ˌɑːkjəˈpeɪʃn/|n
offer|đề nghị, cung cấp|/ˈɔːfər/|v
official|chính thức|/əˈfɪʃəl/|adj
oil|dầu|/ɔɪl/|n
once|một lần; khi mà|/wʌns/|adv
online|trực tuyến|/ˈɔːnlaɪn/|adj
operate|vận hành|/ˈɑːpəreɪt/|v
opinion|ý kiến|/əˈpɪnjən/|n
opportunity|cơ hội|/ˌɑːpərˈtuːnəti/|n
opposite|đối diện; trái ngược|/ˈɑːpəzət/|prep
organization|tổ chức|/ˌɔːrɡənəˈzeɪʃn/|n
original|gốc, nguyên bản|/əˈrɪdʒənəl/|adj
outdoor|ngoài trời|/ˈaʊtdɔːr/|adj
outside|bên ngoài|/ˈaʊtsaɪd/|prep
owner|chủ sở hữu|/ˈoʊnər/|n
pack|đóng gói, xếp đồ|/pæk/|v
package|gói hàng|/ˈpækədʒ/|n
paint|sơn, vẽ|/peɪnt/|v
pair|đôi, cặp|/per/|n
pants|quần dài|/pænts/|n
paragraph|đoạn văn|/ˈpærəɡræf/|n
parent|bố hoặc mẹ|/ˈperənt/|n
part|phần, bộ phận|/pɑːrt/|n
particularly|đặc biệt là|/pɑːrˈtɪkjələrli/|adv
partner|đối tác, bạn cặp|/ˈpɑːrtnər/|n
pass|đi qua; thi đỗ|/pæs/|v
path|lối đi|/pæθ/|n
peace|hòa bình|/piːs/|n
percent|phần trăm|/pərˈsent/|n
perfect|hoàn hảo|/ˈpɜːrfɪkt/|adj
perfectly|một cách hoàn hảo|/ˈpɜːrfəktli/|adv
perform|biểu diễn; thực hiện|/pərˈfɔːrm/|v
performance|màn trình diễn; hiệu suất|/pərˈfɔːrməns/|n
perhaps|có lẽ|/pərˈhæps/|adv
permission|sự cho phép|/pərˈmɪʃn/|n
pet|thú cưng|/pet/|n
photographer|nhiếp ảnh gia|/fəˈtɑːɡrəfər/|n
photography|nhiếp ảnh|/fəˈtɑːɡrəfi/|n
physical|(thuộc) thể chất, vật lý|/ˈfɪzɪkl/|adj
pick|chọn; hái|/pɪk/|v
pick up|nhặt lên; đón (ai)|/pɪk ʌp/|pv
picnic|buổi dã ngoại|/ˈpɪknɪk/|n
picture|bức tranh, ảnh|/ˈpɪktʃər/|n
pie|bánh nướng nhân|/paɪ/|n
plant|cây, thực vật|/plænt/|n
playground|sân chơi|/ˈpleɪɡraʊnd/|n
pleasant|dễ chịu|/ˈplezənt/|adj
pleasure|niềm vui thích|/ˈpleʒər/|n
plenty|nhiều, dồi dào|/ˈplenti/|n
plus|cộng, thêm|/plʌs/|prep
poet|nhà thơ|/ˈpoʊət/|n
pool|hồ bơi; bể|/puːl/|n
popular|phổ biến, được ưa thích|/ˈpɑːpjələr/|adj
position|vị trí|/pəˈzɪʃn/|n
positive|tích cực|/ˈpɑːzətɪv/|adj
possibly|có thể|/ˈpɑːsəbli/|adv
poster|áp phích|/ˈpoʊstər/|n
powerful|mạnh mẽ|/ˈpaʊərfl/|adj
pray|cầu nguyện|/preɪ/|v
prefer|thích hơn|/prəˈfɜːr/|v
prepare|chuẩn bị|/priˈper/|v
present|món quà; hiện tại|/ˈprezənt/|n
press|nhấn; báo chí|/pres/|v
pressure|áp lực|/ˈpreʃər/|n
prevent|ngăn chặn|/prɪˈvent/|v
previous|trước đó|/ˈpriːviəs/|adj
pride|niềm tự hào|/praɪd/|n
prince|hoàng tử|/prɪns/|n
princess|công chúa|/ˈprɪnses/|n
private|riêng tư|/ˈpraɪvət/|adj
prize|giải thưởng|/praɪz/|n
process|quy trình|/ˈprɑːses/|n
produce|sản xuất|/prəˈduːs/|v
product|sản phẩm|/ˈprɑːdəkt/|n
production|sự sản xuất|/prəˈdʌkʃn/|n
program|chương trình|/ˈproʊɡræm/|n
project|dự án|/ˈprɑːdʒekt/|n
promise|hứa|/ˈprɑːməs/|v
proper|đúng, thích hợp|/ˈprɑːpər/|adj
provide|cung cấp|/prəˈvaɪd/|v
public|công cộng|/ˈpʌblɪk/|adj
puppy|chó con|/ˈpʌpi/|n
purpose|mục đích|/ˈpɜːrpəs/|n
put on|mặc vào, đội vào|/pʊt ɑːn/|pv
puzzle|câu đố, trò xếp hình|/ˈpʌzl/|n
quarter|một phần tư; quý|/ˈkwɔːrtər/|n
quick|nhanh|/kwɪk/|adj
quiet|yên tĩnh|/ˈkwaɪət/|adj
quiz|bài đố vui, kiểm tra ngắn|/kwɪz/|n
rainbow|cầu vồng|/ˈreɪnboʊ/|n
rainy|có mưa|/ˈreɪni/|adj
raise|nâng lên; nuôi|/reɪz/|v
range|phạm vi|/reɪndʒ/|n
rat|chuột cống|/ræt/|n
rate|tỷ lệ; mức giá|/reɪt/|n
reach|đạt tới|/riːtʃ/|v
reader|người đọc|/ˈriːdər/|n
realize|nhận ra|/ˈriːəlaɪz/|v
recent|gần đây|/ˈriːsənt/|adj
recently|gần đây, mới đây|/ˈriːsəntli/|adv
recommend|đề xuất, giới thiệu|/ˌrekəˈmend/|v
record|ghi lại; kỷ lục|/rɪˈkɔːrd/|v
region|vùng, khu vực|/ˈriːdʒn/|n
regular|đều đặn, thường xuyên|/ˈreɡjələr/|adj
regularly|một cách thường xuyên|/ˈreɡjələrli/|adv
relax|thư giãn|/rɪˈlæks/|v
release|phát hành; thả ra|/riˈliːs/|v
remain|còn lại, vẫn|/rɪˈmeɪn/|v
repeat|lặp lại|/rɪˈpiːt/|v
replace|thay thế|/rɪˈpleɪs/|v
report|báo cáo|/riˈpɔːrt/|n
represent|đại diện|/ˌreprɪˈzent/|v
request|yêu cầu|/rɪˈkwest/|n
respect|tôn trọng|/rɪˈspekt/|v
result|kết quả|/rɪˈzʌlt/|n
review|bài đánh giá; ôn lại|/riːˈvjuː/|n
rock|đá; nhạc rock|/rɑːk/|n
rose|hoa hồng|/roʊz/|n
round|tròn|/raʊnd/|adj
routine|thói quen hằng ngày|/ruːˈtiːn/|n
royal|(thuộc) hoàng gia|/ˈrɔɪəl/|adj
safe|an toàn|/seɪf/|adj
safety|sự an toàn|/ˈseɪfti/|n
sailor|thủy thủ|/ˈseɪlər/|n
sand|cát|/sænd/|n
sauce|nước sốt|/sɔːs/|n
sausage|xúc xích|/ˈsɔːsədʒ/|n
scientific|(thuộc) khoa học|/saɪənˈtɪfɪk/|adj
season|mùa|/ˈsiːzn/|n
seat|chỗ ngồi|/siːt/|n
secret|bí mật|/ˈsiːkrət/|n
security|an ninh|/sɪˈkjʊrəti/|n
seem|dường như|/siːm/|v
senior|cấp cao; lớn tuổi|/ˈsiːnjər/|adj
sense|giác quan; ý nghĩa|/sens/|n
series|chuỗi, loạt; phim dài tập|/ˈsɪriz/|n
serious|nghiêm trọng, nghiêm túc|/ˈsɪriəs/|adj
seriously|một cách nghiêm túc|/ˈsɪriəsli/|adv
serve|phục vụ|/sɜːrv/|v
service|dịch vụ|/ˈsɜːrvəs/|n
shake|lắc, rung|/ʃeɪk/|v
shape|hình dạng|/ʃeɪp/|n
shark|cá mập|/ʃɑːrk/|n
sheet|tờ (giấy); ga giường|/ʃiːt/|n
shine|chiếu sáng|/ʃaɪn/|v
shoot|bắn; quay phim|/ʃuːt/|v
shopping|việc mua sắm|/ˈʃɑːpɪŋ/|n
should|nên|/ʃʊd/|mod
shut|đóng lại|/ʃʌt/|v
sight|thị lực; cảnh|/saɪt/|n
sign|biển báo; ký tên|/saɪn/|n
silence|sự im lặng|/ˈsaɪləns/|n
silent|im lặng|/ˈsaɪlənt/|adj
silver|bạc|/ˈsɪlvər/|n
similar|tương tự|/ˈsɪmələr/|adj
simple|đơn giản|/ˈsɪmpl/|adj
simply|đơn giản là|/ˈsɪmpli/|adv
since|kể từ khi|/sɪns/|prep
single|độc thân; đơn|/ˈsɪŋɡl/|adj
sink|bồn rửa; chìm|/sɪŋk/|n
sit down|ngồi xuống|/sɪt daʊn/|pv
situation|tình huống|/ˌsɪtʃuːˈeɪʃn/|n
skateboard|ván trượt|/ˈskeɪtbɔːrd/|n
ski|trượt tuyết|/skiː/|v
slim|thon thả|/slɪm/|adj
slow|chậm|/sloʊ/|adj
slowly|một cách chậm rãi|/ˈsloʊli/|adv
smell|ngửi, có mùi|/smel/|v
snowy|có tuyết|/ˈsnoʊi/|adj
soccer|bóng đá|/ˈsɑːkər/|n
society|xã hội|/səˈsaɪəti/|n
sofa|ghế sô-pha|/ˈsoʊfə/|n
soft|mềm|/sɑːft/|adj
solution|giải pháp|/səˈluːʃn/|n
solve|giải quyết|/sɑːlv/|v
somebody|ai đó|/ˈsʌmbədi/|pron
sometimes|thỉnh thoảng|/ˈsʌmtaɪmz/|adv
somewhere|ở đâu đó|/ˈsʌmwer/|adv
sound|âm thanh|/saʊnd/|n
source|nguồn|/sɔːrs/|n
space|không gian; khoảng trống|/speɪs/|n
speaker|người nói; cái loa|/ˈspiːkər/|n
specific|cụ thể|/spəˈsɪfɪk/|adj
speech|bài phát biểu|/spiːtʃ/|n
spell|đánh vần|/spel/|v
spot|đốm; địa điểm|/spɑːt/|n
staff|nhân viên (tập thể)|/stæf/|n
stand up|đứng lên|/stænd ʌp/|pv
state|tiểu bang; trạng thái|/steɪt/|n
steak|bít tết|/steɪk/|n
store|cửa hàng|/stɔːr/|n
strange|lạ, kỳ lạ|/streɪndʒ/|adj
stream|dòng suối|/striːm/|n
strength|sức mạnh; điểm mạnh|/streŋkθ/|n
strict|nghiêm khắc|/strɪkt/|adj
strongly|một cách mạnh mẽ|/ˈstrɔːŋli/|adv
stuff|đồ đạc, thứ|/stʌf/|n
stupid|ngu ngốc|/ˈstuːpəd/|adj
style|phong cách|/staɪl/|n
success|sự thành công|/səkˈses/|n
successful|thành công|/səkˈsesfl/|adj
suggest|gợi ý, đề nghị|/səˈdʒest/|v
suggestion|lời gợi ý|/səˈdʒestʃn/|n
sunglasses|kính râm|/ˈsʌnɡlæsɪz/|n
sunny|có nắng|/ˈsʌni/|adj
sunrise|bình minh, lúc mặt trời mọc|/ˈsʌnraɪz/|n
sunset|hoàng hôn, lúc mặt trời lặn|/ˈsʌnset/|n
supermarket|siêu thị|/ˈsuːpərmɑːrkɪt/|n
support|ủng hộ, hỗ trợ|/səˈpɔːrt/|v
surf|lướt sóng, lướt mạng|/sɜːrf/|v
surprise|sự bất ngờ|/sərˈpraɪz/|n
switch|chuyển đổi; công tắc|/swɪtʃ/|v
tail|cái đuôi|/teɪl/|n
take off|cởi ra; cất cánh|/teɪk ɔːf/|pv
talent|tài năng|/ˈtælənt/|n
tap|vòi nước; gõ nhẹ|/tæp/|n
task|nhiệm vụ|/tæsk/|n
taste|nếm, có vị|/teɪst/|v
tax|thuế|/tæks/|n
telephone|điện thoại (bàn)|/ˈteləfoʊn/|n
television|ti vi|/ˈteləvɪʒn/|n
term|thuật ngữ; học kỳ|/tɜːrm/|n
terrible|khủng khiếp, tệ|/ˈterəbl/|adj
text|văn bản, tin nhắn|/tekst/|n
therefore|vì vậy|/ˈðerfɔːr/|adv
thick|dày|/θɪk/|adj
though|mặc dù|/ðoʊ/|conj
throughout|xuyên suốt|/θruːˈaʊt/|prep
throw away|vứt đi|/θroʊ əˈweɪ/|pv
title|tiêu đề|/ˈtaɪtl/|n
toast|bánh mì nướng|/toʊst/|n
toe|ngón chân|/toʊ/|n
tone|giọng điệu, tông|/toʊn/|n
tongue|lưỡi|/tʌŋ/|n
tonight|tối nay|/təˈnaɪt/|adv
tool|công cụ|/tuːl/|n
topic|chủ đề|/ˈtɑːpɪk/|n
total|tổng số|/ˈtoʊtl/|n
tour|chuyến tham quan|/tʊr/|n
toward|về phía|/təˈwɔːrd/|prep
toy|đồ chơi|/tɔɪ/|n
track|đường đua; bài nhạc; dấu vết|/træk/|n
trade|thương mại; trao đổi|/treɪd/|n
tradition|truyền thống|/trəˈdɪʃn/|n
traditional|(thuộc) truyền thống|/trəˈdɪʃənəl/|adj
translate|dịch|/trænzˈleɪt/|v
traveler|người đi du lịch|/ˈtrævələr/|n
trouble|rắc rối|/ˈtrʌbl/|n
truly|thật sự|/ˈtruːli/|adv
trust|tin tưởng|/trʌst/|v
truth|sự thật|/truːθ/|n
try on|thử (quần áo)|/traɪ ɑːn/|pv
tube|ống|/tuːb/|n
turkey|gà tây|/ˈtɜːrki/|n
turn off|tắt (thiết bị)|/tɜːrn ɔːf/|pv
turn on|bật (thiết bị)|/tɜːrn ɑːn/|pv
twice|hai lần|/twaɪs/|adv
twin|anh chị em sinh đôi|/twɪn/|n
type|loại; gõ phím|/taɪp/|n
ugly|xấu xí|/ˈʌɡli/|adj
unfortunately|thật không may|/ʌnˈfɔːrtʃənətli/|adv
unhappy|không vui|/ʌnˈhæpi/|adj
union|liên đoàn, công đoàn|/ˈjuːnjən/|n
unit|đơn vị|/ˈjuːnət/|n
unknown|không rõ, chưa biết|/ʌnˈnoʊn/|adj
unusual|khác thường|/ʌnˈjuːʒuəl/|adj
upset|buồn bực|/ʌpˈset/|adj
upstairs|tầng trên|/ʌpˈsterz/|adv
useful|hữu ích|/ˈjuːsfl/|adj
useless|vô dụng|/ˈjuːsləs/|adj
usual|thường lệ|/ˈjuːʒəwəl/|adj
value|giá trị|/ˈvæljuː/|n
van|xe tải nhỏ, xe van|/væn/|n
various|đa dạng, nhiều loại|/ˈveriəs/|adj
vase|lọ hoa|/veɪs/|n
via|qua, thông qua|/ˈvaɪə/|prep
village|ngôi làng|/ˈvɪlədʒ/|n
violent|bạo lực|/ˈvaɪələnt/|adj
visitor|khách thăm|/ˈvɪzɪtər/|n
voice|giọng nói|/vɔɪs/|n
waitress|nữ bồi bàn|/ˈweɪtrəs/|n
wake|thức dậy, đánh thức|/weɪk/|v
wake up|thức giấc|/weɪk ʌp/|pv
weak|yếu|/wiːk/|adj
wealth|sự giàu có|/welθ/|n
web|mạng; mạng nhện|/web/|n
weekday|ngày trong tuần|/ˈwiːkdeɪ/|n
weekly|hằng tuần|/ˈwiːkli/|adj
weigh|cân, nặng|/weɪ/|v
welcome|chào đón|/ˈwelkəm/|v
whatever|bất cứ cái gì|/wʌˈtevər/|pron
wheel|bánh xe|/wiːl/|n
whether|liệu, có hay không|/ˈweðər/|conj
while|trong khi|/waɪl/|conj
whole|toàn bộ|/hoʊl/|adj
wide|rộng|/waɪd/|adj
widely|rộng rãi|/ˈwaɪdli/|adv
wild|hoang dã|/waɪld/|adj
win|chiến thắng|/wɪn/|v
windy|có gió|/ˈwɪndi/|adj
wine|rượu vang|/waɪn/|n
wing|cánh|/wɪŋ/|n
wise|khôn ngoan|/waɪz/|adj
wonder|tự hỏi; kỳ quan|/ˈwʌndər/|v
wonderful|tuyệt vời|/ˈwʌndərfl/|adj
wooden|bằng gỗ|/ˈwʊdn/|adj
worry|lo lắng|/ˈwɜːri/|v
worse|tệ hơn|/wɜːrs/|adj
worst|tệ nhất|/wɜːrst/|adj
worth|đáng giá|/wɜːrθ/|adj
write down|viết ra, ghi lại|/raɪt daʊn/|pv
writer|nhà văn, người viết|/ˈraɪtər/|n
yard|sân|/jɑːrd/|n
yogurt|sữa chua|/ˈjoʊɡərt/|n
zoo|sở thú|/zuː/|n`;
  // B1: K1079–K2014
  D.bank.B1 = `abroad|ở nước ngoài|/əˈbrɔːd/|adv
absence|sự vắng mặt|/ˈæbsəns/|n
absent|vắng mặt|/ˈæbsənt/|adj
absolute|tuyệt đối|/ˈæbsəluːt/|adj
academy|học viện|/əˈkædəmi/|n
accent|giọng (vùng miền)|/ˈæksent/|n
acceptable|chấp nhận được|/ækˈseptəbl/|adj
accidentally|một cách tình cờ, vô ý|/ˌæksəˈdentəli/|adv
accompany|đi cùng, kèm theo|/əˈkʌmpəni/|v
according to|theo như|/əˈkɔːrdɪŋ tuː/|prep
accountant|kế toán viên|/əˈkaʊntənt/|n
accurate|chính xác|/ˈækjərət/|adj
achievement|thành tựu|/əˈtʃiːvmənt/|n
actual|thực tế|/ˈæktʃəwəl/|adj
actually|thực ra|/ˈæktʃuəli/|adv
adapt|thích nghi|/əˈdæpt/|v
admire|ngưỡng mộ|/ædˈmaɪr/|v
admission|sự nhận vào; phí vào cửa|/ædˈmɪʃn/|n
adopt|nhận nuôi; áp dụng|/əˈdɑːpt/|v
advance|sự tiến bộ|/ədˈvæns/|n
advanced|nâng cao, tiên tiến|/ədˈvænst/|adj
advise|khuyên|/ædˈvaɪz/|v
affair|vụ việc, chuyện|/əˈfer/|n
affect|ảnh hưởng đến|/əˈfekt/|v
afford|đủ tiền mua|/əˈfɔːrd/|v
aggressive|hung hăng|/əˈɡresɪv/|adj
aging|đang già đi|/ˈeɪdʒɪŋ/|adj
agreement|sự đồng ý, thỏa thuận|/əˈɡriːmənt/|n
agriculture|nông nghiệp|/ˈæɡrɪkʌltʃər/|n
aid|sự viện trợ, giúp đỡ|/eɪd/|n
aim|mục đích, mục tiêu|/eɪm/|n
aircraft|máy bay|/ˈerkræft/|n
alcohol|rượu, cồn|/ˈælkəhɑːl/|n
alike|giống nhau|/əˈlaɪk/|adj
alternative|lựa chọn thay thế|/ɔːlˈtɜːrnətɪv/|n
amazing|đáng kinh ngạc|/əˈmeɪzɪŋ/|adj
anger|sự tức giận|/ˈæŋɡər/|n
angle|góc|/ˈæŋɡl/|n
announce|thông báo|/əˈnaʊns/|v
announcement|lời thông báo|/əˈnaʊnsmənt/|n
annoying|phiền phức|/əˈnɔɪɪŋ/|adj
anxious|lo lắng|/ˈæŋkʃəs/|adj
appeal|sức hút; lời kêu gọi|/əˈpiːl/|n
approach|đến gần, tiếp cận|/əˈproʊtʃ/|v
approval|sự chấp thuận|/əˈpruːvl/|n
approximately|xấp xỉ|/əˈprɑːksəmətli/|adv
architecture|kiến trúc|/ˈɑːrkətektʃər/|n
arrangement|sự sắp xếp|/əˈreɪndʒmənt/|n
artificial|nhân tạo|/ˌɑːrtəˈfɪʃəl/|adj
aspect|khía cạnh|/ˈæspekt/|n
assembly|sự lắp ráp; cuộc họp|/əˈsembli/|n
assist|trợ giúp|/əˈsɪst/|v
assistance|sự trợ giúp|/əˈsɪstəns/|n
associated|có liên quan|/əˈsoʊsieɪtɪd/|adj
assume|cho rằng, giả định|/əˈsuːm/|v
athlete|vận động viên|/ˈæθliːt/|n
atmosphere|bầu khí quyển; không khí|/ˈætməsfɪr/|n
attend|tham dự|/əˈtend/|v
attract|thu hút|/əˈtrækt/|v
authority|chính quyền; quyền hạn|/əˈθɔːrəti/|n
automatic|tự động|/ˌɔːtəˈmætɪk/|adj
aware|nhận thức được|/əˈwer/|adj
awareness|sự nhận thức|/əˈwernəs/|n
awkward|ngượng ngùng, vụng về|/ˈɑːkwərd/|adj
badly|một cách tồi tệ|/ˈbædli/|adv
baker|thợ làm bánh|/ˈbeɪkər/|n
bakery|tiệm bánh|/ˈbeɪkəri/|n
balance|sự cân bằng; số dư|/ˈbæləns/|n
ban|cấm|/bæn/|v
bang|tiếng nổ lớn|/bæŋ/|n
basement|tầng hầm|/ˈbeɪsmənt/|n
basis|nền tảng, cơ sở|/ˈbeɪsəs/|n
beat|đánh bại; đập|/biːt/|v
beg|cầu xin|/beɡ/|v
behave|cư xử|/bɪˈheɪv/|v
belief|niềm tin|/bɪˈliːf/|n
bell|cái chuông|/bel/|n
belong|thuộc về|/bɪˈlɔːŋ/|v
bench|ghế dài|/bentʃ/|n
bend|uốn cong, cúi|/bend/|v
beneath|bên dưới|/bɪˈniːθ/|prep
benefit|lợi ích|/ˈbenəfɪt/|n
besides|ngoài ra|/bɪˈsaɪdz/|adv
bet|đánh cược|/bet/|v
bite|cắn|/baɪt/|v
blame|đổ lỗi|/bleɪm/|v
bold|táo bạo; in đậm|/boʊld/|adj
boom|sự bùng nổ|/buːm/|n
boost|thúc đẩy|/buːst/|v
bother|làm phiền|/ˈbɑːðər/|v
bottom|đáy|/ˈbɑːtəm/|n
branch|cành cây; chi nhánh|/bræntʃ/|n
break down|hỏng, ngừng hoạt động|/breɪk daʊn/|pv
breast|ngực, ức|/brest/|n
breath|hơi thở|/breθ/|n
breathing|sự hít thở|/ˈbriːðɪŋ/|n
bride|cô dâu|/braɪd/|n
brief|ngắn gọn|/briːf/|adj
bring up|nuôi dưỡng; nêu ra|/brɪŋ ʌp/|pv
broad|rộng|/brɔːd/|adj
bubble|bong bóng|/ˈbʌbl/|n
bug|con bọ; lỗi phần mềm|/bʌɡ/|n
bullet|viên đạn|/ˈbʊlət/|n
bunch|bó, chùm|/bʌntʃ/|n
burst|nổ tung, vỡ|/bɜːrst/|v
bury|chôn|/ˈberi/|v
buyer|người mua|/ˈbaɪər/|n
cable|dây cáp|/ˈkeɪbl/|n
call off|hủy bỏ|/kɔːl ɔːf/|pv
cancel|hủy bỏ|/ˈkænsl/|v
capable|có khả năng|/ˈkeɪpəbl/|adj
capacity|sức chứa; năng lực|/kəˈpæsəti/|n
capture|bắt giữ; ghi lại|/ˈkæptʃər/|v
carbon|các-bon|/ˈkɑːrbən/|n
careless|bất cẩn|/ˈkerləs/|adj
carry out|thực hiện, tiến hành|/ˈkæri aʊt/|pv
cast|dàn diễn viên|/kæst/|n
casual|thoải mái, thường ngày|/ˈkæʒəwəl/|adj
category|hạng mục, loại|/ˈkætəɡɔːri/|n
celebrity|người nổi tiếng|/səˈlebrɪti/|n
ceremony|buổi lễ|/ˈserəmoʊni/|n
certificate|giấy chứng nhận|/sərˈtɪfɪkət/|n
challenge|thử thách|/ˈtʃæləndʒ/|n
challenging|đầy thử thách|/ˈtʃæləndʒɪŋ/|adj
chase|đuổi theo|/tʃeɪs/|v
chat|tán gẫu|/tʃæt/|v
cheek|má|/tʃiːk/|n
cheer|cổ vũ|/tʃɪr/|v
cheerful|vui vẻ|/ˈtʃɪrfl/|adj
chin|cằm|/tʃɪn/|n
classic|kinh điển|/ˈklæsɪk/|adj
classical|cổ điển|/ˈklæsɪkl/|adj
classified|được phân loại; tuyệt mật|/ˈklæsəfaɪd/|adj
classmate|bạn cùng lớp|/ˈklæsmeɪt/|n
clinic|phòng khám|/ˈklɪnɪk/|n
clip|kẹp; đoạn phim ngắn|/klɪp/|n
clue|manh mối|/kluː/|n
combination|sự kết hợp|/ˌkɑːmbəˈneɪʃn/|n
combine|kết hợp|/kəmˈbaɪn/|v
come across|tình cờ gặp|/kʌm əˈkrɔːs/|pv
comfort|sự thoải mái, an ủi|/ˈkʌmfərt/|n
command|mệnh lệnh|/kəˈmænd/|n
comment|bình luận|/ˈkɑːment/|n
commercial|(thuộc) thương mại|/kəˈmɜːrʃəl/|adj
commit|phạm (tội); cam kết|/kəˈmɪt/|v
commitment|sự cam kết|/kəˈmɪtmənt/|n
communicate|giao tiếp|/kəˈmjuːnəkeɪt/|v
community|cộng đồng|/kəˈmjuːnəti/|n
comparison|sự so sánh|/kəmˈperəsn/|n
compete|cạnh tranh, thi đấu|/kəmˈpiːt/|v
competitive|mang tính cạnh tranh|/kəmˈpetətɪv/|adj
complain|phàn nàn|/kəmˈpleɪn/|v
complaint|lời phàn nàn|/kəmˈpleɪnt/|n
complex|phức tạp|/ˈkɑːmpleks/|adj
complicated|rắc rối, phức tạp|/ˈkɑːmpləkeɪtəd/|adj
concentrate|tập trung|/ˈkɑːnsəntreɪt/|v
concentration|sự tập trung|/ˌkɑːnsənˈtreɪʃn/|n
concept|khái niệm|/ˈkɑːnsept/|n
concern|mối quan tâm, lo ngại|/kənˈsɜːrn/|n
conclude|kết luận|/kənˈkluːd/|v
conclusion|phần kết luận|/kənˈkluːʒn/|n
conduct|tiến hành|/kənˈdʌkt/|v
confident|tự tin|/ˈkɑːnfədənt/|adj
confirm|xác nhận|/kənˈfɜːrm/|v
conflict|xung đột|/ˈkɑːnflɪkt/|n
confuse|gây nhầm lẫn|/kənˈfjuːz/|v
confusing|gây khó hiểu|/kənˈfjuːzɪŋ/|adj
confusion|sự nhầm lẫn|/kənˈfjuːʒn/|n
connection|sự kết nối|/kəˈnekʃn/|n
conscious|tỉnh táo, có ý thức|/ˈkɑːnʃəs/|adj
considerable|đáng kể|/kənˈsɪdərəbl/|adj
consideration|sự cân nhắc|/kənˌsɪdəˈreɪʃn/|n
constant|liên tục, không đổi|/ˈkɑːnstənt/|adj
consume|tiêu thụ|/kənˈsuːm/|v
consumption|sự tiêu thụ|/kənˈsʌmpʃn/|n
contain|chứa|/kənˈteɪn/|v
content|nội dung|/ˈkɑːntent/|n
contribute|đóng góp|/kənˈtrɪbjuːt/|v
contribution|sự đóng góp|/ˌkɑːntrəˈbjuːʃn/|n
convenience|sự tiện lợi|/kənˈviːnjəns/|n
convenient|tiện lợi|/kənˈviːnjənt/|adj
convince|thuyết phục|/kənˈvɪns/|v
copyright|bản quyền|/ˈkɑːpiraɪt/|n
core|cốt lõi|/kɔːr/|n
corporate|(thuộc) công ty|/ˈkɔːrpərət/|adj
corporation|tập đoàn|/ˌkɔːrpəˈreɪʃn/|n
cotton|bông, vải cô-tông|/ˈkɑːtn/|n
counter|quầy|/ˈkaʊntər/|n
courage|lòng can đảm|/ˈkɜːrədʒ/|n
craft|nghề thủ công|/kræft/|n
creation|sự sáng tạo|/kriˈeɪʃn/|n
creativity|óc sáng tạo|/ˌkriːeɪˈtɪvəti/|n
creator|người tạo ra|/kriˈeɪtər/|n
creature|sinh vật|/ˈkriːtʃər/|n
criminal|tội phạm|/ˈkrɪmənəl/|n
critical|quan trọng; hay phê phán|/ˈkrɪtɪkl/|adj
criticize|chỉ trích|/ˈkrɪtɪsaɪz/|v
cruise|chuyến du thuyền|/kruːz/|n
cultural|(thuộc) văn hóa|/ˈkʌltʃərəl/|adj
cure|chữa khỏi|/kjʊr/|v
curious|tò mò|/ˈkjʊriəs/|adj
curve|đường cong|/kɜːrv/|n
custom|phong tục|/ˈkʌstəm/|n
cut down on|cắt giảm|/kʌt daʊn ɑːn/|pv
damage|thiệt hại|/ˈdæmədʒ/|n
dancer|vũ công|/ˈdænsər/|n
dare|dám|/der/|v
darkness|bóng tối|/ˈdɑːrknəs/|n
data|dữ liệu|/ˈdeɪtə/|n
deal with|giải quyết, đối phó|/diːl wɪð/|pv
dealer|người buôn bán|/ˈdiːlər/|n
debt|khoản nợ|/det/|n
decade|thập kỷ|/ˈdekeɪd/|n
decline|giảm; từ chối|/dɪˈklaɪn/|v
decrease|giảm|/dɪˈkriːs/|v
dedicated|tận tụy|/ˈdedəkeɪtəd/|adj
defeat|đánh bại|/dɪˈfiːt/|v
definition|định nghĩa|/ˌdefəˈnɪʃn/|n
delayed|bị trì hoãn|/dɪˈleɪd/|adj
delegation|phái đoàn|/ˌdeləˈɡeɪʃn/|n
delete|xóa|/dɪˈliːt/|v
delivery|sự giao hàng|/dɪˈlɪvəri/|n
demand|nhu cầu, yêu cầu|/dɪˈmænd/|n
democratic|dân chủ|/ˌdeməˈkrætɪk/|adj
demonstrate|chứng minh; trình diễn|/ˈdemənstreɪt/|v
deny|phủ nhận|/dɪˈnaɪ/|v
depart|khởi hành|/dɪˈpɑːrt/|v
depend|phụ thuộc|/dɪˈpend/|v
depend on|phụ thuộc vào|/dɪˈpend ɑːn/|pv
dependent|phụ thuộc|/dɪˈpendənt/|adj
depressed|chán nản, trầm cảm|/dɪˈprest/|adj
depth|độ sâu|/depθ/|n
deserve|xứng đáng|/dɪˈzɜːrv/|v
desire|mong muốn|/dɪˈzaɪər/|n
desperate|tuyệt vọng|/ˈdesprɪt/|adj
despite|mặc dù|/dɪˈspaɪt/|prep
destination|điểm đến|/ˌdestəˈneɪʃn/|n
destruction|sự phá hủy|/dɪˈstrʌkʃn/|n
detailed|chi tiết|/dɪˈteɪld/|adj
detective|thám tử|/dɪˈtektɪv/|n
determination|sự quyết tâm|/dɪˌtɜːrməˈneɪʃn/|n
determine|xác định|/dəˈtɜːrmən/|v
determined|quyết tâm|/dɪˈtɜːrmənd/|adj
developer|nhà phát triển|/dɪˈveləpər/|n
diamond|kim cương|/ˈdaɪmənd/|n
difficulty|sự khó khăn|/ˈdɪfəkəlti/|n
dig|đào|/dɪɡ/|v
digital|kỹ thuật số|/ˈdɪdʒətl/|adj
dirt|bụi bẩn, đất|/dɜːrt/|n
disabled|bị khuyết tật|/dɪˈseɪbəld/|adj
disadvantage|bất lợi|/ˌdɪsədˈvæntɪdʒ/|n
disagree|không đồng ý|/dɪsəˈɡriː/|v
disappointing|gây thất vọng|/ˌdɪsəˈpɔɪntɪŋ/|adj
discover|khám phá|/dɪˈskʌvər/|v
disgusting|kinh tởm|/dɪsˈɡʌstɪŋ/|adj
dislike|không thích|/dɪˈslaɪk/|v
display|trưng bày, hiển thị|/dɪˈspleɪ/|v
distant|xa xôi|/ˈdɪstənt/|adj
distribute|phân phát|/dɪˈstrɪbjuːt/|v
distribution|sự phân phối|/ˌdɪstrəˈbjuːʃn/|n
disturb|quấy rầy|/dɪˈstɜːrb/|v
diverse|đa dạng|/daɪˈvɜːrs/|adj
diversity|sự đa dạng|/dɪˈvɜːrsɪti/|n
divide|chia|/dɪˈvaɪd/|v
domestic|trong nước; (thuộc) gia đình|/dəˈmestɪk/|adj
doubt|sự nghi ngờ|/daʊt/|n
downtown|khu trung tâm thành phố|/ˈdaʊntaʊn/|n
dozen|một tá|/ˈdʌzn/|n
draft|bản nháp|/dræft/|n
drag|kéo lê|/dræɡ/|v
dramatic|kịch tính, đột ngột|/drəˈmætɪk/|adj
drop off|thả (ai) xuống; giao|/drɑːp ɔːf/|pv
drunk|say rượu|/drʌŋk/|adj
dumb|ngốc nghếch|/dʌm/|adj
duration|khoảng thời gian|/ˈdʊreɪʃn/|n
dust|bụi|/dʌst/|n
duty|nhiệm vụ; thuế|/ˈduːti/|n
eastern|(thuộc) phía đông|/ˈiːstərn/|adj
economics|kinh tế học|/ˌekəˈnɑːmɪks/|n
economy|nền kinh tế|/ɪˈkɑːnəmi/|n
edge|cạnh, rìa|/edʒ/|n
edition|ấn bản|/əˈdɪʃn/|n
effective|hiệu quả|/ɪˈfektɪv/|adj
efficiency|hiệu suất|/ɪˈfɪʃənsi/|n
efficient|hiệu suất cao|/ɪˈfɪʃənt/|adj
elderly|cao tuổi|/ˈeldərli/|adj
electrical|(thuộc) điện|/ɪˈlektrɪkl/|adj
electronic|(thuộc) điện tử|/ɪlekˈtrɑːnɪk/|adj
element|yếu tố; nguyên tố|/ˈeləmənt/|n
eliminate|loại bỏ|/ɪˈlɪməneɪt/|v
embarrassing|gây xấu hổ|/ɪmˈberəsɪŋ/|adj
emotional|(thuộc) cảm xúc|/ɪˈmoʊʃənəl/|adj
emphasis|sự nhấn mạnh|/ˈemfəsəs/|n
emphasize|nhấn mạnh|/ˈemfəsaɪz/|v
employment|việc làm|/emˈplɔɪmənt/|n
enable|giúp cho có thể|/eˈneɪbl/|v
encounter|gặp phải|/ɪnˈkaʊntər/|v
encouragement|sự khích lệ|/enˈkɜːrɪdʒmənt/|n
endless|vô tận|/ˈendləs/|adj
engineering|ngành kỹ thuật|/ˈendʒənɪrɪŋ/|n
enjoyable|thú vị, vui|/enˈdʒɔɪəbl/|adj
ensure|đảm bảo|/enˈʃʊr/|v
enthusiasm|sự nhiệt tình|/ɪnˈθuːziæzəm/|n
enthusiastic|nhiệt tình|/ɪnˌθuːziˈæstɪk/|adj
entry|sự đi vào; mục nhập|/ˈentri/|n
environmental|(thuộc) môi trường|/ɪnˌvaɪrənˈmentl/|adj
equal|bằng nhau|/ˈiːkwəl/|adj
equality|sự bình đẳng|/ɪˈkwɑːləti/|n
escape|trốn thoát|/ɪˈskeɪp/|v
essay|bài luận|/ˈeseɪ/|n
essential|thiết yếu|/eˈsenʃəl/|adj
eventually|cuối cùng, sau cùng|/ɪˈventʃəwəli/|adv
evil|độc ác|/ˈiːvl/|adj
exact|chính xác|/ɪɡˈzækt/|adj
examination|kỳ thi; sự kiểm tra|/ɪɡˌzæməˈneɪʃn/|n
examine|kiểm tra, xem xét|/ɪɡˈzæmɪn/|v
excess|sự dư thừa|/ˈekses/|n
excitement|sự phấn khích|/ɪkˈsaɪtmənt/|n
exclusive|độc quyền, riêng biệt|/ɪksˈkluːsɪv/|adj
exhausted|kiệt sức|/ɪɡˈzɔːstɪd/|adj
exhibit|trưng bày|/ɪɡˈzɪbɪt/|v
existence|sự tồn tại|/eɡˈzɪstəns/|n
expand|mở rộng|/ɪkˈspænd/|v
expansion|sự mở rộng|/ɪkˈspænʃn/|n
expense|chi phí|/ɪkˈspens/|n
experienced|có kinh nghiệm|/ɪkˈspɪriənst/|adj
experimental|mang tính thử nghiệm|/ɪkˌsperɪˈmentl/|adj
expert|chuyên gia|/ˈekspərt/|n
explanation|lời giải thích|/ˌekspləˈneɪʃn/|n
exploration|sự thám hiểm|/ˌekspləˈreɪʃn/|n
explore|khám phá|/ɪkˈsplɔːr/|v
export|xuất khẩu|/ˈekspɔːrt/|v
expose|phơi bày|/ɪkˈspoʊz/|v
exposure|sự tiếp xúc, phơi nhiễm|/ɪkˈspoʊʒər/|n
extend|kéo dài, mở rộng|/ɪkˈstend/|v
extent|mức độ, phạm vi|/ɪkˈstent/|n
external|bên ngoài|/ɪkˈstɜːrnəl/|adj
extraordinary|phi thường|/ˌekstrəˈɔːrdəneri/|adj
extreme|cực độ|/ekˈstriːm/|adj
facility|cơ sở, tiện nghi|/fəˈsɪlɪti/|n
factor|yếu tố|/ˈfæktər/|n
failure|sự thất bại|/ˈfeɪljər/|n
faithful|trung thành|/ˈfeɪθfl/|adj
fake|giả|/feɪk/|adj
false|sai, giả|/fɔːls/|adj
fancy|cầu kỳ, sang trọng|/ˈfænsi/|adj
fantasy|sự tưởng tượng|/ˈfæntəsi/|n
fare|tiền vé (xe, tàu)|/fer/|n
farming|nghề nông|/ˈfɑːrmɪŋ/|n
fascinating|hấp dẫn, lôi cuốn|/ˈfæsəneɪtɪŋ/|adj
feature|đặc điểm; tính năng|/ˈfiːtʃər/|n
fiction|tiểu thuyết, truyện hư cấu|/ˈfɪkʃn/|n
fighter|chiến binh, võ sĩ|/ˈfaɪtər/|n
find out|tìm ra, phát hiện|/faɪnd aʊt/|pv
firm|công ty, hãng|/fɜːrm/|n
fitness|thể lực|/ˈfɪtnəs/|n
flash|ánh chớp; đèn nháy|/flæʃ/|n
flexible|linh hoạt|/ˈfleksəbl/|adj
flight attendant|tiếp viên hàng không|/flaɪt əˈtendənt/|n
flow|chảy|/floʊ/|v
flu|bệnh cúm|/fluː/|n
fool|kẻ ngốc|/fuːl/|n
forecast|dự báo|/ˈfɔːrkæst/|n
forgive|tha thứ|/fərˈɡɪv/|v
formal|trang trọng|/ˈfɔːrməl/|adj
format|định dạng|/ˈfɔːrmæt/|n
formula|công thức|/ˈfɔːrmjələ/|n
fortunate|may mắn|/ˈfɔːrtʃənət/|adj
found|thành lập|/faʊnd/|v
foundation|nền móng; quỹ|/faʊnˈdeɪʃn/|n
freeze|đóng băng|/friːz/|v
frequency|tần suất|/ˈfriːkwənsi/|n
frequent|thường xuyên|/ˈfriːkwənt/|adj
friendship|tình bạn|/ˈfrendʃɪp/|n
frozen|đông lạnh|/ˈfroʊzn/|adj
fund|quỹ|/fʌnd/|n
gap|khoảng trống, chênh lệch|/ɡæp/|n
gather|tập hợp, thu thập|/ˈɡæðər/|v
gathering|buổi tụ họp|/ˈɡæðərɪŋ/|n
generate|tạo ra|/ˈdʒenəreɪt/|v
gentle|dịu dàng|/ˈdʒentl/|adj
genuine|thật, chân thật|/ˈdʒenjəwən/|adj
get along with|hòa thuận với|/ɡet əˈlɔːŋ wɪð/|pv
get over|vượt qua, khỏi (bệnh)|/ɡet ˈoʊvər/|pv
give up|từ bỏ|/ɡɪv ʌp/|pv
go on|tiếp tục|/ɡoʊ ɑːn/|pv
goods|hàng hóa|/ɡʊdz/|n
gorgeous|tuyệt đẹp|/ˈɡɔːrdʒəs/|adj
grab|chộp lấy|/ɡræb/|v
graduation|lễ tốt nghiệp|/ˌɡrædʒuːˈeɪʃn/|n
grand|hoành tráng|/ɡrænd/|adj
grant|cấp, ban cho|/ɡrænt/|v
graphic|(thuộc) đồ họa|/ˈɡræfɪk/|adj
grateful|biết ơn|/ˈɡreɪtfl/|adj
greet|chào hỏi|/ɡriːt/|v
greeting|lời chào|/ˈɡriːtɪŋ/|n
guarantee|bảo đảm|/ˌɡerənˈtiː/|v
guard|lính gác, bảo vệ|/ɡɑːrd/|n
guidance|sự hướng dẫn|/ˈɡaɪdəns/|n
guilt|cảm giác tội lỗi|/ɡɪlt/|n
haircut|kiểu tóc, việc cắt tóc|/ˈherkʌt/|n
hand in|nộp (bài)|/hænd ɪn/|pv
handful|một nắm|/ˈhændfʊl/|n
hang up|cúp máy|/hæŋ ʌp/|pv
happiness|hạnh phúc|/ˈhæpinəs/|n
harm|tổn hại|/hɑːrm/|n
harmful|có hại|/ˈhɑːrmfl/|adj
headquarters|trụ sở chính|/ˈhedkwɔːrtərz/|n
hearing|thính giác; phiên điều trần|/ˈhɪrɪŋ/|n
heating|hệ thống sưởi|/ˈhiːtɪŋ/|n
heaven|thiên đường|/ˈhevn/|n
helpful|hữu ích, hay giúp đỡ|/ˈhelpfl/|adj
hence|do đó|/hens/|adv
highly|rất, cực kỳ|/ˈhaɪli/|adv
hip|hông|/hɪp/|n
historic|mang tính lịch sử|/hɪˈstɔːrɪk/|adj
historical|(thuộc) lịch sử|/hɪˈstɔːrɪkl/|adj
hockey|khúc côn cầu|/ˈhɑːki/|n
hold on|chờ máy, giữ chặt|/hoʊld ɑːn/|pv
homemade|nhà làm|/ˈhoʊmmeɪd/|adj
honesty|sự trung thực|/ˈɑːnəsti/|n
honey|mật ong|/ˈhʌni/|n
honeymoon|tuần trăng mật|/ˈhʌnimuːn/|n
honor|danh dự|/ˈɑːnər/|n
hopeless|vô vọng|/ˈhoʊpləs/|adj
horrible|kinh khủng|/ˈhɔːrəbl/|adj
household|hộ gia đình|/ˈhaʊshoʊld/|n
housing|nhà ở|/ˈhaʊzɪŋ/|n
humor|sự hài hước|/ˈhjuːmər/|n
hunt|săn bắn|/hʌnt/|v
hunter|thợ săn|/ˈhʌntər/|n
identify|nhận dạng|/aɪˈdentəfaɪ/|v
identity|danh tính|/aɪˈdentɪtiː/|n
ignore|phớt lờ|/ɪɡˈnɔːr/|v
illness|căn bệnh|/ˈɪlnəs/|n
imagination|trí tưởng tượng|/ˌɪˌmædʒəˈneɪʃn/|n
immediate|ngay lập tức|/ɪˈmiːdiːət/|adj
impress|gây ấn tượng|/ɪmˈpres/|v
impression|ấn tượng|/ɪmˈpreʃn/|n
impressive|ấn tượng|/ɪmˈpresɪv/|adj
improvement|sự cải thiện|/ɪmˈpruːvmənt/|n
incident|sự cố|/ˈɪnsədənt/|n
incredible|khó tin, tuyệt vời|/ɪnˈkredəbl/|adj
indicate|chỉ ra|/ˈɪndəkeɪt/|v
individual|cá nhân|/ˌɪndəˈvɪdʒəwəl/|n
indoor|trong nhà|/ˈɪndɔːr/|adj
industrial|(thuộc) công nghiệp|/ɪnˈdʌstriəl/|adj
influence|sự ảnh hưởng|/ˈɪnfluːəns/|n
initial|ban đầu|/ɪˈnɪʃəl/|adj
injured|bị thương|/ˈɪndʒərd/|adj
inquiry|câu hỏi, sự điều tra|/ˈɪnkwəri/|n
insist|khăng khăng|/ɪnˈsɪst/|v
inspection|sự kiểm tra|/ɪnˈspekʃn/|n
inspiration|nguồn cảm hứng|/ˌɪnspəˈreɪʃn/|n
inspire|truyền cảm hứng|/ɪnˈspaɪr/|v
instance|ví dụ, trường hợp|/ˈɪnstəns/|n
instant|ngay lập tức|/ˈɪnstənt/|adj
institute|viện|/ˈɪnstətuːt/|n
instructor|người hướng dẫn|/ɪnˈstrʌktər/|n
intend|dự định|/ɪnˈtend/|v
intention|ý định|/ɪnˈtentʃn/|n
interior|nội thất, bên trong|/ɪnˈtɪriər/|n
internal|nội bộ, bên trong|/ɪnˈtɜːrnəl/|adj
introduction|phần giới thiệu|/ˌɪntrəˈdʌkʃn/|n
invent|phát minh|/ɪnˈvent/|v
invention|sự phát minh|/ɪnˈvenʃn/|n
invest|đầu tư|/ɪnˈvest/|v
investigate|điều tra|/ɪnˈvestəɡeɪt/|v
investigation|cuộc điều tra|/ɪnˌvestəˈɡeɪʃn/|n
involve|liên quan, bao gồm|/ɪnˈvɑːlv/|v
involved|có liên quan|/ɪnˈvɑːlvd/|adj
jail|nhà giam|/dʒeɪl/|n
joint|khớp; chung|/dʒɔɪnt/|n
journal|tạp chí chuyên ngành; nhật ký|/ˈdʒɜːrnəl/|n
junk|đồ bỏ đi|/dʒʌŋk/|n
keep up with|theo kịp|/kiːp ʌp wɪð/|pv
kit|bộ dụng cụ|/kɪt/|n
landscape|phong cảnh|/ˈlændskeɪp/|n
latest|mới nhất|/ˈleɪtəst/|adj
latter|cái sau (trong hai)|/ˈlætər/|adj
lay|đặt, để; đẻ (trứng)|/leɪ/|v
layer|lớp|/ˈleɪər/|n
leading|hàng đầu|/ˈliːdɪŋ/|adj
lifestyle|lối sống|/ˈlaɪfstaɪl/|n
lift|nâng lên|/lɪft/|v
limit|giới hạn|/ˈlɪmət/|n
limited|có giới hạn|/ˈlɪmətəd/|adj
literally|theo nghĩa đen|/ˈlɪtərəli/|adv
literary|(thuộc) văn học|/ˈlɪtəreri/|adj
load|chất hàng; tải|/loʊd/|v
located|tọa lạc|/ˈloʊkeɪtəd/|adj
location|vị trí|/loʊˈkeɪʃn/|n
log in|đăng nhập|/lɔːɡ ɪn/|pv
log out|đăng xuất|/lɔːɡ aʊt/|pv
logical|hợp lý|/ˈlɑːdʒɪkl/|adj
long-term|dài hạn|/lɔːŋ tɜːrm/|adj
look forward to|mong chờ|/lʊk ˈfɔːrwərd tuː/|pv
look up|tra cứu|/lʊk ʌp/|pv
loop|vòng lặp|/luːp/|n
loyal|trung thành|/ˈlɔɪəl/|adj
lunchtime|giờ ăn trưa|/ˈlʌntʃtaɪm/|n
luxury|sự xa xỉ|/ˈlʌɡʒəri/|n
magical|kỳ diệu|/ˈmædʒɪkl/|adj
maintain|duy trì; bảo trì|/meɪnˈteɪn/|v
maintenance|sự bảo trì|/ˈmeɪntənəns/|n
mall|trung tâm mua sắm|/mɔːl/|n
manner|cách thức; thái độ|/ˈmænər/|n
manual|sách hướng dẫn|/ˈmænjuːəl/|n
marketing|tiếp thị|/ˈmɑːrkətɪŋ/|n
massive|đồ sộ|/ˈmæsɪv/|adj
master|bậc thầy; thạc sĩ|/ˈmæstər/|n
mate|bạn (thân mật)|/meɪt/|n
maximum|mức tối đa|/ˈmæksəməm/|n
meaning|ý nghĩa|/ˈmiːnɪŋ/|n
meaningful|có ý nghĩa|/ˈmiːnɪŋfl/|adj
means|phương tiện, cách|/miːnz/|n
meanwhile|trong khi đó|/ˈmiːnwaɪl/|adv
measure|đo; biện pháp|/ˈmeʒər/|v
mechanical|(thuộc) máy móc|/məˈkænɪkl/|adj
mechanism|cơ chế|/ˈmekənɪzəm/|n
medal|huy chương|/ˈmedl/|n
media|truyền thông|/ˈmiːdiə/|n
medium|trung bình, vừa|/ˈmiːdiəm/|adj
membership|tư cách hội viên|/ˈmembərʃɪp/|n
memorable|đáng nhớ|/ˈmemərəbl/|adj
mental|(thuộc) tinh thần|/ˈmentl/|adj
merely|chỉ, đơn thuần|/ˈmɪrli/|adv
merry|vui vẻ|/ˈmeri/|adj
mess|sự bừa bộn|/mes/|n
minimum|mức tối thiểu|/ˈmɪnəməm/|n
mining|ngành khai mỏ|/ˈmaɪnɪŋ/|n
minor|nhỏ, không quan trọng|/ˈmaɪnər/|adj
miracle|phép màu|/ˈmɪrəkl/|n
mission|sứ mệnh, nhiệm vụ|/ˈmɪʃn/|n
misunderstanding|sự hiểu lầm|/ˌmɪsəndərˈstændɪŋ/|n
monitor|màn hình; theo dõi|/ˈmɑːnətər/|n
monster|quái vật|/ˈmɑːnstər/|n
monthly|hằng tháng|/ˈmʌnθli/|adj
mood|tâm trạng|/muːd/|n
moral|(thuộc) đạo đức|/ˈmɔːrəl/|adj
motion|sự chuyển động|/ˈmoʊʃn/|n
motor|động cơ|/ˈmoʊtər/|n
mud|bùn|/mʌd/|n
multiple|nhiều, đa|/ˈmʌltəpl/|adj
murder|vụ giết người|/ˈmɜːrdər/|n
musical|(thuộc) âm nhạc|/ˈmjuːzɪkl/|adj
mutual|lẫn nhau|/ˈmjuːtʃuːəl/|adj
mysterious|bí ẩn|/mɪˈstɪriəs/|adj
nasty|khó chịu, tệ|/ˈnæsti/|adj
neighborhood|khu dân cư|/ˈneɪbərhʊd/|n
neither|không cái nào (trong hai)|/ˈniːðər/|det
nightmare|ác mộng|/ˈnaɪtmer/|n
nonsense|điều vô lý|/ˈnɑːnsens/|n
northern|(thuộc) phía bắc|/ˈnɔːrðərn/|adj
notable|đáng chú ý|/ˈnoʊtəbl/|adj
notion|ý niệm|/ˈnoʊʃn/|n
nowadays|ngày nay|/ˈnaʊədeɪz/|adv
nowhere|không nơi nào|/ˈnoʊwer/|adv
numerous|nhiều, đông đảo|/ˈnuːmərəs/|adj
observation|sự quan sát|/ˌɑːbzərˈveɪʃn/|n
observe|quan sát|/əbˈzɜːrv/|v
obtain|đạt được, có được|/əbˈteɪn/|v
obvious|rõ ràng, hiển nhiên|/ˈɑːbviəs/|adj
obviously|rõ ràng là|/ˈɑːbviəsli/|adv
occasion|dịp|/əˈkeɪʒn/|n
occasionally|thỉnh thoảng|/əˈkeɪʒənəli/|adv
occupy|chiếm giữ|/ˈɑːkjəpaɪ/|v
occur|xảy ra|/əˈkɜːr/|v
odd|kỳ quặc; lẻ (số)|/ɑːd/|adj
opposed|phản đối|/əˈpoʊzd/|adj
option|sự lựa chọn|/ˈɑːpʃn/|n
oral|(thuộc) nói, miệng|/ˈɔːrəl/|adj
ordinary|bình thường|/ˈɔːrdəneri/|adj
organ|cơ quan (cơ thể)|/ˈɔːrɡən/|n
organize|tổ chức, sắp xếp|/ˈɔːrɡənaɪz/|v
origin|nguồn gốc|/ˈɔːrədʒn/|n
otherwise|nếu không thì|/ˈʌðərwaɪz/|adv
ought to|nên|/ɔːt tuː/|mod
outcome|kết quả|/ˈaʊtkʌm/|n
output|sản lượng, đầu ra|/ˈaʊtpʊt/|n
outstanding|nổi bật, xuất sắc|/aʊtˈstændɪŋ/|adj
overall|tổng thể|/ˈoʊvərɔːl/|adj
overnight|qua đêm|/ˈoʊvərnaɪt/|adv
overseas|ở nước ngoài|/ˈoʊvərsiːz/|adv
owe|nợ|/oʊ/|v
ownership|quyền sở hữu|/ˈoʊnərʃɪp/|n
oxygen|khí oxy|/ˈɑːksədʒn/|n
pace|nhịp độ, tốc độ|/peɪs/|n
painful|đau đớn|/ˈpeɪnfl/|adj
painter|họa sĩ; thợ sơn|/ˈpeɪntər/|n
palace|cung điện|/ˈpæləs/|n
palm|lòng bàn tay; cây cọ|/pɑːm/|n
panic|hoảng loạn|/ˈpænɪk/|v
partial|một phần|/ˈpɑːrʃəl/|adj
participate|tham gia|/pɑːrˈtɪsəpeɪt/|v
particular|cụ thể, đặc biệt|/pərˈtɪkjələr/|adj
partnership|quan hệ đối tác|/ˈpɑːrtnərʃɪp/|n
passage|đoạn văn; lối đi|/ˈpæsədʒ/|n
passion|niềm đam mê|/ˈpæʃn/|n
paste|dán|/peɪst/|v
patience|sự kiên nhẫn|/ˈpeɪʃəns/|n
payment|sự thanh toán|/ˈpeɪmənt/|n
peaceful|yên bình|/ˈpiːsfl/|adj
peak|đỉnh; cao điểm|/piːk/|n
permanent|lâu dài, vĩnh viễn|/ˈpɜːrmənənt/|adj
permit|cho phép|/pərˈmɪt/|v
phase|giai đoạn|/feɪz/|n
philosophy|triết học|/fəˈlɑːsəfi/|n
phrase|cụm từ|/freɪz/|n
pile|chồng, đống|/paɪl/|n
pin|ghim, kẹp|/pɪn/|n
pitch|sân bóng; độ cao âm thanh|/pɪtʃ/|n
pity|sự thương hại|/ˈpɪti/|n
plain|đơn giản, trơn|/pleɪn/|adj
platform|sân ga; nền tảng|/ˈplætfɔːrm/|n
plug|phích cắm|/plʌɡ/|n
poetry|thơ ca|/ˈpoʊətri/|n
point out|chỉ ra|/pɔɪnt aʊt/|pv
poison|chất độc|/ˈpɔɪzn/|n
politician|chính trị gia|/ˌpɑːləˈtɪʃn/|n
politics|chính trị|/ˈpɑːlətɪks/|n
portion|phần, khẩu phần|/ˈpɔːrʃn/|n
possession|vật sở hữu|/pəˈzeʃn/|n
possibility|khả năng|/ˌpɑːsəˈbɪlətiː/|n
pot|nồi, chậu|/pɑːt/|n
potential|tiềm năng|/pəˈtenʃəl/|n
pour|rót, đổ|/pɔːr/|v
practical|thực tế|/ˈpræktəkl/|adj
praise|khen ngợi|/preɪz/|v
precious|quý giá|/ˈpreʃəs/|adj
predict|dự đoán|/prɪˈdɪkt/|v
prediction|lời dự đoán|/priˈdɪkʃn/|n
pregnant|mang thai|/ˈpreɡnənt/|adj
preparation|sự chuẩn bị|/ˌprepəˈreɪʃn/|n
presence|sự hiện diện|/ˈprezəns/|n
preserve|bảo tồn, giữ gìn|/prəˈzɜːrv/|v
pretend|giả vờ|/priˈtend/|v
primary|chính, tiểu học|/ˈpraɪmeri/|adj
principle|nguyên tắc|/ˈprɪnsəpl/|n
print|in|/prɪnt/|v
priority|sự ưu tiên|/praɪˈɔːrəti/|n
prisoner|tù nhân|/ˈprɪzənər/|n
procedure|thủ tục|/prəˈsiːdʒər/|n
proceed|tiếp tục, tiến hành|/prəˈsiːd/|v
producer|nhà sản xuất|/prəˈduːsər/|n
productive|năng suất|/prəˈdʌktɪv/|adj
productivity|năng suất|/ˌproʊdəkˈtɪvəti/|n
profession|nghề nghiệp|/prəˈfeʃn/|n
professional|chuyên nghiệp|/prəˈfeʃənəl/|adj
profile|hồ sơ|/ˈproʊfaɪl/|n
progress|sự tiến bộ|/ˈprɑːɡres/|n
promote|thăng chức; quảng bá|/prəˈmoʊt/|v
pronounce|phát âm|/prəˈnaʊns/|v
pronunciation|cách phát âm|/proʊˌnʌnsiˈeɪʃn/|n
proof|bằng chứng|/pruːf/|n
properly|một cách đúng đắn|/ˈprɑːpərli/|adv
protection|sự bảo vệ|/prəˈtekʃn/|n
protest|biểu tình, phản đối|/prəˈtest/|v
prove|chứng minh|/pruːv/|v
provided|miễn là|/prəˈvaɪdɪd/|conj
psychology|tâm lý học|/saɪˈkɑːlədʒi/|n
publication|sự xuất bản, ấn phẩm|/ˌpʌblɪˈkeɪʃn/|n
publish|xuất bản|/ˈpʌblɪʃ/|v
publisher|nhà xuất bản|/ˈpʌblɪʃər/|n
punish|trừng phạt|/ˈpʌnɪʃ/|v
punishment|sự trừng phạt|/ˈpʌnɪʃmənt/|n
purchase|mua|/ˈpɜːrtʃəs/|v
pure|tinh khiết|/pjʊr/|adj
pursue|theo đuổi|/pərˈsuː/|v
put off|hoãn lại|/pʊt ɔːf/|pv
qualified|đủ trình độ|/ˈkwɑːləfaɪd/|adj
qualify|đủ điều kiện|/ˈkwɑːləfaɪ/|v
quantity|số lượng|/ˈkwɑːntəti/|n
quit|bỏ, nghỉ việc|/kwɪt/|v
quote|trích dẫn; báo giá|/kwoʊt/|v
railway|đường sắt|/ˈreɪlweɪ/|n
rapid|nhanh chóng|/ˈræpəd/|adj
rare|hiếm; tái (thịt)|/rer/|adj
react|phản ứng|/riˈækt/|v
reaction|sự phản ứng|/riˈækʃn/|n
reading|việc đọc|/ˈriːdɪŋ/|n
realistic|thực tế|/ˌriːəˈlɪstɪk/|adj
reality|thực tế|/riːˈælətiː/|n
reasonable|hợp lý|/ˈriːzənəbl/|adj
recall|nhớ lại; thu hồi|/rɪˈkɔːl/|v
receptionist|nhân viên lễ tân|/rɪˈsepʃənɪst/|n
recognize|nhận ra|/ˈrekəɡnaɪz/|v
recording|bản ghi âm|/rəˈkɔːrdɪŋ/|n
recovery|sự hồi phục|/rɪˈkʌvri/|n
reduce|giảm|/rəˈduːs/|v
reduction|sự giảm bớt|/rəˈdʌkʃn/|n
refer|đề cập, tham khảo|/rəˈfɜːr/|v
reference|sự tham khảo; người giới thiệu|/ˈrefərəns/|n
reflect|phản ánh; phản chiếu|/rɪˈflekt/|v
refuse|từ chối|/rɪˈfjuːz/|v
regard|coi như|/rɪˈɡɑːrd/|v
regarding|về việc, liên quan đến|/rɪˈɡɑːrdɪŋ/|prep
regional|(thuộc) vùng miền|/ˈriːdʒənəl/|adj
register|đăng ký|/ˈredʒɪstər/|v
registration|sự đăng ký|/ˌredʒɪˈstreɪʃn/|n
regret|hối tiếc|/rəˈɡret/|v
regulation|quy định|/ˌreɡjəˈleɪʃn/|n
reject|từ chối, bác bỏ|/rɪˈdʒekt/|v
relate|liên quan|/rɪˈleɪt/|v
related|có liên quan|/rɪˈleɪtɪd/|adj
relation|mối liên hệ|/riˈleɪʃn/|n
relaxed|thư giãn, thoải mái|/rɪˈlækst/|adj
relaxing|giúp thư giãn|/rɪˈlæksɪŋ/|adj
relevant|có liên quan|/ˈreləvənt/|adj
reliable|đáng tin cậy|/rɪˈlaɪəbl/|adj
relief|sự nhẹ nhõm|/rɪˈliːf/|n
religion|tôn giáo|/rɪˈlɪdʒn/|n
religious|(thuộc) tôn giáo|/rɪˈlɪdʒəs/|adj
rely|dựa vào|/rɪˈlaɪ/|v
remarkable|đáng chú ý|/rɪˈmɑːrkəbl/|adj
remind|nhắc nhở|/riˈmaɪnd/|v
remote|xa xôi, từ xa|/rɪˈmoʊt/|adj
removal|sự loại bỏ|/rɪˈmuːvl/|n
remove|loại bỏ, gỡ ra|/riˈmuːv/|v
renew|gia hạn|/rɪˈnuː/|v
repeatedly|lặp đi lặp lại|/rɪˈpiːtɪdli/|adv
replacement|sự thay thế|/rɪˈpleɪsmənt/|n
representative|người đại diện|/ˌreprəˈzentətɪv/|n
reputation|danh tiếng|/ˌrepjəˈteɪʃn/|n
require|yêu cầu|/rɪˈkwaɪər/|v
requirement|yêu cầu|/rɪˈkwaɪrmənt/|n
reserve|đặt trước; dự trữ|/rɪˈzɜːrv/|v
resist|chống lại|/rɪˈzɪst/|v
resource|tài nguyên|/ˈriːsɔːrs/|n
respond|phản hồi|/rɪˈspɑːnd/|v
response|sự phản hồi|/rɪˈspɑːns/|n
responsibility|trách nhiệm|/riˌspɑːnsəˈbɪləti/|n
responsible|có trách nhiệm|/riˈspɑːnsəbl/|adj
restore|khôi phục|/rɪˈstɔːr/|v
restrict|hạn chế|/riˈstrɪkt/|v
retire|nghỉ hưu|/rɪˈtaɪr/|v
retired|đã nghỉ hưu|/rɪˈtaɪrd/|adj
reveal|tiết lộ|/rɪˈviːl/|v
reward|phần thưởng|/rɪˈwɔːrd/|n
rid|thoát khỏi (get rid of)|/rɪd/|adj
ridiculous|lố bịch|/rɪˈdɪkjələs/|adj
rise|tăng lên; mọc|/raɪz/|v
risk|rủi ro|/rɪsk/|n
rob|cướp|/rɑːb/|v
robbery|vụ cướp|/ˈrɑːbəri/|n
role|vai trò|/roʊl/|n
roll|lăn; cuộn|/roʊl/|v
romantic|lãng mạn|/roʊˈmæntɪk/|adj
root|rễ, gốc|/ruːt/|n
route|tuyến đường|/ruːt/|n
row|hàng, dãy|/roʊ/|n
rubber|cao su|/ˈrʌbər/|n
ruin|làm hỏng, phá hủy|/ˈruːən/|v
run out of|hết, cạn kiệt|/rʌn aʊt ʌv/|pv
runner|người chạy|/ˈrʌnər/|n
rural|(thuộc) nông thôn|/ˈrʊrəl/|adj
rush|vội vã|/rʌʃ/|v
sadness|nỗi buồn|/ˈsædnəs/|n
sailing|môn đi thuyền buồm|/ˈseɪlɪŋ/|n
satisfaction|sự hài lòng|/ˌsætəsˈfækʃn/|n
satisfied|hài lòng|/ˈsætəsfaɪd/|adj
satisfy|làm hài lòng|/ˈsætəsfaɪ/|v
saying|câu nói, tục ngữ|/ˈseɪɪŋ/|n
scary|đáng sợ|/ˈskeri/|adj
scenery|phong cảnh|/ˈsiːnəri/|n
score|điểm số|/skɔːr/|n
screw|ốc vít|/skruː/|n
script|kịch bản|/skrɪpt/|n
secondary|thứ yếu; trung học|/ˈsekənderi/|adj
secure|an toàn, chắc chắn|/sɪˈkjʊr/|adj
select|chọn lựa|/səˈlekt/|v
selection|sự lựa chọn|/səˈlekʃn/|n
sensitive|nhạy cảm|/ˈsensətɪv/|adj
separate|riêng biệt|/ˈseprət/|adj
session|buổi, phiên|/ˈseʃn/|n
set up|thiết lập, thành lập|/set ʌp/|pv
setting|bối cảnh; cài đặt|/ˈsetɪŋ/|n
settle|giải quyết; định cư|/ˈsetl/|v
settlement|khu định cư; sự dàn xếp|/ˈsetəlmənt/|n
severe|nghiêm trọng|/səˈvɪr/|adj
shade|bóng râm|/ʃeɪd/|n
shadow|cái bóng|/ˈʃædoʊ/|n
shame|sự xấu hổ|/ʃeɪm/|n
shell|vỏ (ốc, trứng)|/ʃel/|n
shift|ca làm việc; sự thay đổi|/ʃɪft/|n
shock|cú sốc|/ʃɑːk/|n
shocked|bị sốc|/ʃɑːkt/|adj
shortage|sự thiếu hụt|/ˈʃɔːrtədʒ/|n
show up|có mặt, đến|/ʃoʊ ʌp/|pv
sign up|đăng ký|/saɪn ʌp/|pv
signal|tín hiệu|/ˈsɪɡnəl/|n
significant|đáng kể, quan trọng|/səɡˈnɪfɪkənt/|adj
silly|ngớ ngẩn|/ˈsɪli/|adj
skilled|có tay nghề|/skɪld/|adj
skip|bỏ qua; nhảy dây|/skɪp/|v
sleepy|buồn ngủ|/ˈsliːpi/|adj
slide|trang trình chiếu; cầu trượt|/slaɪd/|n
slightly|hơi, một chút|/ˈslaɪtli/|adv
slip|trượt chân|/slɪp/|v
smoking|việc hút thuốc|/ˈsmoʊkɪŋ/|n
snack|món ăn vặt|/snæk/|n
so-called|cái gọi là|/soʊ kɔːld/|adj
soda|nước ngọt có ga|/ˈsoʊdə/|n
solo|một mình, đơn ca|/ˈsoʊloʊ/|adj
somehow|bằng cách nào đó|/ˈsʌmhaʊ/|adv
somewhat|phần nào|/ˈsʌmwʌt/|adv
sort|loại; sắp xếp|/sɔːrt/|n
southern|(thuộc) phía nam|/ˈsʌðərn/|adj
specialist|chuyên gia|/ˈspeʃələst/|n
specifically|một cách cụ thể|/spəˈsɪfɪkli/|adv
spelling|chính tả|/ˈspelɪŋ/|n
spirit|tinh thần|/ˈspɪrət/|n
spiritual|(thuộc) tâm linh|/ˈspɪrɪtʃuːəl/|adj
split|chia tách|/splɪt/|v
spread|lan rộng; phết|/spred/|v
stable|ổn định|/ˈsteɪbl/|adj
standard|tiêu chuẩn|/ˈstændərd/|n
standing|đứng; thường trực|/ˈstændɪŋ/|adj
statement|lời phát biểu; bản sao kê|/ˈsteɪtmənt/|n
status|tình trạng; địa vị|/ˈstætəs/|n
steady|đều đặn, vững|/ˈstedi/|adj
steel|thép|/stiːl/|n
stick|dính, dán; que|/stɪk/|v
storage|sự lưu trữ|/ˈstɔːrədʒ/|n
stressed|căng thẳng|/strest/|adj
stressful|gây căng thẳng|/ˈstresfl/|adj
string|sợi dây|/strɪŋ/|n
structure|cấu trúc|/ˈstrʌktʃər/|n
struggle|vật lộn, chật vật|/ˈstrʌɡl/|v
stuck|bị kẹt|/stʌk/|adj
studio|phòng thu, xưởng phim|/ˈstuːdioʊ/|n
submission|sự nộp, bài nộp|/səbˈmɪʃn/|n
subsequent|tiếp theo sau|/ˈsʌbsəkwənt/|adj
substantial|đáng kể|/səbˈstænʃəl/|adj
succeed|thành công|/səkˈsiːd/|v
sudden|đột ngột|/ˈsʌdn/|adj
suffer|chịu đựng|/ˈsʌfər/|v
sufficient|đủ|/səˈfɪʃənt/|adj
suitable|phù hợp|/ˈsuːtəbl/|adj
sum|tổng số; số tiền|/sʌm/|n
summary|bản tóm tắt|/ˈsʌməri/|n
superior|vượt trội|/suːˈpɪriər/|adj
suppose|cho là, giả sử|/səˈpoʊz/|v
surface|bề mặt|/ˈsɜːrfəs/|n
surgery|phẫu thuật|/ˈsɜːrdʒəri/|n
surprising|đáng ngạc nhiên|/sərˈpraɪzɪŋ/|adj
survival|sự sống còn|/sərˈvaɪvl/|n
swear|thề; chửi thề|/swer/|v
symbol|biểu tượng|/ˈsɪmbl/|n
tablet|máy tính bảng; viên thuốc|/ˈtæblət/|n
take care of|chăm sóc|/teɪk ker ʌv/|pv
take up|bắt đầu (sở thích mới)|/teɪk ʌp/|pv
talented|tài năng|/ˈtæləntɪd/|adj
tasty|ngon miệng|/ˈteɪsti/|adj
tear|giọt nước mắt; xé|/tɪr/|n
technical|(thuộc) kỹ thuật|/ˈteknɪkl/|adj
technique|kỹ thuật|/tekˈniːk/|n
teen|thiếu niên|/tiːn/|n
temporary|tạm thời|/ˈtempəreri/|adj
tend|có xu hướng|/tend/|v
tension|sự căng thẳng|/ˈtenʃn/|n
terminal|nhà ga (sân bay, xe)|/ˈtɜːrmənəl/|n
theme|chủ đề|/θiːm/|n
throat|cổ họng|/θroʊt/|n
throw out|vứt bỏ|/θroʊ aʊt/|pv
tight|chặt, bó sát|/taɪt/|adj
timetable|thời gian biểu|/ˈtaɪmteɪbl/|n
tobacco|thuốc lá|/təˈbækoʊ/|n
totally|hoàn toàn|/ˈtoʊtəli/|adv
tough|khó khăn; cứng rắn|/tʌf/|adj
tour guide|hướng dẫn viên du lịch|/tʊr ɡaɪd/|n
tourism|ngành du lịch|/ˈtʊrɪzəm/|n
tournament|giải đấu|/ˈtʊrnəmənt/|n
trainer|huấn luyện viên|/ˈtreɪnər/|n
training|sự đào tạo, tập luyện|/ˈtreɪnɪŋ/|n
transfer|chuyển|/trænsˈfɜːr/|v
translation|bản dịch|/trænzˈleɪʃn/|n
transport|vận chuyển|/trænˈspɔːrt/|v
transportation|sự đi lại, vận tải|/ˌtrænspərˈteɪʃn/|n
trap|cái bẫy|/træp/|n
treat|đối xử; điều trị|/triːt/|v
trick|mánh khóe, trò lừa|/trɪk/|n
tropical|(thuộc) nhiệt đới|/ˈtrɑːpɪkl/|adj
turn down|từ chối; vặn nhỏ|/tɜːrn daʊn/|pv
turn up|xuất hiện; vặn to|/tɜːrn ʌp/|pv
typical|điển hình|/ˈtɪpəkl/|adj
unable|không thể|/əˈneɪbl/|adj
uncomfortable|không thoải mái|/ʌnˈkʌmfərtəbl/|adj
underground|dưới lòng đất|/ˈʌndərɡraʊnd/|adj
unemployed|thất nghiệp|/ˌʌnemˈplɔɪd/|adj
unemployment|nạn thất nghiệp|/ˌʌnɪmˈplɔɪmənt/|n
unexpected|bất ngờ|/ˌʌnɪkˈspektɪd/|adj
unhealthy|không lành mạnh|/ʌnˈhelθi/|adj
unique|độc nhất|/juːˈniːk/|adj
united|đoàn kết, thống nhất|/juːˈnaɪtɪd/|adj
unlike|không giống như|/ʌnˈlaɪk/|prep
unnecessary|không cần thiết|/ʌnˈnesəseri/|adj
unpleasant|khó chịu|/ʌnˈplezənt/|adj
update|cập nhật|/ʌpˈdeɪt/|v
upper|phía trên|/ˈʌpər/|adj
urban|(thuộc) thành thị|/ˈɜːrbən/|adj
urgent|khẩn cấp|/ˈɜːrdʒənt/|adj
user|người dùng|/ˈjuːzər/|n
valuable|có giá trị|/ˈvæljəbl/|adj
variety|sự đa dạng|/vəˈraɪəti/|n
vary|thay đổi, khác nhau|/ˈveri/|v
vast|rộng lớn|/væst/|adj
version|phiên bản|/ˈvɜːrʒn/|n
violence|bạo lực|/ˈvaɪələns/|n
virtual|ảo|/ˈvɜːrtʃuːəl/|adj
visible|có thể nhìn thấy|/ˈvɪzəbl/|adj
visual|(thuộc) thị giác|/ˈvɪʒəwəl/|adj
vocabulary|từ vựng|/voʊˈkæbjəleri/|n
volume|âm lượng; thể tích|/ˈvɑːljuːm/|n
wage|tiền công|/weɪdʒ/|n
warn|cảnh báo|/wɔːrn/|v
warning|lời cảnh báo|/ˈwɔːrnɪŋ/|n
weakness|điểm yếu|/ˈwiːknəs/|n
wealthy|giàu có|/ˈwelθi/|adj
weird|kỳ cục|/wɪrd/|adj
western|(thuộc) phía tây|/ˈwestərn/|adj
whenever|bất cứ khi nào|/wenˈevər/|conj
whereas|trong khi, ngược lại|/werˈæz/|conj
wherever|bất cứ nơi đâu|/werˈevər/|conj
whoever|bất cứ ai|/huːˈevər/|pron
widespread|lan rộng|/ˈwaɪdspred/|adj
willing|sẵn lòng|/ˈwɪlɪŋ/|adj
wire|dây kim loại, dây điện|/ˈwaɪər/|n
wisdom|trí tuệ|/ˈwɪzdəm/|n
wool|len|/wʊl/|n
work out|tập thể dục; tìm ra cách giải|/wɜːrk aʊt/|pv
workplace|nơi làm việc|/ˈwɜːrkpleɪs/|n
workshop|xưởng; hội thảo thực hành|/ˈwɜːrkʃɑːp/|n
worldwide|trên toàn thế giới|/ˈwɜːrldwaɪd/|adv
wrap|gói, bọc|/ræp/|v
yearly|hằng năm|/ˈjɪrli/|adj`;
  // B2: K2015–K2777
  D.bank.B2 = `abandon|bỏ rơi, từ bỏ|/əˈbændn/|v
absorb|hấp thụ|/əbˈzɔːrb/|v
absurd|vô lý|/əbˈsɜːrd/|adj
abuse|sự lạm dụng|/əˈbjuːs/|n
acceptance|sự chấp nhận|/ækˈseptəns/|n
accidental|tình cờ|/ˌæksəˈdentl/|adj
accommodate|đáp ứng; cung cấp chỗ ở|/əˈkɑːmədeɪt/|v
accommodation|chỗ ở|/əˌkɑːməˈdeɪʃn/|n
accomplish|hoàn thành, đạt được|/əˈkɑːmplɪʃ/|v
accomplishment|thành tựu|/əˈkɑːmplɪʃmənt/|n
accordingly|theo đó, vì vậy|/əˈkɔːrdɪŋli/|adv
account for|chiếm (tỷ lệ); giải thích cho|/əˈkaʊnt fɔːr/|pv
accounting|ngành kế toán|/əˈkaʊntɪŋ/|n
accuracy|độ chính xác|/ˈækjərəsi/|n
accuse|buộc tội|/əˈkjuːz/|v
acknowledge|thừa nhận; xác nhận đã nhận|/ækˈnɑːlɪdʒ/|v
acquisition|sự mua lại, sự tiếp thu|/ˌækwəˈzɪʃn/|n
activist|nhà hoạt động|/ˈæktəvəst/|n
acute|cấp tính, sâu sắc|/əˈkjuːt/|adj
adaptation|sự thích nghi; bản chuyển thể|/ˌædəpˈteɪʃn/|n
addiction|sự nghiện|/əˈdɪkʃn/|n
adequate|đầy đủ|/ˈædəkwət/|adj
adjacent|liền kề|/əˈdʒeɪsənt/|adj
adjust|điều chỉnh|/əˈdʒʌst/|v
adjustment|sự điều chỉnh|/əˈdʒʌstmənt/|n
administrative|(thuộc) hành chính|/ədˈmɪnəstreɪtɪv/|adj
administrator|quản trị viên|/ədˈmɪnəstreɪtər/|n
adoption|sự nhận nuôi; sự áp dụng|/əˈdɑːpʃn/|n
adorable|đáng yêu|/əˈdɔːrəbl/|adj
adverse|bất lợi|/ædˈvɜːrs/|adj
adviser|cố vấn|/ædˈvaɪzər/|n
advisory|mang tính tư vấn|/ædˈvaɪzəri/|adj
affection|tình cảm, sự yêu mến|/əˈfekʃn/|n
affordable|giá phải chăng|/əˈfɔːrdəbl/|adj
airline|hãng hàng không|/ˈerlaɪn/|n
alert|cảnh báo|/əˈlɜːrt/|v
allowance|tiền trợ cấp|/əˈlaʊəns/|n
alongside|bên cạnh, cùng với|/əˈlɔːŋsaɪd/|prep
alter|thay đổi|/ˈɔːltər/|v
alternate|xen kẽ|/ˈɔːltərnət/|adj
altitude|độ cao|/ˈæltətuːd/|n
altogether|hoàn toàn; tổng cộng|/ˌɔːltəˈɡeðər/|adv
aluminum|nhôm|/əˈluːmənəm/|n
ambition|tham vọng|/æmˈbɪʃn/|n
analyst|nhà phân tích|/ˈænəlɪst/|n
ancestor|tổ tiên|/ˈænsestər/|n
anonymous|ẩn danh|/əˈnɑːnəməs/|adj
apparent|rõ ràng|/əˈperənt/|adj
applicable|áp dụng được|/ˈæpləkəbl/|adj
applicant|người nộp đơn|/ˈæplɪkənt/|n
appoint|bổ nhiệm|/əˈpɔɪnt/|v
appointed|được bổ nhiệm|/əˈpɔɪntɪd/|adj
appreciation|sự trân trọng|/əˌpriːʃiˈeɪʃn/|n
architectural|(thuộc) kiến trúc|/ˌɑːrkəˈtektʃərəl/|adj
archive|kho lưu trữ|/ˈɑːrkaɪv/|n
aside|sang một bên|/əˈsaɪd/|adv
assault|sự tấn công|/əˈsɔːlt/|n
assess|đánh giá|/əˈses/|v
assessment|sự đánh giá|/əˈsesmənt/|n
assign|giao (việc)|/əˈsaɪn/|v
associate|liên kết, liên tưởng|/əˈsoʊʃieɪt/|v
assumed|được giả định|/əˈsuːmd/|adj
assure|cam đoan|/əˈʃʊr/|v
astronomy|thiên văn học|/əˈstrɑːnəmi/|n
attachment|tệp đính kèm; sự gắn bó|/əˈtætʃmənt/|n
attendance|sự tham dự|/əˈtendəns/|n
attorney|luật sư (Mỹ)|/əˈtɜːrni/|n
auction|cuộc đấu giá|/ˈɑːkʃn/|n
authentic|xác thực, chính gốc|/əˈθentɪk/|adj
availability|sự có sẵn|/əˌveɪləˈbɪləti/|n
aviation|ngành hàng không|/ˌeɪviˈeɪʃn/|n
backwards|ngược về phía sau|/ˈbækwərdz/|adv
badge|huy hiệu, thẻ tên|/bædʒ/|n
bare|trần, trống|/ber/|adj
bargain|món hời; mặc cả|/ˈbɑːrɡən/|n
bark|sủa|/bɑːrk/|v
barrier|rào cản|/ˈbæriər/|n
bear in mind|ghi nhớ, lưu ý|/ber ɪn maɪnd/|pv
beneficial|có lợi|/ˌbenəˈfɪʃəl/|adj
biological|(thuộc) sinh học|/baɪəˈlɑːdʒɪkl/|adj
bizarre|kỳ quái|/bəˈzɑːr/|adj
blend|pha trộn|/blend/|v
bloom|nở hoa|/bluːm/|v
board member|thành viên ban quản trị|/bɔːrd ˈmembər/|n
bookstore|hiệu sách|/ˈbʊkstɔːr/|n
booth|gian hàng, buồng|/buːθ/|n
boundary|ranh giới|/ˈbaʊndəri/|n
break out|bùng phát|/breɪk aʊt/|pv
breakdown|sự hỏng hóc; bảng phân tích chi tiết|/ˈbreɪkdaʊn/|n
breed|sinh sản; giống loài|/briːd/|v
bring about|mang lại, gây ra|/brɪŋ əˈbaʊt/|pv
brochure|tờ quảng cáo gấp|/broʊˈʃʊr/|n
broker|người môi giới|/ˈbroʊkər/|n
browser|trình duyệt|/ˈbraʊzər/|n
bulk|số lượng lớn|/bʌlk/|n
bully|bắt nạt|/ˈbʊli/|v
bump|va phải|/bʌmp/|v
burden|gánh nặng|/ˈbɜːrdn/|n
butcher|người bán thịt|/ˈbʊtʃər/|n
calculate|tính toán|/ˈkælkjəleɪt/|v
calculation|sự tính toán|/ˌkælkjəˈleɪʃn/|n
capability|năng lực|/ˌkeɪpəˈbɪləti/|n
cargo|hàng hóa (tàu, máy bay)|/ˈkɑːrɡoʊ/|n
caring|chu đáo|/ˈkerɪŋ/|adj
catalog|danh mục|/ˈkætəlɔːɡ/|n
catering|dịch vụ ăn uống|/ˈkeɪtərɪŋ/|n
caution|sự thận trọng|/ˈkɑːʃn/|n
cemetery|nghĩa trang|/ˈseməteri/|n
certification|sự chứng nhận|/ˌsɜːrtəfəˈkeɪʃn/|n
chairperson|chủ tọa|/ˈtʃerpɜːrsn/|n
characteristic|đặc điểm|/ˌkerəktəˈrɪstɪk/|n
charitable|(thuộc) từ thiện|/ˈtʃærətəbl/|adj
charming|duyên dáng|/ˈtʃɑːrmɪŋ/|adj
cheat|gian lận|/tʃiːt/|v
circulation|sự lưu thông, tuần hoàn|/ˈsɜːrkjəleɪʃn/|n
circumstance|hoàn cảnh|/ˈsɜːrkəmstæns/|n
cite|trích dẫn|/saɪt/|v
clarify|làm rõ|/ˈklerəfaɪ/|v
classification|sự phân loại|/ˌklæsəfəˈkeɪʃn/|n
classify|phân loại|/ˈklæsəfaɪ/|v
clerk|nhân viên văn phòng|/klɜːrk/|n
clinical|(thuộc) lâm sàng|/ˈklɪnəkl/|adj
closure|sự đóng cửa|/ˈkloʊʒər/|n
coincidence|sự trùng hợp|/koʊˈɪnsɪdəns/|n
collaboration|sự hợp tác|/kəˌlæbəˈreɪʃn/|n
collar|cổ áo|/ˈkɑːlər/|n
collective|tập thể|/kəˈlektɪv/|adj
come up with|nghĩ ra|/kʌm ʌp wɪð/|pv
commence|bắt đầu (trang trọng)|/kəˈmens/|v
commentary|lời bình luận|/ˈkɑːmənteri/|n
commerce|thương mại|/ˈkɑːmərs/|n
commission|hoa hồng; ủy ban|/kəˈmɪʃn/|n
commute|đi lại từ nhà đến chỗ làm|/kəˈmjuːt/|v
compact|nhỏ gọn|/ˈkɑːmpækt/|adj
companion|bạn đồng hành|/kəmˈpænjən/|n
compassion|lòng trắc ẩn|/kəmˈpæʃn/|n
compatible|tương thích|/kəmˈpætəbl/|adj
compensate|đền bù|/ˈkɑːmpənseɪt/|v
compensation|sự đền bù|/ˌkɑːmpənˈseɪʃn/|n
competence|năng lực|/ˈkɑːmpətɪns/|n
competent|có năng lực|/ˈkɑːmpətɪnt/|adj
complexity|sự phức tạp|/kəmˈpleksəti/|n
compliance|sự tuân thủ|/kəmˈplaɪəns/|n
compliment|lời khen|/ˈkɑːmpləment/|n
complimentary|miễn phí (tặng kèm)|/ˌkɑːmpləˈmentəri/|adj
comply with|tuân theo|/kəmˈplaɪ wɪð/|pv
component|thành phần, linh kiện|/kəmˈpoʊnənt/|n
comprehensive|toàn diện|/ˌkɑːmpriˈhensɪv/|adj
compulsory|bắt buộc|/kəmˈpʌlsəri/|adj
conceal|che giấu|/kənˈsiːl/|v
concerning|liên quan đến|/kənˈsɜːrnɪŋ/|prep
concrete|bê tông; cụ thể|/ˈkɑːnkriːt/|n
confirmation|sự xác nhận|/ˌkɑːnfərˈmeɪʃn/|n
confront|đối đầu|/kənˈfrʌnt/|v
congratulate|chúc mừng|/kənˈɡrætʃəleɪt/|v
congratulations|lời chúc mừng|/kənˌɡrætʃəˈleɪʃnz/|n
consciousness|ý thức|/ˈkɑːnʃəsnəs/|n
consecutive|liên tiếp|/kənˈsekjətɪv/|adj
consent|sự đồng ý|/kənˈsent/|n
consequence|hậu quả|/ˈkɑːnsəkwəns/|n
consequently|do đó|/ˈkɑːnsəkwəntli/|adv
consist|bao gồm (consist of)|/kənˈsɪst/|v
consistent|nhất quán|/kənˈsɪstənt/|adj
constitution|hiến pháp|/ˌkɑːnstəˈtuːʃn/|n
constructive|mang tính xây dựng|/kənˈstrʌktɪv/|adj
consult|tham khảo ý kiến|/kənˈsʌlt/|v
consultant|chuyên viên tư vấn|/kənˈsʌltənt/|n
consultation|sự tư vấn|/ˌkɑːnsəlˈteɪʃn/|n
contemporary|đương đại|/kənˈtempəreri/|adj
contestant|thí sinh|/kənˈtestənt/|n
continent|lục địa|/ˈkɑːntənənt/|n
continually|liên tục, thường xuyên|/kənˈtɪnjuːəli/|adv
continuous|liên tục|/kənˈtɪnjuːəs/|adj
contractor|nhà thầu|/ˈkɑːntræktər/|n
contrary|trái ngược|/ˈkɑːntreri/|adj
controversial|gây tranh cãi|/ˌkɑːntrəˈvɜːrʃəl/|adj
convention|hội nghị; quy ước|/kənˈvenʃn/|n
conventional|thông thường, truyền thống|/kənˈvenʃənəl/|adj
conversion|sự chuyển đổi|/kənˈvɜːrʒn/|n
convert|chuyển đổi|/kənˈvɜːrt/|v
convey|truyền đạt|/kənˈveɪ/|v
conviction|sự kết án; niềm tin chắc|/kənˈvɪkʃn/|n
convincing|thuyết phục|/kənˈvɪnsɪŋ/|adj
cooperate|hợp tác|/koʊˈɑːpəreɪt/|v
cooperation|sự hợp tác|/koʊˌɑːpəˈreɪʃn/|n
coordinate|điều phối|/koʊˈɔːrdəneɪt/|v
coordination|sự phối hợp|/koʊˌɔːrdəˈneɪʃn/|n
cope|đương đầu|/koʊp/|v
copper|đồng (kim loại)|/ˈkɑːpər/|n
correction|sự sửa lỗi|/kəˈrekʃn/|n
corresponding|tương ứng|/ˌkɔːrəˈspɑːndɪŋ/|adj
corridor|hành lang|/ˈkɔːrədər/|n
corrupt|tham nhũng|/kəˈrʌpt/|adj
costly|tốn kém|/ˈkɑːstli/|adj
counselor|cố vấn tâm lý, tư vấn viên|/ˈkaʊnsələr/|n
countless|vô số|/ˈkaʊntləs/|adj
courtesy|phép lịch sự|/ˈkɜːrtəsi/|n
crack|vết nứt|/kræk/|n
cracked|bị nứt|/krækt/|adj
critic|nhà phê bình|/ˈkrɪtɪk/|n
crucial|rất quan trọng|/ˈkruːʃəl/|adj
curiosity|sự tò mò|/ˌkjʊriˈɑːsəti/|n
daring|táo bạo|/ˈderɪŋ/|adj
daylight|ánh sáng ban ngày|/ˈdeɪlaɪt/|n
decent|tử tế, tươm tất|/ˈdiːsənt/|adj
decorate|trang trí|/ˈdekəreɪt/|v
dedicate|cống hiến|/ˈdedəkeɪt/|v
dedication|sự cống hiến|/ˌdedəˈkeɪʃn/|n
defeated|bị đánh bại|/dɪˈfiːtəd/|adj
defensive|mang tính phòng thủ|/dɪˈfensɪv/|adj
delicate|mỏng manh, tinh tế|/ˈdeləkət/|adj
delighted|vui mừng|/dɪˈlaɪtəd/|adj
demanding|đòi hỏi khắt khe|/dɪˈmændɪŋ/|adj
demonstration|cuộc biểu tình; sự trình diễn|/ˌdemənˈstreɪʃn/|n
denial|sự phủ nhận|/dɪˈnaɪəl/|n
dense|dày đặc|/dens/|adj
density|mật độ|/ˈdensəti/|n
dental|(thuộc) răng|/ˈdentl/|adj
dependence|sự phụ thuộc|/dɪˈpendəns/|n
deposit|tiền đặt cọc|/dəˈpɑːzɪt/|n
designate|chỉ định|/ˈdezəɡneɪt/|v
desktop|máy tính để bàn|/ˈdesktɑːp/|n
destiny|số phận|/ˈdestəni/|n
destructive|mang tính phá hoại|/dɪˈstrʌktɪv/|adj
detect|phát hiện|/dɪˈtekt/|v
detention|sự giam giữ|/dɪˈtenʃn/|n
devastating|tàn phá, gây sốc|/ˈdevəsteɪtɪŋ/|adj
devoted|tận tâm|/dɪˈvoʊtɪd/|adj
diagnosis|sự chẩn đoán|/daɪəɡˈnoʊsəs/|n
diagram|sơ đồ|/ˈdaɪəɡræm/|n
differ|khác nhau|/ˈdɪfər/|v
dignity|phẩm giá|/ˈdɪɡnəti/|n
dimension|kích thước, chiều|/dɪˈmenʃn/|n
diplomatic|(thuộc) ngoại giao|/ˌdɪpləˈmætɪk/|adj
directory|danh bạ, thư mục|/dəˈrektəri/|n
disappointment|sự thất vọng|/ˌdɪsəˈpɔɪntmənt/|n
disorder|sự rối loạn|/dɪˈsɔːrdər/|n
disposal|sự vứt bỏ, xử lý|/dɪˈspoʊzl/|n
dispute|tranh chấp|/dɪˈspjuːt/|n
distinct|khác biệt, rõ rệt|/dɪˈstɪŋkt/|adj
distinction|sự khác biệt|/dɪˈstɪŋkʃn/|n
distinctive|đặc trưng|/dɪˈstɪŋktɪv/|adj
distinguish|phân biệt|/dɪˈstɪŋɡwɪʃ/|v
distinguished|xuất sắc, lỗi lạc|/dɪˈstɪŋɡwɪʃt/|adj
distributor|nhà phân phối|/dɪˈstrɪbjətər/|n
documentation|tài liệu, giấy tờ|/ˌdɑːkjəmenˈteɪʃn/|n
dominant|chiếm ưu thế|/ˈdɑːmənənt/|adj
dominate|thống trị|/ˈdɑːməneɪt/|v
donate|quyên góp|/ˈdoʊneɪt/|v
donation|sự quyên góp|/doʊˈneɪʃn/|n
donor|người hiến tặng|/ˈdoʊnər/|n
dose|liều lượng|/doʊs/|n
downturn|sự suy giảm kinh tế|/ˈdaʊntɜːrn/|n
dragon|con rồng|/ˈdræɡən/|n
drain|thoát nước, làm cạn|/dreɪn/|v
dramatically|một cách đáng kể|/drəˈmætɪkli/|adv
draw up|soạn thảo|/drɔː ʌp/|pv
dynamic|năng động|/daɪˈnæmɪk/|adj
ease|sự dễ dàng|/iːz/|n
ecological|(thuộc) sinh thái|/ˌiːkəˈlɑːdʒɪkl/|adj
ecosystem|hệ sinh thái|/ˈiːkoʊsɪstəm/|n
effectiveness|tính hiệu quả|/ɪˈfektɪvnəs/|n
elect|bầu|/ɪˈlekt/|v
electronics|đồ điện tử|/ɪlekˈtrɑːnɪks/|n
elegant|thanh lịch|/ˈeləɡənt/|adj
eligible|đủ điều kiện|/ˈelədʒəbl/|adj
embrace|ôm; đón nhận|/emˈbreɪs/|v
emerge|xuất hiện, nổi lên|/ɪˈmɜːrdʒ/|v
employ|tuyển dụng, sử dụng|/emˈplɔɪ/|v
encouraging|đáng khích lệ|/enˈkɜːrɪdʒɪŋ/|adj
enforce|thực thi|/enˈfɔːrs/|v
enforcement|sự thực thi|/enˈfɔːrsmənt/|n
engage|tham gia; thu hút|/enˈɡeɪdʒ/|v
engagement|sự đính hôn; sự tham gia|/enˈɡeɪdʒmənt/|n
enhance|nâng cao, cải thiện|/enˈhæns/|v
enroll|ghi danh|/enˈroʊl/|v
enrollment|sự ghi danh|/enˈroʊlmənt/|n
enterprise|doanh nghiệp|/ˈentərpraɪz/|n
entertain|giải trí|/ˌentərˈteɪn/|v
entertaining|mang tính giải trí|/ˌentərˈteɪnɪŋ/|adj
envy|sự ghen tị|/ˈenvi/|n
equation|phương trình|/ɪˈkweɪʒn/|n
equip|trang bị|/ɪˈkwɪp/|v
equivalent|tương đương|/ɪˈkwɪvələnt/|adj
establishment|sự thành lập; cơ sở|/ɪˈstæblɪʃmənt/|n
estate|bất động sản, điền trang|/ɪˈsteɪt/|n
estimate|ước tính|/ˈestəmeɪt/|v
estimated|được ước tính|/ˈestəmeɪtəd/|adj
ethical|(thuộc) đạo đức|/ˈeθɪkl/|adj
evaluate|đánh giá|/ɪˈvæljuːeɪt/|v
evaluation|sự đánh giá|/ɪˌvæljuːˈeɪʃn/|n
evident|hiển nhiên|/ˈevədənt/|adj
evolve|tiến hóa, phát triển dần|/ɪˈvɑːlv/|v
exceed|vượt quá|/ɪkˈsiːd/|v
excellence|sự xuất sắc|/ˈeksələns/|n
exception|ngoại lệ|/ɪkˈsepʃn/|n
exceptional|ngoại lệ, xuất chúng|/ɪkˈsepʃənəl/|adj
excessive|quá mức|/ɪkˈsesɪv/|adj
exclude|loại trừ|/ɪksˈkluːd/|v
executive|giám đốc điều hành|/ɪɡˈzekjətɪv/|n
exotic|kỳ lạ, ngoại lai|/ɪɡˈzɑːtɪk/|adj
expectation|sự kỳ vọng|/ˌekspekˈteɪʃn/|n
expedition|cuộc thám hiểm|/ˌekspəˈdɪʃn/|n
expertise|chuyên môn|/ˌekspərˈtiːz/|n
expire|hết hạn|/ɪkˈspaɪr/|v
explosive|chất nổ|/ɪkˈsploʊsɪv/|n
extension|phần mở rộng; số máy lẻ|/ɪkˈstenʃn/|n
extensive|rộng rãi, bao quát|/ɪkˈstensɪv/|adj
extinction|sự tuyệt chủng|/ɪkˈstɪŋkʃn/|n
extract|chiết xuất, trích|/ɪkˈstrækt/|v
fabulous|tuyệt vời|/ˈfæbjələs/|adj
facial|(thuộc) khuôn mặt|/ˈfeɪʃəl/|adj
facilitate|tạo điều kiện|/fəˈsɪləteɪt/|v
faculty|khoa (đại học); giảng viên|/ˈfækəlti/|n
faint|ngất xỉu|/feɪnt/|v
fall behind|tụt lại phía sau|/fɔːl bɪˈhaɪnd/|pv
fashionable|hợp thời trang|/ˈfæʃənəbl/|adj
fatal|gây chết người|/ˈfeɪtl/|adj
fate|số phận|/feɪt/|n
feast|bữa tiệc lớn|/fiːst/|n
feedback|phản hồi, góp ý|/ˈfiːdbæk/|n
ferry|phà|/ˈferi/|n
flexibility|sự linh hoạt|/ˌfleksəˈbɪləti/|n
flip|lật|/flɪp/|v
fluent|trôi chảy|/ˈfluːənt/|adj
fond|yêu thích (fond of)|/fɑːnd/|adj
foolish|ngu xuẩn|/ˈfuːlɪʃ/|adj
forbid|cấm|/fərˈbɪd/|v
forbidden|bị cấm|/fərˈbɪdn/|adj
formation|sự hình thành|/fɔːrˈmeɪʃn/|n
founder|người sáng lập|/ˈfaʊndər/|n
framework|khuôn khổ|/ˈfreɪmwɜːrk/|n
frankly|nói thẳng ra|/ˈfræŋkli/|adv
frustrating|gây bực bội|/ˈfrʌstreɪtɪŋ/|adj
frustration|sự bực bội|/frəˈstreɪʃn/|n
functional|hoạt động tốt; thiết thực|/ˈfʌŋkʃənəl/|adj
fundamental|cơ bản, nền tảng|/ˌfʌndəˈmentl/|adj
funding|nguồn tài trợ|/ˈfʌndɪŋ/|n
furious|giận dữ|/ˈfjʊriəs/|adj
furthermore|hơn nữa|/ˈfɜːrðərmɔːr/|adv
gallon|ga-lông|/ˈɡælən/|n
gear|thiết bị; bánh răng|/ɡɪr/|n
genetic|(thuộc) di truyền|/dʒəˈnetɪk/|adj
genius|thiên tài|/ˈdʒiːnjəs/|n
gesture|cử chỉ|/ˈdʒestʃər/|n
get rid of|loại bỏ|/ɡet rɪd ʌv/|pv
gifted|có năng khiếu|/ˈɡɪftəd/|adj
ginger|gừng|/ˈdʒɪndʒər/|n
globalization|toàn cầu hóa|/ˌɡloʊbəlɪˈzeɪʃn/|n
go through|trải qua; xem kỹ|/ɡoʊ θruː/|pv
govern|cai trị|/ˈɡʌvərn/|v
gratitude|lòng biết ơn|/ˈɡrætətuːd/|n
greedy|tham lam|/ˈɡriːdi/|adj
grip|nắm chặt|/ɡrɪp/|v
groom|chú rể|/ɡruːm/|n
growing|đang tăng|/ˈɡroʊɪŋ/|adj
gum|kẹo cao su; nướu|/ɡʌm/|n
hairdresser|thợ làm tóc|/ˈherdresər/|n
handwriting|chữ viết tay|/ˈhændraɪtɪŋ/|n
handy|tiện dụng|/ˈhændi/|adj
harsh|khắc nghiệt|/hɑːrʃ/|adj
hazard|mối nguy hiểm|/ˈhæzərd/|n
healthcare|chăm sóc sức khỏe|/ˈhelθker/|n
hilarious|cực kỳ buồn cười|/hɪˈleriəs/|adj
hint|gợi ý|/hɪnt/|n
historian|nhà sử học|/hɪˈstɔːriən/|n
hospitality|sự hiếu khách|/ˌhɑːspəˈtæləti/|n
housework|việc nhà|/ˈhaʊswɜːrk/|n
humble|khiêm nhường|/ˈhʌmbl/|adj
hybrid|lai, kết hợp|/ˈhaɪbrəd/|adj
identical|giống hệt|/aɪˈdentɪkl/|adj
identification|giấy tờ tùy thân; sự nhận dạng|/aɪˌdentəfəˈkeɪʃn/|n
ignorance|sự thiếu hiểu biết|/ˈɪɡnərəns/|n
ignorant|thiếu hiểu biết|/ˈɪɡnərənt/|adj
illustration|hình minh họa|/ˌɪləˈstreɪʃn/|n
immigration|sự nhập cư|/ˌɪməˈɡreɪʃn/|n
implement|triển khai|/ˈɪmpləmənt/|v
implementation|sự triển khai|/ˌɪmpləmenˈteɪʃn/|n
imply|ngụ ý|/ɪmˈplaɪ/|v
import|nhập khẩu|/ɪmˈpɔːrt/|v
impose|áp đặt|/ɪmˈpoʊz/|v
incentive|động lực khuyến khích|/ɪnˈsentɪv/|n
incorrect|không đúng|/ˌɪnkəˈrekt/|adj
increasingly|ngày càng|/ɪnˈkriːsɪŋli/|adv
index|chỉ số; mục lục|/ˈɪndeks/|n
indication|dấu hiệu|/ˌɪndəˈkeɪʃn/|n
indicator|chỉ báo|/ˈɪndəkeɪtər/|n
indirect|gián tiếp|/ˌɪndəˈrekt/|adj
inevitable|không thể tránh khỏi|/ɪˈnevətəbl/|adj
infinite|vô hạn|/ˈɪnfənət/|adj
influential|có ảnh hưởng|/ˌɪnfluːˈenʃəl/|adj
informal|thân mật, không trang trọng|/ɪnˈfɔːrməl/|adj
inherit|thừa kế|/ɪnˈherət/|v
inn|quán trọ|/ɪn/|n
innovative|đổi mới, sáng tạo|/ˈɪnəveɪtɪv/|adj
input|dữ liệu đầu vào|/ˈɪnpʊt/|n
inquire|hỏi thông tin|/ɪnˈkwaɪr/|v
insight|sự hiểu biết sâu sắc|/ˈɪnsaɪt/|n
inspector|thanh tra|/ɪnˈspektər/|n
inspiring|truyền cảm hứng|/ɪnˈspaɪrɪŋ/|adj
installation|sự lắp đặt|/ˌɪnstəˈleɪʃn/|n
institution|tổ chức, thể chế|/ˌɪnstɪˈtuːʃn/|n
insult|xúc phạm|/ɪnˈsʌlt/|v
integrity|sự chính trực|/ɪnˈteɡrəti/|n
intellectual|(thuộc) trí tuệ|/ˌɪntəˈlektʃuːəl/|adj
intensity|cường độ|/ɪnˈtensəti/|n
intensive|chuyên sâu, tập trung|/ɪnˈtensɪv/|adj
interact|tương tác|/ˌɪntəˈrækt/|v
interaction|sự tương tác|/ˌɪntəˈrækʃn/|n
interactive|có tính tương tác|/ˌɪntəˈræktɪv/|adj
interfere|can thiệp|/ˌɪntərˈfɪr/|v
interpretation|sự diễn giải|/ɪnˌtɜːrprɪˈteɪʃn/|n
interpreter|phiên dịch viên|/ɪnˈtɜːrprətər/|n
interrupt|ngắt lời|/ˌɪntəˈrʌpt/|v
intersection|giao lộ|/ˌɪntərˈsekʃn/|n
interval|khoảng thời gian giữa|/ˈɪntərvl/|n
intimate|thân mật|/ˈɪntəmət/|adj
inventory|hàng tồn kho, kiểm kê|/ˌɪnvənˈtɔːri/|n
investor|nhà đầu tư|/ɪnˈvestər/|n
involvement|sự tham gia|/ɪnˈvɑːlvmənt/|n
isolated|bị cô lập|/ˈaɪsəleɪtəd/|adj
isolation|sự cô lập|/ˌaɪsəˈleɪʃn/|n
itch|ngứa|/ɪtʃ/|v
jaw|hàm|/dʒɔː/|n
joint venture|liên doanh|/dʒɔɪnt ˈventʃər/|n
judgment|sự phán xét|/ˈdʒʌdʒmənt/|n
justify|biện minh|/ˈdʒʌstəfaɪ/|v
keep track of|theo dõi|/kiːp træk ʌv/|pv
kindness|lòng tốt|/ˈkaɪndnəs/|n
landing|sự hạ cánh|/ˈlændɪŋ/|n
landmark|địa danh, cột mốc|/ˈlændmɑːrk/|n
lawn|bãi cỏ|/lɔːn/|n
lay off|cho thôi việc|/leɪ ɔːf/|pv
leak|rò rỉ|/liːk/|v
legendary|huyền thoại|/ˈledʒənderi/|adj
legitimate|hợp pháp, chính đáng|/ləˈdʒɪtəmət/|adj
liable|có trách nhiệm pháp lý; dễ bị|/ˈlaɪəbl/|adj
liar|kẻ nói dối|/ˈlaɪər/|n
lifetime|cả đời|/ˈlaɪftaɪm/|n
lighting|hệ thống chiếu sáng|/ˈlaɪtɪŋ/|n
likelihood|khả năng xảy ra|/ˈlaɪklihʊd/|n
likewise|tương tự|/ˈlaɪkwaɪz/|adv
locate|xác định vị trí|/ˈloʊkeɪt/|v
logistics|hậu cần, kho vận|/ləˈdʒɪstɪks/|n
look into|điều tra, xem xét|/lʊk ˈɪntuː/|pv
loyalty|lòng trung thành|/ˈlɔɪəlti/|n
magnetic|có từ tính|/mæɡˈnetɪk/|adj
magnificent|tráng lệ|/mæɡˈnɪfəsənt/|adj
mainstream|xu hướng chủ đạo|/ˈmeɪnstriːm/|n
make up for|bù đắp|/meɪk ʌp fɔːr/|pv
makeup|đồ trang điểm|/ˈmeɪkʌp/|n
mandatory|bắt buộc|/ˈmændətɔːri/|adj
manufacturer|nhà sản xuất|/ˌmænjəˈfæktʃərər/|n
manufacturing|ngành sản xuất|/ˌmænjəˈfæktʃərɪŋ/|n
margin|lợi nhuận biên; lề|/ˈmɑːrdʒn/|n
mask|mặt nạ, khẩu trang|/mæsk/|n
massage|xoa bóp|/məˈsɑːʒ/|n
mathematical|(thuộc) toán học|/ˌmæθəˈmætɪkl/|adj
mature|trưởng thành|/məˈtʃʊr/|adj
mayor|thị trưởng|/ˈmeɪər/|n
meditation|sự thiền định|/ˌmedəˈteɪʃn/|n
memorial|đài tưởng niệm|/məˈmɔːriəl/|n
mentor|người cố vấn, dẫn dắt|/ˈmentɔːr/|n
merchandise|hàng hóa|/ˈmɜːrtʃəndaɪz/|n
merger|sự sáp nhập|/ˈmɜːrdʒər/|n
migration|sự di cư|/maɪˈɡreɪʃn/|n
miner|thợ mỏ|/ˈmaɪnər/|n
minimize|giảm thiểu|/ˈmɪnəmaɪz/|v
miserable|khốn khổ|/ˈmɪzərəbl/|adj
misleading|gây hiểu lầm|/mɪˈsliːdɪŋ/|adj
moderate|vừa phải|/ˈmɑːdərət/|adj
modify|sửa đổi|/ˈmɑːdəfaɪ/|v
moreover|hơn nữa|/mɔːˈroʊvər/|adv
motivate|tạo động lực|/ˈmoʊtəveɪt/|v
motivated|có động lực|/ˈmoʊtəveɪtəd/|adj
motive|động cơ (lý do)|/ˈmoʊtɪv/|n
narrative|câu chuyện, lời kể|/ˈnærətɪv/|n
nationwide|toàn quốc|/ˈneɪʃənwaɪd/|adj
neat|gọn gàng|/niːt/|adj
necessity|sự cần thiết|/nəˈsesəti/|n
negotiation|cuộc đàm phán|/nɪˌɡoʊʃiˈeɪʃn/|n
neutral|trung lập|/ˈnuːtrəl/|adj
nevertheless|tuy nhiên|/ˌnevərðəˈles/|adv
nickname|biệt danh|/ˈnɪkneɪm/|n
nomination|sự đề cử|/ˌnɑːməˈneɪʃn/|n
nonprofit|phi lợi nhuận|/nɑːnˈprɑːfət/|adj
noticeable|dễ nhận thấy|/ˈnoʊtəsəbl/|adj
notify|thông báo (chính thức)|/ˈnoʊtəfaɪ/|v
nut|hạt (vỏ cứng)|/nʌt/|n
obey|vâng lời|/oʊˈbeɪ/|v
objection|sự phản đối|/əbˈdʒekʃn/|n
obligation|nghĩa vụ|/ˌɑːbləˈɡeɪʃn/|n
observer|người quan sát|/əbˈzɜːrvər/|n
obstacle|trở ngại|/ˈɑːbstəkl/|n
occupied|đang có người dùng|/ˈɑːkjəpaɪd/|adj
odds|tỷ lệ khả năng|/ɑːdz/|n
offensive|gây xúc phạm|/əˈfensɪv/|adj
ongoing|đang diễn ra|/ˈɑːnɡoʊɪŋ/|adj
operational|đang hoạt động; (thuộc) vận hành|/ˌɑːpəˈreɪʃənəl/|adj
opponent|đối thủ|/əˈpoʊnənt/|n
oppose|phản đối|/əˈpoʊz/|v
opposition|sự phản đối; phe đối lập|/ˌɑːpəˈzɪʃn/|n
optional|không bắt buộc|/ˈɑːpʃənəl/|adj
orientation|buổi định hướng|/ˌɔːrienˈteɪʃn/|n
outbreak|sự bùng phát|/ˈaʊtbreɪk/|n
outfit|bộ trang phục|/ˈaʊtfɪt/|n
outlet|cửa hàng; ổ cắm|/ˈaʊtlet/|n
outlook|triển vọng|/ˈaʊtlʊk/|n
overwhelming|áp đảo, choáng ngợp|/ˌoʊvərˈwelmɪŋ/|adj
ozone layer|tầng ozone|/ˈoʊzoʊn ˈleɪər/|n
packed|chật kín|/pækt/|adj
parallel|song song|/ˈperəlel/|adj
participation|sự tham gia|/pɑːrˌtɪsəˈpeɪʃn/|n
passionate|đam mê|/ˈpæʃənət/|adj
passive|bị động|/ˈpæsɪv/|adj
pat|vỗ nhẹ|/pæt/|v
peer|người ngang hàng, bạn đồng lứa|/pɪr/|n
percentage|tỷ lệ phần trăm|/pərˈsentədʒ/|n
persistent|kiên trì, dai dẳng|/pərˈsɪstənt/|adj
personnel|nhân sự|/ˌpɜːrsəˈnel/|n
petition|đơn kiến nghị|/pəˈtɪʃn/|n
phase out|loại bỏ dần|/feɪz aʊt/|pv
philosopher|triết gia|/fəˈlɑːsəfər/|n
pine|cây thông|/paɪn/|n
pirate|cướp biển|/ˈpaɪrət/|n
placement|sự sắp đặt; bố trí việc làm|/ˈpleɪsmənt/|n
pointless|vô ích|/ˈpɔɪntləs/|adj
polish|đánh bóng|/ˈpɑːlɪʃ/|v
pollute|làm ô nhiễm|/pəˈluːt/|v
popularity|sự phổ biến|/ˌpɑːpjəˈlerəti/|n
portable|xách tay, di động|/ˈpɔːrtəbl/|adj
porter|người khuân vác|/ˈpɔːrtər/|n
portfolio|danh mục (đầu tư, tác phẩm)|/pɔːrtˈfoʊlioʊ/|n
pose|tạo dáng; đặt ra|/poʊz/|v
postal|(thuộc) bưu điện|/ˈpoʊstl/|adj
precise|chính xác|/prɪˈsaɪs/|adj
precision|độ chính xác|/priˈsɪʒn/|n
pregnancy|sự mang thai|/ˈpreɡnənsi/|n
prejudice|định kiến|/ˈpredʒədɪs/|n
preliminary|sơ bộ|/prɪˈlɪməneri/|adj
premium|phí bảo hiểm; cao cấp|/ˈpriːmiəm/|n
presumably|có lẽ là|/prəˈzuːməbli/|adv
prevention|sự phòng ngừa|/priˈvenʃn/|n
prime|chính yếu|/praɪm/|adj
privilege|đặc quyền|/ˈprɪvlədʒ/|n
probability|xác suất|/ˌprɑːbəˈbɪlətiː/|n
profitable|có lãi|/ˈprɑːfətəbl/|adj
profound|sâu sắc|/proʊˈfaʊnd/|adj
prominent|nổi bật|/ˈprɑːmənənt/|adj
promising|đầy hứa hẹn|/ˈprɑːməsɪŋ/|adj
promptly|ngay lập tức, kịp thời|/ˈprɑːmptli/|adv
prospect|triển vọng|/ˈprɑːspekt/|n
prosperity|sự thịnh vượng|/prɑːˈsperəti/|n
protective|mang tính bảo vệ|/prəˈtektɪv/|adj
provider|nhà cung cấp|/prəˈvaɪdər/|n
province|tỉnh|/ˈprɑːvəns/|n
provision|sự cung cấp; điều khoản|/prəˈvɪʒn/|n
psychological|(thuộc) tâm lý|/ˌsaɪkəˈlɑːdʒɪkl/|adj
psychologist|nhà tâm lý học|/saɪˈkɑːlədʒəst/|n
publicity|sự quảng bá|/pəˈblɪsəti/|n
punctual|đúng giờ|/ˈpʌŋktʃuːəl/|adj
put up with|chịu đựng|/pʊt ʌp wɪð/|pv
queue|hàng người chờ|/kjuː/|n
quotation|báo giá; trích dẫn|/kwoʊˈteɪʃn/|n
racial|(thuộc) chủng tộc|/ˈreɪʃəl/|adj
racism|sự phân biệt chủng tộc|/ˈreɪsɪzəm/|n
ranking|bảng xếp hạng|/ˈræŋkɪŋ/|n
rational|hợp lý, có lý trí|/ˈræʃənəl/|adj
rebuild|xây lại|/riˈbɪld/|v
receiver|người nhận; ống nghe|/rəˈsiːvər/|n
recipient|người nhận|/rəˈsɪpiənt/|n
recognition|sự công nhận|/ˌrekəɡˈnɪʃn/|n
recommendation|sự đề xuất, giới thiệu|/ˌrekəmənˈdeɪʃn/|n
recreation|sự giải trí|/ˌrekriˈeɪʃn/|n
recruitment|sự tuyển dụng|/rəˈkruːtmənt/|n
recycling|sự tái chế|/riˈsaɪkəlɪŋ/|n
reform|sự cải cách|/rəˈfɔːrm/|n
refreshments|đồ ăn nhẹ và đồ uống|/rəˈfreʃmənts/|n
regain|lấy lại|/rɪˈɡeɪn/|v
regardless|bất kể|/rəˈɡɑːrdləs/|adv
regulate|điều tiết|/ˈreɡjəleɪt/|v
rejection|sự từ chối|/rɪˈdʒekʃn/|n
relieved|cảm thấy nhẹ nhõm|/rɪˈliːvd/|adj
reluctant|miễn cưỡng|/rɪˈlʌktənt/|adj
remainder|phần còn lại|/rɪˈmeɪndər/|n
remaining|còn lại|/rɪˈmeɪnɪŋ/|adj
remedy|phương thuốc, biện pháp khắc phục|/ˈremədi/|n
rental|sự cho thuê|/ˈrentl/|n
researcher|nhà nghiên cứu|/ˈriːsərtʃər/|n
residence|nơi cư trú|/ˈrezɪdəns/|n
residential|(thuộc) khu dân cư|/ˌrezɪˈdenʃəl/|adj
resignation|sự từ chức|/ˌrezəɡˈneɪʃn/|n
resistance|sự kháng cự|/rɪˈzɪstəns/|n
resolution|sự quyết tâm; độ phân giải|/ˌrezəˈluːʃn/|n
resolve|giải quyết|/riˈzɑːlv/|v
respective|tương ứng|/rɪˈspektɪv/|adj
respectively|lần lượt, theo thứ tự|/rɪˈspektɪvli/|adv
result in|dẫn đến|/rɪˈzʌlt ɪn/|pv
retail|sự bán lẻ|/ˈriːteɪl/|n
retain|giữ lại|/rɪˈteɪn/|v
retreat|rút lui|/riˈtriːt/|v
revenge|sự trả thù|/riˈvendʒ/|n
reverse|đảo ngược; lùi xe|/rɪˈvɜːrs/|v
revise|sửa lại; ôn tập|/rɪˈvaɪz/|v
revision|sự sửa đổi|/riˈvɪʒn/|n
revolutionary|mang tính cách mạng|/ˌrevəˈluːʃəneri/|adj
rider|người cưỡi, người đi xe|/ˈraɪdər/|n
risky|mạo hiểm|/ˈrɪski/|adj
rival|đối thủ|/ˈraɪvl/|n
rotate|xoay|/ˈroʊteɪt/|v
rotation|sự xoay vòng|/roʊˈteɪʃn/|n
rub|chà, xoa|/rʌb/|v
sail|đi thuyền buồm|/seɪl/|v
salesperson|nhân viên bán hàng|/ˈseɪlzpɜːrsn/|n
scandal|vụ bê bối|/ˈskændl/|n
scenario|kịch bản, tình huống|/sɪˈnerioʊ/|n
scholar|học giả|/ˈskɑːlər/|n
seasonal|theo mùa|/ˈsiːzənəl/|adj
sector|lĩnh vực, khu vực|/ˈsektər/|n
seemingly|dường như|/ˈsiːmɪŋli/|adv
segment|phân khúc, đoạn|/ˈseɡmənt/|n
seize|nắm lấy, tịch thu|/siːz/|v
selective|có chọn lọc|/səˈlektɪv/|adj
self-esteem|lòng tự trọng|/self əˈstiːm/|n
seller|người bán|/ˈselər/|n
seminar|hội thảo chuyên đề|/ˈsemənɑːr/|n
senator|thượng nghị sĩ|/ˈsenətər/|n
sensation|cảm giác; sự gây chấn động|/senˈseɪʃn/|n
sensible|hợp lý, biết điều|/ˈsensəbl/|adj
sensitivity|sự nhạy cảm|/ˌsensɪˈtɪvɪti/|n
sentiment|tình cảm, quan điểm|/ˈsentəmənt/|n
sequence|trình tự|/ˈsiːkwəns/|n
servant|người hầu|/ˈsɜːrvənt/|n
settle down|ổn định cuộc sống|/ˈsetl daʊn/|pv
shallow|nông, cạn|/ˈʃæloʊ/|adj
shipping|sự vận chuyển hàng|/ˈʃɪpɪŋ/|n
showcase|trưng bày, giới thiệu|/ˈʃoʊkeɪs/|v
shrink|co lại|/ʃrɪŋk/|v
significance|tầm quan trọng|/səɡˈnɪfɪkəns/|n
similarity|sự giống nhau|/ˌsɪməˈlerəti/|n
simplify|đơn giản hóa|/ˈsɪmpləfaɪ/|v
sneak|lẻn đi|/sniːk/|v
sneakers|giày thể thao|/ˈsniːkərz/|n
sophisticated|tinh vi, sành sỏi|/səˈfɪstəkeɪtɪd/|adj
specialty|đặc sản; chuyên ngành|/ˈspeʃəlti/|n
specify|chỉ rõ|/ˈspesəfaɪ/|v
spectacular|ngoạn mục|/spekˈtækjələr/|adj
spectrum|phổ, dải|/ˈspektrəm/|n
spice|gia vị|/spaɪs/|n
spray|phun, xịt|/spreɪ/|v
squeeze|bóp, vắt|/skwiːz/|v
stability|sự ổn định|/stəˈbɪlɪti/|n
stack|chồng, xấp|/stæk/|n
stand for|viết tắt của, đại diện cho|/stænd fɔːr/|pv
statistics|số liệu thống kê|/stəˈtɪstɪks/|n
stereotype|khuôn mẫu, định kiến|/ˈsteriətaɪp/|n
stiff|cứng|/stɪf/|adj
stomachache|cơn đau bụng|/ˈstʌməkeɪk/|n
strain|sự căng thẳng, áp lực|/streɪn/|n
strategic|mang tính chiến lược|/strəˈtiːdʒɪk/|adj
striking|nổi bật|/ˈstraɪkɪŋ/|adj
structural|(thuộc) cấu trúc|/ˈstrʌktʃərəl/|adj
stunning|đẹp lộng lẫy|/ˈstʌnɪŋ/|adj
submit|nộp, đệ trình|/səbˈmɪt/|v
subscribe|đăng ký theo dõi, đặt mua|/səbˈskraɪb/|v
subscription|gói đăng ký|/səbˈskrɪpʃn/|n
substitute|người, vật thay thế|/ˈsʌbstətuːt/|n
subtle|tinh tế, khó nhận ra|/ˈsʌtl/|adj
sue|kiện|/suː/|v
sunburn|sự cháy nắng|/ˈsʌnbɜːrn/|n
superb|tuyệt vời|/sʊˈpɜːrb/|adj
supervise|giám sát|/ˈsuːpərvaɪz/|v
supervision|sự giám sát|/ˌsuːpərˈvɪʒn/|n
supplement|phần bổ sung|/ˈsʌpləmənt/|n
supplier|nhà cung cấp|/səˈplaɪər/|n
supportive|hay ủng hộ, động viên|/səˈpɔːrtɪv/|adj
surroundings|môi trường xung quanh|/səˈraʊndɪŋz/|n
surveillance|sự giám sát|/sərˈveɪləns/|n
suspicion|sự nghi ngờ|/səˈspɪʃn/|n
sustain|duy trì|/səˈsteɪn/|v
sustainable|bền vững|/səˈsteɪnəbl/|adj
swallow|nuốt|/ˈswɑːloʊ/|v
tackle|giải quyết, xử lý|/ˈtækl/|v
tag|thẻ, nhãn|/tæɡ/|n
take over|tiếp quản|/teɪk ˈoʊvər/|pv
take part in|tham gia|/teɪk pɑːrt ɪn/|pv
teamwork|sự làm việc nhóm|/ˈtiːmwɜːrk/|n
tendency|xu hướng|/ˈtendənsi/|n
tender|mềm, dịu dàng|/ˈtendər/|adj
tense|căng thẳng|/tens/|adj
terminate|chấm dứt|/ˈtɜːrməneɪt/|v
terrace|sân thượng|/ˈterəs/|n
terrific|tuyệt vời|/təˈrɪfɪk/|adj
terror|nỗi kinh hoàng|/ˈterər/|n
theoretical|(thuộc) lý thuyết|/ˌθiːəˈretɪkl/|adj
therapist|nhà trị liệu|/ˈθerəpəst/|n
thereby|bằng cách đó|/ˈðerbaɪ/|adv
thorough|kỹ lưỡng|/ˈθɜːroʊ/|adj
threaten|đe dọa|/ˈθretn/|v
threatening|mang tính đe dọa|/ˈθretənɪŋ/|adj
thrilled|rất phấn khích|/θrɪld/|adj
tolerance|sự khoan dung|/ˈtɑːlərəns/|n
tolerate|chịu đựng, dung thứ|/ˈtɑːləreɪt/|v
toxic|độc hại|/ˈtɑːksɪk/|adj
trading|sự giao dịch|/ˈtreɪdɪŋ/|n
trailer|xe moóc; đoạn giới thiệu phim|/ˈtreɪlər/|n
transaction|giao dịch|/trænˈzækʃn/|n
transcript|bảng điểm; bản ghi lời|/ˈtrænskrɪpt/|n
transformation|sự biến đổi|/ˌtrænsfərˈmeɪʃn/|n
transit|sự quá cảnh|/ˈtrænzɪt/|n
translator|dịch giả|/trænˈsleɪtər/|n
transmission|sự truyền tải|/trænˈsmɪʃn/|n
transmit|truyền|/trænzˈmɪt/|v
tremendous|to lớn, ghê gớm|/trəˈmendəs/|adj
turnover|doanh thu; tỷ lệ nghỉ việc|/ˈtɜːrnoʊvər/|n
ultimate|cuối cùng, tột bậc|/ˈʌltəmət/|adj
ultimately|rốt cuộc|/ˈʌltəmətli/|adv
unacceptable|không thể chấp nhận|/ˌʌnækˈseptəbl/|adj
uncertainty|sự không chắc chắn|/ʌnˈsɜːrtənti/|n
unclear|không rõ ràng|/ʌnˈklɪr/|adj
undergo|trải qua|/ˌʌndərˈɡoʊ/|v
undergraduate|sinh viên đại học|/ˌʌndərˈɡrædʒəwət/|n
understanding|sự hiểu biết|/ˌʌndərˈstændɪŋ/|n
underwear|đồ lót|/ˈʌndərwer/|n
undoubtedly|chắc chắn, không nghi ngờ|/ʌnˈdaʊtɪdli/|adv
unfortunate|không may|/ʌnˈfɔːrtʃənət/|adj
unite|đoàn kết|/ˈjuːnaɪt/|v
unity|sự thống nhất|/ˈjuːnəti/|n
universal|phổ quát|/ˌjuːnəˈvɜːrsl/|adj
upgrade|nâng cấp|/ʌpˈɡreɪd/|v
utility|tiện ích (điện, nước)|/juːˈtɪləti/|n
vacancy|vị trí còn trống; phòng trống|/ˈveɪkənsi/|n
vague|mơ hồ|/veɪɡ/|adj
valid|có hiệu lực|/ˈvælɪd/|adj
variation|sự biến đổi, biến thể|/ˌveriˈeɪʃn/|n
varied|đa dạng|/ˈverid/|adj
venue|địa điểm tổ chức|/ˈvenjuː/|n
verbal|bằng lời|/ˈvɜːrbl/|adj
versus|đấu với, so với|/ˈvɜːrsəs/|prep
viable|khả thi|/ˈvaɪəbl/|adj
viewer|người xem|/ˈvjuːər/|n
viewpoint|quan điểm|/ˈvjuːpɔɪnt/|n
violation|sự vi phạm|/vaɪəˈleɪʃn/|n
vital|quan trọng sống còn|/ˈvaɪtl/|adj
vivid|sinh động|/ˈvɪvəd/|adj
voluntary|tự nguyện|/ˈvɑːlənteri/|adj
voter|cử tri|/ˈvoʊtər/|n
voyage|chuyến đi dài (biển)|/ˈvɔɪədʒ/|n
vulnerable|dễ bị tổn thương|/ˈvʌlnərəbl/|adj
waist|eo|/weɪst/|n
warranty|sự bảo hành|/ˈwɔːrənti/|n
wheat|lúa mì|/wiːt/|n
whip|cái roi|/wɪp/|n
wholesale|bán sỉ|/ˈhoʊlseɪl/|adj
widen|mở rộng|/ˈwaɪdn/|v
widow|góa phụ|/ˈwɪdoʊ/|n
width|chiều rộng|/wɪdθ/|n
wipe|lau|/waɪp/|v
withdrawal|sự rút tiền, rút lui|/wɪðˈdrɔːəl/|n
workout|buổi tập thể dục|/ˈwɜːrkaʊt/|n
yell|hét lên|/jel/|v
yield|sản lượng|/jiːld/|n
zip|kéo khóa|/zɪp/|v`;
  // C1: K2778–K3240
  D.bank.C1 = `abundance|sự dồi dào|/əˈbʌndəns/|n
abundant|dồi dào|/əˈbʌndənt/|adj
accelerating|đang tăng tốc|/ækˈseləreɪtɪŋ/|adj
accelerator|chân ga|/ækˈseləreɪtər/|n
accommodating|sẵn lòng giúp đỡ|/əˈkɑːmədeɪtɪŋ/|adj
accumulate|tích lũy|/əˈkjuːmjəleɪt/|v
accusation|lời buộc tội|/ˌækjəˈzeɪʃn/|n
adhere|tuân thủ, bám vào|/ədˈhɪr/|v
adolescent|trẻ vị thành niên|/ˌædəˈlesənt/|n
advent|sự ra đời, xuất hiện|/ˈædvent/|n
advocate|ủng hộ, vận động|/ˈædvəkeɪt/|v
aerial|trên không|/ˈeriəl/|adj
affiliate|chi nhánh, đối tác liên kết|/əˈfɪliət/|n
aftermath|hậu quả (sau thảm họa)|/ˈæftərmæθ/|n
aggregate|tổng thể|/ˈæɡrəɡət/|n
aggression|sự hung hăng|/əˈɡreʃn/|n
agile|nhanh nhẹn|/ˈædʒəl/|adj
akin|tương tự|/əˈkɪn/|adj
align|sắp thẳng hàng; thống nhất|/əˈlaɪn/|v
alignment|sự căn chỉnh|/əˈlaɪnmənt/|n
allegation|cáo buộc|/ˌæləˈɡeɪʃn/|n
allegiance|lòng trung thành|/əˈliːdʒəns/|n
alleviate|làm giảm bớt|/əˈliːvieɪt/|v
allocation|sự phân bổ|/ˌæləˈkeɪʃn/|n
ambiguity|sự mơ hồ|/ˌæmbɪɡˈjuːəti/|n
ambiguous|mơ hồ, nhiều nghĩa|/æmˈbɪɡjuːəs/|adj
amend|sửa đổi|/əˈmend/|v
ammunition|đạn dược|/ˌæmjəˈnɪʃn/|n
ample|dư dả|/ˈæmpl/|adj
analogy|phép so sánh tương đồng|/əˈnælədʒi/|n
anomaly|sự bất thường|/əˈnɑːməli/|n
anthropology|nhân chủng học|/ˌænθrəˈpɑːlədʒi/|n
antibiotic|thuốc kháng sinh|/ˌæntibaɪˈɑːtɪk/|n
antique|đồ cổ|/ænˈtiːk/|n
apparatus|thiết bị, bộ máy|/ˌæpəˈrætəs/|n
appliance|thiết bị gia dụng|/əˈplaɪəns/|n
apprentice|người học việc|/əˈprentəs/|n
apt|thích hợp; có khuynh hướng|/æpt/|adj
arbitrary|tùy tiện|/ˈɑːrbətreri/|adj
articulate|diễn đạt rõ ràng|/ɑːrˈtɪkjəleɪt/|v
aspire|khao khát|/əˈspaɪr/|v
assassination|vụ ám sát|/əˌsæsəˈneɪʃn/|n
asthma|bệnh hen suyễn|/ˈæzmə/|n
asylum|sự tị nạn|/əˈsaɪləm/|n
attain|đạt được|/əˈteɪn/|v
attendee|người tham dự|/əˈtendiː/|n
attribute|quy cho; thuộc tính|/əˈtrɪbjuːt/|v
authoritative|có thẩm quyền, đáng tin|/əˈθɔːrəteɪtɪv/|adj
autism|chứng tự kỷ|/ˈɔːtɪzəm/|n
autonomous|tự chủ, tự hành|/ɔːˈtɑːnəməs/|adj
autonomy|quyền tự chủ|/ɔːˈtɑːnəmi/|n
avid|say mê|/ˈævəd/|adj
backlash|phản ứng dữ dội|/ˈbæklæʃ/|n
bacterial|(thuộc) vi khuẩn|/bækˈtɪriəl/|adj
bankrupt|phá sản|/ˈbæŋkrəpt/|adj
batch|mẻ, lô|/bætʃ/|n
benchmark|điểm chuẩn|/ˈbentʃmɑːrk/|n
beneficiary|người thụ hưởng|/ˌbenəˈfɪʃieri/|n
beverage|đồ uống|/ˈbevərɪdʒ/|n
bilateral|song phương|/baɪˈlætərəl/|adj
bilingual|song ngữ|/baɪˈlɪŋɡwəl/|adj
blatant|trắng trợn|/ˈbleɪtənt/|adj
bleak|ảm đạm|/bliːk/|adj
blunt|cùn; thẳng thừng|/blʌnt/|adj
blur|làm mờ|/blɜːr/|v
boil down to|rút gọn lại là|/bɔɪl daʊn tuː/|pv
breach|sự vi phạm|/briːtʃ/|n
buffer|vùng đệm|/ˈbʌfər/|n
burglary|vụ trộm đột nhập|/ˈbɜːrɡləri/|n
bypass|đi vòng qua|/ˈbaɪpæs/|v
cancellation|sự hủy bỏ|/ˌkænsəˈleɪʃn/|n
candid|thẳng thắn|/ˈkændəd/|adj
captive|tù nhân, người bị giam|/ˈkæptɪv/|n
cardiac|(thuộc) tim|/ˈkɑːrdiæk/|adj
catalyst|chất xúc tác|/ˈkætələst/|n
catastrophe|thảm họa|/kəˈtæstrəfi/|n
catastrophic|thảm khốc|/ˌkætəˈstrɑːfɪk/|adj
cater|phục vụ, đáp ứng|/ˈkeɪtər/|v
celebrated|nổi tiếng|/ˈseləbreɪtɪd/|adj
census|cuộc điều tra dân số|/ˈsensəs/|n
ceramic|bằng gốm|/səˈræmɪk/|adj
certify|chứng nhận|/ˈsɜːrtəfaɪ/|v
chaotic|hỗn loạn|/keɪˈɑːtɪk/|adj
chronological|theo trình tự thời gian|/ˌkrɑːnəˈlɑːdʒɪkl/|adj
civic|(thuộc) công dân|/ˈsɪvɪk/|adj
clarity|sự rõ ràng|/ˈklerəti/|n
clash|cuộc đụng độ|/klæʃ/|n
coarse|thô|/kɔːrs/|adj
cognitive|(thuộc) nhận thức|/ˈkɑːɡnɪtɪv/|adj
coherent|mạch lạc|/koʊˈhɪrənt/|adj
coincide|trùng khớp|/koʊɪnˈsaɪd/|v
comeback|sự trở lại|/ˈkʌmbæk/|n
commemorate|tưởng niệm|/kəˈmeməreɪt/|v
commuter|người đi làm xa bằng tàu xe|/kəˈmjuːtər/|n
compatibility|sự tương thích|/kəmˌpætəˈbɪlətiː/|n
compelling|hấp dẫn, thuyết phục|/kəmˈpelɪŋ/|adj
compilation|tuyển tập|/ˌkɑːmpəˈleɪʃn/|n
complement|bổ sung cho nhau|/ˈkɑːmpləmənt/|v
composite|tổng hợp, ghép|/kəmˈpɑːzət/|adj
comprehend|thấu hiểu|/ˌkɑːmpriˈhend/|v
comprehension|sự hiểu|/ˌkɑːmpriˈhenʃn/|n
comprise|bao gồm|/kəmˈpraɪz/|v
concession|sự nhượng bộ|/kənˈseʃn/|n
concise|súc tích|/kənˈsaɪs/|adj
confidential|bí mật|/ˌkɑːnfəˈdenʃəl/|adj
confidentiality|sự bảo mật|/ˌkɑːnfəˌdenʃiˈæləti/|n
confrontation|sự đối đầu|/ˌkɑːnfrənˈteɪʃn/|n
congestion|sự tắc nghẽn|/kənˈdʒestʃn/|n
conquer|chinh phục|/ˈkɑːŋkər/|v
conquest|sự chinh phục|/ˈkɑːŋkwest/|n
consolidate|củng cố, hợp nhất|/kənˈsɑːlɪdeɪt/|v
constraint|sự ràng buộc|/kənˈstreɪnt/|n
contend|tranh đua; cho rằng|/kənˈtend/|v
contention|sự tranh chấp|/kənˈtenʃn/|n
contingency|tình huống bất ngờ|/kənˈtɪndʒənsi/|n
contradiction|sự mâu thuẫn|/ˌkɑːntrəˈdɪkʃn/|n
contradictory|mâu thuẫn|/ˌkɑːntrəˈdɪktəri/|adj
convict|kết án|/kənˈvɪkt/|v
convoy|đoàn xe hộ tống|/ˈkɑːnvɔɪ/|n
counterfeit|giả mạo|/ˈkaʊntərfɪt/|adj
counterpart|người đồng cấp|/ˈkaʊntərpɑːrt/|n
coupon|phiếu giảm giá|/ˈkuːpɔːn/|n
covert|bí mật, ngầm|/ˈkoʊvərt/|adj
credibility|độ tin cậy|/ˌkredəˈbɪlɪti/|n
criterion|tiêu chí|/kraɪˈtɪriən/|n
critique|bài phê bình|/krəˈtiːk/|n
culprit|thủ phạm|/ˈkʌlprɪt/|n
cumulative|tích lũy|/ˈkjuːmjələtɪv/|adj
curb|kiềm chế|/kɜːrb/|v
daunting|làm nản lòng|/ˈdɔːntɪŋ/|adj
debut|sự ra mắt lần đầu|/ˈdeɪbjuː/|n
decay|mục nát, phân rã|/dɪˈkeɪ/|v
decidedly|rõ ràng, dứt khoát|/dɪˈsaɪdədli/|adv
decree|sắc lệnh|/dɪˈkriː/|n
deduct|khấu trừ|/dɪˈdʌkt/|v
deduction|khoản khấu trừ; sự suy luận|/dɪˈdʌkʃn/|n
default|sự vỡ nợ; mặc định|/dɪˈfɔːlt/|n
deficiency|sự thiếu hụt|/dɪˈfɪʃənsi/|n
definitive|cuối cùng, dứt khoát|/dɪˈfɪnɪtɪv/|adj
demographic|(thuộc) nhân khẩu học|/ˌdeməˈɡræfɪk/|adj
depict|miêu tả|/dɪˈpɪkt/|v
deploy|triển khai (quân, hệ thống)|/dɪˈplɔɪ/|v
deployment|sự triển khai|/dɪˈplɔɪmənt/|n
depreciation|sự mất giá, khấu hao|/dɪˌpriːʃiˈeɪʃn/|n
deter|ngăn cản, răn đe|/dɪˈtɜːr/|v
deteriorate|xấu đi|/dɪˈtɪriəreɪt/|v
detrimental|có hại|/ˌdetrəˈmentl/|adj
diabetes|bệnh tiểu đường|/daɪəˈbiːtiz/|n
dictate|đọc cho viết; ra lệnh|/dɪkˈteɪt/|v
dictator|nhà độc tài|/dɪkˈteɪtər/|n
diminish|giảm bớt|/dɪˈmɪnɪʃ/|v
dine|ăn tối (trang trọng)|/daɪn/|v
diplomacy|ngoại giao|/dɪˈploʊməsi/|n
disastrous|thảm khốc|/dɪˈzæstrəs/|adj
disclose|tiết lộ|/dɪsˈkloʊz/|v
disclosure|sự tiết lộ|/dɪsˈkloʊʒər/|n
discreet|kín đáo|/dɪˈskriːt/|adj
discretion|sự kín đáo; quyền quyết định|/dɪˈskreʃn/|n
disposable|dùng một lần|/dɪˈspoʊzəbl/|adj
disregard|bất chấp, coi thường|/ˌdɪsrɪˈɡɑːrd/|v
disruption|sự gián đoạn|/dɪsˈrʌpʃn/|n
disruptive|gây gián đoạn|/dɪsˈrʌptɪv/|adj
dissent|sự bất đồng quan điểm|/dɪˈsent/|n
dissertation|luận án|/ˌdɪsərˈteɪʃn/|n
divert|chuyển hướng|/daɪˈvɜːrt/|v
dominance|sự thống trị|/ˈdɑːmənəns/|n
downfall|sự sụp đổ|/ˈdaʊnfɔːl/|n
drastic|quyết liệt|/ˈdræstɪk/|adj
dreadful|khủng khiếp|/ˈdredfl/|adj
drift|trôi dạt|/drɪft/|v
driveway|lối xe vào nhà|/ˈdraɪvweɪ/|n
dubious|đáng ngờ|/ˈduːbiəs/|adj
durable|bền|/ˈdʊrəbl/|adj
dynamics|động lực học|/daɪˈnæmɪks/|n
edible|ăn được|/ˈedəbl/|adj
elaborate|công phu, tỉ mỉ|/ɪˈlæbərət/|adj
elastic|co giãn|/ɪˈlæstɪk/|adj
eligibility|tư cách, sự đủ điều kiện|/ˌelɪdʒəˈbɪlɪti/|n
elusive|khó nắm bắt|/ɪˈluːsɪv/|adj
embark|bắt đầu; lên tàu|/emˈbɑːrk/|v
eminent|lỗi lạc|/ˈemənənt/|adj
empower|trao quyền|/ɪmˈpaʊər/|v
endeavor|sự nỗ lực|/ɪnˈdevər/|n
endorsement|sự ủng hộ, chứng thực|/enˈdɔːrsmənt/|n
endowment|khoản hiến tặng|/enˈdaʊmənt/|n
endurance|sức bền|/ˈendərəns/|n
enlist|nhập ngũ; tranh thủ|/enˈlɪst/|v
enrichment|sự làm giàu, phong phú|/enˈrɪtʃmənt/|n
enthusiast|người đam mê|/enˈθuːziæst/|n
epic|hùng tráng|/ˈepɪk/|adj
equity|vốn chủ sở hữu; sự công bằng|/ˈekwəti/|n
erect|dựng lên|/ɪˈrekt/|v
escort|hộ tống|/eˈskɔːrt/|v
esteem|sự kính trọng|/əˈstiːm/|n
evade|trốn tránh|/ɪˈveɪd/|v
excerpt|đoạn trích|/ˈeksərpt/|n
exclusion|sự loại trừ|/ɪksˈkluːʒn/|n
exemplary|gương mẫu|/ɪɡˈzempləri/|adj
exert|gắng sức, dùng (ảnh hưởng)|/ɪɡˈzɜːrt/|v
exile|sự lưu đày|/ˈeɡzaɪl/|n
explicit|rõ ràng, dứt khoát|/ɪkˈsplɪsət/|adj
exploitation|sự bóc lột, khai thác|/eksplɔɪˈteɪʃn/|n
fatigue|sự mệt mỏi|/fəˈtiːɡ/|n
feasibility|tính khả thi|/ˌfiːzəˈbɪləti/|n
feasible|khả thi|/ˈfiːzəbl/|adj
fiscal|(thuộc) tài khóa|/ˈfɪskl/|adj
flattering|tâng bốc, tôn dáng|/ˈflætərɪŋ/|adj
flourish|phát triển rực rỡ|/ˈflɜːrɪʃ/|v
foe|kẻ thù|/foʊ/|n
foremost|hàng đầu|/ˈfɔːrmoʊst/|adj
formidable|ghê gớm, đáng gờm|/ˈfɔːrmədəbl/|adj
forthcoming|sắp tới|/ˈfɔːrθkʌmɪŋ/|adj
foster care|sự nhận nuôi tạm thời|/ˈfɑːstər ker/|n
fragment|mảnh vỡ|/ˈfræɡmənt/|n
fringe|rìa; tua viền|/frɪndʒ/|n
futile|vô ích|/ˈfjuːtl/|adj
gamble|đánh bạc|/ˈɡæmbl/|v
geometry|hình học|/dʒiˈɑːmətri/|n
gloomy|u ám|/ˈɡluːmi/|adj
gracious|tử tế, lịch thiệp|/ˈɡreɪʃəs/|adj
gravel|sỏi|/ˈɡrævl/|n
greed|lòng tham|/ɡriːd/|n
grim|ảm đạm, nghiêm nghị|/ɡrɪm/|adj
groundbreaking|đột phá|/ˈɡraʊndbreɪkɪŋ/|adj
hallmark|dấu ấn đặc trưng|/ˈhɑːlmɑːrk/|n
halt|dừng lại|/hɔːlt/|v
harassment|sự quấy rối|/həˈræsmənt/|n
hassle|sự phiền phức|/ˈhæsl/|n
havoc|sự tàn phá|/ˈhævək/|n
hazardous|nguy hiểm|/ˈhæzərdəs/|adj
hierarchy|hệ thống cấp bậc|/ˈhaɪərɑːrki/|n
hinder|cản trở|/ˈhɪndər/|v
hoax|trò lừa bịp|/hoʊks/|n
homicide|tội giết người|/ˈhɑːməsaɪd/|n
hormone|hoóc-môn|/ˈhɔːrmoʊn/|n
hostility|sự thù địch|/hɑːˈstɪləti/|n
humanitarian|nhân đạo|/ˌhjuːˌmænəˈteriən/|adj
hygiene|vệ sinh|/ˈhaɪdʒiːn/|n
hype|sự thổi phồng|/haɪp/|n
illicit|bất hợp pháp|/ɪˈlɪsət/|adj
immense|bao la|/ɪˈmens/|adj
impartial|công tâm|/ɪmˈpɑːrʃəl/|adj
impending|sắp xảy đến|/ɪmˈpendɪŋ/|adj
imperative|cấp bách|/ɪmˈperətɪv/|adj
implicit|ngầm, ẩn ý|/ɪmˈplɪsət/|adj
inclination|khuynh hướng|/ˌɪnkləˈneɪʃn/|n
indigenous|bản địa|/ɪnˈdɪdʒənəs/|adj
induce|gây ra, xui khiến|/ɪnˈduːs/|v
indulge|nuông chiều, thỏa thích|/ɪnˈdʌldʒ/|v
infamous|khét tiếng|/ˈɪnfəməs/|adj
inferior|kém hơn|/ɪnˈfɪriər/|adj
influx|dòng đổ vào|/ˈɪnflʌks/|n
infrared|hồng ngoại|/ˌɪnfrəˈred/|adj
innate|bẩm sinh|/ɪˈneɪt/|adj
installment|kỳ trả góp|/ɪnˈstɔːlmənt/|n
insulation|sự cách nhiệt|/ˌɪnsəˈleɪʃn/|n
intact|còn nguyên vẹn|/ɪnˈtækt/|adj
integral|không thể thiếu|/ˈɪntəɡrəl/|adj
integration|sự hội nhập|/ˌɪntəˈɡreɪʃn/|n
intent|ý định|/ɪnˈtent/|n
intercept|chặn lại|/ˌɪntərˈsept/|v
interim|tạm thời, lâm thời|/ˈɪntərəm/|adj
intermittent|ngắt quãng|/ˌɪntərˈmɪtənt/|adj
intervene|can thiệp|/ˌɪntərˈviːn/|v
intervention|sự can thiệp|/ˌɪntərˈvenʃn/|n
intricate|phức tạp, tinh vi|/ˈɪntrəkət/|adj
intrigue|gợi tò mò|/ɪnˈtriːɡ/|v
intrinsic|thuộc bản chất|/ɪnˈtrɪnsɪk/|adj
iron out|giải quyết (vướng mắc)|/ˈaɪərn aʊt/|pv
irrelevant|không liên quan|/ɪˈreləvənt/|adj
isolate|cô lập|/ˈaɪsəleɪt/|v
itinerary|lịch trình chuyến đi|/aɪˈtɪnəreri/|n
jeopardy|nguy cơ|/ˈdʒepərdi/|n
juvenile|(thuộc) vị thành niên|/ˈdʒuːvənəl/|adj
keynote|bài phát biểu chủ đạo|/ˈkiːnoʊt/|n
kidnap|bắt cóc|/ˈkɪdnæp/|v
lapse|sự sơ suất|/læps/|n
layoff|sự cho thôi việc|/ˈleɪɔːf/|n
lethal|gây chết người|/ˈliːθəl/|adj
leverage|đòn bẩy, lợi thế|/ˈlevərɪdʒ/|n
liaison|sự liên lạc; người liên lạc|/liˈeɪzɑːn/|n
linear|tuyến tính|/ˈlɪniər/|adj
linguistic|(thuộc) ngôn ngữ|/lɪŋˈɡwɪstɪk/|adj
litigation|sự kiện tụng|/ˌlɪtəˈɡeɪʃn/|n
longevity|tuổi thọ|/lɔːnˈdʒevəti/|n
lucrative|sinh lợi|/ˈluːkrətɪv/|adj
lure|dụ dỗ|/lʊr/|v
magnitude|tầm cỡ, độ lớn|/ˈmæɡnətuːd/|n
malicious|ác ý|/məˈlɪʃəs/|adj
mandate|sự ủy thác, lệnh|/ˈmændeɪt/|n
maneuver|thao tác, sự điều động|/məˈnuːvər/|n
manifest|biểu lộ|/ˈmænəfest/|v
marginal|nhỏ, không đáng kể|/ˈmɑːrdʒənəl/|adj
mediocre|tầm thường|/ˌmiːdiˈoʊkər/|adj
menace|mối đe dọa|/ˈmenəs/|n
metropolitan|(thuộc) đô thị lớn|/ˌmetrəˈpɑːlətn/|adj
migrate|di cư|/ˈmaɪɡreɪt/|v
milestone|cột mốc|/ˈmaɪlstoʊn/|n
mimic|bắt chước|/ˈmɪmɪk/|v
mob|đám đông hỗn loạn|/mɑːb/|n
monetary|(thuộc) tiền tệ|/ˈmɑːnəteri/|adj
morale|tinh thần (của nhóm)|/məˈræl/|n
mortality|tỷ lệ tử vong|/mɔːrˈtæləti/|n
mundane|tẻ nhạt, tầm thường|/mənˈdeɪn/|adj
municipal|(thuộc) thành phố|/mjuːˈnɪsəpl/|adj
naive|ngây thơ|/naɪˈiːv/|adj
nominate|đề cử|/ˈnɑːməneɪt/|v
nuisance|điều phiền toái|/ˈnuːsəns/|n
oath|lời tuyên thệ|/oʊθ/|n
obscure|mờ nhạt, ít biết đến|/əbˈskjʊr/|adj
offset|bù lại|/ɔːfˈset/|v
optimism|sự lạc quan|/ˈɑːptəmɪzəm/|n
outrage|sự phẫn nộ|/ˈaʊtreɪdʒ/|n
outsource|thuê ngoài|/aʊtˈsɔːrs/|v
overdue|quá hạn|/ˈoʊvərduː/|adj
overhaul|đại tu|/ˈoʊvərhɔːl/|v
overlap|chồng lên nhau|/ˌoʊvərˈlæp/|v
oversee|giám sát|/ˈoʊvərsiː/|v
pandemic|đại dịch|/pænˈdemɪk/|n
paramount|tối quan trọng|/ˈperəmaʊnt/|adj
peculiar|kỳ lạ|/pəˈkjuːljər/|adj
pending|đang chờ xử lý|/ˈpendɪŋ/|adj
penetrate|xâm nhập, xuyên qua|/ˈpenətreɪt/|v
persist|kiên trì, dai dẳng|/pərˈsɪst/|v
persistence|sự kiên trì|/pərˈsɪstəns/|n
phenomenon|hiện tượng|/fəˈnɑːmənɑːn/|n
pivotal|then chốt|/ˈpɪvətl/|adj
plausible|hợp lý, đáng tin|/ˈplɔːzəbl/|adj
plea|lời cầu xin|/pliː/|n
pledge|cam kết|/pledʒ/|v
plunge|lao xuống, giảm mạnh|/plʌndʒ/|v
portray|miêu tả, khắc họa|/pɔːrˈtreɪ/|v
postgraduate|học viên sau đại học|/ˌpoʊstˈɡrædʒuət/|n
potent|mạnh, hiệu nghiệm|/ˈpoʊtənt/|adj
pragmatic|thực dụng|/præɡˈmætɪk/|adj
precaution|biện pháp phòng ngừa|/priˈkɔːʃn/|n
precedent|tiền lệ|/ˈpresɪdənt/|n
predecessor|người tiền nhiệm|/ˈpredəsesər/|n
premature|sớm, non|/ˌpriːməˈtʃʊr/|adj
premise|tiền đề|/ˈpremɪs/|n
prestige|uy tín|/preˈstiːʒ/|n
prestigious|danh giá|/preˈstɪdʒəs/|adj
prevail|chiếm ưu thế|/prɪˈveɪl/|v
prevalent|phổ biến|/ˈprevələnt/|adj
probation|thời gian thử việc; án treo|/proʊˈbeɪʃn/|n
probe|thăm dò|/proʊb/|v
procurement|sự thu mua|/proʊˈkjʊrmənt/|n
proficiency|sự thành thạo|/prəˈfɪʃənsi/|n
proficient|thành thạo|/prɑːˈfɪʃənt/|adj
prone|dễ bị|/proʊn/|adj
prosecute|truy tố|/ˈprɑːsəkjuːt/|v
provoke|khiêu khích|/prəˈvoʊk/|v
proximity|sự gần gũi|/prɑːkˈsɪməti/|n
prudent|thận trọng, khôn ngoan|/ˈpruːdənt/|adj
quarantine|sự cách ly|/ˈkwɔːrəntiːn/|n
quota|hạn ngạch|/ˈkwoʊtə/|n
radical|cấp tiến, triệt để|/ˈrædəkl/|adj
rampant|tràn lan|/ˈræmpənt/|adj
rebellion|cuộc nổi loạn|/rɪˈbeljən/|n
reckless|liều lĩnh|/ˈrekləs/|adj
reconcile|hòa giải; đối chiếu|/ˈrekənsaɪl/|v
reconciliation|sự hòa giải; đối chiếu|/ˌrekənˌsɪliˈeɪʃn/|n
redundancy|sự dư thừa|/rɪˈdʌndənsi/|n
redundant|dư thừa; bị cho thôi việc|/rɪˈdʌndənt/|adj
reimbursement|sự hoàn tiền|/ˌriːɪmˈbɜːrsmənt/|n
relevance|sự liên quan|/ˈreləvəns/|n
reliance|sự phụ thuộc|/rɪˈlaɪəns/|n
renowned|lừng danh|/rɪˈnaʊnd/|adj
repeal|bãi bỏ (luật)|/rɪˈpiːl/|v
replicate|sao chép, tái tạo|/ˈrepləkeɪt/|v
reschedule|dời lịch|/riˈskedʒuːl/|v
resemblance|sự giống nhau|/rɪˈzembləns/|n
resemble|giống với|/rɪˈzembl/|v
resilient|kiên cường|/rɪˈzɪljənt/|adj
restraint|sự kiềm chế|/rɪˈstreɪnt/|n
retrieve|lấy lại, truy xuất|/rɪˈtriːv/|v
revive|hồi sinh|/rɪˈvaɪv/|v
rigid|cứng nhắc|/ˈrɪdʒəd/|adj
rigorous|nghiêm ngặt|/ˈrɪɡərəs/|adj
riot|cuộc bạo loạn|/ˈraɪət/|n
robust|vững mạnh|/roʊˈbʌst/|adj
rule out|loại trừ|/ruːl aʊt/|pv
sanctuary|khu bảo tồn; nơi trú ẩn|/ˈsæŋktʃuːeri/|n
sarcasm|sự mỉa mai|/ˈsɑːrkæzəm/|n
sarcastic|mỉa mai|/sɑːrˈkæstɪk/|adj
scope|phạm vi|/skoʊp/|n
secular|thế tục|/ˈsekjələr/|adj
segregation|sự phân biệt, tách riêng|/ˌseɡrəˈɡeɪʃn/|n
seizure|sự tịch thu; cơn co giật|/ˈsiːʒər/|n
shed light on|làm sáng tỏ|/ʃed laɪt ɑːn/|pv
sibling|anh chị em ruột|/ˈsɪblɪŋ/|n
skeptical|hoài nghi|/ˈskeptəkl/|adj
sober|tỉnh táo, không say|/ˈsoʊbər/|adj
solitary|đơn độc|/ˈsɑːləteri/|adj
solitude|sự cô độc|/ˈsɑːlətuːd/|n
spacious|rộng rãi|/ˈspeɪʃəs/|adj
specimen|mẫu vật|/ˈspesəmən/|n
spur|thúc đẩy|/spɜːr/|v
staggering|gây choáng|/ˈstæɡərɪŋ/|adj
stale|cũ, ôi|/steɪl/|adj
stance|lập trường|/stæns/|n
standpoint|quan điểm|/ˈstændpɔɪnt/|n
stark|hoàn toàn, khắc nghiệt|/stɑːrk/|adj
stationery|văn phòng phẩm|/ˈsteɪʃəneri/|n
steer|lái, định hướng|/stɪr/|v
stigma|sự kỳ thị|/ˈstɪɡmə/|n
strive|phấn đấu|/straɪv/|v
subjective|chủ quan|/səbˈdʒektɪv/|adj
subscriber|người đăng ký|/səbˈskraɪbər/|n
subsidiary|công ty con|/səbˈsɪdieri/|n
succession|sự kế tiếp|/səkˈseʃn/|n
successor|người kế nhiệm|/səkˈsesər/|n
superficial|hời hợt, bề ngoài|/ˌsuːpərˈfɪʃəl/|adj
suppression|sự đàn áp|/səˈpreʃn/|n
surpass|vượt qua|/sərˈpæs/|v
susceptible|dễ bị ảnh hưởng|/səˈseptəbl/|adj
sustainability|tính bền vững|/səˌsteɪnəˈbɪlɪti/|n
swap|hoán đổi|/swɑːp/|v
syndrome|hội chứng|/ˈsɪndroʊm/|n
tactic|chiến thuật|/ˈtæktɪk/|n
tangible|hữu hình|/ˈtændʒəbl/|adj
tedious|tẻ nhạt|/ˈtiːdiəs/|adj
tenure|nhiệm kỳ|/ˈtenjər/|n
terrain|địa hình|/təˈreɪn/|n
terrorism|chủ nghĩa khủng bố|/ˈterərɪzəm/|n
textile|hàng dệt may|/ˈtekstaɪl/|n
threshold|ngưỡng|/ˈθreʃoʊld/|n
thrive|phát triển mạnh|/θraɪv/|v
torment|hành hạ|/tɔːrˈment/|v
torture|tra tấn|/ˈtɔːrtʃər/|v
traumatic|gây sang chấn|/trɔːˈmætɪk/|adj
traverse|đi ngang qua|/trəˈvɜːrs/|v
trillion|nghìn tỷ|/ˈtrɪljən/|num
trivial|tầm thường, vặt vãnh|/ˈtrɪviəl/|adj
turbulence|sự nhiễu loạn, xóc máy bay|/ˈtɜːrbjələns/|n
turmoil|sự hỗn loạn|/ˈtɜːrmɔɪl/|n
unanimous|nhất trí|/juːˈnænəməs/|adj
underestimate|đánh giá thấp|/ˌʌndərˈestɪmeɪt/|v
underlying|cơ bản, ngầm|/ˌʌndərˈlaɪɪŋ/|adj
undermine|làm suy yếu|/ˈʌndərmaɪn/|v
upbringing|sự nuôi dạy|/ˈʌpbrɪŋɪŋ/|n
uphold|duy trì, giữ vững|/ʌpˈhoʊld/|v
uprising|cuộc nổi dậy|/əˈpraɪzɪŋ/|n
validate|xác nhận|/ˈvælədeɪt/|v
validity|tính hợp lệ|/vəˈlɪdəti/|n
variable|biến số|/ˈveriəbl/|n
verge|bờ vực|/vɜːrdʒ/|n
verify|xác minh|/ˈverəfaɪ/|v
versatile|đa năng|/ˈvɜːrsətl/|adj
viability|tính khả thi|/vaɪəˈbɪləti/|n
vibrant|sống động|/ˈvaɪbrənt/|adj
vigorous|mạnh mẽ|/ˈvɪɡərəs/|adj
void|khoảng trống|/vɔɪd/|n
volatile|dễ biến động|/ˈvɑːlətl/|adj
vulnerability|sự dễ tổn thương|/ˌvʌlnərəˈbɪlɪti/|n
waive|miễn, từ bỏ (quyền)|/weɪv/|v
ward|khu bệnh; phường|/wɔːrd/|n
ward off|ngăn ngừa|/wɔːrd ɔːf/|pv
warfare|chiến tranh|/ˈwɔːrfer/|n
wary|cảnh giác|/ˈweri/|adj
withstand|chịu được|/wɪθˈstænd/|v
workforce|lực lượng lao động|/ˈwɜːrkfɔːrs/|n
wreck|xác xe, xác tàu|/rek/|n`;
  // C2: K3241–K3600
  D.bank.C2 = `aberration|sự lệch chuẩn|/ˌæbəˈreɪʃn/|n
abide|tuân theo; chịu đựng|/əˈbaɪd/|v
abolition|sự bãi bỏ|/ˌæbəˈlɪʃn/|n
abrasive|gay gắt; mài mòn|/əˈbreɪsɪv/|adj
abrupt|đột ngột|/əˈbrʌpt/|adj
abstain|kiêng; bỏ phiếu trắng|/əbˈsteɪn/|v
abstinence|sự kiêng khem|/ˈæbstənəns/|n
abyss|vực thẳm|/əˈbɪs/|n
accolade|lời khen ngợi, giải thưởng|/ˈækəleɪd/|n
accomplice|kẻ đồng lõa|/əˈkɑːmpləs/|n
accrue|tích lũy dần|/əˈkruː/|v
acumen|sự nhạy bén|/əˈkjuːmən/|n
adamant|kiên quyết|/ˈædəmənt/|adj
adept|thành thạo|/əˈdept/|adj
adorn|tô điểm|/əˈdɔːrn/|v
adversary|đối thủ|/ˈædvərseri/|n
adversity|nghịch cảnh|/ədˈvɜːrsəti/|n
affinity|sự đồng cảm, thu hút|/əˈfɪnəti/|n
affirm|khẳng định|/əˈfɜːrm/|v
ailment|bệnh nhẹ|/ˈeɪlmənt/|n
alienate|làm xa lánh|/ˈeɪljəneɪt/|v
allege|cáo buộc|/əˈledʒ/|v
allure|sức quyến rũ|/əˈlʊr/|n
aloof|xa cách|/əˈluːf/|adj
altruism|lòng vị tha|/ˈæltruːɪzəm/|n
ambivalent|mâu thuẫn trong cảm xúc|/æmˈbɪvələnt/|adj
amenable|dễ bảo|/əˈmiːnəbl/|adj
amiable|dễ mến|/ˈeɪmiəbl/|adj
amnesty|lệnh ân xá|/ˈæmnəsti/|n
anarchy|tình trạng vô chính phủ|/ˈænərkiː/|n
anecdote|giai thoại|/ˈænəkdoʊt/|n
animosity|sự thù địch|/ˌænəˈmɑːsəti/|n
annihilate|tiêu diệt|/əˈnaɪəleɪt/|v
antagonist|nhân vật phản diện|/ænˈtæɡənəst/|n
apathetic|thờ ơ|/ˌæpəˈθetɪk/|adj
apathy|sự thờ ơ|/ˈæpəθi/|n
apex|đỉnh, chóp|/ˈeɪpeks/|n
apocalypse|ngày tận thế|/əˈpɑːkəlɪps/|n
appalling|kinh khủng|/əˈpɔːlɪŋ/|adj
appease|xoa dịu|/əˈpiːz/|v
apprehensive|e sợ|/ˌæprɪˈhensɪv/|adj
aptitude|năng khiếu|/ˈæptətuːd/|n
arable|trồng trọt được|/ˈærəbl/|adj
arbitration|sự phân xử|/ˌɑːrbɪˈtreɪʃn/|n
archaic|cổ xưa|/ɑːrˈkeɪɪk/|adj
ardent|nồng nhiệt|/ˈɑːrdənt/|adj
arduous|gian khổ|/ˈɑːrdʒuːəs/|adj
arid|khô cằn|/ˈærəd/|adj
ascend|đi lên|/əˈsend/|v
assimilate|đồng hóa|/əˈsɪməleɪt/|v
astute|tinh khôn|/əˈstuːt/|adj
atrocity|hành động tàn bạo|/əˈtrɑːsəti/|n
audacious|táo bạo|/ɑːˈdeɪʃəs/|adj
auspicious|cát tường|/ɑːˈspɪʃəs/|adj
austere|khắc khổ|/ɔːˈstɪr/|adj
aversion|sự ác cảm|/əˈvɜːrʒn/|n
banal|sáo rỗng|/bəˈnɑːl/|adj
bane|tai họa|/beɪn/|n
belligerent|hiếu chiến|/bəˈlɪdʒərənt/|adj
benign|lành tính|/bɪˈnaɪn/|adj
bereaved|mất người thân|/bəˈriːvd/|adj
bleach|thuốc tẩy|/bliːtʃ/|n
bliss|niềm hạnh phúc tột cùng|/blɪs/|n
blunder|sai lầm ngớ ngẩn|/ˈblʌndər/|n
bolster|củng cố|/ˈboʊlstər/|v
boycott|tẩy chay|/ˈbɔɪkɑːt/|v
brazen|trơ tráo|/ˈbreɪzn/|adj
brevity|sự ngắn gọn|/ˈbrevəti/|n
brisk|nhanh nhẹn, sôi động|/brɪsk/|adj
burgeoning|đang phát triển nhanh|/ˈbɜːrdʒənɪŋ/|adj
callous|nhẫn tâm|/ˈkæləs/|adj
censure|chỉ trích gay gắt|/ˈsenʃər/|v
cessation|sự chấm dứt|/seˈseɪʃn/|n
chronicle|biên niên sử|/ˈkrɑːnɪkl/|n
circumvent|lách, tránh né|/ˌsɜːrkəmˈvent/|v
clandestine|bí mật|/klænˈdestɪn/|adj
coerce|cưỡng ép|/koʊˈɜːrs/|v
cognizant|nhận thức được|/ˈkɑːɡnəzənt/|adj
collusion|sự thông đồng|/kəˈluːʒn/|n
colossal|khổng lồ|/kəˈlɑːsl/|adj
commotion|sự náo động|/kəˈmoʊʃn/|n
complacent|tự mãn|/kəmˈpleɪsənt/|adj
complicity|sự đồng lõa|/kəmˈplɪsəti/|n
conceited|tự phụ|/kənˈsiːtəd/|adj
concur|đồng tình|/kənˈkɜːr/|v
condescending|trịch thượng|/ˌkɑːndɪˈsendɪŋ/|adj
condone|dung túng|/kənˈdoʊn/|v
confiscate|tịch thu|/ˈkɑːnfəskeɪt/|v
congested|tắc nghẽn|/kənˈdʒestəd/|adj
conjecture|sự phỏng đoán|/kənˈdʒektʃər/|n
conjure|gợi lên; làm phép|/ˈkɑːndʒər/|v
connotation|nghĩa rộng, hàm ý|/ˌkɑːnəˈteɪʃn/|n
consternation|sự kinh ngạc, lo sợ|/ˌkɑːnstərˈneɪʃn/|n
constrain|hạn chế, ràng buộc|/kənˈstreɪn/|v
contentious|gây tranh cãi|/kənˈtenʃəs/|adj
convene|triệu tập|/kənˈviːn/|v
converge|hội tụ|/kənˈvɜːrdʒ/|v
convoluted|rắc rối, lòng vòng|/ˈkɑːnvəluːtəd/|adj
copious|dồi dào|/ˈkoʊpiəs/|adj
corroborate|chứng thực|/kəˈrɑːbəreɪt/|v
coveted|được khao khát|/ˈkʌvətɪd/|adj
crescendo|cao trào|/krɪˈʃendoʊ/|n
cryptic|khó hiểu, bí ẩn|/ˈkrɪptɪk/|adj
culpable|đáng tội|/ˈkʌlpəbl/|adj
cumbersome|cồng kềnh|/ˈkʌmbərsəm/|adj
cursory|sơ sài, qua loa|/ˈkɜːrsəri/|adj
curtail|cắt bớt|/kərˈteɪl/|v
daze|trạng thái choáng váng|/deɪz/|n
deadlock|thế bế tắc|/ˈdedlɑːk/|n
dearth|sự khan hiếm|/dɜːrθ/|n
debacle|sự thất bại ê chề|/dəˈbɑːkl/|n
decadent|suy đồi|/ˈdekədənt/|adj
decorum|sự đoan trang|/dɪˈkɔːrəm/|n
deference|sự tôn trọng|/ˈdefərəns/|n
deficient|thiếu hụt|/dɪˈfɪʃənt/|adj
defunct|không còn tồn tại|/dɪˈfʌŋkt/|adj
degenerate|thoái hóa|/dɪˈdʒenəreɪt/|v
deity|vị thần|/ˈdiːəti/|n
deliberation|sự cân nhắc kỹ|/dɪˌlɪbəˈreɪʃn/|n
delirious|mê sảng|/dɪˈlɪriəs/|adj
deluge|trận đại hồng thủy|/ˈdeljuːdʒ/|n
delusion|ảo tưởng|/dɪˈluːʒn/|n
demeanor|cung cách|/dɪˈmiːnər/|n
demise|sự sụp đổ, cái chết|/dɪˈmaɪz/|n
denounce|tố cáo, lên án|/dɪˈnaʊns/|v
deplorable|tồi tệ, đáng trách|/dɪˈplɔːrəbl/|adj
derogatory|xúc phạm, miệt thị|/dəˈrɑːɡətɔːri/|adj
desolate|hoang vắng|/ˈdesələt/|adj
despise|khinh thường|/dɪˈspaɪz/|v
detain|giam giữ|/dɪˈteɪn/|v
detergent|chất tẩy rửa|/dɪˈtɜːrdʒənt/|n
deterrent|yếu tố răn đe|/dɪˈtɜːrrənt/|n
deviate|lệch hướng|/ˈdiːvieɪt/|v
devoid|hoàn toàn không có|/dɪˈvɔɪd/|adj
devour|ngấu nghiến|/dɪˈvaʊər/|v
dexterity|sự khéo léo|/dekˈsterəti/|n
dichotomy|sự lưỡng phân|/daɪˈkɑːtəmi/|n
diligence|sự siêng năng|/ˈdɪlədʒəns/|n
dilute|pha loãng|/daɪˈluːt/|v
discord|sự bất hòa|/ˈdɪskɔːrd/|n
disdain|sự khinh thị|/dɪsˈdeɪn/|n
disgruntled|bất mãn|/dɪsˈɡrʌntəld/|adj
disparity|sự chênh lệch|/dɪˈsperəti/|n
disseminate|phổ biến, truyền bá|/dɪˈseməneɪt/|v
dissipate|tiêu tan|/ˈdɪsəpeɪt/|v
dissonance|sự không hòa hợp|/ˈdɪsənəns/|n
dissuade|can ngăn|/dɪˈsweɪd/|v
divulge|tiết lộ|/dɪˈvʌldʒ/|v
docile|dễ bảo|/ˈdɑːsl/|adj
dormant|không hoạt động, ngủ yên|/ˈdɔːrmənt/|adj
dread|nỗi khiếp sợ|/dred/|n
dreary|ảm đạm|/ˈdrɪri/|adj
drowsy|buồn ngủ|/ˈdraʊzi/|adj
eclectic|đa dạng, chọn lọc nhiều nguồn|/ɪˈklektɪk/|adj
egregious|quá tệ|/ɪˈɡriːdʒəs/|adj
elated|phấn khởi|/ɪˈleɪtəd/|adj
elicit|gợi ra|/ɪˈlɪsɪt/|v
embed|gắn vào, nhúng|/ɪmˈbed/|v
embody|hiện thân|/ɪmˈbɑːdi/|v
empathetic|biết đồng cảm|/ˌempəˈθetɪk/|adj
emulate|noi gương|/ˈemjəleɪt/|v
endemic|đặc hữu (vùng)|/enˈdemɪk/|adj
enigma|điều bí ẩn|/ɪˈnɪɡmə/|n
enigmatic|bí ẩn|/ˌenɪɡˈmætɪk/|adj
enmity|sự thù hằn|/ˈenməti/|n
entail|đòi hỏi, kéo theo|/enˈteɪl/|v
entrust|giao phó|/enˈtrʌst/|v
envision|hình dung|/enˈvɪʒn/|v
epitome|hình mẫu điển hình|/ɪˈpɪtəmi/|n
esoteric|bí truyền, ít người hiểu|/ˌesəˈterɪk/|adj
euphemism|uyển ngữ, nói giảm|/ˈjuːfəmɪzəm/|n
exacerbate|làm trầm trọng thêm|/ɪɡˈzæsərbeɪt/|v
exhilarating|gây hứng khởi|/ɪɡˈzɪləreɪtɪŋ/|adj
exorbitant|đắt cắt cổ|/ɪɡˈzɔːrbɪtənt/|adj
expatriate|người sống ở nước ngoài|/ekˈspeɪtriət/|n
expedient|có lợi trước mắt|/ɪkˈspiːdiənt/|adj
expedite|đẩy nhanh|/ˈekspɪdaɪt/|v
exquisite|tinh xảo|/ˈekskwəzət/|adj
extravagance|sự phung phí|/ekˈstrævəɡəns/|n
fallacy|sự ngụy biện|/ˈfæləsi/|n
fanatic|kẻ cuồng tín|/fəˈnætɪk/|n
ferocious|dữ tợn|/fəˈroʊʃəs/|adj
fervent|nhiệt thành|/ˈfɜːrvənt/|adj
fiasco|thất bại thảm hại|/fiˈæskoʊ/|n
fickle|hay thay đổi|/ˈfɪkl/|adj
flagrant|trắng trợn|/ˈfleɪɡrənt/|adj
fleeting|thoáng qua|/ˈfliːtɪŋ/|adj
flimsy|mỏng manh, yếu ớt|/ˈflɪmzi/|adj
fluke|sự may mắn tình cờ|/fluːk/|n
forensic|(thuộc) pháp y|/fəˈrensɪk/|adj
forlorn|cô quạnh|/fərˈlɔːrn/|adj
fortify|củng cố|/ˈfɔːrtɪfaɪ/|v
fortitude|sự kiên cường|/ˈfɔːrtɪtuːd/|n
foul|hôi hám, bẩn thỉu|/faʊl/|adj
frenzy|cơn điên cuồng|/ˈfrenzi/|n
frivolous|phù phiếm|/ˈfrɪvələs/|adj
gaudy|lòe loẹt|/ˈɡɔːdi/|adj
genocide|tội diệt chủng|/ˈdʒenəsaɪd/|n
gigantic|khổng lồ|/dʒaɪˈɡæntɪk/|adj
gist|ý chính|/dʒɪst/|n
grandiose|hoành tráng, khoa trương|/ˌɡrændiˈoʊs/|adj
gratuitous|vô cớ|/ɡrəˈtuːətəs/|adj
grotesque|kỳ dị|/ɡroʊˈtesk/|adj
grueling|cực nhọc|/ˈɡruːɪlɪŋ/|adj
haggard|phờ phạc|/ˈhæɡərd/|adj
harrowing|đau lòng|/ˈheroʊɪŋ/|adj
hegemony|quyền bá chủ|/hiˈdʒeməni/|n
heresy|dị giáo|/ˈherəsi/|n
hiatus|sự gián đoạn|/haɪˈeɪtəs/|n
hindrance|sự cản trở|/ˈhɪndrəns/|n
hoard|tích trữ|/hɔːrd/|v
homogeneous|đồng nhất|/ˌhoʊməˈdʒiːniəs/|adj
hypocrisy|thói đạo đức giả|/hɪˈpɑːkrəsi/|n
hypocrite|kẻ đạo đức giả|/ˈhɪpəkrɪt/|n
iconic|mang tính biểu tượng|/aɪˈkɑːnɪk/|adj
illusion|ảo giác|/ɪˈluːʒn/|n
immaculate|sạch bong, hoàn hảo|/ɪˈmækjuːlɪt/|adj
immerse|đắm chìm|/ɪˈmɜːrs/|v
impasse|sự bế tắc|/ˈɪmpæs/|n
impeccable|hoàn hảo, không chê được|/ɪmˈpekəbl/|adj
impede|cản trở|/ɪmˈpiːd/|v
impervious|không thấm; không bị ảnh hưởng|/ɪmˈpɜːrviəs/|adj
impetus|động lực thúc đẩy|/ˈɪmpətəs/|n
implausible|khó tin|/ɪmˈplɔːzəbl/|adj
implicate|làm liên lụy|/ˈɪmplɪkeɪt/|v
impoverished|nghèo khổ|/ɪmˈpɑːvrɪʃt/|adj
impromptu|ngẫu hứng|/ɪmˈprɑːmptuː/|adj
impunity|sự không bị trừng phạt|/ɪmˈpjuːnɪti/|n
inadvertently|vô tình|/ˌɪnədˈvɜːrtəntli/|adv
incessant|không ngừng|/ɪnˈsesənt/|adj
incite|xúi giục|/ɪnˈsaɪt/|v
incline|nghiêng về|/ɪnˈklaɪn/|v
incognito|giấu danh tính|/ˌɪnkɔːɡˈniːtoʊ/|adv
incredulous|hoài nghi, không tin nổi|/ɪnˈkredʒələs/|adj
incumbent|đương nhiệm|/ɪnˈkʌmbənt/|adj
indelible|không thể xóa nhòa|/ɪnˈdelɪbl/|adj
indignant|phẫn nộ|/ɪnˈdɪɡnənt/|adj
indispensable|không thể thiếu|/ˌɪndɪˈspensəbl/|adj
inept|vụng về|/ɪˈnept/|adj
inertia|quán tính, sự trì trệ|/ɪˈnɜːrʃə/|n
infatuation|sự say đắm nhất thời|/ɪnˌfætʃuːˈeɪʃn/|n
infiltrate|thâm nhập|/ˈɪnfɪltreɪt/|v
ingrained|ăn sâu|/ɪnˈɡreɪnd/|adj
inherent|vốn có|/ɪnˈhɪrənt/|adj
inhumane|vô nhân đạo|/ˌɪnhjuːˈmeɪn/|adj
innocuous|vô hại|/ɪˈnɑːkjuːəs/|adj
innuendo|lời ám chỉ|/ˌɪnjuːˈendoʊ/|n
inquisitive|ham tìm hiểu|/ɪnˈkwɪzɪtɪv/|adj
insatiable|không thể thỏa mãn|/ɪnˈseɪʃəbl/|adj
insidious|âm thầm gây hại|/ɪnˈsɪdiːəs/|adj
insurgent|quân nổi dậy|/ɪnˈsɜːrdʒənt/|n
insurmountable|không thể vượt qua|/ˌɪnsərˈmaʊntəbl/|adj
intangible|vô hình|/ɪnˈtændʒəbl/|adj
intensify|tăng cường|/ɪnˈtensəfaɪ/|v
interrogate|thẩm vấn|/ɪnˈterəɡeɪt/|v
intimidate|đe dọa, hăm dọa|/ɪnˈtɪmɪdeɪt/|v
intrepid|gan dạ|/ɪnˈtrepəd/|adj
jargon|biệt ngữ, thuật ngữ chuyên môn|/ˈdʒɑːrɡən/|n
kindle|nhóm lên, khơi dậy|/ˈkɪndl/|v
labyrinth|mê cung|/ˈlæbərɪnθ/|n
lenient|khoan dung|/ˈliːniənt/|adj
lucid|minh mẫn, dễ hiểu|/ˈluːsəd/|adj
ludicrous|nực cười|/ˈluːdəkrəs/|adj
malevolent|hiểm ác|/məˈlevələnt/|adj
malleable|dễ uốn, dễ bảo|/ˈmæliəbl/|adj
malnutrition|suy dinh dưỡng|/ˌmælnuːˈtrɪʃn/|n
manifesto|bản tuyên ngôn|/ˌmænəˈfestoʊ/|n
mayhem|sự hỗn loạn|/ˈmeɪhem/|n
mediate|hòa giải|/ˈmiːdieɪt/|v
menial|(việc) tay chân, thấp kém|/ˈmiːniəl/|adj
mercenary|lính đánh thuê|/ˈmɜːrsəneri/|n
mitigate|giảm nhẹ|/ˈmɪtəɡeɪt/|v
mobilize|huy động|/ˈmoʊbəlaɪz/|v
monotonous|đơn điệu|/məˈnɑːtənəs/|adj
morbid|bệnh hoạn, u ám|/ˈmɔːrbəd/|adj
myriad|vô số|/ˈmɪriəd/|n
nascent|mới hình thành|/ˈneɪsənt/|adj
nefarious|xấu xa|/nəˈferiəs/|adj
notorious|khét tiếng|/noʊˈtɔːriəs/|adj
nuance|sắc thái|/ˈnuːɑːns/|n
oblivious|không hay biết|/əˈblɪviəs/|adj
obnoxious|khó ưa|/ɑːbˈnɑːkʃəs/|adj
obstruct|cản trở|/əbˈstrʌkt/|v
omen|điềm báo|/ˈoʊmən/|n
ominous|báo điềm gở|/ˈɑːmənəs/|adj
omit|bỏ sót|/oʊˈmɪt/|v
onerous|nặng nề, vất vả|/ˈoʊnərəs/|adj
ostensibly|bề ngoài là|/ɑːˈstensəbli/|adv
outlandish|kỳ dị|/aʊtˈlændɪʃ/|adj
palpable|có thể cảm nhận rõ|/ˈpælpəbl/|adj
paranoid|hoang tưởng, đa nghi|/ˈperənɔɪd/|adj
penchant|sự ưa thích|/ˈpentʃənt/|n
perilous|hiểm nghèo|/ˈperələs/|adj
peripheral|ngoại vi|/pəˈrɪfərəl/|adj
pernicious|độc hại ngầm|/pərˈnɪʃəs/|adj
perplexed|bối rối|/pərˈplekst/|adj
pervasive|lan tỏa khắp nơi|/pərˈveɪsɪv/|adj
plagiarism|sự đạo văn|/ˈpleɪdʒərɪzəm/|n
plight|cảnh ngộ khốn khó|/plaɪt/|n
pristine|nguyên sơ|/ˈprɪstin/|adj
prolific|sáng tác nhiều, sai quả|/proʊˈlɪfɪk/|adj
propel|đẩy đi|/prəˈpel/|v
propensity|thiên hướng|/prəˈpensɪti/|n
pseudonym|bút danh|/ˈsuːdənɪm/|n
quaint|cổ kính, xinh xắn|/kweɪnt/|adj
quell|dập tắt|/kwel/|v
quintessential|tinh túy, điển hình|/ˌkwɪntɪˈsenʃəl/|adj
rebuke|khiển trách|/riˈbjuːk/|v
recluse|người sống ẩn dật|/rɪˈkluːs/|n
rectify|khắc phục, sửa sai|/ˈrektəfaɪ/|v
reimburse|hoàn tiền|/ˌriːɪmˈbɜːrs/|v
reiterate|nhắc lại|/riˈɪtəreɪt/|v
renounce|từ bỏ|/rɪˈnaʊns/|v
replenish|bổ sung lại|/riˈplenɪʃ/|v
reprieve|sự tạm hoãn|/riˈpriːv/|n
repugnant|đáng ghê tởm|/rɪˈpʌɡnənt/|adj
reverence|sự tôn kính|/ˈrevərəns/|n
rife|đầy rẫy|/raɪf/|adj
salient|nổi bật|/ˈseɪliənt/|adj
sanctity|sự thiêng liêng|/ˈsæŋktɪti/|n
scapegoat|vật tế thần|/ˈskeɪpɡoʊt/|n
scathing|gay gắt|/ˈskeɪðɪŋ/|adj
seclusion|sự tách biệt|/sɪˈkluːʒn/|n
sedentary|ít vận động|/ˈsedənteri/|adj
sinister|nham hiểm|/ˈsɪnɪstər/|adj
skeptic|người hoài nghi|/ˈskeptɪk/|n
solemn|trang nghiêm|/ˈsɑːləm/|adj
solicit|kêu gọi, xin|/səˈlɪsɪt/|v
sombre|u buồn|/ˈsɑːmbər/|adj
spurious|giả, không xác thực|/ˈspjʊriəs/|adj
staunch|kiên định|/stɔːntʃ/|adj
strenuous|gắng sức|/ˈstrenjuːəs/|adj
stringent|nghiêm ngặt|/ˈstrɪndʒənt/|adj
sublime|tuyệt mỹ|/səˈblaɪm/|adj
subversive|có tính lật đổ|/səbˈvɜːrsɪv/|adj
succinct|ngắn gọn, súc tích|/səkˈsɪŋkt/|adj
surreal|siêu thực|/səˈriːl/|adj
tacit|ngầm hiểu|/ˈtæsɪt/|adj
tantamount|tương đương với|/ˈtæntəmaʊnt/|adj
tenacious|bền bỉ|/təˈneɪʃəs/|adj
tentative|dự kiến, ngập ngừng|/ˈtentətɪv/|adj
torrent|dòng chảy xiết|/ˈtɔːrənt/|n
transcend|vượt lên trên|/trænˈsend/|v
transient|thoáng qua|/ˈtrænʒənt/|adj
ubiquitous|có mặt khắp nơi|/juːˈbɪkwɪtəs/|adj
unassuming|khiêm nhường|/ˌʌnəˈsuːmɪŋ/|adj
underprivileged|thiệt thòi|/ˈʌndərprɪvlədʒd/|adj
unravel|làm sáng tỏ, tháo gỡ|/ʌnˈrævl/|v
unwavering|kiên định|/ʌnˈweɪvərɪŋ/|adj
upheaval|sự biến động lớn|/ʌpˈhiːvl/|n
utopia|xã hội lý tưởng|/juːˈtoʊpiə/|n
vengeance|sự báo thù|/ˈvendʒəns/|n
vigilant|cảnh giác|/ˈvɪdʒələnt/|adj
vindictive|hay trả thù|/vɪnˈdɪktɪv/|adj
volition|ý chí|/voʊˈlɪʃn/|n
wane|suy yếu dần|/weɪn/|v
whimsical|kỳ quặc, ngộ nghĩnh|/ˈwɪmzɪkl/|adj
wither|khô héo|/ˈwɪðər/|v
wrath|cơn thịnh nộ|/ræθ/|n
zenith|đỉnh cao|/ˈziːnəθ/|n`;
})();
