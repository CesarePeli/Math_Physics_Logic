---
layout: default
area: mathematics
topic: calculus
level: university
content_type: solved-exercises
background_image: "/images/limiti.png"
permalink: /mathematics/calculus/function-analysis/
title: "Function Analysis: Domain, Asymptotes and Original Exercises"
description: "Eight original function studies with extrema, asymptotes, convexity and the exercise book\u2019s original diagrams."
date: 2026-10-10
last_modified_at: 2026-10-10
---

<div class="content-box">

# Function Analysis: Domain, Asymptotes and Original Exercises

*Exercise editors and source: Prof. Antonino De Martino and Dr. Luana Manfredini.*

</div>

<div class="content-box">

## Complete Function-Analysis Recall

Follow six stages: determine the domain; check symmetry and periodicity; study the sign; find asymptotes; study the first derivative; study the second derivative when possible.

An even function has symmetry about the vertical axis; an odd function has symmetry about the origin:

$$
f(-x)=f(x)\quad\text{(even)}
$$

$$
f(-x)=-f(x)\quad\text{(odd)}.
$$

Can there be symmetry about the x-axis?

Periodicity means that the domain is invariant under translation by a positive number T and f(x+T)=f(x) for every x in the domain. Even and odd symmetry require the domain to be invariant under x ↦ −x.

A vertical asymptote x=x₀ occurs on a side where the corresponding limit is infinite:

$$
\lim_{x\to x_0^-}f(x)=\pm\infty\quad\text{(left)}
$$

$$
\lim_{x\to x_0^+}f(x)=\pm\infty\quad\text{(right)}.
$$

It is bilateral when both limits are infinite, with signs that may differ. 

Horizontal asymptotes y=k, with real k, are determined separately on each side:

$$
\lim_{x\to-\infty}f(x)=k\quad\text{(left)}
$$

$$
\lim_{x\to+\infty}f(x)=k\quad\text{(right)}.
$$

The same line is bilateral if both limits equal the same k. Oblique asymptotes y=mx+q require finite m≠0 and finite q:

$$
m_+=\lim_{x\to+\infty}\frac{f(x)}x,\quad q_+=\lim_{x\to+\infty}[f(x)-m_+x],
$$

$$
m_-=\lim_{x\to-\infty}\frac{f(x)}x,\quad q_-=\lim_{x\to-\infty}[f(x)-m_-x].
$$

An oblique line is bilateral when it is both the left and right asymptote.

Fermat's theorem states that an interior local extremum at which f is differentiable satisfies f′(x₀)=0. This necessary condition is not sufficient. 

An absolute maximum or minimum satisfies the respective inequality for every domain point; a relative maximum or minimum satisfies it in a neighborhood of x₀ within the domain:

$$
f(x)\le f(x_0)\quad\text{(maximum)}
$$

$$
f(x)\ge f(x_0)\quad\text{(minimum)}.
$$

Suppose f is continuous on [a,b] and continuously differentiable on (a,b). The sign of the derivative determines monotonicity.

- If f′ ≥ 0, f is nondecreasing.
- If f′ > 0, f is strictly increasing.
- If f′ ≤ 0, f is nonincreasing.
- If f′ < 0, f is strictly decreasing.

In practice: calculate f′; find its zeros; solve f′>0 and determine the other signs; read the monotonicity intervals. Increasing then decreasing gives a local maximum; decreasing then increasing gives a local minimum. Also examine domain endpoints and points where the derivative fails to exist when seeking extrema.

For a twice differentiable function on (a,b), the convexity criteria are

$$
f\text{ convex}\iff f''(x)\ge0\ \forall x\in(a,b)
$$

$$
f\text{ concave}\iff f''(x)\le0\ \forall x\in(a,b).
$$

</div>

<div class="content-box">

### Exercise 1

<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 5361. -->

Analyze and sketch the following function:

$$
f(x)= \frac{\log^{2} x}{x}.
$$

