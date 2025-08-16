class Temperature {
  constructor(Celsius) {
    this.Celsius = Celsius;
    if (typeof Celsius !== "number" || Celsius < -273) {
      throw new Error("Nhiệt độ không được thấp hơn nhiệt độ tối thiểu!");
    }
  }

  toFahrenheit() {
    return (this.Celsius * 9) / 5 + 32;
  }

  toKelvin(){
    return this.Celsius + 273.15;
  }

  toString(){
    return `${this.Celsius}°C = ${this.toFahrenheit().toFixed(2)}°F = ${this.toKelvin().toFixed(2)}K`;
  }
}

try {
let t1 = new Temperature(25);
console.log(t1.toString());
let t2 = new Temperature(-273);
console.log(t2.toString());
}catch(e){
    Error("invaild");
}