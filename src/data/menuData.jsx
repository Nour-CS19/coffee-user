export const menuData = {
    categories: [
      {
        id: '1',
        nameAr: 'مشروبات ساخنة',
        nameEn: 'Hot Drinks',
        icon: '☕',
        color: '#FF6B6B',
        image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500',
        description: {
          ar: 'قهوة طازجة ومشروبات ساخنة',
          en: 'Fresh coffee and hot beverages'
        }
      },
      {
        id: '2',
        nameAr: 'مشروبات باردة',
        nameEn: 'Cold Drinks',
        icon: '🥤',
        color: '#4ECDC4',
        image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=500',
        description: {
          ar: 'مشروبات منعشة وباردة',
          en: 'Refreshing cold beverages'
        }
      },
      {
        id: '3',
        nameAr: 'المخبوزات',
        nameEn: 'Bakery',
        icon: '🥐',
        color: '#FFE66D',
        image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500',
        description: {
          ar: 'مخبوزات طازجة يومياً',
          en: 'Fresh daily bakery'
        }
      },
      {
        id: '4',
        nameAr: 'الحلويات',
        nameEn: 'Desserts',
        icon: '🍰',
        color: '#FF9FF3',
        image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500',
        description: {
          ar: 'حلويات شهية ولذيذة',
          en: 'Delicious desserts'
        }
      },
      {
        id: '5',
        nameAr: 'سندويتشات',
        nameEn: 'Sandwiches',
        icon: '🥪',
        color: '#95E1D3',
        image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500',
        description: {
          ar: 'سندويتشات طازجة ولذيذة',
          en: 'Fresh and tasty sandwiches'
        }
      },
      {
        id: '6',
        nameAr: 'وجبات خفيفة',
        nameEn: 'Snacks',
        icon: '🍿',
        color: '#A8E6CF',
        image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=500',
        description: {
          ar: 'وجبات خفيفة مثالية',
          en: 'Perfect light bites'
        }
      }
    ],
    
    items: {
      '1': [ // Hot Drinks
        {
          id: '1',
          nameAr: 'اسبريسو سينجل',
          nameEn: 'Single Espresso',
          price: 25,
          size: 'S',
          description: 'قهوة إسبريسو غنية ومركزة',
          descriptionEn: 'Rich and concentrated espresso',
          image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=300',
          badge: 'Popular',
          rating: 4.8,
          calories: 5
        },
        {
          id: '2',
          nameAr: 'اسبريسو دبل',
          nameEn: 'Double Espresso',
          price: 32,
          size: 'D',
          description: 'جرعة مضاعفة من الطاقة',
          descriptionEn: 'Double shot of energy',
          image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=300',
          rating: 4.9,
          calories: 10
        },
        {
          id: '3',
          nameAr: 'كابتشينو ريجيولار',
          nameEn: 'Regular Cappuccino',
          price: 44,
          size: 'R',
          description: 'مزيج مثالي من الإسبريسو والحليب الرغوي',
          descriptionEn: 'Perfect blend of espresso and foamy milk',
          image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=300',
          badge: 'Best Seller',
          rating: 4.9,
          calories: 120
        },
        {
          id: '4',
          nameAr: 'كابتشينو كبير',
          nameEn: 'Large Cappuccino',
          price: 49,
          size: 'L',
          description: 'كابتشينو بحجم كبير',
          descriptionEn: 'Large size cappuccino',
          image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=300',
          rating: 4.8,
          calories: 150
        },
        {
          id: '5',
          nameAr: 'لاتيه',
          nameEn: 'Latte',
          price: 44,
          description: 'قهوة لاتيه كريمية ناعمة',
          descriptionEn: 'Smooth and creamy latte',
          image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300',
          rating: 4.7,
          calories: 180
        },
        {
          id: '6',
          nameAr: 'لاتيه بنكهات',
          nameEn: 'Flavored Latte',
          price: 49,
          description: 'لاتيه بنكهات متنوعة (فانيليا، كراميل، هيزل)',
          descriptionEn: 'Latte with various flavors (vanilla, caramel, hazelnut)',
          image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=300',
          badge: 'New',
          rating: 4.6,
          calories: 200
        },
        {
          id: '7',
          nameAr: 'موكا',
          nameEn: 'Mocha',
          price: 60,
          description: 'قهوة بالشوكولاتة الفاخرة',
          descriptionEn: 'Coffee with premium chocolate',
          image: 'https://images.unsplash.com/photo-1578374173703-26bf0137c2c3?w=300',
          rating: 4.9,
          calories: 250
        },
        {
          id: '8',
          nameAr: 'وايت موكا',
          nameEn: 'White Mocha',
          price: 60,
          description: 'موكا بالشوكولاتة البيضاء',
          descriptionEn: 'Mocha with white chocolate',
          image: 'https://images.unsplash.com/photo-1556910110-a6c7f8ca1c4f?w=300',
          rating: 4.8,
          calories: 280
        },
        {
          id: '9',
          nameAr: 'أمريكانو',
          nameEn: 'Americano',
          price: 40,
          description: 'قهوة أمريكية كلاسيكية',
          descriptionEn: 'Classic American coffee',
          image: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?w=300',
          rating: 4.5,
          calories: 10
        },
        {
          id: '10',
          nameAr: 'فلات وايت',
          nameEn: 'Flat White',
          price: 50,
          description: 'قهوة أسترالية بحليب مخملي',
          descriptionEn: 'Australian coffee with velvety milk',
          image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=300',
          rating: 4.7,
          calories: 120
        },
        {
          id: '11',
          nameAr: 'قهوة عربي',
          nameEn: 'Arabic Coffee',
          price: 40,
          description: 'قهوة عربية تقليدية بالهيل',
          descriptionEn: 'Traditional Arabic coffee with cardamom',
          image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=300',
          badge: 'Traditional',
          rating: 4.9,
          calories: 5
        },
        {
          id: '12',
          nameAr: 'قهوة تركي',
          nameEn: 'Turkish Coffee',
          price: 35,
          description: 'قهوة تركية أصيلة',
          descriptionEn: 'Authentic Turkish coffee',
          image: 'https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=300',
          rating: 4.6,
          calories: 5
        },
        {
          id: '13',
          nameAr: 'هوت شوكليت',
          nameEn: 'Hot Chocolate',
          price: 45,
          description: 'شوكولاتة ساخنة غنية',
          descriptionEn: 'Rich hot chocolate',
          image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=300',
          rating: 4.8,
          calories: 300
        }
      ],
      
      '2': [ // Cold Drinks
        {
          id: '14',
          nameAr: 'آيس لاتيه',
          nameEn: 'Iced Latte',
          price: 49,
          description: 'لاتيه بارد منعش',
          descriptionEn: 'Refreshing iced latte',
          image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=300',
          badge: 'Popular',
          rating: 4.8,
          calories: 180
        },
        {
          id: '15',
          nameAr: 'آيس أمريكانو',
          nameEn: 'Iced Americano',
          price: 44,
          description: 'أمريكانو مثلج منعش',
          descriptionEn: 'Refreshing iced americano',
          image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300',
          rating: 4.6,
          calories: 10
        },
        {
          id: '16',
          nameAr: 'آيس موكا',
          nameEn: 'Iced Mocha',
          price: 55,
          description: 'موكا مثلج بالشوكولاتة',
          descriptionEn: 'Iced mocha with chocolate',
          image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=300',
          rating: 4.9,
          calories: 250
        },
        {
          id: '17',
          nameAr: 'فرابتشينو كراميل',
          nameEn: 'Caramel Frappuccino',
          price: 60,
          description: 'فرابتشينو بالكراميل الشهي',
          descriptionEn: 'Delicious caramel frappuccino',
          image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=300',
          badge: 'Best Seller',
          rating: 5.0,
          calories: 350
        },
        {
          id: '18',
          nameAr: 'فرابتشينو شوكليت',
          nameEn: 'Chocolate Frappuccino',
          price: 60,
          description: 'فرابتشينو بالشوكولاتة الغنية',
          descriptionEn: 'Rich chocolate frappuccino',
          image: 'https://images.unsplash.com/photo-1578374173703-26bf0137c2c3?w=300',
          rating: 4.9,
          calories: 400
        },
        {
          id: '19',
          nameAr: 'فرابتشينو فانيليا',
          nameEn: 'Vanilla Frappuccino',
          price: 55,
          description: 'فرابتشينو بالفانيليا الكريمية',
          descriptionEn: 'Creamy vanilla frappuccino',
          image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=300',
          rating: 4.7,
          calories: 320
        },
        {
          id: '20',
          nameAr: 'موهيتو فراولة',
          nameEn: 'Strawberry Mojito',
          price: 45,
          description: 'موهيتو منعش بالفراولة',
          descriptionEn: 'Refreshing strawberry mojito',
          image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300',
          badge: 'New',
          rating: 4.8,
          calories: 150
        },
        {
          id: '21',
          nameAr: 'موهيتو توت',
          nameEn: 'Berry Mojito',
          price: 45,
          description: 'موهيتو بالتوت المنعش',
          descriptionEn: 'Refreshing berry mojito',
          image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=300',
          rating: 4.7,
          calories: 140
        },
        {
          id: '22',
          nameAr: 'عصير برتقال طازج',
          nameEn: 'Fresh Orange Juice',
          price: 30,
          description: 'عصير برتقال طبيعي 100%',
          descriptionEn: '100% natural orange juice',
          image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300',
          rating: 4.9,
          calories: 110
        },
        {
          id: '23',
          nameAr: 'سموذي مانجو',
          nameEn: 'Mango Smoothie',
          price: 50,
          description: 'سموذي المانجو الاستوائي',
          descriptionEn: 'Tropical mango smoothie',
          image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=300',
          rating: 4.8,
          calories: 250
        },
        {
          id: '24',
          nameAr: 'ميلك شيك أوريو',
          nameEn: 'Oreo Milkshake',
          price: 55,
          description: 'ميلك شيك بقطع الأوريو',
          descriptionEn: 'Milkshake with Oreo pieces',
          image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=300',
          badge: 'Popular',
          rating: 5.0,
          calories: 450
        },
        {
          id: '25',
          nameAr: 'ميلك شيك لوتس',
          nameEn: 'Lotus Milkshake',
          price: 60,
          description: 'ميلك شيك باللوتس اللذيذ',
          descriptionEn: 'Delicious lotus milkshake',
          image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=300',
          rating: 4.9,
          calories: 480
        }
      ],
  
      '3': [ // Bakery
        {
          id: '26',
          nameAr: 'كروسان سادة',
          nameEn: 'Plain Croissant',
          price: 35,
          description: 'كروسان فرنسي طازج',
          descriptionEn: 'Fresh French croissant',
          image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=300',
          badge: 'Fresh',
          rating: 4.7,
          calories: 230
        },
        {
          id: '27',
          nameAr: 'كروسان بالجبن',
          nameEn: 'Cheese Croissant',
          price: 40,
          description: 'كروسان محشو بالجبن الكريمي',
          descriptionEn: 'Croissant filled with cream cheese',
          image: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?w=300',
          rating: 4.8,
          calories: 280
        },
        {
          id: '28',
          nameAr: 'كروسان بالشوكولاتة',
          nameEn: 'Chocolate Croissant',
          price: 40,
          description: 'كروسان محشو بالشوكولاتة',
          descriptionEn: 'Chocolate filled croissant',
          image: 'https://images.unsplash.com/photo-1623334044303-241021148842?w=300',
          badge: 'Popular',
          rating: 4.9,
          calories: 310
        },
        {
          id: '29',
          nameAr: 'كروسان باللوز',
          nameEn: 'Almond Croissant',
          price: 45,
          description: 'كروسان باللوز المقرمش',
          descriptionEn: 'Croissant with crunchy almonds',
          image: 'https://images.unsplash.com/photo-1549278040-5d3b6f4dfbd8?w=300',
          rating: 4.8,
          calories: 340
        },
        {
          id: '30',
          nameAr: 'دونات سادة',
          nameEn: 'Plain Donut',
          price: 25,
          description: 'دونات طازج بالسكر',
          descriptionEn: 'Fresh sugar donut',
          image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=300',
          rating: 4.6,
          calories: 250
        },
        {
          id: '31',
          nameAr: 'دونات بالشوكولاتة',
          nameEn: 'Chocolate Donut',
          price: 30,
          description: 'دونات مغطى بالشوكولاتة',
          descriptionEn: 'Chocolate covered donut',
          image: 'https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?w=300',
          badge: 'Best Seller',
          rating: 4.9,
          calories: 320
        },
        {
          id: '32',
          nameAr: 'مافن توت',
          nameEn: 'Blueberry Muffin',
          price: 35,
          description: 'مافن بالتوت الطازج',
          descriptionEn: 'Fresh blueberry muffin',
          image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=300',
          rating: 4.7,
          calories: 380
        },
        {
          id: '33',
          nameAr: 'مافن شوكليت',
          nameEn: 'Chocolate Muffin',
          price: 35,
          description: 'مافن بالشوكولاتة الغنية',
          descriptionEn: 'Rich chocolate muffin',
          image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=300',
          rating: 4.8,
          calories: 410
        },
        {
          id: '34',
          nameAr: 'سينامون رول كبير',
          nameEn: 'Large Cinnamon Roll',
          price: 45,
          description: 'سينامون رول بالقرفة والكريمة',
          descriptionEn: 'Cinnamon roll with cream',
          image: 'https://images.unsplash.com/photo-1509365390695-33f5377ead53?w=300',
          badge: 'Popular',
          rating: 4.9,
          calories: 500
        },
        {
          id: '35',
          nameAr: 'باتيه زيتون وزعتر',
          nameEn: 'Olive & Thyme Bate',
          price: 32,
          description: 'باتيه بالزيتون والزعتر',
          descriptionEn: 'Bate with olives and thyme',
          image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300',
          rating: 4.6,
          calories: 280
        }
      ],
  
      '4': [ // Desserts
        {
          id: '36',
          nameAr: 'تشيز كيك سادة',
          nameEn: 'Classic Cheesecake',
          price: 65,
          description: 'تشيز كيك كريمي أصلي',
          descriptionEn: 'Original creamy cheesecake',
          image: 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=300',
          badge: 'Best Seller',
          rating: 4.9,
          calories: 450
        },
        {
          id: '37',
          nameAr: 'تشيز كيك بلوبيري',
          nameEn: 'Blueberry Cheesecake',
          price: 70,
          description: 'تشيز كيك بصوص البلوبيري',
          descriptionEn: 'Cheesecake with blueberry sauce',
          image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=300',
          rating: 5.0,
          calories: 480
        },
        {
          id: '38',
          nameAr: 'تشيز كيك لوتس',
          nameEn: 'Lotus Cheesecake',
          price: 75,
          description: 'تشيز كيك باللوتس الشهي',
          descriptionEn: 'Delicious lotus cheesecake',
          image: 'https://images.unsplash.com/photo-1533134486753-c833f0ed4866?w=300',
          badge: 'New',
          rating: 5.0,
          calories: 520
        },
        {
          id: '39',
          nameAr: 'تشيز كيك أوريو',
          nameEn: 'Oreo Cheesecake',
          price: 75,
          description: 'تشيز كيك بقطع الأوريو',
          descriptionEn: 'Cheesecake with Oreo pieces',
          image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300',
          rating: 4.9,
          calories: 550
        },
        {
          id: '40',
          nameAr: 'ريد فلفيت كيك',
          nameEn: 'Red Velvet Cake',
          price: 70,
          description: 'كيكة الريد فلفيت الكلاسيكية',
          descriptionEn: 'Classic red velvet cake',
          image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=300',
          badge: 'Popular',
          rating: 4.8,
          calories: 480
        },
        {
          id: '41',
          nameAr: 'تيراميسو',
          nameEn: 'Tiramisu',
          price: 75,
          description: 'تيراميسو إيطالي أصيل',
          descriptionEn: 'Authentic Italian tiramisu',
          image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300',
          rating: 4.9,
          calories: 400
        },
        {
          id: '42',
          nameAr: 'براونيز شوكليت',
          nameEn: 'Chocolate Brownies',
          price: 55,
          description: 'براونيز بالشوكولاتة الغنية',
          descriptionEn: 'Rich chocolate brownies',
          image: 'https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=300',
          badge: 'Best Seller',
          rating: 4.9,
          calories: 380
        },
        {
          id: '43',
          nameAr: 'براونيز نوتيلا',
          nameEn: 'Nutella Brownies',
          price: 60,
          description: 'براونيز بالنوتيلا اللذيذة',
          descriptionEn: 'Delicious nutella brownies',
          image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=300',
          rating: 5.0,
          calories: 420
        },
        {
          id: '44',
          nameAr: 'كوكيز شوكليت',
          nameEn: 'Chocolate Chip Cookies',
          price: 40,
          description: 'كوكيز بقطع الشوكولاتة المقرمشة',
          descriptionEn: 'Crunchy chocolate chip cookies',
          image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=300',
          rating: 4.7,
          calories: 150
        },
        {
          id: '45',
          nameAr: 'كوكيز دبل شوكليت',
          nameEn: 'Double Chocolate Cookies',
          price: 45,
          description: 'كوكيز بالشوكولاتة المزدوجة',
          descriptionEn: 'Double chocolate cookies',
          image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=300',
          rating: 4.8,
          calories: 180
        },
        {
          id: '46',
          nameAr: 'كريم بروليه',
          nameEn: 'Crème Brûlée',
          price: 65,
          description: 'كريم بروليه فرنسي كلاسيكي',
          descriptionEn: 'Classic French crème brûlée',
          image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=300',
          badge: 'Premium',
          rating: 4.9,
          calories: 350
        },
        {
          id: '47',
          nameAr: 'بان كيك بالنوتيلا',
          nameEn: 'Nutella Pancakes',
          price: 55,
          description: 'بان كيك محشو بالنوتيلا',
          descriptionEn: 'Pancakes filled with Nutella',
          image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=300',
          rating: 4.8,
          calories: 520
        }
      ],
  
      '5': [ // Sandwiches
        {
          id: '48',
          nameAr: 'ساندويتش رومي مدخن صغير',
          nameEn: 'Small Smoked Turkey Sandwich',
          price: 35,
          size: 'S',
          description: 'ساندويتش ديك رومي مدخن',
          descriptionEn: 'Smoked turkey sandwich',
          image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=300',
          rating: 4.6,
          calories: 350
        },
        {
          id: '49',
          nameAr: 'ساندويتش رومي مدخن كبير',
          nameEn: 'Large Smoked Turkey Sandwich',
          price: 55,
          size: 'M',
          description: 'ساندويتش ديك رومي مدخن بحجم كبير',
          descriptionEn: 'Large smoked turkey sandwich',
          image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=300',
          badge: 'Popular',
          rating: 4.8,
          calories: 550
        },
        {
          id: '50',
          nameAr: 'ساندويتش ببروني صغير',
          nameEn: 'Small Pepperoni Sandwich',
          price: 30,
          size: 'S',
          description: 'ساندويتش ببروني لذيذ',
          descriptionEn: 'Delicious pepperoni sandwich',
          image: 'https://images.unsplash.com/photo-1621852004158-f3bc188ace2d?w=300',
          rating: 4.5,
          calories: 320
        },
        {
          id: '51',
          nameAr: 'ساندويتش ببروني كبير',
          nameEn: 'Large Pepperoni Sandwich',
          price: 50,
          size: 'M',
          description: 'ساندويتش ببروني بحجم كبير',
          descriptionEn: 'Large pepperoni sandwich',
          image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300',
          rating: 4.7,
          calories: 520
        },
        {
          id: '52',
          nameAr: 'ساندويتش ثلاث جبنات صغير',
          nameEn: 'Small Triple Cheese Sandwich',
          price: 35,
          size: 'S',
          description: 'ساندويتش بثلاث أنواع من الجبن',
          descriptionEn: 'Sandwich with three types of cheese',
          image: 'https://images.unsplash.com/photo-1553909489-cd47e0907980?w=300',
          rating: 4.7,
          calories: 380
        },
        {
          id: '53',
          nameAr: 'ساندويتش ثلاث جبنات كبير',
          nameEn: 'Large Triple Cheese Sandwich',
          price: 55,
          size: 'M',
          description: 'ساندويتش بثلاث جبنات بحجم كبير',
          descriptionEn: 'Large triple cheese sandwich',
          image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=300',
          badge: 'Best Seller',
          rating: 4.9,
          calories: 580
        },
        {
          id: '54',
          nameAr: 'كلوب ساندويتش',
          nameEn: 'Club Sandwich',
          price: 65,
          description: 'كلوب ساندويتش كلاسيكي',
          descriptionEn: 'Classic club sandwich',
          image: 'https://images.unsplash.com/photo-1619740455993-9e4e161e2f3d?w=300',
          rating: 4.8,
          calories: 650
        },
        {
          id: '55',
          nameAr: 'ساندويتش دجاج مشوي',
          nameEn: 'Grilled Chicken Sandwich',
          price: 60,
          description: 'ساندويتش دجاج مشوي مع الخضار',
          descriptionEn: 'Grilled chicken sandwich with vegetables',
          image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=300',
          rating: 4.7,
          calories: 480
        }
      ],
  
      '6': [ // Snacks
        {
          id: '56',
          nameAr: 'بطاطس مقلية',
          nameEn: 'French Fries',
          price: 25,
          description: 'بطاطس مقلية مقرمشة',
          descriptionEn: 'Crispy french fries',
          image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=300',
          badge: 'Popular',
          rating: 4.6,
          calories: 320
        },
        {
          id: '57',
          nameAr: 'بطاطس ودجز',
          nameEn: 'Potato Wedges',
          price: 30,
          description: 'بطاطس ودجز بالتوابل',
          descriptionEn: 'Seasoned potato wedges',
          image: 'https://images.unsplash.com/photo-1595939132132-f6a8e4ba0bc1?w=300',
          rating: 4.7,
          calories: 280
        },
        {
          id: '58',
          nameAr: 'أصابع موزاريلا',
          nameEn: 'Mozzarella Sticks',
          price: 40,
          description: 'أصابع الموزاريلا المقرمشة',
          descriptionEn: 'Crispy mozzarella sticks',
          image: 'https://images.unsplash.com/photo-1531749668029-2db88e4276c7?w=300',
          rating: 4.8,
          calories: 350
        },
        {
          id: '59',
          nameAr: 'تشيكن ناجتس',
          nameEn: 'Chicken Nuggets',
          price: 45,
          description: 'قطع دجاج مقرمشة',
          descriptionEn: 'Crispy chicken pieces',
          image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=300',
          badge: 'Kids Favorite',
          rating: 4.7,
          calories: 400
        },
        {
          id: '60',
          nameAr: 'سلطة سيزر',
          nameEn: 'Caesar Salad',
          price: 50,
          description: 'سلطة سيزر كلاسيكية',
          descriptionEn: 'Classic Caesar salad',
          image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=300',
          rating: 4.5,
          calories: 220
        },
        {
          id: '61',
          nameAr: 'سلطة يونانية',
          nameEn: 'Greek Salad',
          price: 45,
          description: 'سلطة يونانية بالجبن الفيتا',
          descriptionEn: 'Greek salad with feta cheese',
          image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=300',
          rating: 4.6,
          calories: 200
        }
      ]
    }
  };