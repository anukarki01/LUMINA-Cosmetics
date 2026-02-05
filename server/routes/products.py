from flask import Blueprint, request, jsonify
from models import db, Product, Category, Brand

products_bp = Blueprint('products', __name__)

@products_bp.route('', methods=['GET'])
def get_products():
    category_id = request.args.get('category_id')
    brand_id = request.args.get('brand_id')
    search = request.args.get('search')
    
    query = Product.query
    if category_id:
        query = query.filter_by(category_id=category_id)
    if brand_id:
        query = query.filter_by(brand_id=brand_id)
    if search:
        query = query.filter(Product.name.ilike(f'%{search}%'))
    
    products = query.all()
    return jsonify([{
        "id": p.id,
        "name": p.name,
        "price": p.price,
        "description": p.description,
        "stock": p.stock,
        "images": p.images,
        "category": p.category.name if p.category else None,
        "brand": p.brand.name if p.brand else None
    } for p in products]), 200

@products_bp.route('/<int:product_id>', methods=['GET'])
def get_product(product_id):
    product = Product.query.get_or_404(product_id)
    return jsonify({
        "id": product.id,
        "name": product.name,
        "price": product.price,
        "description": product.description,
        "stock": product.stock,
        "images": product.images,
        "ingredients": product.ingredients,
        "category": product.category.name if product.category else None,
        "brand": product.brand.name if product.brand else None
    }), 200
