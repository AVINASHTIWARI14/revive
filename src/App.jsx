import { useEffect, useRef, useState } from "react";

const Icon = ({ name, size = 19 }) => {
  if (name === "settings") return <img src="/images/gear.png" alt="" width={size} height={size} style={{ objectFit: "contain", display: "block" }} />;
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></>,
    feed: <><path d="M4 5h16M4 12h16M4 19h10"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    activity: <><path d="M3 12h4l3-8 4 16 3-8h4"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    heart: <><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    camera: <><path d="M14 5l1.5 2H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h4.5L10 5z"/><circle cx="12" cy="13" r="3.2"/></>,
    settings: <><path d="M12 2.8 13.6 4.1l2.05-.15.95 1.82 1.9.8-.15 2.05L19.9 12l-1.55 1.8.15 2.05-1.9.8-.95 1.82-2.05-.15L12 19.65l-1.6-1.33-2.05.15-.95-1.82-1.9-.8.15-2.05L4.1 12l1.55-1.8-.15-2.05 1.9-.8.95-1.82 2.05.15L12 2.8Z"/><circle cx="12" cy="12" r="3"/></>
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
};


const indianLanguages = [
  {code:"en",name:"English"},{code:"hi",name:"Hindi"},{code:"bn",name:"Bengali"},{code:"te",name:"Telugu"},{code:"mr",name:"Marathi"},{code:"ta",name:"Tamil"},{code:"ur",name:"Urdu"},{code:"gu",name:"Gujarati"},{code:"kn",name:"Kannada"},{code:"ml",name:"Malayalam"},{code:"pa",name:"Punjabi"},{code:"or",name:"Odia"},{code:"as",name:"Assamese"},{code:"sa",name:"Sanskrit"},{code:"ks",name:"Kashmiri"},{code:"kok",name:"Konkani"},{code:"ne",name:"Nepali"},{code:"sd",name:"Sindhi"},{code:"doi",name:"Dogri"},{code:"mai",name:"Maithili"},{code:"sat",name:"Santali"},{code:"brx",name:"Bodo"},{code:"mni",name:"Manipuri"}
];

const extraMealOptions = {
  breakfast: [
    {id:"oats-fruit",title:"Oats with milk, fruit and nuts",image:"/images/oats-milk-fruit-nuts.png",subtitle:"Whole grain · Fiber-rich · Veg",portion:"1 bowl",calories:320,protein:12,carbs:48,fat:9,recipe:{ingredients:["½ cup rolled oats","1 cup milk","½ small banana or seasonal fruit","1 tbsp chopped unsalted nuts"],steps:["Warm milk in a saucepan.","Add oats and cook on low heat until soft, stirring regularly.","Add sliced fruit and chopped nuts.","Serve warm; avoid added sugar or use fruit for sweetness."]}},
    {id:"chicken-dosa-roll",title:"Chicken dosa roll",image:"/images/chicken-dosa-roll.png",subtitle:"Protein-rich · Non-veg",portion:"1 medium roll",calories:380,protein:28,carbs:42,fat:10,diet:"nonveg",recipe:{ingredients:["1 medium dosa","80 g boneless cooked chicken","2 tbsp plain curd","Finely chopped carrot and cucumber"],steps:["Cook chicken with mild spices until fully cooked and tender.","Mix curd with a little cumin for the dressing.","Place chicken and finely chopped vegetables over the dosa.","Roll gently and serve warm in bite-sized portions."]}},
  ],
  lunch: [
    {id:"millet-vegetable-thali",title:"Millet roti + dal + seasonal sabzi",image:"/images/millet-vegetable-thali.png",subtitle:"Whole grains · Veg",portion:"2 small rotis + dal + sabzi",calories:440,protein:17,carbs:66,fat:11,recipe:{ingredients:["2 small millet rotis","¾ cup cooked dal","1 cup seasonal vegetables","Cumin and turmeric"],steps:["Cook dal until soft and season mildly.","Cook vegetables with a little oil until tender.","Prepare soft millet rotis.","Serve together; adjust roti texture and portion as needed."]}},
    {id:"grilled-paneer-bowl",title:"Grilled paneer + vegetables",image:"/images/grilled-paneer-bowl.png",subtitle:"Protein-rich · Veg",portion:"100 g paneer + 1 cup vegetables",calories:390,protein:24,carbs:28,fat:19,recipe:{ingredients:["100 g paneer","1 cup capsicum, carrot and beans","Curd, cumin and mild spices","1 tsp oil"],steps:["Coat paneer with curd and mild spices.","Grill or pan-sear using a little oil until lightly golden.","Steam or sauté vegetables until tender.","Serve paneer with the vegetables and a small whole-grain portion if needed."]}},
  ],
  dinner: [
    {id:"vegetable-soup-roti",title:"Vegetable soup + soft whole-wheat roti",image:"/images/vegetable-soup-roti.png",subtitle:"Light · Veg",portion:"1 bowl soup + 1 roti",calories:300,protein:10,carbs:48,fat:6,recipe:{ingredients:["1½ cups mixed vegetables","1 small whole-wheat roti","Ginger and pepper","Water or low-salt stock"],steps:["Chop vegetables finely and simmer until completely tender.","Mash some vegetables to thicken the soup; season mildly.","Prepare a soft whole-wheat roti.","Serve warm, cutting the roti into small pieces if helpful."]}},
    {id:"tofu-vegetable-bowl",title:"Tofu and vegetable bowl",image:"/images/tofu-vegetable-bowl.png",subtitle:"Plant protein · Veg",portion:"100 g tofu + 1 cup vegetables",calories:320,protein:19,carbs:28,fat:13,recipe:{ingredients:["100 g firm tofu","Carrot, beans and broccoli","Ginger and garlic","1 tsp oil and low-sodium seasoning"],steps:["Drain tofu and cut into bite-sized cubes.","Lightly sauté ginger and vegetables until tender.","Add tofu and cook gently until hot.","Season lightly and serve warm."]}},
    {id:"curd-rice",title:"Curd rice + cucumber",image:"/images/curd-rice-cucumber.png",subtitle:"Cooling · Vegetarian",portion:"1 bowl",calories:330,protein:10,carbs:52,fat:8,recipe:{ingredients:["¾ cup cooked rice","½ cup plain curd","¼ cup grated cucumber","Cumin and curry leaves"],steps:["Cook rice until soft and allow it to cool until warm.","Mash lightly and mix with plain curd.","Fold in grated cucumber.","Add a mild cumin and curry-leaf tempering if desired; serve fresh."]}},
    {id:"chicken-stew",title:"Chicken stew + soft chapati",image:"/images/chicken-stew-chapati.png",subtitle:"Protein-rich · Non-veg",portion:"1 bowl stew + 1 chapati",calories:390,protein:30,carbs:34,fat:12,diet:"nonveg",recipe:{ingredients:["100 g boneless chicken","Carrot, beans and potato","Ginger, pepper and garlic","1 small whole-wheat chapati"],steps:["Simmer chicken with ginger, garlic and water until nearly tender.","Add finely chopped vegetables and cook until everything is soft and chicken is fully cooked.","Season mildly; avoid excess salt.","Serve with a soft chapati."]}},
  ],
  snacks: [
    {id:"baked-chicken-cutlet",title:"Homemade baked chicken cutlet",image:"/images/homemade-baked-chicken-cutlet.png",subtitle:"Protein-rich · Non-veg",portion:"2 small cutlets",calories:190,protein:20,carbs:14,fat:6,diet:"nonveg",recipe:{ingredients:["80 g cooked shredded chicken","2 tbsp mashed potato","Finely chopped coriander","A little whole-wheat crumb coating"],steps:["Mix shredded chicken with mashed potato and coriander.","Shape into two small, soft patties.","Lightly coat with whole-wheat crumbs.","Bake until heated through and lightly golden; serve warm."]}},
  ],
  beverage: []
};