**Solution.**

The domain is (0,∞), so the function is neither even nor odd. It is nonnegative and vanishes only at x=1; there is no vertical-axis intercept.

Its endpoint limits are

$$
\lim_{x\to0^+}\frac{\log^2x}{x}=+\infty
$$

$$
\lim_{x\to+\infty}\frac{\log^2x}{x}=0.
$$

Thus x=0 is a right vertical asymptote and y=0 a right horizontal asymptote.

Differentiate:

$$
f'(x)=\frac{\log x(2-\log x)}{x^2}.
$$

The derivative is negative on (0,1), positive on (1,e²), and negative on (e²,∞). The point (1,0) is the absolute minimum; (e²,4/e²) is a relative maximum.

The second derivative is optional. Its calculation gives

$$
f''(x)=\frac{2\log^2x-6\log x+2}{x^3}
$$

$$
x_\pm=\exp\!\left(\frac{3\pm\sqrt5}{2}\right).
$$

The function is convex outside [x₋,x₊] and concave between these two inflection abscissae.

Original diagram:

<a href="{{ '/images/exercise-book/log-squared-over-x.png' | relative_url }}" aria-label="Open graph at full size">
<img class="exercise-book-graph" src="{{ "/images/exercise-book/log-squared-over-x.png" | relative_url }}" alt="Graph of log squared x divided by x" style="display:block;width:100%;max-width:100%;height:auto;box-sizing:border-box;background-color:#fff;padding:1rem;border-radius:8px;" />
</a>

<a href="{{ '/images/exercise-book/log-squared-over-x.png' | relative_url }}">View graph at full size</a>

**Final result**

$$
\min f=f(1)=0
$$

$$
\begin{gathered}f(e^2)=4/e^2\\\text{is a local maximum}\end{gathered}
$$

</div>

<div class="content-box">

### Exercise 2

<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 5554. -->

Analyze and sketch the following function:

$$
f(x)= \arctan x- \frac{x}{2}
$$

**Solution.**

The domain is all real numbers and f is odd.

The origin is an intercept.

As x→−∞ the function tends to +∞, and as x→+∞ it tends to −∞. Its oblique asymptotes are

$$
y=-\frac{x}{2}-\frac{\pi}{2}\quad(x\to-\infty)
$$

$$
y=-\frac{x}{2}+\frac{\pi}{2}\quad(x\to+\infty).
$$

The derivatives are

$$
f'(x)=\frac{1-x^2}{2(1+x^2)}
$$

$$
f''(x)=-\frac{2x}{(1+x^2)^2}.
$$

The function decreases on (−∞,−1), increases on (−1,1), and decreases on (1,∞). Its local minimum is f(−1)=1/2−π/4; its local maximum is f(1)=π/4−1/2.

It is convex for x<0 and concave for x>0; (0,0) is an inflection point.

For completeness, besides zero there are two symmetric roots ±α, where α is the unique positive solution of arctan α=α/2 beyond 1. The signs follow from oddness and the monotonicity just established: positive on (−∞,−α) and (0,α), negative on (−α,0) and (α,∞).

Original diagram:

<a href="{{ '/images/exercise-book/arctan-minus-half-x.png' | relative_url }}" aria-label="Open graph at full size">
<img class="exercise-book-graph" src="{{ "/images/exercise-book/arctan-minus-half-x.png" | relative_url }}" alt="Graph of arctan x minus x divided by two" style="display:block;width:100%;max-width:100%;height:auto;box-sizing:border-box;background-color:#fff;padding:1rem;border-radius:8px;" />
</a>

<a href="{{ '/images/exercise-book/arctan-minus-half-x.png' | relative_url }}">View graph at full size</a>

**Final result**

$$
\begin{gathered}f(-1)=\frac12-\frac\pi4\\\text{(local minimum)}\end{gathered},\quad \begin{gathered}f(1)=\frac\pi4-\frac12\\\text{(local maximum)}\end{gathered}
$$

