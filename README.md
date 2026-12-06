# Best One Line of Python

[![make.fun](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)
[![rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/fulede9394/makefun-best-python-one-liner/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)
[![reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/fulede9394/makefun-best-python-one-liner/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)

[Bounty link](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875)

One line of Python: a recursive deep-flattener that unwraps nested lists of any depth, then proves itself on a nested sample. `main.ts` writes it to `entry.txt`.

The line: f=lambda l:[x for i in l for x in (f(i) if isinstance(i,list) else [i])];print(f([1,[2,[3,4]],5,[[6,7]]]))