const mealOptions = {
  breakfast: [
    {id:"veg-poha",title:"Vegetable poha + peanuts",subtitle:"Light · Fiber-rich",portion:"1.5 cups",calories:300,protein:8,carbs:49,fat:9,recipe:{ingredients:["1 cup flattened rice (poha)","2 tbsp peanuts","½ cup chopped onion and vegetables","½ tsp mustard seeds","Curry leaves, turmeric and lemon"],steps:["Rinse poha briefly and drain; let it soften for 5 minutes.","Dry-roast peanuts until crisp and keep aside.","Heat 1 tsp oil; add mustard seeds and curry leaves, then onion and vegetables.","Add turmeric and softened poha; mix gently and warm through.","Finish with peanuts and lemon. Serve soft and warm."]},image:"/images/veg-poha.png"},
    {id:"moong-chilla",title:"Moong dal chilla + mint chutney",subtitle:"Protein-rich · Vegetarian",portion:"2 medium chillas",calories:280,protein:17,carbs:35,fat:7,recipe:{ingredients:["½ cup soaked yellow moong dal","Ginger and cumin","Finely chopped coriander","Grated carrot or spinach","Mint chutney"],steps:["Soak moong dal for 3–4 hours and drain.","Blend with ginger, cumin and a little water into a pourable batter.","Mix in coriander and grated vegetables.","Spread a ladle of batter on a warm non-stick pan.","Cook both sides with a little oil until fully cooked; serve with mint chutney."]},image:"/images/moong-chilla.png"},
    {id:"idli-sambar",title:"Idli + sambar",subtitle:"Steamed · Balanced",portion:"3 idlis + 1 bowl sambar",calories:310,protein:11,carbs:57,fat:4,recipe:{ingredients:["3 idlis","½ cup toor dal","Mixed vegetables","Sambar powder","Tomato, tamarind and curry leaves"],steps:["Pressure-cook dal until soft and mash.","Cook chopped vegetables with tomato, turmeric and water.","Add dal, sambar powder and a little tamarind; simmer until vegetables are tender.","Temper mustard seeds and curry leaves in a small amount of oil.","Steam idlis until hot and serve with sambar."]},image:"/images/idli-sambar.png"},
    {id:"paneer-bhurji-breakfast",title:"Paneer bhurji + whole-wheat roti",subtitle:"Protein-rich · Vegetarian",portion:"¾ cup bhurji + 1 roti",calories:340,protein:20,carbs:34,fat:13,recipe:{ingredients:["100 g crumbled paneer","½ chopped onion and tomato","Turmeric, cumin and coriander","Fresh coriander","1 small whole-wheat roti"],steps:["Heat 1 tsp oil and add cumin.","Add onion and cook until soft; add tomato and spices.","Stir in crumbled paneer and cook for 3–4 minutes.","Garnish with coriander and serve with a soft whole-wheat roti."]},image:"/images/paneer-bhurji-breakfast.png"},
    {id:"oats-upma",title:"Vegetable oats upma",subtitle:"Whole grain · Fiber-rich",portion:"1 medium bowl",calories:290,protein:10,carbs:46,fat:7,recipe:{ingredients:["½ cup rolled oats","½ cup chopped vegetables","Mustard seeds and curry leaves","Ginger and turmeric","Lemon and coriander"],steps:["Dry-roast oats for 2 minutes and set aside.","Temper mustard seeds, curry leaves and ginger in 1 tsp oil.","Add vegetables and sauté until nearly tender.","Add water and turmeric, then stir in oats.","Cook until soft and finish with lemon and coriander."]},image:"/images/oats-upma.png"},
    {id:"besan-chilla",title:"Besan chilla + curd",subtitle:"Protein-containing · Savoury",portion:"2 small chillas + ½ cup curd",calories:320,protein:15,carbs:37,fat:11,recipe:{ingredients:["½ cup besan","Onion, tomato and coriander","Ajwain, turmeric and cumin","Water","½ cup plain curd"],steps:["Whisk besan with water and spices into a smooth batter.","Fold in finely chopped vegetables and coriander.","Spread thinly on a lightly oiled pan.","Cook both sides until set and lightly golden.","Serve with plain curd."]},image:"/images/besan-chilla.png"},
    {id:"egg-toast",title:"Masala omelette + wholegrain toast",subtitle:"Protein-rich · Egg",portion:"2 eggs + 2 toast slices",calories:340,protein:21,carbs:31,fat:13,diet:"egg",recipe:{ingredients:["2 eggs","Onion, tomato and coriander","Black pepper and a pinch of turmeric","2 wholegrain bread slices"],steps:["Beat eggs with chopped vegetables and seasoning.","Pour into a lightly oiled warm pan.","Cook gently until the underside sets; fold and cook through.","Toast wholegrain bread and serve alongside."]},image:"/images/egg-toast.png"},
    {id:"egg-bhurji-breakfast",title:"Egg bhurji + roti",subtitle:"Protein-rich · Egg",portion:"2 eggs + 1 roti",calories:330,protein:20,carbs:30,fat:13,diet:"egg",recipe:{ingredients:["2 eggs","Onion and tomato","Cumin, turmeric and coriander","1 whole-wheat roti"],steps:["Sauté cumin and onion in 1 tsp oil until soft.","Add tomato and spices; cook until pulpy.","Add beaten eggs and stir gently until fully cooked.","Garnish with coriander and serve with a soft roti."]},image:"/images/egg-bhurji-breakfast.png"},
    {id:"boiled-egg-poha",title:"Vegetable poha + boiled egg",subtitle:"Balanced · Egg",portion:"1 cup poha + 1 egg",calories:350,protein:14,carbs:48,fat:10,diet:"egg",recipe:{ingredients:["1 cup prepared vegetable poha","1 boiled egg","Peas, onion and lemon","Mustard seeds and curry leaves"],steps:["Prepare poha with vegetables, mustard seeds and curry leaves.","Boil an egg until firm, cool and peel.","Serve poha warm with the boiled egg and lemon."]},image:"/images/boiled-egg-poha.png"},
    {id:"egg-dosa",title:"Egg dosa + sambar",subtitle:"Protein-rich · Egg",portion:"1 egg dosa + ½ cup sambar",calories:350,protein:17,carbs:42,fat:12,diet:"egg",recipe:{ingredients:["1 dosa batter portion","1 egg","Chopped onion and coriander","½ cup sambar"],steps:["Spread dosa batter thinly on a warm pan.","Crack an egg over the dosa and spread gently.","Add onion and coriander; cook until egg is set.","Serve with warm sambar."]},image:"/images/egg-dosa.png"},
    {id:"chicken-breakfast-wrap",title:"Chicken breakfast wrap",subtitle:"High-protein · Non-veg",portion:"1 medium wrap",calories:390,protein:29,carbs:38,fat:12,diet:"nonveg",recipe:{ingredients:["80 g cooked boneless chicken","1 whole-wheat roti","Shredded cucumber and carrot","Plain curd, pepper and lemon"],steps:["Cook chicken with ginger, turmeric and pepper until done.","Mix curd with lemon and pepper for a light dressing.","Place chicken and vegetables on the roti.","Add dressing, roll firmly and serve warm."]},image:"/images/chicken-breakfast-wrap.png"},
    {id:"chicken-sandwich",title:"Chicken vegetable sandwich",subtitle:"Lean protein · Non-veg",portion:"1 sandwich",calories:360,protein:27,carbs:38,fat:10,diet:"nonveg",recipe:{ingredients:["70 g cooked shredded chicken","2 whole-wheat bread slices","Cucumber, tomato and lettuce","1 tbsp plain hung curd"],steps:["Mix shredded chicken with hung curd and pepper.","Layer chicken and vegetables between bread slices.","Toast lightly on a pan and cut into halves."]},image:"/images/chicken-sandwich.png"},
    {id:"chicken-keema-roti",title:"Light chicken keema + roti",subtitle:"Protein-rich · Non-veg",portion:"¾ cup keema + 1 roti",calories:370,protein:29,carbs:32,fat:12,diet:"nonveg",recipe:{ingredients:["100 g lean chicken mince","Onion and tomato","Ginger-garlic, cumin and turmeric","1 whole-wheat roti"],steps:["Sauté onion, ginger and garlic in 1 tsp oil.","Add mince and cook, breaking up lumps.","Add tomato and spices; cook until chicken is fully done.","Serve with a soft whole-wheat roti."]},image:"/images/chicken-keema-roti.png"},
    {id:"fish-toast",title:"Grilled fish + vegetable toast",subtitle:"Lean protein · Non-veg",portion:"80 g fish + 1 toast",calories:330,protein:26,carbs:28,fat:11,diet:"nonveg",recipe:{ingredients:["80–100 g boneless fish fillet","Lemon, turmeric and pepper","1 wholegrain toast","Cucumber and tomato"],steps:["Season fish with lemon, turmeric and pepper.","Grill or pan-cook with a little oil until opaque and flaky.","Serve with wholegrain toast and fresh vegetables."]},image:"/images/fish-toast.png"},
    ...extraMealOptions.breakfast
  ],
  lunch: [
    {id:"dal-roti",title:"Dal + roti + seasonal sabzi",subtitle:"Everyday balanced plate · Veg",portion:"1 bowl dal + 2 rotis + sabzi",calories:460,protein:19,carbs:68,fat:12,recipe:{ingredients:["¾ cup cooked dal","2 small whole-wheat rotis","1 cup seasonal vegetables","Cumin, turmeric and garlic"],steps:["Pressure-cook dal with turmeric until soft; temper lightly with cumin.","Cook seasonal vegetables with minimal oil until tender.","Prepare soft whole-wheat rotis.","Serve dal, rotis and vegetables together."]},image:"/images/dal-roti.png"},
    {id:"rajma-rice",title:"Rajma + rice",subtitle:"Plant protein · Fiber-rich",portion:"1 bowl rajma + ¾ cup rice",calories:430,protein:17,carbs:72,fat:8,recipe:{ingredients:["¾ cup cooked rajma","Tomato and onion","Ginger, cumin and rajma masala","¾ cup cooked rice"],steps:["Soak rajma overnight and pressure-cook until very soft.","Prepare a tomato-onion masala with ginger and cumin.","Add rajma and simmer until thick and tender.","Serve with a moderate portion of rice."]},image:"/images/rajma-rice.png"},
    {id:"chole-roti",title:"Chole + whole-wheat roti",subtitle:"Plant protein · Traditional",portion:"¾ cup chole + 2 small rotis",calories:440,protein:17,carbs:66,fat:11,recipe:{ingredients:["¾ cup cooked chickpeas","Tomato and onion","Chole masala, cumin and ginger","2 small whole-wheat rotis"],steps:["Soak chickpeas overnight and cook until very soft.","Cook onion, tomato, ginger and spices with little oil.","Add chickpeas and simmer until flavours combine.","Serve with soft rotis."]},image:"/images/chole-roti.png"},
    {id:"palak-paneer",title:"Palak paneer + roti",subtitle:"Protein · Calcium · Veg",portion:"¾ cup palak paneer + 1 roti",calories:420,protein:22,carbs:38,fat:18,recipe:{ingredients:["100 g paneer","2 cups spinach","Tomato, ginger and cumin","1 whole-wheat roti"],steps:["Blanch spinach briefly and blend coarsely.","Sauté cumin, ginger and tomato with little oil.","Add spinach and simmer; add paneer cubes.","Cook gently for a few minutes and serve with roti."]},image:"/images/palak-paneer.png"},
    {id:"veg-khichdi-lunch",title:"Vegetable khichdi + curd",subtitle:"Comforting · Easy to digest",portion:"1.5 bowls + ½ cup curd",calories:390,protein:14,carbs:62,fat:8,recipe:{ingredients:["¼ cup rice","¼ cup moong dal","Carrot, peas and beans","Cumin and turmeric","½ cup plain curd"],steps:["Wash rice and dal; soak briefly if possible.","Add vegetables, turmeric and water to a pressure cooker.","Cook until soft and porridge-like.","Temper cumin lightly and mix in.","Serve with plain curd."]},image:"/images/veg-khichdi-lunch.png"},
    {id:"egg-curry-rice",title:"Egg curry + rice",subtitle:"Protein-rich · Egg",portion:"2 eggs + ¾ cup rice",calories:440,protein:20,carbs:58,fat:14,diet:"egg",recipe:{ingredients:["2 boiled eggs","Tomato and onion","Ginger, turmeric and coriander powder","¾ cup cooked rice"],steps:["Sauté onion, ginger and tomato with spices.","Add water and simmer into a light gravy.","Add peeled boiled eggs and simmer for 5 minutes.","Serve with cooked rice."]},image:"/images/egg-curry-rice.png"},
    {id:"egg-bhurji-lunch",title:"Egg bhurji + roti + salad",subtitle:"Protein-rich · Egg",portion:"2 eggs + 2 small rotis",calories:410,protein:23,carbs:42,fat:15,diet:"egg",recipe:{ingredients:["2 eggs","Onion, tomato and coriander","2 small whole-wheat rotis","Cucumber salad"],steps:["Cook onion and tomato with cumin and turmeric.","Add beaten eggs and stir until fully cooked.","Serve with soft rotis and cucumber salad."]},image:"/images/egg-bhurji-lunch.png"},
    {id:"egg-pulao",title:"Vegetable egg pulao + raita",subtitle:"Balanced · Egg",portion:"1 bowl pulao + ½ cup raita",calories:430,protein:18,carbs:58,fat:13,diet:"egg",recipe:{ingredients:["¾ cup cooked rice","1 boiled egg","Peas, carrot and beans","Whole spices and ½ cup curd"],steps:["Sauté whole spices and vegetables lightly.","Add cooked rice and mix gently.","Slice boiled egg and place over pulao.","Serve with plain cucumber raita."]},image:"/images/egg-pulao.png"},
    {id:"egg-millet-thali",title:"Egg masala + millet roti",subtitle:"Whole grains · Egg",portion:"2 eggs + 2 small millet rotis",calories:440,protein:21,carbs:52,fat:14,diet:"egg",recipe:{ingredients:["2 boiled eggs","Tomato-onion gravy","2 small millet rotis","Cumin and coriander"],steps:["Prepare a light tomato-onion masala.","Add boiled eggs and simmer until coated.","Serve with soft millet rotis."]},image:"/images/egg-millet-thali.png"},
    {id:"chicken-rice-bowl",title:"Chicken + rice + vegetables",subtitle:"Lean protein · Non-veg",portion:"100 g chicken + ¾ cup rice",calories:480,protein:34,carbs:55,fat:12,diet:"nonveg",recipe:{ingredients:["100 g boneless chicken","¾ cup cooked rice","Carrot, beans and capsicum","Ginger, garlic and pepper"],steps:["Cook chicken with ginger, garlic and pepper until fully done.","Steam or sauté vegetables until tender.","Arrange chicken, vegetables and rice in a bowl.","Season lightly and serve warm."]},image:"/images/chicken-rice-veg.png"},
    {id:"chicken-curry-roti",title:"Chicken curry + roti",subtitle:"Protein-rich · Non-veg",portion:"1 bowl curry + 2 small rotis",calories:470,protein:32,carbs:43,fat:16,diet:"nonveg",recipe:{ingredients:["100 g skinless chicken","Tomato and onion","Ginger-garlic and mild spices","2 small whole-wheat rotis"],steps:["Sauté onion, ginger and garlic with little oil.","Add tomato and spices; cook until soft.","Add chicken and water; cover and simmer until fully cooked.","Serve with soft rotis."]},image:"/images/chicken-curry.png"},
    {id:"fish-curry-rice",title:"Fish curry + rice",subtitle:"Lean protein · Non-veg",portion:"100 g fish + ¾ cup rice",calories:430,protein:29,carbs:49,fat:12,diet:"nonveg",recipe:{ingredients:["100 g boneless fish","Tomato, turmeric and cumin","Curry leaves and lemon","¾ cup cooked rice"],steps:["Prepare a light tomato-based gravy with spices.","Add fish pieces and simmer gently until cooked through.","Finish with curry leaves and lemon.","Serve with rice."]},image:"/images/fish-curry-rice.png"},
    {id:"chicken-pulao",title:"Chicken pulao + raita",subtitle:"Balanced · Non-veg",portion:"1 medium bowl + ½ cup raita",calories:470,protein:30,carbs:57,fat:12,diet:"nonveg",recipe:{ingredients:["90 g boneless chicken","¾ cup rice","Peas, carrot and whole spices","½ cup plain curd"],steps:["Sauté whole spices and vegetables lightly.","Add chicken and cook until sealed.","Add washed rice and water; cook until rice and chicken are fully done.","Serve with plain curd raita."]},image:"/images/chicken-pulao.png"},
    ...extraMealOptions.lunch
  ],
  dinner: [
    {id:"khichdi",title:"Moong dal khichdi + curd",subtitle:"Comforting · Easy to digest",portion:"1.5 bowls + ½ cup curd",calories:360,protein:15,carbs:56,fat:8,recipe:{ingredients:["¼ cup rice","¼ cup moong dal","Carrot and peas","Cumin and turmeric","½ cup curd"],steps:["Wash rice and dal thoroughly.","Cook with vegetables, turmeric and enough water until very soft.","Temper cumin lightly and stir through.","Serve warm with plain curd."]},image:"/images/moong-dal-khichdi-curd.png"},
    {id:"dal-roti-dinner",title:"Dal + soft roti + sabzi",subtitle:"Balanced · Home-style",portion:"¾ cup dal + 2 rotis + sabzi",calories:420,protein:17,carbs:62,fat:10,recipe:{ingredients:["¾ cup cooked dal","2 small whole-wheat rotis","1 cup seasonal vegetables","Cumin and turmeric"],steps:["Cook dal until soft and season mildly.","Prepare vegetables until tender.","Make soft rotis and serve with dal and sabzi."]},image:"/images/dal-roti-sabzi.png"},
    {id:"veg-daliya",title:"Vegetable daliya",subtitle:"Whole grain · Fiber-rich",portion:"1.5 bowls",calories:330,protein:11,carbs:58,fat:6,recipe:{ingredients:["½ cup broken wheat (daliya)","Carrot, peas and beans","Cumin, ginger and turmeric"],steps:["Rinse daliya and chop vegetables finely.","Sauté cumin and ginger in a little oil.","Add vegetables, daliya, turmeric and water.","Pressure-cook until soft; adjust water for a porridge-like texture."]},image:"/images/vegetable-daliya.png"},
    {id:"paneer-bhurji-dinner",title:"Paneer bhurji + roti",subtitle:"Protein-rich · Vegetarian",portion:"¾ cup bhurji + 1 roti",calories:390,protein:22,carbs:35,fat:16,recipe:{ingredients:["100 g paneer","Tomato and onion","Cumin, turmeric and coriander","1 whole-wheat roti"],steps:["Sauté cumin and onion until soft.","Add tomato and spices; cook into a soft masala.","Add crumbled paneer and cook briefly.","Serve with a soft roti."]},image:"/images/paneer-bhurji-roti.png"},
    {id:"palak-dal-rice",title:"Palak dal + rice",subtitle:"Iron-containing greens · Veg",portion:"1 bowl + ½ cup rice",calories:370,protein:17,carbs:55,fat:8,recipe:{ingredients:["½ cup toor or moong dal","1 cup chopped spinach","Tomato, garlic and cumin","½ cup cooked rice"],steps:["Cook dal until soft.","Add chopped spinach and tomato; simmer until tender.","Temper garlic and cumin lightly and mix in.","Serve with rice."]},image:"/images/palak-dal-rice.png"},
    {id:"egg-curry-dinner",title:"Egg curry + soft roti",subtitle:"Protein-rich · Egg",portion:"2 eggs + 2 small rotis",calories:410,protein:22,carbs:40,fat:15,diet:"egg",recipe:{ingredients:["2 boiled eggs","Tomato and onion","Ginger, turmeric and cumin","2 small whole-wheat rotis"],steps:["Cook onion and tomato with spices until soft.","Add water to make a light gravy.","Add boiled eggs and simmer briefly.","Serve with soft rotis."]},image:"/images/egg-curry-roti.png"},
    {id:"egg-vegetable-rice",title:"Vegetable egg rice",subtitle:"Simple · Egg",portion:"1 medium bowl",calories:390,protein:17,carbs:54,fat:11,diet:"egg",recipe:{ingredients:["¾ cup cooked rice","1 egg","Carrot, beans and peas","Pepper and spring onion"],steps:["Scramble egg in a lightly oiled pan and set aside.","Cook finely chopped vegetables until tender.","Add rice and egg; toss gently until hot.","Season mildly and serve."]},image:"/images/vegetable-egg-rice.png"},
    {id:"egg-dosa-dinner",title:"Egg dosa + sambar",subtitle:"Protein-rich · Egg",portion:"1 egg dosa + ½ cup sambar",calories:350,protein:17,carbs:42,fat:12,diet:"egg",recipe:{ingredients:["1 dosa batter portion","1 egg","Onion and coriander","½ cup sambar"],steps:["Spread dosa batter on a warm pan.","Add egg and spread gently.","Cook until egg is fully set; serve with sambar."]},image:"/images/egg-dosa-sambar.png"},
    {id:"chicken-soup-dinner",title:"Chicken soup + whole-wheat toast",subtitle:"Light · Protein-rich · Non-veg",portion:"1 bowl soup + 1 toast",calories:310,protein:27,carbs:29,fat:8,diet:"nonveg",recipe:{ingredients:["80 g boneless chicken","Carrot, beans and celery","Ginger, pepper and garlic","1 whole-wheat toast"],steps:["Simmer chicken with ginger, garlic and water until cooked.","Add finely chopped vegetables and cook until tender.","Shred chicken into the soup and season lightly.","Serve with whole-wheat toast."]},image:"/images/chicken-soup-toast.png"},
    {id:"grilled-fish",title:"Grilled fish + vegetables",subtitle:"Lean protein · Non-veg",portion:"1 fish fillet + vegetables",calories:420,protein:35,carbs:24,fat:18,diet:"nonveg",recipe:{ingredients:["120 g boneless fish fillet","Lemon, pepper and turmeric","Steamed carrots, beans and broccoli"],steps:["Season fish with lemon, pepper and turmeric.","Grill or pan-cook with a little oil until flaky and cooked through.","Steam vegetables until tender.","Serve together with lemon."]},image:"/images/grilled-fish-vegetables.png"},
    {id:"chicken-curry-dinner",title:"Light chicken curry + roti",subtitle:"Home-style · Non-veg",portion:"1 bowl curry + 1 roti",calories:420,protein:30,carbs:38,fat:14,diet:"nonveg",recipe:{ingredients:["100 g skinless chicken","Tomato, onion and ginger","Mild spices","1 whole-wheat roti"],steps:["Cook onion, tomato and ginger with little oil.","Add chicken and mild spices.","Add water, cover and simmer until chicken is fully cooked and tender.","Serve with a soft roti."]},image:"/images/Chicken Curry with Chapatis.png"},
    {id:"fish-curry-dinner",title:"Fish curry + small rice portion",subtitle:"Protein-rich · Non-veg",portion:"100 g fish + ½ cup rice",calories:390,protein:28,carbs:40,fat:11,diet:"nonveg",recipe:{ingredients:["100 g boneless fish","Tomato, turmeric and cumin","Curry leaves","½ cup cooked rice"],steps:["Make a light tomato gravy with turmeric and cumin.","Add fish and simmer gently until cooked.","Finish with curry leaves and serve with rice."]},image:"/images/fish-curry-rice.png"},
    ...extraMealOptions.dinner
  ],
  snacks: [
    {id:"roasted-makhana",title:"Roasted makhana",subtitle:"Light · Crunchy · Veg",portion:"1.5 cups",calories:110,protein:4,carbs:20,fat:2,recipe:{ingredients:["2 cups makhana","½ tsp ghee or oil","Cumin powder and mild seasoning"],steps:["Heat a pan on low flame.","Add makhana and roast, stirring, until crisp.","Add a little ghee and mild seasoning; toss and cool before serving."]},image:"/images/roasted-makhana.png"},
    {id:"roasted-chana",title:"Roasted chana",subtitle:"Plant protein · Fiber",portion:"30 g",calories:120,protein:6,carbs:18,fat:2,recipe:{ingredients:["30 g plain roasted chana","Optional: pinch of cumin powder"],steps:["Measure one small handful of plain roasted chana.","Add a pinch of cumin if desired and serve. Chew thoroughly."]},image:"/images/roasted-chana.png"},
    {id:"sprouts",title:"Mixed sprouts chaat",subtitle:"Plant protein · Fresh",portion:"1 medium bowl",calories:160,protein:11,carbs:25,fat:3,recipe:{ingredients:["¾ cup well-cooked mixed sprouts","Tomato and cucumber","Lemon and coriander","Roasted cumin"],steps:["Steam sprouts until thoroughly cooked and soft.","Cool slightly and mix with chopped tomato and cucumber.","Add lemon, coriander and roasted cumin.","Serve fresh; avoid raw sprouts for people at higher infection risk."]},image:"/images/mixed-sprouts-chaat.png"},
    {id:"fruit-nuts",title:"Seasonal fruit + nuts",subtitle:"Fiber · Healthy fats",portion:"1 small fruit + 15 g nuts",calories:190,protein:5,carbs:25,fat:10,recipe:{ingredients:["1 small seasonal fruit","15 g unsalted almonds or walnuts"],steps:["Wash and cut the fruit into bite-sized pieces.","Serve with a small portion of unsalted nuts.","Choose soft fruit or finely chopped nuts if chewing is difficult."]},image:"/images/seasonal-fruit-nuts.png"},
    {id:"vegetable-sandwich",title:"Vegetable whole-wheat sandwich",subtitle:"Filling · Vegetarian",portion:"1 sandwich",calories:210,protein:8,carbs:32,fat:6,recipe:{ingredients:["2 whole-wheat bread slices","Cucumber, tomato and grated carrot","2 tbsp hung curd or paneer spread"],steps:["Mix hung curd with cumin and pepper.","Spread over bread and add finely sliced vegetables.","Close, toast lightly if desired and cut into small pieces."]},image:"/images/vegetable-whole-wheat-sandwich.png"},
    {id:"dhokla",title:"Steamed dhokla",subtitle:"Steamed · Vegetarian",portion:"3 small pieces",calories:150,protein:6,carbs:25,fat:3,recipe:{ingredients:["½ cup besan","A little curd and water","Fruit salt (as directed)","Mustard seeds and curry leaves"],steps:["Whisk besan, curd and water into a smooth batter.","Add fruit salt just before steaming.","Steam until a toothpick comes out clean.","Temper mustard seeds and curry leaves lightly; pour over and cut into soft pieces."]},image:"/images/steamed-dhokla.png"},
    {id:"boiled-eggs",title:"Boiled eggs",subtitle:"Protein-rich · Egg",portion:"1–2 eggs",calories:155,protein:13,carbs:1,fat:11,diet:"egg",recipe:{ingredients:["1–2 eggs","Water","Optional: pinch of black pepper"],steps:["Place eggs in a saucepan and cover with water.","Bring to a boil, then simmer for about 9–10 minutes.","Cool, peel and cut into small pieces.","Season lightly and serve."]},image:"/images/boiled-eggs.png"},
    {id:"egg-chaat",title:"Egg chaat",subtitle:"Protein-rich · Egg",portion:"1 boiled egg",calories:120,protein:7,carbs:5,fat:8,diet:"egg",recipe:{ingredients:["1 boiled egg","Tomato and cucumber","Lemon and coriander","Roasted cumin"],steps:["Boil, cool and peel the egg.","Chop into bite-sized pieces.","Mix with finely chopped tomato, cucumber, lemon and cumin."]},image:"/images/egg-chaat.png"},
    {id:"egg-sandwich-snack",title:"Mini egg sandwich",subtitle:"Protein · Egg",portion:"1 small sandwich",calories:210,protein:12,carbs:24,fat:7,diet:"egg",recipe:{ingredients:["1 boiled egg","2 small whole-wheat bread slices","1 tbsp curd","Cucumber"],steps:["Mash boiled egg with curd and pepper.","Spread on bread and add thin cucumber slices.","Close and cut into small triangles."]},image:"/images/mini-egg-sandwich.png"},
    {id:"chicken-tikka",title:"Chicken tikka bites",subtitle:"Protein-rich · Non-veg",portion:"100 g",calories:190,protein:29,carbs:4,fat:6,diet:"nonveg",recipe:{ingredients:["100 g boneless chicken cubes","2 tbsp plain curd","Ginger-garlic, turmeric and mild tikka spices"],steps:["Mix curd and spices; coat chicken and marinate for 20 minutes.","Grill, bake or pan-cook until chicken is fully cooked.","Cut into small tender bites and serve warm."]},image:"/images/chicken-tikka-bites.png"},
    {id:"chicken-soup-snack",title:"Homemade chicken soup",subtitle:"Light · Protein-rich · Non-veg",portion:"1 small bowl",calories:140,protein:19,carbs:8,fat:4,diet:"nonveg",recipe:{ingredients:["60 g boneless chicken","Carrot and beans","Ginger and pepper","Water or low-salt stock"],steps:["Simmer chicken with ginger until fully cooked.","Add finely chopped vegetables and cook until soft.","Shred chicken, return to soup and season mildly."]},image:"/images/homemade-chicken-soup.png"},
    {id:"fish-bites",title:"Grilled fish bites",subtitle:"Lean protein · Non-veg",portion:"80 g",calories:150,protein:20,carbs:2,fat:7,diet:"nonveg",recipe:{ingredients:["80 g boneless fish","Lemon and pepper","A little turmeric"],steps:["Season fish and rest for 10 minutes.","Grill or pan-cook with minimal oil until flaky and cooked through.","Check carefully for bones and serve in small pieces."]},image:"/images/grilled-fish-bites.png"},
    ...extraMealOptions.snacks
  ],
  beverage: [
    {id:"chaas",title:"Salted mint chaas",subtitle:"Hydrating · Unsweetened",portion:"1 glass (200 ml)",calories:60,protein:3,carbs:5,fat:3,recipe:{ingredients:["½ cup plain curd","½ cup chilled drinking water","Mint and roasted cumin","A small pinch of salt, if suitable"],steps:["Whisk curd until smooth.","Gradually add water and whisk to a thin consistency.","Mix in mint and roasted cumin.","Use little or no salt, especially when salt intake is restricted."]},image:"/images/salted-mint-chaas.png"},
    {id:"plain-milk",title:"Plain milk",subtitle:"Calcium · Protein",portion:"1 glass (200 ml)",calories:120,protein:6,carbs:9,fat:6,recipe:{ingredients:["200 ml pasteurised milk"],steps:["Heat milk if preferred and allow it to cool to a comfortable temperature.","Serve plain without added sugar. Choose lactose-free or an alternative if medically advised."]},image:"/images/plain-milk.png"},
    {id:"coconut-water",title:"Fresh coconut water",subtitle:"Naturally refreshing",portion:"1 small glass (150 ml)",calories:30,protein:0,carbs:7,fat:0,recipe:{ingredients:["150 ml fresh coconut water"],steps:["Open a fresh tender coconut hygienically.","Pour a small serving into a clean glass and serve fresh.","People with kidney disease or potassium restrictions should check suitability with their clinician."]},image:"/images/fresh-coconut-water.png"},
    {id:"lemon-water",title:"Unsweetened lemon water",subtitle:"Refreshing · No added sugar",portion:"1 glass (200 ml)",calories:8,protein:0,carbs:2,fat:0,recipe:{ingredients:["200 ml drinking water","A squeeze of fresh lemon"],steps:["Add freshly squeezed lemon juice to clean drinking water.","Stir and serve. Avoid added sugar; adjust acidity if it irritates the stomach."]},image:"/images/unsweetened-lemon-water.png"},
    {id:"plain-lassi",title:"Plain unsweetened lassi",subtitle:"Curd-based · Calcium",portion:"1 small glass (150 ml)",calories:100,protein:5,carbs:7,fat:5,recipe:{ingredients:["½ cup plain curd","½ cup water","Optional: cardamom"],steps:["Whisk curd until smooth.","Add water gradually and blend until lightly frothy.","Add cardamom if desired; do not add sugar."]},image:"/images/plain-unsweetened-lassi.png"},
    {id:"herbal-tea",title:"Ginger-tulsi herbal tea",subtitle:"Warm · Unsweetened",portion:"1 cup",calories:5,protein:0,carbs:1,fat:0,recipe:{ingredients:["1 cup water","2 thin ginger slices","3–4 tulsi leaves"],steps:["Bring water to a gentle boil.","Add ginger and tulsi; simmer for 3–5 minutes.","Strain and serve warm without added sugar."]},image:"/images/ginger-tulsi-herbal-tea.png"},
    ...extraMealOptions.beverage
  ]
};


