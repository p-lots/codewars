def split_by_mask(strng, mask):
    if sum(mask) != len(strng):
        return None
    if not mask or not strng:
        return []
    masked = []
    i = 0
    j = 0
    while i < len(strng):
        masked.append(strng[i:i + mask[j]])
        i += mask[j]
        j += 1
    return masked
