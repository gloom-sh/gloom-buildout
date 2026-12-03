import { registerLocalGeoLayer } from "gloomberb/map";
import { createTickerSurfacePaneTemplate } from "gloomberb/react";
import type { GloomPlugin, PaneReportOptionDef } from "gloomberb/types/plugin";
import { BUILDOUT_COMPANY_PANE_ID } from "./company/id";
import { BuildoutCompanyPane } from "./company/pane";
import { facilitiesLayer } from "./facilities";
import { BuildoutPane } from "./pane";

let removeFacilities: (() => void) | null = null;

const COMPANY_TAB_OPTION: PaneReportOptionDef = {
  key: "tab",
  type: "enum",
  description: "The view to open on: the flow of deals, suppliers and customers, the sites, hiring by site or the signals.",
  values: [{ value: "flow" }, { value: "sites" }, { value: "hiring" }, { value: "signals" }],
  example: "--tab signals",
};

export const buildoutPlugin: GloomPlugin = {
  id: "buildout",
  name: "TheBuildout",
  version: "1.0.0",
  description: "TheBuildout AI infrastructure intelligence: themes, companies, sites, intel, and map layer.",
  homepage: "https://github.com/gloom-sh/gloom-buildout",
  toggleable: true,
  targets: ["cli", "tui", "desktop", "web"],
  hosts: ["api.thebuildout.ai"],
  setup() {
    removeFacilities?.();
    removeFacilities = registerLocalGeoLayer(facilitiesLayer);
  },
  dispose() {
    removeFacilities?.();
    removeFacilities = null;
  },
  panes: [{
    id: "buildout",
    reportFreshness: { status: "not-a-feed", basis: "infrastructure research" },
    name: "TheBuildout",
    icon: "T",
    component: BuildoutPane,
    defaultPosition: "right",
    defaultMode: "floating",
    defaultFloatingSize: { width: 110, height: 34 },
    tickerSource: true,
    reportOptions: [{
      key: "tab", type: "enum", description: "The view to open on.",
      values: [{ value: "themes" }, { value: "companies" }, { value: "sites" }, { value: "intel" }],
      example: "--tab companies",
    }],
  }, {
    id: BUILDOUT_COMPANY_PANE_ID,
    reportFreshness: { status: "not-a-feed", basis: "disclosed relationships" },
    name: "Buildout",
    icon: "T",
    component: BuildoutCompanyPane,
    defaultPosition: "right",
    defaultMode: "floating",
    defaultFloatingSize: { width: 120, height: 32 },
    shareItem: { ticker: true },
    tickerFollower: true,
    instruments: ["equity"],
    reportOptions: [COMPANY_TAB_OPTION],
  }],
  paneTemplates: [{
    id: "buildout-pane",
    paneId: "buildout",
    label: "TheBuildout",
    description: "Open TheBuildout infrastructure intelligence: themes, companies, sites and intel.",
    keywords: ["tbo", "buildout", "thebuildout", "infrastructure", "themes", "sites", "intel"],
    shortcut: { prefix: "TBO" },
    createInstance: () => ({ placement: "floating" }),
  }, createTickerSurfacePaneTemplate({
    id: "buildout-company-pane",
    paneId: BUILDOUT_COMPANY_PANE_ID,
    label: "TheBuildout Company",
    description: "One company in TheBuildout: its power and hosting deals, suppliers and customers as a flow, its sites, hiring by site and the signals that name it.",
    keywords: ["tboc", "buildout", "thebuildout", "power deals", "data centers", "sites", "suppliers", "customers", "signals"],
    shortcut: "TBOC",
  })],
};

export default buildoutPlugin;
