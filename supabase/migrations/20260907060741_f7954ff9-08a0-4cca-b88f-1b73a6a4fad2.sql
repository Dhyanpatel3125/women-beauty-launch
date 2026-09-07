CREATE TABLE public.inventory_products (
  slug TEXT PRIMARY KEY,
  price INTEGER NOT NULL CHECK (price >= 0),
  mrp INTEGER NOT NULL CHECK (mrp >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT ON public.inventory_products TO anon;
GRANT SELECT ON public.inventory_products TO authenticated;
GRANT ALL ON public.inventory_products TO service_role;
ALTER TABLE public.inventory_products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view product pricing" ON public.inventory_products FOR SELECT USING (true);

CREATE TABLE public.inventory_stock (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  product_slug TEXT NOT NULL REFERENCES public.inventory_products(slug) ON DELETE CASCADE,
  size TEXT NOT NULL,
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (product_slug, size)
);

GRANT SELECT ON public.inventory_stock TO anon;
GRANT SELECT ON public.inventory_stock TO authenticated;
GRANT ALL ON public.inventory_stock TO service_role;
ALTER TABLE public.inventory_stock ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view stock levels" ON public.inventory_stock FOR SELECT USING (true);

CREATE INDEX inventory_stock_product_slug_idx ON public.inventory_stock (product_slug);

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER inventory_products_updated_at BEFORE UPDATE ON public.inventory_products
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER inventory_stock_updated_at BEFORE UPDATE ON public.inventory_stock
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

INSERT INTO public.inventory_products (slug, price, mrp) VALUES
  ('ivory-floral-kurti', 1899, 2499),
  ('rose-garden-one-piece-dress', 2499, 3299),
  ('sage-everyday-kurti', 1499, 1999),
  ('beige-serenity-two-piece-set', 3299, 4299),
  ('terracotta-printed-kurti', 1799, 2299),
  ('wine-festive-set', 4999, 6499),
  ('peach-bloom-dress', 2699, 3499),
  ('olive-comfort-co-ord', 2999, 3799),
  ('chanderi-cream-kurta-set', 3899, 4999),
  ('ivory-chikankari-kurti', 2199, 2899),
  ('dusty-rose-midi-dress', 2899, 3699),
  ('festive-zari-kurta-set', 5499, 6999);

INSERT INTO public.inventory_stock (product_slug, size, stock) VALUES
  ('ivory-floral-kurti', 'XS', 4),
  ('ivory-floral-kurti', 'S', 12),
  ('ivory-floral-kurti', 'M', 18),
  ('ivory-floral-kurti', 'L', 14),
  ('ivory-floral-kurti', 'XL', 7),
  ('ivory-floral-kurti', 'XXL', 2),
  ('rose-garden-one-piece-dress', 'XS', 0),
  ('rose-garden-one-piece-dress', 'S', 9),
  ('rose-garden-one-piece-dress', 'M', 15),
  ('rose-garden-one-piece-dress', 'L', 11),
  ('rose-garden-one-piece-dress', 'XL', 3),
  ('rose-garden-one-piece-dress', 'XXL', 1),
  ('sage-everyday-kurti', 'XS', 6),
  ('sage-everyday-kurti', 'S', 14),
  ('sage-everyday-kurti', 'M', 20),
  ('sage-everyday-kurti', 'L', 16),
  ('sage-everyday-kurti', 'XL', 9),
  ('sage-everyday-kurti', 'XXL', 4),
  ('beige-serenity-two-piece-set', 'XS', 2),
  ('beige-serenity-two-piece-set', 'S', 7),
  ('beige-serenity-two-piece-set', 'M', 12),
  ('beige-serenity-two-piece-set', 'L', 9),
  ('beige-serenity-two-piece-set', 'XL', 4),
  ('beige-serenity-two-piece-set', 'XXL', 0),
  ('terracotta-printed-kurti', 'XS', 5),
  ('terracotta-printed-kurti', 'S', 11),
  ('terracotta-printed-kurti', 'M', 17),
  ('terracotta-printed-kurti', 'L', 13),
  ('terracotta-printed-kurti', 'XL', 8),
  ('terracotta-printed-kurti', 'XXL', 3),
  ('wine-festive-set', 'XS', 1),
  ('wine-festive-set', 'S', 4),
  ('wine-festive-set', 'M', 8),
  ('wine-festive-set', 'L', 6),
  ('wine-festive-set', 'XL', 2),
  ('wine-festive-set', 'XXL', 0),
  ('peach-bloom-dress', 'XS', 3),
  ('peach-bloom-dress', 'S', 10),
  ('peach-bloom-dress', 'M', 16),
  ('peach-bloom-dress', 'L', 12),
  ('peach-bloom-dress', 'XL', 6),
  ('peach-bloom-dress', 'XXL', 2),
  ('olive-comfort-co-ord', 'XS', 7),
  ('olive-comfort-co-ord', 'S', 13),
  ('olive-comfort-co-ord', 'M', 19),
  ('olive-comfort-co-ord', 'L', 15),
  ('olive-comfort-co-ord', 'XL', 10),
  ('olive-comfort-co-ord', 'XXL', 5),
  ('chanderi-cream-kurta-set', 'XS', 0),
  ('chanderi-cream-kurta-set', 'S', 5),
  ('chanderi-cream-kurta-set', 'M', 9),
  ('chanderi-cream-kurta-set', 'L', 7),
  ('chanderi-cream-kurta-set', 'XL', 3),
  ('chanderi-cream-kurta-set', 'XXL', 1),
  ('ivory-chikankari-kurti', 'XS', 4),
  ('ivory-chikankari-kurti', 'S', 12),
  ('ivory-chikankari-kurti', 'M', 21),
  ('ivory-chikankari-kurti', 'L', 17),
  ('ivory-chikankari-kurti', 'XL', 11),
  ('ivory-chikankari-kurti', 'XXL', 6),
  ('dusty-rose-midi-dress', 'XS', 2),
  ('dusty-rose-midi-dress', 'S', 8),
  ('dusty-rose-midi-dress', 'M', 14),
  ('dusty-rose-midi-dress', 'L', 10),
  ('dusty-rose-midi-dress', 'XL', 5),
  ('dusty-rose-midi-dress', 'XXL', 2),
  ('festive-zari-kurta-set', 'XS', 0),
  ('festive-zari-kurta-set', 'S', 0),
  ('festive-zari-kurta-set', 'M', 0),
  ('festive-zari-kurta-set', 'L', 0),
  ('festive-zari-kurta-set', 'XL', 0),
  ('festive-zari-kurta-set', 'XXL', 0);

ALTER PUBLICATION supabase_realtime ADD TABLE public.inventory_products;
ALTER PUBLICATION supabase_realtime ADD TABLE public.inventory_stock;