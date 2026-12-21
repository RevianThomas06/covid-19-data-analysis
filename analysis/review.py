"""Verify the supplied corrections and score two models against an untouched holdout."""
from pathlib import Path

import numpy as np
import pandas as pd

root = Path(__file__).parent
raw = pd.read_csv(root / 'raw.csv')
reference = pd.read_csv(root / 'checked.csv')
key = ['week', 'region']
print('Missing values', raw['count'].isna().sum(), 'Extra records', raw.duplicated(key).sum())
assert not reference.duplicated(key).any()
assert reference['count'].notna().all() and (reference['count'] >= 0).all()
assert len(reference) == 24
merged = raw.merge(reference, on=key, how='left', validate='many_to_one', suffixes=('', '_verified'))
assert merged.count_verified.notna().all()
assert ((merged['count'] == merged.count_verified) | merged['count'].isna()).all()
weekly = reference.groupby('week')['count'].sum().sort_index().to_numpy()
train, test = weekly[:6], weekly[6:]
fit = np.polyfit(np.arange(6), train, 1)
for model, pred in [('Last observed', np.repeat(train[-1], 2)),
                    ('Linear trend', np.rint(np.polyval(fit, [6, 7])))]:
    print(model, 'Predictions', pred.tolist(), 'MAE', np.abs(pred - test).mean())
assert np.isclose((weekly[-1] / weekly[-2] - 1) * 100, -12.5)
