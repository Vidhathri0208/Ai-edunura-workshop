import os
import re

def process_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()

    # Logo colors in Navbar
    if 'Navbar.tsx' in filepath:
        content = content.replace('text-[#FF6B00]', 'text-[#FF6B00]') # Orange dot
        content = content.replace('className="text-xl md:text-2xl font-bold tracking-tighter flex items-center group"', 'className="text-xl md:text-2xl font-bold tracking-tighter flex items-center group text-slate-900"')
        
    # Orange and Navy theme replacements
    content = content.replace('#00FFDD', '#FF6B00') # All remaining cyan to orange
    content = content.replace('bg-white text-slate-900 py-4', 'bg-slate-900 text-white py-4') # Fix hero button
    content = content.replace('bg-white text-black py-4', 'bg-slate-900 text-white py-4')
    
    # Text colors
    content = content.replace('text-white', 'text-slate-900')
    content = content.replace('text-black', 'text-white')
    
    # Restore specific button text colors
    content = content.replace('text-slate-900 py-4', 'text-white py-4')
    content = content.replace('bg-[#FF6B00] text-slate-900', 'bg-[#FF6B00] text-white')
    content = content.replace('selection:text-slate-900', 'selection:text-white')
    
    # Fix backgrounds that might be wrong
    content = content.replace('bg-[#0A0A0A]', 'bg-white')
    content = content.replace('bg-[#0C0C0C]/50', 'bg-slate-50')
    content = content.replace('bg-[#0D0D0D]', 'bg-slate-50')
    content = content.replace('bg-[#050505]', 'bg-slate-50')
    content = content.replace('bg-[#111]', 'bg-slate-100')
    content = content.replace('bg-[#111111]', 'bg-slate-100')
    content = content.replace('bg-[#121212]', 'bg-slate-50')
    content = content.replace('bg-[#181818]', 'bg-slate-100')
    content = content.replace('bg-[#1A1A1A]', 'bg-slate-100')

    with open(filepath, 'w') as f:
        f.write(content)

for root, dirs, files in os.walk('src'):
    for file in files:
        if file.endswith(('.tsx', '.ts')):
            process_file(os.path.join(root, file))

