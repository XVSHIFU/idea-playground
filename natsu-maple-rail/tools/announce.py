import pyopenjtalk as jt
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,resample_poly
from pathlib import Path
line='まもなく、あおかえでぐち、あおかえでぐちです。お出口は、左側です。'
x,sr=jt.tts(line,speed=.939,half_tone=-1.75)
x=sosfilt(butter(3,[280,5100],fs=sr,btype='bandpass',output='sos'),x)
x+=.065*np.roll(x,int(sr*.075))+.107*np.roll(x,int(sr*.034))
x=resample_poly(x,24000,sr)
wavfile.write('public/mori/arrival.wav',24000,np.int16(x*24500/np.max(abs(x))))
print(len(x)/24000)
