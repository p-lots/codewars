def stalin_sort(arr):
    idx = 0
    while idx < len(arr):
        if idx and arr[idx] < arr[idx - 1]:
            arr.pop(idx)
            continue
        idx += 1