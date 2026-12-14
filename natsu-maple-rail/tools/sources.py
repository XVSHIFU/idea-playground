"""Fetch optional CC0 source data for tools/botany.py. Runtime has no network dependencies."""
from pathlib import Path
import hashlib,sys
from urllib.request import Request,urlopen
root=Path(sys.argv[1])
root.mkdir(parents=True,exist_ok=True)
entries={
 'maple':'8e4ccceb33759c',
 'chinese_cedar_bark_diff':'53e388eda1394b',
 'chinese_cedar_bark_nor_gl':'38cac49c9d03b6',
 'trident_maple_bark_diff':'d696c36e6a949c',
 'trident_maple_bark_nor_gl':'043251cdf134af',
 'velour_velvet_diff':'e6e92d808b3456',
 'velour_velvet_nor_gl':'046c92c48c1cb3',
 'velour_velvet_rough':'82b6f22e9a225a',
 'forrest_ground_01':'3dd6875cb3908e',
 'mossy_rock':'4dbf37f1b0465c',
 'bicolour_gravel_diff':'95301f134ad5dc',
}
for key,prefix in entries.items():
    if key=='maple':
        url='https://upload.wikimedia.org/wikipedia/commons/6/6f/Japanese_Maple_Leaf.jpg'
    else:
        name=key
        kind='diff'
        for part in ['diff','nor_gl','rough']:
            if name.endswith('_'+part):
                name=name[:-len(part)-1]
                kind=part
                break
        url=f'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/{name}/{name}_{kind}_1k.jpg'
    dest=root/(key+'.jpg')
    if dest.exists():
        data=dest.read_bytes()
    else:
        with urlopen(Request(url,headers={'User-Agent':'NatsuRail-Materials/2.0 (CC0 texture build)'}),timeout=90) as response:
            data=response.read()
    if not hashlib.sha256(data).hexdigest().startswith(prefix):
        raise RuntimeError(f'Unexpected revision of {key}. Check source and registration before rebaking.')
    if not dest.exists():
        dest.write_bytes(data)
    print(key,'OK')
