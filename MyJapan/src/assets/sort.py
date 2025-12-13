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
            path = os.path.join(f, i)
            with open(path, 'rb') as file:
                try:
                    im = Image(file)
                    date = im.datetime_original
                except Exception:
                    continue    

            file_extension = path[-5:] if path[-5] == '.' else path[-4:]  
            strp = datetime.strptime(date, STRP)
            time_string = datetime.strftime(strp, TIME_STRING)
            city = os.path.normpath(f).split(os.sep)[-1]
            is_cover = "cover" in i.lower()

            parts = [time_string, city]
            if is_cover:
                parts.append("cover")
            
            print(parts)
            print(i, date)

            new_name = "__".join(parts) + file_extension
            
            try:
                os.rename(path, os.path.join(f, new_name))
                print(f'Renamed "{i}" to "{os.path.join(f, new_name)}"')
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
                time = datetime.strptime(name.split("__")[0], TIME_STRING)
            except ValueError:
                continue

            data[city][filename] = {
                "date": time.strftime("%a, %d %b %Y %H:%M:%S"), 
                "story": ""
            }

    with open(JSON_PATH, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=4, ensure_ascii=False)
  