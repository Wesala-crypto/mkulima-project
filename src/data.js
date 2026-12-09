export const CATS=[['Fresh Produce','#82AD72'],['Grains & Cereals','#D8B46A'],['Dairy & Animal Products','#A9C9D4'],['Poultry & Livestock','#C99575'],['Farm Inputs & Supplies','#8DAD91']].map(([n,c])=>({n,c}));

/* DEMO DATA: replace with real listings */
// Builds listings for one category: row(categoryNumber, idPrefix, [[name, emoji, location?], ...])
const row=(cat,pre,list)=>list.map(([name,e,img],i)=>({id:pre+(i+1),name,cat,seller:'Demo Seller',loc:'Demo location',e,img:img?'/assets/'+img:undefined}));

export const DATA=[
{id:'p1',name:'Fresh Tomatoes',cat:0,seller:'Demo Farm A',loc:'Nakuru',e:'🍅',img:'/assets/tomatoes.jpg'},
{id:'p2',name:'Dry Maize',cat:1,seller:'Demo Farm B',loc:'Eldoret',e:'🌽',img:'/assets/maize.jpg'},
{id:'p3',name:'Green Beans',cat:0,seller:'Demo Farm C',loc:'Kiambu',e:'🫛',img:'/assets/green-beans.jpg'},
{id:'p4',name:'Fresh Milk',cat:2,seller:'Demo Farm D',loc:'Nyeri',e:'🥛',img:'/assets/milk.png'},
{id:'p5',name:'Farm Seedlings',cat:4,seller:'Demo Supplier E',loc:'Nairobi',e:'🌱',img:'/assets/farm-seedlings.webp'},
{id:'p6',name:'Free-range Chickens',cat:3,seller:'Demo Farm F',loc:'Demo location',e:'🐔',img:'/assets/free-range-chickens.webp'},

...row(0,'f',[
['Apples','🍎','fresh-apples.webp'],['Bananas','🍌','fresh-bananas.webp'],['Oranges','🍊','fresh_oranges.webp'],['Mangoes','🥭','mango-fruits.webp'],['Pineapples','🍍','fresh-pineapples.webp'],
['Watermelons','🍉','fresh-watermelon-fruits.webp'],['Grapes','🍇','fresh-grapes.webp'],['Strawberries','🍓','fresh-ripe-strawberries.webp'],['Avocados','🥑','fresh-avocado.webp'],['Papayas','🍈','fresh-papayas.webp'],
['Passion fruit','🟣','fresh-purple-passion-fruits.webp'],['Guavas','🍐','fresh-red-guavas.webp'],['Pawpaws','🍈','pawpaw-ripe-fruit.webp'],['Lemons','🍋','fresh-ripe-lemons.webp'],['Limes','🍋','fresh-lime.webp'],
['Coconuts','🥥','fresh-green-coconuts.webp'],['Pears','🍐','fresh-pears.webp'],['Peaches','🍑','fresh-peaches.webp'],['Cherries','🍒','fresh-cherry-fruits.webp'],['Blueberries','🫐','fresh-blueberries.webp'],
['Kiwi fruit','🥝','fresh-kiwi-fruit.webp'],['Pomegranates','🍎','fresh-and-juicy-pomegranates.webp'],['Dates','🌴','Dates.webp'],['Jackfruit','🍈','fresh-jackfruit.webp'],['Lychees','🍒','fresh-lychee.webp'],
['Tamarind','🌰','fresh-tamarind.webp'],['Dragon fruit','🌵','dragon-fruit.webp'],['Plums','🍑','fresh-plums.webp']
]),

...row(1,'g',[
['Wheat','🌾'],['Rice','🍚'],['Sorghum','🌾'],['Finger millet','🌾'],['Pearl millet','🌾'],
['Barley','🌾'],['Oats','🌾'],['Rye','🌾'],['Quinoa','🌾'],['Buckwheat','🌾'],
['Teff','🌾'],['Fonio','🌾'],['Spelt','🌾'],['Amaranth','🌾'],['Bulgur wheat','🌾'],
['Freekeh','🌾'],['Triticale','🌾'],['Wild rice','🍚']
]),

...row(2,'d',[
['Goat milk','🥛'],['Camel milk','🥛'],['Yoghurt','🥣'],['Cheese','🧀'],['Mozzarella','🧀'],
['Cottage cheese','🧀'],['Ricotta','🧀'],['Butter','🧈'],['Ghee','🧈'],['Cream','🥛'],
['Kefir','🥛'],['Paneer','🧀'],['Milk powder','🥛'],['Eggs','🥚'],['Honey','🍯'],
['Beeswax','🕯️'],['Wool','🐑'],['Animal hides','🐄']
]),

...row(3,'l',[
['Broiler chickens','🐔'],['Layer hens','🐔'],['Day-old chicks','🐥'],['Turkeys','🦃'],['Ducks','🦆'],
['Geese','🪿'],['Guinea fowl','🐦'],['Quail','🐦'],['Pigeons','🕊️'],['Ostriches','🐦'],
['Cattle','🐄'],['Dairy cows','🐄'],['Goats','🐐'],['Sheep','🐑'],['Pigs','🐖'],
['Rabbits','🐇'],['Donkeys','🫏'],['Camels','🐪'],['Horses','🐎'],['Bee colonies','🐝']
]),

...row(4,'i',[
['Fertilizer','🧪'],['Organic compost','🍂'],['Animal feed','🥣'],['Maize seed','🌽'],['Bean seed','🫘'],
['Vegetable seeds','🥬'],['Pesticides','🧴'],['Herbicides','🧴'],['Fungicides','🧴'],['Drip irrigation kits','💧'],
['Irrigation pipes','🚰'],['Water pumps','⛲'],['Greenhouse film','🏡'],['Mulch film','🌿'],['Hand tools','🪓'],
['Hoes','⛏️'],['Wheelbarrows','🛒'],['Knapsack sprayers','🧴'],['Tractors','🚜'],['Grain storage bags','🌾'],
['Poultry feeders','🥣'],['Poultry drinkers','💧'],['Beehives','🍯'],['Veterinary medicines','💉'],['Fencing wire','🪢'],
['Harvest crates','📦'],['Seedling trays','🌱']
])
];

export const STEPS=[[['Farmers list','their produce'],'Farmers showcase available agricultural products.'],[['Buyers discover','the market'],'Buyers explore categories and available listings.'],[['Connect','directly'],'Buyers and farmers discuss pricing, quantities and arrangements.'],[['Grow','together'],'A marketplace built around agricultural opportunity and connection.']];
DATA.sort((a,b)=>a.name.localeCompare(b.name));