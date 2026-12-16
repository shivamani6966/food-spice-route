// All site content lives here. Add one line to add a dish, chef, offer or post.

// id, name, category, price, veg, spice(0-3), kcal (approx.), minutes, rating, ingredients, description, chef tip
const DISHES = [
  ["biryani","Hyderabadi Biryani","Biryani & Rice",320,0,3,650,30,4.9,"Basmati rice, chicken, saffron, fried onion, mint","Slow dum-cooked layers of saffron rice and marinated chicken.","Squeeze lime on top and eat with raita."],
  ["friedrice","Cashew Fried Rice","Biryani & Rice",240,1,1,520,15,4.4,"Rice, cashew, peppers, spring onion, soy","Smoky wok-tossed rice with crunchy cashews.","Great with a side of momos."],
  ["thali","Royal Veg Thali","Biryani & Rice",290,1,2,800,20,4.8,"Roti, dal, two curries, rice, sweet","A full meal on one plate with a bit of everything.","Start with the dal, save the sweet for last."],
  ["dosa","Crispy Masala Dosa","South Indian",140,1,2,380,12,4.8,"Rice-urad batter, potato masala, chutney, sambar","Golden, paper-crisp dosa with a spiced potato filling.","Eat it hot; it softens in five minutes."],
  ["idli","Steamed Idli Sambar","South Indian",90,1,1,250,8,4.6,"Idli, sambar, coconut chutney","Soft, light idlis dunked in hot sambar.","The lightest breakfast on the menu."],
  ["paneer","Paneer Butter Masala","Curries",260,1,1,450,20,4.7,"Paneer, tomato, butter, cashew cream","Soft paneer in a rich, mildly sweet tomato gravy.","Order with butter naan."],
  ["butterchicken","Butter Chicken","Curries",330,0,2,520,25,4.9,"Chicken, tomato, butter, cream, kasuri methi","Char-grilled chicken simmered in silky makhani sauce.","Mop up the gravy with naan."],
  ["naan","Butter Naan Basket","Curries",90,1,0,300,8,4.5,"Flour, yoghurt, butter","Fluffy tandoor naan brushed with butter.","Two pieces per basket."],
  ["samosa","Punjabi Samosa","Starters",60,1,2,260,10,4.6,"Potato, peas, cumin, pastry","Crisp pastry packed with spiced potato and peas.","Dip in tamarind chutney."],
  ["tikka","Chicken Tikka","Starters",280,0,3,350,22,4.7,"Chicken, hung curd, chilli, lemon","Tandoor-charred bites with a smoky edge.","Ask for extra mint chutney."],
  ["kebab","Garden Veg Kebabs","Starters",230,1,2,280,18,4.5,"Paneer, peppers, onion, zucchini","Colourful skewers grilled over open flame.","A good table starter for two."],
  ["momos","Steamed Momos","Starters",150,1,2,300,14,4.6,"Flour wrap, cabbage, carrot, garlic, chilli dip","Juicy steamed dumplings with a fiery red dip.","The dip is hot; go slow."],
  ["salad","Rainbow Salad Bowl","Starters",180,1,0,220,7,4.3,"Greens, tomato, corn, black beans, dressing","Crunchy, fresh and bright.","Add it to any main."],
  ["pizza","Wood-fired Margherita","Pizza & Pasta",380,1,0,700,18,4.7,"Tomato, mozzarella, basil, olive oil","Blistered crust, fresh mozzarella and basil.","Best shared straight from the board."],
  ["pasta","Tomato Basil Pasta","Pizza & Pasta",290,1,1,560,16,4.5,"Spaghetti, tomato, basil, parmesan","Simple, saucy and comforting.","Ask for chilli flakes."],
  ["burger","Smash Cheese Burger","Street Food",220,0,1,620,14,4.6,"Bun, patty, cheese, house sauce","Juicy patty with melting cheese and crinkle fries.","Make it a combo with a mojito."],
  ["tacos","Crunchy Street Tacos","Street Food",240,0,2,430,14,4.5,"Tortilla, crispy fillet, slaw, salsa","Loaded tacos with a tangy slaw.","Two tacos per plate."],
  ["noodles","Schezwan Noodles","Street Food",210,1,3,540,14,4.4,"Noodles, vegetables, schezwan sauce","Fiery noodles straight from the wok.","Tell us if you want it less spicy."],
  ["fries","Peri Peri Fries","Street Food",130,1,2,390,9,4.3,"Potato, sea salt, peri peri","Extra crisp fries with a spicy dust.","Share it, or don't."],
  ["sushi","Chef's Sushi Platter","Street Food",460,0,0,420,25,4.6,"Rice, nori, salmon, tuna, avocado","A colourful platter of rolls and nigiri.","Weekends sell out early."],
  ["gulabjamun","Warm Gulab Jamun","Desserts",110,1,0,380,6,4.9,"Milk solids, sugar syrup, cardamom","Soft, syrup-soaked and served warm.","Add a scoop of ice cream."],
  ["brownie","Fudge Brownie","Desserts",170,1,0,450,8,4.7,"Dark chocolate, butter, flour","Dense, gooey chocolate squares.","Pairs with a cappuccino."],
  ["icecream","Vanilla Sundae","Desserts",160,1,0,400,5,4.5,"Ice cream, waffle bowl, sprinkles","Scoops in a waffle bowl with sprinkles.","Kids' favourite."],
  ["cake","Chocolate Truffle Cake","Desserts",190,1,0,480,5,4.8,"Cocoa, ganache, cream","Rich slice with a smooth ganache.","Order a whole cake a day ahead."],
  ["waffle","Belgian Waffles","Desserts",200,1,0,520,12,4.6,"Batter, honey, butter","Crisp outside, soft inside.","Breakfast or dessert, both work."],
  ["lassi","Mango Lassi","Drinks",110,1,0,230,4,4.8,"Yoghurt, mango, cardamom","Thick and sweet in a clay cup.","The best way to cool down after biryani."],
  ["mojito","Virgin Mint Mojito","Drinks",130,1,0,120,4,4.6,"Mint, lime, soda, ice","Fizzy, minty, ice cold.","Less sugar on request."],
  ["juice","Sunset Fruit Cooler","Drinks",120,1,0,140,4,4.4,"Guava, lime, ice","A pink, beachy refresher.","No added colour."],
  ["coffee","Cappuccino","Drinks",140,1,0,120,5,4.5,"Espresso, steamed milk","Foamy top with latte art.","Decaf available."],
  ["shake","Berry Milkshake","Drinks",160,1,0,320,5,4.5,"Berries, milk, ice cream","Creamy, pink and thick.","Ask for it extra cold."],
].map(([id,name,cat,price,veg,spice,kcal,mins,rating,ing,desc,tip]) =>
  ({ id,name,cat,price,veg,spice,kcal,mins,rating,ing,desc,tip }));

