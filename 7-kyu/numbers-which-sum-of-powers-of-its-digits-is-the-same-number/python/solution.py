def sum_pow(n, power):
    return sum(int(digit) ** power for digit in str(n))

def eq_sum_powdig(h_max, exp):
    return [n for n in range(2, h_max + 1) if sum_pow(n, exp) == n]