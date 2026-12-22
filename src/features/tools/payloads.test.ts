import { describe, expect, it } from "vitest";
import { normalizePhone, vcardPayload, whatsappLink, wifiPayload } from "./payloads";

describe("Outils gratuits : ce qui est encodé", () => {
  it("normalise les numéros camerounais et construit un lien wa.me", () => {
    expect(normalizePhone("699 12 34 56")).toBe("237699123456");
    expect(normalizePhone("+237 6 99 12 34 56")).toBe("237699123456");
    expect(normalizePhone("00237699123456")).toBe("237699123456");
    expect(whatsappLink("699123456", "Bonjour, je viens de votre page")).toBe(
      "https://wa.me/237699123456?text=Bonjour%2C%20je%20viens%20de%20votre%20page",
    );
    expect(whatsappLink("612345678", "", "33")).toBe("https://wa.me/33612345678");
    expect(whatsappLink("12")).toBe("");
  });

  it("encode un réseau Wi-Fi au format WIFI: en échappant les caractères spéciaux", () => {
    expect(wifiPayload({ ssid: "Maquis; Chez Awa", password: 'p:ss"1' })).toBe(
      'WIFI:T:WPA;S:Maquis\\; Chez Awa;P:p\\:ss\\"1;;',
    );
    expect(wifiPayload({ ssid: "Ouvert" })).toBe("WIFI:T:nopass;S:Ouvert;;");
    expect(wifiPayload({ ssid: " " })).toBe("");
  });

  it("produit une vCard 3.0 lisible par les carnets d'adresses", () => {
    const card = vcardPayload({
      name: "Awa Ndongo",
      title: "Gérante",
      company: "Pâtisserie Saint-Michel, Akwa",
      phone: "699 12 34 56",
      whatsapp: "699123456",
      email: "awa@exemple.cm",
      website: "tiekmoi.com/b/patisserie-saint-michel",
      city: "Douala",
    });
    expect(card.split("\r\n")).toEqual([
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:Ndongo;Awa;;;",
      "FN:Awa Ndongo",
      "ORG:Pâtisserie Saint-Michel\\, Akwa",
      "TITLE:Gérante",
      "TEL;TYPE=CELL:+237699123456",
      "URL;TYPE=WhatsApp:https://wa.me/237699123456",
      "EMAIL;TYPE=WORK:awa@exemple.cm",
      "URL:https://tiekmoi.com/b/patisserie-saint-michel",
      "ADR;TYPE=WORK:;;;Douala;;;Cameroun",
      "END:VCARD",
    ]);
    expect(vcardPayload({ name: "" })).toBe("");
  });
});
