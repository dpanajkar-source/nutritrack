
-- Create a demo user
INSERT INTO users (first_name, last_name, email, password_hash)
VALUES ('Demo', 'User', 'demo@example.com', '$2b$12$C6UzMDM.H6dfI/f/IKcEeOZ2W8jksZ1uE5VXy3P.Ox6pE99wrnXOy'); -- password = "password"

-- Add some meal history entries
INSERT INTO meal_history (user_id, dish_name, matched_dish, servings, calories, protein, carbs, fat)
VALUES
  (1, 'Chicken Biryani', 'Chicken, biryani', 2, 800, 45, 70, 20),
  (1, 'Paneer Butter Masala', 'Paneer butter masala', 1, 450, 15, 25, 30),
  (1, 'Masala Dosa', 'Masala dosa', 1, 350, 8, 50, 10);