const hindiTranslations = {
  "Dashboard":"डैशबोर्ड","Feed":"फ़ीड","Settings":"सेटिंग्स","Language":"भाषा","Log out":"लॉग आउट",
  "Choose your preferred Indian language for REVIVE.":"REVIVE के लिए अपनी पसंदीदा भारतीय भाषा चुनें।",
  "Feeling good":"अच्छा महसूस कर रहे हैं","Your profile":"आपकी प्रोफ़ाइल","Age not added":"उम्र नहीं जोड़ी गई",
  "Edit profile":"प्रोफ़ाइल संपादित करें","Complete profile":"प्रोफ़ाइल पूरी करें","WEIGHT":"वज़न","HEIGHT":"लंबाई","BLOOD GROUP":"ब्लड ग्रुप",
  "Add height & weight":"लंबाई और वज़न जोड़ें","Underweight":"कम वज़न","Healthy":"स्वस्थ","Overweight":"अधिक वज़न","Obesity":"मोटापा",
  "Diet":"आहार","Veg":"शाकाहारी","Eggetarian":"अंडा शाकाहारी","Non-Veg":"मांसाहारी","This week":"इस सप्ताह",
  "Monday":"सोमवार","Tuesday":"मंगलवार","Wednesday":"बुधवार","Thursday":"गुरुवार","Friday":"शुक्रवार","Saturday":"शनिवार","Sunday":"रविवार",
  "Mon":"सोम","Tue":"मंगल","Wed":"बुध","Thu":"गुरु","Fri":"शुक्र","Sat":"शनि","Sun":"रवि",
  "Daily macros":"दैनिक पोषण","Calories":"कैलोरी","Protein":"प्रोटीन","Meals selected":"चुने गए भोजन",
  "Target: ~":"लक्ष्य: लगभग ","Target: ":"लक्ष्य: ","kcal":"किलो कैलोरी","Add age, gender, height & weight in profile":"प्रोफ़ाइल में उम्र, लिंग, लंबाई और वज़न जोड़ें",
  "Add weight in profile":"प्रोफ़ाइल में वज़न जोड़ें",
  "Breakfast":"नाश्ता","Lunch":"दोपहर का भोजन","Dinner":"रात का भोजन","Snacks":"हल्का नाश्ता","Beverages":"पेय पदार्थ",
  "Between meals":"भोजन के बीच","Throughout the day":"दिनभर","Suggest Meal":"भोजन सुझाएँ","Create Your Own Meal":"अपना भोजन बनाएँ",
  "Use Available Ingredients":"मौजूद सामग्री इस्तेमाल करें","View recipe":"रेसिपी देखें","Hide recipe":"रेसिपी छिपाएँ",
  "Ingredients":"सामग्री","Preparation":"बनाने की विधि","CONTAINS EGG":"अंडा शामिल है","NON-VEG":"मांसाहारी","VEG":"शाकाहारी",
  "What ingredients do you have?":"आपके पास कौन-सी सामग्री है?","Find matching meal ideas":"मिलते-जुलते भोजन खोजें",
  "Meal ideas based on your ingredients":"आपकी सामग्री के अनुसार भोजन के सुझाव",
  "No close match in the current meal list. Try a main ingredient such as oats, dal, rice, paneer, egg or chicken.":"मौजूदा सूची में मिलता-जुलता भोजन नहीं मिला। ओट्स, दाल, चावल, पनीर, अंडा या चिकन जैसी मुख्य सामग्री आज़माएँ।",
  "Meal name":"भोजन का नाम","Serving size":"परोसने की मात्रा","Calories (kcal)":"कैलोरी (किलो कैलोरी)","Protein (g)":"प्रोटीन (ग्राम)","Carbs (g)":"कार्बोहाइड्रेट (ग्राम)","Fat (g)":"वसा (ग्राम)",
  "Add to Breakfast":"नाश्ते में जोड़ें","Add to Lunch":"दोपहर के भोजन में जोड़ें","Add to Dinner":"रात के भोजन में जोड़ें","Add to Snacks":"हल्के नाश्ते में जोड़ें","Add to Beverages":"पेय पदार्थों में जोड़ें",
  "Selected:":"चुना गया:","Mark completed":"पूरा हुआ चिह्नित करें","Remove":"हटाएँ",
  "Nutrition values are approximate per suggested serving and can vary by recipe, ingredients and portion size. These options are general ideas, not personalised medical diets.":"पोषण संबंधी मान सुझाई गई मात्रा के अनुमान हैं और रेसिपी, सामग्री तथा परोसने की मात्रा के अनुसार बदल सकते हैं। ये सामान्य सुझाव हैं, व्यक्तिगत चिकित्सीय आहार नहीं।",
  "PROFILE PHOTO":"प्रोफ़ाइल फ़ोटो","Adjust your photo":"अपनी फ़ोटो ठीक करें","Drag the square to choose exactly what appears in your circular profile.":"वर्ग को खींचकर चुनें कि आपकी गोल प्रोफ़ाइल में कौन-सा हिस्सा दिखेगा।",
  "DRAG TO REPOSITION":"जगह बदलने के लिए खींचें","Crop size":"क्रॉप का आकार","Cancel":"रद्द करें","Use this photo":"यह फ़ोटो इस्तेमाल करें",
  "Personal health profile":"व्यक्तिगत स्वास्थ्य प्रोफ़ाइल","Full name":"पूरा नाम","Enter full name":"पूरा नाम लिखें","Age":"उम्र","Years":"वर्ष","Gender":"लिंग",
  "Select gender":"लिंग चुनें","Male":"पुरुष","Female":"महिला","Other":"अन्य","Prefer not to say":"बताना नहीं चाहते",
  "Weight (kg)":"वज़न (किलो)","Height (cm)":"लंबाई (सेमी)","Blood group":"ब्लड ग्रुप","Select blood group":"ब्लड ग्रुप चुनें",
  "Your details are saved in this browser on this device. BMI is calculated from height and weight.":"आपकी जानकारी इसी डिवाइस के ब्राउज़र में सेव होती है। BMI की गणना लंबाई और वज़न से होती है।",
  "Save profile":"प्रोफ़ाइल सेव करें","Your health reports":"आपकी स्वास्थ्य रिपोर्ट","Add lab reports and keep your health records together.":"लैब रिपोर्ट जोड़ें और अपने स्वास्थ्य रिकॉर्ड एक जगह रखें।",
  "Add report":"रिपोर्ट जोड़ें","New report? Bring it to REVIVE.":"नई रिपोर्ट? इसे REVIVE में जोड़ें।",
  "Upload a PDF or image. Report extraction, explanations and comparisons will be enabled here.":"PDF या इमेज अपलोड करें। यहाँ रिपोर्ट से जानकारी निकालने, समझाने और तुलना करने की सुविधा मिलेगी।",
  "Selected:":"चुना गया:","LIFESTYLE & HEALTHY AGEING":"जीवनशैली और स्वस्थ बुढ़ापा","Lifestyle & healthy ageing":"जीवनशैली और स्वस्थ उम्र बढ़ना",
  "A holistic view of the everyday factors that shape your wellbeing.":"आपकी सेहत को प्रभावित करने वाले रोज़मर्रा के पहलुओं की समग्र जानकारी।",
  "Current lifestyle":"वर्तमान जीवनशैली","Activity, sleep, nutrition, hydration and daily habits.":"गतिविधि, नींद, पोषण, पानी और रोज़मर्रा की आदतें।",
  "Healthy ageing insights":"स्वस्थ उम्र बढ़ने की जानकारी","Understand modifiable risk factors and areas to focus on.":"बदले जा सकने वाले जोखिमों और ध्यान देने योग्य पहलुओं को समझें।",
  "Longevity insights":"दीर्घायु संबंधी जानकारी","Evidence-based population insights, not a lifespan countdown.":"शोध पर आधारित जनसंख्या संबंधी जानकारी, जीवनकाल की उलटी गिनती नहीं।",
  "COMING SOON":"जल्द आ रहा है","Your personal action plan":"आपकी व्यक्तिगत कार्य योजना",
  "Small, practical steps that support healthier everyday routines.":"स्वस्थ दिनचर्या के लिए छोटे और व्यावहारिक कदम।",
  "Your weekly health goals":"आपके साप्ताहिक स्वास्थ्य लक्ष्य","Activity, sleep, nutrition and preventive-care goals will be organized here.":"गतिविधि, नींद, पोषण और बचाव संबंधी स्वास्थ्य लक्ष्य यहाँ व्यवस्थित होंगे।",
  "Movement & mobility":"चलना-फिरना और गतिशीलता","Balanced nutrition":"संतुलित पोषण","Sleep & hydration":"नींद और पानी","Preventive checkups":"निवारक जाँच",
  "Health trends & progress":"स्वास्थ्य के रुझान और प्रगति","Follow changes in your health indicators over time.":"समय के साथ अपने स्वास्थ्य संकेतकों में बदलाव देखें।",
  "Your health timeline":"आपकी स्वास्थ्य समयरेखा","Compare measurements and reports over time to understand what is changing.":"बदलाव समझने के लिए समय के साथ माप और रिपोर्ट की तुलना करें।",
  "WEIGHT ":"वज़न ","BLOOD PRESSURE ":"ब्लड प्रेशर ","BLOOD SUGAR ":"ब्लड शुगर ","CHOLESTEROL ":"कोलेस्ट्रॉल ",
  "Your progress charts will appear when data is available.":"डेटा उपलब्ध होने पर आपकी प्रगति के चार्ट यहाँ दिखेंगे।",
  "More ways REVIVE can help":"REVIVE की मदद के और तरीके","Additional tools designed around the needs of healthy ageing.":"स्वस्थ उम्र बढ़ने की ज़रूरतों के लिए बनाए गए अतिरिक्त टूल।",
  "Medication reminders":"दवाइयों की याद दिलाना","Keep track of prescribed medicine schedules.":"डॉक्टर द्वारा बताई गई दवाइयों का समय याद रखें।",
  "Keep screening and follow-up reminders in one place.":"स्क्रीनिंग और फ़ॉलो-अप की याद दिलाने वाली सूचनाएँ एक जगह रखें।",
  "Cognitive wellness":"मानसिक और संज्ञानात्मक स्वास्थ्य","Explore memory activities and cognitive wellbeing.":"याददाश्त से जुड़ी गतिविधियाँ और मानसिक स्वास्थ्य बेहतर बनाएँ।",
  "Mobility & fall prevention":"गतिशीलता और गिरने से बचाव","Support balance, strength and safe movement.":"संतुलन, ताकत और सुरक्षित गतिविधि को बढ़ावा दें।",
  "AI health assistant":"AI स्वास्थ्य सहायक","Ask questions about reports, nutrition and healthy habits.":"रिपोर्ट, पोषण और स्वस्थ आदतों के बारे में सवाल पूछें।",
  "Family & caregiver access":"परिवार और देखभालकर्ता की पहुँच","Share selected health updates with trusted people.":"चुने हुए स्वास्थ्य अपडेट भरोसेमंद लोगों के साथ साझा करें।",
  "KNOWLEDGE & DISCOVERY":"ज्ञान और नई जानकारी","Research feed":"रिसर्च फ़ीड","A space for evidence, discoveries and updates that support healthier ageing.":"स्वस्थ उम्र बढ़ने में मददगार शोध, खोजों और अपडेट की जगह।",
  "Latest updates":"नवीनतम अपडेट","Research and data stories, all in one place.":"शोध और डेटा से जुड़ी जानकारी, एक ही जगह।","ALL UPDATES":"सभी अपडेट",
  "A FRESH START":"एक नई शुरुआत","Your feed is taking a breath.":"आपकी फ़ीड अभी तैयार हो रही है।",
  "There are no updates yet. When research, datasets and new insights are added, they’ll find a home here.":"अभी कोई अपडेट नहीं है। शोध, डेटासेट और नई जानकारी जुड़ने पर वे यहाँ दिखाई देंगे।",
  "GOOD THINGS ARE GROWING":"अच्छी चीज़ें आगे बढ़ रही हैं",
  "Main navigation":"मुख्य नेविगेशन","Live well.":"स्वस्थ रहें।","Age well.":"अच्छी उम्र जिएँ।",
  "Designed for the golden years. A thoughtful approach to healthier living, everyday wellbeing, and ageing well.":"जीवन के सुनहरे वर्षों के लिए। स्वस्थ जीवन, रोज़मर्रा की सेहत और बेहतर उम्र बढ़ने का एक सोच-समझकर बनाया गया तरीका।",
  "Get started":"शुरू करें","Log in":"लॉग इन","Create your account":"अपना खाता बनाएँ","Welcome back":"वापसी पर स्वागत है",
  "Choose account action":"खाते का विकल्प चुनें","Sign up":"साइन अप","Your name":"आपका नाम","Email address":"ईमेल पता","Password":"पासवर्ड",
  "Enter your password":"अपना पासवर्ड दर्ज करें","Create account":"खाता बनाएँ","For testing, use the demo password 12345.":"टेस्ट करने के लिए डेमो पासवर्ड 12345 इस्तेमाल करें।",
  "OR CONTINUE WITH":"या इसके साथ जारी रखें","Continue with Google":"Google के साथ जारी रखें","Close":"बंद करें",
  "Take a photo":"फ़ोटो लें","Choose from device":"डिवाइस से चुनें","Remove photo":"फ़ोटो हटाएँ","Capture photo":"फ़ोटो कैप्चर करें",
  "Could not read this image. Please try another file.":"यह इमेज पढ़ी नहीं जा सकी। कोई दूसरी फ़ाइल चुनें।",
  "Please choose an image file.":"कृपया इमेज फ़ाइल चुनें।","Choose an image smaller than 2.5 MB.":"2.5 MB से छोटी इमेज चुनें।",
  "Could not save this photo. Try again with a smaller image.":"यह फ़ोटो सेव नहीं हो सकी। छोटी इमेज के साथ फिर कोशिश करें।",
  "Could not save this crop. Try choosing a smaller image.":"यह क्रॉप सेव नहीं हो सका। छोटी इमेज चुनकर देखें।",
  "Camera is still starting. Try again in a moment.":"कैमरा शुरू हो रहा है। थोड़ी देर बाद फिर कोशिश करें।",
  "No camera was found on this device.":"इस डिवाइस पर कैमरा नहीं मिला।",
  "Could not open the camera. Check that it is connected and not being used by another app.":"कैमरा नहीं खुल सका। जाँचें कि वह जुड़ा है और किसी अन्य ऐप में इस्तेमाल नहीं हो रहा।",
  "Camera permission was blocked. Allow camera access in your browser settings and try again.":"कैमरे की अनुमति नहीं मिली। ब्राउज़र सेटिंग्स में कैमरा एक्सेस की अनुमति देकर फिर कोशिश करें।",
  "Camera access needs HTTPS or localhost. Open REVIVE on localhost or a secure connection.":"कैमरा इस्तेमाल करने के लिए HTTPS या localhost ज़रूरी है। REVIVE को localhost या सुरक्षित कनेक्शन पर खोलें।",
  "Vegetable poha + peanuts":"सब्ज़ियों वाला पोहा और मूँगफली","Moong dal chilla + mint chutney":"मूँग दाल चीला और पुदीने की चटनी","Idli + sambar":"इडली और सांभर","Paneer bhurji + whole-wheat roti":"पनीर भुर्जी और गेहूँ की रोटी","Vegetable oats upma":"सब्ज़ियों का ओट्स उपमा","Besan chilla + curd":"बेसन चीला और दही","Masala omelette + wholegrain toast":"मसाला ऑमलेट और होल-ग्रेन टोस्ट","Egg bhurji + roti":"अंडा भुर्जी और रोटी","Vegetable poha + boiled egg":"सब्ज़ियों का पोहा और उबला अंडा","Egg dosa + sambar":"अंडा डोसा और सांभर","Chicken breakfast wrap":"चिकन ब्रेकफ़ास्ट रैप","Chicken vegetable sandwich":"चिकन और सब्ज़ियों का सैंडविच","Light chicken keema + roti":"हल्का चिकन कीमा और रोटी","Grilled fish + vegetable toast":"ग्रिल्ड मछली और सब्ज़ियों वाला टोस्ट","Oats with milk, fruit and nuts":"दूध, फल और मेवों के साथ ओट्स","Chicken dosa roll":"चिकन डोसा रोल","Dal + roti + seasonal sabzi":"दाल, रोटी और मौसमी सब्ज़ी","Rajma + rice":"राजमा और चावल","Chole + whole-wheat roti":"छोले और गेहूँ की रोटी","Palak paneer + roti":"पालक पनीर और रोटी","Vegetable khichdi + curd":"सब्ज़ियों की खिचड़ी और दही","Egg curry + rice":"अंडा करी और चावल","Egg bhurji + roti + salad":"अंडा भुर्जी, रोटी और सलाद","Vegetable egg pulao + raita":"सब्ज़ियों वाला एग पुलाव और रायता","Egg masala + millet roti":"अंडा मसाला और बाजरे की रोटी","Chicken + rice + vegetables":"चिकन, चावल और सब्ज़ियाँ","Chicken curry + roti":"चिकन करी और रोटी","Fish curry + rice":"मछली करी और चावल","Chicken pulao + raita":"चिकन पुलाव और रायता","Millet roti + dal + seasonal sabzi":"बाजरे की रोटी, दाल और मौसमी सब्ज़ी","Grilled paneer + vegetables":"ग्रिल्ड पनीर और सब्ज़ियाँ","Vegetable soup + soft whole-wheat roti":"सब्ज़ियों का सूप और नरम गेहूँ की रोटी","Tofu and vegetable bowl":"टोफू और सब्ज़ियों का बाउल","Curd rice + cucumber":"दही चावल और खीरा","Chicken stew + soft chapati":"चिकन स्टू और नरम चपाती","Homemade baked chicken cutlet":"घर पर बना बेक्ड चिकन कटलेट","Moong dal khichdi + curd":"मूँग दाल की खिचड़ी और दही","Dal + soft roti + sabzi":"दाल, नरम रोटी और सब्ज़ी","Vegetable daliya":"सब्ज़ियों का दलिया","Palak dal + rice":"पालक दाल और चावल","Egg curry + soft roti":"अंडा करी और नरम रोटी","Vegetable egg rice":"सब्ज़ियों वाला एग राइस","Chicken soup + whole-wheat toast":"चिकन सूप और होल-व्हीट टोस्ट","Grilled fish + vegetables":"ग्रिल्ड मछली और सब्ज़ियाँ","Light chicken curry + roti":"हल्की चिकन करी और रोटी","Fish curry + small rice portion":"मछली करी और थोड़े चावल","Roasted makhana":"भुने हुए मखाने","Roasted chana":"भुना चना","Mixed sprouts chaat":"मिक्स स्प्राउट्स चाट","Seasonal fruit + nuts":"मौसमी फल और मेवे","Vegetable whole-wheat sandwich":"सब्ज़ियों वाला होल-व्हीट सैंडविच","Steamed dhokla":"स्टीम्ड ढोकला","Boiled eggs":"उबले अंडे","Egg chaat":"अंडा चाट","Mini egg sandwich":"मिनी एग सैंडविच","Chicken tikka bites":"चिकन टिक्का बाइट्स","Homemade chicken soup":"घर का बना चिकन सूप","Grilled fish bites":"ग्रिल्ड मछली के टुकड़े","Salted mint chaas":"नमकीन पुदीना छाछ","Plain milk":"सादा दूध","Fresh coconut water":"ताज़ा नारियल पानी","Unsweetened lemon water":"बिना चीनी का नींबू पानी","Plain unsweetened lassi":"बिना चीनी की सादी लस्सी","Ginger-tulsi herbal tea":"अदरक-तुलसी की हर्बल चाय",
  "Light · Fiber-rich":"हल्का · फाइबर से भरपूर","Protein-rich · Vegetarian":"प्रोटीन से भरपूर · शाकाहारी","Steamed · Balanced":"भाप में पका · संतुलित","Protein-containing · Savoury":"प्रोटीन युक्त · नमकीन","Protein-rich · Egg":"प्रोटीन से भरपूर · अंडा","Balanced · Egg":"संतुलित · अंडा","High-protein · Non-veg":"ज़्यादा प्रोटीन · मांसाहारी","Lean protein · Non-veg":"कम वसा वाला प्रोटीन · मांसाहारी","Protein-rich · Non-veg":"प्रोटीन से भरपूर · मांसाहारी","Everyday balanced plate · Veg":"रोज़ का संतुलित भोजन · शाकाहारी","Plant protein · Fiber-rich":"वनस्पति प्रोटीन · फाइबर से भरपूर","Plant protein · Traditional":"वनस्पति प्रोटीन · पारंपरिक","Protein · Calcium · Veg":"प्रोटीन · कैल्शियम · शाकाहारी","Comforting · Easy to digest":"हल्का और सुपाच्य","Whole grains · Veg":"साबुत अनाज · शाकाहारी","Whole grains · Egg":"साबुत अनाज · अंडा","Light · Veg":"हल्का · शाकाहारी","Plant protein · Veg":"वनस्पति प्रोटीन · शाकाहारी","Cooling · Vegetarian":"ठंडक देने वाला · शाकाहारी","Balanced · Non-veg":"संतुलित · मांसाहारी","Balanced · Home-style":"संतुलित · घर जैसा भोजन","Iron-containing greens · Veg":"आयरन युक्त हरी सब्ज़ियाँ · शाकाहारी","Simple · Egg":"सादा · अंडा","Light · Protein-rich · Non-veg":"हल्का · प्रोटीन से भरपूर · मांसाहारी","Home-style · Non-veg":"घर जैसा भोजन · मांसाहारी","Light · Crunchy · Veg":"हल्का · कुरकुरा · शाकाहारी","Plant protein · Fiber":"वनस्पति प्रोटीन · फाइबर","Plant protein · Fresh":"वनस्पति प्रोटीन · ताज़ा","Fiber · Healthy fats":"फाइबर · अच्छे वसा","Filling · Vegetarian":"पेट भरने वाला · शाकाहारी","Steamed · Vegetarian":"भाप में पका · शाकाहारी","Protein · Egg":"प्रोटीन · अंडा","Hydrating · Unsweetened":"पानी की कमी दूर करे · बिना चीनी","Calcium · Protein":"कैल्शियम · प्रोटीन","Naturally refreshing":"प्राकृतिक रूप से ताज़गी देने वाला","Refreshing · No added sugar":"ताज़गी भरा · बिना अतिरिक्त चीनी","Curd-based · Calcium":"दही से बना · कैल्शियम","Warm · Unsweetened":"गर्म · बिना चीनी",
  "Add":"जोड़ें","Edit":"संपादित करें","Save":"सेव करें"
};
const translateHindiText = (value, language) => {
  if (language === "hi") return hindiTranslations[value] || value;
  if (language === "en") {
    const english = Object.entries(hindiTranslations).find(([, hindi]) => hindi === value)?.[0];
    return english || value;
  }
  return value;
};

