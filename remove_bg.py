from PIL import Image
import os

folders = [
    '/Users/renad/Desktop/madad-culture-journey-main/src/assets/stamps',
    '/Users/renad/Desktop/madad-culture-journey-main/src/assets/products',
    '/Users/renad/Desktop/madad-culture-journey-main/src/assets/decor',
]

for folder in folders:
    for f in os.listdir(folder):
        if f.endswith('.png'):
            img = Image.open(f'{folder}/{f}').convert('RGBA')
            data = img.getdata()
            new_data = []
            for item in data:
                if item[0] > 200 and item[1] > 200 and item[2] > 200:
                    new_data.append((255, 255, 255, 0))
                else:
                    new_data.append(item)
            img.putdata(new_data)
            img.save(f'{folder}/{f}', 'PNG')
            print(f'✅ Done: {f}')

print('🎉 All images processed!')