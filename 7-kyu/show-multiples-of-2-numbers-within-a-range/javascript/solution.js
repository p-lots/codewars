const multiples = (a, b, limit) => {
    return Array.from({ length: limit }, (_, idx) => idx + 1).filter(n => n % a === 0 && n % b === 0);
};
