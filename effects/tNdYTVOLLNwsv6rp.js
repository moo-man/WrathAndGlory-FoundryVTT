if (args.item.system.isEquipped && args.item.system.isMelee)
{
    if (args.item._source.system.traits.list.find(i => i.name == "brutal"))
    { 
        args.item.flags.hasBrutal = true;
    }
    else if (args.item.system.isMelee)
    {
        args.item.system.traits.list.push({name : "brutal"})
    }
}