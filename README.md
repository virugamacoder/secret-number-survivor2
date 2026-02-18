# 🎯 Number Elimination Game

A modern, mobile-friendly React game for groups! Each player picks a secret number. Take turns eliminating numbers from the grid. If your secret number is eliminated, you're out. Last player standing wins!

---

## 🚀 Features

- **Mobile-first, responsive UI** (Tailwind CSS)
- **Current Player always shown first**
- **Number Grid**: 5 columns on mobile, 10 on tablet, 12 on desktop
- **Players list** always before Game Stats
- **Elimination popup**: Shows all eliminated players, only closes on OK
- **No game history**: Only the current game is saved in localStorage
- **Auto-skip eliminated players**
- **Cannot eliminate your own number** (error popup)
- **Game data cleared after a win**
- **Continue game after refresh** (if not finished)
- **One device, pass-and-play**

---

## 📱 Mobile Layout
- **Order:**
  1. Current Player
  2. Number Grid (5 per row)
  3. Players
  4. Game Stats
- **Easy tap targets** and clear status for each player

---

## 🕹️ How to Play
1. **Set the number range** (e.g., 1–100)
2. **Register players**: Each enters a name and secret number (kept private)
3. **Start the game**
4. **On your turn**: Tap a number to eliminate it (not your own!)
5. **If your secret number is eliminated**: You're out! Popup shows who was eliminated
6. **Game continues**: Eliminated players are auto-skipped
7. **Last player wins!**

---

## 💾 Data Persistence
- **localStorage** is used to save only the current game
- **If you refresh**: Progress, grid, and players are restored
- **After a win**: Data is cleared for a fresh start

---

## 🛠️ Tech Stack
- React 18 (with Hooks & Context)
- Tailwind CSS
- localStorage for persistence

---

## 📝 Customization & Tips
- Change the number range for quick or long games
- Play with any number of players
- Works great on tablets and phones
- Use the "Clear Data" button on the home page to reset

---

## 🏆 Enjoy!
- Perfect for family, friends, classrooms, or parties
- No accounts, no ads, just fun!

---

**Made with ❤️ using React & Tailwind CSS** # secret-number-survivor2
