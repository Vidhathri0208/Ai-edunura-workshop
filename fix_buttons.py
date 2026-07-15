import os

def process_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()

    # Fix buttons that might have been messed up (like bg-white text-white)
    content = content.replace('bg-white text-white border border-white', 'bg-slate-900 text-white border border-slate-900')
    content = content.replace('bg-white text-white', 'bg-slate-900 text-white')
    
    with open(filepath, 'w') as f:
        f.write(content)

for root, dirs, files in os.walk('src'):
    for file in files:
        if file.endswith(('.tsx', '.ts')):
            process_file(os.path.join(root, file))

