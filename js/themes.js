/*
 * Daily themed sets. Day #1 is THEMES[0], day #2 is THEMES[1], and so on,
 * wrapping round once the list runs out. Add new themes to the END of the
 * list only: inserting or reordering changes which set past and future days use.
 *
 * Each theme: id (stable, used for translations), name, icon (shown in the
 * header and share text), items: exactly 6 [emoji, name] pairs with distinct
 * emoji. Never reorder or replace the first 5: days #1 and #2 were played with
 * only the first 5 items of their theme, and their saved games depend on it.
 * Stick to emoji from Unicode 12 (2019) or older so they render on older phones.
 */
window.GADBAD_THEMES = [
  {id:'food', name:'Food', icon:'🍽️', items:[['🥟','Momos'],['🍝','Pasta'],['🍔','Burger'],['🍕','Pizza'],['☕','Chai'],['🌮','Taco']]},
  {id:'fruit', name:'Fruit', icon:'🍓', items:[['🍎','Apple'],['🍌','Banana'],['🍇','Grapes'],['🍓','Strawberry'],['🍉','Melon'],['🍒','Cherry']]},
  {id:'pets', name:'Pets', icon:'🐾', items:[['🐶','Dog'],['🐱','Cat'],['🐹','Hamster'],['🐰','Rabbit'],['🐟','Goldfish'],['🐢','Tortoise']]},
  {id:'sports', name:'Sports', icon:'🏅', items:[['⚽','Football'],['🏀','Basketball'],['🎾','Tennis'],['🏏','Cricket'],['⚾','Baseball'],['🏒','Hockey']]},
  {id:'space', name:'Space', icon:'🚀', items:[['☀️','Sun'],['🌙','Moon'],['🪐','Planet'],['⭐','Star'],['☄️','Comet'],['🌍','Earth']]},
  {id:'sea', name:'Sea life', icon:'🌊', items:[['🐙','Octopus'],['🐳','Whale'],['🦀','Crab'],['🐠','Fish'],['🐢','Turtle'],['🦈','Shark']]},
  {id:'music', name:'Music', icon:'🎵', items:[['🎸','Guitar'],['🎹','Piano'],['🥁','Drum'],['🎺','Trumpet'],['🎻','Violin'],['🎷','Sax']]},
  {id:'travel', name:'Getting around', icon:'🗺️', items:[['🚗','Car'],['🚲','Bike'],['✈️','Plane'],['🚂','Train'],['⛵','Boat'],['🚌','Bus']]},
  {id:'sweets', name:'Sweet treats', icon:'🍰', items:[['🍩','Doughnut'],['🍦','Ice cream'],['🍰','Cake'],['🍪','Cookie'],['🧁','Cupcake'],['🥧','Pie']]},
  {id:'weather', name:'Weather', icon:'⛅', items:[['🌧️','Rain'],['❄️','Snow'],['🌈','Rainbow'],['⚡','Lightning'],['🌪️','Tornado'],['🌫️','Fog']]},
  {id:'safari', name:'Safari', icon:'🦁', items:[['🦁','Lion'],['🐘','Elephant'],['🦒','Giraffe'],['🦓','Zebra'],['🦏','Rhino'],['🦛','Hippo']]},
  {id:'veg', name:'Veggies', icon:'🥕', items:[['🥕','Carrot'],['🥦','Broccoli'],['🌽','Corn'],['🍅','Tomato'],['🥔','Potato'],['🌶️','Chilli']]},
  {id:'games', name:'Game night', icon:'🎲', items:[['🎲','Dice'],['♟️','Chess'],['🃏','Cards'],['🎯','Darts'],['🧩','Jigsaw'],['🎳','Bowling']]},
  {id:'birds', name:'Birds', icon:'🐦', items:[['🦉','Owl'],['🦜','Parrot'],['🐧','Penguin'],['🦆','Duck'],['🦚','Peacock'],['🦢','Swan']]},
  {id:'tech', name:'Gadgets', icon:'📱', items:[['📱','Phone'],['💻','Laptop'],['⌚','Watch'],['📷','Camera'],['🎧','Headset'],['🖨️','Printer']]},
  {id:'worldfood', name:'World food', icon:'🌍', items:[['🌮','Taco'],['🍣','Sushi'],['🍜','Noodles'],['🥐','Croissant'],['🍛','Curry'],['🥙','Wrap']]},
  {id:'bugs', name:'Minibeasts', icon:'🐞', items:[['🐝','Bee'],['🦋','Butterfly'],['🐞','Ladybird'],['🐜','Ant'],['🐌','Snail'],['🕷️','Spider']]},
  {id:'drinks', name:'Drinks', icon:'🥤', items:[['☕','Coffee'],['🍵','Tea'],['🥤','Soda'],['🥛','Milk'],['🍹','Mocktail'],['🧃','Juice']]},
  {id:'farm', name:'Farm', icon:'🚜', items:[['🐄','Cow'],['🐖','Pig'],['🐑','Sheep'],['🐔','Chicken'],['🐴','Horse'],['🐐','Goat']]},
  {id:'plants', name:'Plants', icon:'🌱', items:[['🌵','Cactus'],['🌻','Sunflower'],['🌹','Rose'],['🍄','Mushroom'],['🌴','Palm'],['🌷','Tulip']]},
  {id:'moods', name:'Moods', icon:'🙂', items:[['😀','Happy'],['😢','Sad'],['😡','Angry'],['😴','Sleepy'],['😱','Shocked'],['😎','Cool']]},
  {id:'fantasy', name:'Fantasy', icon:'✨', items:[['🐉','Dragon'],['🦄','Unicorn'],['🧙','Wizard'],['🧚','Fairy'],['👻','Ghost'],['🧜','Mermaid']]},
  {id:'snacks', name:'Snacks', icon:'🍿', items:[['🍿','Popcorn'],['🥨','Pretzel'],['🥜','Peanuts'],['🧀','Cheese'],['🍫','Chocolate'],['🌭','Hot dog']]},
  {id:'places', name:'Landscapes', icon:'🏞️', items:[['🏔️','Mountain'],['🌋','Volcano'],['🏝️','Island'],['🏜️','Desert'],['🌊','Wave'],['🌲','Forest']]},
  {id:'school', name:'Back to school', icon:'🎒', items:[['✏️','Pencil'],['📚','Books'],['🖍️','Crayon'],['📎','Paperclip'],['🎒','Backpack'],['🖊️','Pen']]},
  {id:'party', name:'Party', icon:'🎉', items:[['🎈','Balloon'],['🎁','Gift'],['🎉','Popper'],['🎆','Fireworks'],['🕯️','Candle'],['🎂','Cake']]},
  {id:'breakfast', name:'Breakfast', icon:'🍳', items:[['🥞','Pancakes'],['🍳','Egg'],['🥣','Cereal'],['🍞','Toast'],['🥯','Bagel'],['🧇','Waffle']]},
  {id:'colours', name:'Colours', icon:'🎨', items:[['🔴','Red'],['🟠','Orange'],['🟡','Yellow'],['🟢','Green'],['🔵','Blue'],['🟣','Purple']]},
  {id:'jungle', name:'Jungle', icon:'🌿', items:[['🐒','Monkey'],['🐍','Snake'],['🐊','Crocodile'],['🐅','Tiger'],['🦎','Lizard'],['🦜','Parrot']]},
  {id:'tools', name:'Toolbox', icon:'🧰', items:[['🔨','Hammer'],['🔧','Spanner'],['✂️','Scissors'],['📏','Ruler'],['🧲','Magnet'],['🔩','Bolt']]},
  {id:'clothes', name:'Wardrobe', icon:'👕', items:[['👕','T-shirt'],['👖','Jeans'],['👗','Dress'],['🧢','Cap'],['👟','Trainers'],['🧦','Socks']]},
  {id:'trip', name:'Holiday', icon:'🧳', items:[['🧳','Suitcase'],['🗺️','Map'],['🧭','Compass'],['⛺','Tent'],['🏖️','Beach'],['📸','Photos']]},
  {id:'dinos', name:'Prehistoric', icon:'🦖', items:[['🦖','T. rex'],['🦕','Sauropod'],['🦴','Bone'],['🥚','Egg'],['🌋','Volcano'],['🌿','Fern']]},
  {id:'buildings', name:'Buildings', icon:'🏙️', items:[['🏠','House'],['🏰','Castle'],['🗼','Tower'],['🏥','Hospital'],['🏟️','Stadium'],['🏭','Factory']]},
  {id:'hearts', name:'Hearts', icon:'💖', items:[['❤️','Red'],['🧡','Orange'],['💛','Yellow'],['💚','Green'],['💜','Purple'],['💙','Blue']]}
];
