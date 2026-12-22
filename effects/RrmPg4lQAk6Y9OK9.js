let data = this.effect.getFlag(game.system.id, "formlessHorror")?.data;

await this.actor.update({prototypeToken: data.originalToken});
await this.actor.getActiveTokens()[0]?.document.update(data.originalToken);