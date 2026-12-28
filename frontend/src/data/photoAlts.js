// What is in each photo that appears without its own description: the footer
// strip and the portfolio page. Keyed by file name.
const ALTS = {
  'NGD_6702.webp': 'Elder in a jasmine garland greeting a guest at Raghu Dixit and Varijashree’s wedding, in black and white',
  'SYD08292.webp': 'Naveen in an ivory sherwani and Kate in a black and gold lehenga between carved stone columns',
  'SYD08467.webp': 'Naveen and Kate walking on a palm-lined lawn, framed by a carved archway',
  'KRP_9777.webp': 'Pink embroidered bridal lehenga hanging from a floral arch',
  '_I3A6612.webp': 'Bride in a red silk saree on the steps of a carved wooden door',
  'SAS_3280.webp': 'Couple walking hand in hand past a temple tower below a rocky hill',
  '2S9A3065.webp': 'Family showering a seated South Indian bride and groom with blessings',
  'NGD_4849-2.webp': 'Bride and groom facing each other beside a lake with a misty hill behind',
  'NGD_4961.webp': 'Groom kissing the bride’s forehead, in black and white',
  '_DSC3521_-_Copy.webp': 'Couple outside a Paris palace with the bride’s red drape flying in the wind',
  '2S9A9106__4__jpg.webp': 'Groom laughing as water is poured over him through a brass sieve',
  'DSC06041_3__1___2__jpg.webp': 'Couple in traditional dress walking through a stone temple corridor',
  'KRP_9557__3__jpg.webp': 'Bride in a red saree smiling as the groom places the garland',
  'KRP_9878__2__jpg.webp': 'Newlyweds in garlands walking hand in hand under a tree',
  'SAS_2092__2__jpg.webp': 'Friends and family helping the bride get ready, in black and white',
  'SASP4766__2__jpg.webp': 'Women of the family laughing with the bride, in black and white',
};

export const photoAlt = (src, fallback) => ALTS[String(src).split('/').pop()] || fallback;
