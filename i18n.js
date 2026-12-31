// EasyBox — англи орчуулга. Хуудсанд гарах монгол текстийг англиар солино.
// Шинэ текст нэмбэл D дотор 'монгол':'english' мөр нэмнэ. Орчуулга байхгүй текст монголоороо үлдэнэ.
// Захиалга, төлөв зэрэг хадгалагдах өгөгдөл үргэлж монголоороо байна.
(() => {
const D = {
  'EasyBox — Америкаас бараа захиалга, карго, хүргэлт':'EasyBox — Shop from the USA, shipped to Mongolia',
  'Дэлгүүр':'Shop','Линкээр захиалах':'Order by link','Ачаа хянах':'Track order','Асуулт':'FAQ','Админ':'Admin','Цэс':'Menu','Холбоо барих':'Contact',
  'Онцлох бараа':'Featured products','Бидний санал болгох':'Our picks',
  'Журам':'Policies','Журмууд':'Policies','EasyBox — Журам, нөхцөл':'EasyBox — Policies and terms','Үйлчилгээний нөхцөл':'Terms of service','Төлбөрийн журам':'Payment policy','Хүргэлтийн журам':'Delivery policy','Цуцлалт, буцаалтын журам':'Cancellations and returns','Хориотой бараа':'Prohibited items','Нууцлалын бодлого':'Privacy policy',
  'буцаалтын журам':'returns policy','нууцлалын бодлогыг':'privacy policy','уншиж, зөвшөөрсөн.':': I have read and agree.','Бүртгүүлэхээсээ өмнө танилцана уу:':'Please read before signing up:',
  'Үйлчилгээ үзүүлэгч':'Service provider','Улсын бүртгэлийн дугаар':'Registration number','Ажлын цаг':'Opening hours',
  'Нэвтрэх':'Sign in','Сагс':'Cart','EasyBox нүүр':'EasyBox home','Үндсэн цэс':'Main menu','Хаах':'Close',
  'АНУ → Улаанбаатар · агаарын карго':'USA → Ulaanbaatar · air cargo',
  'Америкийн барааг':'American goods in','Улаанбаатарт':'Ulaanbaatar','7–14 хоногт':'within 7–14 days',
  'Бэлэн бараанаас сонгох, эсвэл АНУ-ын дурын онлайн дэлгүүрийн линкээ илгээгээрэй. Бид худалдаж аваад, агаараар ачиж, гэрт тань хүргэнэ. Үнийг төгрөгөөр урьдчилан харна.':'Pick from our catalog, or send a link from any US online store. We buy it, fly it over and deliver it to your door. See the full price in tugrik up front.',
  'Бараа үзэх':'Browse products','хоногт хүргэнэ':'day delivery','1 кг-ийн карго':'cargo per kg','бэлэн бараа':'products','УБ':'UB','USA→УБ':'USA→UB',
  'Хэрхэн ажилладаг':'How it works','Сонгох':'Choose','Бэлэн барааг сагслах эсвэл АНУ-ын дэлгүүрийн линкээ оруулна.':'Add products to your cart or paste a link from a US store.',
  'Бид худалдаж авна':'We buy it','Төгрөгөөр төлөөд, бид АНУ-д захиалж агуулахдаа хүлээн авна.':'You pay in tugrik; we order it in the US and receive it at our warehouse.',
  'Гэрт хүргэнэ':'Delivered home','Агаараар 7–14 хоногт ирж, Улаанбаатарт хаягаар хүргэнэ.':'Arrives by air in 7–14 days and is delivered to your address in Ulaanbaatar.',
  'Бүх бараа':'All products','Бэлэн бараа':'In stock','Бэлэн':'In stock','Хайх':'Search','Хайх: бараа эсвэл ангилал (гутал, витамин...)':'Search products or categories (shoes, vitamins...)',
  'Эрэмбэлэх':'Sort','Эрэлттэй нь эхэнд':'Most popular','Үнэ: багаас их':'Price: low to high','Үнэ: ихээс бага':'Price: high to low','Ангилал':'Category',
  'Бүгд':'All','Электрон':'Electronics','Гутал':'Shoes','Хувцас':'Clothing','Цүнх':'Bags','Витамин':'Vitamins','Гоо сайхан':'Beauty','Хүүхэд':'Kids',
  'Бараа, үнэ, ханш нь жишээ. Үнэд карго, хүргэлт багтсан.':'Products, prices and exchange rate are examples. Prices include cargo and delivery.',
  'Карго багтсан':'Cargo included','Сагслах':'Add','Сагсанд':'In cart','Энэ ангилалд одоогоор бараа алга.':'No products in this category yet.','хэсгийг ашиглаарай.':'is another way to get it.',
  'Тооцоолуур':'Calculator','АНУ-ын онлайн дэлгүүрт байгаа барааныхаа линк, үнэ, жинг оруулаад нийт төлөх дүнгээ шууд хараарай.':'Enter the link, price and weight of an item from a US online store and see your total right away.',
  'Барааны линк':'Product link','Үнэ ($)':'Price ($)','Тоо ширхэг':'Quantity','Ойролцоо жин (кг)':'Approx. weight (kg)','АНУ доторх хүргэлт ($)':'US domestic shipping ($)','Сагсанд нэмэх':'Add to cart',
  'Үнийн задаргаа':'Price breakdown','Барааны үнийг ($) оруулахад нийт дүн энд гарна.':'Enter the item price ($) to see the total here.',
  'Линк танигдлаа. Одоо дэлгүүрийн хуудсанд байгаа':'Link recognized. Now enter the','үнийг ($)':'price ($)','оруулна уу.':'shown on the store page.','Нийт':'Total',
  'Алдаа':'Error','Линк буруу байна. https:// -ээр эхэлсэн бүтэн хаяг оруулна уу.':'Invalid link. Please enter the full address starting with https://.',
  'Барааны нэрийг линкээс олсонгүй':'Could not read the product name from the link','Энэ АНУ-ын дэлгүүр биш байж магадгүй. Бид зөвхөн АНУ-аас захиална.':'This may not be a US store. We only order from the USA.',
  'Линкээр захиалга':'Order by link',
  'Үнийг дэлгүүрийн хуудаснаас хайж байна…':'Looking up the price on the store page…','Үнэ':'Price','Дэлгүүрийн хуудсан дээрх үнэ':'Price on the store page:',
  'дэлгүүрийн хуудаснаас автоматаар орлоо. Өнгө, хэмжээ, сонголтоос хамаарч өөр байж болно, шалгана уу.':'was filled in from the store page. It can differ by color, size or options, so please check it.',
  'Үнийг автоматаар олж чадсангүй. Дэлгүүрийн хуудаснаас харж оруулна уу.':'Could not find the price automatically. Please check the store page and enter it.',
  'Хяналт':'Tracking','Ачаагаа хянах':'Track your order','Захиалгын дугаар, жишээ нь US-24817':'Order number, e.g. US-24817','Захиалгын дугаар':'Order number','Шалгах':'Check','Жишээ захиалгын явц.':'Example order progress.',
  'Захиалга авсан':'Order received','АНУ-д худалдаж авсан':'Purchased in the US','АНУ-ын агуулахад ирсэн':'Arrived at US warehouse','Онгоцонд ачигдсан':'Loaded on plane','Улаанбаатарт ирсэн':'Arrived in Ulaanbaatar','Гэрт хүргэсэн':'Delivered','Цуцалсан':'Cancelled','хүлээгдэж буй':'pending',
  'Захиалга цуцлагдсан.':'Order cancelled.','Өөрийн захиалгыг хянахын тулд нэвтэрнэ үү. Доор жишээ явц харагдаж байна.':'Sign in to track your own order. An example is shown below.','Шалгаж чадсангүй. Дахин оролдоно уу.':'Could not check. Please try again.',
  '1 кг-ийн агаарын карго':'Air cargo per kg','Жинг 0.1 кг-аар бодно. Том оврын барааг эзэлхүүнээр нь тооцно.':'Weight is counted in 0.1 kg steps. Bulky items are charged by volume.',
  '$200 хүртэл гаалийн татвар':'Customs duty up to $200','Хувь хүний илгээмж $200-оос давбал гаалийн татвар, НӨАТ нэмэгдэнэ. Тооцоолуур үүнийг тусгадаг.':'Customs duty and VAT apply to personal shipments over $200. The calculator includes this.',
  'Даатгалтай':'Insured','Зам дээр гэмтсэн, алга болсон барааны төлбөрийг бүтнээр нь буцаана.':'Items damaged or lost in transit are refunded in full.',
  'Түгээмэл асуулт':'Frequently asked questions','Ямар дэлгүүрээс захиалж болох вэ?':'Which stores can I order from?','АНУ-д Монгол руу шууд хүргэдэггүй бараг бүх онлайн дэлгүүрээс. Линкээ тооцоолуурт оруулахад л хангалттай.':'Almost any US online store that does not ship directly to Mongolia. Just paste the link into the calculator.',
  'Ямар бараа оруулж болохгүй вэ?':'What items are not allowed?','Лити батерей дангаараа, шингэн ба аэрозоль, шатамхай бодис, зэвсэг, эм бэлдмэлийн жоргүй эм зэргийг агаараар ачих боломжгүй.':'Loose lithium batteries, liquids and aerosols, flammable materials, weapons and medicines without a prescription cannot be sent by air.',
  'Хэрхэн төлөх вэ?':'How do I pay?','QPay, банкны шилжүүлэг эсвэл картаар. Барааны үнийг урьдчилан, жингийн зөрүүг хүлээн авахдаа төлнө.':'By QPay, bank transfer or card. The item price is paid up front; any weight difference is paid on delivery.',
  'Хүргэлт хэд вэ?':'How much is delivery?','Улаанбаатар хотод 5 000₮, 100 000₮-өөс дээш захиалгад үнэгүй. Орон нутаг руу унаанд тавьж өгнө.':'5 000₮ within Ulaanbaatar, free for orders over 100 000₮. For other provinces we hand it over to local transport.',
  'Америкаас захиалга, карго, хүргэлт.':'Orders, cargo and delivery from the USA.','Утас:':'Phone:',
  'Зөвхөн дансаар шилжүүлнэ. Захиалга өгсний дараа дансны дугаар, төлөх дүн, гүйлгээний утга гарна. Жингийн зөрүү гарвал хүлээн авахдаа төлнө.':'By bank transfer only. After you place an order you will see the account number, amount and transfer reference. Any weight difference is paid on delivery.',
  'Төлбөрийг дансаар шилжүүлнэ. Дансны мэдээлэл захиалга баталгаажмагц гарна.':'Payment is by bank transfer. Account details appear once the order is placed.','Одоо дансаар төлнө үү':'Please pay by bank transfer',
  'Төлбөр хүлээн авах данс':'Bank account for payment','Захиалгаа баталгаажуулсны дараа шилжүүлнэ үү.':'Please transfer after placing your order.','Бүгдийг нэг гүйлгээгээр төлж болно. Гүйлгээний утгад энэ кодыг заавал бичээрэй.':'You can pay for all of them in one transfer. Be sure to put this code in the transfer reference.',
  'Гүйлгээний утгад энэ кодыг заавал бичээрэй. Энэ мэдээллийг бүртгэлийнхээ «Миний захиалгууд» хэсгээс дахин харж болно.':'Be sure to put this code in the transfer reference. You can see these details again under “My orders” in your account.',
  'Банк':'Bank','Данс':'Account','Хүлээн авагч':'Recipient','Төлөх дүн':'Amount','Гүйлгээний утга':'Transfer reference','Хуулах':'Copy','Хуулсан':'Copied','Хуулж чадсангүй':'Could not copy','Төлбөр төлөгдсөн':'Paid',
  'Хаан банк':'Khan Bank','Голомт банк':'Golomt Bank','Худалдаа хөгжлийн банк':'Trade and Development Bank','Төрийн банк':'State Bank','Хас банк':'XacBank',
  'Таны сагс':'Your cart','Сагс хоосон байна.':'Your cart is empty.','Хасах':'Decrease','Нэмэх':'Increase','Устгах':'Remove','Бараа + карго':'Items + cargo','УБ доторх хүргэлт':'Delivery in Ulaanbaatar','Үнэгүй':'Free',
  'Нэр':'Name','Утас':'Phone','Хаяг':'Address','Төлбөр':'Payment','Банкны шилжүүлэг':'Bank transfer','Карт':'Card','Захиалга баталгаажуулах':'Place order','Илгээж байна…':'Sending…','Дэлгүүр рүү буцах':'Back to shop',
  'Энэ бол жишээ дэлгүүр: төлбөр авагдаагүй. Захиалга таны бүртгэлийн «Миний захиалгууд» хэсэгт хадгалагдсан, явцыг дугаараар нь «Ачаа хянах» хэсгээс харна.':'This is a demo store: no payment was taken. The order is saved under “My orders” in your account; follow its progress by number in “Track order”.',
  'Сагсанд нэмлээ':'Added to cart','Линкээ шалгана уу':'Please check your link','Барааны үнийг ($) оруулна уу':'Please enter the item price ($)','Интернэт холболтоо шалгана уу':'Check your internet connection','Интернэт холболтоо шалгана уу.':'Check your internet connection.',
  'Систем ачаалагдаагүй байна. Түр хүлээгээд дахин оролдоно уу':'Still loading. Please wait a moment and try again','Захиалахын тулд нэвтэрнэ үү. Сагс хэвээр байна':'Please sign in to order. Your cart is kept','Захиалга хадгалж чадсангүй. Сагс хэвээр байна, дахин оролдоно уу':'Could not save the order. Your cart is kept, please try again',
  'Бүртгүүлэх':'Sign up','эсвэл имэйлээр':'or with email','Имэйл':'Email','Нууц үг':'Password','Нууц үгээ мартсан уу?':'Forgot your password?','Нууц үг сэргээх':'Reset password','Имэйлээ оруулбал нууц үг шинэчлэх холбоос илгээнэ.':'Enter your email and we will send a reset link.','Холбоос илгээх':'Send link','← Нэвтрэх рүү буцах':'← Back to sign in','Холбоос илгээлээ. Имэйлээ шалгана уу.':'Link sent. Please check your email.',
  'Миний бүртгэл':'My account','Миний захиалгууд':'My orders','Ачаалж байна…':'Loading…','Гарах':'Sign out','Гарлаа':'Signed out','Амжилттай нэвтэрлээ':'Signed in','Бүртгэл үүслээ':'Account created','Одоогоор захиалга алга.':'No orders yet.',
  'Нэвтрэх систем удахгүй нээгдэнэ.':'Sign-in is coming soon.','Сайтын эзэн:':'Site owner: add your Firebase settings to','файлд Firebase тохиргоогоо оруулна уу.':'.',
  'Имэйл эсвэл нууц үг буруу байна.':'Wrong email or password.','Ийм имэйлтэй бүртгэл олдсонгүй.':'No account found with this email.','Энэ имэйлээр бүртгэл аль хэдийн үүссэн байна.':'An account with this email already exists.','Нууц үг хамгийн багадаа 6 тэмдэгт байх ёстой.':'Password must be at least 6 characters.','Имэйл хаяг буруу байна.':'Invalid email address.','Нууц үгээ оруулна уу.':'Please enter your password.','Хэт олон оролдлого хийлээ. Түр хүлээгээд дахин оролдоно уу.':'Too many attempts. Please wait and try again.','Энэ сайтын домэйныг Firebase-д зөвшөөрөөгүй байна.':'This domain is not authorized in Firebase.','Энэ нэвтрэх аргыг Firebase-д идэвхжүүлээгүй байна.':'This sign-in method is not enabled in Firebase.',
  // Бараа
  'Утасгүй чихэвч, дуу тусгаарлагчтай':'Wireless noise-cancelling headphones','Bluetooth 5.3, 30 цаг цэнэг':'Bluetooth 5.3, 30-hour battery','Ухаалаг цаг, GPS':'Smartwatch with GPS','Зүрхний цохилт, усанд 50 м':'Heart rate, water resistant to 50 m','Тоглоомын гар, утасгүй':'Wireless game controller','PC болон консолд':'For PC and console',
  'Гүйлтийн пүүз':'Running shoes','Хэмжээ 36–46, 4 өнгө':'Sizes 36–46, 4 colors','Арьсан ажлын гутал':'Leather work boots','Ус нэвтэрдэггүй, өвлийн':'Waterproof, for winter','Хөвөн hoodie':'Cotton hoodie','S–XXL, дулаан доторлогоотой':'S–XXL, warm lining','Жинсэн өмд, шулуун':'Straight-fit jeans','Бүсэлхий 28–40':'Waist 28–40','Өвлийн хүрэм, puffer':'Winter puffer jacket','−30°C хүртэл':'Down to −30°C',
  'Арьсан гар цүнх':'Leather handbag','Жинхэнэ арьс, 3 өнгө':'Genuine leather, 3 colors','Нурууны цүнх, 30 л':'Backpack, 30 L','Зөөврийн компьютерын тасалгаатай':'With laptop compartment','Омега-3 загасны тос, 180 ш':'Omega-3 fish oil, 180 ct','1000 мг, 6 сарын хэрэглээ':'1000 mg, 6-month supply','Мультивитамин, эмэгтэй, 120 ш':"Women's multivitamin, 120 ct",'Өдөрт 1 ширхэг':'One a day','D3 + K2, 120 ш':'D3 + K2, 120 ct',
  'Чийгшүүлэгч тос, 50 мл':'Moisturizing cream, 50 ml','Мэдрэг арьсанд':'For sensitive skin','Нарны тос SPF 50':'Sunscreen SPF 50','Ус нэвтэрдэггүй, 90 мл':'Water resistant, 90 ml','Зөөлөн баавгай тоглоом':'Plush teddy bear','40 см, угааж болно':'40 cm, washable','Хүүхдийн LEGO маягийн барилгын иж бүрдэл':"Kids' building block set",'500 хэсэг, 6+ нас':'500 pieces, ages 6+'
};
const pcs = n => `${n} item${n === '1' ? '' : 's'}`;
const R = [
  [/^Төлөөгүй (\d+) захиалга$/, (m, a) => `${a} unpaid order${a === '1' ? '' : 's'}`],
  [/^Төлөөгүй (\d+) захиалгыг тань нэг кодоор нэгтгэлээ:$/, (m, a) => `Your ${a} unpaid orders are combined under one code:`],
  [/^([\d.]+) кг$/, (m, a) => `${a} kg`],
  [/^([^А-Яа-я]+) \+ карго$/, (m, a) => `${a} + cargo`],
  [/^"(.*)" олдсонгүй\.$/, (m, a) => `No results for "${a}".`],
  [/^Барааны үнэ \(\$([\d.]+)(?: \+ хүргэлт \$([\d.]+))?\)$/, (m, a, b) => `Item price ($${a}${b ? ` + shipping $${b}` : ''})`],
  [/^Үйлчилгээний шимтгэл (.+)$/, (m, a) => `Service fee ${a}`],
  [/^Карго \(([\d.]+) кг × (.+)\)$/, (m, a, b) => `Cargo (${a} kg × ${b})`],
  [/^Гааль \+ НӨАТ(?: \(\$([\d.]+) хүртэл 0\))?$/, (m, a) => `Customs + VAT${a ? ` (0 up to $${a})` : ''}`],
  [/^Ханш 1\$ ≈ (.+?)₮ \(жишээ\)\. Эцсийн жинг агуулахад хэмжинэ\.$/, (m, a) => `Rate $1 ≈ ${a}₮ (example). Final weight is measured at the warehouse.`],
  [/^(.+)\. Жин (?:~([\d.]+) кг гэж таамагласан|тодорхойгүй тул 1 кг гэж тавьсан), засаж болно\.$/, (m, a, kg) => `${ship(a)}. ${kg ? `Weight estimated at ~${kg} kg` : 'Weight unknown, set to 1 kg'}; you can change it.`],
  [/^Хуудсан дээрх үнэ (.+)\. Долларын үнийг оруулна уу\.$/, (m, a) => `The page shows ${a}. Please enter the price in US dollars.`],
  [/^Үнэгүй хүргэлт хүртэл (.+) дутуу\.$/, (m, a) => `Add ${a} more for free delivery.`],
  [/^Захиалга #(\S+) бүртгэгдлээ$/, (m, a) => `Order #${a} placed`],
  [/^(\d+) бараа$/, (m, a) => pcs(a)], [/^(\d+) бараа · нийт$/, (m, a) => `${pcs(a)} · total`],
  [/^· (.+)$/, (m, a) => `· ${tr(a)}`],
  [/^(.+): жишээ захиалгын явц\.$/, (m, a) => `${a}: example order progress.`],
  [/^"(.*)" дугаартай захиалга таны бүртгэлд олдсонгүй\. Доор жишээ явц харагдаж байна\.$/, (m, a) => `Order "${a}" was not found in your account. An example is shown below.`],
  [/^Ачааны дугаар (.+)$/, (m, a) => `Shipment no. ${a}`], [/^Ачаа: (.+)$/, (m, a) => `Shipment: ${a}`],
  [/^Одоогийн төлөв: (.+)$/, (m, a) => `Current status: ${tr(a)}`],
  [/^Google-ээр (бүртгүүлэх|нэвтрэх)$/, (m, a) => a === 'нэвтрэх' ? 'Sign in with Google' : 'Sign up with Google'],
  [/^Алдаа гарлаа: (.+)$/, (m, a) => `Something went wrong: ${a}`],
  [/^Захиалга ачаалж чадсангүй \((.+)\)\.$/, (m, a) => `Could not load orders (${a}).`],
  [/^Утас: (.+?)( \(жишээ\))?$/, (m, a, b) => `Phone: ${a}${b ? ' (example)' : ''}`],
  [/^Линкээр захиалга \((.+)\)$/, (m, a) => `Order by link (${a})`], [/^(\S+(?: \S+)?) бараа \((\$.+)\)$/, (m, a, b) => `${a} item (${b})`],
  [/^(?:Даваа|Мягмар|Лхагва|Пүрэв|Баасан|Бямба|Ням)[–-](?:Даваа|Мягмар|Лхагва|Пүрэв|Баасан|Бямба|Ням)\s[\d:–\- ]+$/, m => m.replace(/[А-Яа-яӨөҮү]+/g, d => ({Даваа:'Mon', Мягмар:'Tue', Лхагва:'Wed', Пүрэв:'Thu', Баасан:'Fri', Бямба:'Sat', Ням:'Sun'}[d]))]
];
const ship = s => s === 'АНУ доторх хүргэлт үнэгүй' ? 'Free US domestic shipping'
  : s.startsWith('АНУ доторх хүргэлтийг') ? 'Check the store page for US domestic shipping and enter it'
  : s.replace(/^\$([\d.]+)-оос дээш бол АНУ доторх хүргэлт үнэгүй, доош бол ~\$([\d.]+)$/, 'US domestic shipping is free over $$$1, otherwise ~$$$2');
const CYR = /[Ѐ-ӿ]/;
function tr(s){
  s = String(s ?? '');
  if (!CYR.test(s)) return s;
  const k = s.replace(/\u2060/g, '').replace(/\s+/g, ' ').trim();
  if (Object.hasOwn(D, k)) return D[k];
  for (const [re, f] of R) if (re.test(k)) return k.replace(re, f);
  if (/ ×\d+/.test(k)) return k.split(/(?<= ×\d+), /).map(x => x.replace(/^(.*)( ×\d+)$/, (m, a, b) => (a === k ? a : tr(a)) + b)).join(', ');
  if (k.includes(' · ')) return k.split(' · ').map(tr).join(' · ');
  return s;
}
const en = window.EB_LANG === 'en';
window.EB_TR = en ? tr : s => s;

const btn = document.getElementById('langBtn');
if (btn){
  btn.textContent = en ? 'MN' : 'EN';
  btn.setAttribute('aria-label', en ? 'Монгол хэл рүү шилжих' : 'Switch to English');
  btn.lang = en ? 'mn' : 'en';
  btn.addEventListener('click', () => {
    try { localStorage.setItem('eb-lang', en ? 'mn' : 'en'); } catch(e){}
    const u = new URL(location.href); u.searchParams.set('lang', en ? 'mn' : 'en');
    history.replaceState(null, '', u); location.reload();
  });
}
if (en){
  const ATTR = ['placeholder', 'aria-label', 'title'];
  const text = n => {
    if (!CYR.test(n.data) || /^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) return;
    const out = tr(n.data); if (out === n.data) return;
    n.data = n.data.match(/^\s*/)[0] + out.trim() + n.data.match(/\s*$/)[0];
  };
  const attrs = el => { if (el !== btn) ATTR.forEach(a => { const v = el.getAttribute(a); if (v && CYR.test(v)){ const o = tr(v); if (o !== v) el.setAttribute(a, o); } }); };
  const walk = root => {
    if (root.nodeType === 3) return text(root);
    if (root.nodeType !== 1) return;
    attrs(root); root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(attrs);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) text(n);
  };
  document.title = tr(document.title);
  walk(document.body);
  new MutationObserver(ms => ms.forEach(m => m.type === 'characterData' ? text(m.target) : m.type === 'attributes' ? attrs(m.target) : m.addedNodes.forEach(walk)))
    .observe(document.body, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:ATTR});
}
document.documentElement.style.visibility = '';
})();
