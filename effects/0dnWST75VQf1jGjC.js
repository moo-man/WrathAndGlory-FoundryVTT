if (this.effect.sourceTest.result.isWrathComplication)
{
  this.actor.update({"system.combat.wounds.value": this.actor.system.combat.wounds.value + 1});
  this.script.message(`Received 1 Wound`);
}
else if (this.effect.sourceTest.testData.shifted.heal)
{
  this.actor.applyHealing({wounds : this.effect.sourceTest.testData.shifted.heal.dice.length}, {messageData : this.script.getChatData()})
}