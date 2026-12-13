def seq_to_one(n):
    stop = 0 if n > 1 else 2
    step = [1, -1][n > 1]
    return list(range(n, stop, step))
