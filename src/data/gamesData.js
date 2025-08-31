
const games = [
  {
    id: 1,
    title: "Counter-Strike2",
    image: "https://i.pinimg.com/1200x/be/15/73/be1573dda4f33b9484f8d5bac1ff11f7.jpg",
    description: "For over two decades, Counter-Strike has offered an elite competitive experience, one shaped by millions of players from across the globe. And now the next chapter in the CS story is about to begin. This is Counter-Strike 2.A free upgrade to CS:GO, Counter-Strike 2 marks the largest technical leap in Counter-Strike’s history. Built on the Source 2 engine, Counter-Strike 2 is modernized with realistic physically-based rendering, state of the art networking, and upgraded Community Workshop tools.",
    price: "FREE",
    specs: "Windows 10, 8GB RAM, Video card must be 1 GB or more and should be a DirectX 11. 85 GB available space.",
    discount: "-100%",
    screenshots: [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/730/ss_796601d9d67faf53486eeb26d0724347cea67ddc.600x338.jpg?t=1749053861",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/730/ss_d830cfd0550fbb64d80e803e93c929c3abb02056.600x338.jpg?t=1749053861",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/730/ss_ef82850f036dac5772cb07dbc2d1116ea13eb163.600x338.jpg?t=1749053861",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/730/ss_808cdd373d78c3cf3a78e7026ebb1a15895e0670.600x338.jpg?t=1749053861"
    ]
  },
  {
    id: 2,
    title: "Detroit: Become Human",
    image: "https://i.pinimg.com/1200x/4d/e1/70/4de170ceba46e2fb3b2bcad68bbda388.jpg",
    description: "Detroit: Become Human, the award-winning video game production from Quantic Dream, is finally available on Steam! Featuring world-renowned actors including Jesse Williams (Grey’s Anatomy), Clancy Brown (Carnivale), Lance Henriksen (Aliens), Bryan Dechart (True Blood) and Valorie Curry (Twilight).",
    price:  1999 ,
    specs: "Windows 10, Intel Core i5-6600 @ 3.3 GHz ,12GB RAM, GTX 1060 ",
    discount: "-45%",
    screenshots: [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1222140/ss_4ba58d269bce7db923575cc033c888cb83cc1cba.600x338.jpg?t=1667468479",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1222140/ss_b6dc18d77c4be0d851d1c26f1c352988ef5b07a2.600x338.jpg?t=1667468479",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1222140/ss_71d12349ce93190af99dbf48faeae50416d9cbc7.600x338.jpg?t=1667468479",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1222140/ss_fbc13a0d5b5b784c053042eb4ea09a30de069b3a.1920x1080.jpg?t=1667468479"
      
    ]
  },
  {
    id: 3,
    title: "The Last of Us™ Part I",
    image: "https://i.pinimg.com/1200x/df/10/8e/df108e45b8df339b9e21c5906bde3371.jpg",
    description: "Discover the award-winning game that inspired the critically acclaimed television show. Guide Joel and Ellie through a post-apocalyptic America, and encounter unforgettable allies and enemies in The Last of Us™.",
    price: 3999,
    specs: "Windows 10,AMD Ryzen 5 1500X, Intel Core i7-4770K, 16GB RAM, AMD Radeon RX 470 (4 GB), AMD Radeon RX 6500 XT (4 GB), NVIDIA GeForce GTX 970 (4 GB), NVIDIA GeForce GTX 1050 Ti (4 GB) , 100 GB available space",
    discount: "-35%",
    screenshots: [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1888930/ss_89fffc2857dcae29dee2a09f1be33d745610e19d.600x338.jpg?t=1750959031",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1888930/ss_8cd55ab975b2e47f4d4d9a0da4ae6948040ef807.600x338.jpg?t=1750959031",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1888930/ss_f4829000d3677a9b5b2f234482a7deff12b31ac9.600x338.jpg?t=1750959031",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1888930/ss_ea8b45bb65d05fafa911387df16399ead11e6878.600x338.jpg?t=1750959031"
    ]
  },
  {
    id: 4,
    title: "Black Myth: Wukong",
    image: "https://i.pinimg.com/1200x/c1/97/b5/c197b578b105010490b4dcdb551a3863.jpg",
    description: "Black Myth: Wukong is an action RPG rooted in Chinese mythology. The story is based on Journey to the West, one of the Four Great Classical Novels of Chinese literature. You shall set out as the Destined One to venture into the challenges and marvels ahead, to uncover the obscured truth beneath the veil of a glorious legend from the past.",
    price:  3599,
    specs: "Windows 10, Intel Core i5-8400 / AMD Ryzen 5 1600, 16GB RAM, NVIDIA GeForce GTX 1060 6GB / AMD Radeon RX 580 8GB, 130 GB available space.",
    discount: "-69%",
    screenshots: [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2358720/ss_d9391ab31a4d15dddf7ba4949bfa44f5d9170580.600x338.jpg?t=1749182199",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2358720/ss_d9391ab31a4d15dddf7ba4949bfa44f5d9170580.600x338.jpg?t=1749182199",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2358720/ss_524a39da392ee83dde091033562bc719d46b5838.600x338.jpg?t=1749182199",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2358720/ss_415397426d4c939ebb8a93ac66831f28ee7199be.600x338.jpg?t=1749182199"
    ]
  },
  {
    id: 5,
    title: "Red Dead Redemption 2",
    image: "https://i.pinimg.com/1200x/1a/80/ac/1a80acca774710f694630de7c44404d9.jpg",
    description: "Open world western adventure set in the dying Wild West era.Winner of over 175 Game of the Year Awards and recipient of over 250 perfect scores, RDR2 is the epic tale of outlaw Arthur Morgan and the infamous Van der Linde gang, on the run across America at the dawn of the modern age. Also includes access to the shared living world of Red Dead Online. ",
    price:  4999,
    specs: "Windows 10,Intel® Core™ i5-2500K / AMD FX-6300, 8GB RAM,  Nvidia GeForce GTX 770 2GB / AMD Radeon R9 280 3GB , 150GB available space",
    discount: "-20%",
    screenshots: [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1174180/ss_bac60bacbf5da8945103648c08d27d5e202444ca.600x338.jpg?t=1720558643",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1174180/ss_66b553f4c209476d3e4ce25fa4714002cc914c4f.600x338.jpg?t=1720558643",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1174180/ss_668dafe477743f8b50b818d5bbfcec669e9ba93e.600x338.jpg?t=1720558643",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1174180/ss_d1a8f5a69155c3186c65d1da90491fcfd43663d9.600x338.jpg?t=1720558643"
    ]
  },
  {
    id: 6,
    title: "Forza Horizon 5",
    image: "https://cdn.wallpapersafari.com/68/21/KfdW0L.jpg",
    description: "Explore the vibrant open world landscapes of Mexico with limitless, fun driving action in the world’s greatest cars. ",
    price: 1749,
    specs: "Windows 10, Intel i5-4460 or AMD Ryzen 3 1200, 8GB RAM, NVidia GTX 970, AMD RX 470, OR Intel Arc A380, 110 GB available space",
    discount: "-43%",
    screenshots: [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1551360/ss_cf56e25a0290556ba83229eb0ab370d10be0407c.600x338.jpg?t=1746471508",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1551360/ss_00f0090174380eeaf8753bd3d1028b6772c3aebf.600x338.jpg?t=1746471508",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1551360/ss_b65236b365315ebb6da6114ce42cd74b59cab3c8.600x338.jpg?t=1746471508",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1551360/ss_3654a5988db68f9b47740f9f6a9299682c365599.600x338.jpg?t=1746471508"
    ]
  },
  {
    id: 7,
    title: "Call of Duty®: Modern Warfare® II",
    image: "https://cdn.wallpapersafari.com/80/32/6PUuIO.jpg",
    description: "Call of Duty®: Modern Warfare® II drops players into an unprecedented global conflict that features the return of the iconic Operators of Task Force 141. From small-scale, high-stakes infiltration tactical ops to highly classified missions, players will deploy alongside friends in a truly immersive experience.Modern Warfare® II includes a globe-trotting single-player campaign, immersive Multiplayer combat, and a narrative-driven, co-op Special Ops experience.",
    price:  4999,
    specs: "Windows 7/10, Intel® Core™ i3-6100 / Core™ i5-2500K or AMD Ryzen™ 3 1200 ,8GB RAM, NVIDIA® GeForce® GTX 960 or AMD Radeon™ RX 470, 125 GB available space",
    discount: "-14%",
    screenshots: [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3595230/c06cc6508d956e43f97e08a6126f069364e14775/ss_c06cc6508d956e43f97e08a6126f069364e14775.600x338.jpg?t=1755227025",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3595230/1c3624c55a8b7d6f49f9ffe7f8e4a2ac71aab0c6/ss_1c3624c55a8b7d6f49f9ffe7f8e4a2ac71aab0c6.600x338.jpg?t=1755227025",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3595230/dd05935dce85d5d334b86609f9488113fc8aad30/ss_dd05935dce85d5d334b86609f9488113fc8aad30.600x338.jpg?t=1755227025",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3595230/29420d302e8ba6caae95d555fa09faae1b90d711/ss_29420d302e8ba6caae95d555fa09faae1b90d711.600x338.jpg?t=1755227025"
    ]
  },
  {
    id: 8,
    title: "Marvel’s Spider-Man: Miles Morales",
    image: "https://i.pinimg.com/1200x/28/9f/65/289f653846a514ebda29903240340e79.jpg",
    description: "After the events of Marvel’s Spider-Man Remastered, teenage Miles Morales is adjusting to his new home while following in the footsteps of his mentor, Peter Parker, as a new Spider-Man. When a fierce power struggle threatens to destroy his home, Miles must take up the mantle of Spider-Man and own it ",
    price: 3299,
    specs: "Windows 10,  Intel Core i3-4160, 3.6 GHz or AMD equivalent, 16GB RAM, NVIDIA GTX 950 or AMD Radeon RX 470, 75 GB available space",
    discount: "-5%",
    screenshots: [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1817190/ss_02bb2ac97c3ce854344a537d9ed89c70ba45c3d3.600x338.jpg?t=1750955096",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1817190/ss_616a0e2ab905281a483d99d0e1f07fc0749770d2.600x338.jpg?t=1750955096",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1817190/ss_1950c472438a5ccde0f9e7c112dceaddd7cd52f1.600x338.jpg?t=1750955096",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1817190/ss_34cd494551068f3c83179942b6964ece1333ccda.600x338.jpg?t=1750955096"
    ]
  },
  {
    id: 9,
    title: "Once Human",
    image: "https://i.pinimg.com/1200x/b1/bc/9b/b1bc9b375903a9d0baa1cc59bcf49297.jpg",
    description: "Once Human is a multiplayer open-world survival game set in a strange, post-apocalyptic future. Unite with friends to fight monstrous enemies, uncover secret plots, compete for resources, and build your own territory. Once, you were merely human. Now, you have the power to remake the world. ",
    price: "FREE",
    specs: "Windows 10,  Intel Core i5-4460,8GB RAM, GTX 970, 73 GB available space",
    discount: "-100%",
    screenshots: [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2139460/bd735ae180637a693851f7162174fd02a6e669fd/ss_bd735ae180637a693851f7162174fd02a6e669fd.600x338.jpg?t=1755497542",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2139460/ss_001526dade6e9f28c6711932250e3734c45bea01.600x338.jpg?t=1755497542",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2139460/ss_ce690aa878d1d6bb8ccb0840b45d86fcb7508ee5.600x338.jpg?t=1755497542",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2139460/ss_1ae7debe7f68a4cdde727d984d9e724f65767d66.600x338.jpg?t=1755497542"
    ]
  },
  {
    id: 10,
    title: "EA SPORTS FC™ 25",
    image: "https://4kwallpapers.com/images/walls/thumbs_3t/17732.jpg",
    description: "Explore a post-apocalyptic world ruled by robotic creatures.",
    price:  999 ,
    specs: "Windows 10, AMD Ryzen 5 1600 or Intel Core i5 6600k, 8GB RAM, AMD RX 570 or Nvidia GTX 1050 Ti, 100 GB available space",
    discount: "-60%",
    screenshots: [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2669320/ss_857b4aaf3c10b2a886d60f029f32b2f86d968311.600x338.jpg?t=1752681627",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2669320/ss_ee0be94a0a8e1325050481bcf351d736e6d2982d.600x338.jpg?t=1752681627",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2669320/ss_ded26e23554cb4d0612b8f531304f8f486eafcf4.600x338.jpg?t=1752681627",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2669320/ss_709f8a775654b083b7faf991522f657dda2a14a9.600x338.jpg?t=1752681627"
    ]
  },
   {
    id: 11,
    title: "Resident Evil 4",
    image: "https://i.pinimg.com/1200x/9f/15/6f/9f156f72b3fdb9a2604c159cd65cfc00.jpg",
    description: "Survival is just the beginning. Six years have passed since the biological disaster in Raccoon City. Leon S. Kennedy, one of the survivors, tracks the president's kidnapped daughter to a secluded European village, where there is something terribly wrong with the locals. ",
    price: 1248,
    specs: "Windows 10,  AMD Ryzen 3 1200 / Intel Core i5-7500, AMD Radeon RX 560 with 4GB VRAM / NVIDIA GeForce GTX 1050 Ti with 4GB VRAM, 100 GB available space",
    discount: "-60%",
    screenshots: [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2050650/ss_59d1b19964cc532213df92c8287b75a0bffeb33c.600x338.jpg?t=1736385712",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2050650/ss_0596bac955340495562f3ff2538756ebd9a7f073.600x338.jpg?t=1736385712",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2050650/ss_0554b945aafc847d55f780f7968de00aafa968a3.600x338.jpg?t=1736385712",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2050650/ss_72888d13c9e3995f05a2886a51f0dc8791e28afa.600x338.jpg?t=1736385712",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2050650/ss_d90819dc43141eee26b69a6cab43be00164adcb0.600x338.jpg?t=1736385712",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2050650/ss_82cef99075c8e19ec71d2aae8b0a19815695c5a7.600x338.jpg?t=1736385712"
      ]
  },
  {
    id: 12,
    title: "Palworld",
    image: "https://i.pinimg.com/1200x/21/f4/08/21f408d672fd6c91430a848bb317214a.jpg",
    description: "Fight, farm, build and work alongside mysterious creatures called Pals in this completely new multiplayer, open world survival and crafting game!",
    price: 1300,
    specs: "Windows 10 or later (64-Bit), i5-3570K 3.4 GHz 4 Core ,  16 GB RAM, GeForce GTX 1050 (2GB),  40 GB available space",
    discount: "-60%",
    screenshots: [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1623730/ss_0c8cbc20442b948c91b02d9e1b41bf0638a07c08.600x338.jpg?t=1753943334",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1623730/ss_a99fba5536acde781bd863cb3555c10b5b96c0ae.600x338.jpg?t=1753943334",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1623730/ss_1e47bb8bbfaaaf3282bfb5d253378832b55c4e56.600x338.jpg?t=1753943334",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1623730/ss_b7165373da28ac0088fb89c6444aa2de6dd68bca.600x338.jpg?t=1753943334",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1623730/ss_0e8191de3d7cbcd0c3f1350712f4c08f39ad7360.600x338.jpg?t=1753943334",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1623730/ss_2f757762ccaf1eb73150b6bc4746c60ac789620d.600x338.jpg?t=1753943334"
      ]
  },
  
];

export default games;
