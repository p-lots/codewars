export class Kata {
  static squareDigits(num: number): number {
    const numStr = num.toString();
    const squared = [...numStr].map(digit => (Number(digit) ** 2).toString()).join("");
    return Number(squared);
  }
}