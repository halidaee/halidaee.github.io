---
title: "Enhancing Efficiency and Robustness for Switchback Experiments"
subtitle: "HDSI Causal Seminar - Discussion"
author: "Hossein Alidaee"
date: today
---




---

## This Paper
::: {.fragment}
1. Take time series nature of switchback experiments seriously. 
:::
::: {.fragment}
2. Stratified randomization, but for time. 
:::
::: {.fragment}
3. Use historical time series data to determine seasonality cycle.
:::
::: {.fragment}
4. Single parameter $\rho$ captures trade-off between seasonality and serial autocorrelation. 
:::
::: {.fragment}
5. Allows researchers to maintain design-based approach.
:::

---


## Key Contributions
::: {.fragment}
- **Contribution 1:** Data-informed approach to switchback design. 
:::
::: {.fragment}

- **Contribution 2:** A new CLT to enable inference (and power calculations) in this setting.
:::
::: {.fragment}
- **Contribution 3:** A refined algorithm with temporal coupling to more evenly distribute assignments across days, akin to matched-pair experiments (e.g. Bai, 2019)
:::


## Related Minor Comments
::: {.fragment}
1. Lots of seasonality is outside scope of data (i.e. Chicago Marathon). How to account for this in design? Unclear impact on $\rho$.
:::
::: {.fragment}
2. Why not take the time series data more seriously and incorporate it into the estimator? 
:::


## Major Question

Seasonality potentially driven by confounders. 

::: {.fragment}
Is the average global treatment effect 

$$\tau(\mathbf{Y}) = \frac{1}{T} \sum_{t = 1}^T \left[Y_t(\mathbb{1}) - Y_t(\mathbb{0})\right]$$
necessarily the one of interest?
:::

::: {.fragment}
How does optimal design change if we have time series on confounders and care about CATE? Weighting factors?

How does CATE impact observation dropping under carryover effects? Dropping in certain cells might be much costlier!
:::

## Thanks!

Great paper!
