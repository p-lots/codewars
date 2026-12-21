def smallest_transform(num):
    digits = [int(d) for d in str(num)]
    target = sorted(digits)[len(digits) // 2]
    diffs = [abs(target - d) for d in digits]
    return sum(diffs)
