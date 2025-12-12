import os
from exif import Image
from datetime import datetime

# This is a Python script for renaming the images within the directory to the dates in which they were taken in for easy sorting

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
FOLDERS = [os.path.join(BASE_DIR, f) for f in os.listdir(BASE_DIR) if os.path.isdir(os.path.join(BASE_DIR, f))]


for f in FOLDERS:
    images = os.listdir(f)
    for i in images:
        if "cover" in i:
            continue
        
        path = os.path.join(f, i)
        with open(path, 'rb') as file:
            try:
                im = Image(file)
                date = im.datetime_original
            except Exception:
                continue    

        signature = path[-5:] if path[-5] == '.' else path[-4:]  
        strp = datetime.strptime(date, '%Y:%m:%d %H:%M:%S')
        time_string = datetime.strftime(strp, "%Y-%m-%d_%H-%M-%S")
        
        print(time_string)
        print(signature)
        print(i, date)
        
        try:
            os.rename(path, os.path.join(f, f'{time_string}{signature}'))
            print(f'Renamed "{i}" to "{time_string}{signature}"')
        except OSError as e:
            print(f"Error naming file {e}")    
        
        print("\n")