if (args.context.flags.orkyUpgrades)
{
  if (args.result.dice.some(r => r.isWrath && r.result <= 3))
  {
    args.result.text[this.effect.id] = {label: this.effect.name, description: "Added Complication"};
    args.result.isWrathComplication = true;
  }
}