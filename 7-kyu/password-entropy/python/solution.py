import string
import math

def entropy(password):
    pools = [
        string.ascii_uppercase,
        string.ascii_lowercase,
        string.digits,
        string.punctuation
    ]
    pool_size = 0
    for pool in pools:
        if any(char in pool for char in password):
            pool_size += len(pool)
    return len(password) * math.log2(pool_size)
