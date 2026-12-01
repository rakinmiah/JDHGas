/**
 * Recent work gallery (/recent-work). Every photo is one of JDH's own jobs
 * (JDH mat, JDH kit, Jamie at work). Rules from HANDOVER §5:
 * - Captions say what the job is, never which town it was in.
 * - Never add a stock or web-found photo here (the two Vaillant photos in
 *   /images/home came from the web and are deliberately left out).
 * - Near-duplicate shots of the same job are left out; add new jobs at the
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
    id: "servicing",
    title: "Servicing and repairs",
    intro: "Case off, everything inspected and cleaned, worn parts replaced where needed.",
    photos: [
      { src: "/images/work/area-bosch-open-service.jpg", w: 1400, h: 1050, caption: "Bosch boiler opened up for a full service" },
      { src: "/images/work/strip-down-service.jpg", w: 1200, h: 1600, caption: "Boiler strip-down service in progress" },
      { src: "/images/work/boiler-service-close.jpg", w: 1600, h: 1200, caption: "Close inspection inside the boiler during a service" },
      { src: "/images/work/heat-exchanger-clean.jpg", w: 1200, h: 1600, caption: "Cleaning out the heat exchanger" },
      { src: "/images/work/bosch-rafters-service.jpg", w: 1600, h: 1200, caption: "Servicing a Bosch boiler fitted in the roof space" },
      { src: "/images/work/worcester-service-gloved.jpg", w: 1200, h: 1600, caption: "Worcester boiler service, inside the case" },
      { src: "/images/work/service-combi-kitchen.jpg", w: 1200, h: 1600, caption: "Combi boiler service in a kitchen cupboard" },
      { src: "/images/work/bosch-service.jpg", w: 1200, h: 1600, caption: "Bosch boiler, case off for servicing" },
      { src: "/images/work/boiler-inspection-torch.jpg", w: 2048, h: 1536, caption: "Torchlit check of the boiler's internals" },
      { src: "/images/work/boiler-panel-work.jpg", w: 1536, h: 2048, caption: "Working on a boiler's control panel" },
      { src: "/images/work/service-hallway-jdh.jpg", w: 1206, h: 673, caption: "Hallway boiler, front off for servicing" },
    ],
  },
  {
    id: "testing",
    title: "Testing and safety checks",
    intro: "Every service is tested, not just looked at: flue gas readings, gas pressure and controls.",
    photos: [
      { src: "/images/work/analyser-worcester.jpg", w: 1192, h: 1600, caption: "Combustion analysis on a Worcester boiler" },
      { src: "/images/work/analyser-in-hand.jpg", w: 2048, h: 1536, caption: "Flue gas analysis during an annual service" },
      { src: "/images/work/manometer.jpg", w: 1200, h: 1600, caption: "Gas pressure test with a manometer" },
      { src: "/images/work/analyser-probe-service.jpg", w: 1536, h: 2048, caption: "Flue gas analyser reading on an open combi" },
      { src: "/images/work/baxi-service.jpg", w: 1600, h: 1200, caption: "Checking a Baxi boiler's flue gas readings" },
      { src: "/images/work/analyser-older-boiler.jpg", w: 1599, h: 1200, caption: "Combustion test on an older boiler" },
      { src: "/images/work/worcester-controls-check.jpg", w: 1536, h: 2048, caption: "Checking the controls on a Worcester boiler" },
    ],
  },
  {
    id: "finished",
    title: "Finished and left tidy",
    intro: "Back together, tested and left clean, on every major make.",
    photos: [
      { src: "/images/work/worcester-greenstar-cupboard.jpg", w: 1200, h: 1600, caption: "Worcester Greenstar, serviced and left tidy" },
      { src: "/images/work/area-ideal-logic-cupboard.jpg", w: 1206, h: 1600, caption: "Ideal Logic combi, serviced and tidy" },
      { src: "/images/work/area-glowworm-kitchen.jpg", w: 1050, h: 1400, caption: "Glow-worm boiler, service complete" },
      { src: "/images/work/area-worcester-kitchen-cupboard.jpg", w: 1206, h: 1606, caption: "Worcester boiler, checked and tested" },
      { src: "/images/work/vaillant-ecofit-kitchen.jpg", w: 1200, h: 1600, caption: "Vaillant ecoFIT boiler, service complete" },
      { src: "/images/work/ideal-install.jpg", w: 1200, h: 1600, caption: "Ideal combi, finished and tidy" },
      { src: "/images/work/vaillant-install.jpg", w: 1200, h: 1600, caption: "Vaillant boiler, job finished" },
      { src: "/images/work/gas-hob.jpg", w: 1600, h: 1200, caption: "Gas hob fitted and safety tested" },
    ],
  },
];

export const WORK_PHOTO_COUNT = WORK_GROUPS.reduce((n, g) => n + g.photos.length, 0);