</div>

<div class="content-box">

### Exercise 3

<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 5633. -->

Analyze and sketch the following function:

$$
f(x)= \frac{5-x}{\sqrt{5+x^{2}}}
$$

**Solution.**

The domain is all real numbers. The function is neither even nor odd. Its intercepts are (0,√5) and (5,0); it is positive for x<5 and negative for x>5.

Dividing numerator and denominator by &#124;x&#124; gives

$$
\lim_{x\to-\infty}f(x)=1
$$

$$
\lim_{x\to+\infty}f(x)=-1.
$$

Thus the horizontal asymptotes are y=1 on the left and y=−1 on the right. There are no finite-domain singularities.

The first derivative is

$$
f'(x)=-\frac{5(x+1)}{(5+x^2)^{3/2}}.
$$

It is positive for x<−1 and negative for x>−1, so f(−1)=√6 is the absolute maximum.

The second derivative is

$$
f''(x)=\frac{5(2x^2+3x-5)}{(5+x^2)^{5/2}}=\frac{5(2x+5)(x-1)}{(5+x^2)^{5/2}}.
$$

The function is convex on (−∞,−5/2) and (1,∞), and concave on (−5/2,1).

The inflection points are (−5/2,√5) and (1,4/√6). The infimum is −1 and is not attained.

Original diagram:

<a href="{{ '/images/exercise-book/five-minus-x-over-root.png' | relative_url }}" aria-label="Open graph at full size">
<img class="exercise-book-graph" src="{{ "/images/exercise-book/five-minus-x-over-root.png" | relative_url }}" alt="Graph of five minus x divided by the square root of five plus x squared" style="display:block;width:100%;max-width:100%;height:auto;box-sizing:border-box;background-color:#fff;padding:1rem;border-radius:8px;" />
</a>

<a href="{{ '/images/exercise-book/five-minus-x-over-root.png' | relative_url }}">View graph at full size</a>

**Final result**

$$
\max f=\sqrt6\text{ at }x=-1
$$

$$
\inf f=-1\text{ (not attained)}
$$

</div>

<div class="content-box">

### Exercise 4

<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 5385. -->

Analyze and sketch the following function:

$$
f(x)= \log| \log(x^{2}-1)|.
$$

**Solution.**

For the nested logarithms, require x²−1>0 and log(x²−1)≠0. Thus &#124;x&#124;>1 and x≠±√2. The function is even, so the analysis may be restricted to x>1 and reflected.

Its zeros satisfy &#124;log(x²−1)&#124;=1:

$$
x=\pm\sqrt{1+e^{-1}}
$$

$$
x=\pm\sqrt{1+e}.
$$

There is no vertical-axis intercept. On x>1, the function is positive on (1,√(1+e⁻¹)) and (√(1+e),∞); negative between these zeros, with the excluded point √2 splitting that interval. Reflect the signs to x<−1.

The limits at 1 from the right and at −1 from the left are +∞; both limits at each of ±√2 are −∞. These four lines are vertical asymptotes.

At either infinity f tends to +∞, so there are no horizontal asymptotes; f/x tends to zero, so there is no nonzero-slope oblique asymptote.

Differentiate:

$$
f'(x)=\frac{2x}{(x^2-1)\log(x^2-1)}.
$$

For x>1 it is negative on (1,√2) and positive on (√2,∞); evenness reverses these signs on the reflected intervals.

The derivative never vanishes in the domain, so there are no extrema.

The second derivative is

$$
\begin{gathered}f''(x)=-\frac{2A(x)}{(x^2-1)^2\log^2(x^2-1)},\\A(x)=(x^2+1)\log(x^2-1)+2x^2.\end{gathered}
$$

Set t = x²−1. The numerator’s bracket is q(t) = (t+2) log t+2t+2. Its derivative is log t+3+2/t, which has its minimum at t = 2 and is positive there. Thus q is strictly increasing, from −∞ to +∞, and has one zero t₀ ≈ 0.32043. Let r = √(1+t₀) ≈ 1.14910.

