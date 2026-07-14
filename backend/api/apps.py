import os
import sys
from django.apps import AppConfig

class ApiConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'api'

    def ready(self):
        # Run migrations and seeding once in the main reload process
        if 'runserver' in sys.argv and os.environ.get('RUN_MAIN') == 'true':
            from django.core.management import call_command
            try:
                print("--- Automatically applying migrations... ---")
                call_command('makemigrations', 'api')
                call_command('migrate')
                print("--- Migrations completed! ---")
                self.seed_data()
            except Exception as e:
                print(f"Error running auto-migrations/seeding: {e}")

    def seed_data(self):
        from django.contrib.auth.models import User
        from api.models import Category, Product, Review

        print("--- Seeding Database ---")
        # 1. Admin user
        if not User.objects.filter(username='admin').exists():
            User.objects.create_superuser('admin', 'admin@happytimes.com', 'admin123')
            print('✅ Superuser created: admin / admin123')

        # 2. Test customer
        if not User.objects.filter(username='customer').exists():
            customer = User.objects.create_user('customer', 'customer@example.com', 'customer123',
                                                 first_name='Sarah', last_name='Johnson')
            print('✅ Customer created: customer / customer123')
        else:
            customer = User.objects.get(username='customer')

        # 3. Categories
        categories_data = [
            {'name': 'Birthday Cakes', 'slug': 'birthday', 'icon': '🎂', 'description': 'Make every birthday unforgettable'},
            {'name': 'Wedding Cakes', 'slug': 'wedding', 'icon': '💍', 'description': 'Elegant cakes for your special day'},
            {'name': 'Custom Cakes', 'slug': 'custom', 'icon': '✨', 'description': 'Tailored to your imagination'},
            {'name': 'Cupcakes', 'slug': 'cupcakes', 'icon': '🧁', 'description': 'Mini delights for every occasion'},
            {'name': 'Cheesecakes', 'slug': 'cheesecakes', 'icon': '🍰', 'description': 'Rich and creamy classics'},
            {'name': 'Seasonal', 'slug': 'seasonal', 'icon': '🍂', 'description': 'Limited edition seasonal specials'},
        ]
        cats = {}
        for cd in categories_data:
            cat, _ = Category.objects.get_or_create(slug=cd['slug'], defaults=cd)
            cats[cd['slug']] = cat
        print(f'✅ {len(cats)} categories seeded/verified')

        # 4. Products
        products_data = [
            {
                'name': 'Strawberry Dream Cake', 'slug': 'strawberry-dream-cake',
                'category': cats['birthday'],
                'description': 'A luscious layered cake with fresh strawberries, whipped cream, and a hint of vanilla. Perfect for summer birthdays.',
                'price': '1299.00', 'is_featured': True, 'serves': '10-12 people',
                'prep_time': '2 days', 'ingredients': 'Fresh strawberries, whipped cream, vanilla sponge, sugar, butter, eggs',
                'image_url': 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600',
            },
            {
                'name': 'Chocolate Truffle Tower', 'slug': 'chocolate-truffle-tower',
                'category': cats['birthday'],
                'description': 'Decadent dark chocolate layers filled with silky ganache, topped with handcrafted chocolate truffles.',
                'price': '1599.00', 'is_featured': True, 'serves': '12-15 people',
                'prep_time': '2 days', 'ingredients': 'Dark chocolate, ganache, cocoa sponge, cream, butter',
                'image_url': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600',
            },
            {
                'name': 'Royal Wedding Cake', 'slug': 'royal-wedding-cake',
                'category': cats['wedding'],
                'description': 'A three-tier masterpiece with fondant roses, gold leaf accents, and vanilla buttercream. The cake of your dreams.',
                'price': '8999.00', 'is_featured': True, 'serves': '80-100 people',
                'prep_time': '5 days', 'ingredients': 'Vanilla sponge, fondant, buttercream, edible gold, sugar roses',
                'image_url': 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600',
            },
            {
                'name': 'Mango Mousse Cake', 'slug': 'mango-mousse-cake',
                'category': cats['seasonal'],
                'description': 'A tropical sensation with layers of airy mango mousse, fresh mango slices, and a coconut biscuit base.',
                'price': '1099.00', 'is_featured': False, 'serves': '8-10 people',
                'prep_time': '1 day', 'ingredients': 'Alphonso mangoes, mousse, coconut biscuit, cream, gelatin',
                'image_url': 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600',
            },
            {
                'name': 'Red Velvet Elegance', 'slug': 'red-velvet-elegance',
                'category': cats['custom'],
                'description': 'Classic red velvet with cream cheese frosting, adorned with edible flowers for a sophisticated look.',
                'price': '1399.00', 'is_featured': True, 'serves': '10-12 people',
                'prep_time': '2 days', 'ingredients': 'Red velvet sponge, cream cheese, butter, vanilla, cocoa',
                'image_url': 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=600',
            },
            {
                'name': 'New York Cheesecake', 'slug': 'new-york-cheesecake',
                'category': cats['cheesecakes'],
                'description': 'Creamy, dense, and perfectly smooth New York-style cheesecake on a buttery graham cracker crust.',
                'price': '899.00', 'is_featured': False, 'serves': '8-10 people',
                'prep_time': '1 day', 'ingredients': 'Cream cheese, eggs, sugar, graham crackers, butter, vanilla',
                'image_url': 'https://images.unsplash.com/photo-1508737027454-e6454ef45afd?w=600',
            },
            {
                'name': 'Rainbow Cupcake Box', 'slug': 'rainbow-cupcake-box',
                'category': cats['cupcakes'],
                'description': 'A box of 12 vibrant rainbow cupcakes with colorful buttercream swirls, perfect for parties.',
                'price': '799.00', 'is_featured': False, 'serves': '12 people',
                'prep_time': '1 day', 'ingredients': 'Vanilla sponge, food coloring, buttercream, sprinkles',
                'image_url': 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600',
            },
            {
                'name': 'Lemon Blueberry Bliss', 'slug': 'lemon-blueberry-bliss',
                'category': cats['birthday'],
                'description': 'A refreshing citrus cake bursting with fresh blueberries, lemon curd filling, and lemon zest frosting.',
                'price': '1199.00', 'is_featured': False, 'serves': '8-10 people',
                'prep_time': '2 days', 'ingredients': 'Lemon sponge, fresh blueberries, lemon curd, cream cheese, zest',
                'image_url': 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600',
            },
            {
                'name': 'Caramel Pecan Delight', 'slug': 'caramel-pecan-delight',
                'category': cats['custom'],
                'description': 'Rich caramel cake with toasted pecans, salted caramel drizzle, and a decadent caramel buttercream.',
                'price': '1499.00', 'is_featured': False, 'serves': '10-12 people',
                'prep_time': '2 days', 'ingredients': 'Caramel sponge, pecans, salted caramel, buttercream',
                'image_url': 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600',
            },
            {
                'name': 'Blueberry Cheesecake', 'slug': 'blueberry-cheesecake',
                'category': cats['cheesecakes'],
                'description': 'Velvety cheesecake topped with a vibrant blueberry compote and fresh berries on a classic crust.',
                'price': '999.00', 'is_featured': False, 'serves': '8-10 people',
                'prep_time': '1 day', 'ingredients': 'Cream cheese, blueberries, sugar, graham crackers, compote',
                'image_url': 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600',
            },
            {
                'name': 'Floral Garden Wedding', 'slug': 'floral-garden-wedding',
                'category': cats['wedding'],
                'description': 'A stunning two-tier cake adorned with sugar flowers in pastel shades, perfect for garden weddings.',
                'price': '5999.00', 'is_featured': False, 'serves': '50-60 people',
                'prep_time': '4 days', 'ingredients': 'Vanilla sponge, fondant, sugar flowers, lemon curd, buttercream',
                'image_url': 'https://images.unsplash.com/photo-1562777717-dc6984f65a63?w=600',
            },
            {
                'name': 'Matcha Green Tea Cake', 'slug': 'matcha-green-tea-cake',
                'category': cats['seasonal'],
                'description': 'An elegant Japanese-inspired matcha cake with white chocolate mousse and red bean filling.',
                'price': '1349.00', 'is_featured': False, 'serves': '8-10 people',
                'prep_time': '2 days', 'ingredients': 'Matcha sponge, white chocolate mousse, red bean paste, cream',
                'image_url': 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=600',
            },
        ]
        
        p_count = 0
        for pd in products_data:
            if not Product.objects.filter(slug=pd['slug']).exists():
                Product.objects.create(**pd)
                p_count += 1
        print(f'✅ {p_count} products seeded/verified')

        # 5. Reviews
        products = list(Product.objects.all()[:4])
        if len(products) >= 3:
            review_data = [
                (products[0], customer, 5, "Absolutely divine! The strawberries were so fresh and the cream was perfectly light."),
                (products[1], customer, 5, "Best chocolate cake I've ever had. The truffle topping was incredible!"),
                (products[2], customer, 5, "Our wedding cake was beyond our expectations. Every guest was amazed!"),
            ]
            for product, user, rating, comment in review_data:
                Review.objects.get_or_create(product=product, user=user, defaults={'rating': rating, 'comment': comment})
            print('✅ Sample reviews seeded/verified')
        
        print("🎉 Database seeding finished successfully!")
