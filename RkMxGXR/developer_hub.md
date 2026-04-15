# Music Genre Classification Implementation

Building a production-grade genre classifier requires a robust machine learning pipeline. Below is the technical breakdown of the SonicSense engine.

## 1. Feature Extraction (MFCC)
We transform audio waveforms into Mel-Frequency Cepstral Coefficients (MFCCs), which capture the timbre of the sound in a format suitable for spatial neural networks.

import librosa
import numpy as np

def prepare_feature(file_path):
    # Load audio (downsampled to 22050Hz)
    signal, sr = librosa.load(file_path, sr=22050)
    
    # Extract 13 MFCCs from the first 3 seconds
    samples_3s = sr * 3
    mfcc = librosa.feature.mfcc(y=signal[:samples_3s], 
                                sr=sr, 
                                n_mfcc=13, 
                                n_fft=2048, 
                                hop_length=512)
    
    # Reshape for CNN input (batch, time, freq, channel)
    mfcc = mfcc.T
    return mfcc[np.newaxis, ..., np.newaxis]