The graph is convex for 1 < &#124;x&#124; < r and concave for &#124;x&#124; > r on each domain interval; ±√2 remain excluded. The two inflection abscissae are ±r.

Original diagram:

<a href="{{ '/images/exercise-book/log-absolute-log-x-squared-minus-one.png' | relative_url }}" aria-label="Open graph at full size">
<img class="exercise-book-graph" src="{{ "/images/exercise-book/log-absolute-log-x-squared-minus-one.png" | relative_url }}" alt="Graph of log of the absolute value of log of x squared minus one" style="display:block;width:100%;max-width:100%;height:auto;box-sizing:border-box;background-color:#fff;padding:1rem;border-radius:8px;" />
</a>

<a href="{{ '/images/exercise-book/log-absolute-log-x-squared-minus-one.png' | relative_url }}">View graph at full size</a>

**Final result**

$$
\begin{aligned}D={}&(-\infty,-\sqrt2)\cup(-\sqrt2,-1)\\&{}\cup(1,\sqrt2)\cup(\sqrt2,\infty).\end{aligned}
$$

</div>

<div class="content-box">

### Exercise 5

<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 5435. -->

Analyze and sketch the following function:

$$
f(x)=x e^{\frac{1}{1+x}}.
$$

**Solution.**

The domain is ℝ excluding −1; the function is neither even nor odd. Its only intercept is (0,0), and its sign is the sign of x.

At −1 the left limit is 0 and the right limit is −∞, so x=−1 is only a right vertical asymptote.

At the two infinities f tends respectively to −∞ and +∞. Since

$$
\lim_{x\to\pm\infty}\frac{f(x)}x=1
$$

$$
\lim_{x\to\pm\infty}(f(x)-x)=1
$$

the bilateral oblique asymptote is y=x+1.

The derivatives are

$$
f'(x)=e^{1/(x+1)}\frac{x^2+x+1}{(x+1)^2}>0
$$

$$
f''(x)=-e^{1/(x+1)}\frac{x+2}{(x+1)^4}.
$$

The numerator x²+x+1=(x+1/2)²+3/4 is positive. The function therefore increases on each domain interval and has no extrema.

It is convex on (−∞,−2), concave on (−2,−1) and (−1,∞); the inflection point is (−2,−2/e).

Original diagram:

<a href="{{ '/images/exercise-book/x-exp-one-over-x-plus-one.png' | relative_url }}" aria-label="Open graph at full size">
<img class="exercise-book-graph" src="{{ "/images/exercise-book/x-exp-one-over-x-plus-one.png" | relative_url }}" alt="Graph of x times exp of one divided by x plus one" style="display:block;width:100%;max-width:100%;height:auto;box-sizing:border-box;background-color:#fff;padding:1rem;border-radius:8px;" />
</a>

<a href="{{ '/images/exercise-book/x-exp-one-over-x-plus-one.png' | relative_url }}">View graph at full size</a>

**Final result**

$$
\begin{gathered}\text{Asymptote }y=x+1;\\\text{inflection }(-2,-2/e)\end{gathered}
$$

</div>

<div class="content-box">

### Exercise 6

<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 5464. -->

Analyze and sketch the following function:

$$
f(x)=x+ \frac{1}{x} \log x.
$$

**Solution.**

The domain is (0,∞), so the function has neither parity symmetry.

Its unique horizontal-axis intercept α satisfies x²=−log x with 0<α<1; there is no vertical-axis intercept.

At zero from the right the limit is −∞, giving a vertical asymptote; at infinity it is +∞.

The oblique asymptote is y=x, since f/x→1 and f−x=log x/x→0.

The first derivative is

$$
f'(x)=\frac{x^2+1-\log x}{x^2}>0.
$$

For 0<x≤1 positivity is immediate; for x>1 use log x<x−1<x²+1.

