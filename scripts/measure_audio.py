#!/usr/bin/env python3
"""
Measure an audio file the owner attached: tempo, how far the hits sit from a sixteenth-note grid,
where the low end drops out bar by bar, the spectrum and the loudness.

    pip install librosa            # once; needs ffmpeg on the path as well
    python3 -I scripts/measure_audio.py /path/to/file.mp3

This is measurement, not listening. It cannot tell a good beat from a bad one, cannot hear words,
and its "off the grid" figure cannot tell swing or triplets from loose playing. It is for one thing:
putting numbers beside what the owner says they hear (research/12-owner-takes.md).

Only for a file the owner attached or a song they set Public. It never fetches anything, and the
audio never goes into the repo.
"""
import subprocess
import sys
import tempfile

import numpy as np


def band_energy_db(y, sr, lo, hi, starts, length):
    import scipy.signal as ss
    b, a = ss.butter(4, [lo / (sr / 2), min(hi / (sr / 2), 0.99)], 'band')
    yb = ss.filtfilt(b, a, y)
    out = []
    for s in starts:
        seg = yb[int(s * sr):int((s + length) * sr)]
        out.append(20 * np.log10(np.sqrt(np.mean(seg ** 2)) + 1e-9) if len(seg) else float('nan'))
    return out


def main(path):
    import librosa
    import scipy.signal as ss

    with tempfile.TemporaryDirectory() as tmp:
        wav = f'{tmp}/mono.wav'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', path, '-ac', '1', '-ar', '22050', wav], check=True)
        y, sr = librosa.load(wav, sr=22050, mono=True)
    dur = len(y) / sr
    hop = 256
    print(f'length {dur:.1f} s')

    # Tempo: the period whose sixteenth-note comb best fits the percussive onset envelope.
    yh, yp = librosa.effects.hpss(y)
    oenv = librosa.onset.onset_strength(y=yp, sr=sr, hop_length=hop)
    rough = float(np.atleast_1d(librosa.feature.tempo(onset_envelope=oenv, sr=sr, hop_length=hop, start_bpm=92))[0])
    while rough > 125:
        rough /= 2  # the owner's tempos are 85 to 95 or their double: read a double as half-time
    t_env = np.arange(len(oenv)) * hop / sr
    best = (0, rough, 0)
    for bpm in np.arange(rough - 6, rough + 6, 0.02):
        step = 60.0 / bpm / 4
        z = np.sum(oenv * np.exp(2j * np.pi * (t_env % step) / step))
        if abs(z) > best[0]:
            best = (abs(z), bpm, np.angle(z))
    _, bpm, angle = best
    step = 60.0 / bpm / 4
    offset = angle / (2 * np.pi) * step
    bar = step * 16
    print(f'tempo about {bpm:.1f} BPM (first guess {rough:.1f}); one bar is {bar:.2f} s')

    def grid_report(name, onsets):
        dev = ((onsets - offset + step / 2) % step) - step / 2
        a = np.abs(dev)
        print(f'{name}: {len(onsets)} hits; median {1000 * np.median(a):.0f} ms from the nearest sixteenth; '
              f'within 15 ms {100 * np.mean(a < 0.015):.0f}%, 15 to 40 ms {100 * np.mean((a >= 0.015) & (a < 0.040)):.0f}%, '
              f'beyond 40 ms {100 * np.mean(a >= 0.040):.0f}%')

    grid_report('all percussive hits (a voice\'s consonants count too)',
                librosa.onset.onset_detect(onset_envelope=oenv, sr=sr, hop_length=hop, units='time'))
    b, a = ss.butter(4, 120 / (sr / 2), 'low')
    low = ss.filtfilt(b, a, y)
    grid_report('low-end hits under 120 Hz (kick and 808)',
                librosa.onset.onset_detect(onset_envelope=librosa.onset.onset_strength(y=low, sr=sr, hop_length=hop),
                                           sr=sr, hop_length=hop, units='time'))

    # Bar by bar: where the low end leaves, where the top thins, whether the voice band holds.
    starts = [offset + i * bar for i in range(int((dur - offset) / bar)) if offset + i * bar >= 0]
    print(f'{len(starts)} bars. Level per bar in dB (bar 1 first; the downbeat is a guess, so read the cycle, not the bar number):')
    for name, lo, hi in [('low 30-120 Hz', 30, 120), ('voice band 300-3000 Hz', 300, 3000), ('top 5-10 kHz', 5000, 10000)]:
        levels = band_energy_db(y, sr, lo, hi, starts, bar)
        print(f'  {name:<24}' + ' '.join(f'{v:.0f}' for v in levels))
        med = np.nanmedian(levels)
        gone = [i + 1 for i, v in enumerate(levels) if v < med - 8]
        print(f'  {"":<24}bars more than 8 dB under the median: {gone if gone else "none"}')

    # Spectrum and key.
    spec = np.abs(librosa.stft(y, n_fft=4096, hop_length=1024)) ** 2
    freqs = librosa.fft_frequencies(sr=sr, n_fft=4096)
    total = spec.sum()
    print('energy by band: ' + ', '.join(f'{name} {100 * spec[(freqs >= lo) & (freqs < hi)].sum() / total:.0f}%' for name, lo, hi in
                                         [('under 60 Hz', 20, 60), ('60-150', 60, 150), ('150-400', 150, 400), ('400-2k', 400, 2000), ('2k-6k', 2000, 6000), ('over 6k', 6000, 11025)]))
    chroma = librosa.feature.chroma_cqt(y=yh, sr=sr).mean(axis=1)
    major = np.array([6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88])
    minor = np.array([6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17])
    names = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
    keys = sorted([(np.corrcoef(np.roll(p, i), chroma)[0, 1], f'{names[i]} {m}') for i in range(12) for p, m in ((major, 'major'), (minor, 'minor'))], reverse=True)
    print('key, a weak guess: ' + ', '.join(f'{k} ({c:.2f})' for c, k in keys[:3]))

    loud = subprocess.run(['ffmpeg', '-nostats', '-i', path, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    summary = loud[loud.rfind('Summary'):]
    for line in summary.splitlines():
        if line.strip().startswith(('I:', 'LRA:')):
            print('loudness ' + ' '.join(line.split()))


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
