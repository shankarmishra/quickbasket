<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $products = [
            // Dairy Products
            ['name' => 'Fresh Milk', 'category' => 'Dairy', 'price' => 60, 'stock_qty' => 50, 'unit' => 'litre', 'image_url' => 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=300&fit=crop'],
            ['name' => 'Salted Butter', 'category' => 'Dairy', 'price' => 120, 'stock_qty' => 30, 'unit' => 'pack', 'image_url' => 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&h=300&fit=crop'],
            ['name' => 'Premium Paneer', 'category' => 'Dairy', 'price' => 400, 'stock_qty' => 25, 'unit' => 'kg', 'image_url' => 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop'],
            
            // Vegetables
            ['name' => 'Red Tomatoes', 'category' => 'Vegetables', 'price' => 40, 'stock_qty' => 100, 'unit' => 'kg', 'image_url' => 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&h=300&fit=crop'],
            ['name' => 'Fresh Potatoes', 'category' => 'Vegetables', 'price' => 30, 'stock_qty' => 150, 'unit' => 'kg', 'image_url' => 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=300&fit=crop'],
            ['name' => 'Red Onions', 'category' => 'Vegetables', 'price' => 35, 'stock_qty' => 120, 'unit' => 'kg', 'image_url' => 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400&h=300&fit=crop'],
            
            // Snacks
            ['name' => 'Potato Chips', 'category' => 'Snacks', 'price' => 20, 'stock_qty' => 200, 'unit' => 'pack', 'image_url' => 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=300&fit=crop'],
            ['name' => 'Digestive Biscuits', 'category' => 'Snacks', 'price' => 25, 'stock_qty' => 180, 'unit' => 'pack', 'image_url' => 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop'],
            ['name' => 'Dark Chocolate', 'category' => 'Snacks', 'price' => 50, 'stock_qty' => 150, 'unit' => 'bar', 'image_url' => 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&h=300&fit=crop'],
            
            // Staples
            ['name' => 'Whole Wheat Bread', 'category' => 'Staples', 'price' => 35, 'stock_qty' => 80, 'unit' => 'loaf', 'image_url' => 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop'],
            ['name' => 'Fresh Curd', 'category' => 'Staples', 'price' => 50, 'stock_qty' => 60, 'unit' => 'pack', 'image_url' => 'https://images.unsplash.com/photo-1571212515416-f78be85eac2c?w=400&h=300&fit=crop'],
            ['name' => 'Processed Cheese', 'category' => 'Staples', 'price' => 180, 'stock_qty' => 40, 'unit' => 'pack', 'image_url' => 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&h=300&fit=crop'],
        ];

      foreach ($products as $product) {
            Product::create($product);
        }
    }
}
