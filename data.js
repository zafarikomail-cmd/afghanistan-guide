// name|capital|region|column|row|known for
const PROVINCES=`Badakhshan|Fayzabad|Northeast|8|1|Pamir mountains and lapis lazuli
Badghis|Qala-e-Naw|Northwest|2|3|pistachio forests
Baghlan|Pul-e-Khumri|Northeast|6|2|farming and the Surkh Kotal site
Balkh|Mazar-e-Sharif|North|5|1|the Blue Mosque and ancient Balkh
Bamyan|Bamyan|Central|5|3|the Buddha niches and Band-e Amir
Daykundi|Nili|Central|4|4|mountain valleys and almonds
Farah|Farah|West|1|5|old fortresses
Faryab|Maymana|Northwest|3|2|carpets
Ghazni|Ghazni|Southeast|6|5|the old Ghaznavid capital
Ghor|Firozkoh|Central|3|4|the Minaret of Jam
Helmand|Lashkargah|South|2|6|the Helmand River
Herat|Herat|West|1|4|the citadel, mosques and arts
Jowzjan|Sheberghan|North|4|1|natural gas
Kabul|Kabul|Central|7|4|the national capital
Kandahar|Kandahar|South|3|6|pomegranates and history
Kapisa|Mahmud-i-Raqi|Central|8|3|fertile valleys
Khost|Khost|Southeast|7|6|forests and trade
Kunar|Asadabad|East|9|3|river valleys and forests
Kunduz|Kunduz|Northeast|6|1|rice and wheat
Laghman|Mihtarlam|East|8|4|green farmland
Logar|Pul-e-Alam|Central|7|5|the Mes Aynak copper and Buddhist site
Nangarhar|Jalalabad|East|9|4|citrus and warm winters
Nimroz|Zaranj|Southwest|1|6|deserts and wind
Nuristan|Parun|East|9|2|wooden architecture and forests
Paktika|Sharana|Southeast|6|6|highlands
Paktia|Gardez|Southeast|8|5|mountains and timber
Panjshir|Bazarak|Northeast|7|2|a narrow, scenic valley
Parwan|Charikar|Central|6|3|the Salang Pass
Samangan|Aybak|North|5|2|the Takht-e Rostam site
Sar-e Pol|Sar-e Pol|North|4|2|hills and farming
Takhar|Taloqan|Northeast|7|1|salt mines
Uruzgan|Tarinkot|South|4|5|mountain farming
Wardak|Maidan Shahr|Central|6|4|apples
Zabul|Qalat|South|5|5|an old hilltop fort`.split("\n").map(l=>{const[n,c,r,x,y,k]=l.split("|");return{n,c,r,x,y,k,id:n.toLowerCase().replace(/ /g,"-")}});
