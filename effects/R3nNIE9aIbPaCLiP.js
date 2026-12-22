let data = this.effect.getFlag(game.system.id, "formlessHorror")?.data;
if (!data) return;

this.actor.system.combat.speed = data.speed;
this.actor.system.combat.size = data.size;
this.actor.system.combat.fly = data.fly;

for(let s in this.actor.system.skills)
{
  if (this.actor.system.skills[s].total < data.skills[s].total)
  {
    this.actor.system.skills[s].total = data.skills[s].total
  }
}