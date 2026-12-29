# COVID-19 Data Analysis

[Open the runnable demo guide](../README.md)

> This project overview describes the original portfolio work. The accompanying code is a new implementation with fictional data. The images below are the original illustrative designs.

**Distinguish a reported trend from a gap in the data**

I profiled and cleaned historical records with Pandas and NumPy, explored regression and time-series forecasts, and presented the trends in Tableau as part of my Wipro internship.

Python · Pandas · NumPy · Regression · Time series · Tableau

## How did reported patterns change over time?

Exploring historical COVID-19 trends in Tableau.

## Project tour

Illustrative screens with sample data.

### Weekly trend

This synthetic series peaks in week six. The change from 96 reports in week seven to 84 in week eight is a decrease of 12.5%.

[![Weekly trend](covid.jpg)](covid.jpg)

### Quality review

A small input example contains a repeated observation and a missing regional count. Both deserve investigation before aggregation.

[![Quality review](covid-quality-review.jpg)](covid-quality-review.jpg)

### Forecast check

The dashed line represents two illustrative predictions. The later observations make it possible to calculate the direction and size of each error.

[![Forecast check](covid-forecast-check.jpg)](covid-forecast-check.jpg)

## Historical analysis at Wipro

During my internship, I prepared historical COVID-19 data for analysis and explored regression and time-series forecasting. The first challenge was making sure that dates, geographic groups and reported counts meant the same thing across the comparisons shown in the dashboard.

## Preparing the series

I used Pandas and NumPy to inspect and clean the records. A repeated region and date can represent an accidental duplicate or a later revision. A missing observation can reflect a reporting gap. Those cases require separate treatment because deleting a revision or filling a blank with zero can distort the trend.

## Visualizing change

I built Tableau views to compare periods and examine the underlying series. The illustrative overview shows a weekly total alongside the previous week and a regional breakdown. A reader can check whether a movement in the aggregate is widespread or concentrated in a single region.

## Checking forecasts

A retrospective check uses only earlier observations to make a prediction and compares it with later values. In the example, the two forecasts overshoot by six and ten, for a mean absolute error of eight. These numbers explain the calculation. They are fictional and provide no current public health estimate.
