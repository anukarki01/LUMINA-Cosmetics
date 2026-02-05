from app import create_app
from models import db, Category, Brand, Product

def seed_data():
    app = create_app()
    with app.app_context():
        db.create_all()
        # Create categories
        skincare = Category(name='Skincare')
        makeup = Category(name='Makeup')
        haircare = Category(name='Haircare')
        db.session.add_all([skincare, makeup, haircare])
        
        # Create brands
        luxury_brand = Brand(name='Glow & Co.')
        pro_brand = Brand(name='Derma-Max')
        db.session.add_all([luxury_brand, pro_brand])
        
        db.session.commit()
        
        # Create products
        p1 = Product(
            name='Luxury Serum',
            description='A high-end serum for radiant skin.',
            price=85.0,
            stock=50,
            category_id=skincare.id,
            brand_id=luxury_brand.id,
            images='["https://placehold.co/600x400/FFF9F5/4B2C20?text=Luxury+Serum"]',
            ingredients='Hyaluronic Acid, Vitamin C, Gold leaf.'
        )
        
        p2 = Product(
            name='Hydrating Moisturizer',
            description='Deeply hydrates for 24 hours.',
            price=45.0,
            stock=100,
            category_id=skincare.id,
            brand_id=pro_brand.id,
            images='["https://placehold.co/600x400/FFF9F5/4B2C20?text=Moisturizer"]',
            ingredients='Ceramides, Glycerin, Water.'
        )

        p3 = Product(
            name='Matte Lipstick',
            description='Long-lasting matte finish.',
            price=25.0,
            stock=200,
            category_id=makeup.id,
            brand_id=luxury_brand.id,
            images='["https://placehold.co/600x400/FFF9F5/4B2C20?text=Matte+Lipstick"]',
            ingredients='Beeswax, Pigments.'
        )
        
        db.session.add_all([p1, p2, p3])
        db.session.commit()
        print("Database seeded!")

if __name__ == '__main__':
    seed_data()
