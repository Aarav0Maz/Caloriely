// name|serving|grams|kcal|protein|carbs|fat|fibre|sugar|sodium mg|tags   (typical values, not lab data)
const FOODS = `White rice, cooked|1 cup|158|205|4|45|0.4|0.6|0|2|refined-carb
Brown rice, cooked|1 cup|195|216|5|45|1.8|3.5|0.7|10|high-fiber
Roti / chapati|1 piece|40|120|3.5|20|3|3|0.5|120|gluten,high-fiber
Paratha, plain|1 piece|80|260|5|36|11|4|1|350|gluten,high-fat
Naan|1 piece|90|262|9|45|5|2|3|418|gluten,dairy,refined-carb
Aloo paratha|1 piece|120|300|7|43|11|5|2|450|gluten,high-fat,high-fodmap
Dal, cooked|1 cup|200|200|12|30|4|9|3|450|high-fiber,high-fodmap
Rajma curry|1 cup|220|240|13|36|5|11|4|600|high-fiber,high-fodmap,high-potassium
Chana masala|1 cup|220|280|13|40|8|11|7|650|high-fiber,high-fodmap,spicy
Palak paneer|1 cup|220|320|16|12|24|4|4|700|dairy,high-fat,spicy
Paneer butter masala|1 cup|220|400|15|15|32|3|8|800|dairy,high-fat,spicy
Butter chicken|1 cup|220|390|28|13|26|2|8|850|dairy,high-fat,spicy
Chicken curry|1 cup|220|300|28|9|17|2|4|700|spicy
Chicken biryani|1 plate|300|480|26|56|17|3|4|950|spicy,high-sodium
Veg biryani|1 plate|300|410|9|64|13|5|5|850|spicy,high-sodium
Khichdi|1 bowl|250|260|9|44|5|5|1|450|
Idli|2 pieces|100|135|4|28|0.6|1.5|0.5|250|
Dosa, plain|1 piece|100|170|4|29|4|1|1|300|
Masala dosa|1 piece|200|330|7|50|12|4|3|600|high-fodmap,spicy
Poha|1 plate|180|250|5|44|6|3|3|400|nuts-seeds
Upma|1 bowl|200|250|6|38|8|3|2|500|gluten
Samosa|1 piece|80|250|4|25|15|2|2|350|gluten,fried,spicy,high-fat
Pakora|4 pieces|80|230|6|20|14|3|2|350|fried,spicy,high-fat
Pav bhaji|1 plate|300|450|11|62|18|8|9|1000|gluten,dairy,spicy,high-sodium
Raita|1/2 cup|120|70|4|6|3.5|0.5|5|200|dairy
Lassi, sweet|1 glass|250|220|7|34|6|0|32|110|dairy,added-sugar
Gulab jamun|1 piece|50|150|2|25|5|0.3|20|50|dairy,gluten,fried,added-sugar
Chai with milk and sugar|1 cup|200|90|3|13|3|0|12|40|dairy,caffeine,added-sugar
Black coffee|1 cup|240|2|0.3|0|0|0|0|5|caffeine
Latte|12 oz|360|180|12|18|7|0|17|160|dairy,caffeine
Green tea|1 cup|240|2|0|0|0|0|0|2|caffeine
Milk, whole|1 cup|244|149|8|12|8|0|12|105|dairy
Lactose-free milk|1 cup|244|130|8|12|5|0|12|115|
Yogurt, plain|3/4 cup|170|104|6|8|5.5|0|8|78|dairy
Greek yogurt|3/4 cup|170|100|17|6|0.7|0|6|61|dairy
Paneer|100 g|100|300|19|4|24|0|3|20|dairy,high-fat
Cheddar cheese|1 slice|28|115|7|0.6|9.5|0|0|180|dairy,high-fat
Egg, boiled|1 large|50|78|6|0.6|5.3|0|0.6|62|egg
Fried egg|1 large|46|90|6|0.4|7|0|0.2|95|egg
Omelette|2 eggs|120|190|13|1.5|14|0|1|320|egg
Oatmeal, cooked|1 cup|234|158|6|27|3.2|4|1|115|high-fiber
Cornflakes with milk|1 bowl|200|230|8|38|5|1|14|300|dairy,refined-carb,added-sugar
Granola|1/2 cup|60|280|7|36|13|5|13|60|nuts-seeds,high-fiber,added-sugar
White bread|1 slice|28|75|2.5|14|1|0.8|1.5|135|gluten,refined-carb
Whole wheat bread|1 slice|32|81|4|14|1.1|1.9|1.4|146|gluten,high-fiber
Bagel|1 medium|105|277|11|55|1.4|2.4|6|460|gluten,refined-carb
Croissant|1 medium|57|231|5|26|12|1.5|6|266|gluten,dairy,high-fat
Pancakes|2 medium|76|175|5|22|7|0.8|4|330|gluten,dairy,egg
Peanut butter|2 tbsp|32|190|7|7|16|2|3|140|nuts-seeds,high-fat
Butter|1 tbsp|14|102|0.1|0|11.5|0|0|91|dairy,high-fat
Olive oil|1 tbsp|14|119|0|0|13.5|0|0|0|high-fat
Ghee|1 tbsp|13|117|0|0|13|0|0|0|high-fat
Chicken breast, grilled|1 piece|120|198|37|0|4.3|0|0|90|
Fried chicken|1 piece|140|370|30|12|22|0.5|0|850|gluten,fried,high-fat,high-sodium
Chicken nuggets|6 pieces|96|280|14|16|18|1|0|520|gluten,fried,high-fat
Beef steak|6 oz|170|400|44|0|24|0|0|100|red-meat,high-purine,high-fat
Beef burger|1 burger|220|540|28|41|29|2|8|950|gluten,red-meat,high-fat,high-sodium
Cheeseburger|1 burger|240|600|32|42|34|2|9|1150|gluten,dairy,red-meat,high-fat,high-sodium
Bacon|3 slices|24|130|9|0.4|10|0|0|430|processed-meat,high-fat
Sausage|1 link|75|230|12|2|19|0|1|600|processed-meat,high-fat
Ham|3 slices|84|100|15|2|3.5|0|1|950|processed-meat,high-sodium
Hot dog in bun|1|100|290|11|24|17|1|4|810|gluten,processed-meat,high-sodium
Salmon, cooked|1 fillet|125|258|28|0|15|0|0|75|fish
Tuna, canned|1 can|140|160|36|0|1|0|0|480|fish,high-purine
White fish, baked|1 fillet|125|130|28|0|1.5|0|0|110|fish
Shrimp|10 pieces|85|85|20|0.2|0.3|0|0|300|shellfish,high-purine
Tofu, firm|1/2 cup|126|180|21|3.5|11|2.9|0.8|18|soy
Lentil soup|1 bowl|250|180|11|28|3|8|4|750|high-fiber,high-fodmap,high-sodium
Chicken noodle soup|1 bowl|250|110|8|12|3|1|2|890|gluten,high-sodium
Tomato soup|1 bowl|250|120|3|22|2.5|2|14|750|acidic,high-sodium
Pasta with tomato sauce|1 plate|300|390|13|72|6|6|10|650|gluten,acidic
Mac and cheese|1 cup|200|390|15|45|17|2|7|800|gluten,dairy,high-fat,high-sodium
Lasagna|1 slice|250|400|24|34|18|3|8|850|gluten,dairy,red-meat,acidic,high-sodium
Cheese pizza|1 slice|107|285|12|36|10|2.5|4|640|gluten,dairy,acidic,refined-carb
Pepperoni pizza|1 slice|111|313|13|35|13|2.5|4|760|gluten,dairy,processed-meat,acidic,high-sodium
Instant noodles|1 pack|85|380|8|52|14|2|2|1600|gluten,high-sodium,refined-carb
Fried rice|1 cup|200|330|8|50|11|2|2|850|soy,high-sodium
Chow mein|1 cup|200|340|10|44|14|4|5|950|gluten,soy,high-sodium
Steamed dumplings / momos|6 pieces|150|300|13|38|10|2|3|600|gluten
Sushi roll|8 pieces|200|300|10|52|6|3|7|700|fish,soy
Burrito|1 large|350|750|32|85|30|11|6|1600|gluten,dairy,high-fiber,high-sodium,high-fodmap
Tacos|2|200|420|20|38|21|6|4|700|dairy,spicy
Shawarma wrap|1 wrap|280|560|33|50|25|4|6|1200|gluten,high-sodium,high-fodmap
Falafel|4 pieces|70|230|9|22|12|5|2|350|fried,high-fiber,high-fodmap
Hummus|1/4 cup|60|145|5|12|9|3.5|0.5|290|high-fodmap,nuts-seeds
Caesar salad|1 bowl|200|330|8|14|27|3|3|650|dairy,raw-veg,gluten,high-fat
Garden salad|1 bowl|150|40|2|8|0.3|3|4|30|raw-veg,high-fiber
French fries|medium|117|365|4|48|17|4|0.3|250|fried,high-fat
Poutine|1 plate|350|740|23|80|38|6|3|1500|fried,dairy,high-fat,high-sodium
Baked potato|1 medium|173|161|4|37|0.2|3.8|2|17|high-potassium
Mashed potato|1 cup|210|240|4|35|9|3|3|600|dairy,high-potassium
Sweet potato|1 medium|130|112|2|26|0.1|3.9|5|70|high-fiber,high-potassium
Broccoli, cooked|1 cup|156|55|4|11|0.6|5|2|64|high-fiber
Carrots, cooked|1 cup|156|55|1|13|0.3|4.7|5|90|high-fiber
Spinach, cooked|1 cup|180|41|5|7|0.5|4.3|0.8|126|high-fiber,high-potassium
Corn|1 cup|165|140|5|31|2|3.6|7|20|high-fiber,high-fodmap
Avocado|1/2|100|160|2|9|15|7|0.7|7|high-fiber,high-potassium
Banana|1 medium|118|105|1.3|27|0.4|3.1|14|1|high-potassium
Apple|1 medium|182|95|0.5|25|0.3|4.4|19|2|high-fiber,high-fodmap
Orange|1 medium|131|62|1.2|15|0.2|3.1|12|0|acidic
Mango|1 cup|165|99|1.4|25|0.6|2.6|23|2|high-fodmap
Grapes|1 cup|151|104|1|27|0.2|1.4|23|3|
Strawberries|1 cup|150|48|1|12|0.5|3|7|1|high-fiber
Blueberries|1 cup|148|84|1|21|0.5|3.6|15|1|high-fiber
Watermelon|1 cup|152|46|1|12|0.2|0.6|9|2|high-fodmap
Almonds|1 oz|28|164|6|6|14|3.5|1.2|0|nuts-seeds,high-fat
Peanuts|1 oz|28|166|7|6|14|2.4|1.3|115|nuts-seeds,high-fat
Potato chips|1 bag|28|152|2|15|10|1.4|0.1|150|fried,high-fat
Popcorn|3 cups|24|93|3|19|1.1|3.5|0.2|2|high-fiber
Chocolate bar|1 bar|43|230|3|25|13|1.5|22|35|dairy,added-sugar,caffeine,high-fat
Dark chocolate|3 squares|30|170|2|14|12|3|7|6|added-sugar,caffeine,high-fat
Cookie|1 medium|30|145|1.5|20|7|0.7|11|95|gluten,added-sugar
Donut|1|64|270|4|31|15|1|14|280|gluten,fried,added-sugar,high-fat
Cake with frosting|1 slice|100|370|3|52|17|1|37|280|gluten,dairy,egg,added-sugar,high-fat
Ice cream|1/2 cup|66|137|2.3|16|7|0.5|14|53|dairy,added-sugar
Protein shake|1 scoop with water|300|120|24|3|1.5|0.5|1|130|dairy
Protein bar|1 bar|60|210|20|22|7|6|3|200|dairy,artificial-sweetener,nuts-seeds
Orange juice|1 cup|248|112|1.7|26|0.5|0.5|21|2|acidic
Cola|1 can|355|140|0|39|0|0|39|45|carbonated,added-sugar,caffeine
Diet cola|1 can|355|0|0|0|0|0|0|40|carbonated,artificial-sweetener,caffeine
Energy drink|1 can|250|112|0|28|0|0|27|105|carbonated,caffeine,added-sugar
Beer|1 can|355|153|1.6|13|0|0|0|14|alcohol,carbonated,gluten,high-purine
Wine|1 glass|147|123|0.1|4|0|0|1|7|alcohol,acidic
Bone broth|1 cup|240|45|9|1|0.5|0|0|480|
Congee / rice porridge|1 bowl|250|140|3|30|0.5|0.5|0|250|`
  .split('\n')
  .map(l => {
    const a = l.split('|');
    return {
      name: a[0],
      serv: a[1],
      g: +a[2],
      kcal: +a[3],
      p: +a[4],
      c: +a[5],
      f: +a[6],
      fib: +a[7],
      sug: +a[8],
      sod: +a[9],
      tags: a[10] ? a[10].split(',') : [],
    };
  });