Thus f is increasing throughout its domain, with no extrema, and changes sign at its unique zero α.

A fresh differentiation gives

$$
f''(x)=\frac{2\log x-3}{x^3}.
$$

It is concave on (0,e³ᐟ²) and convex on (e³ᐟ²,∞), with inflection ordinate e³ᐟ²+(3/2)e⁻³ᐟ².

Original diagram:

<a href="{{ '/images/exercise-book/x-plus-log-x-over-x.png' | relative_url }}" aria-label="Open graph at full size">
<img class="exercise-book-graph" src="{{ "/images/exercise-book/x-plus-log-x-over-x.png" | relative_url }}" alt="Graph of x plus log x divided by x" style="display:block;width:100%;max-width:100%;height:auto;box-sizing:border-box;background-color:#fff;padding:1rem;border-radius:8px;" />
</a>

<a href="{{ '/images/exercise-book/x-plus-log-x-over-x.png' | relative_url }}">View graph at full size</a>

**Final result**

$$
\text{Inflection at }\left(e^{3/2},e^{3/2}+\frac32e^{-3/2}\right)
$$

</div>

<div class="content-box">

### Exercise 7

<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 5534. -->

Analyze and sketch the following function:

$$
f(x)=e^{-x} \sqrt[3]{x^{2}}.
$$

**Solution.**

The real cube root makes the domain all ℝ. The function is nonnegative, neither even nor odd, and has its only intercept at the origin.

At −∞ it tends to +∞; at +∞ it tends to zero, giving the right horizontal asymptote y=0. There is no vertical asymptote and no finite-slope oblique asymptote at −∞.

For x≠0,

$$
f'(x)=e^{-x}\left(\frac{2}{3\sqrt[3]x}-\sqrt[3]{x^2}\right)=\frac{e^{-x}(2-3x)}{3\sqrt[3]x}.
$$

It is negative for x<0, positive for 0<x<2/3, and negative for x>2/3.

At zero the left and right difference quotients tend respectively to −∞ and +∞; the origin is a cusp and the absolute minimum.

The point at x=2/3 is a local maximum, with value e⁻²ᐟ³(4/9)¹ᐟ³.

There is no absolute maximum because of the unbounded behavior at −∞. The second derivative, for x ≠ 0, is

$$
f''(x)=\frac{e^{-x}}{|x|^{4/3}}\left(x^2-\frac43x-\frac29\right).
$$

Its sign changes at a = (2−√6)/3 and b = (2+√6)/3. The graph is convex on (−∞,a) and (b,∞), and concave on (a,0) and (0,b). Both a and b are inflection abscissae.

The cusp at zero is not an inflection point, since concavity is negative on both sides.

Original diagram:

<a href="{{ '/images/exercise-book/exp-minus-x-cube-root-x-squared.png' | relative_url }}" aria-label="Open graph at full size">
<img class="exercise-book-graph" src="{{ "/images/exercise-book/exp-minus-x-cube-root-x-squared.png" | relative_url }}" alt="Graph of exp minus x times the real cube root of x squared" style="display:block;width:100%;max-width:100%;height:auto;box-sizing:border-box;background-color:#fff;padding:1rem;border-radius:8px;" />
</a>

<a href="{{ '/images/exercise-book/exp-minus-x-cube-root-x-squared.png' | relative_url }}">View graph at full size</a>

**Final result**

$$
\begin{gathered}\min f=f(0)=0;\\\text{local maximum at}\\\left(\frac23,e^{-2/3}\sqrt[3]{\frac49}\right)\end{gathered}
$$

</div>

<div class="content-box">

### Exercise 8

<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 5655. -->

Analyze and sketch the following function:

$$
f(x)= \frac{2x^{2}+x+2}{x^{2}+1}.
$$

**Solution.**

Write f(x)=2+x/(x²+1). The domain is ℝ; the function is neither even nor odd and is strictly positive, since 2x²+x+2 has negative discriminant. Its only axis intercept is (0,2).

