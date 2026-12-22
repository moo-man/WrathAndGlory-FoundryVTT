let target = Array.from(game.user.targets)[0];
let tokenData = target?.document.toObject()
target = target?.actor

if (!target)
{
    target = await DragDialog.create({text: "Nothing targeted. Provide Actor manually", title: this.effect.name, filter: i => i.documentName == "Actor", onError: "Must provide an Actor"});
    tokenData = target?.prototypeToken.toObject()
}

if (target)
{
    let items = 
    [...target.itemTypes.talent,
    ...target.itemTypes.ability,
    ...target.itemTypes.weapon,
    ...target.itemTypes.ammo,
    ...target.itemTypes.augmentic,
    ...target.itemTypes.gear,
    ...target.itemTypes.mutation,
    ...target.itemTypes.psychicPower];

    let data = {
        name: target.prototypeToken.name,
        speed: target.system.combat.speed,
        fly: target.system.combat.fly,
        size: target.system.combat.size,
        skills: target.system.skills.toObject(false),
        originalToken: this.actor.prototypeToken.toObject()
    }


    await this.effect.setFlag(game.system.id, "formlessHorror", {data});
    await this.actor.createEmbeddedDocuments("Item", items.map(i => i.toObject()), {keepId: true, fromEffect: this.effect.id});

    delete tokenData.x;
    delete tokenData.y;
    delete tokenData.actorId;
    delete tokenData.actorLink;
    delete tokenData.delta;
    await this.actor.update({prototypeToken: tokenData});
    this.actor.getActiveTokens()[0]?.document.update(tokenData);


    this.script.notification(`Added ${items.length} Items from ${target.name}`);
}