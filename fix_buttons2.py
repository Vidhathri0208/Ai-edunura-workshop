import os

hero = "src/components/Hero.tsx"
with open(hero, 'r') as f:
    c = f.read()
    
# Fix CTA box inner button
c = c.replace('className="w-full bg-slate-900 text-white py-4 rounded-full text-xs uppercase font-extrabold tracking-[0.2em] hover:bg-[#FF6B00] hover:text-white', 'className="w-full bg-white text-slate-900 py-4 rounded-full text-xs uppercase font-extrabold tracking-[0.2em] hover:bg-[#FF6B00] hover:text-white')

with open(hero, 'w') as f:
    f.write(c)

nav = "src/components/Navbar.tsx"
with open(nav, 'r') as f:
    c = f.read()

# Fix Navbar button
c = c.replace('className="px-5 py-2 md:px-6 md:py-2.5 bg-slate-900 text-white border border-slate-900 rounded-full', 'className="px-5 py-2 md:px-6 md:py-2.5 bg-[#FF6B00] text-white border border-[#FF6B00] rounded-full')

with open(nav, 'w') as f:
    f.write(c)

