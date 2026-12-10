/**
 * Recent work gallery (/recent-work). Every photo is one of JDH's own jobs
 * (JDH mat, JDH kit, Jamie at work). Rules from HANDOVER §5:
 * - Captions say what the job is, never which town it was in.
 * - Never add a stock or web-found photo here (the two Vaillant photos in
 *   /images/home came from the web and are deliberately left out).
 * - Boilers and mats only: Jamie asked (1 Dec 2026) for no photos with him in
 *   them on this page. Exception: he sent the Worcester settings shot himself
 *   for this page (7 Dec 2026), and the boiler controls shot (his hand only) for /services and this page (10 Dec 2026), cropped above the mat so the old mobile number isn't the number people read. Near-duplicate shots are left out (the Ideal install shot duplicated the
 *   Ideal Logic one, so Jamie swapped it for his flue gas test, 3 Dec 2026); add new jobs at the
 *   top of their group so the page stays current.
 */
export type WorkPhoto = {
  src: string;
  w: number;
  h: number;
  caption: string;
};

export type WorkGroup = {
  id: string;
  title: string;
  intro: string;
  photos: WorkPhoto[];
};

export const WORK_GROUPS: WorkGroup[] = [
  {
    id: "boilers",
    title: "Serviced, tested and left tidy",
    intro: "Finished jobs on every major make, each one with our JDH mat down.",
    photos: [
      { src: "/images/work/boiler-control-check.jpg", w: 1500, h: 1000, caption: "Checking the boiler controls after a service" },
      { src: "/images/work/worcester-kitchen-tidy.jpg", w: 1200, h: 1600, caption: "Worcester Bosch boiler, finished and left tidy" },
      { src: "/images/work/worcester-settings-check.jpg", w: 1200, h: 1600, caption: "Setting up and testing a Worcester Bosch boiler" },
      { src: "/images/work/worcester-greenstar-cupboard.jpg", w: 1200, h: 1600, caption: "Worcester Greenstar, serviced and left tidy" },
      { src: "/images/work/area-ideal-logic-cupboard.jpg", w: 1206, h: 1600, caption: "Ideal Logic combi, serviced and tidy" },
      { src: "/images/work/area-bosch-open-service.jpg", w: 1400, h: 1050, caption: "Bosch boiler opened up for a full service" },
      { src: "/images/work/area-glowworm-kitchen.jpg", w: 1050, h: 1400, caption: "Glow-worm boiler, service complete" },
      { src: "/images/work/area-worcester-kitchen-cupboard.jpg", w: 1206, h: 1606, caption: "Worcester boiler, checked and tested" },
      { src: "/images/work/vaillant-ecofit-kitchen.jpg", w: 1200, h: 1600, caption: "Vaillant ecoFIT boiler, service complete" },
      { src: "/images/work/flue-gas-analysis-ideal.jpg", w: 1200, h: 1600, caption: "Flue gas analysis on an Ideal boiler" },
      { src: "/images/work/vaillant-install.jpg", w: 1200, h: 1600, caption: "Vaillant boiler, job finished" },
    ],
  },
  {
    id: "other",
    title: "More from the job",
    intro: "Deep cleaning on a service, and gas appliances fitted and tested.",
    photos: [
      { src: "/images/work/heat-exchanger-clean.jpg", w: 1200, h: 1600, caption: "Cleaning out the heat exchanger" },
      { src: "/images/work/gas-hob.jpg", w: 1600, h: 1200, caption: "Gas hob fitted and safety tested" },
    ],
  },
];

export const WORK_PHOTO_COUNT = WORK_GROUPS.reduce((n, g) => n + g.photos.length, 0);
