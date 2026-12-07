/*
 * Daily themed sets. Day #1 is THEMES[0], day #2 is THEMES[1], and so on,
 * wrapping round once the list runs out. Add new themes to the END of the
 * list only: inserting or reordering changes which set past and future days use.
 *
 * Each theme: id (stable, used for translations), name, icon (shown in the
 * header and share text), items: exactly 5 [emoji, name] pairs.
 * Stick to emoji from Unicode 12 (2019) or older so they render on older phones.
 */
window.GADBAD_THEMES = [
  {id:'food', name:'Food', icon:'🍽️', items:[['🥟','Momos'],['🍝','Pasta'],['🍔','Burger'],['🍕','Pizza'],['☕','Chai']]},
  {id:'fruit', name:'Fruit', icon:'🍓', items:[['🍎','Apple'],['🍌','Banana'],['🍇','Grapes'],['🍓','Strawberry'],['🍉','Watermelon']]},
  {id:'pets', name:'Pets', icon:'🐾', items:[['🐶','Dog'],['🐱','Cat'],['🐹','Hamster'],['🐰','Rabbit'],['🐟','Goldfish']]},
  {id:'sports', name:'Sports', icon:'🏅', items:[['⚽','Football'],['🏀','Basketball'],['🎾','Tennis'],['🏏','Cricket'],['⚾','Baseball']]},
  {id:'space', name:'Space', icon:'🚀', items:[['☀️','Sun'],['🌙','Moon'],['🪐','Planet'],['⭐','Star'],['☄️','Comet']]},
  {id:'sea', name:'Sea life', icon:'🌊', items:[['🐙','Octopus'],['🐳','Whale'],['🦀','Crab'],['🐠','Fish'],['🐢','Turtle']]},
  {id:'music', name:'Music', icon:'🎵', items:[['🎸','Guitar'],['🎹','Piano'],['🥁','Drum'],['🎺','Trumpet'],['🎻','Violin']]},
  {id:'travel', name:'Getting around', icon:'🗺️', items:[['🚗','Car'],['🚲','Bike'],['✈️','Plane'],['🚂','Train'],['⛵','Boat']]},
  {id:'sweets', name:'Sweet treats', icon:'🍰', items:[['🍩','Doughnut'],['🍦','Ice cream'],['🍰','Cake'],['🍪','Cookie'],['🧁','Cupcake']]},
  {id:'weather', name:'Weather', icon:'⛅', items:[['🌧️','Rain'],['❄️','Snow'],['🌈','Rainbow'],['⚡','Lightning'],['🌪️','Tornado']]},
  {id:'safari', name:'Safari', icon:'🦁', items:[['🦁','Lion'],['🐘','Elephant'],['🦒','Giraffe'],['🦓','Zebra'],['🦏','Rhino']]},
  {id:'veg', name:'Veggies', icon:'🥕', items:[['🥕','Carrot'],['🥦','Broccoli'],['🌽','Corn'],['🍅','Tomato'],['🥔','Potato']]},
  {id:'games', name:'Game night', icon:'🎲', items:[['🎲','Dice'],['♟️','Chess'],['🃏','Cards'],['🎯','Darts'],['🧩','Jigsaw']]},
  {id:'birds', name:'Birds', icon:'🐦', items:[['🦉','Owl'],['🦜','Parrot'],['🐧','Penguin'],['🦆','Duck'],['🦚','Peacock']]},
  {id:'tech', name:'Gadgets', icon:'📱', items:[['📱','Phone'],['💻','Laptop'],['⌚','Watch'],['📷','Camera'],['🎧','Headphones']]},
  {id:'worldfood', name:'World food', icon:'🌍', items:[['🌮','Taco'],['🍣','Sushi'],['🍜','Noodles'],['🥐','Croissant'],['🍛','Curry']]},
  {id:'bugs', name:'Minibeasts', icon:'🐞', items:[['🐝','Bee'],['🦋','Butterfly'],['🐞','Ladybird'],['🐜','Ant'],['🐌','Snail']]},
  {id:'drinks', name:'Drinks', icon:'🥤', items:[['☕','Coffee'],['🍵','Tea'],['🥤','Soda'],['🥛','Milk'],['🍹','Mocktail']]},
  {id:'farm', name:'Farm', icon:'🚜', items:[['🐄','Cow'],['🐖','Pig'],['🐑','Sheep'],['🐔','Chicken'],['🐴','Horse']]},
  {id:'plants', name:'Plants', icon:'🌱', items:[['🌵','Cactus'],['🌻','Sunflower'],['🌹','Rose'],['🍄','Mushroom'],['🌴','Palm']]},
  {id:'moods', name:'Moods', icon:'🙂', items:[['😀','Happy'],['😢','Sad'],['😡','Angry'],['😴','Sleepy'],['😱','Shocked']]},
  {id:'fantasy', name:'Fantasy', icon:'✨', items:[['🐉','Dragon'],['🦄','Unicorn'],['🧙','Wizard'],['🧚','Fairy'],['👻','Ghost']]},
  {id:'snacks', name:'Snacks', icon:'🍿', items:[['🍿','Popcorn'],['🥨','Pretzel'],['🥜','Peanuts'],['🧀','Cheese'],['🍫','Chocolate']]},
  {id:'places', name:'Landscapes', icon:'🏞️', items:[['🏔️','Mountain'],['🌋','Volcano'],['🏝️','Island'],['🏜️','Desert'],['🌊','Wave']]},
  {id:'school', name:'Back to school', icon:'🎒', items:[['✏️','Pencil'],['📚','Books'],['🖍️','Crayon'],['📎','Paperclip'],['🎒','Backpack']]},
  {id:'party', name:'Party', icon:'🎉', items:[['🎈','Balloon'],['🎁','Gift'],['🎉','Popper'],['🎆','Fireworks'],['🕯️','Candle']]},
  {id:'breakfast', name:'Breakfast', icon:'🍳', items:[['🥞','Pancakes'],['🍳','Egg'],['🥣','Cereal'],['🍞','Toast'],['🥯','Bagel']]},
  {id:'colours', name:'Colours', icon:'🎨', items:[['🔴','Red'],['🟠','Orange'],['🟡','Yellow'],['🟢','Green'],['🔵','Blue']]},
  {id:'jungle', name:'Jungle', icon:'🌿', items:[['🐒','Monkey'],['🐍','Snake'],['🐊','Crocodile'],['🐅','Tiger'],['🦎','Lizard']]},
  {id:'tools', name:'Toolbox', icon:'🧰', items:[['🔨','Hammer'],['🔧','Spanner'],['✂️','Scissors'],['📏','Ruler'],['🧲','Magnet']]},
  {id:'clothes', name:'Wardrobe', icon:'👕', items:[['👕','T-shirt'],['👖','Jeans'],['👗','Dress'],['🧢','Cap'],['👟','Trainers']]},
  {id:'trip', name:'Holiday', icon:'🧳', items:[['🧳','Suitcase'],['🗺️','Map'],['🧭','Compass'],['⛺','Tent'],['🏖️','Beach']]},
  {id:'dinos', name:'Prehistoric', icon:'🦖', items:[['🦖','T. rex'],['🦕','Sauropod'],['🦴','Bone'],['🥚','Egg'],['🌋','Volcano']]},
  {id:'buildings', name:'Buildings', icon:'🏙️', items:[['🏠','House'],['🏰','Castle'],['🗼','Tower'],['🏥','Hospital'],['🏟️','Stadium']]},
  {id:'hearts', name:'Hearts', icon:'💖', items:[['❤️','Red'],['🧡','Orange'],['💛','Yellow'],['💚','Green'],['💜','Purple']]}
];
