# Coffee Personality Quiz - Requirements

## Personality → Coffee Pairings

| Personality | Coffee | Tagline |
|---|---|---|
| Bold Adventurer | Double Espresso | "You live for intensity" |
| Social Butterfly | Cappuccino | "Coffee is better with company" |
| Health Nut | Oat Milk Americano | "Wellness in every sip" |
| Artisan Snob | Pour-Over, Single Origin | "You know what you like" |
| Practical Pragmatist | Large Drip, Whatever's Fresh | "Just make it work" |

---

## Result Display Style

**Option B: Show all percentages**

At the end of the quiz, show the user a full breakdown:
- e.g. "You're 50% Bold Adventurer, 30% Social Butterfly, 20% Health Nut..."
- Display all 5 personality results with their percentage scores
- Show the coffee recommendation for each personality
- Highlight the top result

---

## Visual Style

**Style 4: Warm & Cozy**
- Background: soft gradient using earth tones (#f5ebe0, #e8d5b7)
- Card: off-white/cream with warm border
- Fonts: Lora (serif) for headings, Source Sans 3 for body text
- Accent color: warm brown/amber (#c8853a, #d4a96a)
- Answer options: light cream cards with warm border, slide-right hover effect
- Progress bar: thin, amber fill
- Overall feel: inviting, warm, coffee-shop aesthetic

---

## Images

Images downloaded to `public/` folder:
- `espresso.jpg` → Bold Adventurer (Double Espresso)
- `cappuccino.jpg` → Social Butterfly (Cappuccino)
- `oat-americano.jpg` → Health Nut (Oat Milk Americano)
- `pour-over.jpg` → Artisan Snob (Pour-Over)
- `drip-coffee.jpg` → Practical Pragmatist (Large Drip)

---

## Icons

**Yes - include icons next to each answer option.**
Use emoji icons as shown in the questions below.

---

## Quiz Questions & Answer Mappings

### Q1: Your ideal Saturday morning looks like...
- 🏋️ An early workout or intense run → **Bold Adventurer**
- 🤝 Brunch plans with a big group of friends → **Social Butterfly**
- 🥗 Meal prep, a yoga class, and a walk outside → **Health Nut**
- ☕ A slow pour-over and a browse through the farmers market → **Artisan Snob**
- 📋 Knocking out your to-do list so the rest of the day is free → **Practical Pragmatist**

### Q2: How do you pick a restaurant when going out?
- 🌶️ Somewhere new and adventurous - the spicier the better → **Bold Adventurer**
- 👥 Wherever works for the whole group → **Social Butterfly**
- 🥦 Somewhere with solid healthy options → **Health Nut**
- ⭐ That hidden gem with a 4.9 rating and a 3-month wait → **Artisan Snob**
- 🗺️ Yelp top 10, close by, done → **Practical Pragmatist**

### Q3: When you travel, you tend to...
- 🪂 Pack your days with activities and push your limits → **Bold Adventurer**
- 🎉 Travel with a crew and stay somewhere social → **Social Butterfly**
- 🚴 Research the best trails, markets, and local spots → **Health Nut**
- 🏛️ Go deep on one place - culture, history, craft → **Artisan Snob**
- ✈️ Book the direct flight and a well-reviewed hotel, sorted → **Practical Pragmatist**

### Q4: Your ideal work setup is...
- 🎧 Headphones in, high stakes deadline, full focus → **Bold Adventurer**
- 💬 Open office or cafe - energy from people around you → **Social Butterfly**
- 🌿 Natural light, a standing desk, water bottle nearby → **Health Nut**
- 🖥️ A perfectly arranged desk with exactly the right tools → **Artisan Snob**
- 📬 Clear inbox, clean desk, getting things done → **Practical Pragmatist**

### Q5: On a Friday night you're most likely...
- 🥊 At a late spin class or trying a new sport → **Bold Adventurer**
- 🍻 Out with friends, staying out later than planned → **Social Butterfly**
- 🛁 Early dinner, bath, bed by 10 - recovery matters → **Health Nut**
- 🎵 At a small gig, gallery opening, or craft cocktail bar → **Artisan Snob**
- 📺 Catching up on something good, decompressing → **Practical Pragmatist**

### Q6: Your relationship with your phone is...
- 📈 It's a tool - fitness tracking, travel booking, done → **Bold Adventurer**
- 💬 Constantly texting - you're the one who organizes everything → **Social Butterfly**
- 🌱 Screen time limits on, wellness apps, mindful → **Health Nut**
- 📷 Curated feed, niche follows, quality over quantity → **Artisan Snob**
- ✅ Notifications off, apps organized, functional → **Practical Pragmatist**

---

## Scoring Logic

- Each answer awards 1 point to the mapped personality
- After 6 questions, tally all points
- Display results as percentages (points / 6 * 100)
- Show all 5 personalities with their scores, sorted highest to lowest
- Highlight the top result as the primary recommendation
- Show the coffee image and tagline for each personality in the results