const CATS = [
  ["Starters","samosa"],["Biryani & Rice","biryani"],["South Indian","dosa"],
  ["Curries","butterchicken"],["Pizza & Pasta","pizza"],["Street Food","tacos"],
  ["Desserts","gulabjamun"],["Drinks","mojito"],
];

const OFFERS = [
  { code:"SPICE20", off:20, min:500, title:"20% off your feast", text:"On orders above ₹500.", img:"thali" },
  { code:"SWEET10", off:10, min:200, title:"Sweet tooth deal", text:"10% off above ₹200.", img:"brownie" },
  { code:"PARTY30", off:30, min:1500, title:"Party pack 30%", text:"On orders above ₹1500.", img:"biryani" },
];

const CHEFS = [
  { id:"arjun", name:"Chef Arjun", role:"Biryani & Tandoor", years:14, dishes:["biryani","tikka","butterchicken"], bio:"Believes good biryani needs patience and a heavy lid." },
  { id:"meera", name:"Chef Meera", role:"South Indian", years:11, dishes:["dosa","idli","paneer"], bio:"Grinds the batter fresh every morning." },
  { id:"kabir", name:"Chef Kabir", role:"Wood-fired & Street", years:9, dishes:["pizza","tacos","burger"], bio:"Loves high heat and loud flavours." },
  { id:"sana", name:"Chef Sana", role:"Desserts", years:8, dishes:["cake","gulabjamun","waffle"], bio:"Measures sugar carefully and serves it generously." },
];

