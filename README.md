# <picture><source media="(prefers-color-scheme: dark)" srcset="docs/covid.svg"><img width="40" height="40" alt="" align="absmiddle" src="docs/covid-on-light.svg"></picture> COVID-19 Data Analysis

Trace a fictional weekly series from input review to a retrospective forecast check. This exercise uses synthetic counts and provides no public health guidance.

[![Trend study running in a browser](docs/preview.jpg)](docs/preview.jpg)

## Run the demo

Download and extract the project. Open [index.html](index.html) in a modern browser. The default demo works offline without a build or sign-in. **Reset demo** restores the fictional data and clears edits in this tab.

1. Filter the series by region. Across all regions, weekly reports peak at 112 in week 6 and fall from 96 to 84 in the final week.
2. Compare the raw extract against the checked dataset. Region A has a duplicated week 6 and a missing value in week 7.
3. In **Forecast**, switch between the fixed portfolio example, a last-observation baseline and an estimated linear trend.

## How it works

The regional observations form a 3 × 8 panel. The review step flags repeated keys and missing values separately. Corrections come from a supplied reference file. The two calculated models use only weeks 1–6 and are evaluated on weeks 7–8. Mean absolute error is 22 for the last-value baseline and 33 for the rounded linear trend. The original gallery’s illustrative pair of predictions produces an error of 8.

Use [raw.csv](analysis/raw.csv), [checked.csv](analysis/checked.csv) and [the verification script](analysis/review.py) to repeat the analysis.

```sh
python -m pip install -r analysis/requirements.txt
python analysis/review.py
```

The reference series is supplied for this exercise. Duplicate records in a new dataset would need source verification.

## Source and tests

[engine.js](engine.js) contains the domain logic and fixtures. [app.js](app.js) handles the workflow. [view.js](view.js) contains the interface helpers, and [styles.css](styles.css) controls the responsive layout.

Run `node --test` from this directory using Node.js 18 or newer. The [tests](test/workflow.test.cjs) use the built-in runner and need no package install.

## Portfolio gallery

The preview above is captured from this implementation. The three original design examples below are described in the [full portfolio project overview](docs/project-overview.md).

| Weekly trend | Quality review | Forecast check |
| --- | --- | --- |
| [![Weekly trend](docs/covid.jpg)](docs/covid.jpg) | [![Quality review](docs/covid-quality-review.jpg)](docs/covid-quality-review.jpg) | [![Forecast check](docs/covid-forecast-check.jpg)](docs/covid-forecast-check.jpg) |
