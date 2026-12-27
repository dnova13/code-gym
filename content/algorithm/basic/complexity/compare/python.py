def is_prime(x: int) -> bool:
    if x < 2:
        return False
    d = 2
    while d * d <= x:  # √x까지만 보면 된다
        if x % d == 0:
            return False
        d += 1
    return True


print("yes" if is_prime(97) else "no")
print("yes" if is_prime(91) else "no")
