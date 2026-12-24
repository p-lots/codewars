def find_depth(lst):
    if len(lst) == 0:
        return 0
    return 1 + find_depth(lst[0])

def sort_by_depth(arr):
    return sorted(arr, key=find_depth)