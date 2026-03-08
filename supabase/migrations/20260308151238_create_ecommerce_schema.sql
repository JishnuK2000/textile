/*
  # Gopika Textile E-commerce Schema

  ## Overview
  Creates the database schema for Gopika Textile e-commerce website including categories, products, and testimonials.

  ## New Tables

  ### `categories`
  - `id` (uuid, primary key) - Unique category identifier
  - `name` (text) - Category name (e.g., "Sarees", "Kurtis")
  - `slug` (text, unique) - URL-friendly category identifier
  - `description` (text) - Category description
  - `image_url` (text) - Category image URL
  - `display_order` (integer) - Order for displaying categories
  - `created_at` (timestamptz) - Record creation timestamp

  ### `products`
  - `id` (uuid, primary key) - Unique product identifier
  - `category_id` (uuid, foreign key) - Reference to categories table
  - `name` (text) - Product name
  - `slug` (text, unique) - URL-friendly product identifier
  - `description` (text) - Product description
  - `price` (decimal) - Product price
  - `image_url` (text) - Main product image URL
  - `fabric` (text) - Fabric type
  - `fit` (text) - Fit description
  - `sleeves` (text) - Sleeve type
  - `neck` (text) - Neck type
  - `occasion` (text) - Occasion suitable for
  - `sizes` (text[]) - Available sizes
  - `colors` (text[]) - Available colors
  - `is_featured` (boolean) - Whether product is featured
  - `is_new_arrival` (boolean) - Whether product is a new arrival
  - `is_best_seller` (boolean) - Whether product is a best seller
  - `rating` (decimal) - Average product rating
  - `created_at` (timestamptz) - Record creation timestamp

  ### `testimonials`
  - `id` (uuid, primary key) - Unique testimonial identifier
  - `customer_name` (text) - Customer name
  - `content` (text) - Testimonial content
  - `rating` (integer) - Rating out of 5
  - `created_at` (timestamptz) - Record creation timestamp

  ## Security
  - Enable RLS on all tables
  - Add policies for public read access (products are publicly viewable)
*/

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text NOT NULL,
  image_url text NOT NULL,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES categories(id) ON DELETE CASCADE,
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text NOT NULL,
  price decimal(10,2) NOT NULL,
  image_url text NOT NULL,
  fabric text DEFAULT '',
  fit text DEFAULT '',
  sleeves text DEFAULT '',
  neck text DEFAULT '',
  occasion text DEFAULT '',
  sizes text[] DEFAULT '{}',
  colors text[] DEFAULT '{}',
  is_featured boolean DEFAULT false,
  is_new_arrival boolean DEFAULT false,
  is_best_seller boolean DEFAULT false,
  rating decimal(2,1) DEFAULT 5.0,
  created_at timestamptz DEFAULT now()
);

-- Create testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  content text NOT NULL,
  rating integer DEFAULT 5,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Public can view categories"
  ON categories FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Public can view products"
  ON products FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Public can view testimonials"
  ON testimonials FOR SELECT
  TO anon
  USING (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_products_category_id ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_is_featured ON products(is_featured);
CREATE INDEX IF NOT EXISTS idx_products_is_new_arrival ON products(is_new_arrival);
CREATE INDEX IF NOT EXISTS idx_products_is_best_seller ON products(is_best_seller);
CREATE INDEX IF NOT EXISTS idx_categories_display_order ON categories(display_order);