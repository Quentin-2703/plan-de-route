/* Everyday foods, typical values per 100 g or 100 ml: name | French words for search | kcal | protein | carbs | fat | portions (label:grams) */
(function(){
const F=`Egg|oeuf dur poché|143|12.6|0.7|9.5|1 egg:55,2 eggs:110,3 eggs:165
Scrambled eggs|oeufs brouillés|165|11|1.5|12.5|Portion:130
Omelette|omelette|155|11|0.8|12|2 eggs:120,3 eggs:180
Bread, white|pain blanc baguette tranche|265|9|50|2.5|1 slice:35,2 slices:70,1/4 baguette:65
Bread, wholemeal|pain complet gris tranche|245|10|42|3.5|1 slice:35,2 slices:70
Pistolet (roll)|pistolet petit pain sandwich mou|275|9|54|2.5|1 roll:60
Croissant|croissant|406|8|45|21|1:60
Pain au chocolat|pain au chocolat couque|414|7.5|45|22.5|1:70
Rye crispbread|cracotte cracker wasa|350|10|65|2|2 pieces:22
Oats|avoine flocons porridge|372|13|59|7|Bowl:50,Big bowl:80
Muesli|muesli|365|10|62|7.5|Bowl:50
Granola|granola|450|9|62|17|Bowl:45
Corn flakes|céréales cornflakes|378|7.5|84|0.9|Bowl:35
Pancakes|crêpe pancake|227|6.4|28|10|1:60,3:180
Brussels waffle|gaufre bruxelles|290|7|38|12|1:100
Liège waffle|gaufre liège|430|6|52|21|1:90
Speculoos|spéculoos biscuit|480|6|70|20|2 biscuits:16
Speculoos spread|pâte spéculoos|580|3.5|56|38|1 tbsp:15
Chocolate spread|nutella choco pâte tartiner|539|6.3|57|31|1 tbsp:15
Peanut butter|beurre cacahuète|600|25|13|50|1 tbsp:16
Jam|confiture|250|0.4|60|0.1|1 tbsp:20
Honey|miel|304|0.3|82|0|1 tsp:8,1 tbsp:21
Butter|beurre|740|0.7|0.6|82|1 knob:10
Olive oil|huile olive|884|0|0|100|1 tbsp:13,1 tsp:5
Mayonnaise|mayonnaise mayo|700|1|2|77|1 tbsp:15
Ketchup|ketchup|102|1.2|23|0.1|1 tbsp:17
Vinaigrette|vinaigrette sauce salade|420|0.6|5|44|2 tbsp:30
Milk, semi-skimmed|lait demi-écrémé|46|3.3|4.8|1.6|Glass:200,Splash:30
Oat drink|lait avoine boisson|45|0.8|7|1.5|Glass:200
Greek yoghurt|yaourt grec|97|9|3.9|5|Pot:150
Plain yoghurt|yaourt nature|61|3.5|4.7|3.3|Pot:125
Skyr|skyr|63|11|4|0.2|Pot:150,Bowl:200
Fromage frais 0%|fromage blanc maigre platte kaas|50|8|4|0.1|Bowl:150
Cottage cheese|cottage|98|11|3.4|4.3|Pot:200
Gouda|gouda fromage tranche|356|25|2.2|27|1 slice:25,2 slices:50
Emmental|emmental gruyère râpé|380|28|1|29|Handful:30
Mozzarella|mozzarella|254|18|1.5|20|1/2 ball:62,1 ball:125
Feta|feta|264|14|4|21|Portion:40
Parmesan|parmesan|402|36|3|28|1 tbsp:8,Portion:20
Camembert|camembert brie|300|20|0.5|24|Portion:40
Goat cheese|chèvre fromage|300|19|2|24|Portion:40
Hummus|houmous|280|7.5|13|21|2 tbsp:40
Guacamole|guacamole|155|2|7|14|2 tbsp:50
Chicken breast, cooked|poulet blanc filet|165|31|0|3.6|Portion:130,Big portion:180
Chicken thigh, cooked|poulet cuisse|209|26|0|11|1:110
Turkey ham|jambon dinde|105|20|2|1.8|2 slices:40
Ham|jambon cuit|115|19|1.2|3.8|2 slices:50
Dry-cured ham|jambon cru serrano parme|240|28|0.3|14|3 slices:40
Bacon, cooked|bacon lard|480|35|1.5|37|3 rashers:25
Salami|salami saucisson|400|22|2|34|4 slices:30
Beef mince, cooked|haché boeuf viande hachée|230|26|0|14|Portion:125
Steak|steak boeuf|200|28|0|9.5|1:150,Big:220
Américain (raw beef spread)|américain filet préparé|230|14|3|18|Portion:60
Meatballs in tomato sauce|boulettes sauce tomate boulet|170|11|8|10.5|Plate:300
Pork chop, cooked|porc côte|230|27|0|13|1:140
Sausage, cooked|saucisse|300|16|3|25|1:100
Salmon, cooked|saumon|206|22|0|12|Fillet:130
Smoked salmon|saumon fumé|180|22|0.5|10|2 slices:60
Tuna, canned in water|thon boîte naturel|116|26|0|0.8|Small tin:100
Cod, cooked|cabillaud poisson blanc|100|22|0|1|Fillet:150
Prawns, cooked|crevettes scampi|95|21|0.5|0.8|Portion:100
Fish fingers|fish stick bâtonnet poisson|220|12|20|10|4 pieces:110
Tofu|tofu|130|14|2|8|Portion:120
Falafel|falafel|330|13|32|18|4 pieces:80
Rice, cooked|riz cuit|130|2.7|28|0.3|Portion:180,Big portion:250
Pasta, cooked|pâtes spaghetti cuites|155|5.5|31|0.9|Plate:220,Big plate:300
Couscous, cooked|couscous semoule|112|3.8|23|0.2|Portion:180
Quinoa, cooked|quinoa|120|4.4|21|1.9|Portion:180
Noodles, cooked|nouilles ramen|138|4.5|25|2.1|Portion:200
Potatoes, boiled|pommes de terre vapeur patates|82|1.9|18|0.1|Portion:200
Mashed potatoes|purée|105|2|15|4.2|Portion:220
Fries|frites|300|3.6|38|15|Small cone:180,Big cone:300
Sweet potato, baked|patate douce|90|2|20|0.2|1:180
Lentils, cooked|lentilles|116|9|20|0.4|Portion:180
Chickpeas, cooked|pois chiches|150|8.5|22|2.6|Portion:120
Kidney beans, cooked|haricots rouges|120|8.5|20|0.5|Portion:120
Green salad|salade verte laitue|15|1.4|2.2|0.2|Bowl:80
Tomato|tomate|18|0.9|3.5|0.2|1:120
Cucumber|concombre|14|0.7|2.5|0.1|1/2:150
Carrot|carotte|40|0.8|8.5|0.3|1:90
Broccoli|brocoli|35|2.8|4.5|0.4|Portion:150
Courgette|courgette|20|1.3|2.8|0.4|Portion:150
Pepper|poivron|28|1|5|0.3|1:150
Mushrooms|champignons|25|3|2.5|0.4|Portion:100
Spinach|épinards|23|2.9|1.4|0.4|Portion:150
Green beans|haricots verts|33|2|5|0.3|Portion:150
Onion|oignon|40|1.1|8|0.1|1:90
Sweetcorn|maïs|90|3|17|1.3|Portion:80
Vegetable soup|soupe légumes potage|40|1.2|6|1.2|Bowl:300
Avocado|avocat|160|2|2|15|1/2:75,1:150
Banana|banane|90|1.1|20|0.3|1:120
Apple|pomme|53|0.3|12|0.2|1:150
Pear|poire|57|0.4|13|0.1|1:160
Orange|orange|47|0.9|9.5|0.1|1:150
Clementine|clémentine mandarine|47|0.8|10|0.2|2:140
Grapes|raisin|69|0.7|16|0.2|Handful:100
Strawberries|fraises|33|0.7|6|0.3|Bowl:150
Blueberries|myrtilles|57|0.7|12|0.3|Handful:80
Kiwi|kiwi|61|1.1|12|0.5|1:75
Mango|mangue|60|0.8|14|0.4|1/2:150
Dried dates|dattes|280|2.5|66|0.4|3:25
Almonds|amandes|600|21|9|50|Handful:25
Walnuts|noix|680|15|7|65|Handful:25
Cashews|cajou|570|18|27|44|Handful:25
Peanuts, salted|cacahuètes|600|26|13|50|Handful:30
Dark chocolate|chocolat noir|570|7.5|40|41|2 squares:20
Milk chocolate|chocolat lait|535|7.5|58|30|2 squares:20
Praline (Belgian chocolate)|praline chocolat|520|6|52|32|1:12,3:36
Biscuits|biscuits cookies|480|6|66|21|2:25
Ice cream|glace crème glacée|205|3.5|24|11|1 scoop:60,2 scoops:120
Chocolate mousse|mousse chocolat|300|5|28|18|Pot:90
Cake|gâteau cake|390|5|50|19|Slice:80
Crisps|chips|535|6.5|52|33|Small bag:40
Popcorn|popcorn|480|8|55|24|Small bag:40
Cereal bar|barre céréales|420|6|66|14|1:30
Protein bar|barre protéinée|360|33|32|11|1:55
Whey powder|whey protéine poudre shake|390|78|7|6|1 scoop:30
Margherita pizza|pizza margherita|250|11|32|8.5|1/2 pizza:200,1 pizza:400
Pepperoni pizza|pizza salami pepperoni|280|12|31|12|1/2 pizza:210,1 pizza:420
Burger|hamburger cheeseburger|255|13|24|12|1:210
Dürüm kebab|durum dürüm kebab pita|215|11|19|10.5|1:380
Bicky burger|bicky burger|270|10|25|14|1:200
Croque-monsieur|croque monsieur|280|15|26|13|1:140
Club sandwich, ham and cheese|sandwich jambon fromage|250|12|27|10.5|1:220
Tuna mayo sandwich|sandwich thon mayo|255|11|26|12|1:220
Chicken wrap|wrap poulet|210|12|21|8.5|1:230
Spaghetti bolognese|spaghetti bolo bolognaise|135|7|16|4.5|Plate:400
Carbonara|carbonara pâtes|190|8|20|8.5|Plate:380
Lasagne|lasagne|150|8|13|7|Portion:350
Quiche|quiche lorraine|270|9|18|18|Slice:150
Pad thai|pad thaï|165|8|22|5|Plate:380
Chicken curry with rice|curry poulet riz|145|8.5|17|4.5|Plate:420
Chilli con carne with rice|chili con carne|130|7.5|16|3.8|Plate:420
Fried rice|riz sauté cantonais|165|5.5|25|4.6|Plate:320
Sushi|sushi maki|145|6|26|1.8|6 pieces:180,12 pieces:360
Poke bowl|poke bowl|140|8|18|4|1:450
Vol-au-vent|vol-au-vent|175|10|10|10.5|Portion:300
Stoofvlees (beef stew)|carbonnade flamande stoofvlees|150|15|6|7|Portion:250
Chicon gratin|chicons gratin endive jambon|115|7|5|7.5|Portion:350
Waterzooi|waterzooi|85|7.5|4.5|4|Bowl:400
Caesar salad|salade césar|165|10|7|11|1:320
Coffee, black|café noir|2|0.1|0|0|Cup:150
Cappuccino|cappuccino|40|2.2|3.6|1.8|Cup:180
Latte|latte café lait|46|2.9|4.4|1.8|Cup:250
Tea|thé|1|0|0.2|0|Cup:200
Hot chocolate|chocolat chaud|75|3.3|10.5|2.2|Cup:220
Orange juice|jus orange|45|0.7|10|0.1|Glass:200
Smoothie|smoothie|55|0.6|12.5|0.2|Bottle:250
Cola|coca cola soda|42|0|10.6|0|Can:330,Glass:200
Cola zero|coca zero light|0.3|0|0|0|Can:330
Energy drink|red bull monster|46|0|11|0|Can:250,Big can:500
Beer, lager|bière pils jupiler|43|0.4|3.3|0|25 cl:250,33 cl:330,50 cl:500
Beer, strong|bière trappiste triple blonde|68|0.5|4.5|0|33 cl:330
Beer, alcohol-free|bière sans alcool 0%|22|0.3|4.8|0|33 cl:330
Wine, red|vin rouge|85|0.1|2.6|0|Glass:150
Wine, white|vin blanc|82|0.1|2.6|0|Glass:150
Sparkling wine|cava champagne prosecco|78|0.2|1.6|0|Glass:120
Spirit|whisky vodka gin rhum|230|0|0|0|4 cl:40
Sugar|sucre|400|0|100|0|1 tsp:4,1 lump:6`;
const FOODS=F.split('\n').map(l=>{const[n,fr,k,p,c,f,s]=l.split('|');return{n,fr,k:+k,p:+p,c:+c,f:+f,s:s.split(',').map(x=>{const i=x.lastIndexOf(':');return[x.slice(0,i),+x.slice(i+1)]})}});
/* Ideas: name | meals (b l d s) | tags (q quick, t travels well, p protein) | ingredient:grams | how */
const D=`Overnight oats with banana|b|tq|Oats:60,Skyr:120,Milk, semi-skimmed:120,Banana:100,Honey:8|Stir everything in a jar the night before. In the morning it is ready to grab.
Skyr bowl with berries and granola|bs|qp|Skyr:220,Blueberries:80,Granola:35,Honey:8|Skyr in a bowl, fruit and granola on top. Two minutes.
Eggs on toast with avocado|bl|qp|Egg:110,Bread, wholemeal:70,Avocado:75,Tomato:80|Boil the eggs for 7 minutes, crush the avocado on toast, season well.
Peanut butter banana toast|bs|q|Bread, wholemeal:70,Peanut butter:25,Banana:100|Toast, spread, slice. A good start before sport.
Warm porridge with apple|b|q|Oats:55,Milk, semi-skimmed:220,Apple:120,Walnuts:15|Simmer oats and milk for 5 minutes, add the apple in cubes and the walnuts.
Ham and cheese omelette|bld|qp|Egg:165,Ham:40,Emmental:25,Green salad:60|Beat, pour, fill, fold. Eat it with the salad.
Chicken wrap to go|l|tp|Chicken breast, cooked:130,Bread, white:65,Hummus:30,Green salad:40,Pepper:60|Use a flatbread instead of bread. Spread, fill, roll tight in foil.
Pasta salad with tuna|ld|tp|Pasta, cooked:220,Tuna, canned in water:100,Sweetcorn:60,Tomato:100,Olive oil:10|Cook extra pasta the night before. Mix cold with the rest. Keeps two days.
Rice bowl with salmon|ld|p|Rice, cooked:180,Salmon, cooked:130,Cucumber:100,Avocado:60|Pan-fry the salmon for 4 minutes a side, slice the rest, add soy sauce.
Chicken, rice and broccoli|ld|tp|Chicken breast, cooked:150,Rice, cooked:200,Broccoli:180,Olive oil:10|Cook three portions at once and put two in boxes.
Lentil and feta salad|l|t|Lentils, cooked:200,Feta:50,Tomato:120,Onion:30,Olive oil:10|Lentils from a tin work fine. Mix, season, done.
Falafel bowl|ld|t|Falafel:90,Couscous, cooked:160,Hummus:40,Cucumber:100,Tomato:100|Heat the falafel, soak the couscous, put it all in a bowl.
Club with chicken and avocado|l|tq|Bread, wholemeal:100,Chicken breast, cooked:90,Avocado:50,Tomato:60|Three minutes, fits in a backpack.
Quick fried rice with egg|ld|q|Rice, cooked:220,Egg:110,Carrot:60,Sweetcorn:50,Olive oil:10|Hot pan, vegetables first, then cold rice, eggs last. Soy sauce at the end.
Chilli sin carne|ld|t|Kidney beans, cooked:180,Rice, cooked:160,Tomato:200,Pepper:80,Onion:60,Olive oil:8|Simmer 20 minutes with cumin and paprika. Better the next day.
Steak, potatoes and green beans|d|p|Steak:150,Potatoes, boiled:220,Green beans:150,Butter:8|Start the potatoes, then the beans, the steak last. Let it rest 3 minutes.
Baked cod with courgette|d|p|Cod, cooked:170,Courgette:180,Potatoes, boiled:200,Olive oil:12|All on one tray, 200 °C for 18 minutes, lemon on top.
Chicken and vegetable stir-fry with noodles|d|qp|Chicken breast, cooked:140,Noodles, cooked:200,Pepper:100,Carrot:60,Olive oil:10|Chicken in strips, high heat, 8 minutes in total.
Homemade bolognese|d|t|Pasta, cooked:220,Beef mince, cooked:110,Tomato:180,Onion:40,Parmesan:10|Make a big pot and freeze two portions for busy weeks.
Stuffed sweet potato|d||Sweet potato, baked:250,Chickpeas, cooked:120,Feta:40,Spinach:80|Microwave the sweet potato for 8 minutes, open it, fill it.
Soup, bread and cheese|ld|q|Vegetable soup:400,Bread, wholemeal:70,Gouda:40|The evening when you do not want to cook.
Prawn pasta with garlic|d|qp|Pasta, cooked:220,Prawns, cooked:130,Courgette:120,Olive oil:12|Garlic and prawns 3 minutes, add pasta and a spoon of cooking water.
Apple and almonds|s|tq|Apple:150,Almonds:25|Lives happily in a camera bag.
Cottage cheese and tomato on crispbread|sl|qp|Cottage cheese:120,Rye crispbread:22,Tomato:80|Pepper on top. That is the recipe.
Banana and a protein shake|s|qp|Banana:120,Whey powder:30,Milk, semi-skimmed:250|Shake it, drink it after training.
Skyr and dark chocolate|s|qp|Skyr:150,Dark chocolate:15,Strawberries:80|Grate the chocolate over it. Tastes like dessert.
Hummus and raw vegetables|s|tq|Hummus:60,Carrot:120,Cucumber:100|Cut them on Sunday, eat them until Wednesday.
Nuts, dates and a clementine|s|tq|Cashews:20,Dried dates:25,Clementine:140|For the drive home after a shoot.`;
const by=Object.fromEntries(FOODS.map(f=>[f.n,f]));
const IDEAS=D.split('\n').map(l=>{const[n,m,t,i,how]=l.split('|');const items=[];let rest=i;
  // les noms contiennent des virgules : on coupe après chaque « :nombre »
  for(const x of rest.matchAll(/([^:]+):(\d+)(?:,|$)/g)){const f=by[x[1]];if(!f)throw new Error('unknown food '+x[1]);items.push([f,+x[2]])}
  return{n,m,t,items,how}});
window.PDR_FOOD={FOODS,IDEAS};
})();