Both limits at infinity equal 2, so y=2 is a bilateral horizontal asymptote; there are no vertical asymptotes.

The derivatives are

$$
f'(x)=\frac{1-x^2}{(1+x^2)^2}
$$

$$
f''(x)=\frac{2x(x^2-3)}{(1+x^2)^3}.
$$

The function decreases on (−∞,−1), increases on (−1,1) and decreases on (1,∞).

Hence f(−1)=3/2 is the absolute minimum and f(1)=5/2 the absolute maximum.

The second derivative is negative on (−∞,−√3), positive on (−√3,0), negative on (0,√3), and positive on (√3,∞).

All three sign-changing zeros give inflections:

$$
(-\sqrt3,2-\sqrt3/4)
$$

$$
(0,2)
$$

$$
(\sqrt3,2+\sqrt3/4).
$$

Original diagram:

<a href="{{ '/images/exercise-book/quadratic-ratio-two-plus-x-over-x-squared-plus-one.png' | relative_url }}" aria-label="Open graph at full size">
<img class="exercise-book-graph" src="{{ "/images/exercise-book/quadratic-ratio-two-plus-x-over-x-squared-plus-one.png" | relative_url }}" alt="Graph of two plus x divided by x squared plus one" style="display:block;width:100%;max-width:100%;height:auto;box-sizing:border-box;background-color:#fff;padding:1rem;border-radius:8px;" />
</a>

<a href="{{ '/images/exercise-book/quadratic-ratio-two-plus-x-over-x-squared-plus-one.png' | relative_url }}">View graph at full size</a>

**Final result**

$$
\begin{gathered}\min f=\frac32,\quad\max f=\frac52;\\\text{inflection abscissae}\\-\sqrt3,0,\sqrt3\end{gathered}
$$

### Exercise 9

Study $$f(x)=\frac{x^3+x^2-2x-3}{x^2-3}.$$

The domain excludes both roots of the denominator, ±√3. The function is neither even nor odd. The vertical intercept is (0,1). To locate a horizontal intercept, evaluate the numerator at 1 and 2. Its values are −3 and 5, so the intermediate value theorem gives a zero between them. The denominator is nonzero at this zero because the numerator at √3 equals √3.

At each excluded point the left-hand limit is −∞ and the right-hand limit is +∞. Both vertical lines are asymptotes. At negative and positive infinity the function tends respectively to −∞ and +∞. The slope of its oblique asymptote is the limit of the ratio of the function to its argument, which equals 1. Its intercept is

$$
\lim_{x\to\pm\infty}(f(x)-x)=\lim_{x\to\pm\infty}\frac{x^2+x-3}{x^2-3}=1.
$$

Thus the oblique asymptote is $$y=x+1.$$ Differentiating gives

$$
f'(x)=\frac{x^4-7x^2+6}{(x^2-3)^2}=\frac{(x^2-1)(x^2-6)}{(x^2-3)^2}.
$$

The function increases on each of $$(-\infty,-\sqrt6),\quad(-1,1),\quad(\sqrt6,\infty)$$ and decreases on each of $$(-\sqrt6,-\sqrt3),\quad(-\sqrt3,-1),\quad(1,\sqrt3),\quad(\sqrt3,\sqrt6).$$
The maxima are at (1,3/2) and at −√6, where the value is negative. The minima are at (−1,1/2) and at √6, where the value is positive. The source leaves the second-derivative study optional.

<a href="/images/exercise-book/Ex4.png"><img src="/images/exercise-book/Ex4.png" alt="Cubic rational function and its oblique and vertical asymptotes" style="max-width:100%;height:auto;background:white"></a>

### Exercise 10

Study $$f(x)=\sqrt{x^3-2x+1}.$$