const PLACES = [
  { id:"indiranagar", name:"Indiranagar", img:"restaurant", hours:"11 am – 11 pm", seats:80, notes:["Rooftop seating","Live music on Fridays","Valet parking"] },
  { id:"koramangala", name:"Koramangala", img:"inside", hours:"12 pm – 12 am", seats:60, notes:["Late-night menu","Pet-friendly patio","Fast takeaway counter"] },
  { id:"whitefield", name:"Whitefield", img:"cooking", hours:"11 am – 10 pm", seats:110, notes:["Open kitchen","Kids' play corner","Private party hall"] },
];

const POSTS = [
  { id:"dum", title:"The secret of dum biryani", img:"biryani", tag:"Kitchen", text:["Dum means cooking in a sealed pot on low heat. The steam stays inside and carries the spice into the rice.","We cook the rice to about 70% before layering, so it finishes perfectly in the pot.","Saffron soaked in warm milk goes on top last. It gives the colour and the aroma."] },
  { id:"spices", title:"Five spices we never skip", img:"spices", folder:"place", tag:"Ingredients", text:["Cardamom, cumin, coriander, Kashmiri chilli and garam masala are the base of our kitchen.","We buy whole spices and roast them in small batches.","Ground spice loses aroma quickly, so we grind only what a few days need."] },
  { id:"dosa", title:"How to get a crisp dosa", img:"dosa", tag:"Tips", text:["Ferment the batter until it doubles. Cold weather needs more time.","Heat the pan well, then sprinkle water to bring it to the right temperature before spreading.","Spread thin from the centre outwards in one smooth circle."] },
  { id:"fresh", title:"Why we shop every morning", img:"tomatoes", folder:"place", tag:"Story", text:["Tomatoes, greens and herbs arrive daily.","A shorter menu of fresh food beats a long menu of frozen food.","Leftover dough and trimmings go to compost."] },
];

const REVIEWS = [
  ["Priya","Indiranagar",5,"The biryani smells amazing the moment the lid opens."],
  ["Rahul","Whitefield",5,"Dosa was crisp and the chutney was fresh."],
  ["Ananya","Koramangala",4,"Great mojito and fries. Gets busy on weekends."],
  ["Imran","Indiranagar",5,"Booked a birthday dinner. Smooth and friendly."],
  ["Divya","Whitefield",4,"Loved the thali. Portions are generous."],
  ["Joseph","Koramangala",5,"Brownie with coffee is my evening habit now."],
];

const FAQS = [
  ["Do you have vegetarian food?","Yes. Use the Veg only switch on the menu page; veg dishes carry a green dot."],
  ["How long does delivery take?","Usually 30–45 minutes in this demo. Each dish page shows its cooking time."],
  ["Can I change the spice level?","Yes, write it in the order notes at checkout."],
  ["How do I use an offer code?","Open the cart, type the code and press Apply."],
  ["Is my order real?","No. This is a demo website: no payment is taken and nothing is sent."],
  ["Do you cater events?","Yes, see the Events page and send an enquiry."],
];

const EVENTS = [
  { title:"Birthday Bash", people:"20–40", price:499, points:["Welcome drink","3 starters","Main course buffet","Truffle cake"] },
  { title:"Office Lunch", people:"30–100", price:349, points:["Thali boxes","Veg and non-veg options","On-time delivery","GST invoice"] },
  { title:"Wedding Feast", people:"100–500", price:699, points:["Live dosa counter","Biryani station","Dessert bar","Serving staff"] },
];
