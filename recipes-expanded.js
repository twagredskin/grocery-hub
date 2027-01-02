// Grocery Hub recipe expansion. Load after recipes.js and before planner.js.
// Prices for added ingredients are estimates, not verified store prices.
Object.assign(ingredientCatalog, {
  "thighs": [
    "Boneless chicken thighs",
    16.0,
    "oz",
    3.49
  ],
  "turkey": [
    "Ground turkey",
    16.0,
    "oz",
    4.49
  ],
  "cod": [
    "Cod fillets",
    16.0,
    "oz",
    8.99
  ],
  "tofu": [
    "Firm tofu",
    14.0,
    "oz",
    2.49
  ],
  "lentils": [
    "Canned lentils",
    15.0,
    "oz",
    1.49
  ],
  "chickpeas": [
    "Canned chickpeas",
    15.0,
    "oz",
    0.99
  ],
  "mushrooms": [
    "Mushrooms",
    8.0,
    "oz",
    2.29
  ],
  "asparagus": [
    "Asparagus",
    16.0,
    "oz",
    3.99
  ],
  "lemon": [
    "Lemon",
    1.0,
    "ct",
    0.79
  ],
  "carrots": [
    "Carrots",
    16.0,
    "oz",
    1.49
  ],
  "teriyaki": [
    "Teriyaki sauce",
    15.0,
    "fl oz",
    2.99
  ],
  "enchilada": [
    "Enchilada sauce",
    10.0,
    "oz",
    1.79
  ],
  "piecrust": [
    "Pie crust",
    2.0,
    "ct",
    3.49
  ],
  "flour": [
    "Flour",
    80.0,
    "oz",
    3.49
  ],
  "spinach": [
    "Spinach",
    8.0,
    "oz",
    2.49
  ],
  "pita": [
    "Pita bread",
    6.0,
    "ct",
    2.99
  ],
  "cucumber": [
    "Cucumber",
    1.0,
    "ct",
    0.89
  ],
  "yogurt": [
    "Plain Greek yogurt",
    16.0,
    "oz",
    3.49
  ],
  "coconutmilk": [
    "Coconut milk",
    13.5,
    "fl oz",
    2.29
  ],
  "curry": [
    "Curry powder",
    2.0,
    "oz",
    2.99
  ],
  "pesto": [
    "Pesto",
    6.0,
    "oz",
    3.49
  ],
  "kidney": [
    "Kidney beans",
    15.0,
    "oz",
    0.99
  ],
  "dicedtomatoes": [
    "Diced tomatoes",
    14.5,
    "oz",
    1.19
  ],
  "chili": [
    "Chili seasoning",
    1.0,
    "packet",
    0.99
  ],
  "noodles": [
    "Egg noodles",
    12.0,
    "oz",
    1.99
  ],
  "cabbage": [
    "Cabbage",
    32.0,
    "oz",
    2.49
  ],
  "subroll": [
    "Sub rolls",
    6.0,
    "ct",
    3.49
  ],
  "biscuits": [
    "Refrigerated biscuit dough",
    16.0,
    "oz",
    2.49
  ],
  "chips": [
    "Tortilla chips",
    12.0,
    "oz",
    2.49
  ],
  "orzo": [
    "Orzo",
    16.0,
    "oz",
    1.99
  ],
  "feta": [
    "Feta cheese",
    6.0,
    "oz",
    3.49
  ],
  "mayo": [
    "Mayonnaise",
    15.0,
    "oz",
    3.49
  ],
  "peas": [
    "Frozen peas",
    12.0,
    "oz",
    1.49
  ],
  "sweetpotato": [
    "Sweet potatoes",
    32.0,
    "oz",
    2.99
  ],
  "frenchbread": [
    "French bread",
    16.0,
    "oz",
    1.99
  ],
  "cornbread": [
    "Cornbread mix",
    8.5,
    "oz",
    0.99
  ],
  "quinoa": [
    "Quinoa",
    16.0,
    "oz",
    4.49
  ],
  "ramen": [
    "Ramen noodles",
    3.0,
    "oz",
    0.49
  ],
  "couscous": [
    "Couscous",
    10.0,
    "oz",
    2.49
  ],
  "tostadas": [
    "Tostada shells",
    12.0,
    "ct",
    2.49
  ],
  "gnocchi": [
    "Gnocchi",
    16.0,
    "oz",
    2.49
  ],
  "peanutbutter": [
    "Peanut butter",
    16.0,
    "oz",
    2.49
  ],
  "zucchini": [
    "Zucchini",
    16.0,
    "oz",
    1.99
  ],
  "vinegar": [
    "Vinegar",
    16.0,
    "fl oz",
    1.49
  ],
  "shells": [
    "Jumbo pasta shells",
    12.0,
    "oz",
    2.49
  ],
  "ricotta": [
    "Ricotta",
    15.0,
    "oz",
    3.49
  ],
  "apple": [
    "Apple",
    1.0,
    "ct",
    0.89
  ],
  "vegstock": [
    "Vegetable broth",
    32,
    "fl oz",
    1.99
  ]
});

