import os, json
from exif import Image
from datetime import datetime

# This is a Python script for renaming the images within the directory to the dates in which they were taken in for easy sorting

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
FOLDERS = [os.path.join(BASE_DIR, f) for f in os.listdir(BASE_DIR) if os.path.isdir(os.path.join(BASE_DIR, f))]

STRP = '%Y:%m:%d %H:%M:%S'
TIME_STRING = "%Y-%m-%d_%H-%M-%S"

JSON_PATH = os.path.join(BASE_DIR, "..", "data", "photoStories.json")


def sort_by_date():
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
            strp = datetime.strptime(date, STRP)
            time_string = datetime.strftime(strp, TIME_STRING)
            
            print(time_string)
            print(signature)
            print(i, date)
            
            try:
                os.rename(path, os.path.join(f, f'{time_string}{signature}'))
                print(f'Renamed "{i}" to "{time_string}{signature}"')
            except OSError as e:
                print(f"Error naming file {e}")    
            
            print("\n")

def create_json_elaboration():
    data = {}

    for folder in FOLDERS:
        city = os.path.basename(folder)
        data[city] = {}

        for filename in os.listdir(folder):
            name, ext = os.path.splitext(filename)

            if ext.lower() not in {".jpg", ".jpeg", ".png", ".webp"}:
                continue

            try:
                time = datetime.strptime(name, TIME_STRING)
            except ValueError:
                continue

            data[city][filename] = {
                "date": time.strftime("%a, %d %b %Y %H:%M:%S"), 
                "story": ""
            }

    with open(JSON_PATH, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=4, ensure_ascii=False)