Write $$a=(-1-\sqrt5)/2,\qquad b=(-1+\sqrt5)/2.$$ Factoring the radicand as $$(x-1)(x^2+x-1)$$ shows that the domain is $$[a,b]\cup[1,\infty).$$ The function is neither even nor odd. It meets the vertical axis at (0,1) and the horizontal axis at the three roots. Approaching a from the right, b from the left or 1 from the right gives limit zero. Hence there are no vertical asymptotes. Both the function and its ratio to x tend to +∞ as x tends to +∞, ruling out horizontal and oblique asymptotes.

Inside the domain,

$$
f'(x)=\frac{3x^2-2}{2\sqrt{x^3-2x+1}}.
$$

Of the two zeros of the numerator, only −√6/3 lies in the domain. The function increases from a to −√6/3, decreases from there to b and increases again from 1 to infinity. Thus −√6/3 gives a local maximum. All three roots give absolute minima of value zero. The second-derivative study is optional.

<a href="/images/exercise-book/Ex5.png"><img src="/images/exercise-book/Ex5.png" alt="Square root of the cubic on its two domain intervals" style="max-width:100%;height:auto;background:white"></a>

### Exercise 11

Study $$f(x)=\left|\frac{x^2+x-2}{x^2-2}\right|.$$

The domain excludes ±√2. The function is neither even nor odd. Its intercepts are (0,1), (−2,0) and (1,0). At either excluded point both one-sided limits are +∞. At both infinities the limit is 1. The asymptotes are therefore the vertical lines through ±√2 and the horizontal line of height 1.

Let R denote the quotient inside the absolute value. Away from its zeros, differentiating gives

$$
f'(x)=\frac{|R(x)|}{R(x)}\frac{(2x+1)(x^2-2)-2x(x^2+x-2)}{(x^2-2)^2}
=|R(x)|\frac{-x^2-2}{(x^2+x-2)(x^2-2)}.
$$

The function decreases on each of $$(-\infty,-2),\quad(-\sqrt2,1),\quad(\sqrt2,\infty)$$ and increases on each of $$(-2,-\sqrt2),\quad(1,\sqrt2).$$
Both zeros are absolute minima. Each is a corner because the inner quotient crosses zero with nonzero derivative. The second-derivative calculation is optional.

<a href="/images/exercise-book/Ex8.png"><img src="/images/exercise-book/Ex8.png" alt="Absolute value of the rational function, showing both corner minima" style="max-width:100%;height:auto;background:white"></a>

### Exercise 12

Study $$f(x)=&#124;1-\log^3 x&#124;.$$

The domain is the positive half-line, so there is no even or odd symmetry. First study $$g(x)=1-\log^3 x.$$ Its only intercept is (e,0). It tends to +∞ on approaching zero from the right, making the vertical axis an asymptote. It tends to −∞ at positive infinity and has no horizontal asymptote. Its first derivative is

$$
g'(x)=-\frac{3\log^2 x}{x}.
$$

It is decreasing throughout the domain. Its only stationary point is (1,1). Differentiating again yields

$$
g''(x)=\frac{-3(2\log x-\log^2 x)}{x^2}=\frac{3\log x}{x^2}(\log x-2).
$$

The curve is convex on (0,1) and beyond e², and concave between 1 and e². Its inflection points are (1,1), with a horizontal tangent, and (e²,−7). This gives the first graph.

<a href="/images/exercise-book/Ex3a.png"><img src="/images/exercise-book/Ex3a.png" alt="Graph before taking the absolute value" style="max-width:100%;height:auto;background:white"></a>

Reflect the portion below the horizontal axis, corresponding to x greater than e, across that axis. The corner at (e,0) is the absolute minimum and the reflected inflection point is (e²,7).

<a href="/images/exercise-book/Ex3b.png"><img src="/images/exercise-book/Ex3b.png" alt="Final graph after reflecting the negative branch" style="max-width:100%;height:auto;background:white"></a>

</div>
<div class="content-box">

[**Back to Calculus →**]({{ "/mathematics/calculus/" | relative_url }})

</div>
