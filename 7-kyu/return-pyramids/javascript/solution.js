const pyramid = n => {
  const building = [];
  for (let i = 0; i < n; i++) {
    let line = "";
    if (i !== n - 1) {
      line = `${" ".repeat(n - i - 1)}/${" ".repeat(i * 2)}\\`;
    } else {
      line = `/${"_".repeat(i * 2)}\\`;
    }
    building.push(line);
  }
  return building.join("\n") + "\n";
};
