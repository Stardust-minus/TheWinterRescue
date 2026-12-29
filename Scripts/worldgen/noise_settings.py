import json
import os
from pathlib import Path


# TWR Native source tree, checked out next to this repository unless TWR_NATIVE says otherwise
pack_dir = Path(__file__).resolve().parents[2]
native_dir = Path(os.environ.get("TWR_NATIVE", pack_dir.parent / "TWRNative"))
path = native_dir / "src/main/pack/data/minecraft/worldgen/noise_settings/overworld.json"

with open(path) as f:
    noise_settings = json.load(f)

# transform to indent 2 and save back
with open(path, "w") as f:
    json.dump(noise_settings, f, indent=2)