const expandedRecipes = [
  [
    "expansion-001",
    "Lemon Herb Chicken",
    "American",
    "Chicken",
    35,
    [
      "Roasted potatoes",
      "Asparagus"
    ],
    {
      "potatoes": 16,
      "asparagus": 8,
      "lemon": 1,
      "butter": 1,
      "garlic": 0.25,
      "chicken": 12
    },
    [
      "Roast diced potatoes at 425\u00b0F until tender; add asparagus for the last 12 minutes.",
      "Season the protein with lemon, garlic and butter; roast on a separate pan until safely cooked.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-002",
    "Lemon Herb Chicken Thighs",
    "American",
    "Chicken",
    35,
    [
      "Roasted potatoes",
      "Asparagus"
    ],
    {
      "potatoes": 16,
      "asparagus": 8,
      "lemon": 1,
      "butter": 1,
      "garlic": 0.25,
      "thighs": 12
    },
    [
      "Roast diced potatoes at 425\u00b0F until tender; add asparagus for the last 12 minutes.",
      "Season the protein with lemon, garlic and butter; roast on a separate pan until safely cooked.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-003",
    "Lemon Herb Pork",
    "American",
    "Pork",
    35,
    [
      "Roasted potatoes",
      "Asparagus"
    ],
    {
      "potatoes": 16,
      "asparagus": 8,
      "lemon": 1,
      "butter": 1,
      "garlic": 0.25,
      "pork": 12
    },
    [
      "Roast diced potatoes at 425\u00b0F until tender; add asparagus for the last 12 minutes.",
      "Season the protein with lemon, garlic and butter; roast on a separate pan until safely cooked.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-004",
    "Lemon Herb Salmon",
    "American",
    "Seafood",
    35,
    [
      "Roasted potatoes",
      "Asparagus"
    ],
    {
      "potatoes": 16,
      "asparagus": 8,
      "lemon": 1,
      "butter": 1,
      "garlic": 0.25,
      "salmon": 12
    },
    [
      "Roast diced potatoes at 425\u00b0F until tender; add asparagus for the last 12 minutes.",
      "Season the protein with lemon, garlic and butter; roast on a separate pan until safely cooked.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-005",
    "Lemon Herb Cod",
    "American",
    "Seafood",
    35,
    [
      "Roasted potatoes",
      "Asparagus"
    ],
    {
      "potatoes": 16,
      "asparagus": 8,
      "lemon": 1,
      "butter": 1,
      "garlic": 0.25,
      "cod": 12
    },
    [
      "Roast diced potatoes at 425\u00b0F until tender; add asparagus for the last 12 minutes.",
      "Season the protein with lemon, garlic and butter; roast on a separate pan until safely cooked.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-006",
    "Mushroom Gravy Chicken",
    "Comfort Food",
    "Chicken",
    40,
    [
      "Mashed potatoes",
      "Green beans"
    ],
    {
      "mushrooms": 8,
      "onion": 0.5,
      "gravy": 1,
      "potatoes": 16,
      "milk": 2,
      "butter": 1,
      "greenbeans": 8,
      "chicken": 12
    },
    [
      "Boil potatoes and mash with milk and butter. Steam green beans.",
      "Sear protein until safely cooked. Saut\u00e9 sliced mushrooms and onion, prepare gravy as directed and spoon over the protein.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-007",
    "Mushroom Gravy Pork",
    "Comfort Food",
    "Pork",
    40,
    [
      "Mashed potatoes",
      "Green beans"
    ],
    {
      "mushrooms": 8,
      "onion": 0.5,
      "gravy": 1,
      "potatoes": 16,
      "milk": 2,
      "butter": 1,
      "greenbeans": 8,
      "pork": 12
    },
    [
      "Boil potatoes and mash with milk and butter. Steam green beans.",
      "Sear protein until safely cooked. Saut\u00e9 sliced mushrooms and onion, prepare gravy as directed and spoon over the protein.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-008",
    "Mushroom Gravy Steak",
    "Comfort Food",
    "Beef",
    40,
    [
      "Mashed potatoes",
      "Green beans"
    ],
    {
      "mushrooms": 8,
      "onion": 0.5,
      "gravy": 1,
      "potatoes": 16,
      "milk": 2,
      "butter": 1,
      "greenbeans": 8,
      "steak": 12
    },
    [
      "Boil potatoes and mash with milk and butter. Steam green beans.",
      "Sear protein until safely cooked. Saut\u00e9 sliced mushrooms and onion, prepare gravy as directed and spoon over the protein.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-009",
    "Mushroom Gravy Ground Turkey",
    "Comfort Food",
    "Turkey",
    40,
    [
      "Mashed potatoes",
      "Green beans"
    ],
    {
      "mushrooms": 8,
      "onion": 0.5,
      "gravy": 1,
      "potatoes": 16,
      "milk": 2,
      "butter": 1,
      "greenbeans": 8,
      "turkey": 12
    },
    [
      "Boil potatoes and mash with milk and butter. Steam green beans.",
      "Sear protein until safely cooked. Saut\u00e9 sliced mushrooms and onion, prepare gravy as directed and spoon over the protein.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-010",
    "Mushroom Gravy Chicken Thighs",
    "Comfort Food",
    "Chicken",
    40,
    [
      "Mashed potatoes",
      "Green beans"
    ],
    {
      "mushrooms": 8,
      "onion": 0.5,
      "gravy": 1,
      "potatoes": 16,
      "milk": 2,
      "butter": 1,
      "greenbeans": 8,
      "thighs": 12
    },
    [
      "Boil potatoes and mash with milk and butter. Steam green beans.",
      "Sear protein until safely cooked. Saut\u00e9 sliced mushrooms and onion, prepare gravy as directed and spoon over the protein.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-011",
    "Teriyaki Chicken Rice Bowls",
    "Asian-inspired",
    "Chicken",
    30,
    [
      "Rice",
      "Broccoli and carrots"
    ],
    {
      "rice": 6,
      "broccoli": 8,
      "teriyaki": 3,
      "carrots": 4,
      "chicken": 12
    },
    [
      "Cook rice according to package. Steam broccoli and sliced carrots.",
      "Cut protein into bite-sized pieces, saut\u00e9 until safely cooked and toss with teriyaki sauce. Serve over rice with vegetables.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-012",
    "Teriyaki Chicken Thighs Rice Bowls",
    "Asian-inspired",
    "Chicken",
    30,
    [
      "Rice",
      "Broccoli and carrots"
    ],
    {
      "rice": 6,
      "broccoli": 8,
      "teriyaki": 3,
      "carrots": 4,
      "thighs": 12
    },
    [
      "Cook rice according to package. Steam broccoli and sliced carrots.",
      "Cut protein into bite-sized pieces, saut\u00e9 until safely cooked and toss with teriyaki sauce. Serve over rice with vegetables.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-013",
    "Teriyaki Steak Rice Bowls",
    "Asian-inspired",
    "Beef",
    30,
    [
      "Rice",
      "Broccoli and carrots"
    ],
    {
      "rice": 6,
      "broccoli": 8,
      "teriyaki": 3,
      "carrots": 4,
      "steak": 12
    },
    [
      "Cook rice according to package. Steam broccoli and sliced carrots.",
      "Cut protein into bite-sized pieces, saut\u00e9 until safely cooked and toss with teriyaki sauce. Serve over rice with vegetables.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-014",
    "Teriyaki Shrimp Rice Bowls",
    "Asian-inspired",
    "Seafood",
    30,
    [
      "Rice",
      "Broccoli and carrots"
    ],
    {
      "rice": 6,
      "broccoli": 8,
      "teriyaki": 3,
      "carrots": 4,
      "shrimp": 12
    },
    [
      "Cook rice according to package. Steam broccoli and sliced carrots.",
      "Cut protein into bite-sized pieces, saut\u00e9 until safely cooked and toss with teriyaki sauce. Serve over rice with vegetables.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-015",
    "Teriyaki Salmon Rice Bowls",
    "Asian-inspired",
    "Seafood",
    30,
    [
      "Rice",
      "Broccoli and carrots"
    ],
    {
      "rice": 6,
      "broccoli": 8,
      "teriyaki": 3,
      "carrots": 4,
      "salmon": 12
    },
    [
      "Cook rice according to package. Steam broccoli and sliced carrots.",
      "Cut protein into bite-sized pieces, saut\u00e9 until safely cooked and toss with teriyaki sauce. Serve over rice with vegetables.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-016",
    "Teriyaki Tofu Rice Bowls",
    "Asian-inspired",
    "Vegetarian",
    30,
    [
      "Rice",
      "Broccoli and carrots"
    ],
    {
      "rice": 6,
      "broccoli": 8,
      "teriyaki": 3,
      "carrots": 4,
      "tofu": 12
    },
    [
      "Cook rice according to package. Steam broccoli and sliced carrots.",
      "Cut protein into bite-sized pieces, saut\u00e9 until safely cooked and toss with teriyaki sauce. Serve over rice with vegetables.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-017",
    "Teriyaki Pork Rice Bowls",
    "Asian-inspired",
    "Pork",
    30,
    [
      "Rice",
      "Broccoli and carrots"
    ],
    {
      "rice": 6,
      "broccoli": 8,
      "teriyaki": 3,
      "carrots": 4,
      "pork": 12
    },
    [
      "Cook rice according to package. Steam broccoli and sliced carrots.",
      "Cut protein into bite-sized pieces, saut\u00e9 until safely cooked and toss with teriyaki sauce. Serve over rice with vegetables.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-018",
    "Chicken Enchiladas",
    "Mexican",
    "Chicken",
    45,
    [
      "Corn"
    ],
    {
      "tortillas": 6,
      "enchilada": 10,
      "cheese": 4,
      "corn": 8,
      "chicken": 12
    },
    [
      "Cook and shred or crumble the filling; drain excess liquid.",
      "Roll filling and half the cheese in tortillas. Cover with enchilada sauce and remaining cheese. Bake at 375\u00b0F for 20 minutes; heat corn.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-019",
    "Beef Enchiladas",
    "Mexican",
    "Beef",
    45,
    [
      "Corn"
    ],
    {
      "tortillas": 6,
      "enchilada": 10,
      "cheese": 4,
      "corn": 8,
      "beef": 12
    },
    [
      "Cook and shred or crumble the filling; drain excess liquid.",
      "Roll filling and half the cheese in tortillas. Cover with enchilada sauce and remaining cheese. Bake at 375\u00b0F for 20 minutes; heat corn.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-020",
    "Ground Turkey Enchiladas",
    "Mexican",
    "Turkey",
    45,
    [
      "Corn"
    ],
    {
      "tortillas": 6,
      "enchilada": 10,
      "cheese": 4,
      "corn": 8,
      "turkey": 12
    },
    [
      "Cook and shred or crumble the filling; drain excess liquid.",
      "Roll filling and half the cheese in tortillas. Cover with enchilada sauce and remaining cheese. Bake at 375\u00b0F for 20 minutes; heat corn.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-021",
    "Pork Enchiladas",
    "Mexican",
    "Pork",
    45,
    [
      "Corn"
    ],
    {
      "tortillas": 6,
      "enchilada": 10,
      "cheese": 4,
      "corn": 8,
      "pork": 12
    },
    [
      "Cook and shred or crumble the filling; drain excess liquid.",
      "Roll filling and half the cheese in tortillas. Cover with enchilada sauce and remaining cheese. Bake at 375\u00b0F for 20 minutes; heat corn.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-022",
    "Black Bean Enchiladas",
    "Mexican",
    "Vegetarian",
    45,
    [
      "Corn"
    ],
    {
      "tortillas": 6,
      "enchilada": 10,
      "cheese": 4,
      "corn": 8,
      "beans": 15
    },
    [
      "Cook and shred or crumble the filling; drain excess liquid.",
      "Roll filling and half the cheese in tortillas. Cover with enchilada sauce and remaining cheese. Bake at 375\u00b0F for 20 minutes; heat corn.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-023",
    "Chicken Pot Pie",
    "Comfort Food",
    "Chicken",
    55,
    [],
    {
      "piecrust": 2,
      "vegetables": 10,
      "broth": 8,
      "milk": 4,
      "flour": 1,
      "butter": 1,
      "chicken": 12
    },
    [
      "Cook diced protein until safely cooked. Melt butter, stir in flour, then gradually whisk in broth and milk. Simmer until thick.",
      "Add vegetables and cooked protein. Fill a small pie dish lined with crust, cover with remaining crust, vent and bake at 400\u00b0F until golden and bubbling.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-024",
    "Ground Turkey Pot Pie",
    "Comfort Food",
    "Turkey",
    55,
    [],
    {
      "piecrust": 2,
      "vegetables": 10,
      "broth": 8,
      "milk": 4,
      "flour": 1,
      "butter": 1,
      "turkey": 12
    },
    [
      "Cook diced protein until safely cooked. Melt butter, stir in flour, then gradually whisk in broth and milk. Simmer until thick.",
      "Add vegetables and cooked protein. Fill a small pie dish lined with crust, cover with remaining crust, vent and bake at 400\u00b0F until golden and bubbling.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-025",
    "Chicken Thighs Pot Pie",
    "Comfort Food",
    "Chicken",
    55,
    [],
    {
      "piecrust": 2,
      "vegetables": 10,
      "broth": 8,
      "milk": 4,
      "flour": 1,
      "butter": 1,
      "thighs": 12
    },
    [
      "Cook diced protein until safely cooked. Melt butter, stir in flour, then gradually whisk in broth and milk. Simmer until thick.",
      "Add vegetables and cooked protein. Fill a small pie dish lined with crust, cover with remaining crust, vent and bake at 400\u00b0F until golden and bubbling.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-026",
    "Creamy Spinach Chicken Pasta",
    "Italian",
    "Chicken",
    30,
    [],
    {
      "pasta": 8,
      "spinach": 5,
      "cream": 6,
      "parmesan": 2,
      "garlic": 0.25,
      "chicken": 12
    },
    [
      "Boil pasta and reserve a little cooking water.",
      "Cook protein in a skillet; add garlic, cream and spinach. Simmer, stir in Parmesan and toss with pasta.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-027",
    "Creamy Spinach Shrimp Pasta",
    "Italian",
    "Seafood",
    30,
    [],
    {
      "pasta": 8,
      "spinach": 5,
      "cream": 6,
      "parmesan": 2,
      "garlic": 0.25,
      "shrimp": 12
    },
    [
      "Boil pasta and reserve a little cooking water.",
      "Cook protein in a skillet; add garlic, cream and spinach. Simmer, stir in Parmesan and toss with pasta.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-028",
    "Creamy Spinach Salmon Pasta",
    "Italian",
    "Seafood",
    30,
    [],
    {
      "pasta": 8,
      "spinach": 5,
      "cream": 6,
      "parmesan": 2,
      "garlic": 0.25,
      "salmon": 12
    },
    [
      "Boil pasta and reserve a little cooking water.",
      "Cook protein in a skillet; add garlic, cream and spinach. Simmer, stir in Parmesan and toss with pasta.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-029",
    "Creamy Spinach Italian Sausage Pasta",
    "Italian",
    "Pork",
    30,
    [],
    {
      "pasta": 8,
      "spinach": 5,
      "cream": 6,
      "parmesan": 2,
      "garlic": 0.25,
      "sausage": 12
    },
    [
      "Boil pasta and reserve a little cooking water.",
      "Cook protein in a skillet; add garlic, cream and spinach. Simmer, stir in Parmesan and toss with pasta.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-030",
    "Creamy Spinach Ground Turkey Pasta",
    "Italian",
    "Turkey",
    30,
    [],
    {
      "pasta": 8,
      "spinach": 5,
      "cream": 6,
      "parmesan": 2,
      "garlic": 0.25,
      "turkey": 12
    },
    [
      "Boil pasta and reserve a little cooking water.",
      "Cook protein in a skillet; add garlic, cream and spinach. Simmer, stir in Parmesan and toss with pasta.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-031",
    "Creamy Spinach Tofu Pasta",
    "Italian",
    "Vegetarian",
    30,
    [],
    {
      "pasta": 8,
      "spinach": 5,
      "cream": 6,
      "parmesan": 2,
      "garlic": 0.25,
      "tofu": 12
    },
    [
      "Boil pasta and reserve a little cooking water.",
      "Cook protein in a skillet; add garlic, cream and spinach. Simmer, stir in Parmesan and toss with pasta.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-032",
    "Chicken Gyros",
    "Mediterranean",
    "Chicken",
    30,
    [
      "Cucumber tomato salad"
    ],
    {
      "pita": 2,
      "cucumber": 1,
      "tomatoes": 6,
      "yogurt": 4,
      "lemon": 1,
      "garlic": 0.25,
      "chicken": 12
    },
    [
      "Mix yogurt, grated half cucumber, garlic and lemon juice.",
      "Season and cook sliced protein. Warm pita, fill with protein and yogurt sauce; serve remaining cucumber and tomatoes alongside.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-033",
    "Steak Gyros",
    "Mediterranean",
    "Beef",
    30,
    [
      "Cucumber tomato salad"
    ],
    {
      "pita": 2,
      "cucumber": 1,
      "tomatoes": 6,
      "yogurt": 4,
      "lemon": 1,
      "garlic": 0.25,
      "steak": 12
    },
    [
      "Mix yogurt, grated half cucumber, garlic and lemon juice.",
      "Season and cook sliced protein. Warm pita, fill with protein and yogurt sauce; serve remaining cucumber and tomatoes alongside.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-034",
    "Pork Gyros",
    "Mediterranean",
    "Pork",
    30,
    [
      "Cucumber tomato salad"
    ],
    {
      "pita": 2,
      "cucumber": 1,
      "tomatoes": 6,
      "yogurt": 4,
      "lemon": 1,
      "garlic": 0.25,
      "pork": 12
    },
    [
      "Mix yogurt, grated half cucumber, garlic and lemon juice.",
      "Season and cook sliced protein. Warm pita, fill with protein and yogurt sauce; serve remaining cucumber and tomatoes alongside.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-035",
    "Ground Turkey Gyros",
    "Mediterranean",
    "Turkey",
    30,
    [
      "Cucumber tomato salad"
    ],
    {
      "pita": 2,
      "cucumber": 1,
      "tomatoes": 6,
      "yogurt": 4,
      "lemon": 1,
      "garlic": 0.25,
      "turkey": 12
    },
    [
      "Mix yogurt, grated half cucumber, garlic and lemon juice.",
      "Season and cook sliced protein. Warm pita, fill with protein and yogurt sauce; serve remaining cucumber and tomatoes alongside.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-036",
    "Tofu Gyros",
    "Mediterranean",
    "Vegetarian",
    30,
    [
      "Cucumber tomato salad"
    ],
    {
      "pita": 2,
      "cucumber": 1,
      "tomatoes": 6,
      "yogurt": 4,
      "lemon": 1,
      "garlic": 0.25,
      "tofu": 12
    },
    [
      "Mix yogurt, grated half cucumber, garlic and lemon juice.",
      "Season and cook sliced protein. Warm pita, fill with protein and yogurt sauce; serve remaining cucumber and tomatoes alongside.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-037",
    "Beef Shepherd-Style Pie",
    "Comfort Food",
    "Beef",
    50,
    [],
    {
      "potatoes": 20,
      "vegetables": 10,
      "broth": 4,
      "flour": 0.5,
      "butter": 1,
      "milk": 2,
      "beef": 12
    },
    [
      "Boil and mash potatoes with milk and butter.",
      "Cook filling, add vegetables, flour and broth and simmer until thick. Spread in baking dish, top with mash and bake at 400\u00b0F for 20 minutes.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-038",
    "Ground Turkey Shepherd-Style Pie",
    "Comfort Food",
    "Turkey",
    50,
    [],
    {
      "potatoes": 20,
      "vegetables": 10,
      "broth": 4,
      "flour": 0.5,
      "butter": 1,
      "milk": 2,
      "turkey": 12
    },
    [
      "Boil and mash potatoes with milk and butter.",
      "Cook filling, add vegetables, flour and broth and simmer until thick. Spread in baking dish, top with mash and bake at 400\u00b0F for 20 minutes.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-039",
    "Lentil Shepherd-Style Pie",
    "Comfort Food",
    "Vegetarian",
    50,
    [],
    {
      "potatoes": 20,
      "vegetables": 10,
      "flour": 0.5,
      "butter": 1,
      "milk": 2,
      "lentils": 15,
      "vegstock": 4
    },
    [
      "Boil and mash potatoes with milk and butter.",
      "Cook filling, add vegetables, flour and broth and simmer until thick. Spread in baking dish, top with mash and bake at 400\u00b0F for 20 minutes.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-040",
    "Italian Sausage Shepherd-Style Pie",
    "Comfort Food",
    "Pork",
    50,
    [],
    {
      "potatoes": 20,
      "vegetables": 10,
      "broth": 4,
      "flour": 0.5,
      "butter": 1,
      "milk": 2,
      "sausage": 12
    },
    [
      "Boil and mash potatoes with milk and butter.",
      "Cook filling, add vegetables, flour and broth and simmer until thick. Spread in baking dish, top with mash and bake at 400\u00b0F for 20 minutes.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-041",
    "Chicken Coconut Curry",
    "Asian-inspired",
    "Chicken",
    35,
    [
      "Rice"
    ],
    {
      "coconutmilk": 13.5,
      "curry": 0.5,
      "rice": 6,
      "peppers": 1,
      "onion": 0.5,
      "chicken": 12
    },
    [
      "Cook rice. Saut\u00e9 onion and pepper with curry powder.",
      "Add coconut milk and protein; simmer until protein is safely cooked and sauce thickens. Serve over rice.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-042",
    "Chicken Thighs Coconut Curry",
    "Asian-inspired",
    "Chicken",
    35,
    [
      "Rice"
    ],
    {
      "coconutmilk": 13.5,
      "curry": 0.5,
      "rice": 6,
      "peppers": 1,
      "onion": 0.5,
      "thighs": 12
    },
    [
      "Cook rice. Saut\u00e9 onion and pepper with curry powder.",
      "Add coconut milk and protein; simmer until protein is safely cooked and sauce thickens. Serve over rice.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-043",
    "Shrimp Coconut Curry",
    "Asian-inspired",
    "Seafood",
    35,
    [
      "Rice"
    ],
    {
      "coconutmilk": 13.5,
      "curry": 0.5,
      "rice": 6,
      "peppers": 1,
      "onion": 0.5,
      "shrimp": 12
    },
    [
      "Cook rice. Saut\u00e9 onion and pepper with curry powder.",
      "Add coconut milk and protein; simmer until protein is safely cooked and sauce thickens. Serve over rice.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-044",
    "Tofu Coconut Curry",
    "Asian-inspired",
    "Vegetarian",
    35,
    [
      "Rice"
    ],
    {
      "coconutmilk": 13.5,
      "curry": 0.5,
      "rice": 6,
      "peppers": 1,
      "onion": 0.5,
      "tofu": 12
    },
    [
      "Cook rice. Saut\u00e9 onion and pepper with curry powder.",
      "Add coconut milk and protein; simmer until protein is safely cooked and sauce thickens. Serve over rice.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-045",
    "Chickpea Coconut Curry",
    "Asian-inspired",
    "Vegetarian",
    35,
    [
      "Rice"
    ],
    {
      "coconutmilk": 13.5,
      "curry": 0.5,
      "rice": 6,
      "peppers": 1,
      "onion": 0.5,
      "chickpeas": 15
    },
    [
      "Cook rice. Saut\u00e9 onion and pepper with curry powder.",
      "Add coconut milk and protein; simmer until protein is safely cooked and sauce thickens. Serve over rice.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-046",
    "Cod Coconut Curry",
    "Asian-inspired",
    "Seafood",
    35,
    [
      "Rice"
    ],
    {
      "coconutmilk": 13.5,
      "curry": 0.5,
      "rice": 6,
      "peppers": 1,
      "onion": 0.5,
      "cod": 12
    },
    [
      "Cook rice. Saut\u00e9 onion and pepper with curry powder.",
      "Add coconut milk and protein; simmer until protein is safely cooked and sauce thickens. Serve over rice.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-047",
    "Beef Stuffed Peppers",
    "American",
    "Beef",
    50,
    [],
    {
      "peppers": 3,
      "rice": 4,
      "marinara": 8,
      "cheese": 4,
      "beef": 12
    },
    [
      "Cook rice and protein. Mix with marinara and half the cheese.",
      "Halve and seed peppers, fill, cover and bake at 375\u00b0F for 25 minutes. Uncover, add remaining cheese and bake until tender.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-048",
    "Ground Turkey Stuffed Peppers",
    "American",
    "Turkey",
    50,
    [],
    {
      "peppers": 3,
      "rice": 4,
      "marinara": 8,
      "cheese": 4,
      "turkey": 12
    },
    [
      "Cook rice and protein. Mix with marinara and half the cheese.",
      "Halve and seed peppers, fill, cover and bake at 375\u00b0F for 25 minutes. Uncover, add remaining cheese and bake until tender.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-049",
    "Italian Sausage Stuffed Peppers",
    "American",
    "Pork",
    50,
    [],
    {
      "peppers": 3,
      "rice": 4,
      "marinara": 8,
      "cheese": 4,
      "sausage": 12
    },
    [
      "Cook rice and protein. Mix with marinara and half the cheese.",
      "Halve and seed peppers, fill, cover and bake at 375\u00b0F for 25 minutes. Uncover, add remaining cheese and bake until tender.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-050",
    "Lentil Stuffed Peppers",
    "American",
    "Vegetarian",
    50,
    [],
    {
      "peppers": 3,
      "rice": 4,
      "marinara": 8,
      "cheese": 4,
      "lentils": 15
    },
    [
      "Cook rice and protein. Mix with marinara and half the cheese.",
      "Halve and seed peppers, fill, cover and bake at 375\u00b0F for 25 minutes. Uncover, add remaining cheese and bake until tender.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-051",
    "Chicken Stuffed Peppers",
    "American",
    "Chicken",
    50,
    [],
    {
      "peppers": 3,
      "rice": 4,
      "marinara": 8,
      "cheese": 4,
      "chicken": 12
    },
    [
      "Cook rice and protein. Mix with marinara and half the cheese.",
      "Halve and seed peppers, fill, cover and bake at 375\u00b0F for 25 minutes. Uncover, add remaining cheese and bake until tender.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-052",
    "Chicken Pesto Flatbreads",
    "Italian",
    "Chicken",
    25,
    [
      "Side salad"
    ],
    {
      "pita": 2,
      "pesto": 2,
      "mozzarella": 4,
      "tomatoes": 6,
      "lettuce": 0.25,
      "chicken": 12
    },
    [
      "Cook protein or mushrooms. Spread pesto on pita, add sliced tomatoes, protein and mozzarella.",
      "Bake at 425\u00b0F until cheese melts and edges crisp. Serve with lettuce salad.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-053",
    "Shrimp Pesto Flatbreads",
    "Italian",
    "Seafood",
    25,
    [
      "Side salad"
    ],
    {
      "pita": 2,
      "pesto": 2,
      "mozzarella": 4,
      "tomatoes": 6,
      "lettuce": 0.25,
      "shrimp": 12
    },
    [
      "Cook protein or mushrooms. Spread pesto on pita, add sliced tomatoes, protein and mozzarella.",
      "Bake at 425\u00b0F until cheese melts and edges crisp. Serve with lettuce salad.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-054",
    "Italian Sausage Pesto Flatbreads",
    "Italian",
    "Pork",
    25,
    [
      "Side salad"
    ],
    {
      "pita": 2,
      "pesto": 2,
      "mozzarella": 4,
      "tomatoes": 6,
      "lettuce": 0.25,
      "sausage": 12
    },
    [
      "Cook protein or mushrooms. Spread pesto on pita, add sliced tomatoes, protein and mozzarella.",
      "Bake at 425\u00b0F until cheese melts and edges crisp. Serve with lettuce salad.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-055",
    "Tofu Pesto Flatbreads",
    "Italian",
    "Vegetarian",
    25,
    [
      "Side salad"
    ],
    {
      "pita": 2,
      "pesto": 2,
      "mozzarella": 4,
      "tomatoes": 6,
      "lettuce": 0.25,
      "tofu": 12
    },
    [
      "Cook protein or mushrooms. Spread pesto on pita, add sliced tomatoes, protein and mozzarella.",
      "Bake at 425\u00b0F until cheese melts and edges crisp. Serve with lettuce salad.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-056",
    "Mushroom Pesto Flatbreads",
    "Italian",
    "Vegetarian",
    25,
    [
      "Side salad"
    ],
    {
      "pita": 2,
      "pesto": 2,
      "mozzarella": 4,
      "tomatoes": 6,
      "lettuce": 0.25,
      "mushrooms": 8
    },
    [
      "Cook protein or mushrooms. Spread pesto on pita, add sliced tomatoes, protein and mozzarella.",
      "Bake at 425\u00b0F until cheese melts and edges crisp. Serve with lettuce salad.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-057",
    "Beef Chili",
    "American",
    "Beef",
    40,
    [],
    {
      "kidney": 15,
      "dicedtomatoes": 14.5,
      "onion": 0.5,
      "chili": 0.5,
      "cheese": 2,
      "beef": 12
    },
    [
      "Brown or heat filling with diced onion.",
      "Add drained kidney beans, tomatoes and chili seasoning. Simmer 25 minutes, stirring occasionally. Top with cheese.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-058",
    "Ground Turkey Chili",
    "American",
    "Turkey",
    40,
    [],
    {
      "kidney": 15,
      "dicedtomatoes": 14.5,
      "onion": 0.5,
      "chili": 0.5,
      "cheese": 2,
      "turkey": 12
    },
    [
      "Brown or heat filling with diced onion.",
      "Add drained kidney beans, tomatoes and chili seasoning. Simmer 25 minutes, stirring occasionally. Top with cheese.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-059",
    "Chicken Chili",
    "American",
    "Chicken",
    40,
    [],
    {
      "kidney": 15,
      "dicedtomatoes": 14.5,
      "onion": 0.5,
      "chili": 0.5,
      "cheese": 2,
      "chicken": 12
    },
    [
      "Brown or heat filling with diced onion.",
      "Add drained kidney beans, tomatoes and chili seasoning. Simmer 25 minutes, stirring occasionally. Top with cheese.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-060",
    "Italian Sausage Chili",
    "American",
    "Pork",
    40,
    [],
    {
      "kidney": 15,
      "dicedtomatoes": 14.5,
      "onion": 0.5,
      "chili": 0.5,
      "cheese": 2,
      "sausage": 12
    },
    [
      "Brown or heat filling with diced onion.",
      "Add drained kidney beans, tomatoes and chili seasoning. Simmer 25 minutes, stirring occasionally. Top with cheese.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-061",
    "Lentil Chili",
    "American",
    "Vegetarian",
    40,
    [],
    {
      "kidney": 15,
      "dicedtomatoes": 14.5,
      "onion": 0.5,
      "chili": 0.5,
      "cheese": 2,
      "lentils": 15
    },
    [
      "Brown or heat filling with diced onion.",
      "Add drained kidney beans, tomatoes and chili seasoning. Simmer 25 minutes, stirring occasionally. Top with cheese.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-062",
    "Black Bean Chili",
    "American",
    "Vegetarian",
    40,
    [],
    {
      "kidney": 15,
      "dicedtomatoes": 14.5,
      "onion": 0.5,
      "chili": 0.5,
      "cheese": 2,
      "beans": 15
    },
    [
      "Brown or heat filling with diced onion.",
      "Add drained kidney beans, tomatoes and chili seasoning. Simmer 25 minutes, stirring occasionally. Top with cheese.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-063",
    "Chicken Noodle Stir-Fry",
    "Asian-inspired",
    "Chicken",
    25,
    [],
    {
      "noodles": 8,
      "cabbage": 8,
      "carrots": 4,
      "soy": 2,
      "garlic": 0.25,
      "chicken": 12
    },
    [
      "Cook noodles according to package. Slice cabbage and carrots.",
      "Stir-fry protein until safely cooked, add vegetables and garlic, then toss with noodles and soy sauce.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-064",
    "Steak Noodle Stir-Fry",
    "Asian-inspired",
    "Beef",
    25,
    [],
    {
      "noodles": 8,
      "cabbage": 8,
      "carrots": 4,
      "soy": 2,
      "garlic": 0.25,
      "steak": 12
    },
    [
      "Cook noodles according to package. Slice cabbage and carrots.",
      "Stir-fry protein until safely cooked, add vegetables and garlic, then toss with noodles and soy sauce.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-065",
    "Pork Noodle Stir-Fry",
    "Asian-inspired",
    "Pork",
    25,
    [],
    {
      "noodles": 8,
      "cabbage": 8,
      "carrots": 4,
      "soy": 2,
      "garlic": 0.25,
      "pork": 12
    },
    [
      "Cook noodles according to package. Slice cabbage and carrots.",
      "Stir-fry protein until safely cooked, add vegetables and garlic, then toss with noodles and soy sauce.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-066",
    "Shrimp Noodle Stir-Fry",
    "Asian-inspired",
    "Seafood",
    25,
    [],
    {
      "noodles": 8,
      "cabbage": 8,
      "carrots": 4,
      "soy": 2,
      "garlic": 0.25,
      "shrimp": 12
    },
    [
      "Cook noodles according to package. Slice cabbage and carrots.",
      "Stir-fry protein until safely cooked, add vegetables and garlic, then toss with noodles and soy sauce.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-067",
    "Tofu Noodle Stir-Fry",
    "Asian-inspired",
    "Vegetarian",
    25,
    [],
    {
      "noodles": 8,
      "cabbage": 8,
      "carrots": 4,
      "soy": 2,
      "garlic": 0.25,
      "tofu": 12
    },
    [
      "Cook noodles according to package. Slice cabbage and carrots.",
      "Stir-fry protein until safely cooked, add vegetables and garlic, then toss with noodles and soy sauce.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-068",
    "Ground Turkey Noodle Stir-Fry",
    "Asian-inspired",
    "Turkey",
    25,
    [],
    {
      "noodles": 8,
      "cabbage": 8,
      "carrots": 4,
      "soy": 2,
      "garlic": 0.25,
      "turkey": 12
    },
    [
      "Cook noodles according to package. Slice cabbage and carrots.",
      "Stir-fry protein until safely cooked, add vegetables and garlic, then toss with noodles and soy sauce.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-069",
    "Chicken Parmesan Subs",
    "Italian",
    "Chicken",
    30,
    [
      "Broccoli"
    ],
    {
      "subroll": 2,
      "marinara": 8,
      "mozzarella": 4,
      "broccoli": 8,
      "chicken": 12
    },
    [
      "Cook protein or mushrooms in a skillet. Add marinara and simmer.",
      "Fill split rolls, top with mozzarella and bake at 400\u00b0F until melted. Steam broccoli.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-070",
    "Ground Turkey Parmesan Subs",
    "Italian",
    "Turkey",
    30,
    [
      "Broccoli"
    ],
    {
      "subroll": 2,
      "marinara": 8,
      "mozzarella": 4,
      "broccoli": 8,
      "turkey": 12
    },
    [
      "Cook protein or mushrooms in a skillet. Add marinara and simmer.",
      "Fill split rolls, top with mozzarella and bake at 400\u00b0F until melted. Steam broccoli.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-071",
    "Italian Sausage Parmesan Subs",
    "Italian",
    "Pork",
    30,
    [
      "Broccoli"
    ],
    {
      "subroll": 2,
      "marinara": 8,
      "mozzarella": 4,
      "broccoli": 8,
      "sausage": 12
    },
    [
      "Cook protein or mushrooms in a skillet. Add marinara and simmer.",
      "Fill split rolls, top with mozzarella and bake at 400\u00b0F until melted. Steam broccoli.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-072",
    "Mushroom Parmesan Subs",
    "Italian",
    "Vegetarian",
    30,
    [
      "Broccoli"
    ],
    {
      "subroll": 2,
      "marinara": 8,
      "mozzarella": 4,
      "broccoli": 8,
      "mushrooms": 8
    },
    [
      "Cook protein or mushrooms in a skillet. Add marinara and simmer.",
      "Fill split rolls, top with mozzarella and bake at 400\u00b0F until melted. Steam broccoli.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-073",
    "Chicken Biscuit Casserole",
    "Comfort Food",
    "Chicken",
    45,
    [],
    {
      "biscuits": 8,
      "vegetables": 10,
      "broth": 8,
      "milk": 4,
      "flour": 1,
      "butter": 1,
      "chicken": 12
    },
    [
      "Cook protein and vegetables. Make a sauce by whisking flour into melted butter, then adding broth and milk.",
      "Combine in a baking dish, top with biscuit dough and bake according to biscuit package until topping is cooked through and filling bubbles.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-074",
    "Ground Turkey Biscuit Casserole",
    "Comfort Food",
    "Turkey",
    45,
    [],
    {
      "biscuits": 8,
      "vegetables": 10,
      "broth": 8,
      "milk": 4,
      "flour": 1,
      "butter": 1,
      "turkey": 12
    },
    [
      "Cook protein and vegetables. Make a sauce by whisking flour into melted butter, then adding broth and milk.",
      "Combine in a baking dish, top with biscuit dough and bake according to biscuit package until topping is cooked through and filling bubbles.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-075",
    "Italian Sausage Biscuit Casserole",
    "Comfort Food",
    "Pork",
    45,
    [],
    {
      "biscuits": 8,
      "vegetables": 10,
      "broth": 8,
      "milk": 4,
      "flour": 1,
      "butter": 1,
      "sausage": 12
    },
    [
      "Cook protein and vegetables. Make a sauce by whisking flour into melted butter, then adding broth and milk.",
      "Combine in a baking dish, top with biscuit dough and bake according to biscuit package until topping is cooked through and filling bubbles.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-076",
    "Beef Biscuit Casserole",
    "Comfort Food",
    "Beef",
    45,
    [],
    {
      "biscuits": 8,
      "vegetables": 10,
      "broth": 8,
      "milk": 4,
      "flour": 1,
      "butter": 1,
      "beef": 12
    },
    [
      "Cook protein and vegetables. Make a sauce by whisking flour into melted butter, then adding broth and milk.",
      "Combine in a baking dish, top with biscuit dough and bake according to biscuit package until topping is cooked through and filling bubbles.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-077",
    "Beef Taco Salad",
    "Mexican",
    "Beef",
    25,
    [],
    {
      "lettuce": 0.5,
      "tomatoes": 6,
      "corn": 6,
      "cheese": 3,
      "salsa": 3,
      "taco": 0.5,
      "chips": 4,
      "beef": 12
    },
    [
      "Cook filling with taco seasoning. Heat corn.",
      "Chop lettuce and tomatoes, arrange in bowls, add filling, corn, cheese, salsa and crushed chips.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-078",
    "Ground Turkey Taco Salad",
    "Mexican",
    "Turkey",
    25,
    [],
    {
      "lettuce": 0.5,
      "tomatoes": 6,
      "corn": 6,
      "cheese": 3,
      "salsa": 3,
      "taco": 0.5,
      "chips": 4,
      "turkey": 12
    },
    [
      "Cook filling with taco seasoning. Heat corn.",
      "Chop lettuce and tomatoes, arrange in bowls, add filling, corn, cheese, salsa and crushed chips.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-079",
    "Chicken Taco Salad",
    "Mexican",
    "Chicken",
    25,
    [],
    {
      "lettuce": 0.5,
      "tomatoes": 6,
      "corn": 6,
      "cheese": 3,
      "salsa": 3,
      "taco": 0.5,
      "chips": 4,
      "chicken": 12
    },
    [
      "Cook filling with taco seasoning. Heat corn.",
      "Chop lettuce and tomatoes, arrange in bowls, add filling, corn, cheese, salsa and crushed chips.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-080",
    "Shrimp Taco Salad",
    "Mexican",
    "Seafood",
    25,
    [],
    {
      "lettuce": 0.5,
      "tomatoes": 6,
      "corn": 6,
      "cheese": 3,
      "salsa": 3,
      "taco": 0.5,
      "chips": 4,
      "shrimp": 12
    },
    [
      "Cook filling with taco seasoning. Heat corn.",
      "Chop lettuce and tomatoes, arrange in bowls, add filling, corn, cheese, salsa and crushed chips.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-081",
    "Black Bean Taco Salad",
    "Mexican",
    "Vegetarian",
    25,
    [],
    {
      "lettuce": 0.5,
      "tomatoes": 6,
      "corn": 6,
      "cheese": 3,
      "salsa": 3,
      "taco": 0.5,
      "chips": 4,
      "beans": 15
    },
    [
      "Cook filling with taco seasoning. Heat corn.",
      "Chop lettuce and tomatoes, arrange in bowls, add filling, corn, cheese, salsa and crushed chips.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-082",
    "Chicken Tomato Orzo",
    "Mediterranean",
    "Chicken",
    30,
    [],
    {
      "orzo": 8,
      "dicedtomatoes": 14.5,
      "spinach": 4,
      "garlic": 0.25,
      "feta": 3,
      "chicken": 12
    },
    [
      "Cook orzo according to package.",
      "Cook protein with garlic, add tomatoes and spinach and simmer. Fold in orzo and crumbled feta.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-083",
    "Shrimp Tomato Orzo",
    "Mediterranean",
    "Seafood",
    30,
    [],
    {
      "orzo": 8,
      "dicedtomatoes": 14.5,
      "spinach": 4,
      "garlic": 0.25,
      "feta": 3,
      "shrimp": 12
    },
    [
      "Cook orzo according to package.",
      "Cook protein with garlic, add tomatoes and spinach and simmer. Fold in orzo and crumbled feta.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-084",
    "Cod Tomato Orzo",
    "Mediterranean",
    "Seafood",
    30,
    [],
    {
      "orzo": 8,
      "dicedtomatoes": 14.5,
      "spinach": 4,
      "garlic": 0.25,
      "feta": 3,
      "cod": 12
    },
    [
      "Cook orzo according to package.",
      "Cook protein with garlic, add tomatoes and spinach and simmer. Fold in orzo and crumbled feta.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-085",
    "Italian Sausage Tomato Orzo",
    "Mediterranean",
    "Pork",
    30,
    [],
    {
      "orzo": 8,
      "dicedtomatoes": 14.5,
      "spinach": 4,
      "garlic": 0.25,
      "feta": 3,
      "sausage": 12
    },
    [
      "Cook orzo according to package.",
      "Cook protein with garlic, add tomatoes and spinach and simmer. Fold in orzo and crumbled feta.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-086",
    "Chickpea Tomato Orzo",
    "Mediterranean",
    "Vegetarian",
    30,
    [],
    {
      "orzo": 8,
      "dicedtomatoes": 14.5,
      "spinach": 4,
      "garlic": 0.25,
      "feta": 3,
      "chickpeas": 15
    },
    [
      "Cook orzo according to package.",
      "Cook protein with garlic, add tomatoes and spinach and simmer. Fold in orzo and crumbled feta.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-087",
    "Tofu Tomato Orzo",
    "Mediterranean",
    "Vegetarian",
    30,
    [],
    {
      "orzo": 8,
      "dicedtomatoes": 14.5,
      "spinach": 4,
      "garlic": 0.25,
      "feta": 3,
      "tofu": 12
    },
    [
      "Cook orzo according to package.",
      "Cook protein with garlic, add tomatoes and spinach and simmer. Fold in orzo and crumbled feta.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-088",
    "Chicken BBQ Sliders",
    "American",
    "Chicken",
    30,
    [
      "Slaw",
      "Fries"
    ],
    {
      "buns": 4,
      "bbq": 4,
      "cabbage": 8,
      "carrots": 4,
      "mayo": 2,
      "fries": 12,
      "chicken": 12
    },
    [
      "Bake fries. Shred cabbage and carrots and toss with mayonnaise.",
      "Cook protein until safely cooked, shred or crumble, mix with barbecue sauce and serve on toasted buns with slaw.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-089",
    "Pork BBQ Sliders",
    "American",
    "Pork",
    30,
    [
      "Slaw",
      "Fries"
    ],
    {
      "buns": 4,
      "bbq": 4,
      "cabbage": 8,
      "carrots": 4,
      "mayo": 2,
      "fries": 12,
      "pork": 12
    },
    [
      "Bake fries. Shred cabbage and carrots and toss with mayonnaise.",
      "Cook protein until safely cooked, shred or crumble, mix with barbecue sauce and serve on toasted buns with slaw.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-090",
    "Beef BBQ Sliders",
    "American",
    "Beef",
    30,
    [
      "Slaw",
      "Fries"
    ],
    {
      "buns": 4,
      "bbq": 4,
      "cabbage": 8,
      "carrots": 4,
      "mayo": 2,
      "fries": 12,
      "beef": 12
    },
    [
      "Bake fries. Shred cabbage and carrots and toss with mayonnaise.",
      "Cook protein until safely cooked, shred or crumble, mix with barbecue sauce and serve on toasted buns with slaw.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-091",
    "Ground Turkey BBQ Sliders",
    "American",
    "Turkey",
    30,
    [
      "Slaw",
      "Fries"
    ],
    {
      "buns": 4,
      "bbq": 4,
      "cabbage": 8,
      "carrots": 4,
      "mayo": 2,
      "fries": 12,
      "turkey": 12
    },
    [
      "Bake fries. Shred cabbage and carrots and toss with mayonnaise.",
      "Cook protein until safely cooked, shred or crumble, mix with barbecue sauce and serve on toasted buns with slaw.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-092",
    "Italian Sausage Breakfast Hash",
    "American",
    "Pork",
    30,
    [],
    {
      "potatoes": 16,
      "eggs": 4,
      "peppers": 1,
      "onion": 0.5,
      "sausage": 12
    },
    [
      "Dice potatoes and pan-fry until tender and browned.",
      "Cook filling, peppers and onion. Combine with potatoes. Crack eggs over hash, cover and cook until whites and yolks are firm.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-093",
    "Bacon Breakfast Hash",
    "American",
    "Pork",
    30,
    [],
    {
      "potatoes": 16,
      "eggs": 4,
      "peppers": 1,
      "onion": 0.5,
      "bacon": 4
    },
    [
      "Dice potatoes and pan-fry until tender and browned.",
      "Cook filling, peppers and onion. Combine with potatoes. Crack eggs over hash, cover and cook until whites and yolks are firm.",
      "Cook bacon until crisp."
    ]
  ],
  [
    "expansion-094",
    "Ground Turkey Breakfast Hash",
    "American",
    "Turkey",
    30,
    [],
    {
      "potatoes": 16,
      "eggs": 4,
      "peppers": 1,
      "onion": 0.5,
      "turkey": 12
    },
    [
      "Dice potatoes and pan-fry until tender and browned.",
      "Cook filling, peppers and onion. Combine with potatoes. Crack eggs over hash, cover and cook until whites and yolks are firm.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-095",
    "Beef Breakfast Hash",
    "American",
    "Beef",
    30,
    [],
    {
      "potatoes": 16,
      "eggs": 4,
      "peppers": 1,
      "onion": 0.5,
      "beef": 12
    },
    [
      "Dice potatoes and pan-fry until tender and browned.",
      "Cook filling, peppers and onion. Combine with potatoes. Crack eggs over hash, cover and cook until whites and yolks are firm.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-096",
    "Mushroom Breakfast Hash",
    "American",
    "Vegetarian",
    30,
    [],
    {
      "potatoes": 16,
      "eggs": 4,
      "peppers": 1,
      "onion": 0.5,
      "mushrooms": 8
    },
    [
      "Dice potatoes and pan-fry until tender and browned.",
      "Cook filling, peppers and onion. Combine with potatoes. Crack eggs over hash, cover and cook until whites and yolks are firm.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-097",
    "Chicken Tortilla Soup",
    "Mexican",
    "Chicken",
    35,
    [],
    {
      "broth": 24,
      "dicedtomatoes": 14.5,
      "corn": 6,
      "taco": 0.5,
      "chips": 3,
      "cheese": 2,
      "chicken": 12
    },
    [
      "Cook filling in a soup pot. Add broth, tomatoes, corn and seasoning.",
      "Simmer 20 minutes and serve topped with tortilla chips and cheese.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-098",
    "Ground Turkey Tortilla Soup",
    "Mexican",
    "Turkey",
    35,
    [],
    {
      "broth": 24,
      "dicedtomatoes": 14.5,
      "corn": 6,
      "taco": 0.5,
      "chips": 3,
      "cheese": 2,
      "turkey": 12
    },
    [
      "Cook filling in a soup pot. Add broth, tomatoes, corn and seasoning.",
      "Simmer 20 minutes and serve topped with tortilla chips and cheese.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-099",
    "Beef Tortilla Soup",
    "Mexican",
    "Beef",
    35,
    [],
    {
      "broth": 24,
      "dicedtomatoes": 14.5,
      "corn": 6,
      "taco": 0.5,
      "chips": 3,
      "cheese": 2,
      "beef": 12
    },
    [
      "Cook filling in a soup pot. Add broth, tomatoes, corn and seasoning.",
      "Simmer 20 minutes and serve topped with tortilla chips and cheese.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-100",
    "Black Bean Tortilla Soup",
    "Mexican",
    "Vegetarian",
    35,
    [],
    {
      "dicedtomatoes": 14.5,
      "corn": 6,
      "taco": 0.5,
      "chips": 3,
      "cheese": 2,
      "beans": 15,
      "vegstock": 24
    },
    [
      "Cook filling in a soup pot. Add broth, tomatoes, corn and seasoning.",
      "Simmer 20 minutes and serve topped with tortilla chips and cheese.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-101",
    "Chickpea Tortilla Soup",
    "Mexican",
    "Vegetarian",
    35,
    [],
    {
      "dicedtomatoes": 14.5,
      "corn": 6,
      "taco": 0.5,
      "chips": 3,
      "cheese": 2,
      "chickpeas": 15,
      "vegstock": 24
    },
    [
      "Cook filling in a soup pot. Add broth, tomatoes, corn and seasoning.",
      "Simmer 20 minutes and serve topped with tortilla chips and cheese.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-102",
    "Chicken Rice Pilaf Skillet",
    "Mediterranean",
    "Chicken",
    35,
    [],
    {
      "rice": 6,
      "broth": 12,
      "carrots": 4,
      "onion": 0.5,
      "peas": 6,
      "lemon": 1,
      "chicken": 12
    },
    [
      "Cook protein in a skillet and set aside. Saut\u00e9 diced carrots and onion.",
      "Add rice and broth, cover and simmer until rice is tender. Stir in peas, cooked protein and lemon juice.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-103",
    "Chicken Thighs Rice Pilaf Skillet",
    "Mediterranean",
    "Chicken",
    35,
    [],
    {
      "rice": 6,
      "broth": 12,
      "carrots": 4,
      "onion": 0.5,
      "peas": 6,
      "lemon": 1,
      "thighs": 12
    },
    [
      "Cook protein in a skillet and set aside. Saut\u00e9 diced carrots and onion.",
      "Add rice and broth, cover and simmer until rice is tender. Stir in peas, cooked protein and lemon juice.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-104",
    "Pork Rice Pilaf Skillet",
    "Mediterranean",
    "Pork",
    35,
    [],
    {
      "rice": 6,
      "broth": 12,
      "carrots": 4,
      "onion": 0.5,
      "peas": 6,
      "lemon": 1,
      "pork": 12
    },
    [
      "Cook protein in a skillet and set aside. Saut\u00e9 diced carrots and onion.",
      "Add rice and broth, cover and simmer until rice is tender. Stir in peas, cooked protein and lemon juice.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-105",
    "Ground Turkey Rice Pilaf Skillet",
    "Mediterranean",
    "Turkey",
    35,
    [],
    {
      "rice": 6,
      "broth": 12,
      "carrots": 4,
      "onion": 0.5,
      "peas": 6,
      "lemon": 1,
      "turkey": 12
    },
    [
      "Cook protein in a skillet and set aside. Saut\u00e9 diced carrots and onion.",
      "Add rice and broth, cover and simmer until rice is tender. Stir in peas, cooked protein and lemon juice.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-106",
    "Chickpea Rice Pilaf Skillet",
    "Mediterranean",
    "Vegetarian",
    35,
    [],
    {
      "rice": 6,
      "carrots": 4,
      "onion": 0.5,
      "peas": 6,
      "lemon": 1,
      "chickpeas": 15,
      "vegstock": 12
    },
    [
      "Cook protein in a skillet and set aside. Saut\u00e9 diced carrots and onion.",
      "Add rice and broth, cover and simmer until rice is tender. Stir in peas, cooked protein and lemon juice.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-107",
    "Lentil Rice Pilaf Skillet",
    "Mediterranean",
    "Vegetarian",
    35,
    [],
    {
      "rice": 6,
      "carrots": 4,
      "onion": 0.5,
      "peas": 6,
      "lemon": 1,
      "lentils": 15,
      "vegstock": 12
    },
    [
      "Cook protein in a skillet and set aside. Saut\u00e9 diced carrots and onion.",
      "Add rice and broth, cover and simmer until rice is tender. Stir in peas, cooked protein and lemon juice.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-108",
    "Chicken Baked Mac and Cheese",
    "Comfort Food",
    "Chicken",
    40,
    [],
    {
      "pasta": 8,
      "cheese": 6,
      "milk": 8,
      "flour": 1,
      "butter": 1,
      "breadcrumbs": 1,
      "chicken": 12
    },
    [
      "Boil pasta. Cook filling separately. Melt butter, whisk in flour and milk and simmer until thick.",
      "Stir in cheese, pasta and filling. Top with breadcrumbs and bake at 375\u00b0F until golden.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-109",
    "Bacon Baked Mac and Cheese",
    "Comfort Food",
    "Pork",
    40,
    [],
    {
      "pasta": 8,
      "cheese": 6,
      "milk": 8,
      "flour": 1,
      "butter": 1,
      "breadcrumbs": 1,
      "bacon": 4
    },
    [
      "Boil pasta. Cook filling separately. Melt butter, whisk in flour and milk and simmer until thick.",
      "Stir in cheese, pasta and filling. Top with breadcrumbs and bake at 375\u00b0F until golden.",
      "Cook bacon until crisp."
    ]
  ],
  [
    "expansion-110",
    "Italian Sausage Baked Mac and Cheese",
    "Comfort Food",
    "Pork",
    40,
    [],
    {
      "pasta": 8,
      "cheese": 6,
      "milk": 8,
      "flour": 1,
      "butter": 1,
      "breadcrumbs": 1,
      "sausage": 12
    },
    [
      "Boil pasta. Cook filling separately. Melt butter, whisk in flour and milk and simmer until thick.",
      "Stir in cheese, pasta and filling. Top with breadcrumbs and bake at 375\u00b0F until golden.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-111",
    "Beef Baked Mac and Cheese",
    "Comfort Food",
    "Beef",
    40,
    [],
    {
      "pasta": 8,
      "cheese": 6,
      "milk": 8,
      "flour": 1,
      "butter": 1,
      "breadcrumbs": 1,
      "beef": 12
    },
    [
      "Boil pasta. Cook filling separately. Melt butter, whisk in flour and milk and simmer until thick.",
      "Stir in cheese, pasta and filling. Top with breadcrumbs and bake at 375\u00b0F until golden.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-112",
    "Broccoli Baked Mac and Cheese",
    "Comfort Food",
    "Vegetarian",
    40,
    [],
    {
      "pasta": 8,
      "cheese": 6,
      "milk": 8,
      "flour": 1,
      "butter": 1,
      "breadcrumbs": 1,
      "broccoli": 8
    },
    [
      "Boil pasta. Cook filling separately. Melt butter, whisk in flour and milk and simmer until thick.",
      "Stir in cheese, pasta and filling. Top with breadcrumbs and bake at 375\u00b0F until golden.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-113",
    "Chicken Lettuce Cups",
    "Asian-inspired",
    "Chicken",
    25,
    [
      "Rice"
    ],
    {
      "lettuce": 0.5,
      "rice": 6,
      "carrots": 4,
      "soy": 2,
      "garlic": 0.25,
      "honey": 1,
      "chicken": 12
    },
    [
      "Cook rice. Separate and wash lettuce leaves.",
      "Cook chopped filling with grated carrots and garlic; stir in soy and honey. Spoon into lettuce cups and serve with rice.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-114",
    "Ground Turkey Lettuce Cups",
    "Asian-inspired",
    "Turkey",
    25,
    [
      "Rice"
    ],
    {
      "lettuce": 0.5,
      "rice": 6,
      "carrots": 4,
      "soy": 2,
      "garlic": 0.25,
      "honey": 1,
      "turkey": 12
    },
    [
      "Cook rice. Separate and wash lettuce leaves.",
      "Cook chopped filling with grated carrots and garlic; stir in soy and honey. Spoon into lettuce cups and serve with rice.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-115",
    "Beef Lettuce Cups",
    "Asian-inspired",
    "Beef",
    25,
    [
      "Rice"
    ],
    {
      "lettuce": 0.5,
      "rice": 6,
      "carrots": 4,
      "soy": 2,
      "garlic": 0.25,
      "honey": 1,
      "beef": 12
    },
    [
      "Cook rice. Separate and wash lettuce leaves.",
      "Cook chopped filling with grated carrots and garlic; stir in soy and honey. Spoon into lettuce cups and serve with rice.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-116",
    "Pork Lettuce Cups",
    "Asian-inspired",
    "Pork",
    25,
    [
      "Rice"
    ],
    {
      "lettuce": 0.5,
      "rice": 6,
      "carrots": 4,
      "soy": 2,
      "garlic": 0.25,
      "honey": 1,
      "pork": 12
    },
    [
      "Cook rice. Separate and wash lettuce leaves.",
      "Cook chopped filling with grated carrots and garlic; stir in soy and honey. Spoon into lettuce cups and serve with rice.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-117",
    "Tofu Lettuce Cups",
    "Asian-inspired",
    "Vegetarian",
    25,
    [
      "Rice"
    ],
    {
      "lettuce": 0.5,
      "rice": 6,
      "carrots": 4,
      "soy": 2,
      "garlic": 0.25,
      "honey": 1,
      "tofu": 12
    },
    [
      "Cook rice. Separate and wash lettuce leaves.",
      "Cook chopped filling with grated carrots and garlic; stir in soy and honey. Spoon into lettuce cups and serve with rice.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-118",
    "Shrimp Lettuce Cups",
    "Asian-inspired",
    "Seafood",
    25,
    [
      "Rice"
    ],
    {
      "lettuce": 0.5,
      "rice": 6,
      "carrots": 4,
      "soy": 2,
      "garlic": 0.25,
      "honey": 1,
      "shrimp": 12
    },
    [
      "Cook rice. Separate and wash lettuce leaves.",
      "Cook chopped filling with grated carrots and garlic; stir in soy and honey. Spoon into lettuce cups and serve with rice.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-119",
    "Steak Stroganoff",
    "Comfort Food",
    "Beef",
    30,
    [],
    {
      "noodles": 8,
      "mushrooms": 6,
      "onion": 0.5,
      "sourcream": 4,
      "broth": 6,
      "flour": 0.5,
      "steak": 12
    },
    [
      "Cook noodles. Sear protein or mushrooms and saut\u00e9 onion.",
      "Stir flour into skillet, add broth and simmer until thick. Remove from heat, stir in sour cream and serve over noodles.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-120",
    "Beef Stroganoff",
    "Comfort Food",
    "Beef",
    30,
    [],
    {
      "noodles": 8,
      "mushrooms": 6,
      "onion": 0.5,
      "sourcream": 4,
      "broth": 6,
      "flour": 0.5,
      "beef": 12
    },
    [
      "Cook noodles. Sear protein or mushrooms and saut\u00e9 onion.",
      "Stir flour into skillet, add broth and simmer until thick. Remove from heat, stir in sour cream and serve over noodles.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-121",
    "Chicken Stroganoff",
    "Comfort Food",
    "Chicken",
    30,
    [],
    {
      "noodles": 8,
      "mushrooms": 6,
      "onion": 0.5,
      "sourcream": 4,
      "broth": 6,
      "flour": 0.5,
      "chicken": 12
    },
    [
      "Cook noodles. Sear protein or mushrooms and saut\u00e9 onion.",
      "Stir flour into skillet, add broth and simmer until thick. Remove from heat, stir in sour cream and serve over noodles.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-122",
    "Ground Turkey Stroganoff",
    "Comfort Food",
    "Turkey",
    30,
    [],
    {
      "noodles": 8,
      "mushrooms": 6,
      "onion": 0.5,
      "sourcream": 4,
      "broth": 6,
      "flour": 0.5,
      "turkey": 12
    },
    [
      "Cook noodles. Sear protein or mushrooms and saut\u00e9 onion.",
      "Stir flour into skillet, add broth and simmer until thick. Remove from heat, stir in sour cream and serve over noodles.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-123",
    "Mushroom Stroganoff",
    "Comfort Food",
    "Vegetarian",
    30,
    [],
    {
      "noodles": 8,
      "mushrooms": 14,
      "onion": 0.5,
      "sourcream": 4,
      "flour": 0.5,
      "vegstock": 6
    },
    [
      "Cook noodles. Sear protein or mushrooms and saut\u00e9 onion.",
      "Stir flour into skillet, add broth and simmer until thick. Remove from heat, stir in sour cream and serve over noodles.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-124",
    "Chicken Sweet Potato Bowls",
    "American",
    "Chicken",
    40,
    [
      "Roasted broccoli"
    ],
    {
      "sweetpotato": 16,
      "broccoli": 8,
      "yogurt": 3,
      "lemon": 1,
      "chicken": 12
    },
    [
      "Cube sweet potatoes and roast at 425\u00b0F until tender; add broccoli for final 12 minutes.",
      "Cook protein separately. Arrange in bowls and drizzle with yogurt mixed with lemon juice.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-125",
    "Ground Turkey Sweet Potato Bowls",
    "American",
    "Turkey",
    40,
    [
      "Roasted broccoli"
    ],
    {
      "sweetpotato": 16,
      "broccoli": 8,
      "yogurt": 3,
      "lemon": 1,
      "turkey": 12
    },
    [
      "Cube sweet potatoes and roast at 425\u00b0F until tender; add broccoli for final 12 minutes.",
      "Cook protein separately. Arrange in bowls and drizzle with yogurt mixed with lemon juice.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-126",
    "Beef Sweet Potato Bowls",
    "American",
    "Beef",
    40,
    [
      "Roasted broccoli"
    ],
    {
      "sweetpotato": 16,
      "broccoli": 8,
      "yogurt": 3,
      "lemon": 1,
      "beef": 12
    },
    [
      "Cube sweet potatoes and roast at 425\u00b0F until tender; add broccoli for final 12 minutes.",
      "Cook protein separately. Arrange in bowls and drizzle with yogurt mixed with lemon juice.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-127",
    "Chickpea Sweet Potato Bowls",
    "American",
    "Vegetarian",
    40,
    [
      "Roasted broccoli"
    ],
    {
      "sweetpotato": 16,
      "broccoli": 8,
      "yogurt": 3,
      "lemon": 1,
      "chickpeas": 15
    },
    [
      "Cube sweet potatoes and roast at 425\u00b0F until tender; add broccoli for final 12 minutes.",
      "Cook protein separately. Arrange in bowls and drizzle with yogurt mixed with lemon juice.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-128",
    "Tofu Sweet Potato Bowls",
    "American",
    "Vegetarian",
    40,
    [
      "Roasted broccoli"
    ],
    {
      "sweetpotato": 16,
      "broccoli": 8,
      "yogurt": 3,
      "lemon": 1,
      "tofu": 12
    },
    [
      "Cube sweet potatoes and roast at 425\u00b0F until tender; add broccoli for final 12 minutes.",
      "Cook protein separately. Arrange in bowls and drizzle with yogurt mixed with lemon juice.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-129",
    "Salmon Sweet Potato Bowls",
    "American",
    "Seafood",
    40,
    [
      "Roasted broccoli"
    ],
    {
      "sweetpotato": 16,
      "broccoli": 8,
      "yogurt": 3,
      "lemon": 1,
      "salmon": 12
    },
    [
      "Cube sweet potatoes and roast at 425\u00b0F until tender; add broccoli for final 12 minutes.",
      "Cook protein separately. Arrange in bowls and drizzle with yogurt mixed with lemon juice.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-130",
    "Chicken French Bread Pizza",
    "Italian",
    "Chicken",
    25,
    [],
    {
      "frenchbread": 8,
      "marinara": 6,
      "mozzarella": 5,
      "peppers": 1,
      "chicken": 12
    },
    [
      "Cook topping and slice pepper. Split bread lengthwise.",
      "Spread sauce on bread, add toppings and cheese. Bake at 425\u00b0F until crisp and melted.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-131",
    "Italian Sausage French Bread Pizza",
    "Italian",
    "Pork",
    25,
    [],
    {
      "frenchbread": 8,
      "marinara": 6,
      "mozzarella": 5,
      "peppers": 1,
      "sausage": 12
    },
    [
      "Cook topping and slice pepper. Split bread lengthwise.",
      "Spread sauce on bread, add toppings and cheese. Bake at 425\u00b0F until crisp and melted.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-132",
    "Beef French Bread Pizza",
    "Italian",
    "Beef",
    25,
    [],
    {
      "frenchbread": 8,
      "marinara": 6,
      "mozzarella": 5,
      "peppers": 1,
      "beef": 12
    },
    [
      "Cook topping and slice pepper. Split bread lengthwise.",
      "Spread sauce on bread, add toppings and cheese. Bake at 425\u00b0F until crisp and melted.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-133",
    "Bacon French Bread Pizza",
    "Italian",
    "Pork",
    25,
    [],
    {
      "frenchbread": 8,
      "marinara": 6,
      "mozzarella": 5,
      "peppers": 1,
      "bacon": 4
    },
    [
      "Cook topping and slice pepper. Split bread lengthwise.",
      "Spread sauce on bread, add toppings and cheese. Bake at 425\u00b0F until crisp and melted.",
      "Cook bacon until crisp."
    ]
  ],
  [
    "expansion-134",
    "Mushroom French Bread Pizza",
    "Italian",
    "Vegetarian",
    25,
    [],
    {
      "frenchbread": 8,
      "marinara": 6,
      "mozzarella": 5,
      "peppers": 1,
      "mushrooms": 8
    },
    [
      "Cook topping and slice pepper. Split bread lengthwise.",
      "Spread sauce on bread, add toppings and cheese. Bake at 425\u00b0F until crisp and melted.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-135",
    "Beef Cornbread Bake",
    "Comfort Food",
    "Beef",
    45,
    [],
    {
      "cornbread": 8.5,
      "eggs": 1,
      "milk": 3,
      "corn": 6,
      "dicedtomatoes": 8,
      "cheese": 3,
      "beef": 12
    },
    [
      "Cook filling, mix with corn and tomatoes and spread in baking dish.",
      "Prepare cornbread mix with egg and milk according to package (adjust if needed). Spread over filling, add cheese and bake until cornbread is fully cooked.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-136",
    "Ground Turkey Cornbread Bake",
    "Comfort Food",
    "Turkey",
    45,
    [],
    {
      "cornbread": 8.5,
      "eggs": 1,
      "milk": 3,
      "corn": 6,
      "dicedtomatoes": 8,
      "cheese": 3,
      "turkey": 12
    },
    [
      "Cook filling, mix with corn and tomatoes and spread in baking dish.",
      "Prepare cornbread mix with egg and milk according to package (adjust if needed). Spread over filling, add cheese and bake until cornbread is fully cooked.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-137",
    "Italian Sausage Cornbread Bake",
    "Comfort Food",
    "Pork",
    45,
    [],
    {
      "cornbread": 8.5,
      "eggs": 1,
      "milk": 3,
      "corn": 6,
      "dicedtomatoes": 8,
      "cheese": 3,
      "sausage": 12
    },
    [
      "Cook filling, mix with corn and tomatoes and spread in baking dish.",
      "Prepare cornbread mix with egg and milk according to package (adjust if needed). Spread over filling, add cheese and bake until cornbread is fully cooked.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-138",
    "Chicken Cornbread Bake",
    "Comfort Food",
    "Chicken",
    45,
    [],
    {
      "cornbread": 8.5,
      "eggs": 1,
      "milk": 3,
      "corn": 6,
      "dicedtomatoes": 8,
      "cheese": 3,
      "chicken": 12
    },
    [
      "Cook filling, mix with corn and tomatoes and spread in baking dish.",
      "Prepare cornbread mix with egg and milk according to package (adjust if needed). Spread over filling, add cheese and bake until cornbread is fully cooked.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-139",
    "Black Bean Cornbread Bake",
    "Comfort Food",
    "Vegetarian",
    45,
    [],
    {
      "cornbread": 8.5,
      "eggs": 1,
      "milk": 3,
      "corn": 6,
      "dicedtomatoes": 8,
      "cheese": 3,
      "beans": 15
    },
    [
      "Cook filling, mix with corn and tomatoes and spread in baking dish.",
      "Prepare cornbread mix with egg and milk according to package (adjust if needed). Spread over filling, add cheese and bake until cornbread is fully cooked.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-140",
    "Chicken Mediterranean Grain Salad",
    "Mediterranean",
    "Chicken",
    30,
    [],
    {
      "quinoa": 6,
      "cucumber": 1,
      "tomatoes": 6,
      "feta": 3,
      "lemon": 1,
      "chicken": 12
    },
    [
      "Cook quinoa and cool slightly. Cook protein until safely done.",
      "Dice cucumber and tomatoes, toss with quinoa, feta and lemon juice. Top with protein.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-141",
    "Shrimp Mediterranean Grain Salad",
    "Mediterranean",
    "Seafood",
    30,
    [],
    {
      "quinoa": 6,
      "cucumber": 1,
      "tomatoes": 6,
      "feta": 3,
      "lemon": 1,
      "shrimp": 12
    },
    [
      "Cook quinoa and cool slightly. Cook protein until safely done.",
      "Dice cucumber and tomatoes, toss with quinoa, feta and lemon juice. Top with protein.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-142",
    "Chickpea Mediterranean Grain Salad",
    "Mediterranean",
    "Vegetarian",
    30,
    [],
    {
      "quinoa": 6,
      "cucumber": 1,
      "tomatoes": 6,
      "feta": 3,
      "lemon": 1,
      "chickpeas": 15
    },
    [
      "Cook quinoa and cool slightly. Cook protein until safely done.",
      "Dice cucumber and tomatoes, toss with quinoa, feta and lemon juice. Top with protein.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-143",
    "Tofu Mediterranean Grain Salad",
    "Mediterranean",
    "Vegetarian",
    30,
    [],
    {
      "quinoa": 6,
      "cucumber": 1,
      "tomatoes": 6,
      "feta": 3,
      "lemon": 1,
      "tofu": 12
    },
    [
      "Cook quinoa and cool slightly. Cook protein until safely done.",
      "Dice cucumber and tomatoes, toss with quinoa, feta and lemon juice. Top with protein.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-144",
    "Salmon Mediterranean Grain Salad",
    "Mediterranean",
    "Seafood",
    30,
    [],
    {
      "quinoa": 6,
      "cucumber": 1,
      "tomatoes": 6,
      "feta": 3,
      "lemon": 1,
      "salmon": 12
    },
    [
      "Cook quinoa and cool slightly. Cook protein until safely done.",
      "Dice cucumber and tomatoes, toss with quinoa, feta and lemon juice. Top with protein.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-145",
    "Chicken Ramen Bowls",
    "Asian-inspired",
    "Chicken",
    30,
    [],
    {
      "ramen": 6,
      "broth": 24,
      "spinach": 4,
      "carrots": 4,
      "soy": 1,
      "chicken": 12
    },
    [
      "Bring broth to a simmer, add sliced carrots and ramen noodles.",
      "Cook protein separately until safely done (boil eggs until firm). Add spinach and soy to broth and top bowls with protein.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-146",
    "Pork Ramen Bowls",
    "Asian-inspired",
    "Pork",
    30,
    [],
    {
      "ramen": 6,
      "broth": 24,
      "spinach": 4,
      "carrots": 4,
      "soy": 1,
      "pork": 12
    },
    [
      "Bring broth to a simmer, add sliced carrots and ramen noodles.",
      "Cook protein separately until safely done (boil eggs until firm). Add spinach and soy to broth and top bowls with protein.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-147",
    "Steak Ramen Bowls",
    "Asian-inspired",
    "Beef",
    30,
    [],
    {
      "ramen": 6,
      "broth": 24,
      "spinach": 4,
      "carrots": 4,
      "soy": 1,
      "steak": 12
    },
    [
      "Bring broth to a simmer, add sliced carrots and ramen noodles.",
      "Cook protein separately until safely done (boil eggs until firm). Add spinach and soy to broth and top bowls with protein.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-148",
    "Shrimp Ramen Bowls",
    "Asian-inspired",
    "Seafood",
    30,
    [],
    {
      "ramen": 6,
      "broth": 24,
      "spinach": 4,
      "carrots": 4,
      "soy": 1,
      "shrimp": 12
    },
    [
      "Bring broth to a simmer, add sliced carrots and ramen noodles.",
      "Cook protein separately until safely done (boil eggs until firm). Add spinach and soy to broth and top bowls with protein.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-149",
    "Tofu Ramen Bowls",
    "Asian-inspired",
    "Vegetarian",
    30,
    [],
    {
      "ramen": 6,
      "spinach": 4,
      "carrots": 4,
      "soy": 1,
      "tofu": 12,
      "vegstock": 24
    },
    [
      "Bring broth to a simmer, add sliced carrots and ramen noodles.",
      "Cook protein separately until safely done (boil eggs until firm). Add spinach and soy to broth and top bowls with protein.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-150",
    "Egg Ramen Bowls",
    "Asian-inspired",
    "Vegetarian",
    30,
    [],
    {
      "ramen": 6,
      "spinach": 4,
      "carrots": 4,
      "soy": 1,
      "eggs": 4,
      "vegstock": 24
    },
    [
      "Bring broth to a simmer, add sliced carrots and ramen noodles.",
      "Cook protein separately until safely done (boil eggs until firm). Add spinach and soy to broth and top bowls with protein.",
      "Cook eggs until whites and yolks are firm."
    ]
  ],
  [
    "expansion-151",
    "Beef Sloppy Sandwiches",
    "American",
    "Beef",
    30,
    [
      "Fries"
    ],
    {
      "buns": 2,
      "marinara": 8,
      "onion": 0.5,
      "peppers": 1,
      "bbq": 2,
      "fries": 12,
      "beef": 12
    },
    [
      "Bake fries. Cook crumbled or finely chopped filling with onion and pepper.",
      "Add marinara and barbecue sauce, simmer until thick and serve on toasted buns.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-152",
    "Ground Turkey Sloppy Sandwiches",
    "American",
    "Turkey",
    30,
    [
      "Fries"
    ],
    {
      "buns": 2,
      "marinara": 8,
      "onion": 0.5,
      "peppers": 1,
      "bbq": 2,
      "fries": 12,
      "turkey": 12
    },
    [
      "Bake fries. Cook crumbled or finely chopped filling with onion and pepper.",
      "Add marinara and barbecue sauce, simmer until thick and serve on toasted buns.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-153",
    "Chicken Sloppy Sandwiches",
    "American",
    "Chicken",
    30,
    [
      "Fries"
    ],
    {
      "buns": 2,
      "marinara": 8,
      "onion": 0.5,
      "peppers": 1,
      "bbq": 2,
      "fries": 12,
      "chicken": 12
    },
    [
      "Bake fries. Cook crumbled or finely chopped filling with onion and pepper.",
      "Add marinara and barbecue sauce, simmer until thick and serve on toasted buns.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-154",
    "Lentil Sloppy Sandwiches",
    "American",
    "Vegetarian",
    30,
    [
      "Fries"
    ],
    {
      "buns": 2,
      "marinara": 8,
      "onion": 0.5,
      "peppers": 1,
      "bbq": 2,
      "fries": 12,
      "lentils": 15
    },
    [
      "Bake fries. Cook crumbled or finely chopped filling with onion and pepper.",
      "Add marinara and barbecue sauce, simmer until thick and serve on toasted buns.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-155",
    "Chicken Broccoli Rice Bake",
    "Comfort Food",
    "Chicken",
    45,
    [],
    {
      "rice": 6,
      "broccoli": 10,
      "cheese": 5,
      "milk": 6,
      "flour": 1,
      "butter": 1,
      "chicken": 12
    },
    [
      "Cook rice, broccoli and protein separately. Make cheese sauce with butter, flour, milk and cheese.",
      "Combine in baking dish and bake at 375\u00b0F until bubbling.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-156",
    "Ground Turkey Broccoli Rice Bake",
    "Comfort Food",
    "Turkey",
    45,
    [],
    {
      "rice": 6,
      "broccoli": 10,
      "cheese": 5,
      "milk": 6,
      "flour": 1,
      "butter": 1,
      "turkey": 12
    },
    [
      "Cook rice, broccoli and protein separately. Make cheese sauce with butter, flour, milk and cheese.",
      "Combine in baking dish and bake at 375\u00b0F until bubbling.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-157",
    "Italian Sausage Broccoli Rice Bake",
    "Comfort Food",
    "Pork",
    45,
    [],
    {
      "rice": 6,
      "broccoli": 10,
      "cheese": 5,
      "milk": 6,
      "flour": 1,
      "butter": 1,
      "sausage": 12
    },
    [
      "Cook rice, broccoli and protein separately. Make cheese sauce with butter, flour, milk and cheese.",
      "Combine in baking dish and bake at 375\u00b0F until bubbling.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-158",
    "Tofu Broccoli Rice Bake",
    "Comfort Food",
    "Vegetarian",
    45,
    [],
    {
      "rice": 6,
      "broccoli": 10,
      "cheese": 5,
      "milk": 6,
      "flour": 1,
      "butter": 1,
      "tofu": 12
    },
    [
      "Cook rice, broccoli and protein separately. Make cheese sauce with butter, flour, milk and cheese.",
      "Combine in baking dish and bake at 375\u00b0F until bubbling.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-159",
    "Shrimp Broccoli Rice Bake",
    "Comfort Food",
    "Seafood",
    45,
    [],
    {
      "rice": 6,
      "broccoli": 10,
      "cheese": 5,
      "milk": 6,
      "flour": 1,
      "butter": 1,
      "shrimp": 12
    },
    [
      "Cook rice, broccoli and protein separately. Make cheese sauce with butter, flour, milk and cheese.",
      "Combine in baking dish and bake at 375\u00b0F until bubbling.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-160",
    "Steak Fajita Stuffed Potatoes",
    "Mexican",
    "Beef",
    55,
    [],
    {
      "potatoes": 24,
      "peppers": 1,
      "onion": 0.5,
      "taco": 0.5,
      "cheese": 3,
      "sourcream": 2,
      "steak": 12
    },
    [
      "Bake potatoes at 425\u00b0F until tender.",
      "Cook sliced filling with peppers, onion and seasoning. Split potatoes and top with filling, cheese and sour cream.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-161",
    "Pork Fajita Stuffed Potatoes",
    "Mexican",
    "Pork",
    55,
    [],
    {
      "potatoes": 24,
      "peppers": 1,
      "onion": 0.5,
      "taco": 0.5,
      "cheese": 3,
      "sourcream": 2,
      "pork": 12
    },
    [
      "Bake potatoes at 425\u00b0F until tender.",
      "Cook sliced filling with peppers, onion and seasoning. Split potatoes and top with filling, cheese and sour cream.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-162",
    "Black Bean Fajita Stuffed Potatoes",
    "Mexican",
    "Vegetarian",
    55,
    [],
    {
      "potatoes": 24,
      "peppers": 1,
      "onion": 0.5,
      "taco": 0.5,
      "cheese": 3,
      "sourcream": 2,
      "beans": 15
    },
    [
      "Bake potatoes at 425\u00b0F until tender.",
      "Cook sliced filling with peppers, onion and seasoning. Split potatoes and top with filling, cheese and sour cream.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-163",
    "Ground Turkey Fajita Stuffed Potatoes",
    "Mexican",
    "Turkey",
    55,
    [],
    {
      "potatoes": 24,
      "peppers": 1,
      "onion": 0.5,
      "taco": 0.5,
      "cheese": 3,
      "sourcream": 2,
      "turkey": 12
    },
    [
      "Bake potatoes at 425\u00b0F until tender.",
      "Cook sliced filling with peppers, onion and seasoning. Split potatoes and top with filling, cheese and sour cream.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-164",
    "Chicken Lemon Couscous",
    "Mediterranean",
    "Chicken",
    25,
    [
      "Green beans"
    ],
    {
      "couscous": 6,
      "greenbeans": 8,
      "lemon": 1,
      "garlic": 0.25,
      "butter": 1,
      "chicken": 12
    },
    [
      "Prepare couscous according to package and steam green beans.",
      "Cook protein with garlic and butter until safely done. Finish with lemon juice and serve over couscous.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-165",
    "Cod Lemon Couscous",
    "Mediterranean",
    "Seafood",
    25,
    [
      "Green beans"
    ],
    {
      "couscous": 6,
      "greenbeans": 8,
      "lemon": 1,
      "garlic": 0.25,
      "butter": 1,
      "cod": 12
    },
    [
      "Prepare couscous according to package and steam green beans.",
      "Cook protein with garlic and butter until safely done. Finish with lemon juice and serve over couscous.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-166",
    "Shrimp Lemon Couscous",
    "Mediterranean",
    "Seafood",
    25,
    [
      "Green beans"
    ],
    {
      "couscous": 6,
      "greenbeans": 8,
      "lemon": 1,
      "garlic": 0.25,
      "butter": 1,
      "shrimp": 12
    },
    [
      "Prepare couscous according to package and steam green beans.",
      "Cook protein with garlic and butter until safely done. Finish with lemon juice and serve over couscous.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-167",
    "Salmon Lemon Couscous",
    "Mediterranean",
    "Seafood",
    25,
    [
      "Green beans"
    ],
    {
      "couscous": 6,
      "greenbeans": 8,
      "lemon": 1,
      "garlic": 0.25,
      "butter": 1,
      "salmon": 12
    },
    [
      "Prepare couscous according to package and steam green beans.",
      "Cook protein with garlic and butter until safely done. Finish with lemon juice and serve over couscous.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-168",
    "Chickpea Lemon Couscous",
    "Mediterranean",
    "Vegetarian",
    25,
    [
      "Green beans"
    ],
    {
      "couscous": 6,
      "greenbeans": 8,
      "lemon": 1,
      "garlic": 0.25,
      "butter": 1,
      "chickpeas": 15
    },
    [
      "Prepare couscous according to package and steam green beans.",
      "Cook protein with garlic and butter until safely done. Finish with lemon juice and serve over couscous.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-169",
    "Beef Crunchy Tostadas",
    "Mexican",
    "Beef",
    25,
    [],
    {
      "tostadas": 6,
      "beans": 6,
      "lettuce": 0.25,
      "salsa": 3,
      "cheese": 3,
      "taco": 0.5,
      "beef": 12
    },
    [
      "Cook filling with seasoning and warm beans.",
      "Spread mashed beans on tostadas, add filling, lettuce, salsa and cheese.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-170",
    "Chicken Crunchy Tostadas",
    "Mexican",
    "Chicken",
    25,
    [],
    {
      "tostadas": 6,
      "beans": 6,
      "lettuce": 0.25,
      "salsa": 3,
      "cheese": 3,
      "taco": 0.5,
      "chicken": 12
    },
    [
      "Cook filling with seasoning and warm beans.",
      "Spread mashed beans on tostadas, add filling, lettuce, salsa and cheese.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-171",
    "Ground Turkey Crunchy Tostadas",
    "Mexican",
    "Turkey",
    25,
    [],
    {
      "tostadas": 6,
      "beans": 6,
      "lettuce": 0.25,
      "salsa": 3,
      "cheese": 3,
      "taco": 0.5,
      "turkey": 12
    },
    [
      "Cook filling with seasoning and warm beans.",
      "Spread mashed beans on tostadas, add filling, lettuce, salsa and cheese.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-172",
    "Shrimp Crunchy Tostadas",
    "Mexican",
    "Seafood",
    25,
    [],
    {
      "tostadas": 6,
      "beans": 6,
      "lettuce": 0.25,
      "salsa": 3,
      "cheese": 3,
      "taco": 0.5,
      "shrimp": 12
    },
    [
      "Cook filling with seasoning and warm beans.",
      "Spread mashed beans on tostadas, add filling, lettuce, salsa and cheese.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-173",
    "Black Bean Crunchy Tostadas",
    "Mexican",
    "Vegetarian",
    25,
    [],
    {
      "tostadas": 6,
      "beans": 21,
      "lettuce": 0.25,
      "salsa": 3,
      "cheese": 3,
      "taco": 0.5
    },
    [
      "Cook filling with seasoning and warm beans.",
      "Spread mashed beans on tostadas, add filling, lettuce, salsa and cheese.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-174",
    "Chicken Gnocchi Skillet",
    "Italian",
    "Chicken",
    25,
    [],
    {
      "gnocchi": 16,
      "spinach": 4,
      "marinara": 8,
      "mozzarella": 3,
      "chicken": 12
    },
    [
      "Cook gnocchi as directed. Cook filling in skillet.",
      "Add marinara and spinach, stir in gnocchi and top with mozzarella. Cover until melted.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-175",
    "Italian Sausage Gnocchi Skillet",
    "Italian",
    "Pork",
    25,
    [],
    {
      "gnocchi": 16,
      "spinach": 4,
      "marinara": 8,
      "mozzarella": 3,
      "sausage": 12
    },
    [
      "Cook gnocchi as directed. Cook filling in skillet.",
      "Add marinara and spinach, stir in gnocchi and top with mozzarella. Cover until melted.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-176",
    "Shrimp Gnocchi Skillet",
    "Italian",
    "Seafood",
    25,
    [],
    {
      "gnocchi": 16,
      "spinach": 4,
      "marinara": 8,
      "mozzarella": 3,
      "shrimp": 12
    },
    [
      "Cook gnocchi as directed. Cook filling in skillet.",
      "Add marinara and spinach, stir in gnocchi and top with mozzarella. Cover until melted.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-177",
    "Mushroom Gnocchi Skillet",
    "Italian",
    "Vegetarian",
    25,
    [],
    {
      "gnocchi": 16,
      "spinach": 4,
      "marinara": 8,
      "mozzarella": 3,
      "mushrooms": 8
    },
    [
      "Cook gnocchi as directed. Cook filling in skillet.",
      "Add marinara and spinach, stir in gnocchi and top with mozzarella. Cover until melted.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-178",
    "Beef Gnocchi Skillet",
    "Italian",
    "Beef",
    25,
    [],
    {
      "gnocchi": 16,
      "spinach": 4,
      "marinara": 8,
      "mozzarella": 3,
      "beef": 12
    },
    [
      "Cook gnocchi as directed. Cook filling in skillet.",
      "Add marinara and spinach, stir in gnocchi and top with mozzarella. Cover until melted.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-179",
    "Chicken Peanut Noodles",
    "Asian-inspired",
    "Chicken",
    25,
    [],
    {
      "noodles": 8,
      "peanutbutter": 2,
      "soy": 1,
      "carrots": 4,
      "cucumber": 1,
      "honey": 0.5,
      "chicken": 12
    },
    [
      "Cook noodles. Whisk peanut butter, soy, honey and a little warm water into sauce.",
      "Cook protein separately; toss noodles with sauce, shredded carrots, sliced cucumber and protein.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-180",
    "Tofu Peanut Noodles",
    "Asian-inspired",
    "Vegetarian",
    25,
    [],
    {
      "noodles": 8,
      "peanutbutter": 2,
      "soy": 1,
      "carrots": 4,
      "cucumber": 1,
      "honey": 0.5,
      "tofu": 12
    },
    [
      "Cook noodles. Whisk peanut butter, soy, honey and a little warm water into sauce.",
      "Cook protein separately; toss noodles with sauce, shredded carrots, sliced cucumber and protein.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-181",
    "Shrimp Peanut Noodles",
    "Asian-inspired",
    "Seafood",
    25,
    [],
    {
      "noodles": 8,
      "peanutbutter": 2,
      "soy": 1,
      "carrots": 4,
      "cucumber": 1,
      "honey": 0.5,
      "shrimp": 12
    },
    [
      "Cook noodles. Whisk peanut butter, soy, honey and a little warm water into sauce.",
      "Cook protein separately; toss noodles with sauce, shredded carrots, sliced cucumber and protein.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-182",
    "Pork Peanut Noodles",
    "Asian-inspired",
    "Pork",
    25,
    [],
    {
      "noodles": 8,
      "peanutbutter": 2,
      "soy": 1,
      "carrots": 4,
      "cucumber": 1,
      "honey": 0.5,
      "pork": 12
    },
    [
      "Cook noodles. Whisk peanut butter, soy, honey and a little warm water into sauce.",
      "Cook protein separately; toss noodles with sauce, shredded carrots, sliced cucumber and protein.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-183",
    "Steak Peanut Noodles",
    "Asian-inspired",
    "Beef",
    25,
    [],
    {
      "noodles": 8,
      "peanutbutter": 2,
      "soy": 1,
      "carrots": 4,
      "cucumber": 1,
      "honey": 0.5,
      "steak": 12
    },
    [
      "Cook noodles. Whisk peanut butter, soy, honey and a little warm water into sauce.",
      "Cook protein separately; toss noodles with sauce, shredded carrots, sliced cucumber and protein.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-184",
    "Chicken Vegetable Kebabs",
    "Mediterranean",
    "Chicken",
    35,
    [
      "Rice"
    ],
    {
      "peppers": 2,
      "onion": 1,
      "zucchini": 8,
      "rice": 6,
      "lemon": 1,
      "chicken": 12
    },
    [
      "Cook rice. Cut protein and vegetables into chunks and thread onto separate skewers.",
      "Brush with lemon and oil, broil or grill, turning until vegetables are tender and protein safely cooked.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-185",
    "Steak Vegetable Kebabs",
    "Mediterranean",
    "Beef",
    35,
    [
      "Rice"
    ],
    {
      "peppers": 2,
      "onion": 1,
      "zucchini": 8,
      "rice": 6,
      "lemon": 1,
      "steak": 12
    },
    [
      "Cook rice. Cut protein and vegetables into chunks and thread onto separate skewers.",
      "Brush with lemon and oil, broil or grill, turning until vegetables are tender and protein safely cooked.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-186",
    "Pork Vegetable Kebabs",
    "Mediterranean",
    "Pork",
    35,
    [
      "Rice"
    ],
    {
      "peppers": 2,
      "onion": 1,
      "zucchini": 8,
      "rice": 6,
      "lemon": 1,
      "pork": 12
    },
    [
      "Cook rice. Cut protein and vegetables into chunks and thread onto separate skewers.",
      "Brush with lemon and oil, broil or grill, turning until vegetables are tender and protein safely cooked.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-187",
    "Shrimp Vegetable Kebabs",
    "Mediterranean",
    "Seafood",
    35,
    [
      "Rice"
    ],
    {
      "peppers": 2,
      "onion": 1,
      "zucchini": 8,
      "rice": 6,
      "lemon": 1,
      "shrimp": 12
    },
    [
      "Cook rice. Cut protein and vegetables into chunks and thread onto separate skewers.",
      "Brush with lemon and oil, broil or grill, turning until vegetables are tender and protein safely cooked.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-188",
    "Tofu Vegetable Kebabs",
    "Mediterranean",
    "Vegetarian",
    35,
    [
      "Rice"
    ],
    {
      "peppers": 2,
      "onion": 1,
      "zucchini": 8,
      "rice": 6,
      "lemon": 1,
      "tofu": 12
    },
    [
      "Cook rice. Cut protein and vegetables into chunks and thread onto separate skewers.",
      "Brush with lemon and oil, broil or grill, turning until vegetables are tender and protein safely cooked.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-189",
    "Cod Creamy Chowder",
    "Comfort Food",
    "Seafood",
    40,
    [],
    {
      "potatoes": 12,
      "corn": 8,
      "milk": 12,
      "broth": 8,
      "flour": 1,
      "butter": 1,
      "onion": 0.5,
      "cod": 12
    },
    [
      "Saut\u00e9 onion in butter, stir in flour and gradually add milk and broth. Add diced potatoes and corn; simmer until tender.",
      "Add bite-sized protein (precook bacon or chicken) and simmer until safely cooked.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-190",
    "Salmon Creamy Chowder",
    "Comfort Food",
    "Seafood",
    40,
    [],
    {
      "potatoes": 12,
      "corn": 8,
      "milk": 12,
      "broth": 8,
      "flour": 1,
      "butter": 1,
      "onion": 0.5,
      "salmon": 12
    },
    [
      "Saut\u00e9 onion in butter, stir in flour and gradually add milk and broth. Add diced potatoes and corn; simmer until tender.",
      "Add bite-sized protein (precook bacon or chicken) and simmer until safely cooked.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-191",
    "Shrimp Creamy Chowder",
    "Comfort Food",
    "Seafood",
    40,
    [],
    {
      "potatoes": 12,
      "corn": 8,
      "milk": 12,
      "broth": 8,
      "flour": 1,
      "butter": 1,
      "onion": 0.5,
      "shrimp": 12
    },
    [
      "Saut\u00e9 onion in butter, stir in flour and gradually add milk and broth. Add diced potatoes and corn; simmer until tender.",
      "Add bite-sized protein (precook bacon or chicken) and simmer until safely cooked.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-192",
    "Chicken Creamy Chowder",
    "Comfort Food",
    "Chicken",
    40,
    [],
    {
      "potatoes": 12,
      "corn": 8,
      "milk": 12,
      "broth": 8,
      "flour": 1,
      "butter": 1,
      "onion": 0.5,
      "chicken": 12
    },
    [
      "Saut\u00e9 onion in butter, stir in flour and gradually add milk and broth. Add diced potatoes and corn; simmer until tender.",
      "Add bite-sized protein (precook bacon or chicken) and simmer until safely cooked.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-193",
    "Bacon Creamy Chowder",
    "Comfort Food",
    "Pork",
    40,
    [],
    {
      "potatoes": 12,
      "corn": 8,
      "milk": 12,
      "broth": 8,
      "flour": 1,
      "butter": 1,
      "onion": 0.5,
      "bacon": 4
    },
    [
      "Saut\u00e9 onion in butter, stir in flour and gradually add milk and broth. Add diced potatoes and corn; simmer until tender.",
      "Add bite-sized protein (precook bacon or chicken) and simmer until safely cooked.",
      "Cook bacon until crisp."
    ]
  ],
  [
    "expansion-194",
    "Pork Banh Mi Inspired Sandwich",
    "Asian-inspired",
    "Pork",
    30,
    [],
    {
      "subroll": 2,
      "carrots": 4,
      "cucumber": 1,
      "mayo": 2,
      "soy": 1,
      "vinegar": 1,
      "pork": 12
    },
    [
      "Toss shredded carrot and sliced cucumber with vinegar.",
      "Cook sliced protein with soy sauce. Toast rolls, spread with mayo and fill with protein and vegetables.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-195",
    "Chicken Banh Mi Inspired Sandwich",
    "Asian-inspired",
    "Chicken",
    30,
    [],
    {
      "subroll": 2,
      "carrots": 4,
      "cucumber": 1,
      "mayo": 2,
      "soy": 1,
      "vinegar": 1,
      "chicken": 12
    },
    [
      "Toss shredded carrot and sliced cucumber with vinegar.",
      "Cook sliced protein with soy sauce. Toast rolls, spread with mayo and fill with protein and vegetables.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-196",
    "Tofu Banh Mi Inspired Sandwich",
    "Asian-inspired",
    "Vegetarian",
    30,
    [],
    {
      "subroll": 2,
      "carrots": 4,
      "cucumber": 1,
      "mayo": 2,
      "soy": 1,
      "vinegar": 1,
      "tofu": 12
    },
    [
      "Toss shredded carrot and sliced cucumber with vinegar.",
      "Cook sliced protein with soy sauce. Toast rolls, spread with mayo and fill with protein and vegetables.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-197",
    "Beef Banh Mi Inspired Sandwich",
    "Asian-inspired",
    "Beef",
    30,
    [],
    {
      "subroll": 2,
      "carrots": 4,
      "cucumber": 1,
      "mayo": 2,
      "soy": 1,
      "vinegar": 1,
      "beef": 12
    },
    [
      "Toss shredded carrot and sliced cucumber with vinegar.",
      "Cook sliced protein with soy sauce. Toast rolls, spread with mayo and fill with protein and vegetables.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-198",
    "Shrimp Banh Mi Inspired Sandwich",
    "Asian-inspired",
    "Seafood",
    30,
    [],
    {
      "subroll": 2,
      "carrots": 4,
      "cucumber": 1,
      "mayo": 2,
      "soy": 1,
      "vinegar": 1,
      "shrimp": 12
    },
    [
      "Toss shredded carrot and sliced cucumber with vinegar.",
      "Cook sliced protein with soy sauce. Toast rolls, spread with mayo and fill with protein and vegetables.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-199",
    "Beef Stuffed Shells",
    "Italian",
    "Beef",
    45,
    [],
    {
      "shells": 8,
      "ricotta": 8,
      "marinara": 12,
      "mozzarella": 4,
      "beef": 12
    },
    [
      "Cook shells until just tender. Cook filling and mix with ricotta.",
      "Stuff shells, arrange over marinara, top with remaining sauce and mozzarella and bake at 375\u00b0F until bubbling.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-200",
    "Italian Sausage Stuffed Shells",
    "Italian",
    "Pork",
    45,
    [],
    {
      "shells": 8,
      "ricotta": 8,
      "marinara": 12,
      "mozzarella": 4,
      "sausage": 12
    },
    [
      "Cook shells until just tender. Cook filling and mix with ricotta.",
      "Stuff shells, arrange over marinara, top with remaining sauce and mozzarella and bake at 375\u00b0F until bubbling.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-201",
    "Chicken Stuffed Shells",
    "Italian",
    "Chicken",
    45,
    [],
    {
      "shells": 8,
      "ricotta": 8,
      "marinara": 12,
      "mozzarella": 4,
      "chicken": 12
    },
    [
      "Cook shells until just tender. Cook filling and mix with ricotta.",
      "Stuff shells, arrange over marinara, top with remaining sauce and mozzarella and bake at 375\u00b0F until bubbling.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-202",
    "Ground Turkey Stuffed Shells",
    "Italian",
    "Turkey",
    45,
    [],
    {
      "shells": 8,
      "ricotta": 8,
      "marinara": 12,
      "mozzarella": 4,
      "turkey": 12
    },
    [
      "Cook shells until just tender. Cook filling and mix with ricotta.",
      "Stuff shells, arrange over marinara, top with remaining sauce and mozzarella and bake at 375\u00b0F until bubbling.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-203",
    "Spinach Stuffed Shells",
    "Italian",
    "Vegetarian",
    45,
    [],
    {
      "shells": 8,
      "ricotta": 8,
      "marinara": 12,
      "mozzarella": 4,
      "spinach": 8
    },
    [
      "Cook shells until just tender. Cook filling and mix with ricotta.",
      "Stuff shells, arrange over marinara, top with remaining sauce and mozzarella and bake at 375\u00b0F until bubbling.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-204",
    "Chicken Greek Potato Tray Bake",
    "Mediterranean",
    "Chicken",
    45,
    [],
    {
      "potatoes": 16,
      "tomatoes": 8,
      "onion": 0.5,
      "lemon": 1,
      "feta": 3,
      "chicken": 12
    },
    [
      "Roast potato wedges and onion at 425\u00b0F until nearly tender.",
      "Add tomatoes and seasoned protein, timing according to its thickness; roast until safely cooked. Finish with lemon and feta.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-205",
    "Chicken Thighs Greek Potato Tray Bake",
    "Mediterranean",
    "Chicken",
    45,
    [],
    {
      "potatoes": 16,
      "tomatoes": 8,
      "onion": 0.5,
      "lemon": 1,
      "feta": 3,
      "thighs": 12
    },
    [
      "Roast potato wedges and onion at 425\u00b0F until nearly tender.",
      "Add tomatoes and seasoned protein, timing according to its thickness; roast until safely cooked. Finish with lemon and feta.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-206",
    "Pork Greek Potato Tray Bake",
    "Mediterranean",
    "Pork",
    45,
    [],
    {
      "potatoes": 16,
      "tomatoes": 8,
      "onion": 0.5,
      "lemon": 1,
      "feta": 3,
      "pork": 12
    },
    [
      "Roast potato wedges and onion at 425\u00b0F until nearly tender.",
      "Add tomatoes and seasoned protein, timing according to its thickness; roast until safely cooked. Finish with lemon and feta.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-207",
    "Cod Greek Potato Tray Bake",
    "Mediterranean",
    "Seafood",
    45,
    [],
    {
      "potatoes": 16,
      "tomatoes": 8,
      "onion": 0.5,
      "lemon": 1,
      "feta": 3,
      "cod": 12
    },
    [
      "Roast potato wedges and onion at 425\u00b0F until nearly tender.",
      "Add tomatoes and seasoned protein, timing according to its thickness; roast until safely cooked. Finish with lemon and feta.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-208",
    "Chickpea Greek Potato Tray Bake",
    "Mediterranean",
    "Vegetarian",
    45,
    [],
    {
      "potatoes": 16,
      "tomatoes": 8,
      "onion": 0.5,
      "lemon": 1,
      "feta": 3,
      "chickpeas": 15
    },
    [
      "Roast potato wedges and onion at 425\u00b0F until nearly tender.",
      "Add tomatoes and seasoned protein, timing according to its thickness; roast until safely cooked. Finish with lemon and feta.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-209",
    "Chicken Creamy Tomato Soup and Toast",
    "Comfort Food",
    "Chicken",
    30,
    [
      "Cheese toast"
    ],
    {
      "dicedtomatoes": 14.5,
      "broth": 12,
      "cream": 4,
      "bread": 4,
      "cheese": 3,
      "chicken": 12
    },
    [
      "Cook filling. Simmer tomatoes and broth for 15 minutes, blend if desired, then add cream and filling.",
      "Top bread with cheese and toast under broiler until melted.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-210",
    "Italian Sausage Creamy Tomato Soup and Toast",
    "Comfort Food",
    "Pork",
    30,
    [
      "Cheese toast"
    ],
    {
      "dicedtomatoes": 14.5,
      "broth": 12,
      "cream": 4,
      "bread": 4,
      "cheese": 3,
      "sausage": 12
    },
    [
      "Cook filling. Simmer tomatoes and broth for 15 minutes, blend if desired, then add cream and filling.",
      "Top bread with cheese and toast under broiler until melted.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-211",
    "Black Bean Creamy Tomato Soup and Toast",
    "Comfort Food",
    "Vegetarian",
    30,
    [
      "Cheese toast"
    ],
    {
      "dicedtomatoes": 14.5,
      "cream": 4,
      "bread": 4,
      "cheese": 3,
      "beans": 15,
      "vegstock": 12
    },
    [
      "Cook filling. Simmer tomatoes and broth for 15 minutes, blend if desired, then add cream and filling.",
      "Top bread with cheese and toast under broiler until melted.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-212",
    "Chickpea Creamy Tomato Soup and Toast",
    "Comfort Food",
    "Vegetarian",
    30,
    [
      "Cheese toast"
    ],
    {
      "dicedtomatoes": 14.5,
      "cream": 4,
      "bread": 4,
      "cheese": 3,
      "chickpeas": 15,
      "vegstock": 12
    },
    [
      "Cook filling. Simmer tomatoes and broth for 15 minutes, blend if desired, then add cream and filling.",
      "Top bread with cheese and toast under broiler until melted.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-213",
    "Chicken Corn and Black Bean Skillet",
    "Mexican",
    "Chicken",
    25,
    [],
    {
      "beans": 8,
      "corn": 8,
      "rice": 6,
      "salsa": 4,
      "cheese": 3,
      "chicken": 12
    },
    [
      "Cook rice and filling separately.",
      "Add beans, corn and salsa to skillet, heat through, fold in rice and top with cheese.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-214",
    "Beef Corn and Black Bean Skillet",
    "Mexican",
    "Beef",
    25,
    [],
    {
      "beans": 8,
      "corn": 8,
      "rice": 6,
      "salsa": 4,
      "cheese": 3,
      "beef": 12
    },
    [
      "Cook rice and filling separately.",
      "Add beans, corn and salsa to skillet, heat through, fold in rice and top with cheese.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-215",
    "Ground Turkey Corn and Black Bean Skillet",
    "Mexican",
    "Turkey",
    25,
    [],
    {
      "beans": 8,
      "corn": 8,
      "rice": 6,
      "salsa": 4,
      "cheese": 3,
      "turkey": 12
    },
    [
      "Cook rice and filling separately.",
      "Add beans, corn and salsa to skillet, heat through, fold in rice and top with cheese.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-216",
    "Shrimp Corn and Black Bean Skillet",
    "Mexican",
    "Seafood",
    25,
    [],
    {
      "beans": 8,
      "corn": 8,
      "rice": 6,
      "salsa": 4,
      "cheese": 3,
      "shrimp": 12
    },
    [
      "Cook rice and filling separately.",
      "Add beans, corn and salsa to skillet, heat through, fold in rice and top with cheese.",
      "Cook seafood to 145\u00b0F; shrimp should be firm and opaque."
    ]
  ],
  [
    "expansion-217",
    "Tofu Corn and Black Bean Skillet",
    "Mexican",
    "Vegetarian",
    25,
    [],
    {
      "beans": 8,
      "corn": 8,
      "rice": 6,
      "salsa": 4,
      "cheese": 3,
      "tofu": 12
    },
    [
      "Cook rice and filling separately.",
      "Add beans, corn and salsa to skillet, heat through, fold in rice and top with cheese.",
      "Drain canned ingredients if used; heat filling through."
    ]
  ],
  [
    "expansion-218",
    "Pork Apple and Onion Dinner",
    "American",
    "Pork",
    35,
    [
      "Roasted potatoes",
      "Green beans"
    ],
    {
      "apple": 2,
      "onion": 1,
      "potatoes": 16,
      "greenbeans": 8,
      "butter": 1,
      "pork": 12
    },
    [
      "Roast potatoes and steam beans.",
      "Sear protein until safely cooked; saut\u00e9 sliced apples and onion in butter until soft and serve together.",
      "Cook whole cuts to 145\u00b0F and rest 3 minutes."
    ]
  ],
  [
    "expansion-219",
    "Chicken Apple and Onion Dinner",
    "American",
    "Chicken",
    35,
    [
      "Roasted potatoes",
      "Green beans"
    ],
    {
      "apple": 2,
      "onion": 1,
      "potatoes": 16,
      "greenbeans": 8,
      "butter": 1,
      "chicken": 12
    },
    [
      "Roast potatoes and steam beans.",
      "Sear protein until safely cooked; saut\u00e9 sliced apples and onion in butter until soft and serve together.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-220",
    "Chicken Thighs Apple and Onion Dinner",
    "American",
    "Chicken",
    35,
    [
      "Roasted potatoes",
      "Green beans"
    ],
    {
      "apple": 2,
      "onion": 1,
      "potatoes": 16,
      "greenbeans": 8,
      "butter": 1,
      "thighs": 12
    },
    [
      "Roast potatoes and steam beans.",
      "Sear protein until safely cooked; saut\u00e9 sliced apples and onion in butter until soft and serve together.",
      "Cook poultry to 165\u00b0F."
    ]
  ],
  [
    "expansion-221",
    "Italian Sausage Apple and Onion Dinner",
    "American",
    "Pork",
    35,
    [
      "Roasted potatoes",
      "Green beans"
    ],
    {
      "apple": 2,
      "onion": 1,
      "potatoes": 16,
      "greenbeans": 8,
      "butter": 1,
      "sausage": 12
    },
    [
      "Roast potatoes and steam beans.",
      "Sear protein until safely cooked; saut\u00e9 sliced apples and onion in butter until soft and serve together.",
      "Cook ground meat to 160\u00b0F."
    ]
  ],
  [
    "expansion-222",
    "Ground Turkey Apple and Onion Dinner",
    "American",
    "Turkey",
    35,
    [
      "Roasted potatoes",
      "Green beans"
    ],
    {
      "apple": 2,
      "onion": 1,
      "potatoes": 16,
      "greenbeans": 8,
      "butter": 1,
      "turkey": 12
    },
    [
      "Roast potatoes and steam beans.",
      "Sear protein until safely cooked; saut\u00e9 sliced apples and onion in butter until soft and serve together.",
      "Cook poultry to 165\u00b0F."
    ]
  ]
];
for (const recipe of expandedRecipes) {
  if (!mealDatabase.some(existing => existing.id === recipe[0])) {
    mealDatabase.push(makeRecipe(...recipe));
  }
}