function App({ user: externalUser }) {
  const [demoUser, setDemoUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('revive-demo-user') || 'null'); }
    catch { return null; }
  });
  const user = externalUser || demoUser;
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState("dashboard");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const settingsContainerRef = useRef(null);
  const [language, setLanguage] = useState(() => localStorage.getItem("revive-language") || "en");
  const [authMode, setAuthMode] = useState(null);
  const [feed, setFeed] = useState([]);
  const [metrics, setMetrics] = useState([]);
  const [apiStatus, setApiStatus] = useState("checking");
  const [selectedReport, setSelectedReport] = useState("");
  const emptyProfile = { name: user?.name || "", age: "", gender: "", weight: "", height: "", bloodGroup: "", conditions: "", medications: "", allergies: "" };
  const [profile, setProfile] = useState(() => {
    try { return { ...emptyProfile, ...JSON.parse(localStorage.getItem("revive-health-profile") || "{}") }; }
    catch { return emptyProfile; }
  });
  const [profileDraft, setProfileDraft] = useState(profile);
  const [editingProfile, setEditingProfile] = useState(false);
  const dietDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const todayDietDay = (new Date().getDay() + 6) % 7;
  const [selectedDietDay, setSelectedDietDay] = useState(todayDietDay);
  const [dailyStepGoal, setDailyStepGoal] = useState(() => Number(localStorage.getItem("revive-daily-step-goal")) || 6000);
  const [dietPreferences, setDietPreferences] = useState(["all"]);
  const toggleDietPreference = (preference) => setDietPreferences(current => {
    if (preference === "all") return ["all"];
    const selected = current.includes("all") ? [] : [...current];
    if (selected.includes(preference)) {
      if (selected.length === 1) return current;
      const remaining = selected.filter(item => item !== preference);
      return remaining.length ? remaining : current;
    }
    const updated = [...selected, preference];
    if (updated.includes("nonveg") && !updated.includes("egg")) updated.push("egg");
    if (updated.includes("veg") && updated.includes("egg") && updated.includes("nonveg")) return ["all"];
    return updated;
  });
  const [mealModes, setMealModes] = useState({});
  const [openRecipes, setOpenRecipes] = useState({});
  const [ingredientDrafts, setIngredientDrafts] = useState({});
  const [ingredientSearches, setIngredientSearches] = useState({});
  const [ingredientGenerated, setIngredientGenerated] = useState({});
  const [ingredientConversations, setIngredientConversations] = useState({});
  const [ingredientLoading, setIngredientLoading] = useState({});
  const [ingredientErrors, setIngredientErrors] = useState({});
  const generateMealFromIngredients = async (mealKey) => {
    const ingredients = (ingredientDrafts[mealKey] || "").trim();
    if (!ingredients) { setIngredientErrors(v => ({...v,[mealKey]:"Enter a message first."})); return; }
    if (/^(hi|hello|heelo|hlo|hey|hii|heyy|gm|good morning|goodmorning|good afternoon|good evening)(?:\s+luu)?[!.,\s]*$/i.test(ingredients)) {
      const greetings = {
        breakfast: "Good morning! ☀️ What are you thinking for breakfast today? Tell me what you have, and I’ll help you make something delicious.",
        lunch: "Hello! 🌿 What are you thinking for lunch today? Tell me what ingredients you have, and we’ll plan something tasty.",
        dinner: "Good evening! 🌙 What are you thinking for dinner today? Share what you have, and I’ll suggest something nourishing.",
        snacks: "Hey there! ✨ Thinking of a snack? Tell me what you have in the kitchen, and I’ll find you a tasty idea.",
        beverage: "Hello! 🥤 In the mood for a drink? Tell me what ingredients you have, and I’ll suggest something refreshing."
      };
      setIngredientConversations(v => ({...v,[mealKey]:[...(v[mealKey]||[]),{role:"user",text:ingredients},{role:"greeting",text:greetings[mealKey] || greetings.breakfast}]}));
      setIngredientDrafts(v => ({...v,[mealKey]:""}));
      setIngredientErrors(v => ({...v,[mealKey]:""}));
      return;
    }
    setIngredientLoading(v => ({...v,[mealKey]:true}));
    setIngredientErrors(v => ({...v,[mealKey]:""}));
    setIngredientConversations(v => ({...v,[mealKey]:[...(v[mealKey]||[]),{role:"user",text:ingredients}]}));
    try {
      const response = await fetch("/api/recipes/from-ingredients", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({ingredients,mealType:mealKey,dietPreference:dietPreferences.includes("all")?"all":dietPreferences.join(", ")})});
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not generate a recipe. Please try again.");
      if (data.message) {
        setIngredientConversations(v => ({...v,[mealKey]:[...(v[mealKey]||[]),{role:"greeting",text:data.message}]}));
        setIngredientDrafts(v => ({...v,[mealKey]:""}));
        return;
      }
      setIngredientGenerated(v => ({...v,[mealKey]:data.recipe}));
      setIngredientDrafts(v => ({...v,[mealKey]:""}));
      setIngredientConversations(v => ({...v,[mealKey]:[...(v[mealKey]||[]),{role:"luu",recipe:data.recipe}]}));
    } catch (error) {
      setIngredientErrors(v => ({...v,[mealKey]:error.message || "Something went wrong. Please try again."}));
    } finally {
      setIngredientLoading(v => ({...v,[mealKey]:false}));
    }
  };
  const setMealMode = (key, mode) => setMealModes(current => ({ ...current, [key]: mode }));
  const [customMealDrafts, setCustomMealDrafts] = useState({});
  const [weeklyDiet, setWeeklyDiet] = useState(() => {
    try { return JSON.parse(localStorage.getItem("revive-weekly-diet") || "{}"); }
    catch { return {}; }
  });
  const selectedDayMeals = weeklyDiet[selectedDietDay] || {};
  const mealKeys = ["breakfast","lunch","dinner","snacks","beverage"];
  const mealsSelected = mealKeys.filter(key=>!!selectedDayMeals[key]?.id).length;
  const selectedMealCalories = mealKeys.reduce((sum,key)=>sum+(selectedDayMeals[key]?.id ? (Number(selectedDayMeals[key]?.calories)||0) : 0),0);
  const selectedMealProtein = mealKeys.reduce((sum,key)=>sum+(selectedDayMeals[key]?.id ? (Number(selectedDayMeals[key]?.protein)||0) : 0),0);
  const dailyCalories = mealsSelected > 0 ? selectedMealCalories + (selectedDayMeals.luuRecipes || []).reduce((sum,recipe)=>sum+(Number(recipe.calories)||0),0) : 0;
  const dailyProtein = mealsSelected > 0 ? selectedMealProtein + (selectedDayMeals.luuRecipes || []).reduce((sum,recipe)=>sum+(Number(recipe.protein)||0),0) : 0;
  const profileWeight = Number(profile.weight);
  const profileHeight = Number(profile.height);
  const profileAge = Number(profile.age);
  const validProfileForTargets = profileWeight>0 && profileHeight>0 && profileAge>0 && profileAge<=120 && ["Male","Female"].includes(profile.gender);
  const bmrEstimate = validProfileForTargets
    ? (10*profileWeight + 6.25*profileHeight - 5*profileAge + (profile.gender==="Male" ? 5 : -161))
    : null;
  const maintenanceCalories = bmrEstimate ? Math.round(bmrEstimate*1.2) : null;
  const proteinTarget = profileWeight>0 ? Math.ceil(profileWeight*(profileAge>=65 ? 1 : 0.8)) : null;
  const calorieDifference = maintenanceCalories ? Math.abs(dailyCalories-maintenanceCalories) : null;
  const calorieValueStatus = maintenanceCalories
    ? (calorieDifference<=Math.max(25,maintenanceCalories*0.02) ? "good" : calorieDifference<=300 ? "warning" : dailyCalories>maintenanceCalories ? "high" : "low")
    : "unknown";
  const proteinStatus = proteinTarget ? (dailyProtein>=proteinTarget ? "good" : "low") : "unknown";
  const [macroBoostersOpen, setMacroBoostersOpen] = useState(false);
  const calorieGap = maintenanceCalories ? Math.max(0, maintenanceCalories - dailyCalories) : 0;
  const proteinGap = proteinTarget ? Math.max(0, proteinTarget - dailyProtein) : 0;
  const canShowMacroBoosters = !!maintenanceCalories || !!proteinTarget;
  const macroFillerOptions = [
    { id:"curd-bowl", name:"Plain curd", portion:"200 g bowl", calories:120, protein:7, diets:["veg","egg","nonveg"], helps:["protein","calories"] },
    { id:"roasted-chana", name:"Roasted chana", portion:"50 g handful", calories:190, protein:10, diets:["veg","egg","nonveg"], helps:["protein","calories"] },
    { id:"paneer-bites", name:"Paneer", portion:"50 g", calories:132, protein:9, diets:["veg","egg","nonveg"], helps:["protein","calories"] },
    { id:"milk-glass", name:"Milk", portion:"250 ml glass", calories:150, protein:8, diets:["veg","egg","nonveg"], helps:["protein","calories"] },
    { id:"boiled-eggs", name:"Boiled eggs", portion:"2 eggs", calories:144, protein:12, diets:["egg","nonveg"], helps:["protein","calories"] },
    { id:"chicken-bites", name:"Cooked chicken", portion:"75 g", calories:125, protein:23, diets:["nonveg"], helps:["protein"] },
    { id:"banana-nuts", name:"Banana with nuts", portion:"1 banana + 15 g nuts", calories:190, protein:4, diets:["veg","egg","nonveg"], helps:["calories"] },
    { id:"peanut-chikki", name:"Peanut chikki", portion:"1 small piece (30 g)", calories:160, protein:5, diets:["veg","egg","nonveg"], helps:["calories"] }
  ];
  const activeDietTypes = dietPreferences.includes("all") ? ["veg","egg","nonveg"] : dietPreferences;
  const hasMacroGap = proteinGap > 0 || calorieGap > Math.max(25, (maintenanceCalories || 0) * 0.02);
  const visibleMacroFillers = macroFillerOptions.filter(item =>
    activeDietTypes.some(type => item.diets.includes(type)) &&
    (!hasMacroGap || (proteinGap > 0 && item.helps.includes("protein")) || (calorieGap > Math.max(25, (maintenanceCalories || 0) * 0.02) && item.helps.includes("calories")))
  );
  const addMacroFiller = (item) => {
    const id = `macro-filler-${item.id}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    setWeeklyDiet(current => {
      const day = current[selectedDietDay] || {};
      const luuRecipes = day.luuRecipes || [];
      return { ...current, [selectedDietDay]: { ...day, luuRecipes: [...luuRecipes, { id, fillerId:item.id, title:item.name, subtitle:item.portion, calories:item.calories, protein:item.protein }] } };
    });
  };
  const removeMacroFiller = (item) => {
    setWeeklyDiet(current => {
      const day = current[selectedDietDay] || {};
      const luuRecipes = [...(day.luuRecipes || [])];
      const index = luuRecipes.map(recipe => recipe.fillerId).lastIndexOf(item.id);
      if (index !== -1) luuRecipes.splice(index, 1);
      return { ...current, [selectedDietDay]: { ...day, luuRecipes } };
    });
  };
  const isMacroFillerAdded = (item) => (selectedDayMeals.luuRecipes || []).some(recipe => recipe.fillerId === item.id);
  const updateDietMeal = (meal, field, value) => {
    setWeeklyDiet(current => {
      const day = current[selectedDietDay] || {};
      const previous = day[meal];
      const nextMeal = field === "selection"
        ? value
        : { ...(typeof previous === "string" ? { description: previous } : (previous || {})), [field]: value };
      return { ...current, [selectedDietDay]: { ...day, [meal]: nextMeal } };
    });
  };
  const isLuuRecipeAdded = (id) => (selectedDayMeals.luuRecipes || []).some(recipe => recipe.id === id);
  const toggleLuuRecipe = (meal, recipe, id) => {
    setWeeklyDiet(current => {
      const day = current[selectedDietDay] || {};
      const added = day.luuRecipes || [];
      const exists = added.some(item => item.id === id);
      const next = exists ? added.filter(item => item.id !== id) : [...added, { ...recipe, id, sourceMeal: meal }];
      return { ...current, [selectedDietDay]: { ...day, luuRecipes: next } };
    });
  };
  useEffect(() => {
    try { localStorage.setItem("revive-weekly-diet", JSON.stringify(weeklyDiet)); } catch {}
  }, [weeklyDiet]);
  const [avatarMenuOpen, setAvatarMenuOpen] = useState(false);
  const updateLanguage = (code) => { setLanguage(code); localStorage.setItem("revive-language", code); document.documentElement.lang = "en"; document.documentElement.setAttribute("translate", "yes"); };
  // Keep the first-render English strings across language changes so switching
  // back to English never treats an already-translated string as the source.
  const originalNodesRef = useRef(new WeakMap());
  const originalAttributesRef = useRef(new WeakMap());
  useEffect(() => {
    document.documentElement.lang = "en";
    document.documentElement.setAttribute("translate", "yes");
    const originalNodes = originalNodesRef.current;
    const originalAttributes = originalAttributesRef.current;
    const cache = new Map();
    let active = true;
    let applying = false;

    const translateText = async (source) => {
      if (language === "en") return source;
      if (language === "hi") return hindiTranslations[source] || source;
      const key = language + "::" + source;
      if (cache.has(key)) return cache.get(key);
      try {
        const url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=" + encodeURIComponent(language) + "&dt=t&q=" + encodeURIComponent(source);
        const response = await fetch(url);
        if (!response.ok) return source;
        const data = await response.json();
        const result = Array.isArray(data?.[0]) ? data[0].map(part => part?.[0] || "").join("") : source;
        cache.set(key, result || source);
        return result || source;
      } catch {
        return source;
      }
    };

    const translatePage = async () => {
      if (applying || !active) return;
      applying = true;
      const nodes = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        if (!node.nodeValue.trim() || node.parentElement?.closest(".recipe-open")) continue;
        if (!originalNodes.has(node)) originalNodes.set(node, node.nodeValue);
        nodes.push(node);
      }
      const attributes = [];
      document.querySelectorAll("input[placeholder],textarea[placeholder],input[aria-label],button[aria-label],[title]").forEach(element => {
        if (element.closest(".recipe-open")) return;
        ["placeholder","aria-label","title"].forEach(attribute => {
          const value = element.getAttribute(attribute);
          if (value == null) return;
          let saved = originalAttributes.get(element);
          if (!saved) { saved = {}; originalAttributes.set(element, saved); }
          if (!(attribute in saved)) saved[attribute] = value;
          attributes.push({element, attribute, source: saved[attribute]});
        });
      });

      const jobs = [
        ...nodes.map(async textNode => {
          const source = originalNodes.get(textNode);
          const leading = source.match(/^\s*/)?.[0] || "";
          const trailing = source.match(/\s*$/)?.[0] || "";
          const content = source.slice(leading.length, source.length - trailing.length);
          const result = await translateText(content);
          const translatedValue = leading + result + trailing;
          if (active && textNode.isConnected && textNode.nodeValue !== translatedValue) textNode.nodeValue = translatedValue;
        }),
        ...attributes.map(async item => {
          const result = await translateText(item.source);
          if (active && item.element.isConnected && item.element.getAttribute(item.attribute) !== result) item.element.setAttribute(item.attribute, result);
        })
      ];
      await Promise.all(jobs);
      applying = false;
    };

    // Translate the mounted page once when the language changes. Do not
    // observe React's live DOM: rescanning and rewriting the whole page after
    // every state update makes selection controls lag and can desynchronise
    // React-managed text nodes from the rendered UI.
    translatePage();
    return () => { active = false; };
  }, [language]);
  useEffect(() => {
    if (!settingsOpen) return;
    const handleOutsideClick = event => {
      if (settingsContainerRef.current && !settingsContainerRef.current.contains(event.target)) setSettingsOpen(false);
    };
    document.addEventListener("pointerdown", handleOutsideClick);
    return () => document.removeEventListener("pointerdown", handleOutsideClick);
  }, [settingsOpen]);
  const [photoError, setPhotoError] = useState("");
  const [cameraStream, setCameraStream] = useState(null);
  const [cropImage, setCropImage] = useState("");
  const [cropRect, setCropRect] = useState(null);
  const [cropZoom, setCropZoom] = useState(72);
  const cropImageRef = useRef(null);
  const cropBoundsRef = useRef({ width: 0, height: 0 });
  const cropDragRef = useRef(null);
  const videoRef = useRef(null);
  const avatarMenuRef = useRef(null);
  useEffect(() => {
    if (!avatarMenuOpen) return;
    const handleOutsideClick = (event) => {
      if (avatarMenuRef.current && !avatarMenuRef.current.contains(event.target)) {
        setAvatarMenuOpen(false);
        setPhotoError("");
      }
    };
    document.addEventListener("pointerdown", handleOutsideClick);
    return () => document.removeEventListener("pointerdown", handleOutsideClick);
  }, [avatarMenuOpen]);
  useEffect(() => {
    if (videoRef.current && cameraStream) videoRef.current.srcObject = cameraStream;
    return () => cameraStream?.getTracks().forEach(track => track.stop());
  }, [cameraStream]);
  const startCamera = async () => {
    setPhotoError("");
    if (!navigator.mediaDevices?.getUserMedia) {
      setPhotoError("Camera access needs HTTPS or localhost. Open REVIVE on localhost or a secure connection.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
      setCameraStream(stream);
    } catch (error) {
      setPhotoError(error.name === "NotAllowedError" ? "Camera permission was blocked. Allow camera access in your browser settings and try again." : error.name === "NotFoundError" ? "No camera was found on this device." : "Could not open the camera. Check that it is connected and not being used by another app.");
    }
  };
  const captureCameraPhoto = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth) { setPhotoError("Camera is still starting. Try again in a moment."); return; }
    const canvas = document.createElement("canvas");
    const scale = Math.min(1, 1200 / video.videoWidth);
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);
    canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
    const photoDataUrl = canvas.toDataURL("image/jpeg", 0.82);
    try {
      const next = { ...profile, photoDataUrl };
      localStorage.setItem("revive-health-profile", JSON.stringify(next));
      setProfile(next);
      setCameraStream(null);
      setAvatarMenuOpen(false);
      setPhotoError("");
    } catch { setPhotoError("Could not save this photo. Try again with a smaller image."); }
  };
  const closeCamera = () => setCameraStream(null);
  const saveProfilePhoto = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) { setPhotoError("Please choose an image file."); setAvatarMenuOpen(true); return; }
    if (file.size > 2.5 * 1024 * 1024) { setPhotoError("Choose an image smaller than 2.5 MB."); setAvatarMenuOpen(true); return; }
    const reader = new FileReader();
    reader.onload = () => {
      setCropImage(String(reader.result || ""));
      setCropRect(null);
      setCropZoom(72);
      setAvatarMenuOpen(false);
      setPhotoError("");
    };
    reader.onerror = () => { setPhotoError("Could not read this image. Please try another file."); setAvatarMenuOpen(true); };
    reader.readAsDataURL(file);
  };
  const initialiseCrop = (event) => {
    const image = event.currentTarget;
    const width = image.clientWidth;
    const height = image.clientHeight;
    const size = Math.min(width, height) * (cropZoom / 100);
    cropBoundsRef.current = { width, height };
    setCropRect({ x: (width - size) / 2, y: (height - size) / 2, size });
  };
  const moveCropSelection = (event) => {
    if (!cropDragRef.current || !cropRect) return;
    const { width, height } = cropBoundsRef.current;
    const drag = cropDragRef.current;
    const x = Math.max(0, Math.min(width - cropRect.size, drag.originX + event.clientX - drag.startX));
    const y = Math.max(0, Math.min(height - cropRect.size, drag.originY + event.clientY - drag.startY));
    setCropRect(current => current ? { ...current, x, y } : current);
  };
  const resizeCropSelection = (value) => {
    setCropZoom(value);
    const { width, height } = cropBoundsRef.current;
    if (!width || !height) return;
    setCropRect(current => {
      const size = Math.min(width, height) * (value / 100);
      const centerX = current ? current.x + current.size / 2 : width / 2;
      const centerY = current ? current.y + current.size / 2 : height / 2;
      return { size, x: Math.max(0, Math.min(width - size, centerX - size / 2)), y: Math.max(0, Math.min(height - size, centerY - size / 2)) };
    });
  };
  const applyProfilePhotoCrop = () => {
    const image = cropImageRef.current;
    const rect = cropRect;
    const bounds = cropBoundsRef.current;
    if (!image || !rect || !bounds.width || !bounds.height) return;
    const scaleX = image.naturalWidth / bounds.width;
    const scaleY = image.naturalHeight / bounds.height;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const context = canvas.getContext("2d");
    context.drawImage(image, rect.x * scaleX, rect.y * scaleY, rect.size * scaleX, rect.size * scaleY, 0, 0, 512, 512);
    const photoDataUrl = canvas.toDataURL("image/jpeg", 0.86);
    try {
      const next = { ...profile, photoDataUrl };
      localStorage.setItem("revive-health-profile", JSON.stringify(next));
      setProfile(next);
      setCropImage("");
      setCropRect(null);
      setPhotoError("");
    } catch { setPhotoError("Could not save this crop. Try choosing a smaller image."); }
  };
  const cancelProfilePhotoCrop = () => { setCropImage(""); setCropRect(null); };
  const removeProfilePhoto = () => {
    const next = { ...profile, photoDataUrl: "" };
    setProfile(next);
    localStorage.setItem("revive-health-profile", JSON.stringify(next));
    setAvatarMenuOpen(false);
    setPhotoError("");
  };
  const bmiValue = Number(profile.weight) / ((Number(profile.height) / 100) ** 2);
  const hasValidBmi = Number(profile.weight) > 0 && Number(profile.height) > 0 && Number.isFinite(bmiValue);
  const bmi = hasValidBmi ? bmiValue.toFixed(1) : "—";
  const bmiCategory = !hasValidBmi ? "Add height & weight" : bmiValue < 18.5 ? "Underweight" : bmiValue < 25 ? "Healthy" : bmiValue < 30 ? "Overweight" : "Obesity";
  const bmiClass = !hasValidBmi ? "missing" : bmiValue < 18.5 ? "underweight" : bmiValue < 25 ? "healthy" : bmiValue < 30 ? "overweight" : "obesity";
  const saveProfile = (event) => {
    event.preventDefault();
    const next = { ...profileDraft };
    setProfile(next);
    localStorage.setItem("revive-health-profile", JSON.stringify(next));
    setEditingProfile(false);
  };

  useEffect(() => {
    Promise.all([
      fetch("/api/feed").then(r => { if (!r.ok) throw new Error("Feed unavailable"); return r.json(); }),
      fetch("/api/dashboard").then(r => { if (!r.ok) throw new Error("Dashboard unavailable"); return r.json(); }),
      fetch("/api/health").then(r => { if (!r.ok) throw new Error("API unavailable"); return r.json(); })
    ]).then(([feedData, dashboardData]) => {
      setFeed(feedData.items || []);
      setMetrics(dashboardData.metrics || []);
      setApiStatus("connected");
    }).catch(() => setApiStatus("offline"));
  }, []);

  if (!user) {
    return (
      <div className="app-shell landing-shell">
        <main className="main-area landing-main">
          <section className="landing-hero">
            <div className="landing-orb landing-orb-one"></div><div className="landing-orb landing-orb-two"></div>
            <div className="landing-content">
              <h1>Live well.<br/><em>Age well.</em></h1>
              <p className="landing-description">Designed for the golden years. A thoughtful approach to healthier living, everyday wellbeing, and ageing well.</p>
              <div className="landing-actions">
                <button className="cta" type="button" onClick={() => setAuthMode("signup")}>
                  <span className="hover-underline-animation">GET STARTED</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
              </div>
            </div>
            <div className="landing-image-panel" aria-hidden="true">
              <img src="/images/landing-image.webp" alt="" fetchPriority="high" />
              <span className="landing-sun-glow" />
              <img className="landing-cloud landing-cloud-large" src="/images/cloud.png" alt="" />
              <img className="landing-cloud landing-cloud-small" src="/images/cloud.png" alt="" />
              <img className="landing-cloud landing-cloud-third" src="/images/cloud.png" alt="" />
              <span className="landing-wind wind-one" />
              <span className="landing-wind wind-two" />
              <span className="landing-wind wind-three" />
              <span className="landing-leaf leaf-one" />
              <span className="landing-leaf leaf-two" />
              <span className="landing-leaf leaf-three" />
              <span className="landing-leaf leaf-four" />
              <span className="landing-leaf leaf-five" />
              <span className="landing-leaf leaf-six" />
              <span className="landing-leaf leaf-seven" />
              <span className="landing-leaf leaf-eight" />
            </div>
          </section>
          {authMode && <div className="landing-auth-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setAuthMode(""); }}>
<section className="landing-auth-card" role="dialog" aria-modal="true" aria-labelledby="landing-auth-title">
              <h2 id="landing-auth-title">{authMode === "signup" ? "Create your account" : "Welcome back"}</h2>
              <div className={`landing-auth-switch ${authMode === "signup" ? "is-signup" : "is-login"}`} role="group" aria-label="Choose account action">
                <button type="button" className={authMode === "login" ? "active" : ""} onClick={() => setAuthMode("login")}>Log in</button>
                <button type="button" className={authMode === "signup" ? "active" : ""} onClick={() => setAuthMode("signup")}>Sign up</button>
              </div>
              <form className="landing-auth-form" onSubmit={e => { e.preventDefault(); const form = new FormData(e.currentTarget); const email = String(form.get("email") || "").trim(); const password = String(form.get("password") || ""); const name = String(form.get("name") || "").trim(); if (password !== "12345") { setAuthError("For testing, use the demo password 12345."); return; } const demoAccount = { name: name || email.split("@")[0] || "REVIVE User", email }; localStorage.setItem("revive-demo-user", JSON.stringify(demoAccount)); setDemoUser(demoAccount); setAuthError(""); setAuthMode("signup"); }}>
                <div className={`landing-auth-name-field ${authMode === "signup" ? "is-visible" : ""}`} aria-hidden={authMode !== "signup"}><div><label>Full name<input name="name" type="text" placeholder="Your name" autoComplete="name" required={authMode === "signup"} disabled={authMode !== "signup"} tabIndex={authMode === "signup" ? 0 : -1} /></label></div></div>
                <label>Email address<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></label>
                <label>Password<input name="password" type="password" placeholder="Enter your password" autoComplete={authMode === "signup" ? "new-password" : "current-password"} required /></label>
                <button className="landing-auth-submit" type="submit">{authMode === "signup" ? "Create account" : "Log in"}</button>
                {authError && <p className="landing-auth-error" role="alert">{authError}</p>}
                <button className="landing-google-button" type="button">
                  <svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid" viewBox="0 0 256 262" className="landing-google-svg" aria-hidden="true">
                    <path fill="#4285F4" d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622 38.755 30.023 2.685.268c24.659-22.774 38.875-56.282 38.875-96.027"/>
                    <path fill="#34A853" d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055-34.523 0-63.824-22.773-74.269-54.25l-1.531.13-40.298 31.187-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1"/>
                    <path fill="#FBBC05" d="M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82 0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602l42.356-32.782"/>
                    <path fill="#EB4335" d="M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0 79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251"/>
                  </svg>
                  <span className="landing-google-text">Continue with Google</span>
                </button>
              </form>
            </section>
          </div>}
        </main>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <main className="main-area">
        <header className="topbar profile-topbar">
          <div className="topbar-profile">
            <div className="profile-avatar-wrap" ref={avatarMenuRef}>
              <button className="profile-avatar" type="button" onClick={() => { setAvatarMenuOpen(open => !open); setPhotoError(""); }} aria-label="Change profile photo" aria-expanded={avatarMenuOpen}>
                {profile.photoDataUrl ? <img src={profile.photoDataUrl} alt="Your profile"/> : <Icon name="users" size={25}/>}
                <span className="avatar-camera"><Icon name="plus" size={15}/></span>
              </button>
              {avatarMenuOpen && <div className="avatar-menu"><strong>Profile photo</strong>{cameraStream ? <div className="camera-panel"><video ref={videoRef} autoPlay playsInline muted/><div className="camera-actions"><button type="button" onClick={captureCameraPhoto}>Capture photo</button><button type="button" onClick={closeCamera}>Cancel</button></div></div> : <><button type="button" onClick={startCamera}><Icon name="camera" size={17}/> Take a photo</button><label><Icon name="plus" size={17}/> Choose from device<input type="file" accept="image/*" onChange={saveProfilePhoto}/></label>{profile.photoDataUrl && <button type="button" className="remove-photo-button" onClick={removeProfilePhoto}>Remove photo</button>}</>}{photoError && <small>{photoError}</small>}</div>}
            </div>
            <div className="topbar-profile-main">
              
              <h2>{profile.name || "Your profile"}{profile.gender && <span> · {profile.gender}</span>}</h2>
              <p>{profile.age ? `Age ${profile.age}` : "Age not added"}</p>
            </div>
            <div className="topbar-profile-stats">
              <div><span>WEIGHT</span><strong>{profile.weight || "—"} <small>kg</small></strong></div>
              <div><span>HEIGHT</span><strong>{profile.height || "—"} <small>cm</small></strong></div>
              <div><span>BMI</span><strong>{bmi}</strong><small className={`bmi-status ${bmiClass}`}>{bmiCategory}</small></div>
              <div><span>BLOOD GROUP</span><strong>{profile.bloodGroup || "—"}</strong></div>
            </div>
            <button className="cta profile-edit topbar-profile-edit" type="button" onClick={() => { setProfileDraft(profile); setEditingProfile(true); }}><span className="hover-underline-animation">{profile.name || profile.age ? "EDIT PROFILE" : "COMPLETE PROFILE"}</span></button>
          </div>
        </header>

        {activeTab === "dashboard" ? (
<section className="page-content dashboard-content">
<div className="page-heading-row dashboard-greeting"><div><h1>Feeling good<span className="greeting-name">{profile.name?.trim() ? `, ${profile.name.trim()}` : ""}</span>?</h1></div></div>

<section className="diet-section">
  <div className="dash-section-heading diet-heading-row"><div><h2>Diet</h2></div></div>
  <div className="week-strip-card">
    <div className="week-strip-heading">This week</div>
    <div className="week-strip-days">
      {Array.from({length:7},(_,index)=>{const today=new Date();const monday=new Date(today);monday.setDate(today.getDate()-((today.getDay()+6)%7));const date=new Date(monday);date.setDate(monday.getDate()+index);return <button type="button" className={`week-strip-day ${selectedDietDay===index?"active":""} ${date.toDateString()===today.toDateString()?"today":""}`} key={index} onClick={()=>setSelectedDietDay(index)} aria-pressed={selectedDietDay===index}><span>{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][index]}</span><strong>{date.getDate()}</strong></button>;})}
    </div>
  </div>
  <div className="daily-diet-editor">
    <div className="daily-diet-heading"><div><h3>{dietDays[selectedDietDay]}</h3></div><div className="diet-preference-switch" role="group" aria-label="Food preference"><button type="button" className={dietPreferences.includes("all")?"active all":"all"} onClick={()=>toggleDietPreference("all")} aria-pressed={dietPreferences.includes("all")}>All</button><button type="button" className={dietPreferences.includes("all") || dietPreferences.includes("veg")?"active veg":"veg"} onClick={()=>toggleDietPreference("veg")} aria-pressed={dietPreferences.includes("all") || dietPreferences.includes("veg")}>Veg</button><button type="button" className={dietPreferences.includes("all") || dietPreferences.includes("egg")?"active egg":"egg"} onClick={()=>toggleDietPreference("egg")} aria-pressed={dietPreferences.includes("all") || dietPreferences.includes("egg")}>Egg</button><button type="button" className={dietPreferences.includes("all") || dietPreferences.includes("nonveg")?"active nonveg":"nonveg"} onClick={()=>toggleDietPreference("nonveg")} aria-pressed={dietPreferences.includes("all") || dietPreferences.includes("nonveg")}>Non-Veg</button></div></div>
    <section className="daily-macros">
      <h4>Daily macros</h4>
      <div className="daily-diet-stats-inline">
        <div className={`daily-macro-item ${calorieValueStatus}`}><strong>{dailyCalories.toLocaleString("en-IN")} <small>kcal</small></strong><span>Calories</span>{maintenanceCalories ? <em>Target: ~{maintenanceCalories.toLocaleString("en-IN")} kcal</em> : <em>Add age, gender, height & weight in profile</em>}</div>
        <div className={`daily-macro-item ${proteinStatus}`}><strong>{dailyProtein} <small>g</small></strong><span>Protein</span>{proteinTarget ? <em>Target: {proteinTarget} g</em> : <em>Add weight in profile</em>}</div>
        <div className="daily-macro-item"><strong>{mealsSelected} <small>/ 4</small></strong><span>Meals selected</span></div>
      </div>
      {canShowMacroBoosters && <div className="macro-boosters">
        <button type="button" className="macro-boosters-toggle" onClick={()=>setMacroBoostersOpen(open=>!open)} aria-expanded={macroBoostersOpen}>
          {macroBoostersOpen ? "Hide goal boosters" : "Need help reaching your goals? Get food suggestions"}
        </button>
        {macroBoostersOpen && <div className="macro-boosters-panel">
          <h5>Small additions that can help</h5>
          {calorieGap > Math.max(25, (maintenanceCalories || 0) * 0.02) && <p><strong>Calories:</strong> approximately {Math.round(calorieGap)} kcal below your estimated daily target.</p>}
          {proteinGap > 0 && <p><strong>Protein:</strong> approximately {Math.round(proteinGap)} g below your estimated daily target.</p>}
          <div className="macro-filler-list">
            {visibleMacroFillers.map(item=><div className="macro-filler-item" key={item.id}>
              <div><strong>{item.name}</strong><span>{item.portion} · ~{item.calories} kcal · {item.protein} g protein</span></div>
              <div className="macro-filler-actions">
                <button type="button" className="macro-filler-icon-button" onClick={()=>addMacroFiller(item)} aria-label={isMacroFillerAdded(item) ? `Add another serving of ${item.name} to macros` : `Add ${item.name} to macros`} title={isMacroFillerAdded(item) ? "Add another serving" : "Add to macros"}>
                  <img src="/images/add.png" alt="" />
                </button>
                <button type="button" className="macro-filler-icon-button macro-filler-delete" onClick={()=>removeMacroFiller(item)} disabled={!isMacroFillerAdded(item)} aria-label={`Remove ${item.name} from macros`} title="Remove from macros">
                  <img src="/images/delete.png" alt="" />
                </button>
              </div>
            </div>)}
          </div>
          <p className="macro-boosters-disclaimer">Estimates vary by brand and portion. Choose foods that suit your appetite, allergies and dietary advice. These are optional additions, not medical recommendations.</p>
        </div>}
      </div>}
      <p className="daily-macros-note">Targets are estimates: maintenance calories use the Mifflin–St Jeor equation with a sedentary activity assumption; protein uses 0.8 g/kg for adults and 1.0 g/kg from age 65. Medical conditions may require an individual target.</p>
    </section>
    <div className="daily-meal-stack">
      {[
        {key:"breakfast",title:"Breakfast",time:"7:00 – 9:00 AM",icon:"☀"},
        {key:"lunch",title:"Lunch",time:"12:30 – 2:00 PM",icon:"◉"},
        {key:"dinner",title:"Dinner",time:"7:00 – 8:30 PM",icon:"☾"},
        {key:"snacks",title:"Snacks",time:"Between meals",icon:"✦"},
        {key:"beverage",title:"Beverages",time:"Throughout the day",icon:"♨"}
      ].map(meal=>{
        const selected=weeklyDiet[selectedDietDay]?.[meal.key]||{};
        return <section className="meal-choice-section" key={meal.key}>
          <div className="meal-choice-heading"><div><span className="meal-choice-icon">{meal.key === "beverage" ? <img src="/images/bev.png" alt="" /> : <img src={`/images/${meal.key}.png`} alt="" />}</span><div><h4>{meal.title}</h4><small>{meal.time}</small></div></div></div>
          {(() => {
            const mode = mealModes[meal.key] || "suggest";
            const allowed = mealOptions[meal.key].filter(option => dietPreferences.includes("all") || (dietPreferences.includes(option.diet || "veg")));
            const query = (ingredientSearches[meal.key] || "").toLowerCase().split(/[,\s]+/).filter(Boolean);
            const ingredientIndex = {"oats-fruit":"oats milk nuts banana apple berries","moong-chilla":"moong dal lentils ginger coriander","idli-sambar":"rice urad dal lentils vegetables","veg-poha":"poha rice peanuts potato onion peas","dal-roti":"dal lentils wheat flour roti vegetables tomato onion","rajma-rice":"rajma kidney beans rice tomato onion","millet-thali":"millet flour dal vegetables","grilled-paneer":"paneer cottage cheese capsicum bell pepper vegetables","khichdi":"moong dal rice vegetables carrot peas","soup-roti":"vegetables tomato carrot roti wheat flour","tofu-bowl":"tofu soy vegetables broccoli carrot","curd-rice":"curd yogurt rice cucumber","fruit-nuts":"fruit apple banana nuts almonds","sprouts":"sprouts moong beans onion tomato lemon","buttermilk":"buttermilk curd yogurt roasted chana chickpeas","yogurt-bowl":"yogurt berries fruit","egg-toast":"egg eggs bread toast","chicken-breakfast-wrap":"chicken tortilla vegetables","egg-curry-rice":"egg eggs rice tomato onion","chicken-rice-bowl":"chicken rice vegetables","egg-bhurji-roti":"egg eggs onion tomato roti","grilled-fish":"fish vegetables lemon","boiled-eggs":"egg eggs","chicken-tikka":"chicken yogurt spices"};
            const matches = allowed.filter(option => !query.length || query.some(word => (option.title + " " + option.subtitle + " " + (ingredientIndex[option.id] || "")).toLowerCase().includes(word)));
            const renderOptions = options => <div className="meal-choice-grid">{options.map(option => {
              const recipeKey = meal.key + ":" + option.id;
              const recipeOpen = !!openRecipes[recipeKey];
              return <article key={option.id} className={"meal-option-wrap " + (selected.id === option.id ? "selected " : "") + (option.diet === "egg" ? "recipe-egg " : option.diet === "nonveg" ? "recipe-nonveg " : "recipe-veg ") + (recipeOpen ? "recipe-open" : "")}>
                <button type="button" className="meal-option-card" style={{backgroundImage:'linear-gradient(180deg,rgba(10,24,15,.05) 5%,rgba(8,23,14,.82) 100%),url("' + (option.image || ("/images/" + option.id + ".png")) + '")'}} onClick={() => updateDietMeal(meal.key,"selection",selected.id === option.id ? {} : {...option,completed:selected.completed||false})} aria-pressed={selected.id === option.id}>
                  <span className="meal-diet-tag">{option.diet === "egg" ? "CONTAINS EGG" : option.diet === "nonveg" ? "NON-VEG" : "VEG"}</span>
                  <span className="meal-option-check">{selected.id===option.id?"✓":"＋"}</span>
                  <span className="meal-option-copy"><strong>{option.title}</strong><small>{option.subtitle}</small><span className="meal-option-macros">{option.calories} kcal · P {option.protein}g · C {option.carbs}g · F {option.fat}g</span></span>
                </button>
                <button type="button" className="meal-recipe-toggle" aria-expanded={recipeOpen} onClick={()=>setOpenRecipes(v=>({...v,[recipeKey]:!v[recipeKey]}))}>{recipeOpen?"Hide recipe":"View recipe"} <span>{recipeOpen?"−":"＋"}</span></button>
                {recipeOpen && <div className="meal-recipe-panel"><div className="meal-recipe-scroll"><strong>Ingredients</strong><ul>{option.recipe.ingredients.map((item,i)=><li key={i}>{item}</li>)}</ul><strong>Preparation</strong><ol>{option.recipe.steps.map((step,i)=><li key={i}>{step}</li>)}</ol><small>Recipe is a general guide. Adjust ingredients and portions to individual dietary needs.</small></div></div>}
              </article>;
            })}</div>;
            return <><div className="meal-mode-actions" role="group" aria-label={meal.title + " planning mode"}><button type="button" className={mode==="suggest"?"active suggest":"suggest"} onClick={()=>setMealMode(meal.key,"suggest")}>✦ Suggest Meal</button><button type="button" className={mode==="ingredients"?"active ingredients":"ingredients"} onClick={()=>setMealMode(meal.key,"ingredients")}>▤ Use Available Ingredients</button><button type="button" className={mode==="custom"?"active custom":"custom"} onClick={()=>setMealMode(meal.key,"custom")}>＋ Create Your Own Meal</button></div>
              {mode==="suggest" ? renderOptions(allowed) : mode==="ingredients" ? <div className="ingredient-meal-finder"><div className="luu-intro"><div className="luu-speech"><strong>Hi! I’m Luu,</strong><span>your dietician! <span aria-hidden="true">💛</span></span></div></div>{(ingredientConversations[meal.key]||[]).map((message,index)=>message.role==="user" ? <div className="ingredient-chat-row user" key={index}><div className="ingredient-user-bubble">{message.text}</div></div> : message.role==="greeting" ? <div className="ingredient-chat-row luu greeting" key={index}><img src="/images/luu.png" alt="Luu"/><div className="ingredient-luu-bubble ingredient-greeting-bubble">{message.text}</div></div> : <div className="ingredient-chat-row luu" key={index}><img src="/images/luu.png" alt="Luu"/><button type="button" className={"ingredient-add-macros " + (isLuuRecipeAdded("luu-" + meal.key + "-" + index) ? "added" : "")} aria-label={isLuuRecipeAdded("luu-" + meal.key + "-" + index) ? "Remove recipe from daily macros" : "Add recipe to daily macros"} aria-pressed={isLuuRecipeAdded("luu-" + meal.key + "-" + index)} title={isLuuRecipeAdded("luu-" + meal.key + "-" + index) ? "Added to daily macros" : "Add to daily macros"} onClick={() => toggleLuuRecipe(meal.key,message.recipe,"luu-" + meal.key + "-" + index)}><span>{isLuuRecipeAdded("luu-" + meal.key + "-" + index) ? "✓" : ""}</span></button><div className="ingredient-luu-bubble"><h3>{message.recipe.title}</h3><p className="ingredient-recipe-meta">{message.recipe.portion || "1 serving"}{message.recipe.calories ? " · " + message.recipe.calories + " kcal" : ""}{message.recipe.protein ? " · " + message.recipe.protein + "g protein" : ""}</p><strong>Ingredients</strong><ul>{(message.recipe.recipe?.ingredients || message.recipe.ingredients || []).map((item,i)=><li key={i}>{item}</li>)}</ul><strong>Steps to make</strong><ol>{(message.recipe.recipe?.steps || message.recipe.steps || []).map((step,i)=><li key={i}>{step}</li>)}</ol><small>Nutrition values are estimates. Adjust portions to individual dietary needs.</small></div></div>)}<label htmlFor={"ingredients-" + meal.key} className="ingredient-ask-label"><span><span className="ingredient-ask-word">Ask</span> <span className="ingredient-ask-luu">Luu</span><span className="ingredient-ask-comma">,</span></span></label><div className="ingredient-chat-input"><textarea id={"ingredients-" + meal.key} value={ingredientDrafts[meal.key]||""} onChange={e=>setIngredientDrafts(v=>({...v,[meal.key]:e.target.value}))} placeholder="Hi Luu! I have tomatoes, paneer, spinach… what can I make?"/><button className="ingredient-send-button" type="button" aria-label="Send ingredients to Luu" title="Send" disabled={!!ingredientLoading[meal.key]} onClick={()=>generateMealFromIngredients(meal.key)}>{ingredientLoading[meal.key]?"…":<img src="/images/send.png" alt="" aria-hidden="true"/>}</button></div>{ingredientErrors[meal.key] && <p className="ingredient-error" role="alert">{ingredientErrors[meal.key]}</p>}<img className="luu-sticker" src="/images/luu.png" alt="Luu, your REVIVE dietician"/></div> : <form className="custom-meal-form custom-meal-simple" onSubmit={e=>{e.preventDefault();const draft=customMealDrafts[meal.key]||{};if(!draft.title?.trim())return;updateDietMeal(meal.key,"selection",{id:"custom-"+meal.key,title:draft.title.trim(),subtitle:"Custom meal",portion:draft.portion?.trim()||"1 serving",calories:Number(draft.calories)||0,protein:Number(draft.protein)||0,carbs:Number(draft.carbs)||0,fat:Number(draft.fat)||0,completed:false});}}>
                <div className="custom-meal-intro"><strong>Enter your meal details</strong><span>Write the meal name and add its nutrition values.</span></div>
                <label className="custom-meal-label" htmlFor={"custom-meal-name-"+meal.key}>Meal name</label>
                <input id={"custom-meal-name-"+meal.key} className="custom-meal-name-input" placeholder="e.g. Homemade dal and rice" value={customMealDrafts[meal.key]?.title||""} onChange={e=>setCustomMealDrafts(v=>({...v,[meal.key]:{...v[meal.key],title:e.target.value}}))} required/>
                <label className="custom-meal-label" htmlFor={"custom-meal-portion-"+meal.key}>Serving size <span className="custom-meal-optional">(optional)</span></label>
                <input id={"custom-meal-portion-"+meal.key} className="custom-meal-name-input" placeholder="e.g. 1 bowl" value={customMealDrafts[meal.key]?.portion||""} onChange={e=>setCustomMealDrafts(v=>({...v,[meal.key]:{...v[meal.key],portion:e.target.value}}))}/>
                <div className="custom-meal-macro-heading">Nutrition details</div>
                <div className="custom-meal-nutrition-grid">{[{field:"calories",label:"Calories (kcal)"},{field:"protein",label:"Protein (g)"},{field:"carbs",label:"Carbs (g)"},{field:"fat",label:"Fat (g)"}].map(({field,label})=><label key={field}>{label}<input type="number" min="0" step="any" placeholder="Enter value" value={customMealDrafts[meal.key]?.[field]??""} onChange={e=>setCustomMealDrafts(v=>({...v,[meal.key]:{...v[meal.key],[field]:e.target.value}}))}/></label>)}</div>
                <button type="submit" className="custom-meal-save" disabled={!customMealDrafts[meal.key]?.title?.trim()}>Add to {meal.title}</button>
              </form>}
            </>;
          })()}
          {selected.id && <div className="selected-meal-detail"><div><strong>Selected: {selected.title}</strong><span>{selected.portion}</span></div><label><input type="checkbox" checked={!!selected.completed} onChange={e=>updateDietMeal(meal.key,"selection",{...selected,completed:e.target.checked})}/> Mark completed</label><button type="button" onClick={()=>updateDietMeal(meal.key,"selection",{})}>Remove</button></div>}
        </section>

      })}
    </div>
    <p className="diet-planner-disclaimer">Nutrition values are approximate per suggested serving and can vary by recipe, ingredients and portion size. These options are general ideas, not personalised medical diets.</p>
  </div>
</section>
<section className="physical-wellness-section">
  <div className="diet-section-divider"></div>
  <div className="dash-section-heading">
    <div>
      <h2>Physical Wellness</h2>
    </div>
  </div>
  <div className="feature-grid">
    <article className="feature-card daily-steps-card">
      <span className="feature-icon"><img src="/images/footstep.png" alt="" /></span>
      <div className="daily-steps-content">
        <h3>Daily Step Goal</h3>
        <p>Scroll to choose a comfortable daily walking target.</p>
        <div className="daily-steps-value"><strong style={{color:dailyStepGoal<=4000?"#d94b45":dailyStepGoal<=7500?"#d5a21f":"#2f7548"}}>{dailyStepGoal.toLocaleString("en-IN")}</strong><span>steps / day</span></div>
        <input className="daily-steps-range" type="range" min="1000" max="12000" step="500" value={dailyStepGoal} aria-label="Daily step goal" onChange={e => { const next = Number(e.target.value); setDailyStepGoal(next); localStorage.setItem("revive-daily-step-goal", String(next)); }}/>
        <div className="daily-steps-scale"><span>1,000</span><span>6,000</span><span>12,000</span></div>
      </div>
    </article>
    <article className="feature-card">
      <span className="feature-icon"><Icon name="heart"/></span>
      <div><h3>Exercise & Strength</h3><p>Explore gentle exercises that support strength and flexibility.</p></div>
      <span className="coming-soon">COMING SOON</span>
    </article>
    <article className="feature-card">
      <span className="feature-icon"><Icon name="users"/></span>
      <div><h3>Balance & Mobility</h3><p>Support balance, coordination and confident movement.</p></div>
      <span className="coming-soon">COMING SOON</span>
    </article>
  </div>
</section>
{cropImage && <div className="photo-crop-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) cancelProfilePhotoCrop(); }}><section className="photo-crop-modal" role="dialog" aria-modal="true" aria-labelledby="photo-crop-title"><div className="photo-crop-heading"><div><span>PROFILE PHOTO</span><h2 id="photo-crop-title">Adjust your photo</h2><p>Drag the square to choose exactly what appears in your circular profile.</p></div><button type="button" onClick={cancelProfilePhotoCrop} aria-label="Close crop tool">×</button></div><div className="photo-crop-stage"><div className="photo-crop-image-wrap">{cropImage && <img ref={cropImageRef} src={cropImage} alt="Choose the area for your profile photo" onLoad={initialiseCrop}/>}{cropRect && <div className="photo-crop-selection" style={{left:cropRect.x,top:cropRect.y,width:cropRect.size,height:cropRect.size}} onPointerDown={e => { e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId); cropDragRef.current={startX:e.clientX,startY:e.clientY,originX:cropRect.x,originY:cropRect.y}; }} onPointerMove={moveCropSelection} onPointerUp={() => { cropDragRef.current=null; }} onPointerCancel={() => { cropDragRef.current=null; }}><span>DRAG TO REPOSITION</span></div>}</div></div><label className="photo-crop-zoom">Crop size <input type="range" min="35" max="95" value={cropZoom} onChange={e => resizeCropSelection(Number(e.target.value))}/></label><div className="photo-crop-actions"><button type="button" className="photo-crop-cancel" onClick={cancelProfilePhotoCrop}>Cancel</button><button type="button" className="photo-crop-save" onClick={applyProfilePhotoCrop} disabled={!cropRect}>Use this photo</button></div></section></div>}{editingProfile && <div className="profile-modal-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) setEditingProfile(false); }}><form className="profile-modal" onSubmit={saveProfile}><div className="profile-modal-heading"><div><h2>Personal health profile</h2></div><button type="button" className="modal-close" onClick={() => setEditingProfile(false)} aria-label="Close">×</button></div><div className="profile-form-grid"><label>Full name<input value={profileDraft.name} onChange={e => setProfileDraft({...profileDraft,name:e.target.value})} placeholder="Enter full name"/></label><label>Age<input type="number" min="1" max="120" value={profileDraft.age} onChange={e => setProfileDraft({...profileDraft,age:e.target.value})} placeholder="Years"/></label><label>Gender<select value={profileDraft.gender || ""} onChange={e => setProfileDraft({...profileDraft,gender:e.target.value})}><option value="">Select gender</option><option value="Male">Male</option><option value="Female">Female</option><option value="Other">Other</option><option value="Prefer not to say">Prefer not to say</option></select></label><label>Weight (kg)<input type="number" min="1" step="0.1" value={profileDraft.weight} onChange={e => setProfileDraft({...profileDraft,weight:e.target.value})} placeholder="e.g. 65"/></label><label>Height (cm)<input type="number" min="1" step="0.1" value={profileDraft.height} onChange={e => setProfileDraft({...profileDraft,height:e.target.value})} placeholder="e.g. 165"/></label><label>Blood group<select value={profileDraft.bloodGroup} onChange={e => setProfileDraft({...profileDraft,bloodGroup:e.target.value})}><option value="">Select blood group</option>{["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(group => <option key={group}>{group}</option>)}</select></label></div><p className="profile-privacy-note">Your details are saved in this browser on this device. BMI is calculated from height and weight.</p><div className="profile-modal-actions"><button type="button" className="modal-cancel" onClick={() => setEditingProfile(false)}>Cancel</button><button type="submit" className="modal-save">Save profile <Icon name="arrow" size={15}/></button></div></form></div>}
<div className="dash-section-heading"><div><span className="section-eyebrow">01 / REPORTS</span><h2>Your health reports</h2><p>Add lab reports and keep your health records together.</p></div><label className="outline-action upload-label"><Icon name="plus" size={15}/> Add report<input type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={e => setSelectedReport(e.target.files?.[0]?.name || "")}/></label></div>
<div className="reports-panel"><div className="report-icon"><Icon name="feed" size={23}/></div><div className="report-copy"><h3>New report? Bring it to REVIVE.</h3><p>Upload a PDF or image. Report extraction, explanations and comparisons will be enabled here.</p>{selectedReport && <span className="selected-file">Selected: {selectedReport}</span>}</div><div className="report-plus"><Icon name="plus" size={24}/></div></div>
<div className="dash-section-heading"><div><span className="section-eyebrow">02 / UNDERSTAND</span><h2>Lifestyle & healthy ageing</h2><p>A holistic view of the everyday factors that shape your wellbeing.</p></div></div>
<div className="feature-grid">
<article className="feature-card"><span className="feature-icon"><Icon name="activity"/></span><div><h3>Current lifestyle</h3><p>Activity, sleep, nutrition, hydration and daily habits.</p></div><span className="coming-soon">COMING SOON</span></article>
<article className="feature-card"><span className="feature-icon"><Icon name="heart"/></span><div><h3>Healthy ageing insights</h3><p>Understand modifiable risk factors and areas to focus on.</p></div><span className="coming-soon">COMING SOON</span></article>
<article className="feature-card"><span className="feature-icon"><Icon name="activity"/></span><div><h3>Longevity insights</h3><p>Evidence-based population insights, not a lifespan countdown.</p></div><span className="coming-soon">COMING SOON</span></article>
</div>

<div className="dash-section-heading"><div><span className="section-eyebrow">04 / TAKE ACTION</span><h2>Your personal action plan</h2><p>Small, practical steps that support healthier everyday routines.</p></div></div>
<div className="action-plan-panel"><div className="action-plan-intro"><span className="feature-icon"><Icon name="clock"/></span><div><h3>Your weekly health goals</h3><p>Activity, sleep, nutrition and preventive-care goals will be organized here.</p></div><span className="coming-soon">COMING SOON</span></div><div className="goal-preview"><span>Movement & mobility</span><span>Balanced nutrition</span><span>Sleep & hydration</span><span>Preventive checkups</span></div></div>
<div className="dash-section-heading"><div><span className="section-eyebrow">05 / TRACK</span><h2>Health trends & progress</h2><p>Follow changes in your health indicators over time.</p></div></div>
<div className="trends-panel"><div className="trend-intro"><span className="feature-icon"><Icon name="activity"/></span><div><h3>Your health timeline</h3><p>Compare measurements and reports over time to understand what is changing.</p></div><span className="coming-soon">COMING SOON</span></div><div className="trend-metrics"><span>WEIGHT <b>—</b></span><span>BLOOD PRESSURE <b>—</b></span><span>BLOOD SUGAR <b>—</b></span><span>CHOLESTEROL <b>—</b></span></div><div className="trend-empty">Your progress charts will appear when data is available.</div></div>
<div className="dash-section-heading"><div><span className="section-eyebrow">06 / EVERYDAY SUPPORT</span><h2>More ways REVIVE can help</h2><p>Additional tools designed around the needs of healthy ageing.</p></div></div>
<div className="feature-grid support-grid">
<article className="feature-card"><span className="feature-icon"><Icon name="clock"/></span><div><h3>Medication reminders</h3><p>Keep track of prescribed medicine schedules.</p></div><span className="coming-soon">COMING SOON</span></article>
<article className="feature-card"><span className="feature-icon"><Icon name="activity"/></span><div><h3>Preventive checkups</h3><p>Keep screening and follow-up reminders in one place.</p></div><span className="coming-soon">COMING SOON</span></article>
<article className="feature-card"><span className="feature-icon"><Icon name="users"/></span><div><h3>Cognitive wellness</h3><p>Explore memory activities and cognitive wellbeing.</p></div><span className="coming-soon">COMING SOON</span></article>
<article className="feature-card"><span className="feature-icon"><Icon name="activity"/></span><div><h3>Mobility & fall prevention</h3><p>Support balance, strength and safe movement.</p></div><span className="coming-soon">COMING SOON</span></article>
<article className="feature-card"><span className="feature-icon"><Icon name="heart"/></span><div><h3>AI health assistant</h3><p>Ask questions about reports, nutrition and healthy habits.</p></div><span className="coming-soon">COMING SOON</span></article>
<article className="feature-card"><span className="feature-icon"><Icon name="users"/></span><div><h3>Family & caregiver access</h3><p>Share selected health updates with trusted people.</p></div><span className="coming-soon">COMING SOON</span></article>
</div>
</section>
) : (
          <section className="page-content">
            <div className="eyebrow"><span className="eyebrow-line"></span> KNOWLEDGE & DISCOVERY</div>
            <div className="page-heading-row"><div><h1>Research feed<span className="heading-period">.</span></h1><p className="page-subtitle">A space for evidence, discoveries and updates that support healthier ageing.</p></div><span className="date-chip"><Icon name="feed" size={15}/> {feed.length} updates</span></div>
            <div className="feed-toolbar"><div><strong>Latest updates</strong><p>Research and data stories, all in one place.</p></div><span className="muted-tag">ALL UPDATES</span></div>
            {feed.length === 0 ? <div className="feed-empty"><div className="feed-empty-visual"><div className="empty-orbit orbit-a"></div><div className="empty-orbit orbit-b"></div><div className="empty-spark">✳</div></div><span className="welcome-kicker">A FRESH START</span><h2>Your feed is taking a breath.</h2><p>There are no updates yet. When research, datasets and new insights are added, they’ll find a home here.</p><span className="feed-empty-foot">GOOD THINGS ARE GROWING <span>✳</span></span></div> : <div className="feed-list">{feed.map(item => <article className="feed-item" key={item.id}><span className="feed-category">{item.category}</span><h3>{item.title}</h3><p>{item.body}</p><small>{new Date(item.createdAt).toLocaleDateString()}</small></article>)}</div>}
          </section>
        )}
        <footer className="footer"><span>© 2026 · AI-POWERED PREVENTIVE HEALTHCARE FOR SENIORS</span></footer>
      </main>
      <nav className="bottom-nav" aria-label="Main navigation">
        <div className="bottom-nav-brand">REVIVE</div>
        <div className="bottom-nav-links">
          <button className={activeTab === "dashboard" ? "bottom-nav-item active" : "bottom-nav-item"} onClick={() => setActiveTab("dashboard")}><Icon name="grid" size={21}/><span>Dashboard</span></button>
          <button className={activeTab === "feed" ? "bottom-nav-item active" : "bottom-nav-item"} onClick={() => setActiveTab("feed")}><Icon name="feed" size={21}/><span>Feed</span></button>
        </div>
        <div className="bottom-nav-settings" ref={settingsContainerRef}>
          {settingsOpen && <section className="settings-card" role="region" aria-labelledby="settings-title"><div className="settings-card-heading"><h3 id="settings-title">Settings</h3></div><label className="settings-language-field">Language<select value={language} onChange={e => updateLanguage(e.target.value)}>{indianLanguages.map(item => <option key={item.code} value={item.code}>{item.name}</option>)}</select></label><p className="settings-language-note">Choose your preferred Indian language for REVIVE.</p><button type="button" className="settings-logout-button" onClick={() => { localStorage.removeItem("revive-demo-user"); setDemoUser(null); setAuthMode(""); setActiveTab("dashboard"); setSettingsOpen(false); }}>Log out <span aria-hidden="true">↗</span></button></section>}
          <button type="button" className="profile-settings-button footer-settings-button" onClick={() => setSettingsOpen(open => !open)} aria-label="Settings" title="Settings" aria-expanded={settingsOpen}><Icon name="settings" size={19}/></button>
        </div>
      </nav>
    </div>
  );
}

export default App;
