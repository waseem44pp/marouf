// العربي هو الأصل. هالملف بيترجم كل إشي بينعرض لما الزبون يختار English. كل سطر: عربي|English.
// أي جملة جديدة بالموقع لازم ينضاف سطرها هون. فحص: window.MISS لازم تكون فاضية.
{
let saved = null; try { saved = localStorage.getItem('lang'); } catch {}
const q = new URLSearchParams(location.search).get('lang'), EN = (q === 'en' || q === 'ar' ? q : saved) === 'en', root = document.documentElement;
window.EN = EN; window.SG = EN ? -1 : 1; window.MISS = new Set(); window.T = s => s;
window.setLang = l => { try { localStorage.setItem('lang', l); } catch {} const u = new URL(location.href); u.searchParams.set('lang', l); u.hash = ''; location.replace(u); };
if (EN) {
root.lang = 'en'; root.dir = 'ltr'; document.title = 'Marouf Coffee | Your coffee tastes Marouf';
const D = {}; `
د.أ|JD
كافيه|Café
بن وشاي|Coffee & Tea
مخبز|Bakery
شوكولاتة|Chocolate
هيلثي|Healthy
محمصة وبن|Roastery & Beans
كافيه ومخبز|Café & Bakery
الكل|All
قهوة ساخنة|Hot Coffee
إسبريسو طازة من بار معروف كافيه.|Fresh espresso from the Marouf Café bar.
قهوة معروف المميزة|Marouf Signatures
خلطات خاصة من معروف كافيه.|Special blends by Marouf Café.
هوت شوكليت|Hot Chocolate
شوكولاتة ساخنة وكريمية.|Warm, creamy chocolate.
قهوة تقليدية|Traditional Coffee
القهوة على أصولها.|Coffee the way it has always been.
شاي|Tea
شاي وأعشاب ساخنة.|Hot teas and herbs.
ماتشا|Matcha
ماتشا باردة بالفواكه.|Iced matcha with fruit.
مشروبات الموسم|Seasonal Drinks
مشروبات موسمية من معروف كافيه.|Seasonal drinks by Marouf Café.
قهوة باردة|Iced Coffee
قهوة على ثلج.|Coffee over ice.
تشيل بالقهوة|Coffee Chills
مشروبات مخفوقة بالثلج والقهوة.|Blended with ice and coffee.
تشيل بدون قهوة|Coffee-Free Chills
مشروبات مخفوقة بالثلج، بدون قهوة.|Blended with ice, no coffee.
سموذي|Smoothies
سموذي فواكه بارد.|Cold fruit smoothie.
آيس تي|Iced Tea
شاي مثلّج بالفواكه.|Iced tea with fruit.
ستار مكس|Star Mix
مشروب بارد منشّط بالنكهات.|A cold, flavoured energy mix.
صودا فوّارة|Sparkling Soda
صودا فوّارة بالنكهات.|Flavoured sparkling soda.
عصير طازة|Fresh Juice
عصير طبيعي.|Natural juice.
مشروبات غازية وماء|Soft Drinks & Water
مشروبات معلّبة ومعبّاة.|Bottled and canned drinks.
ساندويشات|Sandwiches
ساندويشات معروف كافيه.|Marouf Café sandwiches.
سلطات|Salads
سلطات محضّرة بمطبخ معروف.|Prepared in the Marouf kitchen.
كرواسون|Croissants
كرواسون ورقي وطري.|Flaky outside, soft inside.
كيك|Cakes
قطعة كيك مع قهوتك.|A slice to go with your coffee.
حلويات|Sweets
حلو صغير مع القهوة.|A small treat with your coffee.
عروض معروف|Marouf Offers
عروض ظاهرة بتطبيق معروف.|Offers shown in the Marouf app.
قهوة تركية|Turkish Coffee
بن أرابيكا مختار، محمّص ومطحون.|Selected arabica, roasted and ground.
قهوة عربية مطحونة|Ground Arabic Coffee
من وحي القهوة العربية التقليدية.|Inspired by traditional Arabic coffee.
قهوة عربية سريعة|Instant Arabic Coffee
قهوة عربية سريعة التحضير.|Arabic coffee in moments.
قهوة أمريكية|American Coffee
قهوة أمريكية للبيت.|American coffee for home.
كبسولات إسبريسو|Espresso Capsules
علبة 10 كبسولات.|Box of 10 capsules.
قهوة لبنانية|Lebanese Coffee
قهوة فرنسية|French Coffee
قهوة فرنسية ناعمة.|Smooth French coffee.
حبوب قهوة|Coffee Beans
حبوب كاملة.|Whole beans.
قهوة مختصة|Specialty Coffee
قهوة أرابيكا مختصة.|Specialty arabica.
سريعة التحضير|Instant Mixes
ماء ساخن وبتكون جاهزة.|Just add hot water.
هيل وزعفران|Cardamom & Saffron
بهارات القهوة.|Spices for coffee.
شاي معروف|Marouf Tea
شاي معروف للبيت.|Marouf tea for home.
مكائن|Machines
عدّة القهوة بالبيت.|Coffee gear for home.
إكسسوارات|Accessories
كاسات وأباريق معروف.|Marouf cups and pots.
بيتزا|Pizza
بيتزا من مخبز معروف.|Pizza from Marouf Bakery.
ساندويشات المخبز|Bakery Sandwiches
ساندويشات على خبز المخبز.|Made on our own bread.
خبز ساوردو|Sourdough
خبز مخبوز على مهل.|Slowly baked bread.
كالزوني|Calzone
عجينة محشية ومخبوزة.|Filled and baked dough.
مناقيش|Manaqish
مناقيش سخنة.|Served hot.
معجنات صغيرة|Small Pastries
قطعة صغيرة وطازة.|Small and fresh.
كرواسون وفوكاشيا|Croissants & Focaccia
من فرن معروف.|From the Marouf oven.
مجموعة الميلاد|Christmas Collection
شوكولاتة بلجيكية بتغليف العيد.|Belgian chocolate in festive wrapping.
ألواح|Bars
ألواح شوكولاتة، 100 غرام.|Chocolate bars, 100 g.
شوكولاتة بلجيكية|Belgian Chocolate
شوكولاتة بلجيكية، السعر لـ100 غرام.|Belgian chocolate, priced per 100 g.
دراجيه|Dragée
حبات مغطّاة بالشوكولاتة، 100 غرام.|Chocolate-coated bites, 100 g.
راحة|Turkish Delight
راحة الحلقوم، 100 غرام.|Turkish delight, 100 g.
علب هدايا|Gift Boxes
هدايا شوكولاتة معروف.|Marouf chocolate gifts.
مجموعة العيد|Eid Collection
ضيافة العيد من معروف.|Eid hospitality by Marouf.
أطباق|Plates
أطباق مشبعة ومتوازنة.|Filling, balanced plates.
سلطات هيلثي|Healthy Salads
سلطات طازة.|Fresh salads.
ساندويشات هيلثي|Healthy Sandwiches
ساندويشات خفيفة.|Light sandwiches.
غرانولا|Granola
إسبريسو وحليب مبخّر ورغوة كثيفة.|Espresso, steamed milk and thick foam.
شوتين إسبريسو بطعم مركّز.|Two shots of concentrated espresso.
شوت إسبريسو وفوقه لمسة رغوة حليب.|An espresso shot with a touch of milk foam.
إسبريسو وكمية وافية من الحليب المبخّر.|Espresso with plenty of steamed milk.
دبل إسبريسو مع حليب ناعم، على الطريقة الأسترالية.|Double espresso with silky milk, Australian style.
إسبريسو وماء ساخن.|Espresso and hot water.
قهوة خفيفة وناعمة.|Light, smooth coffee.
ماء ساخن بينزل على مهل فوق القهوة المطحونة.|Hot water poured slowly over ground coffee.
إسبريسو وحليب بكميات متقاربة، على الطريقة الإسبانية.|Espresso and milk in near-equal parts, Spanish style.
قهوة بحليب مضاعف وسكر مضاعف، على الطريقة الكندية.|Double milk and double sugar, Canadian style.
قهوة سودا وفوقها شوت إسبريسو.|Black coffee topped with an espresso shot.
لاتيه ساخن بنكهة اليقطين والبهارات.|Hot latte with pumpkin and spices.
مشروب شاي دافي ومنعش.|A warm, refreshing tea drink.
مشروب ساخن كريمي بالفستق ولمسة ورد.|A creamy hot pistachio drink with a hint of rose.
إسبريسو وشوكولاتة ساخنة وحليب مبخّر.|Espresso, hot chocolate and steamed milk.
إسبريسو وشوكولاتة بيضا وحليب.|Espresso, white chocolate and milk.
المشروب الشتوي التقليدي.|The traditional winter drink.
إسبريسو وحليب مبخّر وكراميل.|Espresso, steamed milk and caramel.
إسبريسو وحليب مبخّر وفانيلا.|Espresso, steamed milk and vanilla.
إسبريسو وحليب مبخّر وبندق.|Espresso, steamed milk and hazelnut.
طبقات حليب مبخّر وإسبريسو وكراميل.|Layers of steamed milk, espresso and caramel.
إسبريسو وحليب محلّى، غني وكريمي.|Espresso and sweetened milk, rich and creamy.
إسبريسو وحليب مبخّر وفستق.|Espresso, steamed milk and pistachio.
إسبريسو وحليب مبخّر وجوز هند.|Espresso, steamed milk and coconut.
إسبريسو وحليب مبخّر وتوفي بالمكسرات.|Espresso, steamed milk and nutty toffee.
شوكولاتة ساخنة بطعم لفائف القرفة.|Hot chocolate with cinnamon roll flavour.
شوكولاتة ساخنة بنكهة زبدة الفول السوداني.|Hot chocolate with peanut butter flavour.
شوكولاتة ساخنة بالطعم الكلاسيكي.|Classic hot chocolate.
شوكولاتة بيضا ذايبة وحليب ساخن.|Melted white chocolate and hot milk.
قهوة فرنسية بكراميل حلو وجوز هند.|French coffee with sweet caramel and coconut.
بن ناعم مغلي على أصوله.|Finely ground and properly boiled.
طعم غني وقوام ممتلئ.|Rich taste, full body.
بن مطحون ناعم مع هيل.|Finely ground with cardamom.
قهوة تقليدية بريحة مميزة.|Traditional coffee with a distinct aroma.
من تراث قهوة الخليج.|From the Gulf coffee tradition.
كاسة أعشاب ساخنة.|A hot cup of herbs.
زنجبيل متبّل مع انتعاش البرتقال.|Spiced ginger with fresh orange.
شاي كرك بالحليب والبهارات.|Karak tea with milk and spices.
شاي أسود مع خلطة بهارات وحليب.|Black tea with spices and milk.
من بودرة الشاي الأخضر الياباني.|Made from Japanese green tea powder.
شاي أسود قوي وعطري.|Strong, aromatic black tea.
من أوراق شاي أخضر عضوية.|From organic green tea leaves.
أوراق نعنع منعشة.|Refreshing mint leaves.
شاي أسود بنكهة البرغموت.|Black tea with bergamot.
أزهار بابونج مجففة.|Dried chamomile flowers.
مشروب تقليدي بالهيل والزعفران.|A traditional drink with cardamom and saffron.
ليمون طازة وشرائح زنجبيل وعسل.|Fresh lemon, ginger slices and honey.
كاسة 16 أونصة.|16 oz cup.
إسبريسو وماء بارد وثلج.|Espresso, cold water and ice.
قهوة منقوعة على مهل، ناعمة وحموضتها خفيفة.|Slow-steeped, smooth and low in acidity.
كولد برو بقوام رغوي وكريمي.|Cold brew with a foamy, creamy body.
إسبريسو وحليب بارد وثلج.|Espresso, cold milk and ice.
إسبريسو وحليب وشوكولاتة على ثلج.|Espresso, milk and chocolate over ice.
إسبريسو وحليب وشوكولاتة بيضا على ثلج.|Espresso, milk and white chocolate over ice.
حليب بارد وإسبريسو وفانيلا، وفوقهم كراميل.|Cold milk, espresso and vanilla, topped with caramel.
إسبريسو وحليب جوز هند بارد.|Espresso and cold coconut milk.
إسبريسو وحليب ولمسة حليب مكثف محلّى.|Espresso, milk and a touch of condensed milk.
إسبريسو وحليب بنكهة الفستق.|Espresso and pistachio milk.
ماتشا وحليب وثلج.|Matcha, milk and ice.
إسبريسو بحليب مضاعف وسكر مضاعف.|Espresso with double milk and double sugar.
إسبريسو مرجوج مع الثلج.|Espresso shaken with ice.
قهوة لاتيه مع سكوب بروتين فانيلا.|Latte with a scoop of vanilla protein.
شوكولاتة وكراميل ولمسة ملح، مع سكوب بروتين.|Chocolate, caramel and a touch of salt, with a scoop of protein.
شوكولاتة وقهوة.|Chocolate and coffee.
شوكولاتة بيضا وقهوة.|White chocolate and coffee.
كراميل ناعم ومنعش.|Smooth, refreshing caramel.
طعم جريء ومنشّط.|Bold and energising.
فانيلا ناعمة وكريمية.|Smooth, creamy vanilla.
شوكولاتة غنية وباردة.|Rich, cold chocolate.
فتات كوكيز وكريما حلوة.|Cookie crumbs and sweet cream.
فستق ناعم ومنعش.|Smooth, refreshing pistachio.
ماء معدني فوّار، 250 مل.|Sparkling mineral water, 250 ml.
شرائح تيركي وجبنة شيدر.|Sliced turkey and cheddar.
صدر دجاج وشرائح تيركي وشيدر.|Chicken breast, sliced turkey and cheddar.
حلوم مشوي بطعم غني.|Rich grilled halloumi.
دجاج مشوي وخس آيسبرغ.|Grilled chicken and iceberg lettuce.
صدر دجاج وذرة وفطر طازة.|Chicken breast, corn and fresh mushrooms.
فيتا وأفوكادو وجرجير وتوت مجفف.|Feta, avocado, rocket and dried berries.
شوفان وبذور شيا وعسل وقرفة.|Oats, chia seeds, honey and cinnamon.
صدر دجاج وذرة وبندورة كرزية وملفوف أحمر.|Chicken breast, corn, cherry tomatoes and red cabbage.
باستا ودجاج وخس وفليفلة ملوّنة.|Pasta, chicken, lettuce and mixed peppers.
تيركي وخس وجبنة ومايونيز.|Turkey, lettuce, cheese and mayonnaise.
قوام كريمي وطعم متوازن.|Creamy and well balanced.
كيكة بسكويت بطعم شوكولاتة غني.|Biscuit cake with rich chocolate.
كيكة طرية وحلاوتها متوازنة.|A soft cake with balanced sweetness.
تارت غني بقرمشة خفيفة.|A rich tart with a light crunch.
تشيز كيك كريمي بزبدة الفول السوداني.|Creamy peanut butter cheesecake.
كيكة تمر طرية ولمسة قرفة.|Soft date cake with a hint of cinnamon.
طبقات بسكويت وماسكربوني بالفانيلا وتوت أزرق.|Layers of biscuit, vanilla mascarpone and blueberries.
شوكولاتة أو فانيلا.|Chocolate or vanilla.
براوني طري بنكهة البندق.|Soft brownie with hazelnut.
مافن طري بطعم فواكه خفيف.|Soft muffin with a light fruit taste.
شوكولاتة غنية بكل لقمة.|Rich chocolate in every bite.
7 حبات.|7 pieces.
علبتين بعرض واحد.|Two packs in one offer.
بتشتري 6 كيلو والسابع هدية.|Buy 6 kg, get the seventh free.
تحميصة غامقة.|Dark roast.
بتنطحن على الطلب.|Ground to order.
بهيل غواتيمالي.|With Guatemalan cardamom.
بهارات بترفع طعم القهوة.|Spices that lift the coffee.
قهوة مطحونة بكيس فلتر جاهز للتقطير.|Ground coffee in a ready-to-drip filter bag.
تحميصة وسط.|Medium roast.
قهوة مختصة موسمية.|Seasonal specialty coffee.
بن مختص بقوام كريمي.|Specialty coffee with a creamy body.
إسبريسو قوي ومركّز.|Strong, concentrated espresso.
طعم الإسبريسو بدون كافيين.|Espresso taste without the caffeine.
من بن برازيلي.|From Brazilian beans.
من بن كولومبي.|From Colombian beans.
بحموضة واضحة.|With bright acidity.
طعم متوازن.|Balanced taste.
بن محمّص بنكهة دافية ومتبّلة.|Roasted with a warm, spiced note.
نكهة موسمية.|Seasonal flavour.
قوام كريمي ونكهة بندق.|Creamy, with hazelnut.
كراميل دافي وحلاوة خفيفة.|Warm caramel, lightly sweet.
كيلو، تحميصة غامقة.|1 kg, dark roast.
كيلو، من مرتفعات كولومبيا.|1 kg, from the Colombian highlands.
سلالة كاتورا.|Caturra variety.
كاستيو وكاتورا وكولومبيا.|Castillo, Caturra and Colombia varieties.
من سيدامو.|From Sidamo.
250 غرام، من لا ناسيينتي.|250 g, from La Naciente.
250 غرام، من سيرادو.|250 g, from Cerrado.
250 غرام، من ويلا.|250 g, from Huila.
قهوة وسكر ومبيّض.|Coffee, sugar and creamer.
قهوة ومبيّض.|Coffee and creamer.
ظرف 25 غرام.|25 g sachet.
قوام ناعم وكريمي.|Smooth and creamy.
هيل غواتيمالي جامبو.|Jumbo Guatemalan cardamom.
زعفران إيراني.|Iranian saffron.
100 كيس، بزيت البرغموت.|100 tea bags, with bergamot oil.
100 كيس.|100 tea bags.
20 كيس.|20 tea bags.
ماتشا يابانية.|Japanese matcha.
الماكينة لحالها.|Machine only.
لتر واحد.|1 litre.
مايونيز وخس.|Mayonnaise and lettuce.
مايونيز وخس وبندورة كرزية.|Mayonnaise, lettuce and cherry tomatoes.
بندورة كرزية وجرجير.|Cherry tomatoes and rocket.
بندورة كرزية وجرجير وبيستو.|Cherry tomatoes, rocket and pesto.
كيلو.|1 kg.
دراجيه مشكّل.|Assorted dragée.
لوح.|One bar.
مكعبات شوكولاتة.|Chocolate cubes.
بلجيكية.|Belgian.
عرض ظاهر بالتطبيق.|Offer shown in the app.
غطاء أكريليك وشجرة.|Acrylic lid with a decorative tree.
شرائح لحم مع بطاطا وخضار.|Sliced beef with potatoes and vegetables.
شيدر وخس وبندورة ومخلل.|Cheddar, lettuce, tomato and pickles.
خضار وبطاطا ولبنة كريمية.|Vegetables, potatoes and creamy labneh.
صدر دجاج مشوي مع بطاطا وخضار.|Grilled chicken breast with potatoes and vegetables.
صوص تكا وخس وبروكلي.|Tikka sauce, lettuce and broccoli.
خس وملفوف وجزر.|Lettuce, cabbage and carrot.
خضار وصوص صويا وسيراتشا.|Vegetables, soy sauce and sriracha.
دجاج مشوي وتمر وتفاح وفراولة.|Grilled chicken, dates, apple and strawberry.
دجاج وأفوكادو وذرة وتفاح.|Chicken, avocado, corn and apple.
خس آيسبرغ ودجاج وبارميزان.|Iceberg lettuce, chicken and parmesan.
كراب ومانجو وأناناس وخس.|Crab, mango, pineapple and lettuce.
دجاج وذرة وملفوف أحمر.|Chicken, corn and red cabbage.
دجاج وشيدر وذرة وزيتون.|Chicken, cheddar, corn and olives.
دجاج وأفوكادو وجبنة كريمية.|Chicken, avocado and cream cheese.
بيض وأفوكادو وجبنة كريمية.|Egg, avocado and cream cheese.
دجاج وتيركي وشيدر ولبنة.|Chicken, turkey, cheddar and labneh.
حلوم وجرجير وبندورة وبيستو.|Halloumi, rocket, tomato and pesto.
شيدر وخس ولبنة بالليمون.|Cheddar, lettuce and lemon labneh.
ستيك وشيدر وخضار وفطر.|Steak, cheddar, vegetables and mushrooms.
شوفان وشيا وعسل ولبن يوناني وفراولة.|Oats, chia, honey, Greek yoghurt and strawberry.
بيكرز فيليج|Bakers Village
كوريدور عبدون|Abdoun Corridor
دابوق|Dabouq
جاموس بلازا|Jamous Plaza
الدوار السابع|7th Circle
مادبا، كينغز|Madaba, Kings
فايف بي مول|5B Mall
العبدلي|Abdali
عبدون 2|Abdoun 2
عبدون|Abdoun
شارع عبدالله غوشة|Abdullah Ghosheh St
طريق المطار، الكرامة|Airport Road, Karameh
العقبة، موفنبيك|Aqaba, Mövenpick
دوار الداخلية|Interior Circle
القسطل|Al Qastal
الياسمين 2|Al Yasmeen 2
الياسمين|Al Yasmeen
الزرقاء، شارع الكرامة|Zarqa, Karameh St
الزرقاء|Zarqa
الكرسي|Al Kursi
البيادر|Al Bayader
الكرك|Karak
المفرق|Mafraq
محطة السلام|Al Salam Station
العقبة، جوبترول|Aqaba, JoPetrol
بدر الجديدة|Badr Al Jadidah
ضاحية الأمير راشد|Dahiyat Al Amir Rashid
دير غبار|Deir Ghbar
عين الباشا|Ain Al Basha
الفحيص|Fuheis
الجاردنز|Gardens
هاي واي جو|Highway Jo
قرية الحجرة|Al Hajra Village
وزارة الأشغال العامة|Ministry of Public Works
جبل عمّان، فيترو 2|Jabal Amman, Vitro 2
جبل عمّان|Jabal Amman
شارع الأردن|Jordan St
الجبيهة|Jubeiha
خلدا|Khalda
خلدا، المعارف|Khalda, Al Maaref
مادبا، وسط المدينة|Madaba, Downtown
المدينة المنورة، جوبترول|Al Madinah Al Munawarah, JoPetrol
دابوق، روف|Dabouq, Roof
دابوق، خشوقة|Dabouq, Khashouqa
شفا بدران|Shafa Badran
الشميساني، المستشفى التخصصي|Shmeisani, Specialty Hospital
الشميساني، المجمع الحسيني الطبي|Shmeisani, Husseini Medical Complex
طبربور، دوار المشاغل|Tabarbour, Mashaghel Circle
طبربور 1|Tabarbour 1
أم أذينة|Um Uthaina
أم أذينة 2، شارع الأمير شاكر|Um Uthaina 2, Prince Shaker St
فيترو 1|Vitro 1
فيترو|Vitro
شارع المدينة المنورة|Al Madinah Al Munawarah St
أبو نصير|Abu Nseir
العقبة، مجمع الكساسبة|Aqaba, Kasasbeh Complex
العقبة|Aqaba
السلط|Salt
المدينة الرياضية|Sports City
اليادودة|Yadoudeh
اليادودة 2|Yadoudeh 2
شارع الإذاعة والتلفزيون|Radio & Television St
الإذاعة والتلفزيون|Radio & Television
إربد|Irbid
مرج الحمام|Marj Al Hamam
صويلح، الراية مول|Sweileh, Al Raya Mall
طبربور، شارع الشهيد|Tabarbour, Al Shaheed St
مركا|Marka
طريق المطار، ذا سيجنتشر|Airport Road, The Signature
طريق المطار، الحجرة|Airport Road, Al Hajra
إربد 2|Irbid 2
إربد، جوبترول الحصن|Irbid, JoPetrol Al Husn
ضاحية الرشيد|Dahiyat Al Rashid
الجبيهة، شارع ياجوز|Jubeiha, Yajouz St
شارع الاستقلال|Istiklal St
خلدا، العساف|Khalda, Al Assaf
خلدا العساف|Khalda, Al Assaf
بزنس بارك|Business Park
العبدلي مول|Abdali Mall
عبدالله غوشة|Abdullah Ghosheh
أورلاند بارك، شيكاغو|Orland Park, Chicago
تسيم شا تسوي، هونغ كونغ|Tsim Sha Tsui, Hong Kong
هونغ كونغ|Hong Kong
شيكاغو|Chicago
بغداد|Baghdad
فندق بابل روتانا|Babylon Rotana Hotel
بالمز أوف بغداد|Palms of Baghdad
بن معروف، الصفحة الرئيسية|Marouf Coffee, home
القائمة الرئيسية|Main menu
مشروباتنا|Our Drinks
المنيو|Menu
الكافيه|The Café
حكايتنا|Our Story
فروعنا|Branches
اطلب|Order
قهوتك طعمها|Your coffee tastes
معروف|Marouf
كوفي هاوس أردني. قهوة مختصة، ومخبوزات طازة، وقعدة بتشبهك، من عمّان للرياض وهونغ كونغ وشيكاغو.|A Jordanian coffee house. Specialty coffee, fresh bakes and a place that feels like you, from Amman to Riyadh, Hong Kong and Chicago.
شوف المشروبات|See the drinks
أقرب فرع إلك|Nearest branch
الحبة|Bean
كل كاسة|Every cup
بتبدأ بحبة|starts with a bean
من إثيوبيا والبرازيل وكولومبيا واليمن. بنختارها خضرا، وبنحمّصها على مهل.|From Ethiopia, Brazil, Colombia and Yemen. Chosen green, roasted slowly.
الطحنة|Grind
لحظة|The moment
الطحن|of the grind
الريحة أول إشي بيوصلك لما تفتح باب الفرع.|The aroma is the first thing to greet you at the door.
الشوت|Shot
إسبريسو،|Espresso,
وبعده الحليب|then the milk
شوت مركّز بأسفل الكاسة، وحليب مبخّر فوقه على مهل.|A concentrated shot at the bottom, steamed milk poured slowly on top.
تفضّل،|Here you go,
كاستك جاهزة|your cup is ready
هلأ اختار شو نفسك تشرب.|Now choose what you feel like drinking.
يلا نختار|Let's choose
مشروباتنا وحلوياتنا|Our drinks and sweets
اختر صنف|Choose an item
سبانش لاتيه|Spanish Latte
آيس لاتيه الفستق|Iced Pistachio Latte
كابتشينو|Cappuccino
لاتيه الفستق|Pistachio Latte
شوكولاتة دبي|Dubai Chocolate
سبانش|Spanish
مثلّجة|Iced
فستق|Pistachio
دبي|Dubai
إسبريسو وحليب محلّى، وفوقهم رسمة الباريستا. حلوة بدون ما تغطي على القهوة.|Espresso and sweetened milk, finished with latte art. Sweet, without hiding the coffee.
فستق بالقاع، وحليب بارد، وإسبريسو نازل من فوق.|Pistachio at the bottom, cold milk, and espresso poured from the top.
شوت مركّز ورغوة كثيفة. كاسة الصبح اللي ما بتخيّب.|A concentrated shot and thick foam. The morning cup that never lets you down.
أخضر وناعم وريحته بتسبقه للطاولة.|Green, smooth, and its aroma reaches the table first.
ورقي من برا، وطري من جوا، من مخبز معروف.|Flaky outside, soft inside, from Marouf Bakery.
لوح شوكولاتة بتغليف أخضر وذهبي، من معروف شوكولاتة.|A chocolate bar in green and gold, by Marouf Chocolate.
السعر والفروع|Price & branches
شو نفسك هلأ؟|What do you feel like now?
صباح الخير، شو نفسك؟|Good morning, what do you feel like?
مسا الخير، شو نفسك؟|Good evening, what do you feel like?
شو نفسك؟|For You
شو نفسك|What do you feel like
حدد أكثر|Narrow it down
اختار مزاجك، وبنقترح عليك من المنيو.|Pick your mood and we'll suggest something from the menu.
اقترح غيرهم|Suggest others
إشي دافي|Warm
إشي بارد|Cold
إشي حلو|Sweet
لقمة خفيفة|Light bite
قهوة قوية|Strong coffee
قهوة بحليب ونكهة|Milky & flavoured
بدون قهوة|No coffee
مع قهوة|With coffee
منعش وفوّار|Fresh & fizzy
كيك وحلويات|Cakes & sweets
ساندويش|Sandwich
سلطة|Salad
من الفرن|From the oven
اختار القسم اللي بدك ياه، وبتطلع لك أصنافه وصورها وأسعارها.|Pick a section to see its items, photos and prices.
أقسام المنيو|Menu sections
كل الأقسام|All sections
دوّر على صنف|Search the menu
مثلًا: لاتيه، فستق، بيتزا|Try: latte, pistachio, pizza
أقسام معروف|Marouf sections
أنواع الأصناف|Item types
كمان أصناف|Show more
نتائج البحث|Search results
ما لقينا هالصنف|We couldn't find that item
جرّب كلمة أقصر، مثل: لاتيه أو فستق.|Try a shorter word, such as latte or pistachio.
الأسعار بالدينار من تطبيق معروف بتاريخ 29 كانون الأول 2026، وبعض المشروبات بتزيد مع الحجم الأكبر. الفروع حسب نوع الفرع، والمتوفر ممكن يختلف من يوم ليوم.|Prices are in Jordanian dinars, from the Marouf app on 29 December 2026; some drinks cost more in larger sizes. Branches are listed by type, and availability may vary from day to day.
فيلم كبسولات بن معروف|Marouf capsules film
إيقاف الفيديو|Pause video
تشغيل الفيديو|Play video
طعم الكافيه، ببيتك|The café taste, at home
12 نكهة كبسولات: كلاسيك، ريستريتو، لونغو، كراميل، فانيلا، بندق، برازيلي، كولومبي، إثيوبي، تركي، موسمي، وبدون كافيين.|12 capsule flavours: Classic, Ristretto, Lungo, Caramel, Vanilla, Hazelnut, Brazilian, Colombian, Ethiopian, Turkish, Seasonal and Decaf.
قعدة معروف|A seat at Marouf
باريستا خلف كاونتر معروف وأمامه كيك ومعجنات|Barista behind a Marouf counter with cakes and pastries
كاونتر بيفتح النفس|A tempting counter
كيك ومعجنات وسلطات وسندويشات، من مطبخنا الخاص.|Cakes, pastries, salads and sandwiches from our own kitchen.
معروف كافيه ليلًا، طابقين مع تراس وخدمة سيارات|Marouf Café at night, two floors with a terrace and drive-thru
تراس ودرايف ثرو|Terrace & drive-thru
انزل اقعد، أو خذ قهوتك من شباك السيارة بالفروع اللي فيها الخدمة.|Take a seat, or collect your coffee from the car at branches with the service.
واجهة فرع بن معروف وعليها الشعار الخطي|Marouf Coffee storefront with its calligraphy emblem
الكرة الذهبية|The golden emblem
وين ما شفتها، بتعرف إنك وصلت.|Wherever you see it, you know you've arrived.
ستة أسماء، بيت واحد|Six names, one house
اضغط على أي علامة وشوف شو عندها.|Tap any brand to see what it offers.
علامات معروف|Marouf brands
أقسام العلامة|Brand sections
السابق|Previous
التالي|Next
بن معروف|Marouf Coffee
بن طازة، وكبسولات، وشاي، وكل إشي لقهوة البيت.|Fresh coffee, capsules, tea and everything for coffee at home.
معروف كافيه|Marouf Café
مشروبات ساخنة وباردة، وساندويشات وسلطات وحلويات.|Hot and cold drinks, sandwiches, salads and sweets.
معروف بيكري|Marouf Bakery
خبز ساوردو وبيتزا ومناقيش ومعجنات من الفرن.|Sourdough, pizza, manaqish and pastries from the oven.
معروف سبيشالتي|Marouf Specialty
قهوة أرابيكا مختصة، كل نوع من بلد ومزرعة.|Specialty arabica, each from its own country and farm.
معروف شوكولاتة|Marouf Chocolate
ألواح وشوكولاتة بلجيكية وراحة وعلب هدايا.|Bars, Belgian chocolate, Turkish delight and gift boxes.
أكاديمية معروف|Marouf Academy
الأكاديمية|Academy
تدريب فريق معروف، وورشات للصغار.|Training for the Marouf team, and workshops for children.
أولى جلسات التدريب|The first training sessions
البداية مع فريق معروف.|Where it began with the Marouf team.
جوّا قاعة التدريب|Inside the training room
تعلّم بالتجربة والتركيز والممارسة.|Learning through experience, focus and practice.
تدريب الفريق على المشروبات|Drinks training
كل خطوة بتنعمل وبتتجرّب قدام الفريق.|Every step made and tasted in front of the team.
ورشة كوكيز للصغار|Cookie workshop for children
أساسيات صناعة الكوكيز، خطوة بخطوة.|The basics of cookie making, step by step.
شوف الفرع على الخريطة|See the branch on the map
وورا هالكاسة حكاية بلّشت سنة 1978.|There's a story behind this cup. It began in 1978.
احكيلي الحكاية|Tell me the story
تخطّى الحكاية|Skip the story
حكاية معروف|The Marouf story
سنوات الحكاية|Years of the story
الشيخ محمود فتح محل صغير|Sheikh Mahmoud opened a small shop
بقلب عمّان، على الأمانة وثقة الناس.|In the heart of Amman, built on integrity and people's trust.
وابنه جنبه|And his son
إسماعيل كبر بنفس المحل|Ismail grew up in that shop
وتعلّم من أبوه الشغل، وكيف يتعامل مع الناس.|Learning the trade, and how to treat people, at his father's side.
وإسماعيل تعلّق بالبن|Ismail fell for coffee
صار يدرس أنواعه، ويجرّب التحميص والتحضير.|He studied the varieties and experimented with roasting and brewing.
من إيد لإيد|Hand to hand
الأب بدا، والابن كمّل|The father began, the son carried on
نصيحة الأب: ابنِ شغلك على الأمانة، وأتقن اللي بتقدمه، لأنه الثقة هي الإرث اللي بيضل.|A father's advice: work with integrity, perfect what you offer. Trust is the legacy that lasts.
وصار للحكاية اسم: بن معروف|The story got a name: Marouf Coffee
تأسست الشركة، ومعها مصنعها.|The company was founded, along with its own factory.
أول فرع، على طريق المطار|The first branch, on Airport Road
من هون بلّشت الفروع.|This is where the branches began.
والقصة صارت كوفي هاوس|Then came the coffee house
أول معروف كافيه، ومعه القعدة.|The first Marouf Café, and a place to sit together.
وفتحنا مطبخنا|We opened our own kitchen
معجنات وسلطات وسندويشات، من مطبخنا الخاص.|Pastries, salads and sandwiches, made in-house.
وأكاديمية للباريستا|And a barista academy
لأنه ورا كل كاسة إيد بتعرف شغلها.|Because behind every cup is a hand that knows its craft.
وطلعنا برا الأردن|We went beyond Jordan
هونغ كونغ والعراق وأمريكا.|Hong Kong, Iraq and the USA.
وقهوة مختصة|And specialty coffee
أول كافيه لمعروف للقهوة المختصة.|The first Marouf café for specialty coffee.
واليوم|Today
اليوم|Today
بلّشها الأب، وكمّلها الابن|Begun by a father, carried on by his son
أقرب فرع إلك|Nearest branch
شوف المنيو|See the menu
من محل صغير بوسط عمّان|From a small shop in downtown Amman
فتحه الشيخ محمود أبو عودة سنة 1978، وكبر فيه ابنه إسماعيل. اضغط على أي سنة وشوف شو صار.|Opened by Sheikh Mahmoud Abu Odeh in 1978, where his son Ismail grew up. Tap any year to see what happened.
محل صغير بوسط عمّان، واسم بيكبر بالسمعة.|A small downtown shop, and a name that grew by reputation.
تأسيس الشركة والمصنع.|The company and the factory are founded.
أول فرع، على طريق المطار.|The first branch, on Airport Road.
أول معروف كافيه، والقصة صارت كوفي هاوس.|The first Marouf Café, and the story becomes a coffee house.
مطبخ خاص للمعجنات والسلطات والسندويشات.|Our own kitchen for pastries, salads and sandwiches.
أكاديمية معروف لتدريب الباريستا.|Marouf Academy for barista training.
وصلنا هونغ كونغ والعراق وأمريكا.|We reach Hong Kong, Iraq and the USA.
أول كافيه للقهوة المختصة.|The first specialty coffee café.
أول محل بوسط عمّان|First shop in downtown Amman
فرع بالأردن|Branches in Jordan
صنف بالمنيو|Items on the menu
بلاد: الأردن والعراق وأمريكا وهونغ كونغ|Places: Jordan, Iraq, the USA and Hong Kong
جائزة الملك عبدالله الثاني للتميّز|King Abdullah II Award for Excellence
أرفع تكريم للتميّز بالأردن، وبن معروف من الشركات اللي أخذته.|Jordan's highest honour for excellence, and Marouf is among the companies that have received it.
صورة جماعية من حفل توزيع جوائز الملك عبدالله الثاني للتميّز|Group photo from the King Abdullah II Award for Excellence ceremony
القعدة بالطابق الثاني والتراس هي الأحب على قلوبهم، ومعها ترحيب الموظفين وخدمة السيارات.|The second-floor seating and the terrace are the favourites, along with the friendly staff and drive-thru.
مكان مريح للقراءة والشغل. أكثر إشي بينمدح: الحلويات ولاتيه الفستق.|A comfortable place to read and work. Most praised: the desserts and the pistachio latte.
الطلاب بيحبوه للدراسة، والكل بيحكي عن لطف الفريق وكثرة المعجنات.|Students love it for studying, and everyone mentions the kind team and the choice of pastries.
زبائن بيشكروا الشباب على حسن الاستقبال والتعامل.|Customers thank the team for their warm welcome and service.
ناس معتبرينه مكانهم الأول للقهوة، وبيرجعوا عليه.|For many it is their first choice for coffee, and they keep coming back.
رجوع|Back
75 فرع، استكشف الأقرب إلك|75 branches. Explore the one nearest you
أقرب فرع إلي|Find my nearest branch
أو دوّر على منطقتك|Or search your area
مثلًا: خلدا، عبدون، إربد|Try: Khalda, Abdoun, Irbid
نوع الفرع|Branch type
ما في فرع بهالاسم. جرّب اسم منطقة ثانية.|No branch by that name. Try another area.
تكبير|Zoom in
تصغير|Zoom out
عمّان|Amman
كل الأردن|All Jordan
الشوارع: ©|Streets: ©
إغلاق|Close
افتح الاتجاهات|Get directions
وبرا الأردن والسعودية|Beyond Jordan and Saudi Arabia
ومعروف كمان بالسعودية|Marouf is in Saudi Arabia too
4 فروع بالرياض.|4 branches in Riyadh.
شوف فروع الرياض|See the Riyadh branches
فروع الرياض|Riyadh branches
فروعنا بالسعودية|Our branches in Saudi Arabia
الرياض|Riyadh
العارض|Al Arid
السليمانية|As Sulimaniyah
الدرعية|Diriyah
إشبيليا|Ishbiliyah
طريق الملك عبدالعزيز|King Abdulaziz Rd
شارع الأمير ممدوح بن عبدالعزيز|Prince Mamduh Bin Abdulaziz St
طريق الملك خالد|King Khalid Rd
طريق الملك عبدالله|King Abdullah Rd
ووصلنا الرياض|Then we reached Riyadh
أول فرع بالسعودية بنيسان، وهلأ صاروا أربعة.|The first Saudi branch came in April. Now there are four.
تطبيق بن معروف على الموبايل|The Marouf Coffee app on a phone
وين بتطلب؟|Where to order
اختار الطريقة الأسهل إلك.|Choose whichever is easiest for you.
طلبات|Talabat
اختار شو بدك تطلب:|Choose what to order:
تطبيق معروف|Marouf app
كل الأصناف والعروض.|All items and offers.
آيفون|iPhone
أندرويد|Android
أو احكي معنا:|Or call us:
تنقل سريع|Quick navigation
الفروع|Branches
من محل صغير بوسط عمّان سنة 1978.|From a small shop in downtown Amman, 1978.
أقسام الموقع|Site sections
الموقع|Site
الزيارة والطلب|Visit and order
زورنا أو اطلب|Visit or order
التواصل|Contact
احكي معنا|Talk to us
إنستغرام|Instagram
فيسبوك|Facebook
شارع المطار، مجمع جاموس بلازا، عمّان|Airport Road, Jamous Plaza, Amman
نموذج تصميم أولي للعرض، وليس الموقع الرسمي.|A design prototype for presentation, not the official website.
اللغة|Language
فروع الكافيه|Café branches
فروع البن|Coffee branches
فروع المخبز|Bakery branches
فرع الشوكولاتة|Chocolate branch
اسأل عن أقرب فرع|Ask for the nearest branch
خصم 40%|40% off
عرض 1+1|1+1 offer
عليه عرض 1+1 بتطبيق معروف.|On a 1+1 offer in the Marouf app.
اطلبه من|Order it from
ابعث هالصنف لصاحبك|Share with a friend
انتسخ الرابط|Link copied
ما قدرنا ننسخ الرابط|Couldn't copy the link
متوفر بفرع الشوكولاتة. اضغط اسم الفرع وشوفه على الخريطة.|Available at the chocolate branch. Tap it to see it on the map.
متوفر بـفروع الكافيه. اضغط اسم الفرع وشوفه على الخريطة.|Available at the café branches. Tap a branch to see it on the map.
متوفر بـفروع البن. اضغط اسم الفرع وشوفه على الخريطة.|Available at the coffee branches. Tap a branch to see it on the map.
متوفر بـفروع المخبز. اضغط اسم الفرع وشوفه على الخريطة.|Available at the bakery branches. Tap a branch to see it on the map.
اتصل واسأل عن أقرب فرع بيقدّم أصناف هيلثي:|Call to ask for the nearest branch serving Healthy items:
وين أقرب فرع إلك؟|Where is your nearest branch?
اسمح للموقع يعرف مكانك، وبنقترح عليك أقرب فرع. مكانك بيضل على جهازك.|Allow location access and we'll suggest your nearest branch. Your location stays on your device.
اسمح بالموقع|Allow location
مش هلأ|Not now
ما قدرنا نحدد مكانك|We couldn't find your location
الإذن مسكّر من المتصفح أو التلفون. افتحه من إعدادات الموقع وجرّب كمان مرة.|Location is blocked by your browser or phone. Turn it on in the site settings and try again.
تأكد إن خدمة الموقع شغّالة بتلفونك وجرّب كمان مرة.|Make sure location is on, then try again.
جرّب كمان مرة|Try again
افتح الخريطة، واختار فرعك، وخذ الاتجاهات.|Open the map, pick your branch and get directions.
شوف الفروع|See the branches
شوف كل الفروع|See all branches
شكلك بعيد عن فروعنا|You seem far from our branches
شوف كل الفروع على الخريطة، ومعها فروعنا برا الأردن.|See every branch on the map, including those outside Jordan.
كل الفروع|All branches
الاتجاهات|Directions
شوف المنيو|See the menu
بندوّر على أقرب فرع...|Finding your nearest branch...
`.trim().split('\n').forEach(l => { const i = l.indexOf('|'); D[l.slice(0,i)] = l.slice(i+1); });
const AR = /[\u0600-\u06ff]/, unit = s => s.replace(' متر',' m').replace(' كم',' km');
const R = [
  [/^(\d+) فرع بالأردن، و(\d+) بالرياض، و(\d+) صنف\.$/, m => `${m[1]} branches in Jordan, ${m[2]} in Riyadh and ${m[3]} items on the menu.`],
  [/^([\d.,]+) (?:غرام)\.$/, m => `${m[1]} g.`], [/^([\d.]+) كيلو\.$/, m => `${m[1]} kg.`], [/^(\d+) مل\.$/, m => `${m[1]} ml.`], [/^(\d+) كبسولات\.$/, m => `${m[1]} capsules.`],
  [/^الأقرب: (.+)، ([\d.]+ (?:كم|متر))$/, m => `Nearest: ${tr(m[1])}, ${unit(m[2])}`], [/^([\d.]+ (?:كم|متر))$/, m => unit(m[1])],
  [/^أقرب فرع(?: إلك)?: (.+)$/, m => `Nearest branch: ${tr(m[1])}`], [/^(.+)، على بعد (.+) تقريبًا\.$/, m => `${tr(m[1])}, about ${unit(m[2])} away.`],
  [/^شوف (فروع .+) \((\d+)\)$/, m => `See the ${tr(m[1]).toLowerCase()} (${m[2]})`], [/^(.+) \((\d+)\)$/, m => `${tr(m[1])} (${m[2]})`],
  [/^شغّل فيديو (.+)$/, m => `Play video: ${tr(m[1])}`], [/^فرع (.+)$/, m => `${tr(m[1])} branch`], [/^(.+) من معروف$/, m => `${tr(m[1])} by Marouf`],
];
const look = s => { if (D[s]) return D[s]; for (const [r,f] of R) { const m = r.exec(s); if (m) return f(m); }
  const bits = s.split(/(?<=\.) /); if (bits.length > 1 && bits.every(b => D[b] || R.some(([r]) => r.test(b)))) return bits.map(look).join(' ');
  const c = s.split('، '); if (c.length > 1) { for (let i = c.length-1; i > 0; i--) { const a = c.slice(0,i).join('، '), b = c.slice(i).join('، '); if (D[a] && D[b]) return `${D[a]}, ${D[b]}`; } } return null; };
const tr = s => { if (!s || !AR.test(s)) return s; const [,a,m,b] = /^(\s*)([\s\S]*?)(\s*)$/.exec(s), r = look(m.replace(/\s+/g,' ')); if (r == null) { MISS.add(m); return s; } return a+r+b; };
window.T = tr;
const ATTR = ['aria-label','placeholder','alt','title'], skip = n => n.closest && n.closest('[data-ar],script,style');
const node = n => { if (n.nodeType === 3) { if (AR.test(n.data) && !skip(n.parentNode)) { const v = tr(n.data); if (v !== n.data) n.data = v; } return; } if (n.nodeType !== 1 || skip(n)) return;
  ATTR.forEach(a => { const v = n.getAttribute(a); if (v && AR.test(v)) { const x = tr(v); if (x !== v) n.setAttribute(a, x); } }); n.childNodes.forEach(node); };
node(document.body);
new MutationObserver(ms => ms.forEach(m => { if (m.type === 'childList') m.addedNodes.forEach(node); else if (m.target.isConnected) node(m.target); })).observe(document.body, { subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:ATTR });
}
document.querySelectorAll('[data-lang]').forEach(b => { b.textContent = EN ? b.dataset.long ? 'العربية' : 'ع' : b.dataset.long ? 'English' : 'EN'; b.lang = EN ? 'ar' : 'en'; b.setAttribute('aria-label', EN ? 'العربية' : 'English'); b.onclick = () => setLang(EN ? 'ar' : 'en'); });
}
