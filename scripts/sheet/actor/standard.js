import WnGActorSheet from "./actor";

export class StandardActorSheet extends WnGActorSheet {
    static DEFAULT_OPTIONS = {
        actions: {
        },
    }

    async _prepareContext(options) {
        let context = await super._prepareContext(options);
        this.constructItemLists(context)

        return context;
    }

    constructItemLists(context) {
        context.items.combat = {
            talents: context.items.talent.filter(i => i.system.isActiveMobAbility && i.system.display),
            uncategorized: context.items.ability.filter(i => !i.system.abilityType && i.system.isActiveMobAbility && i.system.display),
            battlecry: context.items.ability.filter(i => i.system.abilityType == "battlecry" && i.system.isActiveMobAbility && i.system.display),
            action: context.items.ability.filter(i => i.system.abilityType == "action" && i.system.isActiveMobAbility && i.system.display),
            ruin: context.items.ability.filter(i => i.system.abilityType == "ruin" && i.system.isActiveMobAbility && i.system.display),
            wrath: context.items.ability.filter(i => i.system.abilityType == "wrath" && i.system.isActiveMobAbility && i.system.display),
            complication: context.items.ability.filter(i => i.system.abilityType == "complication" && i.system.isActiveMobAbility && i.system.display),
            reaction: context.items.ability.filter(i => i.system.abilityType == "reaction" && i.system.isActiveMobAbility && i.system.display),
            determination: context.items.ability.filter(i => i.system.abilityType == "determination" && i.system.isActiveMobAbility && i.system.display),
            annihilation: context.items.ability.filter(i => i.system.abilityType == "annihilation" && i.system.isActiveMobAbility && i.system.display)
        } 
        context.items.equipped = {
            weapon : context.items.weapon.filter(i => i.equipped).filter(i => i.system.isActiveMobAbility),
            armour : context.items.armour.filter(i => i.equipped).filter(i => i.system.isActiveMobAbility),
            ammo : context.items.weapon.filter(i => i.equipped).filter(i => i.system.isActiveMobAbility).map(i => i.system.ammo.document).filter(i => !!i).filter((item, index, self) => self.findIndex(dup => dup.id == item.id) == index) //remove duplicate
        }

        this.constructInventory(context)

        for (let type in context.items) {
            if (type != "equipped" && type != "combat") {
                context.items[type] = context.items[type].filter(i => i.system.isActiveMobAbility);
            }
        }

        for (let type in context.inventory) {
            context.inventory[type].items = context.inventory[type].items.filter(i => i.system.isActiveMobAbility);
        }

    }

    constructInventory(context) {
        context.inventory = {
            weapons: {

                header: "HEADER.WEAPON",
                items: context.items.weapon,
                equippable: true,
                quantity: true,
                type: "weapon"
            },
            armour: {
                header: "HEADER.ARMOUR",
                items: context.items.armour,
                equippable: true,
                quantity: true,
                type: "armour"
            },
            gear: {
                header: "HEADER.GEAR",
                items: context.items.gear,
                equippable: false,
                quantity: true,
                type: "gear"
            },
            ammo: {
                header: "HEADER.AMMO",
                items: context.items.ammo,
                equippable: false,
                quantity: true,
                type: "ammo"
            },
            weaponUpgrades: {
                header: "HEADER.WEAPON_UPGRADE",
                items: context.items.weaponUpgrade,
                equippable: false,
                quantity: false,
                type: "weaponUpgrade"
            },
            augmentics: {
                header: "HEADER.AUGMETIC",
                items: context.items.augmentic,
                equippable: false,
                quantity: false,
                type: "augmentic"
            }
        }
    }

}