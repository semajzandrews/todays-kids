/* Pexels imagery — children's clothing / fashion, search pages 16–18.
   Each ID used ONCE across the whole site (BUILD_RULES §6).
   Subjects verified on pexels.com before selection. */
const px = (id: number, w = 1100) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const IMG = {
  hero:      { src: px(6334341, 1400), id: 6334341, alt: "Child in an organza cloak holding a wooden star wand" },
  velvet:    { src: px(6334359, 900),  id: 6334359, alt: "Child dressed in a green velvet special-occasion outfit" },
  bowtie:    { src: px(18493878, 900), id: 18493878, alt: "Young model in checked trousers and a bow tie" },
  lace:      { src: px(28456648, 900), id: 28456648, alt: "Child in an elegant pink lace dress, smiling" },
  denimField:{ src: px(16296138, 900), id: 16296138, alt: "Boy in a denim outfit standing in a grassy field" },
  greenDress:{ src: px(5856149, 900),  id: 5856149, alt: "Girl in a green dress outdoors" },
  siblings:  { src: px(24804753, 900), id: 24804753, alt: "Two siblings sitting back to back on a studio box" },
  suit:      { src: px(34043979, 900), id: 34043979, alt: "Young boy in a black suit against a blue backdrop" },
  hoodie:    { src: px(5217728, 900),  id: 5217728, alt: "Child in jeans and a hoodie" },
  orangeHat: { src: px(17725667, 900), id: 17725667, alt: "Girl in an orange dress and sun hat in a park" },
} as const;

export const ALL_IDS = Object.values(IMG).map((i) => i.id);
