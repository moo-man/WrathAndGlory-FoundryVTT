let roll = await new Roll("1d6").roll();

let names = {
  1 : "Shockin' Glitch! Gruzbag suffers 1 Shock",
  2 : "Nothin' Happened!",
  3 : "Nothin' Happened!",
  4 : "Burna! Attack a random target in range",
  5 : "Dakka! Attack a random target in range",
  6 : "Controlled Burna-Dakka! Fire both at a chosen target"
};
await roll.toMessage(this.script.getChatData({flavor : names[roll.total]}));

this.script.notification(names[roll.total]);